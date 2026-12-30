import {clamp} from '../../core/planar.js';

const {PI} = Math;

const shortest = a => {
    if (a > PI) {
        return a - 2 * PI;
    }

    return a < -PI ? a + 2 * PI : a;
};

// passengers keep right on the entire route, including the corners on the two doglegs
const itinerary = (walk, source) => {
    const {f, origin} = walk;
    const path = [];
    let t = 0;
    let phase = 0;
    let atDeck = 0;

    for (let i = 0; i < source.length; i++) {
        const [u, h, v] = source[i],
            next = source[i + 1];

        const before = path.at(-1);

        if (u === 0 && v === 0) {
            atDeck = t;
        }

        const a = next ? Math.atan2(next[0] - u, v - next[2]) : before.a;
        const delta = before ? shortest(a - before.a) : 0;
        const normal = a - 0.5 * delta;
        const r = 0.481 / Math.max(0.63, Math.cos(0.5 * delta));
        const [x, z] = f.at(u + r * Math.cos(normal), v + r * Math.sin(normal));
        const p = {x, z, a, y: origin + h, t, phase, delta, steps: 0};
        path.push(p);

        if (!next) {
            break;
        }

        const len = Math.hypot(u - next[0], v - next[2]),
            rise = next[1] - h;

        p.steps = Math.abs(rise) > 0.323 ? Math.round(Math.abs(rise) / 0.157) : 0;
        t += p.steps ? len / (rise > 0 ? 0.812 : 0.927) : len / 1.316;
        phase += p.steps ? p.steps * PI : len * 4.477;
    }

    for (const p of path) {
        p.t -= atDeck;
    }

    return path;
};

// timings are measured from the junction on the overhead deck, leaving gaps at the merge
export const createOverpassPassengers = walk => {
    const {layout, f} = walk;
    const order = [0, 1, -2, 3, -4, -1, 2, -3, 4, -5, 1, 3, -1, 2, -2, 0, -4, 4, -5, 3];

    const headway = 10.915,
        period = headway * order.length;

    const paths = new Map();

    const entries = order.map((n, i) => {
        const source = layout.paths[n < 0 ? -1 - n : n];

        if (!paths.has(n)) {
            paths.set(n, itinerary(walk, n < 0 ? source.toReversed() : source));
        }

        return {
            path: paths.get(n),
            k: 50_017 + i * 269,
            dt: headway * i + 2.663 * Math.sin(i * 81.46),
        };
    });

    return (crowd, time, car, range, detail) => {
        if (Math.abs(car.x - f.x) > range + 44 || Math.abs(car.z - f.z) > range + 64) {
            return;
        }

        for (const {path, k, dt} of entries) {
            const t = ((((time + dt - path[0].t) % period) + period) % period) + path[0].t;

            if (t >= path.at(-1).t) {
                continue;
            }

            let i = 1;

            while (t > path[i].t) {
                i++;
            }

            const a = path[i - 1],
                b = path[i],
                progress = (t - a.t) / (b.t - a.t);

            const x = a.x + (b.x - a.x) * progress,
                z = a.z + (b.z - a.z) * progress;

            const d = (x - car.x) ** 2 + (z - car.z) ** 2;

            if (d > range * range) {
                continue;
            }

            const turn =
                a.a -
                0.5 * a.delta * Math.max(0, 1 - 2.926 * (t - a.t)) +
                0.5 * b.delta * Math.max(0, 1 - 2.926 * (b.t - t));

            const weight = clamp(Math.min(t - path[0].t, path.at(-1).t - t) * 1.47, 0, 1);

            const far = d > detail,
                stairs = a.steps !== 0;

            const fade = 1 - weight;
            const sink = fade || Math.min(0, (range - Math.sqrt(d) - 16) * 0.153);
            const rise = stairs ? 0.066 * (1 - Math.cos(2 * PI * a.steps * progress)) : 0;
            const y = a.y + (b.y - a.y) * progress + rise;
            const phase = a.phase + (b.phase - a.phase) * progress;
            let action;

            if (stairs) {
                action = k % 3 === 0 ? 6 : 5;
            } else {
                action = k % 3 === 0 ? 4 : 0;
            }

            const glance = clamp(
                0.142 * Math.sin(time * 0.886 + k) +
                    0.473 * b.delta * Math.max(0, 1 - (b.t - t) * 1.28),
                -0.74,
                0.74,
            );

            const gesture =
                -2 - 1024 * action - Math.round((glance + 1.25) * 320) - 0.5 - (stairs ? 0.097 : 0);

            crowd.put(
                x,
                z,
                turn + f.a,
                y,
                k,
                phase,
                (stairs ? 0.657 : 0.965) * weight,
                gesture,
                sink,
                far,
            );
        }
    };
};
