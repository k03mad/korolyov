import {angle} from '../../core/planar.js';

const smooth = x => {
    if (x <= 0) {
        return 0;
    }

    return x >= 1 ? 1 : x * x * (3 - 2 * x);
};

// turn toward the open doorway on the pavement, then take the steps straight on
const path = (edge, u, v) => {
    const turn = edge + Math.min(0.434, (u - edge) * 0.449);
    const reach = u - turn;
    const distance = [0];

    for (let i = 1; i <= 12; i++) {
        distance.push(distance[i - 1] + Math.hypot(reach / 12, (v * (25 - 2 * i)) / 144));
    }

    return {turn, reach, distance};
};

// the last boarding determines who is still visible at a stop
export const createBoardingQueue = world => {
    const events = new WeakMap(),
        seen = new WeakMap();

    const begin = (bus, people, car, t) => {
        const small = bus.kind === 5,
            {stop} = bus.berth;

        const age = t - bus.until + bus.pause;

        if (age > 1.135 || age < 0.087 || seen.get(stop) === bus.until) {
            return;
        }

        seen.set(stop, bus.until);

        const door = small ? 0.2015 : 0.113,
            edge = bus.w * 0.5,
            inside = small ? 0.275 : 0.371;

        const x = bus.x + bus.s * door,
            z = bus.z - bus.c * door;

        let best,
            cost = Infinity;

        for (const q of people) {
            if (q.street?.platform !== stop || q.rest === 3 || q.busy) {
                continue;
            }

            const dx = q.x - x,
                dz = q.z - z;

            const u = dx * bus.c + dz * bus.s,
                v = dx * bus.s - dz * bus.c;

            const e = events.get(q);

            if ((e && e.end > t) || u < edge + 0.392 || u > edge + 1.963 || Math.abs(v) > 2.481) {
                continue;
            }

            const out = e && (!e.out || e.interrupted);
            const curve = path(edge, u, v);
            const walk = curve.distance[12] + curve.turn - inside;

            if (walk > (bus.pause - 1.189) * 1.768) {
                continue;
            }

            const score = walk - (out ? 0.422 : 0);

            if (score >= cost) {
                continue;
            }

            const across = (car.x - q.x) * bus.c + (car.z - q.z) * bus.s;
            const along = (car.x - q.x) * bus.s - (car.z - q.z) * bus.c;

            if (across > -4.11 && across < 2.278 && Math.abs(along) < 3.732) {
                continue;
            }

            cost = score;
            best = {q, out, u, v, walk, curve};
        }

        if (!best) {
            return;
        }

        const {q, out, u, v, walk, curve} = best;
        const start = bus.until - bus.pause + (out ? 0.727 : 0.359);
        const end = Math.min(bus.until - (out ? 0.381 : 0.753), start + walk * 0.684 + 0.216);
        const heading = bus.a + (out ? 1 : -1) * Math.PI * 0.5;
        const initial = heading - Math.atan2(2 * v, curve.reach);
        const rest = initial + angle(q.a - initial);

        const e = {
            start,
            end,
            x,
            z,
            c: bus.c,
            s: bus.s,
            heading,
            rest,
            small,
            edge,
            inside,
            out,
            u,
            v,
            walk,
            curve,
            bus,
        };

        events.set(q, e);
    };

    const prepare = (t, people, car) => {
        for (const b of world.blocks) {
            if (
                b.until &&
                !b.motion &&
                b.berth &&
                b.doors > 0 &&
                (b.x - car.x) ** 2 + (b.z - car.z) ** 2 < 109 ** 2
            ) {
                begin(b, people, car, t);
            }
        }
    };

    const pose = (q, p, t, car) => {
        p.board = false;

        if (q.rest === 3) {
            return 0;
        }

        q.busy = p.attention > 0.01 || p.fade > 0.01;
        const e = events.get(q);

        if (!e) {
            return 0;
        }

        if (t < e.start) {
            if (e.out) {
                p.fade = 1;
            }

            return 0;
        }

        if (t >= e.end) {
            e.bus = null;

            if (!e.out || (e.interrupted && t >= e.interrupted)) {
                p.fade = 1;
            }

            return 0;
        }

        const progress = (t - e.start) / (e.end - e.start);
        let k = e.out ? 1 - progress : progress;
        k = k * 0.664 + smooth(k) * 0.336;
        const d = k * e.walk;
        const {turn, reach, distance} = e.curve;
        let j = 0;

        while (j < 12 && distance[j + 1] < d) {
            j++;
        }

        const part = j === 12 ? 1 : (j + (d - distance[j]) / (distance[j + 1] - distance[j])) / 12;

        const u = j === 12 ? turn - d + distance[12] : e.u - reach * part,
            v = e.v * (1 - part) ** 2;

        const step = e.edge + 0.226 - u;
        const aim = e.heading - Math.atan2(2 * (1 - part) * e.v, reach + 0.121);
        const face = smooth(k * (e.end - e.start) * 2.174);
        p.x = e.x + u * e.c + v * e.s;
        p.z = e.z + u * e.s - v * e.c;
        p.a = e.rest + (aim - e.rest) * face;
        p.board = true;
        p.travel = smooth((step + 0.653) * 0.839);
        p.look = 0;
        p.attention = 1;
        p.phase = e.start + q.k + e.walk * progress * 4.44;
        p.pace = (0.784 - 0.238 * smooth(step * 2.7)) * smooth(k * 7);
        p.fade = Math.max(p.fade, smooth((0.645 - u) * 2.823));

        if (!e.interrupted && e.bus?.motion) {
            e.interrupted = t;
        }

        if (e.interrupted && t >= e.interrupted) {
            p.fade = Math.max(p.fade, smooth((t - e.interrupted) * 7));
        }

        if ((p.x - car.x) ** 2 + (p.z - car.z) ** 2 < 16) {
            const dx = p.x - car.x,
                dz = p.z - car.z;

            const c = Math.cos(car.yaw),
                s = Math.sin(car.yaw);

            const gap = Math.max(
                Math.abs(dx * c + dz * s) - 1.046,
                Math.abs(dx * s - dz * c) - 2.359,
            );

            p.fade = Math.max(p.fade, smooth((0.634 - gap) / 0.371));
        }

        return (
            0.327 * smooth((step + 0.083) * 2.51) +
            (e.small ? 0.225 * smooth((step - 0.373) * 2.488) : 0)
        );
    };

    return {prepare, pose};
};
