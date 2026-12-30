import {clamp} from '../core/planar.js';
import {motorcycleSpecs} from '../traffic/motorcycles/dynamics.js';

export const getRidgeHeight = (r, u, v) => {
    if (Math.abs(u) >= r.half || Math.abs(v) >= r.run) {
        return 0;
    }

    if (r.type === 0) {
        const end = Math.max(0, Math.abs(u) - r.half + 0.14) / 0.14;
        const t = (v / r.run) ** 2 + end * end;
        return r.h * (1 - 0.811 * t) * clamp((1 - t) * 6, 0, 1);
    }

    const t = Math.max(0, Math.abs(v) - r.flat) / (r.run - r.flat);
    const edge = clamp((r.half - Math.abs(u)) * 6.142, 0, 1);
    return r.h * (1 - t * t * (3 - 2 * t)) * edge;
};

// each corner sees the profile at its own time, even across a kerb at an angle
// sample the swept tyre so a 50 cm strip cannot disappear between ticks
export const updateRoadShocks = (world, vehicle, dt, axle) => {
    let thud = 0;
    vehicle.frontRest = Math.max(0, vehicle.frontRest - dt);
    vehicle.rearRest = Math.max(0, vehicle.rearRest - dt);
    const nearby = world.humpsAt(vehicle.x, vehicle.z);

    if (vehicle.air || nearby.length === 0) {
        vehicle.loaded = 0;
        vehicle.list = 0;
        vehicle.tip = 0;
        vehicle.rise = 0;
        return;
    }

    const s = Math.sin(vehicle.yaw);
    const c = Math.cos(vehicle.yaw);
    const n = clamp(Math.ceil(((vehicle.speed + 2 * Math.abs(vehicle.turn)) * dt) / 0.167), 1, 9);
    let rise = 0;
    let tip = 0;
    let list = 0;
    let mask = 0;
    let loss = 0;

    for (let i = 0; i < 4; i++) {
        const front = i < 2 ? 1 : -1,
            side = i % 2 ? 1 : -1;

        let track;

        if (world.car) {
            track = front > 0 ? 0.7915 : 0.7965;
        } else {
            track = 0.794;
        }

        const a = side * track * c + front * axle * s,
            b = side * track * s - front * axle * c;

        const x = vehicle.x + a;
        const z = vehicle.z + b;
        const dx = dt * (vehicle.vx - b * vehicle.turn);
        const dz = dt * (vehicle.vz + a * vehicle.turn);
        let top = 0;

        for (const r of nearby) {
            if (Math.abs(r.y - vehicle.y) > 1.63) {
                continue;
            }

            const u = (x - r.x) * r.c + (z - r.z) * r.s;
            const v = (x - r.x) * r.s - (z - r.z) * r.c;
            const dv = dx * r.s - dz * r.c;

            if (Math.abs(v) > r.run + Math.abs(dv)) {
                continue;
            }

            const du = dx * r.c + dz * r.s;

            if (Math.abs(u) > r.half + Math.abs(du)) {
                continue;
            }

            let h = 0,
                peak = 0;

            for (let j = 0; j < n; j++) {
                const level = getRidgeHeight(r, u - (du * j) / n, v - (dv * j) / n);
                h += level;
                peak = Math.max(peak, level);
            }

            top = Math.max(top, h / n);
            const bit = 1 << i;
            const loaded = vehicle.loaded & bit;

            if (peak < r.h * (loaded ? 0.035 : 0.413)) {
                continue;
            }

            mask |= bit;

            if (loaded) {
                continue;
            }

            const speed = Math.abs(dv) / dt;
            const sharp = r.type === 0;
            const kick = clamp(speed * (sharp ? 0.071 : 0.023) - 0.028, 0, 1);

            if (kick > 0.004) {
                const scale = thud > 0 ? 1 : 0.711;

                if (!(front > 0 ? vehicle.frontRest : vehicle.rearRest) && kick * scale > thud) {
                    thud = kick * scale;
                    vehicle.rubber = sharp;
                    vehicle.rearBeat = front < 0;
                    vehicle.knockSide = scale < 1 ? side * 0.36 : 0;
                }

                // compressing the tyre dissipates a little energy along its trajectory
                loss += kick * (sharp ? 0.00332 : 0.00127);
                const pulse = kick * (sharp ? 0.134 : 0.094);
                vehicle.bounce += pulse;
                vehicle.rock += front * pulse * 0.71;
                vehicle.sway += side * pulse * 0.395;
            }
        }

        rise += top * 0.25;
        tip += (front * top) / (4 * axle);
        list += (side * top) / (4 * track);
    }

    vehicle.loaded = mask;
    vehicle.bounce += (rise - vehicle.rise) * 7.461;
    vehicle.rock += (tip - vehicle.tip) * 8.032;
    vehicle.sway += (list - vehicle.list) * 6.458;
    vehicle.rise = rise;
    vehicle.tip = tip;
    vehicle.list = list;

    if (!loss) {
        return;
    }

    vehicle.vx *= 1 - loss;
    vehicle.vz *= 1 - loss;
    vehicle.speed *= 1 - loss;
    vehicle.forward *= 1 - loss;

    if (!thud) {
        return;
    }

    if (vehicle.rearBeat) {
        vehicle.rearRest = 0.046;
    } else {
        vehicle.frontRest = 0.046;
    }

    vehicle.thud = thud;
    vehicle.beat++;
};

const frontAxle = [
    1.364, 1.276, 1.355, 3.006, 1.98, 2.271, 0.6825, 1.315, 1.345, 2.139, 2.561, 1.345, 1.345,
];

const rearAxle = [
    1.364, 1.276, 1.355, 3.006, 1.98, 1.474, 0.6825, 1.177, 1.29, 1.417, 1.639, 1.29, 1.29,
];

const tyre = [
    0.328, 0.328, 0.359, 0.452, 0.374, 0.351, 0, 0.293, 0.314, 0.351, 0.526, 0.314, 0.314,
];

export const getRollingRadius = vehicle =>
    vehicle.kind === 6
        ? motorcycleSpecs[vehicle.bike].rear
        : vehicle.spec?.tyre || tyre[vehicle.kind] || 0.328;

export const updateTrafficRide = (world, vehicle, s, c) => {
    const axle = vehicle.kind === 6 ? motorcycleSpecs[vehicle.bike].axle : 0;

    const front = axle || vehicle.spec?.front || frontAxle[vehicle.kind] || 1.32,
        rear = axle || vehicle.spec?.rear || rearAxle[vehicle.kind] || 1.32;

    const up = world.tyreLift(vehicle.x + front * s, vehicle.z - front * c, vehicle.y);
    const tandem = vehicle.spec?.tandem;
    const lift = d => world.tyreLift(vehicle.x - d * s, vehicle.z + d * c, vehicle.y);
    const down = tandem ? (lift(rear - tandem) + lift(rear + tandem)) * 0.5 : lift(rear);
    const span = front + rear;
    vehicle.y += (up * rear + down * front) / span;
    vehicle.slope += (up - down) / span;
};

const approachLimit = (e, at, gap, initialPace) => {
    let pace = initialPace;

    for (const ridge of e.road.ridges) {
        const rel = (ridge.d - e.start) * e.dir;

        if (rel < -0.01 || rel > e.length + 0.01) {
            continue;
        }

        const distance = rel - at;

        if (distance < -gap - ridge.run || distance > 51) {
            continue;
        }

        const limit = Math.sqrt(
            Math.max(0, distance - gap - ridge.run) * 5.968 + ridge.pace * ridge.pace,
        );

        pace = Math.min(pace, limit);
    }

    return pace;
};

export const getApproachSpeed = (vehicle, initialPace) => {
    let pace = initialPace;

    const {edge, bend, t} = vehicle;
    const gap = 0.5 * vehicle.l + 0.49;

    if (edge.road.ridges) {
        pace = approachLimit(edge, t, gap, pace);
    }

    if (bend.next.road.ridges && t > bend.start - 51) {
        pace = approachLimit(bend.next, t - bend.start - bend.len + bend.into, gap, pace);
    }

    return pace;
};
