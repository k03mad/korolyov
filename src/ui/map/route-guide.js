import {getStreetName} from '../../city/roads/network.js';
import {angle, clamp} from '../../core/planar.js';
import {
    lanes,
    turning,
    vector,
    getPointOnBend,
    approachLane,
} from '../../traffic/simulation/lane-geometry.js';

const bearing = (e, reach, out) => {
    const at = (out ? e.start : e.end) + (out ? 1 : -1) * e.dir * Math.min(reach, e.length * 0.7);
    return e.road.at(at).a + (e.dir < 0 ? Math.PI : 0);
};

const movement = (a, b) => angle(bearing(b, 6, true) - bearing(a, 6, false));

const way = t => {
    if (Math.abs(t) < 0.35) {
        return 'S';
    }

    return t < 0 ? 'L' : 'R';
};

const direction = (edge, exit, map) => {
    const marks = edge.road.arrows;
    const turn = movement(edge, exit);

    if (marks?.entry === edge) {
        // a signed exit can split off at a very shallow angle on a slip road
        let keys;

        if (marks.straight === exit.road.id) {
            keys = 'SLR';
        } else {
            keys = turn < 0 ? 'LRS' : 'RLS';
        }

        for (const k of keys) {
            if (marks.cells.every((cell, i) => cell.includes(k) === map[i] >= 0)) {
                return k;
            }
        }
    }

    return way(turn);
};

const hint = (edge, exit, map) => {
    if (map.length < 2 || map.every(n => n >= 0) || map.every(n => n < 0)) {
        return;
    }

    const cells = Array.from(map, () => '');
    let selected;

    for (const [to, from] of edge.moves) {
        if (to.wrongWay) {
            continue;
        }

        const mark = direction(edge, to, from);

        for (let i = 0; i < from.length; i++) {
            if (from[i] >= 0 && !cells[i].includes(mark)) {
                cells[i] += mark;
            }
        }

        if (to === exit) {
            selected = mark;
        }
    }

    if (!selected) {
        return;
    }

    const choices = map.map(n => n >= 0);
    return {cells, selected, choices, id: `${edge.ordinal}-${exit.ordinal}`};
};

// the court entrances and the arrows share the same legal lane counts as moving traffic
export const getRouteInstructions = steps => {
    if (steps.length === 0) {
        return null;
    }

    let selected = null;

    for (let i = steps.length - 1; i >= 0; i--) {
        const q = steps[i];
        const e = q.edge;
        const next = steps[i + 1];
        const right = lanes(e.road, e.dir) - 1;
        const exits = next && e.moves?.get(next.edge);
        q.lane = approachLane(e, next);

        if (
            !exits &&
            right >= 2 &&
            q.lane === right &&
            (!next || Math.abs(movement(e, next.edge)) < 0.32)
        ) {
            q.lane = Math.floor(right * 0.5);
        }

        if (!next) {
            continue;
        }

        const delta = movement(e, next.edge);
        const stripe = q.exit < 213 && exits ? hint(e, next.edge, exits) : null;

        if (stripe || Math.abs(delta) > 0.42) {
            selected = stripe;
        }
    }

    for (let i = 1; i < steps.length; i++) {
        const prev = steps[i - 1],
            q = steps[i];

        const lane = prev.edge.moves?.get(q.edge)?.[prev.lane];
        q.enter = lane >= 0 ? Math.min(lane, lanes(q.edge.road, q.edge.dir) - 1) : q.lane;
    }

    return selected;
};

// a junction crossing may have several short legs inside the centre island
export const getNextTurn = steps => {
    for (let i = 1; i < steps.length; i++) {
        const previous = steps[i - 1];
        const e = previous.edge;
        const n = steps[i].edge;
        let turn = movement(e, n);
        const exits = e.moves?.get(n);

        if (exits && e.road.arrows?.entry === e) {
            const mark = direction(e, n, exits);

            if (mark === 'S') {
                continue;
            }

            turn = mark === 'L' ? Math.min(-0.452, turn) : Math.max(0.452, turn);
        }

        if (Math.abs(turn) < 0.31) {
            continue;
        }

        return {street: getStreetName(n.road, n.start), toTurn: previous.exit, turn};
    }
};

const pose = (section, at) => {
    const {edge: e, lane, enter} = section;
    const {road: r, start, dir} = e;
    const t = clamp(at, 0, e.length);
    const d = start + t * dir;

    const f =
        enter === null || enter === undefined || enter === lane
            ? 1
            : clamp(
                  (t - section.into) / Math.max(1, Math.min(51, section.straight - section.into)),
                  0,
                  1,
              );

    const l = f >= 1 ? lane : enter + (lane - enter) * f * f * (3 - 2 * f);
    const p = vector(e, t, l);
    p.h = r.lift(d);
    p.tilt = Math.atan((r.alt(d + 1.4) - r.alt(d - 1.4)) / 2.8) * dir;
    return p;
};

// the marks stay anchored to the lane, including the arc joining the two carriageways
export const drawRoute = (steps, draw) => {
    if (steps.length === 0) {
        return;
    }

    let offset = 0;
    let into = 0;
    const placed = [];

    const mark = (p, d) => {
        for (const q of placed) {
            if ((p.x - q.x) ** 2 + (p.z - q.z) ** 2 < 3.531 ** 2) {
                return;
            }
        }

        placed.push(p);
        draw(p, d);
    };

    const spacing = 6.779;

    for (let i = 0; i < steps.length; i++) {
        const q = steps[i];
        const e = q.edge;
        const next = steps[i + 1];
        const stop = next?.edge === e.reverse;
        const bend = next && !stop ? turning(e, next.edge, q.lane, next.enter) : null;
        const end = bend ? bend.start : q.b;
        q.straight = end;
        q.into = into;
        const start = Math.max(into, q.a);
        const limit = Math.min(end, start + 139 - offset);

        for (
            let t = end - 1.717 - Math.max(0, Math.ceil((end - 1.717 - limit) / spacing)) * spacing;
            t >= start;
            t -= spacing
        ) {
            const d = offset + t - start;

            if (d < 6 || d > 139 || (d > 23 && end - t > 27)) {
                continue;
            }

            mark(pose(q, t), d);
        }

        if (!bend || offset >= 139) {
            return;
        }

        offset += Math.max(0, end - start);
        const progress = start > end ? 0.5 * clamp((start - end) / (e.length - end), 0, 1) : 0;
        const until = next.b < bend.into ? 0.5 + (0.5 * next.b) / bend.into : 1;
        const count = Math.max(1, Math.round((bend.len - 1.47) / spacing));
        const deck = e.road.lift(e.start + bend.start * e.dir);
        const destination = next.edge.road.lift(next.edge.start + bend.into * next.edge.dir);

        for (let k = 0; k < count; k++) {
            const u = (k + 0.5) / count;
            const d = offset + (u - progress) * bend.len;

            if (u < progress || u > until || d < 6 || d > 139) {
                continue;
            }

            if (d > 24 && Math.abs(bend.turn) < 0.208 && e.road === next.edge.road) {
                continue;
            }

            const p = getPointOnBend(bend, u * bend.len, {});
            p.h = deck + (destination - deck) * u;
            p.tilt = Math.atan2(destination - deck, Math.max(0.01, bend.len));
            mark(p, d);
        }

        offset += bend.len * (until - progress);

        if (offset >= 139) {
            return;
        }

        ({into} = bend);
    }
};
