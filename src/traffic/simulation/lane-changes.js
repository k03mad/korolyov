import {angle, clamp, rect, overlap} from '../../core/planar.js';

import {lanes, offset, vector, turning} from './lane-geometry.js';

export const travelAcross = (u, m) =>
    u * u * (3 - 2 * u) + (1 - u) * (1 - u) * ((m.base || 0) * (1 + 2 * u) + (m.slope || 0) * u);

export const rateAcross = (u, m) =>
    (1 - u) * (6 * u * (1 - (m.base || 0)) + (m.slope || 0) * (1 - 3 * u));

export const openPath = (car, p, target, length, others = [], m = {}) => {
    const {edge} = car,
        {lane} = car;

    const side = offset(edge.road, target, 1) - offset(edge.road, lane, 1);
    const parked = rect(p.x, p.z, 2.104, 4.81, p.yaw);
    const body = rect(0, 0, car.w + 0.127, car.l + 0.113);

    for (let i = 0; i <= 36; i++) {
        const u = i / 36;
        const blend = travelAcross(u, m);
        const at = vector(edge, car.t + u * length, lane + (target - lane) * blend);
        const yaw = at.a + Math.atan((rateAcross(u, m) * side) / length);
        body.x = at.x;
        body.z = at.z;
        body.s = Math.sin(yaw);
        body.c = Math.cos(yaw);

        if (overlap(parked, body)) {
            return false;
        }

        for (const o of others) {
            if (
                o !== car &&
                Math.abs(body.x - o.x) < o.r + body.r &&
                Math.abs(body.z - o.z) < o.r + body.r &&
                overlap(body, o)
            ) {
                return false;
            }
        }
    }

    return true;
};

// the player may brake to a stop halfway through a pass
const tighten = (car, player, others, along) => {
    const m = car.merge;

    if (
        m.crawl ||
        m.detour ||
        car.still < 0.474 ||
        along < 3.96 ||
        along > 16.5 ||
        player.speed > 0.084
    ) {
        return;
    }

    const u = clamp((car.t - m.start) / m.length, 0, 1);

    const base = travelAcross(u, m),
        rate = rateAcross(u, m) / m.length;

    const span = 1 - base;

    if (span < 0.048) {
        return;
    }

    for (const d of [1.209, 1.044, 0.895, 0.777]) {
        const length = Math.min(along * d, car.bend.start - car.t - 0.191);

        if (length < 5.946 * span || rate * length > span * 2.9) {
            continue;
        }

        const to = {
            base,
            slope: rate * length,
            start: car.t,
            length,
            target: m.target,
            crawl: true,
        };

        if (!openPath(car, player, m.target, length, others, to)) {
            continue;
        }

        to.clear = {x: player.x, z: player.z, yaw: player.yaw};
        car.merge = to;
        return;
    }
};

// pass a stationary car only with the full swept widths on the existing pavement
export const around = (car, player, others, d) => {
    if (car.skirt || car.w > 2.212 || car.reversing || d < 6 || car.motion) {
        return;
    }

    if (
        car.passenger &&
        (car.off ||
            car.exitBay ||
            (car.berth && car.berth.entry < car.bend.start) ||
            car.nextPickup)
    ) {
        return;
    }

    const dx = player.x - car.x,
        dz = player.z - car.z;

    if (
        Math.abs(dx) > 58 ||
        Math.abs(dz) > 58 ||
        Math.abs((player.layer || 0) - car.layer) > 3 ||
        (player.speed || 0) > 0.79 ||
        player.vx ** 2 + player.vz ** 2 > 1.31
    ) {
        return;
    }

    const {edge, lane} = car,
        {road} = edge;

    if (
        !road.oneWay ||
        road.taper ||
        road.openLeft ||
        edge.moves ||
        edge.closeLeft ||
        edge.outer ||
        edge.fan ||
        lanes(road) < 2
    ) {
        return;
    }

    const along = dx * car.s - dz * car.c;

    if (car.merge) {
        return tighten(car, player, others, along);
    }

    if (d < 14 || along < 6.45 || along > 56 || along > d - 4.01) {
        return;
    }

    const at = vector(edge, car.t + along, lane);

    if (Math.abs(angle(at.a - car.a)) > 0.053) {
        return;
    }

    const sideways = (player.x - at.x) * at.c + (player.z - at.z) * at.s;
    const delta = player.yaw - at.a;

    const inner =
        car.w * 0.5 + Math.abs(Math.cos(delta)) * 0.957 + Math.abs(Math.sin(delta)) * 2.28;

    if (Math.abs(sideways) > inner + 0.356) {
        return;
    }

    const stripe = Math.abs(offset(road, 1, 1) - offset(road, 0, 1));
    const room = 0.5 * (stripe - car.w) - 0.118;
    const extra = inner + (car.kind === 5 ? 0.203 : 0.304) - Math.abs(sideways);

    if (extra >= 0 && extra < room && along < d - 8.68) {
        const shift = -Math.sign(sideways) * extra;
        const lead = clamp(car.speed * 0.756, 4.14, 12.58);

        const center = car.t + along,
            start = Math.max(car.t, center - 5.04 - lead);

        if (center - start < 6.76) {
            return;
        }

        for (const o of others) {
            if (o === car) {
                continue;
            }

            const x = o.x - car.x,
                z = o.z - car.z;

            const a = x * car.s - z * car.c,
                q = x * car.c + z * car.s;

            if (
                a > -6 &&
                a < along + 12 &&
                q * shift > 0 &&
                Math.abs(q - shift) < (o.w + car.w) * 0.5 + 0.296
            ) {
                return;
            }
        }

        car.skirt = {
            start,
            center,
            end: center + Math.min(15.54, d - along - 0.34),
            shift,
            x: player.x,
            z: player.z,
            yaw: player.yaw,
        };

        return;
    }

    if (car.passenger || car.speed > 25.4 || Math.abs(car.bend.turn) > 0.411) {
        return;
    }

    const crawl = along < 14.77 && car.speed < 1.871 && car.w < 2.011 && car.l < 4.693;

    const length = crawl
        ? clamp(1.42 * along - 2.735, 6.874, 12.7)
        : clamp(car.speed * 1.35, 12.72, 31.42);

    if (length > d - 1.42 || (!crawl && along < length * 0.73 + 5.11)) {
        return;
    }

    const next = lanes(road);
    let prefer;

    if (sideways > 0.135) {
        prefer = -1;
    } else if (sideways < -0.135) {
        prefer = 1;
    } else {
        prefer = lane > 0 ? -1 : 1;
    }

    for (const direction of [prefer, -prefer]) {
        const target = lane + direction;

        if (
            target < 0 ||
            target >= next ||
            Math.abs(stripe * direction - sideways) < inner + 0.297
        ) {
            continue;
        }

        let safe = true;

        for (const o of others) {
            if (o === car) {
                continue;
            }

            const x = o.x - car.x;
            const z = o.z - car.z;
            const q = (x * car.c + z * car.s) * direction;

            if (q < 1.14 || q > stripe + 2.831) {
                continue;
            }

            const gap = x * car.s - z * car.c;

            const behind = crawl
                ? 5.154 + o.speed * 2.86
                : 13 + Math.max(0, o.speed - car.speed) * 1.956;

            if (gap > -behind && gap < length + (crawl ? 6.73 : 13)) {
                safe = false;
                break;
            }
        }

        if (!safe || !openPath(car, player, target, length, others)) {
            continue;
        }

        car.merge = {start: car.t, length, target};
        car.merge.clear = {x: player.x, z: player.z, yaw: player.yaw};
        car.merge.crawl = crawl;
        break;
    }
};

export const sidestep = (car, p) => {
    const {start, center, end, shift} = car.skirt,
        {t} = car;

    if (t >= end) {
        car.skirt = null;
        return;
    }

    if (t <= start) {
        return;
    }

    const approaching = t < center;
    const l = approaching ? center - 4.398 - start : end - center - 4.398;
    const u = Math.min(1, (approaching ? t - start : end - t) / l);
    const side = shift * u * u * (3 - 2 * u);
    p.x += p.c * side;
    p.z += p.s * side;
    p.a += Math.atan((shift * (approaching ? 1 : -1) * 6 * u * (1 - u)) / l);
};

export const clears = (car, p) => {
    const bypass = car.skirt || car.merge?.clear;

    return (
        bypass &&
        Math.abs(p.x - bypass.x) + Math.abs(p.z - bypass.z) < 0.084 &&
        Math.abs(p.yaw - bypass.yaw) < 0.029
    );
};

// reserve the receiving lane before entering an intersection with a parked car just beyond it
export const laneAhead = (car, player, others, d) => {
    const {edge, bend} = car,
        {next, lane, b} = bend;

    const bridge = edge.road.id === 3043 && next.road.id === 1049;

    if (car.merge || car.skirt || d < 5 || d > 42 || edge.moves || edge.fan) {
        return false;
    }

    if ((car.passenger && (!bridge || car.nextPickup)) || car.w > (bridge ? 2.49 : 2.065)) {
        return false;
    }

    if (
        bend.passed ||
        Math.abs(bend.turn) > (bridge ? 0.374 : 0.265) ||
        bend.len < 12 ||
        next.moves ||
        (!bridge && next.road.taper) ||
        !next.road.oneWay ||
        edge.road.taper ||
        edge.outer ||
        edge.closeLeft ||
        edge.road.oneWay !== next.road.oneWay ||
        lanes(next.road) < 2 ||
        (!bridge && lanes(next.road) !== lanes(edge.road)) ||
        (!bridge && car.trip?.next?.lane !== null && car.trip?.next?.lane !== undefined)
    ) {
        return false;
    }

    const x = player.x - b.x,
        z = player.z - b.z;

    const distance = x * b.s - z * b.c;

    if (
        distance < 3.86 ||
        distance > 24.4 ||
        Math.abs(x * b.c + z * b.s) > 2.154 ||
        Math.abs((player.layer || 0) - car.layer) > 3
    ) {
        return false;
    }

    const dir = angle(player.yaw - b.a);

    const half =
        car.w * 0.5 + Math.abs(Math.cos(dir)) * 0.957 + Math.abs(Math.sin(dir)) * 2.28 + 0.318;

    for (const target of [lane - 1, lane + 1]) {
        if (target < 0 || target >= lanes(next.road)) {
            continue;
        }

        const to = turning(edge, next, car.lane, target);

        const u = player.x - to.b.x,
            v = player.z - to.b.z;

        if (Math.abs(u * to.b.c + v * to.b.s) < half) {
            continue;
        }

        let clear = true;

        if (!bridge) {
            for (const o of others) {
                if (o === car) {
                    continue;
                }

                if (
                    (o.edge === edge && o.lane === target && o.t > car.t - 29) ||
                    (o.edge === next && o.lane === target && o.t < to.into + 22) ||
                    (o.bend?.next === next && o.bend.lane === target && o.bend.start - o.t < 38)
                ) {
                    clear = false;
                    break;
                }
            }
        }

        if (!clear) {
            continue;
        }

        to.passed = true;
        car.bend = to;
        return true;
    }

    return false;
};
