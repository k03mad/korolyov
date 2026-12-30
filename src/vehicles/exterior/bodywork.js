import * as T from 'three';

import {clamp, mix} from '../../core/planar.js';
import {box, surface, tube, standard, mesh} from '../../engine/geometry/primitives.js';
import {buildCabin} from '../interior/cabin.js';

// all body stations use metres, with positive z pointing towards the tailgate
export const steps = (n, fn) => Array.from({length: n + 1}, (_, i) => fn(i / n, i));
export const span = (a, b, n) => steps(n, t => mix(a, b, t));

export const ease = k => {
    const t = clamp(k, 0, 1);
    return t * t * (3 - 2 * t);
};

const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

export const at = (rows, u, j = 1) => {
    if (u <= rows[0][0]) {
        return rows[0][j];
    }

    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1],
            b = rows[i];

        if (u <= b[0]) {
            return mix(a[j], b[j], (u - a[0]) / (b[0] - a[0]));
        }
    }

    return rows.at(-1)[j];
};

const weight = (x, y) => (x * y > 0 ? (2 * x * y) / (x + y) : 0);

// rounded stations keep grazing reflections continuous around the creases
export const stations = (rows, n = 3) => {
    const out = [];

    for (let i = 0; i < rows.length - 1; i++) {
        const a = rows[Math.max(0, i - 1)],
            b = rows[i],
            c = rows[i + 1],
            d = rows[Math.min(rows.length - 1, i + 2)];

        for (let k = 0; k < n; k++) {
            const t = k / n;
            const dt = c[0] - b[0];

            out.push(
                b.map((v, j) => {
                    if (j === 0) {
                        return v + dt * t;
                    }

                    const rise = (c[j] - v) / dt;
                    const m = i ? weight((v - a[j]) / (b[0] - a[0]), rise) : rise;

                    const p =
                        i + 2 < rows.length ? weight(rise, (d[j] - c[j]) / (d[0] - c[0])) : rise;

                    return mix(v, c[j], ease(t)) + dt * t * (1 - t) * (m * (1 - t) - p * t);
                }),
            );
        }
    }

    out.push(rows.at(-1));
    return out;
};

export const line = (group, mat, r, points, n = 6) => {
    const path = points.filter(
        (p, i) => !i || Math.hypot(...p.map((x, j) => x - points[i - 1][j])) > 0.00005,
    );

    if (path.length > 1) {
        return tube(group, mat, path, r, n);
    }
};

export const strip = (group, mat, project, rows, across = 12) => {
    const pts = rows.map(([y, a, b, d = 0, e = d]) =>
        steps(across, t => project(mix(a, b, t), y, mix(d, e, t))),
    );

    surface(group, mat, pts);
    return [pts.map(r => r[0]), pts.map(r => r.at(-1))];
};

export const outline = (group, mat, project, path, r, depth = 0) => {
    line(
        group,
        mat,
        r,
        path.map(([x, y, d = depth]) => project(x, y, d)),
    );
};

const endMoulding = (c, s, sig, axle) => {
    const front = sig < 0;
    const {body, trim, black, rubber, width} = c;
    const face = front ? c.front : c.rear;
    const corner = c.ends[front ? 0 : 1];
    const rim = front ? 0.339 : 0.471;
    const hem = front ? 0.243 : 0.305;

    const endMouldingAt = (k, y, d) => {
        if (k < 0) {
            return c.flank(s, mix(axle + sig * 0.438, corner, k + 1), y, d);
        }

        const a = k * 0.437;
        const p = face(s * width(y, corner) * Math.cos(a), y, d * Math.sin(a));
        p[0] += s * d * Math.cos(a);
        return p;
    };

    const along = [...span(-1, 0, 6), ...span(0.031, 1, 17)];
    const arch = (y, d) => along.map(k => endMouldingAt(k, y, d * (1 - ease((k - 0.56) / 0.44))));

    surface(body, trim, [
        arch(hem, -0.056),
        arch(hem + 0.006, -0.007),
        arch(hem + 0.012, 0.007),
        arch(rim - 0.04, 0.009),
        arch(rim - 0.01, 0.01),
        arch(rim, 0.008),
        arch(rim + 0.001, -0.002),
    ]);

    line(body, black, 0.00152, arch(rim, 0.008));

    if (!front) {
        const flap = (y, x, dz) =>
            steps(7, t => [
                s * mix(0.654, x, t),
                y + 0.038 * (1 - t * t),
                axle + 0.447 + dz - 0.034 * (1 - t),
            ]);

        surface(body, rubber, [
            flap(0.204, 0.889, 0.049),
            flap(0.211, 0.893, 0.047),
            flap(0.338, 0.899, 0.018),
            flap(0.409, 0.886, -0.008),
        ]);
    }
};

const spoilerGrille = (c, lip) => {
    const {body, black, rubber, trim} = c;
    const x = span(-0.356, 0.356, 36);
    const edge = (z, y) => x.map(k => lip(k, z, y));

    surface(body, black, [
        edge(-0.009, 0.003),
        edge(0.008, -0.002),
        edge(0.012, -0.048),
        edge(-0.027, -0.061),
    ]);

    for (let n = -18; n <= 18; n++) {
        if (Math.abs(n) < 5) {
            continue;
        }

        const k = n * 0.0185;
        const path = (u, d) => [lip(k + u, 0.007 + d, -0.005), lip(k + u, 0.012 + d, -0.043)];

        surface(body, trim, [
            path(-0.006, -0.004),
            path(-0.002, 0.003),
            path(0.002, 0.003),
            path(0.006, -0.004),
        ]);
    }

    line(body, rubber, 0.00281, edge(0.009, -0.002));
};

const theta = t => Math.PI * 2 * t;

const wing = (c, s, side, reflector) => {
    const {h, body, paint, rubber, trim, black, metal} = c;
    const z = h ? -0.583 : -0.721;
    const y = h ? 1.271 : 1.232;
    const anchor = side(z - 0.031, y - (h ? 0.067 : 0.06), 0.013);

    const base = h
        ? [
              [-0.182, 0.851, 0.016, 0.047],
              [-0.17, 0.878, 0.023, 0.052],
              [-0.131, 0.893, 0.045, 0.054],
              [-0.107, 0.911, 0.056, 0.052],
              [-0.101, 0.937, 0.039, 0.045],
              [-0.077, 0.952, 0.036, 0.044],
              [-0.037, 0.96, 0.04, 0.055],
          ]
        : [
              [-0.065, 0.824, 0.027, 0.042],
              [-0.056, 0.856, 0.039, 0.096],
              [-0.03, 0.921, 0.029, 0.087],
              [-0.011, 0.955, 0.022, 0.069],
          ];

    const brace = base.map(([v, u, w, l]) =>
        steps(20, t => {
            const f = t * Math.PI * 2;
            return [s * (u + w * Math.cos(f)), y + v, anchor[2] + 0.025 + l * Math.sin(f)];
        }),
    );

    surface(body, black, brace);

    if (h) {
        const mount = (mountY, w, u, d) =>
            steps(11, t =>
                c.flank(s, z + u + w * (2 * t - 1), mountY, d + 0.006 * Math.sin(t * Math.PI)),
            );

        surface(body, rubber, [
            mount(1.086, 0.041, 0, -0.006),
            mount(1.094, 0.059, 0, 0.005),
            mount(1.12, 0.063, 0, 0.009),
            mount(1.16, 0.058, -0.003, 0.014),
            mount(1.176, 0.04, -0.003, -0.003),
        ]);
    }

    const radius = h ? 0.104 : 0.101;
    const half = h ? 0.068 : 0.061;
    const rootZ = anchor[2] + (h ? 0.051 : 0.064);

    const shell = (u, v, d = 0) => {
        const x = (h ? 0.9767 : 0.9526) + u;
        return [s * (x - 0.297 * d), y + v + 0.048 * u, rootZ + d + 0.321 * u];
    };

    const shape = (num, power = h ? 0.443 : 0.628) => Math.sign(num) * Math.abs(num) ** power;

    const contour = (contourZ, k, sy = 0) =>
        steps(32, t => {
            const u = shape(Math.cos(theta(t)));
            const v = shape(Math.sin(theta(t)));

            return shell(
                u * radius * k,
                (v - 0.133 * u * u * (h ? 0.21 : 1)) * half * k + sy,
                contourZ,
            );
        });

    const profile = stations(
        [
            [-0.097, 0],
            [-0.096, 0.338],
            [-0.091, 0.548],
            [-0.082, 0.718],
            [-0.067, 0.857],
            [-0.047, 0.941],
            [-0.023, 0.976],
            [0.021, 1.016],
            [0.045, 1.011],
        ],
        3,
    );

    const point = ([pointZ, k], a, out = 0) => {
        const u = shape(Math.cos(a)),
            v = shape(Math.sin(a));

        return shell(
            u * radius * (k + out),
            (v - 0.133 * u * u * (h ? 0.21 : 1)) * half * k,
            pointZ,
        );
    };

    // opposing half shells share their mounting seam below the repeater
    for (const sgn of [-1, 1]) {
        surface(
            body,
            h && sgn > 0 ? paint : black,
            profile.map(pair => steps(28, t => point(pair, sgn * t * Math.PI))),
        );
    }

    const last = profile.at(-1);

    surface(body, black, [
        contour(last[0], last[1]),
        contour(0.051, 1),
        contour(0.06, 0.983),
        contour(0.062, 0.916),
        contour(0.049, 0.89),
    ]);

    surface(body, reflector, [
        contour(0.051, 0.908),
        contour(0.052, 0.738),
        contour(0.054, 0.225),
        contour(0.054, 0),
    ]);

    line(body, black, 0.0031, contour(0.056, 0.935));
    const repeater = profile.slice(0, -2).map(p => point(p, 0.046, 0.006));
    line(body, black, 0.0086, repeater);

    line(
        body,
        trim,
        0.005,
        repeater.map(([x, pointY, pointZ]) => [x + s * 0.003, pointY, pointZ - 0.0038]),
    );

    line(
        body,
        c.signal[s > 0 ? 1 : 0],
        0.0032,
        repeater.map(([x, pointY, pointZ]) => [x + s * 0.005, pointY + 0.0018, pointZ - 0.0064]),
    );

    for (const [m, w, wingBase] of [
        [rubber, 0.019, -0.059],
        [metal, 0.0095, -0.063],
        [c.lens, 0.007, -0.066],
    ]) {
        const lens = mesh(
            body,
            new T.CylinderGeometry(w, w * 0.89, 0.009, 14),
            m,
            ...shell(0.007, wingBase, -0.01),
        );

        lens.rotation.x = 0.242;
    }
};

const handle = (c, s, z, y) => {
    const {h, body, paint, metal, trim, black} = c;
    const w = c.width(y, z - 0.105);

    const p = (u, v, d = 0) => [
        s * (mix(w, c.width(y, z + 0.105), (u + 0.105) / 0.21) + d),
        y + v,
        z + u,
    ];

    const profile = stations([
        [-0.111, 0.004, -0.009],
        [-0.101, 0.016, 0.009],
        [-0.077, 0.018, 0.022],
        [-0.027, 0.019, 0.027],
        [0.058, 0.019, 0.026],
        [0.087, 0.018, 0.022],
        [0.101, 0.015, 0.013],
        [0.108, 0.008, -0.002],
    ]);

    const contour = profile.map(([u, r, d]) => [
        p(u, 0, d - 0.017),
        p(u, -r + 0.006, d - 0.014),
        p(u, -r + 0.003, d - 0.006),
        p(u, -r + 0.008, d - 0.001),
        p(u, 0.003, d),
        p(u, r, d - 0.001),
        p(u, r + 0.003, d - 0.006),
        p(u, r - 0.002, d - 0.013),
        p(u, 0, d - 0.017),
    ]);

    surface(body, paint, contour);

    for (const u of [-0.088, 0.083]) {
        box(body, trim, ...p(u, 0.002, -0.004), 0.026, 0.028, 0.03, 0.008);
    }

    line(
        body,
        h ? trim : metal,
        0.0016,
        profile.slice(3, -2).map(([u, , d]) => p(u, -0.004, d + 0.001)),
    );

    line(body, black, 0.0015, contour[15].slice(1, -1));

    const stud = mesh(
        body,
        new T.CylinderGeometry(0.0048, 0.0048, 0.002, 10),
        metal,
        ...p(0.074, 0.006, 0.026),
    );

    stud.rotation.z = Math.PI * 0.5;

    if (s < 0 && z < 0.1) {
        line(body, trim, 0.0015, [p(0.068, 0.005, 0.028), p(0.079, 0.005, 0.028)]);
    }
};

const fuelDoor = (c, s) => {
    const {body, black, paint, h} = c;

    const path = (k, d) =>
        steps(48, t => {
            const f = v => Math.sign(v) * Math.abs(v) ** (h ? 0.36 : 1);
            const z = (h ? 1.539 : 1.53) + (h ? 0.091 : 0.09) * k * f(Math.sin(2 * t * Math.PI));
            const y = (h ? 1.034 : 1.047) + (h ? 0.078 : 0.09) * k * f(Math.cos(2 * t * Math.PI));
            return c.flank(s, z, y, d);
        });

    line(body, black, 0.0019, path(1, 0.002));
    line(body, paint, 0.002, path(0.972, 0.0022));
};

const upper = (c, capZ, shoulder) => {
    const {h, body, paint, metal, black, trim, glass, tint, rubber} = c;
    const reflector = standard(0xb1_c4_d2, 0.73, 0.081, {envMapIntensity: 1.75});

    // y, half beam, junction of A and D pillars, curvature of the two screens
    const rows = stations(
        h
            ? [
                  [1.161, 0.819, -0.938, 1.914, 0.207, 0.087],
                  [1.206, 0.815, -0.894, 1.914, 0.19, 0.075],
                  [1.346, 0.775, -0.722, 1.875, 0.159, 0.059],
                  [1.504, 0.739, -0.477, 1.828, 0.133, 0.067],
                  [1.558, 0.718, -0.343, 1.807, 0.128, 0.071],
                  [1.599, 0.687, -0.175, 1.773, 0.106, 0.064],
                  [1.614, 0.661, -0.078, 1.709, 0.096, 0.073],
              ]
            : [
                  [1.165, 0.833, -0.981, 1.958, 0.206, 0.15],
                  [1.235, 0.811, -0.862, 1.901, 0.178, 0.139],
                  [1.376, 0.774, -0.652, 1.746, 0.158, 0.121],
                  [1.48, 0.746, -0.474, 1.619, 0.144, 0.118],
                  [1.554, 0.726, -0.296, 1.49, 0.132, 0.106],
                  [1.59, 0.713, -0.147, 1.383, 0.124, 0.106],
                  [1.607, 0.681, 0.019, 1.328, 0.111, 0.109],
              ],
        4,
    );

    if (h) {
        for (const p of rows) {
            p[0] += (p[0] - 1.161) * 0.064;
        }
    }

    const min = rows[0][0];
    const max = rows.at(-1)[0];

    const waist = (z, y) =>
        h ? y : y + 0.103 * ease((z - 0.148) / 1.63) * ease((max - y) / 0.436);

    const rake = (z, y) => {
        if (h || z <= 1.321) {
            return 0;
        }

        const t = ease((z - 1.321) / Math.max(0.179, at(rows, y, 3) - 1.321));
        return t * (0.075 - 0.04 * ease((y - 1.306) / 0.211)) * ease((max - y) / 0.111);
    };

    const windowAt = (z, y, d = 0, s = 1) => {
        const t = clamp((z - at(rows, y, 2)) / (at(rows, y, 3) - at(rows, y, 2)), 0, 1);

        const w =
            at(rows, y, 1) +
            0.018 * Math.sin(Math.PI * t) +
            0.002 * ease((y - min) / 0.05) -
            rake(z, y);

        return [s * (w + d), waist(z, y), z];
    };

    const screen = (f, k, y, d = 0) => {
        const a = at(rows, y, f ? 2 : 3),
            v = at(rows, y, f ? 4 : 5);

        const x = (at(rows, y) - rake(a, y)) * k;
        return [x, waist(a, y), a + (f ? -1 : 1) * (d + v * (1 - k * k))];
    };

    const ff = (k, y, d) => screen(true, k, y, d);
    const rr = (k, y, d) => screen(false, k, y, d);
    const sl = (t, s) => windowAt(mix(rows[0][2], rows[0][3], t), min, 0, s);

    for (const [front, pr] of [
        [true, ff],
        [false, rr],
    ]) {
        let lo;

        if (front) {
            lo = h ? 1.206 : 1.193;
        } else {
            lo = h ? 1.242 : 1.207;
        }

        const hi = max - (front ? 0.035 : 0.057);

        const ys = [...new Set([min, lo - 0.012, lo, ...rows.map(p => p[0]), hi, max])];
        ys.sort((a, b) => a - b);

        const cover = (material, a, b, extra = 0) =>
            surface(
                body,
                material,
                ys.filter(y => y >= a && y <= b).map(y => steps(26, t => pr(t * 2 - 1, y, extra))),
            );

        cover(paint, min, lo - 0.012);
        cover(black, lo - 0.012, lo);
        cover(front ? glass : tint, lo, hi);
        cover(paint, hi, max);

        for (const s of [-1, 1]) {
            const pillar = ys.map(y => {
                const d = (y - min) / (max - min);
                const wid = (front ? 0.059 : 0.062) + 0.045 * ease((d - 0.77) / 0.22);

                return steps(5, t =>
                    pr(s * (1 - t * wid), y, 0.004 + 0.011 * Math.sin(Math.PI * t)),
                );
            });

            if (h && !front) {
                const split = ys.indexOf(lo);
                surface(body, paint, pillar.slice(0, split + 1));
                surface(body, black, pillar.slice(split));

                line(
                    body,
                    black,
                    0.008,
                    pillar.slice(split).map(r => r.at(-1)),
                );
            } else {
                surface(body, paint, pillar);

                line(
                    body,
                    black,
                    0.009,
                    pillar.map(r => r.at(-1)),
                );
            }
        }

        const border = steps(24, t => pr(t * 1.82 - 0.91, hi - 0.009, 0.003));
        line(body, black, 0.011, border);

        if (!front) {
            const defrost = standard(0x38_25_2a, 0.418, 0.377, {
                opacity: 0.456,
                transparent: true,
                depthWrite: false,
                forceSinglePass: true,
            });

            for (const s of [-1, 1]) {
                line(
                    body,
                    defrost,
                    0.00185,
                    steps(14, t => rr(s * 0.876, mix(lo + 0.012, hi - 0.019, t), 0.0025)),
                    4,
                );
            }

            // the narrow heating tracks hug the rear glass all the way around the screen
            for (const y of span(lo + 0.026, hi - 0.038, h ? 10 : 13)) {
                line(
                    body,
                    defrost,
                    0.00054,
                    steps(26, t => rr((t - 0.5) * 1.754, y, 0.0028)),
                    3,
                );
            }
        }

        if (!front && !h) {
            const py = lo + 0.043;
            const blade = (u, v, d) => rr(u, py + v + 0.003 * Math.sin(u * 4), d);

            const wiper = (a, b, wiperHeight, d) =>
                span(a, b, 13).map(t => blade(t, wiperHeight, d));

            surface(body, black, [
                wiper(0.043, 0.561, -0.003, 0.009),
                wiper(0.049, 0.554, 0.007, 0.015),
                wiper(0.073, 0.547, 0.008, 0.021),
            ]);

            line(body, rubber, 0.0036, wiper(0.033, 0.568, -0.003, 0.005));

            line(body, black, 0.011, [
                blade(-0.037, 0.001, 0.012),
                blade(0.029, 0.002, 0.025),
                blade(0.204, 0.004, 0.03),
                blade(0.282, 0.003, 0.022),
            ]);

            surface(body, trim, [
                wiper(-0.024, 0.108, -0.004, 0.032),
                wiper(-0.022, 0.114, 0.008, 0.031),
            ]);

            const cap = (r, d) =>
                steps(18, t =>
                    blade(
                        r * Math.cos(Math.PI * 2 * t) - 0.028,
                        r * Math.sin(Math.PI * 2 * t) * 0.697,
                        d,
                    ),
                );

            surface(body, black, [
                cap(0.023, 0.017),
                cap(0.019, 0.032),
                cap(0.012, 0.036),
                cap(0, 0.036),
            ]);
        } else if (front) {
            c.frontGlass = {lo, hi, screen: ff};
        }
    }

    for (const s of [-1, 1]) {
        const side = (z, y, d = 0) => windowAt(z, y, d, s);
        const station = y => [at(rows, y, 2), at(rows, y, 3)];

        const bottom = z =>
            h
                ? 1.196 + 0.006 * z + 0.066 * ease((z - 0.699) / 0.443)
                : 1.17 + 0.009 * (z + 0.913) + 0.036 * ease((z - 0.46) / 0.918);

        const sideglass = rows.map(([y, , a, b]) =>
            steps(h ? 44 : 23, t => side(mix(a, h ? b : 0.291 + (y - min) * 0.09, t), y)),
        );

        surface(body, glass, sideglass);

        const bottomPath = steps(64, t => {
            const z = mix(rows[0][2], rows[0][3], t);
            let y = bottom(z);

            for (let j = 0; j < 4; j++) {
                const [a, b] = station(y);
                y = bottom(mix(a, b, t));
            }

            return mix(...station(y), t);
        });

        surface(
            body,
            paint,
            steps(5, k =>
                bottomPath.map((z, i) => {
                    const y = mix(min, bottom(z), k);
                    const [a, b] = station(y);
                    return side(mix(a, b, i / 64), y, 0.003 + k * 0.007);
                }),
            ),
        );

        const ringZ = h ? 1.265 : 1.398;
        const aWidth = h ? 0.099 : 0.102;
        const belt = bottomPath.filter(z => z > bottomPath[0] + aWidth && (h || z < ringZ - 0.058));

        if (!h) {
            belt.push(ringZ - 0.042);
        }

        const beltLine = (dy, d) => belt.map(z => side(z, bottom(z) + dy, d));
        line(body, h ? rubber : metal, h ? 0.0072 : 0.0067, beltLine(0.002, 0.012));

        surface(body, black, [
            beltLine(0.004, 0.01),
            beltLine(0.011, 0.013),
            beltLine(0.017, 0.007),
        ]);

        const aPillar = rows.map(([y, , z]) =>
            steps(6, t => side(z + t * aWidth, y, 0.006 + 0.011 * Math.sin(t * Math.PI))),
        );

        surface(body, paint, aPillar);

        surface(
            body,
            paint,
            aPillar.map(([p], i) => {
                const [y] = rows[i];
                return [ff(s, y, 0.004), [p[0] - 0.001 * s, p[1], p[2] - 0.003], p];
            }),
        );

        surface(body, paint, [
            aPillar[0],
            aPillar[0].map(([x, y, z]) => [x - 0.007 * s, y - 0.005, z]),
        ]);

        line(
            body,
            black,
            0.0061,
            aPillar.map(r => r.at(-1)),
        );

        const gasket = (d, w) =>
            rows.filter(([y]) => y < max - 0.022).map(([y, , z]) => side(z + aWidth + w, y, d));

        surface(body, black, [gasket(0.009, 0), gasket(0.004, 0.024)]);

        if (!h) {
            line(body, metal, 0.0042, gasket(0.012, -0.003));
        }

        const mount = stations([
            [bottom(-0.69), -0.761, -0.596],
            [bottom(-0.69) + 0.021, -0.745, -0.626],
            [bottom(-0.69) + 0.049, -0.714, -0.653],
            [bottom(-0.69) + 0.061, -0.689, -0.68],
        ]);

        strip(
            body,
            rubber,
            side,
            mount.map(([y, a, b]) => [y, a + (h ? -0.025 : 0.029), b, 0.014]),
        );

        const top = max - (h ? 0.048 : 0.042);

        const bCenter = h ? 0.255 : 0.259,
            wd = h ? 0.091 : 0.081;

        const bRows = span(bottom(bCenter), top, 10);

        surface(
            body,
            black,
            bRows.map(y =>
                steps(4, t => side(bCenter + (y - min) * 0.09 + wd * (t * 2 - 1), y, 0.009)),
            ),
        );

        line(
            body,
            trim,
            0.0035,
            bRows.map(y => side(bCenter + (y - min) * 0.09, y, 0.012)),
        );

        // privacy glass behind the B pillar
        const rearWindow = rows.filter(([y]) => y >= min && y < top);
        rearWindow.push([top, 0, 0, at(rows, top, 3)]);

        surface(
            body,
            tint,
            rearWindow.map(({0: y, 3: b}) =>
                steps(23, t => side(mix(bCenter + (y - min) * 0.09, h ? 1.155 : b, t), y, 0.0015)),
            ),
        );

        const col = stations(
            h
                ? [
                      [1.269, 1.036, 1.147],
                      [1.281, 1.067, 1.202],
                      [1.497, 1.03, 1.18],
                      [1.608, 0.969, 1.113],
                  ]
                : [
                      [bottom(1.218), 1.179, 1.216],
                      [1.34, 1.128, 1.164],
                      [1.55, 1.006, 1.042],
                  ],
            3,
        );

        strip(
            body,
            black,
            side,
            col.map(([y, l, r]) => [y, l, r, 0.005]),
        );

        if (h) {
            const dRows = rows.filter(([y]) => y > 1.288 && y <= top);
            dRows.unshift([1.268]);

            surface(
                body,
                black,
                dRows.map(([y]) =>
                    steps(14, t =>
                        side(
                            mix(1.146, at(rows, y, 3), t),
                            y,
                            0.005 + 0.004 * Math.sin(t * Math.PI),
                        ),
                    ),
                ),
            );

            line(
                body,
                trim,
                0.003,
                rows
                    .filter(([y]) => y >= 1.293 && y <= top)
                    .map(([y]) => side(1.346 - 0.231 * (y - 1.214), y, 0.013)),
            );

            line(
                body,
                black,
                0.008,
                rows
                    .filter(([y]) => y >= 1.255 && y <= top)
                    .map(({0: y, 3: b}) => side(b, y, 0.006)),
            );
        } else {
            const base = bottom(ringZ);

            const curve = stations(
                [
                    [base - 0.014, ringZ + 0.008],
                    [base + 0.009, ringZ],
                    [base + 0.028, ringZ - 0.005],
                    [1.339, 1.342],
                    [1.459, 1.27],
                    [1.502, 1.231],
                    [1.523, 1.191],
                    [1.54, 1.082],
                    [1.559, 0.856],
                    [max, 0.728],
                ],
                4,
            );

            const pts = curve.map(([y, l]) =>
                steps(12, t => {
                    const z = at(rows, y, 3);

                    return side(
                        mix(l, z, t),
                        y,
                        0.011 + 0.016 * Math.sin(t * Math.PI) - 0.011 * t ** 5,
                    );
                }),
            );

            surface(body, paint, pts);
            const band = (off, d) => curve.slice(3, 29).map(([y, z]) => side(z + off, y, d));
            const inner = band(0, 0.01);
            surface(body, black, [band(-0.021, 0.0015), inner, band(0.009, 0.013)]);
            line(body, metal, 0.0083, [beltLine(0.002, 0.012).at(-1), ...band(0, 0.015)]);
            const last = pts.map(r => r.at(-1));
            surface(body, paint, [last, curve.map(([y]) => rr(s, y, 0.004))]);
            line(body, black, 0.0023, last);

            surface(
                body,
                paint,
                steps(6, t =>
                    steps(12, k => {
                        const z = mix(ringZ, at(rows, base, 3), k);
                        return side(z, mix(bottom(z) - 0.021, base, t), 0.004);
                    }),
                ),
            );
        }

        const tintTop = steps(32, t => {
            const z = mix(at(rows, top, 2), at(rows, top, 3), t);
            const y = top - 0.013 * Math.abs(t - 0.45) * 2;
            return [z, y];
        });

        const brow = steps(5, k =>
            tintTop.map(([, y], i) => {
                const level = mix(y, max, k),
                    [a, b] = station(level);

                return side(mix(a, b, i / 32), level, 0.011 + 0.006 * Math.sin(k * Math.PI));
            }),
        );

        surface(body, paint, brow);
        const cap = brow[0].filter(({2: z}) => h || z < 1.068);

        if (!h) {
            cap.push(side(1.088, 1.54, 0.015));
        }

        surface(body, black, [cap.map(([x, y, z]) => [x - 0.007 * s, y - 0.013, z]), cap]);
        line(body, h ? black : metal, h ? 0.0077 : 0.0065, cap);
        surface(body, paint, [brow.at(-1), brow.at(-1).map(([x, y, z]) => [x - 0.013 * s, y, z])]);
        wing(c, s, side, reflector);

        // paint breaks follow the actual outer skin, including the shoulder transition
        for (const [topZ, baseZ] of [
            [h ? -0.858 : -0.879, h ? -0.819 : -0.831],
            [bCenter, h ? 0.176 : 0.202],
            [h ? 1.29 : 1.206, h ? 1.288 : 1.104],
        ]) {
            let y0;

            if (topZ > 1) {
                y0 = h ? 0.877 : 0.797;
            } else {
                y0 = h ? 0.433 : 0.371;
            }

            const d = steps(24, t => {
                const y = mix(y0, capZ(topZ), t);
                const z = topZ > 1 ? mix(baseZ, topZ, 1 - (1 - t) ** 1.72) : mix(baseZ, topZ, t);
                return [s * (c.width(y, z) + 0.001), y, z];
            });

            if (topZ > 1 && !h) {
                const edge = steps(19, t =>
                    c.flank(s, mix(0.867, 1.103, t), 0.371 + 0.44 * Math.sin(t * 1.315), 0.0056),
                );

                d.unshift(...edge);
            }

            const y = bottom(topZ);

            const shoulderEdge = steps(10, t => {
                const start = mix(c.ends[0], rows[0][2], t);
                const end = mix(c.ends[1], rows[0][3], t);
                const p = shoulder(s, (topZ - start) / (end - start), t, sl);
                p[0] += s * 0.0019;
                return p;
            });

            line(body, black, 0.0023, [
                ...d,
                ...shoulderEdge,
                ...steps(6, t => side(topZ, mix(min, y, t), 0.006 + 0.006 * t)),
            ]);
        }

        for (const [z, y] of c.grips) {
            handle(c, s, z, y);
        }

        if (s < 0) {
            fuelDoor(c, s);
        }
    }

    const roof = (k, t) => {
        const y = max + Math.sqrt(1 - k * k) * (0.026 + 0.024 * Math.sin(t * Math.PI));
        const pt = blend(ff(k, max), rr(k, max), t);
        return [pt[0] + Math.sign(k) * 0.018 * Math.sin(t * Math.PI) * k * k, y, pt[2]];
    };

    const skin = (mat, k0, k1, t0, t1, n = 18, m = 15) => {
        surface(
            body,
            mat,
            steps(m, t => steps(n, q => roof(mix(k0, k1, q), mix(t0, t1, t)))),
            true,
        );
    };

    if (h) {
        surface(
            body,
            paint,
            steps(24, t => steps(42, q => roof(Math.sin((q - 0.5) * Math.PI), t))),
            true,
        );
    } else {
        // real opening with a narrow rubber gasket along the two glass panels
        const first = 0.113,
            last = 0.768;

        const panes = [
            ...span(first, first + 0.036, 6),
            ...span(first + 0.054, 0.496, 15),
            ...span(0.514, last - 0.054, 10),
            ...span(last - 0.036, last, 6),
        ];

        const half = t => {
            const u = Math.max(0, 1 - Math.min(t - first, last - t) / 0.036);
            return 0.772 - 0.089 * (1 - Math.sqrt(Math.max(0, 1 - u * u)));
        };

        const contour = (t, k, d = 0) => {
            const p = roof(k * half(t), t);
            p[1] += d;
            return p;
        };

        skin(paint, -1, 1, 0, first, 36, 4);
        skin(paint, -1, 1, last, 1, 36, 9);

        surface(
            body,
            tint,
            panes.map(t => steps(26, q => contour(t, q * 2 - 1))),
            true,
        );

        for (const t of [first, 0.496, last]) {
            line(
                body,
                black,
                0.0048,
                steps(27, q => contour(t, q * 2 - 1, 0.0014)),
            );

            line(
                body,
                rubber,
                0.009,
                steps(27, q => contour(t, q * 2 - 1, -0.007)),
            );
        }

        for (const s of [-1, 1]) {
            surface(
                body,
                paint,
                panes.map(t => steps(7, q => roof(s * mix(half(t), 1, q), t))),
                s > 0,
            );

            line(
                body,
                black,
                0.0055,
                panes.map(t => contour(t, s)),
            );
        }
    }

    for (const [t, fn] of [
        [0, ff],
        [1, rr],
    ]) {
        surface(body, paint, [
            steps(24, q => fn(q * 2 - 1, max)),
            steps(24, q => roof(q * 2 - 1, t)),
        ]);
    }

    for (const s of [-1, 1]) {
        const rail = (u, v) =>
            steps(32, t => {
                const p = roof(s * (0.912 + u), 0.021 + t * (h ? 0.904 : 0.884));
                const q = t < 0.5 ? t : 1 - t;
                p[1] += v * (0.13 + 0.87 * ease(q * 10));
                return p;
            });

        surface(body, black, [
            rail(-0.032, -0.006),
            rail(-0.031, 0.016),
            rail(-0.025, 0.029),
            rail(0.026, 0.028),
            rail(0.031, 0.017),
            rail(0.032, -0.004),
        ]);

        surface(body, h ? trim : metal, [
            rail(-0.03, 0.024),
            rail(-0.026, h ? 0.047 : 0.031),
            rail(-0.022, h ? 0.052 : 0.035),
            rail(0.018, h ? 0.052 : 0.036),
            rail(0.025, h ? 0.049 : 0.032),
            rail(0.029, 0.025),
        ]);

        for (const t of [0.021, h ? 0.925 : 0.905]) {
            line(
                body,
                black,
                0.004,
                steps(4, q => roof(s * (0.879 + 0.064 * q), t)),
            );
        }
    }

    // a narrow body-colour lip above the black underside of the overhang
    const lipZ = h ? 1.986 : 1.85;

    const lip = (k, d = 0, lift = 0) => {
        const u = Math.abs(k),
            v = ease((u - 0.824) / 0.176);

        const notch = h ? 0 : 1 - ease((u - 0.151) / 0.192);

        return [
            k * (h ? 0.716 : 0.686),
            max + (h ? 0.035 : 0.028) + lift - 0.019 * u * u - 0.028 * v - 0.062 * notch,
            lipZ + d - (h ? 0.067 : 0.093) * u * u - 0.048 * v - 0.055 * notch,
        ];
    };

    const across = span(-1, 1, 56);
    const rim = (dz, dy) => across.map(t => lip(t, dz, dy));
    const joint = across.map(t => roof(t, 0.874));
    const spoiler = rim(-0.019, 0.001);

    const cap = steps(8, t =>
        spoiler.map((p, i) => {
            const a = blend(joint[i], p, t);
            a[1] += (h ? 0.013 : 0.017) * Math.sin(Math.PI * t);
            return a;
        }),
    );

    const edge = rim(0.006, -0.022);
    const bottom = rim(-0.03, -0.061);
    const glassEdge = across.map(t => rr(t, max - (h ? 0.071 : 0.083)));
    surface(body, paint, [...cap, rim(0.001, -0.003), rim(0.007, -0.009), edge], true);
    surface(body, black, [edge, rim(0.005, -0.032), rim(-0.005, -0.048), bottom, glassEdge]);
    line(body, black, 0.0037, edge);
    line(body, rubber, 0.0061, bottom);
    line(body, rubber, 0.0026, joint);

    if (!h) {
        spoilerGrille(c, lip);
    }

    for (const s of [-1, 1]) {
        const i = s < 0 ? 0 : across.length - 1;

        surface(body, paint, [
            cap.map(r => r[i]),
            steps(8, t => blend(rr(s, max - 0.027), edge[i], t)),
        ]);

        surface(body, black, [
            [rr(s, max - 0.026), edge[i]],
            [glassEdge[i], bottom[i]],
        ]);

        const offset = (h ? 0.049 : 0.033) * s;
        const [ox, oy, oz] = lip(offset / (h ? 0.716 : 0.686));

        const fold = h ? 0.047 : 0.062,
            width = h ? 0.019 : 0.017;

        const blade = (x, y, z) => [
            ox + x,
            oy + y,
            oz + z + (h ? 0 : Math.min(0.011, Math.max(0, -z * 0.38))),
        ];

        const profile = [
            [-0.002, -0.212],
            [-0.001, -0.209],
            [fold - 0.002, -0.023],
            [fold, -0.016],
            [fold - 0.006, -0.011],
            [-0.021, 0.012],
            [-0.041, -0.015],
            [-0.04, -0.071],
            [-0.014, -0.212],
        ];

        const fin = (a, q = 0) =>
            profile.map(([u, v]) => blade(a * width * (0.928 - (0.053 * u) / fold), u - q, v));

        const material = h ? paint : black;
        surface(body, material, [fin(-1, 0.003), fin(-0.92), fin(0.92), fin(1, 0.003)]);

        for (const dir of [-1, 1]) {
            const outside = fin(dir, 0.003);

            surface(body, material, [
                outside,
                profile.map(() => blade(dir * width * 0.935, -0.004, -0.055)),
            ]);
        }

        const bar = [
            [fold - 0.006, -0.01],
            [0.01, 0.004],
            [-0.02, 0.014],
            [-0.023, 0.013],
            [-0.04, -0.013],
        ];

        const stroke = (k, d) => bar.map(([y, z]) => blade(k * width, y, z + d));
        surface(body, rubber, [stroke(-0.844, 0), stroke(0.844, 0)]);
        surface(body, c.reflectingLens, [stroke(-0.706, 0.002), stroke(0.706, 0.002)]);
        surface(body, c.stop, [stroke(-0.509, 0.003), stroke(0.509, 0.003)]);

        for (let n = 0; n < 11; n++) {
            const y = mix(-0.019, fold - 0.007, n / 10),
                z = mix(0.018, -0.006, n / 10);

            line(body, c.red, 0.0008, [blade(-width * 0.641, y, z), blade(width * 0.641, y, z)], 4);
        }
    }

    if (h) {
        box(body, black, 0, max - 0.018, lipZ - 0.022, 0.033, 0.038, 0.045, 0.006);

        mesh(
            body,
            new T.CylinderGeometry(0.009, 0.009, 0.009, 14),
            c.lens,
            0,
            max - 0.024,
            lipZ + 0.004,
        ).rotation.x = Math.PI * 0.5;

        line(
            body,
            trim,
            0.00147,
            steps(16, t => [
                0.009 * Math.cos(t * 2 * Math.PI),
                max - 0.024 + 0.009 * Math.sin(t * 2 * Math.PI),
                lipZ + 0.008,
            ]),
        );
    }

    const finAt = h ? 0.829 : 0.856;
    const [, level, finZ] = roof(0, finAt);

    const profiles = [
        [-0.012, 0.035, -0.095, 0.079],
        [0.007, 0.035, -0.086, 0.072],
        [0.024, 0.027, -0.054, 0.063],
        [h ? 0.049 : 0.045, 0.011, 0.021, 0.055],
        [h ? 0.056 : 0.053, 0.004, 0.046, 0.054],
    ];

    surface(
        body,
        paint,
        profiles.map(([y, w, a, b]) =>
            steps(24, t => {
                const r = t * Math.PI * 2;
                return [w * Math.sin(r), level + y, finZ + (a + b + (b - a) * Math.cos(r)) * 0.5];
            }),
        ),
    );

    buildCabin(c, max);
    return {front: t => ff(t, min), rear: t => rr(t, min), side: sl};
};

const rocker = (c, s, side) => {
    const {h, body, paint, rubber, trim, black, metal} = c;

    if (h) {
        const board = (z, y, d = 0) => [s * (0.918 + d), y, z];
        const guard = standard(0x48_49_4c, 0.32, 0.4);

        strip(body, rubber, board, [
            [0.237, -0.808, 0.82, -0.069],
            [0.251, -0.897, 0.897, -0.004],
            [0.355, -0.896, 0.895, 0.015],
            [0.408, -0.878, 0.866, 0.012],
            [0.429, -0.767, 0.745, 0.004],
            [0.455, -0.735, 0.731, -0.052],
        ]);

        strip(body, guard, board, [
            [0.338, -0.864, 0.877, 0.015],
            [0.351, -0.843, 0.852, 0.02],
            [0.371, -0.801, 0.798, 0.02],
            [0.391, -0.775, 0.781, 0.017],
            [0.407, -0.753, 0.758, 0.008],
        ]);

        line(body, black, 0.012, [board(-0.881, 0.269, 0.003), board(0.879, 0.269, 0.003)]);

        for (const z of [-0.516, 0, 0.516]) {
            const channel = [
                [0.266, 0.244, -0.006],
                [0.278, 0.257, 0.008],
                [0.3, 0.244, 0.017],
                [0.33, 0.217, 0.024],
                [0.359, 0.183, 0.022],
                [0.366, 0.155, 0.018],
            ];

            strip(
                body,
                trim,
                board,
                channel.map(([y, w, d]) => [y, z - w, z + w, d]),
                6,
            );

            const ridge = (x, y, d) => board(z + x, y, d);

            strip(
                body,
                black,
                ridge,
                [
                    [0.305, -0.207, 0.207, 0.021],
                    [0.334, -0.181, 0.181, 0.027],
                    [0.348, -0.16, 0.16, 0.026],
                    [0.352, -0.15, 0.15, 0.025],
                ],
                6,
            );

            strip(
                body,
                guard,
                ridge,
                [
                    [0.289, -0.197, 0.197, 0.025],
                    [0.301, -0.219, 0.219, 0.026],
                    [0.312, -0.197, 0.197, 0.023],
                ],
                6,
            );

            outline(
                body,
                rubber,
                ridge,
                [
                    [-0.208, 0.309, 0.024],
                    [-0.188, 0.335, 0.027],
                    [-0.168, 0.348, 0.027],
                    [0.168, 0.348, 0.027],
                    [0.188, 0.335, 0.027],
                    [0.208, 0.309, 0.024],
                ],
                0.0025,
            );

            for (let i = 0; i < 15; i++) {
                const d = (i - 7) * 0.023;

                line(
                    body,
                    trim,
                    0.00147,
                    [ridge(d, 0.32, 0.025), ridge(d + 0.003, 0.333, 0.026)],
                    4,
                );
            }
        }

        line(body, rubber, 0.0036, [
            board(0.176, 0.429, 0.016),
            board(0.176, 0.32, 0.028),
            board(0.176, 0.258, 0.019),
        ]);
    } else {
        const accents = standard(0xe3_26_19, 0.32, 0.297, {emissive: 0x48_15_0a});

        const striping = stations(
            [
                [-0.8, 0.367, 0.372, 0.026],
                [-0.658, 0.363, 0.38, 0.032],
                [0.152, 0.373, 0.395, 0.035],
                [0.435, 0.38, 0.423, 0.034],
                [0.616, 0.388, 0.422, 0.033],
                [0.741, 0.405, 0.409, 0.028],
            ],
            5,
        );

        const ribbon = (t, d) => striping.map(([z, y, w, k]) => side(z, mix(y, w, t), k + d));

        surface(body, black, [
            ribbon(-0.75, -0.018),
            ribbon(-0.195, -0.003),
            ribbon(0.269, 0.004),
            ribbon(1.151, 0.002),
            ribbon(1.626, -0.037),
        ]);

        surface(body, accents, [
            ribbon(-0.03, 0.004),
            ribbon(0.137, 0.008),
            ribbon(0.846, 0.007),
            ribbon(1, 0.004),
        ]);

        line(body, black, 0.00154, [side(0.2, 0.312, 0.034), side(0.2, 0.406, 0.049)]);

        // the small body-colour insert carries a red script panel
        const insert = stations(
            [
                [0.775, -0.856, -0.85, 0.004],
                [0.796, -0.872, -0.848, 0.005],
                [0.922, -0.912, -0.858, 0.005],
                [1.029, -0.94, -0.866, 0.006],
                [1.073, -0.946, -0.871, 0.006],
                [1.086, -0.934, -0.876, 0.004],
            ],
            4,
        );

        const [rim, door] = strip(body, paint, side, insert, 5);
        line(body, black, 0.0026, rim);
        line(body, black, 0.0019, door);
        line(body, trim, 0.0023, [rim.at(-1), door.at(-1)]);

        line(
            body,
            metal,
            0.0016,
            insert.slice(1, -2).map(([y, a, , d]) => side(a + 0.004, y, d + 0.001)),
        );

        strip(body, trim, side, [
            [0.972, -0.915, -0.862, 0.007],
            [1.009, -0.929, -0.87, 0.007],
        ]);

        strip(body, accents, side, [
            [0.979, -0.915, -0.866, 0.009],
            [1.004, -0.923, -0.869, 0.01],
        ]);

        line(body, trim, 0.0014, [side(-0.923, 0.99, 0.011), side(-0.863, 0.99, 0.011)]);
    }
};

// stamped number-plate recess, with the top edge running out under the lamps
const lipWidth = y => 0.278 + 0.873 * (1.027 - clamp(y, 0.748, 1.046));

const softEdge = (q, r) => {
    if (q < -r) {
        return 0;
    }

    return q > r ? q : (q + r) ** 2 / (4 * r);
};

export const buildBodyShell = c => {
    const {h, body, paint, rubber, trim, black, axis, radius} = c;
    const fw = h ? -1.992 : -1.81;
    const bw = h ? 1.861 : 1.891;
    c.ends = [fw, bw];

    const front = stations(
        h
            ? [
                  [0.216, -2.145],
                  [0.24, -2.187],
                  [0.335, -2.223],
                  [0.527, -2.224],
                  [0.626, -2.212],
                  [0.65, -2.198],
                  [0.67, -2.173],
                  [0.968, -2.154],
                  [1.013, -2.145],
                  [1.067, -2.095],
              ]
            : [
                  [0.237, -2.066],
                  [0.259, -2.127],
                  [0.277, -2.187],
                  [0.319, -2.213],
                  [0.339, -2.218],
                  [0.364, -2.197],
                  [0.403, -2.179],
                  [0.431, -2.173],
                  [0.447, -2.182],
                  [0.471, -2.209],
                  [0.487, -2.209],
                  [0.502, -2.203],
                  [0.533, -2.198],
                  [0.554, -2.211],
                  [0.583, -2.208],
                  [0.744, -2.2],
                  [0.844, -2.198],
                  [0.875, -2.195],
                  [0.899, -2.197],
                  [0.928, -2.189],
                  [0.958, -2.175],
                  [0.986, -2.151],
                  [1.042, -2.104],
              ],
    );

    const back = stations(
        h
            ? [
                  [0.224, 1.976],
                  [0.29, 2.099],
                  [0.41, 2.149],
                  [0.535, 2.144],
                  [0.58, 2.124],
                  [0.595, 2.044],
                  [0.776, 2.043],
                  [1.04, 2.033],
                  [1.136, 2.007],
              ]
            : [
                  [0.33, 2.084],
                  [0.362, 2.116],
                  [0.418, 2.143],
                  [0.471, 2.154],
                  [0.526, 2.16],
                  [0.554, 2.18],
                  [0.614, 2.201],
                  [0.632, 2.213],
                  [0.65, 2.224],
                  [0.684, 2.231],
                  [0.737, 2.226],
                  [0.749, 2.219],
                  [0.766, 2.178],
                  [0.782, 2.165],
                  [0.979, 2.155],
                  [1.024, 2.169],
                  [1.062, 2.187],
                  [1.086, 2.19],
                  [1.179, 2.166],
                  [1.209, 2.146],
                  [1.223, 2.122],
              ],
    );

    const flank = stations(
        h
            ? [
                  [0.196, 0.761],
                  [0.249, 0.842],
                  [0.367, 0.878],
                  [0.442, 0.885],
                  [0.539, 0.891],
                  [0.704, 0.898],
                  [0.912, 0.901],
                  [1.046, 0.895],
                  [1.101, 0.879],
                  [1.17, 0.819],
              ]
            : [
                  [0.192, 0.802],
                  [0.273, 0.858],
                  [0.338, 0.877],
                  [0.399, 0.882],
                  [0.451, 0.875],
                  [0.585, 0.881],
                  [0.674, 0.886],
                  [0.814, 0.889],
                  [0.927, 0.893],
                  [1.001, 0.895],
                  [1.074, 0.878],
                  [1.131, 0.848],
                  [1.165, 0.823],
                  [1.225, 0.807],
              ],
        10,
    );

    const grips = h
        ? [
              [0.042, 1.056],
              [1.122, 1.071],
          ]
        : [
              [0.042, 1.061],
              [1.066, 1.09],
          ];

    c.grips = grips;
    const press = h ? 0.932 : 0.913;

    // separate sections at the bumper returns keep the sides full below the lamps
    const forwardCorner = stations(
        [
            [0.215, 0.857],
            [0.252, 0.88],
            [0.324, 0.895],
            [0.383, 0.899],
            [0.542, 0.898],
            [0.697, 0.893],
            [0.763, 0.885],
            [0.829, 0.873],
            [0.875, 0.857],
            [0.916, 0.841],
            [0.969, 0.835],
            [1.042, 0.826],
        ],
        4,
    );

    const aftCorner = stations(
        [
            [0.29, 0.865],
            [0.358, 0.885],
            [0.454, 0.903],
            [0.557, 0.909],
            [0.671, 0.908],
            [0.738, 0.9],
            [0.814, 0.882],
            [0.918, 0.877],
            [1.032, 0.864],
            [1.1, 0.842],
            [1.181, 0.828],
            [1.223, 0.812],
        ],
        4,
    );

    const stamping = z =>
        h
            ? 0.587 + softEdge(z > 0.08 ? (z - 0.699) * 1.162 : (-z - 0.521) * 1.052, 0.124)
            : 0.504 + 0.051 * (z + 0.633) - softEdge((z - 0.356) * 0.448, 0.095);

    const width = (y, z) => {
        const fromWheel = Math.abs(Math.abs(z) - axis);

        const flare =
            ease(1 - fromWheel / (h ? 0.741 : 0.731)) *
            (1 - ease((y - 0.739) / (h ? 0.384 : 0.312)));

        let w = at(flank, y) + flare * (h ? 0.028 : 0.019);

        if (h) {
            w -= 0.018 * ease((Math.abs(z) - 1.426) / 0.719);
            // the H3 door pressing follows the angles of the two squared arches
            const rise = softEdge(y - stamping(z), 0.032);
            const bowl = 1 - Math.exp(-rise * (6.66 + 3.3 * rise));
            const face = 1 - ease((y - 0.862) / 0.261);
            w -= 0.028 * bowl * face;
            w += 0.0023 * ease((y - 1.044) * 31) * (1 - ease((y - 1.076) * 10));
        } else {
            const sill = stamping(z);
            const lift = ease((y - 0.336) / 0.151) * ease((1.334 - Math.abs(z)) / 0.373);
            w += 0.0105 * lift * (1 - ease((y - sill + 0.002) / 0.198));
            w -= 0.008 * lift * ease((y - sill + 0.006) / 0.097) * ease((0.88 - y) / 0.286);
            const brow = y - 1.034 - 0.036 * z;
            w += 0.01 * ease((brow + 0.175) / 0.213) * ease((0.134 - brow) / 0.085);
            const shoulder = Math.hypot((y - radius) * 0.951, fromWheel);

            w -=
                0.005 *
                ease((shoulder - 0.482) / 0.124) *
                ease((0.781 - shoulder) / 0.235) *
                ease((y - 0.332) / 0.311);

            const bow = ease((-z - 1.181) / (-fw - 1.181));
            const aft = ease((z - 1.296) / (bw - 1.296));

            if (bow > 0) {
                w = mix(w, at(forwardCorner, y), bow);
            }

            if (aft > 0) {
                w = mix(w, at(aftCorner, y), aft);
            }
        }

        for (const [u, v] of grips) {
            if (Math.abs(y - v) < 0.068 && Math.abs(z - u) < 0.119) {
                const radial =
                    ((u - z) / 0.106) ** 2 + ((y - v + 0.002) / (h ? 0.059 : 0.052)) ** 2;

                if (radial < 1) {
                    w -= (h ? 0.016 : 0.021) * (1 - radial) ** 2;
                }
            }
        }

        return Math.min(w, press);
    };

    // finite differences keep the normal field independent of the irregular wheel-arch grid
    const fair = (item, s) => {
        const {position, normal} = item.geometry.attributes;
        const n = new T.Vector3();
        const e = 0.004;

        for (let i = 0; i < position.count; i++) {
            const y = position.getY(i),
                z = position.getZ(i);

            n.set(
                s * 2 * e,
                width(y - e, z) - width(y + e, z),
                width(y, z - e) - width(y, z + e),
            ).normalize();

            normal.setXYZ(i, n.x, n.y, n.z);
        }
    };

    c.width = width;

    const face = (p, sgn, zEdge) => {
        const yTop = p.at(-1)[0];
        const hatch = !h && sgn > 0;

        const pressDepth = (x, y) => {
            if (!hatch || y < 0.74 || y > 1.11) {
                return 0;
            }

            const u = Math.abs(x);
            const pressDepthWidth = lipWidth(y);
            const floor = ease((y - 0.764) / 0.125) * (1 - ease((y - 1.003) / 0.032));
            const inner = 1 - ease((u - pressDepthWidth + 0.052) / 0.1);
            const rib = ease((y - 1.015) / 0.016) * (1 - ease((y - 1.032) / 0.046));
            return 0.019 * inner * floor - 0.011 * rib * (1 - ease((u - 0.582) / 0.207));
        };

        const end = (x, y, d = 0) => {
            const w = width(y, zEdge);
            const t = Math.min(1, Math.abs(x) / w);
            const a = at(p, y) - pressDepth(x, y);
            let inset;

            if (h) {
                const v = clamp((t - 0.773) / 0.227, 0, 1);

                inset =
                    0.038 * t * t +
                    (Math.abs(a - zEdge) - 0.038) * (1 - Math.sqrt(Math.max(0, 1 - v * v)));
            } else if (hatch) {
                const u = t ** (3.55 - 0.86 * ease((y - 0.907) / 0.267));
                inset = (a - zEdge) * (1 - Math.sqrt(1 - u));
            } else {
                // a flatter grille above the lower intake, a much longer sweep out to the headlamps
                const rise = ease((y - 0.853) / 0.113);
                const u = t ** (2.23 - 0.23 * rise);
                const returnArc = Math.sqrt(1 - u);
                inset = (zEdge - a) * (1 - returnArc * (1 - (0.137 + 0.696 * rise) * t * t * t));
            }

            return [x, y, a + sgn * (d - inset)];
        };

        const lip = x => {
            if (sgn > 0) {
                return 0;
            }

            return h
                ? 0.051 * (1 - ease((Math.abs(x) - 0.568) / 0.302))
                : 0.084 * (1 - ease((Math.abs(x) - 0.36) / 0.454));
        };

        const row = (y, d = 0) =>
            steps(hatch ? 120 : 60, (t, i) => {
                const w = width(y, zEdge);
                let x = w * Math.sin(Math.PI * (t - 0.5));

                if (hatch) {
                    // keep vertices on the diagonal instead of cutting across the crease
                    const n = Math.abs(i - 60);
                    const u = lipWidth(y);
                    const a = u - 0.08;
                    const b = u + 0.08;

                    let v;

                    if (n < 17) {
                        v = (a * n) / 17;
                    } else {
                        v =
                            n < 37
                                ? a + 0.008 * (n - 17)
                                : b + (w - b) * Math.sin(((n - 37) * Math.PI) / 46);
                    }

                    x = Math.sign(i - 60) * v;
                }

                const noseCut = lip(x) * ease(h ? (y - 0.958) / 0.109 : (y - 0.719) / 0.323);
                return end(x, y - noseCut, d);
            });

        let split;

        if (sgn < 0) {
            split = h ? 0.65 : 0.339;
        } else {
            split = h ? 0.595 : 0.471;
        }

        for (const [mat, rows] of [
            [paint, p.filter(([y]) => y >= split)],
            [trim, p.filter(([y]) => y <= split)],
        ]) {
            if (hatch && mat === paint) {
                for (const y of [
                    0.785, 0.801, 0.819, 0.837, 0.857, 0.878, 0.899, 0.921, 0.944, 0.965, 0.985,
                    0.995, 1.004, 1.012, 1.019, 1.028, 1.034, 1.043, 1.052, 1.066, 1.081,
                ]) {
                    rows.push([y]);
                }

                rows.sort((a, b) => a[0] - b[0]);
            }

            const part = surface(
                body,
                mat,
                rows.map(([y]) => row(y)),
                sgn < 0,
            );

            if (hatch && mat === paint) {
                // a wider derivative for the gently curved base than for the crease at the lip
                const {position, normal} = part.geometry.attributes;
                const n = new T.Vector3();
                const e = 0.006;
                const k = 0.028;

                for (let i = 0; i < position.count; i++) {
                    const x = position.getX(i),
                        y = position.getY(i);

                    if (y < 0.795 || y > 1.19 || Math.abs(x) > 0.671) {
                        continue;
                    }

                    const up = pressDepth(x, y + e);
                    const down = pressDepth(x, y - e);
                    const dz = (at(p, y - k) - at(p, y + k)) / (2 * k) + (up - down) / (2 * e);
                    const dx = (end(x - e, y)[2] - end(x + e, y)[2]) / (2 * e);
                    n.set(dx, dz, 1).normalize();

                    const t =
                        ease((y - 0.795) / 0.049) *
                        ease((1.19 - y) / 0.066) *
                        ease((0.671 - Math.abs(x)) / 0.066);

                    normal.setXYZ(
                        i,
                        mix(normal.getX(i), n.x, t),
                        mix(normal.getY(i), n.y, t),
                        mix(normal.getZ(i), n.z, t),
                    );
                }
            }
        }

        if (h) {
            line(body, black, 0.008, row(split, 0.003));
        }

        return {end, row, lip, yTop, edge: zEdge};
    };

    const nose = face(front, -1, fw),
        tail = face(back, 1, bw);

    c.front = nose.end;
    c.leadingEdge = x => nose.end(x, nose.yTop - nose.lip(x));
    c.rear = tail.end;
    const capZ = z => mix(nose.yTop, tail.yTop, ease((z - fw) / (bw - fw)));

    const base = stations([
        [fw, h ? 0.206 : 0.237],
        [-1.725, h ? 0.231 : 0.245],
        [-0.86, 0.284],
        [0.88, 0.283],
        [1.76, h ? 0.262 : 0.302],
        [bw, h ? 0.235 : 0.33],
    ]);

    // a soft octagon on the H3, a continuous circular return on the UNI-S
    const archProfile = stations(
        [
            [0, 1],
            [0.428, 0.997],
            [0.551, 0.977],
            [0.624, 0.93],
            [0.854, 0.704],
            [0.925, 0.621],
            [0.972, 0.534],
            [0.989, 0.445],
            [0.996, 0.268],
            [1, 0],
        ],
        4,
    );

    const elevation = (x, r) =>
        h
            ? r * 1.076 * at(archProfile, Math.abs(x) / r)
            : 1.032 * Math.sqrt(Math.max(0, r * r - x * x));

    const outer = h ? 0.477 : 0.444;
    const topArch = z => radius + elevation(Math.abs(z) - axis, outer - 0.004);
    const zSet = span(fw, bw, 68);

    // concentrate samples at the door recesses and the tangent points of the wheel cuts
    for (const [z] of grips) {
        zSet.push(...span(z - 0.116, z + 0.116, 16));
    }

    for (const sign of [-1, 1]) {
        for (const x of span(0, Math.PI, 40)) {
            zSet.push(sign * axis + outer * Math.cos(x));
        }
    }

    const zs = [
        ...new Set(zSet.filter(z => z >= fw && z <= bw).map(z => Math.round(z * 1e6) / 1e6)),
    ];

    zs.sort((a, b) => a - b);

    const baseAt = z =>
        Math.max(at(base, z), Math.abs(Math.abs(z) - axis) < outer - 0.004 ? topArch(z) : 0);

    const sideLine = (s, z, y, d = 0) => [s * (width(y, z) + d), y, z];
    c.flank = sideLine;

    for (const s of [-1, 1]) {
        const faceSide = (z, y, d = 0) => sideLine(s, z, y, d);

        const rows = [
            0.19,
            0.25,
            0.29,
            0.327,
            0.352,
            0.38,
            0.406,
            0.442,
            0.491,
            0.523,
            0.545,
            0.567,
            0.59,
            0.641,
            0.692,
            0.741,
            0.789,
            0.824,
            0.848,
            0.879,
            0.906,
            0.934,
            0.95,
            ...span(0.962, 1.103, 15),
            1.121,
            1.164,
        ];

        if (!h) {
            rows.push(1.182, 1.203, 1.224);
        }

        const levels = zs.map(z => {
            const feature = stamping(z);

            const heights = [
                ...rows,
                ...[-0.038, -0.014, -0.002, 0.013, 0.026, 0.057, 0.087].map(dy => feature + dy),
            ];

            heights.sort((a, b) => a - b);
            return heights;
        });

        fair(
            surface(
                body,
                paint,
                levels[0].map((_, j) =>
                    zs.map((z, i) => faceSide(z, clamp(levels[i][j], baseAt(z), capZ(z)))),
                ),
                s > 0,
            ),
            s,
        );

        for (const sig of [-1, 1]) {
            const cz = sig * axis;

            const arch = (radiusOffset, thickness, depth) => {
                const r = radius + radiusOffset;
                const points = [];

                const atWheel = (z, y, amt) => {
                    let selectedOffset;

                    if (h) {
                        selectedOffset = 0.923;
                    } else {
                        selectedOffset = sig < 0 ? 0.907 : 0.913;
                    }

                    return [s * (selectedOffset + depth + amt), y, cz + z];
                };

                for (let i = 0; i <= 48; i++) {
                    const a = (Math.PI * i) / 48;
                    const dz = r * Math.cos(a);
                    const dy = elevation(dz, r);
                    points.push(atWheel(dz, radius + dy * thickness, 0.006 * Math.sin(a)));
                }

                points.push(atWheel(-r, 0.286, -0.009), atWheel(-r, 0.256, -0.026));
                points.unshift(atWheel(r, 0.256, -0.026), atWheel(r, 0.285, -0.009));
                return points;
            };

            const inside = arch(h ? 0.055 : 0.035, 1, 0.004);
            const outerLip = arch(h ? 0.133 : 0.092, 1, -0.005);
            const edge = outerLip.map(([, y, z]) => faceSide(z, y, -0.021));

            surface(body, trim, [
                inside,
                arch(h ? 0.061 : 0.043, 1, 0.011),
                arch(h ? 0.071 : 0.051, 1, 0.012),
                arch(h ? 0.122 : 0.084, 1, 0.007),
                outerLip,
                edge,
            ]);

            if (h) {
                const ridge = (d, e) => arch(d, 1, e).slice(18, 35);
                surface(body, black, [ridge(0.093, 0.012), ridge(0.108, 0.013)]);

                surface(body, trim, [
                    ridge(0.092, 0.014),
                    ridge(0.098, 0.019),
                    ridge(0.102, 0.014),
                ]);

                line(body, rubber, 0.0023, ridge(0.103, 0.015));
            } else {
                const arc = (r, d) =>
                    arch(r, 1, 0).map(([, y, z]) => {
                        const skirt = ease((y - 0.31) / 0.103);
                        return faceSide(z, y, d * skirt - 0.004 * (1 - skirt));
                    });

                surface(
                    body,
                    paint,
                    [
                        arc(0.092, 0.002),
                        arc(0.101, 0.004),
                        arc(0.122, 0.003),
                        arc(0.151, 0.001),
                        arc(0.158, -0.001),
                    ].map(r => r.slice(2, -2)),
                );

                line(body, black, 0.00177, arc(0.094, 0.004).slice(2, -2));
                endMoulding(c, s, sig, cz);
            }

            surface(body, rubber, [inside, inside.map(([, y, z]) => [s * 0.617, y, z])]);

            surface(body, rubber, [
                inside.map(([, y, z]) => [s * 0.617, y, z]),
                inside.map(() => [s * 0.617, 0.4, cz]),
            ]);

            line(body, black, 0.006, inside);
            line(body, trim, 0.005, outerLip);
            const pos = faceSide;

            if (h) {
                const trimEnd = sig < 0 ? fw : bw;
                const ext = span(cz + sig * 0.467, trimEnd, 13);
                const top = sig < 0 ? 0.65 : 0.596;

                const depths = [
                    0.229,
                    0.24,
                    0.254,
                    0.268,
                    0.295,
                    0.33,
                    0.396,
                    0.466,
                    0.544,
                    top - 0.022,
                    top,
                ];

                const wrap = depths.map(y =>
                    ext.map((z, i) => pos(z, y, 0.004 + 0.009 * Math.sin((i * Math.PI) / 13))),
                );

                const bodyShellFlank = wrap.map(r => r.at(-1));
                const end = sig < 0 ? c.front : c.rear;
                const lip = depths.map(y => end(s * width(y, trimEnd), y));
                surface(body, trim, wrap);

                surface(body, trim, [
                    bodyShellFlank,
                    lip,
                    ...[0.001, 0.003, 0.006].map(off =>
                        depths.map(y => end(s * (width(y, trimEnd) - off), y, 0.001)),
                    ),
                ]);

                line(
                    body,
                    black,
                    0.004,
                    ext.map(z => pos(z, top, 0.005)),
                );
            }
        }

        // rocker mouldings sit proud of the actual wheel openings
        const sill = h
            ? [
                  [0.241, -0.903, 0.887, -0.022],
                  [0.268, -0.898, 0.887, 0.031],
                  [0.315, -0.895, 0.892, 0.043],
                  [0.394, -0.892, 0.894, 0.032],
                  [0.45, -0.789, 0.786, 0.012],
                  [0.452, -0.721, 0.728, 0],
              ]
            : [
                  [0.263, -0.894, 0.891, -0.019],
                  [0.298, -0.891, 0.89, 0.018],
                  [0.37, -0.887, 0.888, 0.027],
                  [0.395, -0.833, 0.806, 0.019],
                  [0.41, -0.135, 0.569, 0.002],
              ];

        strip(body, trim, faceSide, sill, 32);
        rocker(c, s, faceSide);
    }

    if (h) {
        box(body, rubber, 0, 0.266, 0, 1.32, 0.146, 3.98, 0.047);
        box(body, black, 0, 0.292, 1.942, 1.209, 0.116, 0.196, 0.035);
    } else {
        box(body, rubber, 0, 0.293, 0, 1.21, 0.163, 3.348, 0.064);

        // a dark undertray joins the valance behind the rear axle
        const tray = (depth, y, trayWidth) =>
            span(-trayWidth, trayWidth, 26).map(x => [x, y - 0.025 * x * x, depth - 0.037 * x * x]);

        surface(body, rubber, [
            tray(1.591, 0.244, 0.648),
            tray(1.834, 0.218, 0.647),
            tray(2.013, 0.301, 0.698),
            tray(2.058, 0.336, 0.68),
            span(-0.71, 0.71, 26).map(x => c.rear(x, 0.342, 0.001)),
        ]);

        const muffler = standard(0x38_34_32, 0.31, 0.624);
        box(body, muffler, 0, 0.274, 1.816, 0.686, 0.103, 0.293, 0.051);

        surface(body, rubber, [
            tray(-1.544, 0.264, 0.571),
            tray(-1.863, 0.216, 0.668),
            tray(-2.039, 0.247, 0.608),
            span(-0.67, 0.67, 26).map(x => c.front(x, 0.272, 0.001)),
        ]);

        for (const s of [-1, 1]) {
            line(
                body,
                black,
                0.028,
                [
                    [s * 0.612, 0.308, 1.328],
                    [s * 0.502, 0.301, 1.466],
                    [s * 0.409, 0.236, 1.61],
                    [s * 0.37, 0.255, 1.883],
                ],
                7,
            );

            line(body, trim, 0.012, [
                [s * 0.486, 0.228, 1.47],
                [s * 0.534, 0.218, 1.414],
                [s * 0.681, 0.233, 1.329],
            ]);
        }
    }

    for (const z of [-axis, axis]) {
        line(body, black, 0.046, [
            [-0.738, 0.314, z],
            [0.738, 0.314, z],
        ]);

        box(body, trim, 0, 0.265, z, 0.298, 0.128, 0.344, 0.047);
    }

    const shoulder = (s, k, t, side) => {
        const z = mix(fw, bw, k);
        const p = blend(sideLine(s, z, capZ(z)), side(k, s), t);

        p[0] +=
            s *
            Math.sin(t * Math.PI) *
            (h ? 0.012 : 0.018) *
            Math.min(1, (k * 64) / 7, ((1 - k) * 64) / 7);

        return p;
    };

    const next = upper(c, capZ, shoulder);

    // blend the fenders into the bonnet, shoulders and tail
    for (const [edge, goal, frontFace] of [
        [nose, next.front, true],
        [tail, next.rear, false],
    ]) {
        const project = (t, u) => {
            const x = t * width(edge.yTop, edge.edge);
            const a = edge.end(x, edge.yTop - edge.lip(x), 0);
            const p = blend(a, goal(t), u);

            const k = Math.abs(t),
                rise = Math.sin(Math.PI * u);

            const fall = 1 - ease((k - 0.841) / 0.148);

            if (frontFace) {
                const ridge = h
                    ? 0.034 * ease((k - 0.309 - 0.023 * u) / 0.088) +
                      0.017 * ease((k - 0.681 - 0.051 * u) / 0.04)
                    : 0.028 * ease((k - 0.476 - 0.152 * u) / 0.151);

                const channel = h
                    ? 0.024 * ease((k - 0.627 - 0.05 * u) / 0.049)
                    : 0.021 * ease((k - 0.626 - 0.097 * u) / 0.067);

                const crest =
                    (h ? 0.048 : 0.058) * (1 - 0.697 * k * k) +
                    0.009 * Math.exp(-(((k - 0.782) / 0.083) ** 2));

                p[1] +=
                    fall *
                    (rise * crest +
                        (ridge - channel) *
                            (h
                                ? ease((u - 0.021) / 0.219) * (1 - ease((u - 0.613) / 0.387))
                                : rise));

                p[2] -= 0.034 * fall * rise * (1 - k * k);
            } else {
                p[1] += fall * 0.021 * rise * (1 - k * k);
            }

            return p;
        };

        const widthwise = span(-1, 1, frontFace ? 88 : 54);

        surface(
            body,
            paint,
            steps(frontFace ? 23 : 14, u => widthwise.map(t => project(t, u))),
            frontFace,
        );

        if (!frontFace && !h) {
            for (const s of [-1, 1]) {
                const lead = 0.675 / width(edge.yTop, edge.edge);

                line(
                    body,
                    rubber,
                    0.00233,
                    steps(12, u => {
                        const p = project(s * mix(lead, 0.933, u), u);
                        p[1] += 0.00094;
                        p[2] += 0.00116;
                        return p;
                    }),
                );
            }
        }

        if (frontFace) {
            for (const s of [-1, 1]) {
                if (!h) {
                    // from the pointed end of the lens to the base of the windscreen
                    const joint = steps(24, v => {
                        const t = 0.037 + 0.963 * v;
                        const p = shoulder(s, 0.048 * (1 - ease(v / 0.46)), t, next.side);
                        p[0] += 0.00138 * s;
                        p[1] += 0.00095;
                        return p;
                    });

                    line(body, rubber, 0.00195, joint);
                    continue;
                }

                const fraction = 0.881;
                // let the seam follow the rolled leading edge all the way down to the lights
                const end = project(s * (fraction + 0.038), 0);
                const lip = 1.029;

                if (end[1] > lip) {
                    line(
                        body,
                        rubber,
                        0.00226,
                        steps(9, v => edge.end(end[0], mix(lip, end[1], v), 0.00086)),
                    );
                }

                line(
                    body,
                    rubber,
                    0.00219,
                    steps(32, u => {
                        const p = project(s * (fraction + 0.038 * (1 - u)), u);
                        p[1] += 0.00054;
                        return p;
                    }),
                );
            }
        }
    }

    for (const s of [-1, 1]) {
        surface(
            body,
            paint,
            steps(10, t => steps(64, k => shoulder(s, k, t, next.side))),
        );
    }
};
