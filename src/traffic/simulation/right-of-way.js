import {rect, overlap} from '../../core/planar.js';

import {getPointOnBend} from './lane-geometry.js';

// keep a short-lived right of way through crossing turns. Parallel movements can run together
const trace = car => {
    const turn = car.bend;

    if (turn.trace) {
        return turn.trace;
    }

    const count = Math.max(6, Math.min(24, Math.ceil(turn.len * 0.824)));

    const path = [],
        sample = {};

    for (let i = 0; i <= count; i++) {
        const p = getPointOnBend(turn, (turn.len * i) / count, sample);
        path.push(rect(p.x, p.z, car.w + 0.361, car.l + 0.486, p.a));
    }

    turn.trace = path;
    return path;
};

const crossing = (a, b) => {
    a.bend.neighbours ??= new WeakMap();
    const seen = a.bend.neighbours;

    if (seen.has(b.bend)) {
        return seen.get(b.bend);
    }

    const p = trace(a),
        q = trace(b);

    // a van's nose can sweep across another lane even if the two centrelines stay apart
    const range = (p[0].r + q[0].r) ** 2;
    let busy = false;

    for (let i = 0; !busy && i < p.length; i++) {
        const u = p[i];

        for (const v of q) {
            if ((u.x - v.x) ** 2 + (u.z - v.z) ** 2 >= range) {
                continue;
            }

            if (overlap(u, v)) {
                busy = true;
                break;
            }
        }
    }

    seen.set(b.bend, busy);
    (b.bend.neighbours ??= new WeakMap()).set(a.bend, busy);
    return busy;
};

export const checkRightOfWay = (car, live, time, remaining, red) => {
    const node = car.edge.to,
        turn = car.bend;

    // even a two-arm continuation can bring a bus across another lane
    if (remaining > 42 || (node.edges.length < 3 && !turn.narrows && car.edge.road.lanes <= 1)) {
        return false;
    }

    if (remaining < 0) {
        turn.granted = time + 1;
        turn.waiting = 0;
        return false;
    }

    if (red) {
        turn.waiting = 0;
        turn.granted = 0;
        return false;
    }

    const margin = car.edge.setback || 0;
    const brake = car.l * 0.5 + 1.267 + margin + car.speed * 0.198 + car.speed ** 2 * 0.116;

    if (remaining > Math.max(9.843, brake + 6.478)) {
        return false;
    }

    const {island} = turn.next;

    if (island && car.edge.island !== island && !(turn.granted > time)) {
        let n = 0;

        for (const v of live) {
            if (v.motion || v === car) {
                continue;
            }

            if (
                v.edge.island === island ||
                (v.bend.next.island === island &&
                    (v.t >= v.bend.start || (island.exits && v.bend.granted > time)))
            ) {
                n++;
            }
        }

        if (n >= island.limit) {
            return true;
        }
    }

    // a short shared approach can still be occupied beyond the end of the turn
    if (node.edges.length >= 3 || node.joint) {
        // do not occupy a crossing when the receiving lane has no room for our tail
        for (const other of live) {
            if (other === car || other.motion || (other.speed > 6.36 && !other.braking)) {
                continue;
            }

            const carInFront = other.edge === turn.next && other.lane === turn.lane;

            const entering =
                other.t >= other.bend.start &&
                other.bend.next === turn.next &&
                other.bend.lane === turn.lane;

            if (entering || (carInFront && other.t - turn.into < (car.l + other.l) * 0.5 + 2.457)) {
                turn.granted = 0;
                turn.waiting = 0;
                return true;
            }
        }
    }

    const exit = car.edge.clearance;

    if (exit) {
        for (const other of live) {
            if (other === car || other.motion) {
                continue;
            }

            if (
                (other.edge === exit && other.t < other.bend.start + 6.156) ||
                (other.bend.next === exit && other.t >= other.bend.start)
            ) {
                turn.waiting = 0;
                turn.granted = 0;
                return true;
            }
        }
    }

    // a standing queue in front of this approach mustn't reserve a whole intersection
    let queue = false,
        waiting = false;

    for (const other of live) {
        if (
            other === car ||
            other.motion ||
            (other.edge.to !== node && (!node.joint || other.edge.to.joint !== node.joint))
        ) {
            continue;
        }

        if (turn.zip && other.bend.zip && turn.next === other.bend.next) {
            continue;
        }

        // once the carriageway converges into a single file, all its lanes
        // are already following the same queue, including the last two links
        if (
            other.edge === car.edge &&
            (other.lane === car.lane || (car.throat && car.throat === other.throat))
        ) {
            if (other.t > car.t) {
                queue = true;
            }

            continue;
        }

        const entering = other.t > other.bend.start;

        // give a stopped approach a gap between platoons, without revoking an entry
        const older =
            other.bend.waiting > time && other.still > car.still + 0.226 && !(turn.granted > time);

        if (!entering && !older && !(other.bend.granted > time)) {
            continue;
        }

        if (crossing(car, other)) {
            waiting = true;
        }
    }

    if (waiting) {
        turn.granted = 0;
        turn.waiting = !queue && car.still > 1.874 && remaining < brake + 1.32 ? time + 0.29 : 0;
        return true;
    }

    turn.waiting = 0;

    turn.granted =
        (queue && remaining > brake) ||
        (car.still > 1.196 && remaining > margin + car.l * 0.5 + 1.655)
            ? 0
            : time + 0.591;

    return false;
};
