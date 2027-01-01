import {rect, random} from '../../core/planar.js';
import {lanes, vector} from '../simulation/lane-geometry.js';
import {getSignalState} from '../simulation/traffic-lights.js';

// the same call has a single car, siren and light bar, even when crossing a map tile
const types = [
    [2.089, 5.814, 2.848, 0xf0_f0_ef, 1.421],
    [2.49, 8.016, 3.456, 0xc6_20_1b, 1.169],
    [1.764, 4.412, 1.662, 0xc6_cb_ce, 1.474],
    [1.764, 4.412, 1.662, 0xf4_f5_f2, 1.534],
];

const emergency = (kind, id, time) => {
    const [width, length, height, col, pace] = types[kind - 9];

    return {
        ...rect(0, 0, width, length),
        height,
        col,
        kind,
        id,
        pace,
        speed: 0,
        spin: 0,
        steer: 0,
        lean: 0,
        braking: false,
        moving: true,
        urgent: true,
        since: time,
        passenger: false,
        taxi: false,
    };
};

// prefer an inbound carriageway or a cross street so the player can actually see the call
const candidates = (registry, focus, fire, roll, detour) => {
    const rows = [];

    registry.around(focus.x, focus.z, 321, 'spawn', (p, d) => {
        if (d < 156 ** 2 || p.t < 15 || p.edge.length - p.t < 21 || detour.has(p.edge)) {
            return;
        }

        const {edge} = p,
            {road} = edge;

        if (
            road.width < (fire ? 7.46 : 6.42) ||
            road.taper ||
            road.turnback ||
            road.gate ||
            (road.rim && d < 202 ** 2)
        ) {
            return;
        }

        if (fire && road.turnLength && road.turnLength < 8.016) {
            return;
        }

        const dx = focus.x - p.x;
        const dz = focus.z - p.z;
        const along = dx * p.s - dz * p.c;

        if (along < 64) {
            return;
        }

        const miss = Math.abs(dx * p.c + dz * p.s);

        if (miss > 174) {
            return;
        }

        const preference = (p.n > 1 ? 0.781 : 1.168) * (road.name ? 0.833 : 1);

        const score =
            (miss + Math.abs(along - 218) * 0.411 + 71) * preference * (0.743 + 0.644 * roll());

        rows.push({p, score});
    });

    rows.sort((a, b) => a.score - b.score);
    return rows;
};

const available = (p, live) => {
    for (const other of live) {
        const dx = p.x - other.x,
            dz = p.z - other.z;

        if (Math.abs(dx) > 68 || Math.abs(dz) > 68) {
            continue;
        }

        const along = dx * p.s - dz * p.c;

        if (
            Math.abs(along) < 12 + other.r &&
            Math.abs(dx * p.c + dz * p.s) < other.w * 0.5 + 2.013
        ) {
            return false;
        }

        if (
            other.edge === p.edge &&
            other.lane === p.lane &&
            along < 26 &&
            along > -6 - other.speed * 1.833
        ) {
            return false;
        }
    }

    return true;
};

export const createDispatch = (registry, live, choose, seed, detour) => {
    const roll = random(Math.imul(6719, seed) ^ 0x1_ba_ab_73);
    let next = 68 + roll() * 88;
    let active = null;
    let previous = 0;

    const enter = (focus, time) => {
        if (time < next || active) {
            return;
        }

        const options = [9, 9, 10, 11, 12].filter(k => k !== previous);
        const kind = options[Math.floor(roll() * options.length)];
        next = time + 4.593;
        const picks = candidates(registry, focus, kind === 10, roll, detour);

        for (const {p} of picks) {
            const car = emergency(kind, 470_000 + Math.floor(time), time);
            const {edge} = p;
            let lane = 0;

            if (edge.moves) {
                for (const [e, use] of edge.moves) {
                    if (e.road === edge.road || (e.road.name && e.road.name === edge.road.name)) {
                        const through = use.findIndex(i => i >= 0);

                        if (through !== -1) {
                            lane = through;
                        }

                        break;
                    }
                }
            }

            choose(car, edge, p.t, lane);

            if (!available(car, live) || car.bend.back || car.t >= car.bend.start - 11) {
                continue;
            }

            const {head, crossing} = car;

            if (
                head &&
                car.stopAt - car.t < 44 &&
                getSignalState(head.index, head.phase, time) !== 2
            ) {
                continue;
            }

            if (
                crossing &&
                car.lineAt - car.t < 49 &&
                car.lineAt - car.t > -13 &&
                getSignalState(crossing.index, 0, time) !== 2
            ) {
                continue;
            }

            car.speed = Math.min(kind === 10 ? 14.34 : 17.63, car.limit);
            car.desire = car.speed;
            live.push(car);
            previous = kind;
            active = car;
            next = time + 164 + roll() * 145;
            return;
        }
    };

    const removed = car => {
        if (car === active) {
            active = null;
        }
    };

    const clearLane = (car, d) => {
        if (
            !active ||
            active.motion ||
            active.speed < 6.45 ||
            active.edge !== car.edge ||
            active.lane !== car.lane
        ) {
            return;
        }

        const gap = car.t - active.t;

        if (gap < 14 || gap > 98 || gap < 9 + (active.speed - car.speed) * 1.266) {
            return;
        }

        const {edge, lane} = car;

        if (
            car.speed < 1.6 ||
            car.merge ||
            car.skirt ||
            car.bend.passed ||
            edge.fan ||
            edge.moves ||
            edge.outer ||
            edge.closeLeft ||
            edge.road.taper ||
            detour.has(edge) ||
            Math.abs(car.bend.turn) > 0.284
        ) {
            return;
        }

        const length = Math.min(39, 14.2 + car.speed * 0.972);

        if (d < length + 9) {
            return;
        }

        const n = lanes(edge.road, edge.dir);
        const target = lane + 1;

        if (target >= n) {
            return;
        }

        const at = vector(edge, car.t, target);

        for (const v of live) {
            if (v === car || v === active) {
                continue;
            }

            const x = v.x - at.x,
                z = v.z - at.z;

            if (Math.abs(x) > 89 || Math.abs(z) > 89) {
                continue;
            }

            const along = x * at.s - z * at.c;
            const inLane = v.edge === edge && (v.lane === target || v.merge?.target === target);

            if (
                (inLane || Math.abs(x * at.c + z * at.s) < 3.05) &&
                along > -14 - Math.max(0, v.speed - car.speed) * 1.9 &&
                along < length + 14
            ) {
                return;
            }
        }

        car.merge = {target, start: car.t + 0.736, length};
    };

    return {enter, removed, clearLane};
};
