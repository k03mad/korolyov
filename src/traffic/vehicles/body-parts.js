import * as T from 'three';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {fleetSpec, PEOPLE_CARRIER} from '../simulation/fleet.js';

export const coat = new T.Color(1, -1, 1);
export const RUBBER = 0x17_19_1b;
export const INK = 0x25_28_2b;
export const PLASTIC = 0x37_3a_3d;
export const STEEL = 0x73_78_7a;
export const ZINC = 0xb9_be_c1;
export const RED = 0x9b_13_13;
export const ORANGE = 0xe8_84_15;
export const GLASS = 0x17_27_38;
const {PI} = Math;

const rim = (y, a, u, v, lip = 0.137) => [
    [lip - a, y, u],
    [a - lip, y, u],
    [a, y, u + lip],
    [a, y, v - lip],
    [a - lip, y, v],
    [lip - a, y, v],
    [-a, y, v - lip],
    [-a, y, u + lip],
    [lip - a, y, u],
];

export const buildRollingBody = (kind, m, near, draw) => {
    const root = new T.Group();
    const builder = createGeometryBuilder(root);

    const spec = fleetSpec[kind],
        {l, w, tyre: r, track, front, rear, tandem} = spec;

    const heavy = Boolean(tandem),
        van = kind === PEOPLE_CARRIER;

    let width;

    if (heavy) {
        width = 0.307;
    } else {
        width = van ? 0.222 : 0.203;
    }

    const axles = tandem ? [-front, rear - tandem, rear + tandem] : [-front, rear];
    const box = (color, ...args) => builder.box(m.solid, color, ...args);

    const rod = (color, a, b, rodWidth, d = rodWidth) =>
        builder.rod(m.solid, color, a, b, rodWidth, d, near ? 6 : 0);

    const orb = (color, ...args) => builder.orb(m.solid, color, ...args);
    const skin = (color, rows, flip) => builder.skin(m.solid, color, rows, flip);

    const pane = (rows, tint = 0x8e_ab_c0) =>
        builder.skin(near ? m.window : m.solid, near ? tint : GLASS, rows);

    const stroke = (color, line, size) =>
        builder.line(m.solid, color, line, size, size, near ? 5 : 0);

    const curve = (color, x, z, inner, outer, depth) => {
        const row = (radius, rowX) =>
            Array.from({length: near ? 19 : 8}, (_, i) => {
                const a = (i * PI) / (near ? 18 : 7);
                return [rowX, r + radius * Math.sin(a), z - radius * Math.cos(a)];
            });

        skin(color, [row(inner, x), row(outer, x)]);
        skin(color, [row(outer, x), row(outer, x - depth * Math.sign(x))]);

        if (near) {
            skin(RUBBER, [row(inner, x), row(inner * 0.997, x - depth * Math.sign(x))]);
        }
    };

    const wheels = (x, z, second) => {
        const side = Math.sign(x);

        const hub = (col, rad, length, off = 0, n = near ? 20 : 9) => {
            builder.pose(
                x + off * side,
                r,
                z,
                0,
                () => {
                    builder.drum(m.solid, col, 0, 0, 0, rad, length, rad, n);
                },
                1,
                0,
                PI * 0.5,
            );
        };

        const origin = side * track;

        builder.part(m.solid, 'hub', [origin, r, z, z < 0 ? 1 : -1], () => {
            hub(RUBBER, r, width);

            if (second) {
                return;
            }

            hub(INK, r * 0.931, width + 0.019);
            let hubColor;

            if (heavy) {
                hubColor = STEEL;
            } else {
                hubColor = van ? ZINC : 0x9b_9d_9a;
            }

            hub(hubColor, r * 0.63, 0.034, width * 0.5);

            if (!near) {
                return;
            }

            const off = width * 0.5;
            const face = depth => x + side * (off + depth);
            hub(RUBBER, r * 0.816, 0.021, off + 0.007);
            hub(0x30_33_35, r * 0.708, 0.019, off + 0.013);
            hub(heavy ? STEEL : ZINC, r * 0.625, 0.018, off + 0.023);
            hub(heavy ? PLASTIC : 0x55_59_5e, r * 0.488, 0.021, off + 0.027);
            hub(van ? ZINC : STEEL, r * 0.257, 0.054, off + 0.038);
            let n;

            if (van) {
                n = 5;
            } else {
                n = heavy ? 10 : 6;
            }

            for (let i = 0; i < n; i++) {
                const a = (i * PI * 2) / n,
                    c = Math.cos(a),
                    s = Math.sin(a);

                if (van) {
                    for (const d of [-1, 1]) {
                        rod(
                            ZINC,
                            [face(0.045), r + c * r * 0.19, z + s * r * 0.19],
                            [
                                face(0.043),
                                r + Math.cos(a + 0.187 * d) * r * 0.537,
                                z + Math.sin(a + 0.187 * d) * r * 0.537,
                            ],
                            0.033,
                            0.036,
                        );
                    }
                } else {
                    orb(
                        INK,
                        face(0.039),
                        r + c * r * 0.434,
                        z + s * r * 0.434,
                        0.012,
                        r * 0.079,
                        r * 0.081,
                        6,
                    );
                }

                orb(
                    van ? INK : ZINC,
                    face(0.067),
                    r + c * r * 0.196,
                    z + s * r * 0.196,
                    0.009,
                    0.012,
                    0.013,
                    5,
                );
            }

            hub(van ? INK : PLASTIC, r * 0.126, 0.025, off + 0.065, 12);

            for (const size of [0.714, 0.884]) {
                const edge = [];

                for (let i = 0; i <= 22; i++) {
                    const a = (i * PI) / 11;

                    edge.push([
                        face(0.018),
                        r + Math.cos(a) * r * size,
                        z + Math.sin(a) * r * size,
                    ]);
                }

                builder.line(m.solid, 0x35_36_39, edge, 0.007);
            }
        });
    };

    for (const z of axles) {
        if (near) {
            box(RUBBER, 0, r, z, track * 1.912, r * 0.332, r * 0.283);
        }

        for (const s of [-1, 1]) {
            wheels(s * track, z, false);

            if (z > 0 && !van && near) {
                wheels(s * (track - width - 0.037), z, true);
            }
        }
    }

    box(RUBBER, 0, r + 0.073, 0, heavy ? 1.163 : 1.381, heavy ? 0.312 : 0.261, l - 0.246);

    draw({
        p: builder,
        kind,
        near,
        van,
        spec,
        box,
        rod,
        orb,
        skin,
        pane,
        stroke,
        rim,
        curve,
        axles,
        m,
        end: l * 0.5,
        half: w * 0.5,
    });

    builder.finish();
    const pieces = root.children[0].children;

    for (const {geometry} of pieces) {
        if (!geometry.hasAttribute('hub')) {
            const n = geometry.getAttribute('position').count;
            geometry.setAttribute('hub', new T.BufferAttribute(new Float32Array(n * 4), 4));
        }

        geometry.computeBoundingSphere();
        geometry.boundingSphere.radius += 0.21;
    }

    return pieces;
};

// shoulders and hands behind the windscreen, with a clear view over the dash
export const interior = (g, seats, eye, base, dash, wide) => {
    if (!g.near) {
        return;
    }

    const {p, box, orb, rod, m} = g;
    box(PLASTIC, 0, eye - 0.449, dash + 0.016, wide, 0.219, 0.306, 0, 0.07);
    box(RUBBER, 0, eye - 0.333, dash + 0.014, wide + 0.012, 0.031, 0.326);
    box(INK, 0, eye - 0.404, seats + 0.28, wide, 0.963, 0.037);

    for (const s of [-1, 1]) {
        const x = s * wide * 0.259;
        box(0x36_39_38, x, eye - 0.507, seats + 0.089, 0.462, 0.719, 0.177, 0, -0.106);
        box(0x34_36_38, x, eye - 0.031, seats + 0.116, 0.246, 0.191, 0.107);

        if (s > 0) {
            continue;
        }

        const skin = 0xad_7b_59,
            sweater = 0x38_46_53;

        orb(sweater, x, eye - 0.341, seats, 0.218, 0.283, 0.133, 9);
        orb(skin, x, eye - 0.009, seats - 0.053, 0.104, 0.136, 0.111, 10);
        orb(0x2d_27_23, x, eye + 0.051, seats - 0.032, 0.109, 0.089, 0.111, 10);
        box(skin, x, eye - 0.019, seats - 0.155, 0.038, 0.047, 0.048);

        p.geometry(
            m.solid,
            RUBBER,
            new T.TorusGeometry(0.181, 0.019, 5, 21),
            x,
            eye - 0.244,
            seats - 0.4,
            1,
            1,
            1,
            0,
            -0.55,
        );

        for (const k of [-1, 1]) {
            rod(
                sweater,
                [x + k * 0.184, eye - 0.232, seats],
                [x + k * 0.237, eye - 0.414, seats - 0.176],
                0.106,
            );

            rod(
                sweater,
                [x + k * 0.237, eye - 0.414, seats - 0.176],
                [x + k * 0.172, eye - 0.249, seats - 0.387],
                0.091,
            );

            orb(skin, x + k * 0.166, eye - 0.226, seats - 0.413, 0.044, 0.061, 0.044, 6);
        }
    }

    box(INK, 0, base, (dash + seats) * 0.5, wide, 0.114, Math.abs(seats - dash) + 0.346);
};

export const buildRunningBoard = (g, x, y, paint, color = PLASTIC) => {
    const {box, near, spec, axles, curve, end} = g;
    const {tyre: r} = spec;
    const bound = r + 0.058;

    for (const s of [-1, 1]) {
        let start = -end + 0.082;

        for (const z of [...axles, end + bound - 0.061]) {
            const len = z - bound - start;

            if (len > 0.035) {
                box(
                    paint,
                    s * (x - 0.066),
                    0.232 + (y - 0.232) * 0.5,
                    start + len * 0.5,
                    0.146,
                    y - 0.232,
                    len + 0.001,
                );

                box(color, s * (x - 0.074), 0.216, start + len * 0.5, 0.144, 0.082, len);
            }

            if (z < end) {
                curve(paint, s * (x + 0.009), z, bound - 0.007, bound + 0.039, 0.171);

                const row = Array.from({length: near ? 19 : 8}, (_, i) => {
                    const a = (i * Math.PI) / (near ? 18 : 7);
                    return [s * x, r + bound * Math.sin(a), z - bound * Math.cos(a)];
                });

                g.skin(paint, [row, row.map(([u, , v]) => [u, y, v])]);

                if (near) {
                    curve(color, s * (x + 0.015), z, bound - 0.012, bound, 0.031);
                }
            }

            start = z + bound;
        }
    }
};

export const mirrors = (g, index, height, at, x) => {
    const {box, rod, orb, near} = g;
    const body = index === 0 ? coat : INK;
    const tall = index === 2;

    for (const s of [-1, 1]) {
        const u = s * x,
            z = at;

        const w = tall ? 0.22 : 0.194;
        let h;

        if (tall) {
            h = 0.481;
        } else {
            h = index === 1 ? 0.311 : 0.154;
        }

        const d = tall ? 0.145 : 0.139;
        const neck = u - s * (tall ? 0.327 : 0.219);

        if (tall) {
            rod(INK, [neck, height + 0.641, z + 0.141], [u, height + 0.642, z - 0.029], 0.032);
            rod(INK, [u, height + 0.642, z - 0.029], [u, height - 0.451, z - 0.047], 0.031);
            rod(INK, [u, height - 0.451, z - 0.047], [neck, height - 0.452, z + 0.269], 0.034);
            box(INK, u, height - 0.361, z, w, 0.158, d);
        } else {
            rod(INK, [neck, height - 0.077, z + 0.041], [u, height - 0.026, z], 0.063);
        }

        box(body, u, height, z, w, h, d, -s * 0.162);

        if (!near) {
            continue;
        }

        box(RUBBER, u, height, z + 0.066, w - 0.011, h - 0.017, 0.03, -s * 0.162);
        box(0x88_92_96, u, height + 0.003, z + 0.082, w - 0.038, h - 0.044, 0.014, -s * 0.162);

        if (!index) {
            orb(coat, u, height + 0.026, z - 0.046, w * 0.513, h * 0.385, 0.063, 8);
            box(0xe4_dd_ca, u, height - 0.026, z - 0.072, w * 0.919, 0.019, 0.016, -s * 0.162);
        }

        if (tall) {
            box(0xa6_a7_a5, u, height - 0.35, z + 0.076, w - 0.033, 0.123, 0.014, -s * 0.162);
        }
    }
};
