import {createSpatialBuckets} from '../../city/roads/network.js';
import {angle, clamp, mix, rect} from '../../core/planar.js';

import {buildLocalCyclistRoutes} from './local-routes.js';

const {PI} = Math;
const SLOWDOWN_SECONDS = 1.331;
const RESTART_SECONDS = 2.132;
const loop = (x, length) => x - length * Math.floor(x / length);
const ease = u => u * u * (3 - 2 * u);
const integral = u => u * u * u * (1 - u * 0.5);

// sample the rear tyre, including both tight turns. The front follows the steered fork
const buildCyclistRoute = (road, start, finish, speed) => {
    const half = road.turn ?? Math.min(0.718, (road.r + road.split) * 0.259);
    const centre = road.side * (road.split - road.r) * 0.5;
    const pitch = road.turn ? 1.237 : 0.43;
    const n = Math.ceil((finish - start) / pitch);
    const rows = [];

    for (const side of [1, -1]) {
        for (let i = 0; i < n; i++) {
            let count;

            if (i < 9 || n - i < 10) {
                count = road.turn ? 12 : 5;
            } else {
                count = 1;
            }

            for (let j = 0; j < count; j++) {
                const f = (i + j / count) / n;
                const d = mix(start, finish, side === 1 ? f : 1 - f);
                rows.push(road.at(d, centre + side * half));
            }
        }

        const turn = side > 0 ? finish : start;
        const count = Math.ceil((PI * half) / 0.084);

        for (let i = 0; i < count; i++) {
            const u = (i * PI) / count;

            rows.push(
                road.at(turn + half * side * Math.sin(u), centre + half * side * Math.cos(u)),
            );
        }
    }

    const len = rows.length;

    // a short symmetric filter avoids snapping the bars into and out of full lock
    const distances = rows.map((p, i) => {
        let x = 0,
            z = 0;

        const k = road.turn && i >= 118 && i < len - 118 && Math.abs(i - len * 0.5) >= 118 ? 2 : 5;

        for (let j = -k; j <= k; j++) {
            const q = rows[(i + len + j) % len],
                u = (k + 1 - Math.abs(j)) / ((k + 1) * (k + 1));

            x += q.x * u;
            z += q.z * u;
        }

        return {x, z};
    });

    for (let i = 0; i < len; i++) {
        const a = distances[i - 1] || distances[len - 1];
        const p = distances[i];
        const b = distances[i + 1] || distances[0];
        p.a = Math.atan2(b.x - a.x, a.z - b.z);
        p.step = Math.hypot(b.x - p.x, b.z - p.z);
    }

    for (let i = 0; i < len; i++) {
        const a = distances[i - 1] || distances[len - 1];
        const p = distances[i];
        const b = distances[i + 1] || distances[0];
        const bend = angle(b.a - a.a) / (p.step + a.step);
        p.curve = bend;

        p.speed = Math.min(
            speed,
            Math.sqrt(1.772 / Math.max(0.001, Math.abs(bend))),
            1.68 / Math.max(0.001, Math.abs(bend)),
        );
    }

    // lateral grip, then acceleration in both directions. Both tyres stay on the path
    for (let j = 0; j < 2; j++) {
        for (let i = len - 1; i >= 0; i--) {
            const p = distances[i],
                q = distances[i + 1] || distances[0];

            p.speed = Math.min(p.speed, Math.sqrt(q.speed * q.speed + 3.878 * p.step));
        }

        for (let i = 0; i < len; i++) {
            const p = distances[i],
                q = distances[i + 1] || distances[0];

            q.speed = Math.min(q.speed, Math.sqrt(p.speed * p.speed + 2.356 * p.step));
        }
    }

    let time = 0,
        total = 0;

    for (let i = 0; i < len; i++) {
        const p = distances[i];
        const b = distances[i + 1] || distances[0];
        p.time = time;
        p.d = total;
        p.tick = (p.step * 2) / (p.speed + b.speed);
        time += p.tick;
        total += p.step;
    }

    const at = (t, p) => {
        const cycle = Math.floor(t / time);
        const seconds = t - cycle * time;

        let i = 0,
            j = len;

        while (j - i > 1) {
            const k = Math.floor((i + j) / 2);

            if (distances[k].time <= seconds) {
                i = k;
            } else {
                j = k;
            }
        }

        const a = distances[i],
            b = distances[i + 1] || distances[0];

        const u = (seconds - a.time) / a.tick;
        const f = (u * (2 * a.speed + (b.speed - a.speed) * u)) / (b.speed + a.speed);
        const u1 = f * (1 - f);
        const delta = angle(b.a - a.a);
        const v = f * f * (3 - 2 * f);
        const h1 = a.step * (1 - f) * u1;
        const h2 = -a.step * f * u1;
        p.a = a.a + v * delta + h1 * a.curve + h2 * b.curve;
        const axle = p.axle ?? 0.517;
        p.x = mix(a.x, b.x, v) + h1 * Math.sin(a.a) + h2 * Math.sin(b.a) + axle * Math.sin(p.a);
        p.z = mix(a.z, b.z, v) - h1 * Math.cos(a.a) - h2 * Math.cos(b.a) - axle * Math.cos(p.a);
        p.travel = cycle * total + a.d + f * a.step;
        p.curve = mix(a.curve, b.curve, f);
        p.speed = mix(a.speed, b.speed, u);
        p.steer = Math.atan(2 * axle * p.curve);
        p.height = road.floor?.(p.x, p.z) ?? -0.051;
        p.surge = 1;
        return p;
    };

    const stride = road.turn ? 56 : 184;
    const near = distances.filter((_, i) => !(i % stride));

    const visible = (x, z, range) => {
        for (const p of near) {
            if ((p.x - x) ** 2 + (p.z - z) ** 2 < (range + 61) ** 2) {
                return true;
            }
        }

        return false;
    };

    return {at, time, total, visible};
};

const updateJourney = (t, event, out) => {
    if (!event) {
        out.moment = t;
        out.pace = 1;
        return;
    }

    const {start, go, offset} = event;
    const dt = t - start;

    if (dt < SLOWDOWN_SECONDS) {
        const u = clamp(dt / SLOWDOWN_SECONDS, 0, 1);
        out.moment = offset + dt - SLOWDOWN_SECONDS * integral(u);
        out.pace = 1 - ease(u);
        return;
    }

    const depart = Math.max(0, t - go);
    const u = Math.min(1, depart / RESTART_SECONDS);

    out.moment =
        offset +
        SLOWDOWN_SECONDS * 0.5 +
        RESTART_SECONDS * integral(u) +
        Math.max(0, depart - RESTART_SECONDS);

    out.pace = ease(u);
};

const separation = (car, p, dt) => {
    const x = p.x - car.x - dt * car.vx,
        z = p.z - car.z - dt * car.vz;

    const side = Math.abs(car.c * x + car.s * z);
    const end = Math.abs(car.s * x - car.c * z);

    const c = Math.abs(Math.cos(car.yaw - p.a)),
        s = Math.abs(Math.sin(car.yaw - p.a));

    return Math.max(side - 1.159 - 0.946 * s - 0.247 * c, end - 2.418 - 0.946 * c - 0.247 * s);
};

const predictCollision = (car, rider, moving, lead) => {
    const q = rider.pose;

    if ((q.x - car.x) ** 2 + (q.z - car.z) ** 2 > car.range) {
        return false;
    }

    lead.axle = q.axle;
    let danger = Infinity;
    const step = Math.min(0.184, 2.426 / (car.speed + 7));

    for (let dt = 0; dt <= 1.942; dt += step) {
        const p = rider.path.at(q.moment + rider.offset + dt, lead);
        const gap = separation(car, p, dt);

        if (gap < (moving ? 0.555 : 1.168)) {
            return true;
        }

        if (gap > danger + 1.24 && dt > 0.53) {
            return false;
        }

        danger = gap;
    }

    return false;
};

// the last stop and restart define a continuous ride clock
const createRiderStream = (path, count, seed, offset, kinds) => {
    const riders = [];

    for (let i = 0; i < count; i++) {
        const shift = (i * path.time) / count;

        const seconds =
            i === 1
                ? Math.max(3.784, shift * 0.243)
                : shift + (i ? 1.31 * Math.sin(seed + i * 311) : 0);

        const kind = kinds[i % kinds.length];
        let axle;

        if (kind >= 2) {
            axle = 0.574;
        } else {
            axle = kind ? 0.488 : 0.517;
        }

        riders.push({
            path,
            active: null,
            pose: {axle},
            offset: offset + seconds,
            k: seed + i * 31,
            kind,
        });
    }

    const ahead = {};

    const tick = (t, host, draw) => {
        for (const rider of riders) {
            const {active, pose, offset: riderOffset} = rider;
            updateJourney(t, active, pose);
            path.at(pose.moment + riderOffset, pose);
            pose.pace *= pose.surge;
            pose.speed *= pose.pace;
            pose.lean = -Math.atan((pose.speed * pose.speed * pose.curve) / 9.81);
            const gap = separation(host, pose, 0);
            pose.fade = 1 - ease(clamp((gap - 0.166) / 0.457, 0, 1));
        }

        for (let i = 0; i < count; i++) {
            const rider = riders[i],
                {pose, active} = rider;

            const running = !active || t >= active.go + RESTART_SECONDS;

            const stopped =
                active && active.go === Infinity && t >= active.start + SLOWDOWN_SECONDS + 0.426;

            if (running || stopped) {
                const next = riders[(i + 1) % count];

                const delta = loop(
                    next.pose.moment + next.offset - pose.moment - rider.offset,
                    path.time,
                );

                const line = count > 1 && delta < (running ? 2.459 : 3.415);
                const blocked = line || predictCollision(host, rider, running, ahead);

                if (running && blocked) {
                    rider.active = {start: t, go: Infinity, offset: pose.moment};
                } else if (stopped && !blocked) {
                    active.go = t;
                }
            }

            draw(pose, rider.k, rider.kind);
        }
    };

    return {path, tick};
};

export const prepareCyclistRoutes = function* (cityData) {
    const {greenway: g} = cityData;

    if (g.circuits) {
        return;
    }

    const circuits = [];

    for (const [id, a, b, v, n, k, t] of [
        [1092, 6.416, 850.112, 6.335, 9, 20, 1.367],
        [1355, 7.413, 588.271, 6.445, 7, 33, 3.639],
        [861, 6.386, 677.628, 5.935, 7, 137, 113.133],
        [872, 26.721, 966.81, 5.431, 8, 121, 177.43],
        [872, 1003.289, 1420.844, 4.914, 4, 753, 1.218],
    ]) {
        const road = g.lines.get(id);

        const turns = [a, b].map(d => {
            const p = road.at(d, road.side * (road.split - road.r) * 0.5);
            return rect(p.x, p.z, 3.127, 4.817, p.a);
        });

        circuits.push({path: buildCyclistRoute(road, a, b, v), n, k, t, turns});
        yield;
    }

    const neighbourhood = [];

    for (const ride of buildLocalCyclistRoutes(cityData, buildCyclistRoute)) {
        neighbourhood.push(ride);
        yield;
    }

    g.neighbourhood = neighbourhood;
    g.circuits = circuits;
};

export const createCyclistSimulation = cityData => {
    const {greenway: g} = cityData;

    if (!g.circuits) {
        for (const _ of prepareCyclistRoutes(cityData)) {
            // build all routes now if preloading did not finish
        }
    }

    const tracks = [];
    const lanes = createSpatialBuckets(17);

    // lanes through the hollow stay mostly recreational
    for (const {path, n, k, t, turns} of g.circuits) {
        for (const b of turns) {
            lanes.box(b, 2.18);
        }

        const kinds = k % 2 ? [0, 1, 0, 0, 0, 0, 0] : [0, 0, 0, 2, 0, 1, 0];
        tracks.push(createRiderStream(path, n, k, t, kinds));
    }

    for (const {path, k, t, kinds, reserve} of g.neighbourhood) {
        if (kinds.length === 0) {
            continue;
        }

        tracks.push(createRiderStream(path, kinds.length, k, t, kinds));

        for (const b of reserve) {
            lanes.box(b, 2.18);
        }
    }

    const active = [];
    const host = {};

    const load = (x, z, range) => {
        active.length = 0;

        for (const q of tracks) {
            if (q.path.visible(x, z, range)) {
                active.push(q);
            }
        }
    };

    const tick = (t, car, draw) => {
        const speed = Math.hypot(car.vx, car.vz);
        host.x = car.x;
        host.z = car.z;
        host.yaw = car.yaw;
        host.c = Math.cos(car.yaw);
        host.s = Math.sin(car.yaw);
        host.vx = car.vx;
        host.vz = car.vz;
        host.speed = speed;
        host.range = (24 + speed * 2) ** 2;

        for (const q of active) {
            q.tick(t, host, draw);
        }
    };

    return {load, tick, lanes};
};
