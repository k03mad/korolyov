import {line} from '../../../city/roads/network.js';
import {clamp} from '../../../core/planar.js';

const key = p => Math.round(p.x * 10) + Math.round(p.z * 10) * 1e6;
const ease = t => t * t * (3 - 2 * t);

// signed lateral offsets on the feeder road and at the two cloverleaf exits
const spacing = new Map([
    [610, [1, -1.749, 67, 121]],
    [282, [1, 1.774, 122, 229]],
    [1432, [1, 5.19, 4.97, 36.214]],
    [1452, [0, 5.19, 4.97, 36.214]],
    [1438, [1, 3.376, 14.61, 64.35]],
    [1439, [0, 3.376, 14.61, 64.35]],
    [1454, [1, 5.134, 21.64, 55.37]],
    [1453, [0, 5.134, 19.18, 49.75]],
]);

// the centre lines on Bolshevskoe meet at one node but the asphalt is three lanes wide
const bolshevoFork = roads => {
    const west = roads[633];
    const east = roads[635];
    const gap = west.half + east.half;
    const shifts = [];

    for (const [road, other, side] of [
        [west, east, 1],
        [east, west, -1],
    ]) {
        const head = road.marks.at(side === 1 ? 0 : -1);
        head.junction = {x: head.x, z: head.z};

        for (const p of road.rows) {
            const d = Math.abs(p.d - head.d);

            if (d > 64.12) {
                continue;
            }

            const q = other.at(side === 1 ? east.length - d : d);
            const width = (p.x - q.x) * p.c + (p.z - q.z) * p.s;
            const move = road.half * clamp((gap - width - 0.067) / gap, 0, 1);

            if (move > 0) {
                shifts.push([p, move]);
            }
        }
    }

    for (const [p, move] of shifts) {
        p.x += p.c * move;
        p.z += p.s * move;
    }

    for (const road of [west, east]) {
        Object.assign(road, line(road.rows));
    }
};

// survey lines meet on the axis of the motorway. The paved slip lane
// actually follows its outer edge until the two carriageways separate.
export const adjustSlipRoadGeometry = roads => {
    bolshevoFork(roads);
    const joins = new Map();

    for (const road of roads) {
        if (!road.rim) {
            continue;
        }

        for (const p of road.marks) {
            const k = key(p);

            if (!joins.has(k)) {
                joins.set(k, {});
            }

            const j = joins.get(k);

            if (p.d > 0) {
                j.inlet = {r: road, p};
            }

            if (p.d < road.length) {
                j.outlet = {r: road, p};
            }
        }
    }

    for (const road of roads) {
        if (road.rim || road.local || !road.oneWay || road.turnback) {
            continue;
        }

        let changed = false;

        for (const end of [false, true]) {
            const head = road.marks.at(end ? -1 : 0);
            const join = joins.get(key(head));

            if (!join?.outlet || !join.inlet) {
                continue;
            }

            const {inlet, outlet} = join;
            const through = end ? outlet : inlet;
            const beside = end ? inlet : outlet;
            const {c, s} = beside.p;
            const angle = Math.abs(head.s * c - head.c * s);

            if (angle > (road.id === 251 ? 0.623 : 0.478) || head.c * c + head.s * s < 0.71) {
                continue;
            }

            const shift = through.r.stripe * (through.r.lanes - 1) * 0.5;

            const dir = end ? -1 : 1,
                span = Math.abs(road.marks.at(end ? -2 : 1).d - head.d);

            const run = Math.min(179, span * 0.972);
            let extent = run;

            for (let d = 19; d < run; d += 3) {
                const p = road.at(head.d + d * dir),
                    q = beside.r.at(beside.p.d + d * dir);

                if ((p.x - q.x) * q.c + (p.z - q.z) * q.s > shift * 1.935) {
                    extent = d;
                    break;
                }
            }

            const lead = Math.min(19.2, extent * 0.366);
            head.junction = {x: head.x, z: head.z};

            for (const row of road.rows) {
                const d = Math.abs(row.d - head.d);

                if (d > run) {
                    continue;
                }

                const base = shift * (1 - ease(clamp((d - lead) / (extent - lead), 0, 1)));
                // allow a fan of two lanes to clear the hard shoulder even on the
                // nearly parallel service roads and under the eastern flyover
                const q = beside.r.at(beside.p.d + d * dir);
                const gap = (row.x - q.x) * q.c + (row.z - q.z) * q.s;

                const room =
                    beside.r.stripe * (beside.r.lanes - 1) * 0.5 +
                    Math.min(3.564, d * 0.238) +
                    (road.lanes > 1 ? 1.716 * ease(clamp((d - 12) / 46, 0, 1)) : 0);

                const delta = Math.min((run - d) * 0.396, Math.max(0, room - gap));
                const move = Math.max(base, delta);
                row.x += c * move;
                row.z += s * move;
            }

            changed = true;
        }

        const profile = spacing.get(road.id);

        if (profile) {
            const [end, extra, full, length] = profile;
            const head = road.marks.at(end ? -1 : 0);
            head.junction = {x: head.x, z: head.z};

            for (const p of road.rows) {
                const d = Math.abs(p.d - head.d);
                const delta = extra * ease(clamp((length - d) / (length - full), 0, 1));
                p.x += p.c * delta;
                p.z += p.s * delta;
            }

            changed = true;
        }

        if (changed) {
            Object.assign(road, line(road.rows));
        }
    }
};

const taper = (road, dir, start, length) => {
    road.taper = {dir, origin: dir * start, end: 0, length, slip: true};
};

export const configureSlipLaneTurns = plan => {
    for (const node of plan.vertices) {
        if (node.edges.length === 2) {
            const inroad = node.edges.find(e => e.road.rim && e.wrongWay)?.reverse;
            const next = node.edges.find(e => e.road.rim && !e.wrongWay);

            if (inroad && next && inroad.road.lanes > next.road.lanes) {
                const lane = next.road.lanes - 1;
                inroad.leave = Math.min(inroad.length * 0.66, 43.214);
                next.mergeLane = lane;

                inroad.moves = new Map([
                    [next, Array.from({length: inroad.road.lanes}, (_, i) => Math.min(lane, i))],
                ]);
            }

            continue;
        }

        if (node.edges.length !== 3) {
            continue;
        }

        const through = node.edges.find(e => e.road.rim && e.wrongWay)?.reverse;
        const out = node.edges.find(e => e.road.rim && !e.wrongWay);
        const slip = node.edges.find(e => !e.road.rim);

        if (!through || !out || !slip || slip.road.local) {
            continue;
        }

        const {road} = slip;
        const n = through.road.lanes;
        const m = out.road.lanes;
        road.ramp = true;

        if (slip.wrongWay) {
            const arm = slip.reverse;

            const d = road.at(arm.end),
                p = through.road.at(through.end);

            const angle = Math.max(0.08, Math.abs(d.s * p.c - d.c * p.s));
            const outside = m - 1;

            // resolve a pair of feeder lanes before joining the running lane
            const run = clamp(
                (d.s * p.s + d.c * p.c < 0.879 ? 16.71 : 5.014) / angle,
                22.17,
                51.61,
            );

            arm.leave = Math.min(arm.length * (road.lanes > 1 ? 0.34 : 0.692), run);

            if (n === m) {
                through.leave = Math.min(through.length * 0.717, run + 1.184);
            }

            if (m === n + 2) {
                through.moves = new Map([[out, Array.from({length: n}, (_, i) => i + 1)]]);
            }

            through.priority = true;
            arm.moves = new Map([[out, Array.from({length: road.lanes}, () => outside)]]);

            if (n === m) {
                out.mergeLane = outside;
            }

            if (road.lanes > 1) {
                taper(
                    road,
                    1,
                    arm.end - arm.leave - 3.348,
                    Math.min(83.62, arm.length - arm.leave - 8.37),
                );
            }
        } else {
            // only the kerb lane peels off. Drivers cannot cut across the entire carriageway
            const onwards = Array.from({length: n}, (_, i) => (i < m ? i : -1));
            const branch = Array.from({length: n}, () => -1);
            branch[n - 1] = 0;

            through.moves = new Map([
                [out, onwards],
                [slip, branch],
            ]);

            if (road.lanes > 1) {
                taper(
                    road,
                    -1,
                    slip.start + Math.min(slip.length * 0.27, 17.92),
                    Math.min(71, slip.length * 0.628),
                );
            }
        }
    }
};
