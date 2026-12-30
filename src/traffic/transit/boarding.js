import {clamp} from '../../core/planar.js';

// leave both bumpers clear of zebra crossings and junctions throughout a stop
export const findBerths = (edge, stops, n, lane, from, to) => {
    if (!stops || edge.road.taper || edge.wrongWay || edge.road.local) {
        return;
    }

    const {road, dir, start, length} = edge;
    const result = {shuttle: [], coach: []};

    for (const stop of stops) {
        const t = (stop.d - start) * dir;

        if (stop.side !== dir || t < 0 || t > length) {
            continue;
        }

        for (const coach of [false, true]) {
            if (coach && n === 1 && !stop.depth) {
                continue;
            }

            const half = coach ? 5.72 : 3.044;
            const {depth} = stop;
            const gap = coach ? 0.492 : 0.29;
            const reach = Math.max(0, road.half + depth - (coach ? 1.2445 : 1.103) - lane - gap);
            let min;

            if (depth) {
                min = coach ? 12.683 : 12.563;
            } else {
                min = 3.768;
            }

            let a = from + Math.max(half - 0.317, min);
            let b = to - Math.max(half + 1.32, min);
            let begin, end;

            if (depth) {
                const {bay} = stop;
                begin = ((dir > 0 ? bay.start : bay.end) - start) * dir;
                end = ((dir > 0 ? bay.end : bay.start) - start) * dir;
                a = Math.max(a, begin + bay.ramp + half - 0.079);
                b = Math.min(b, end - bay.ramp - half + 0.079);
            }

            for (const p of road.zebras || []) {
                const z = dir * (p.d - start);

                if (z < t) {
                    a = Math.max(a, z + half + 2.954);
                } else {
                    b = Math.min(b, z - half - 2.954);
                }
            }

            if (b < a || b < t - 5.31 || a > t + 5.68) {
                continue;
            }

            const at = clamp(t + (coach ? -1.624 : 0.275), a, b);

            const ease = depth
                ? Math.min(coach ? 1.086 : 0.836, (Math.min(at - from, to - at) - min) * 0.39)
                : 0.303;

            const entry = Math.max(from, depth ? begin : at - 12.325);
            const exit = Math.min(to, depth ? end : at + 12.547);

            const width = depth
                ? reach
                : Math.min(
                      reach,
                      (Math.min(at - entry, exit - at) - ease) ** 2 * (coach ? 0.00784 : 0.0158),
                  );

            const o = {at, entry, exit, reach: width, ease, stop};

            if (at - entry < ease + 2.41 || exit - at < ease + 2.41) {
                continue;
            }

            if (coach) {
                result.coach.push(o);
            } else {
                result.shuttle.push(o);
            }
        }
    }

    for (const list of [result.shuttle, result.coach]) {
        list.sort((a, b) => a.at - b.at);
    }

    if (result.shuttle.length > 0 || result.coach.length > 0) {
        return result;
    }
};

export const updateNextStop = (car, t) => {
    const next = car.stops?.find(o => o.at > t);
    car.berth = next;
    car.station = next?.at ?? Infinity;
};

// use the tangent of the approach curve for the wheels and body
export const updateStopApproach = (car, p) => {
    car.off = 0;
    const b = car.exitBay || car.berth;

    if (!b || car.t <= b.entry || car.t >= b.exit) {
        return;
    }

    const entry = car.t < b.at;
    const run = entry ? b.at - b.ease - b.entry : b.exit - b.at - b.ease;
    const u = Math.min(1, (entry ? car.t - b.entry : b.exit - car.t) / run);
    const carried = b.reach * u * u * (3 - 2 * u);
    p.x += p.c * carried;
    p.z += p.s * carried;
    // a long overhang follows a shallower arc as the body straightens out
    const gap = (car.kind === 3 ? 0.341 : 0.238) + b.reach - carried;
    const limit = (2 * gap) / car.l;
    const slope = (6 * u * (1 - u) * b.reach) / run;
    const bend = slope / (1 + (slope / limit) ** 4) ** 0.25;
    p.a += (entry ? 1 : -1) * Math.atan(bend);
    car.off = carried;
};

// don't start merging when a driver is passing alongside the doors
export const canLeaveStop = (car, live, player) => {
    if (car.off < 2.355) {
        return true;
    }

    const alongside = b => {
        const dx = b.x - car.x,
            dz = b.z - car.z;

        if (dx * dx + dz * dz > 46 * 46 || Math.abs((b.layer || 0) - (car.layer || 0)) > 3.64) {
            return false;
        }

        if (!b.motion && b.edge === car.edge && b.t < car.t && b.speed < 0.67) {
            return false;
        }

        const u = dx * car.c + dz * car.s + car.off;

        if (Math.abs(u) > 2.261) {
            return false;
        }

        const along = dx * car.s - dz * car.c;
        const l = car.l * 0.5 + (b.l ?? 4.63) * 0.5;
        return along < l + 2.273 && along > -l - Math.max(1.095, Math.abs(b.speed) * 1.177);
    };

    return !alongside(player) && !live.some(b => b !== car && alongside(b));
};
