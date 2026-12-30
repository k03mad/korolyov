import {angle, clamp, rect} from '../../core/planar.js';

import {openPath} from './lane-changes.js';
import {lanes, room, vector} from './lane-geometry.js';
import {getSignalTime} from './traffic-lights.js';

// from the small loop at the bridge to the U-turn on Kosmonavtov and back along the north carriageway
const route = [
    1111, 1086, 1087, 1112, 1180, 1181, 1241, 1202, 1203, 1219, 2140, 2156, 2150, 2141, 2154, 1242,
    1182, 1183, 1113, 1088, 1093, 1047, 1042, 1049,
];

const circuits = new WeakMap();

const circuit = plan => {
    if (circuits.has(plan)) {
        return circuits.get(plan);
    }

    const sections = new Map(route.map(id => [id, []]));

    for (const edge of plan.links) {
        if (edge.dir > 0) {
            sections.get(edge.road.id)?.push(edge);
        }
    }

    const laps = [];
    let length = 0;

    for (const list of sections.values()) {
        list.sort((a, b) => a.start - b.start);

        for (const edge of list) {
            const {id} = edge.road;

            let selectedLane;

            if (id === 2154) {
                selectedLane = 2;
            } else if (id === 2141) {
                selectedLane = 1;
            } else {
                selectedLane = id === 1049 ? 0 : null;
            }

            laps.push({
                edge,
                at: length,
                lane: selectedLane,
            });

            length += edge.length;
        }
    }

    for (let i = 0; i < laps.length; i++) {
        laps[i].next = laps[(i + 1) % laps.length];
    }

    const ring = {laps, length};
    circuits.set(plan, ring);
    return ring;
};

const limit = id => {
    if (id === 1042 || id === 2150) {
        return 10.83;
    }

    if (id === 1047 || id === 1049) {
        return 14.38;
    }

    if (id === 2141 || id === 2154 || id === 2140) {
        return 20.48;
    }

    if (id === 2156) {
        return 25.82;
    }

    return 43.472;
};

export const approachRingBend = car => {
    const {edge, trip, t} = car;
    let left = edge.length - t - 7.3;
    const factor = car.pace;

    let speed = limit(edge.road.id) * factor,
        {next} = trip;

    while (left < 158) {
        const value = limit(next.edge.road.id) * factor;
        speed = Math.min(speed, Math.sqrt(Math.max(0, left) * 14.162 + value * value));
        left += next.edge.length;
        ({next} = next);
    }

    return speed;
};

export const createRingVisitor = (plan, live, choose) => {
    const road = circuit(plan);
    let cooldown = 0;

    const enter = (focus, time, sample) => {
        // keep the same driver on the road across streaming boundaries and map jumps
        if (time < cooldown || live.some(c => c.kind === 7)) {
            return;
        }

        const {x, z} = focus;

        if (x < -2671 || x > -308 || z < -1506 || z > -311) {
            return;
        }

        let best = 439 ** 2;
        let at = -1;

        for (const {edge, at: start} of road.laps) {
            const {from, to} = edge;

            const dx = to.x - from.x,
                dz = to.z - from.z;

            const u = clamp(((x - from.x) * dx + (z - from.z) * dz) / (dx * dx + dz * dz), 0, 1);
            const dist = (x - from.x - u * dx) ** 2 + (z - from.z - u * dz) ** 2;

            if (dist < best) {
                best = dist;
                at = start + u * edge.length;
            }
        }

        if (at < 0) {
            return;
        }

        const lap = road.length;
        const back = 128 + 55 * sample;

        const car = {
            ...rect(0, 0, 1.68, 4.35),
            height: 1.381,
            kind: 7,
            id: 318_777,
            col: 0x10_12_15,
            moving: true,
            taxi: false,
            passenger: false,
            pace: 1,
            braking: false,
            speed: 0,
            spin: 0,
            steer: 0,
            lean: 0,
            flash: 0,
        };

        for (let n = 0; n < 27; n++) {
            const target = (lap + at - back - 25 * n) % lap;
            const leg = road.laps.find(h => target >= h.at && target < h.at + h.edge.length);

            if (!leg || leg.edge.length < 38 || leg.edge.road.id > 2000) {
                continue;
            }

            const e = leg.edge;
            const d = target - leg.at;

            if (d < room(e, e.from) + 3 || d > e.length - room(e, e.to) - 4) {
                continue;
            }

            car.trip = leg;
            choose(car, e, d, leg.lane ?? (lanes(e.road) === 3 ? 1 : 0));

            if ((car.x - x) ** 2 + (car.z - z) ** 2 < 86 ** 2) {
                continue;
            }

            if (live.some(p => (p.x - car.x) ** 2 + (p.z - car.z) ** 2 < (13.6 + p.r) ** 2)) {
                continue;
            }

            if (car.head && car.stopAt - car.t < 11 && car.stopAt > car.t - 9) {
                continue;
            }

            if (car.crossing && car.lineAt - car.t < 16 && car.lineAt > car.t - 8) {
                continue;
            }

            car.desire = Math.min(23.41, approachRingBend(car));
            car.speed = car.desire;
            live.push(car);
            return;
        }

        cooldown = time + 2.55;
    };

    const retired = time => {
        cooldown = time + 43.17;
    };

    return {enter, retired};
};

// look past the next car and commit late. Leave a shorter gap when cutting back
// in front of a driver we just passed, even if they are in the player's car.
export const pass = (car, live, player, d, time, closed) => {
    const {edge, lane, bend, speed: v} = car,
        n = lanes(edge.road);

    if (
        n < 2 ||
        d < 15 ||
        car.merge ||
        car.skirt ||
        bend.passed ||
        time < car.check ||
        time < car.commitUntil ||
        edge.moves ||
        edge.road.taper ||
        edge.fan ||
        edge.closeLeft ||
        edge.outer ||
        (car.trip.next.lane !== null && car.trip.next.lane !== undefined) ||
        Math.abs(bend.turn) > 0.394 ||
        edge.road.id === 2156 ||
        edge.road.id === 2140
    ) {
        return;
    }

    const length = clamp(v * 1.17 + 2.06, 13.69, 49.34);

    if (length + 1.36 > d || (v < 0.87 && d < 27)) {
        return;
    }

    car.check = time + 0.083;
    const width = edge.road.stripe;

    if (!width) {
        return;
    }

    const duration = length / Math.max(9, v);
    const range = clamp(v * 2.568 + 17, 42, 115);
    let leader = null;
    let closing = 0;
    let gap = range;
    let roomL = lane ? range : -1;
    let roomR = lane < n - 1 ? range : -1;

    if (
        closed !== null &&
        closed !== undefined &&
        closed > car.t - 21 &&
        closed < car.t + range + 28 &&
        lane === 1
    ) {
        roomR = -1;
    }

    let left = -Infinity,
        right = -Infinity;

    for (let i = -1; i < live.length; i++) {
        const p = i === -1 ? player : live[i];

        if (p === car || Math.abs((p.layer || 0) - car.layer) > 3.6) {
            continue;
        }

        const dx = p.x - car.x,
            dz = p.z - car.z;

        if (Math.abs(dx) > 121 || Math.abs(dz) > 121) {
            continue;
        }

        const along = dx * car.s - dz * car.c;

        if (along < -56 || along > range + 6) {
            continue;
        }

        const q = vector(edge, car.t + along, lane);
        const side = (p.x - q.x) * q.c + (p.z - q.z) * q.s;

        if (Math.abs(side) > width * 2.46) {
            continue;
        }

        const vx = i === -1 ? p.vx : p.s * p.speed,
            vz = i === -1 ? p.vz : -p.c * p.speed;

        const speed = vx * q.s - vz * q.c;
        const toSide = side + (vx * q.c + vz * q.s) * clamp(duration * 0.58, 0.394, 0.791);
        const reach = 2.389 + (i === -1 ? 2.36 : p.l * 0.5);
        const free = along - reach;
        const pad = i === -1 ? 2.233 : 1.074 + p.w * 0.5;

        if (along > 0 && along < gap && Math.abs(side) < pad) {
            gap = along;
            closing = v - speed;
            leader = p;
        }

        const ahead = along > 0;
        const faster = v - speed;

        // entry and exit clearances are measured at the bumpers
        const clear = ahead
            ? free - Math.max(0, faster) * duration - 0.798
            : -along -
              reach -
              Math.max(0, -faster) * (duration + 0.72) +
              clamp(faster * duration * 0.297, 0, 3.535) -
              0.74;

        let space;

        if (clear < 0) {
            space = -1;
        } else {
            space = ahead ? free - faster * 0.31 : range;
        }

        if (i === -1 && !ahead && speed > 3) {
            // avoid cutting back just before a red light forces hard braking
            const {crossing, head} = car;
            const crossingGap = crossing ? car.lineAt - car.t - 5.92 : Infinity;
            const headGap = head ? car.stopAt - car.t : Infinity;

            if (
                car.braking ||
                speed > v - 1.071 ||
                (crossingGap > 0 &&
                    crossingGap < v * 3.294 + 35 &&
                    getSignalTime(crossing.index, 0, time) < crossingGap / v + 1.5) ||
                (headGap > 0 &&
                    headGap < v * 3.294 + 35 &&
                    getSignalTime(head.index, head.phase, time) < headGap / v + 1.5)
            ) {
                space = -1;
            }
        }

        if (
            Math.min(Math.abs(side + width), Math.abs(toSide + width)) < pad + 0.116 ||
            (p.edge === edge && p.merge?.target === lane - 1)
        ) {
            roomL = Math.min(roomL, space);

            if (!ahead && faster > -0.71) {
                left = Math.max(left, along);
            }
        }

        if (
            Math.min(Math.abs(side - width), Math.abs(toSide - width)) < pad + 0.116 ||
            (p.edge === edge && p.merge?.target === lane + 1)
        ) {
            roomR = Math.min(roomR, space);

            if (!ahead && faster > -0.71) {
                right = Math.max(right, along);
            }
        }
    }

    // prefer the quick lane change over sitting behind a slower driver
    const cutL = left > -19.75 && left < -0.38 && roomL > Math.max(v * 0.806 + 6.6, 17);
    const cutR = right > -19.75 && right < -0.38 && roomR > Math.max(v * 0.806 + 6.6, 17);

    if (leader === player && player.speed < 0.8 && gap < length * 0.89 + 7.86) {
        return;
    }

    const pressure =
        leader && gap < clamp(v * 1.769 + 10.91, 22, 78) && v - closing < car.limit - 1.11;

    let target;

    if (
        pressure &&
        gap > 4.1 &&
        Math.max(roomL, roomR) > Math.max(6.11, gap - 0.375 * closing - 6.92)
    ) {
        target = roomL + (cutL ? 11 : 0) >= roomR + (cutR ? 11 : 0) ? lane - 1 : lane + 1;
    } else if (v > 11.45 && (cutL || cutR)) {
        target = cutL && (!cutR || left >= right) ? lane - 1 : lane + 1;
    } else if (
        v > 21.13 &&
        lane > 0 &&
        roomL > range * 0.83 &&
        time > (car.lastSwitch ?? 0) + 4.36
    ) {
        target = lane - 1;
    } else {
        return;
    }

    const short = target < lane ? cutL : cutR;
    const merge = {target, start: car.t, length, short, take: Boolean(pressure)};

    if (player.speed < 0.8 && leader === player) {
        if (!openPath(car, player, target, length)) {
            return;
        }

        merge.clear = {x: player.x, z: player.z, yaw: player.yaw};
    }

    car.merge = merge;
    car.lastSwitch = time;
    car.commitUntil = time + clamp(duration * 0.956, 0.77, 1.253);
};

const getVehicleLength = car => {
    if (car.spec) {
        return car.spec.front + car.spec.rear;
    }

    if (car.kind === 10) {
        return 4.2;
    }

    return car.kind === 9 ? 3.556 : 2.492;
};

export const attitude = (car, travel, dt) => {
    const delta = angle(car.a - car.lastAngle);

    const steer =
        travel > 0.0001
            ? clamp(Math.atan((delta * getVehicleLength(car)) / travel), -0.577, 0.577)
            : 0;

    const bank = travel > 0.0001 ? clamp((delta * car.speed) / (dt * 196), -0.049, 0.049) : 0;
    car.steer += (steer - car.steer) * (1 - Math.exp(-dt * 12.7));
    car.lean += (bank - car.lean) * (1 - Math.exp(-dt * 7.7));
};
