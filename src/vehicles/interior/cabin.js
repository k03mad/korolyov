import * as T from 'three';

import {mix, TAU} from '../../core/planar.js';
import {box, surface, standard, tube, mesh} from '../../engine/geometry/primitives.js';

import {stitched, textile} from './fabrics.js';

const sample = (n, fn) => Array.from({length: n + 1}, (_, i) => fn(i / n, i));
const round = (v, e = 0.577) => Math.sign(v) * Math.abs(v) ** e;

export const trimPalette = h => {
    const fabric = textile('perforated', 1.64, 1.76);
    const brushed = textile('alloy', 2, 1);

    return {
        pad: stitched(0x28_27_2a, 'grain', 2.4, 1.7, 0.532),
        punch: standard(0x4d_4d_50, 0.06, 0.65, {map: fabric, bumpMap: fabric, bumpScale: 0.00043}),
        stripe: stitched(h ? 0x9e_35_29 : 0xba_23_1e, 'grain', 3.3, 4.2, 0.565),
        piping: standard(h ? 0xbe_3e_24 : 0x87_1c_1c, 0.02, 0.57),
        cloth: standard(0x15_18_1c, 0.01, 0.891),
        plastic: standard(0x1b_1d_20, 0.212, 0.412),
        tin: standard(0xfa_fc_fe, 0.71, 0.286, {
            map: brushed,
            bumpMap: brushed,
            bumpScale: 0.000265,
        }),
        buckle: standard(0xbf_10_15, 0.03, 0.45),
    };
};

export const buildPassengerSeat = (group, kit, h, s, rear = false) => {
    const {pad, punch, stripe, piping, cloth, plastic, tin, buckle} = kit;
    const x = s * (rear ? 0.391 : 0.369);
    const z = rear ? 0.976 : 0.176;
    const base = h ? 0.653 : 0.627;
    const addBox = (m, dx, y, d, w, a, b, r) => box(group, m, x + dx, base + y, z + d, w, a, b, r);
    const seam = (m, path, r = 0.0026) => tube(group, m, path, r, 5);
    const shape = rear ? 0.94 : 1;
    addBox(plastic, 0, -0.039, -0.111, 0.441, 0.122, 0.496, 0.022);
    addBox(pad, 0, 0.022, -0.122, 0.473, 0.146, 0.489, 0.059);
    addBox(punch, 0, 0.089, -0.127, 0.254, 0.042, 0.426, 0.017);

    const side = (u, k) => {
        const y = 0.035 + 0.603 * u * shape;
        const a = rear ? 0.1 : 0.143;

        const w = rear
            ? 0.236
            : 0.227 + 0.022 * Math.sin(u * Math.PI) - (h ? 0.082 : 0.112) * u ** 4;

        const deep = 0.073 - 0.019 * u;
        const nx = Math.abs(k);
        let wingOffset;

        if (rear) {
            wingOffset = 0.027;
        } else {
            wingOffset = h ? 0.078 : 0.071;
        }

        const wing = wingOffset * Math.exp(-((nx - 0.772) ** 2) / 0.021);
        const curve = (wing + 0.012 * Math.cos(u * 6)) * (0.407 + 0.692 * Math.sin(Math.PI * u));
        return [x + k * w, base + y, z - 0.082 + u * a - deep - curve];
    };

    const front = (m, a, b, u0 = 0, u1 = 1, n = 10) =>
        surface(
            group,
            m,
            sample(10, t => sample(n, k => side(mix(u0, u1, t), mix(a, b, k)))),
        );

    front(punch, -0.561, 0.561, 0, h || rear ? 1 : 0.69);

    if (!h && !rear) {
        front(stripe, -0.561, 0.561, 0.69, 1);
    }

    const panelZ = u => z + 0.006 + (rear ? 0.119 : 0.164) * u - 0.019 * u ** 6;

    for (const d of [-1, 1]) {
        front(pad, d * 0.557, d * 0.681, 0, h || rear ? 1 : 0.682, 3);

        if (!h && !rear) {
            front(stripe, d * 0.557, d * 0.681, 0.682, 1, 3);
        }

        front(!rear && h ? stripe : pad, d * 0.681, d * 0.767, 0, 1, 3);
        front(pad, d * 0.767, d, 0, 1, 5);
        const path = sample(12, u => side(u, d));

        const ribs = path.map(([px, y, pz], i) => {
            const u = i / 12;
            const bk = panelZ(u);

            return [
                [px, y, pz],
                [px + 0.009 * d, y, pz + 0.016],
                [px + 0.013 * d, y, (pz + bk) * 0.5],
                [px, y, bk - 0.034],
                [px - 0.018 * d, y, bk - 0.011],
                [px - 0.051 * d, y, bk],
                [x, y, bk + 0.008],
            ];
        });

        surface(group, cloth, ribs);
        const scuff = sample(16, k => side(1, k * d));

        const neck = (dy, k, t, raise) =>
            scuff.map(([u, y, pz], i) => {
                const innerSide = i / (scuff.length - 1);

                return [
                    mix(x, u, k),
                    y + dy - raise * innerSide * innerSide,
                    mix(pz, panelZ(1) + 0.008, t) - 0.008 * t * innerSide * innerSide,
                ];
            });

        surface(group, !rear && !h ? stripe : pad, [
            scuff,
            neck(0.012, 0.978, 0.07, 0.011),
            neck(0.021, 0.855, 0.297, 0.018),
            neck(0.021, 0.815, 0.766, 0.018),
            neck(0.012, 0.98, 0.963, 0.012),
            neck(0, 1, 1, 0),
        ]);

        if (!rear) {
            const welt = sample(24, t => side(t, 0.998 * d));
            seam(pad, welt, 0.0034);
            seam(piping, welt, 0.00127);

            seam(
                pad,
                sample(24, t => side(t, 0.66 * d)),
                0.00143,
            );

            for (const u of [0.31, 0.344, 0.378]) {
                seam(
                    pad,
                    sample(12, t => side(u + 0.032 * t * t, 0.54 * d * t)),
                    0.00093,
                );
            }
        }

        seam(
            piping,
            sample(12, u => side(u, d * 0.572)),
            0.0018,
        );

        seam(
            h ? cloth : piping,
            sample(12, u => side(u, d * 0.81)),
            0.0023,
        );

        addBox(pad, 0.191 * d, 0.061, -0.121, 0.099, 0.111, 0.466, 0.044).rotation.x = 0.091;

        if (h && !rear) {
            addBox(stripe, 0.158 * d, 0.11, -0.112, 0.021, 0.022, 0.415, 0.009).rotation.x = 0.085;
        } else {
            seam(
                piping,
                [
                    [x + d * 0.147, base + 0.073, z - 0.34],
                    [x + d * 0.147, base + 0.115, z - 0.281],
                    [x + d * 0.147, base + 0.12, z + 0.062],
                ],
                0.0018,
            );
        }

        addBox(tin, 0.069 * d, 0.63 * shape, 0.068, 0.011, 0.136, 0.011, 0.004);
    }

    if (!h && !rear) {
        seam(
            pad,
            sample(16, q => side(0.693, q * 1.14 - 0.57)),
            0.0026,
        );
    }

    let trimLevel;

    if (rear) {
        trimLevel = 0.65;
    } else {
        trimLevel = h ? 0.741 : 0.716;
    }

    const level = base + trimLevel;

    const head = (t, a) => {
        const v = Math.cos(a);
        const q = Math.sin(a);
        const scale = (rear ? 0.702 : 0.756) + 0.236 * Math.sin(Math.PI * Math.min(1, t));

        let factor;

        if (rear) {
            factor = 0.142;
        } else {
            factor = h ? 0.181 : 0.212;
        }

        let selectedFactor;

        if (rear) {
            selectedFactor = 0.115;
        } else {
            selectedFactor = h ? 0.126 : 0.134;
        }

        return [
            x + round(v) * selectedFactor * scale,
            level + (t - 0.5) * factor,
            z +
                (h ? 0.064 : 0.055) +
                t * 0.017 +
                round(q) * 0.088 * scale -
                0.015 * Math.sin(t * 5),
        ];
    };

    const crown = [-0.015, 0, 0.053, 0.138, 0.723, 0.899, 0.947, 0.995, 1.014].map(t =>
        sample(20, q => {
            const p = head(t, TAU * q);

            if (t < 0 || t > 1) {
                p[0] = x;
                p[2] = z + 0.07;
            }

            return p;
        }),
    );

    surface(group, h || rear ? pad : stripe, crown);

    if (!h && !rear) {
        surface(
            group,
            cloth,
            crown.map(row =>
                row.slice(0, 11).map(([pointX, y, pointZ]) => [pointX, y, pointZ + 0.004]),
            ),
        );
    }

    for (const a of [0, Math.PI]) {
        seam(
            h ? cloth : piping,
            sample(10, t => head(t, a)),
            0.0017,
        );
    }

    if (!rear) {
        const rail = (t, q) => head(t, TAU * q);

        for (const a of [-0.093, -0.408]) {
            seam(
                h ? cloth : piping,
                sample(14, t => rail(t, a)),
                0.0014,
            );
        }

        const cuff = sample(24, q => rail(0.066, q));
        seam(h ? pad : cloth, cuff, 0.002);

        if (!h) {
            const support = sample(24, q => rail(0.136, q));

            surface(group, stripe, [
                support.map(([u, , v]) => [x + (u - x) * 1.24, level - 0.143, v - 0.012]),
                cuff,
                support,
            ]);
        }
    }

    const lock = addBox(plastic, -s * 0.237, 0.153, 0.022, 0.035, 0.086, 0.061, 0.009);
    lock.rotation.x = -0.174;
    addBox(buckle, -s * 0.237, 0.197, 0.018, 0.028, 0.007, 0.043, 0.003).rotation.x = -0.174;

    if (!rear) {
        const mount = x + s * 0.328;

        const a = [mount - 0.012 * s, 1.432, 0.263],
            b = [mount - 0.03 * s, 0.772, 0.129];

        surface(group, cloth, [
            [a, [a[0], a[1], a[2] + 0.042]],
            [b, [b[0], b[1], b[2] + 0.052]],
        ]);

        addBox(plastic, 0.321 * s, 0.788, 0.125, 0.043, 0.103, 0.119, 0.02);
        addBox(tin, 0.313 * s, 0.782, 0.105, 0.017, 0.024, 0.059, 0.009);
        addBox(tin, 0.298 * s, 0.403, 0.012, 0.018, 0.048, 0.028, 0.004);
    }
};

export const buildCabin = (c, max) => {
    const {body, h, black, rubber, trim, metal} = c;
    const kit = trimPalette(h);
    const {pad, cloth, plastic, stripe, tin} = kit;
    const addBox = (...v) => box(body, ...v);
    addBox(rubber, 0, 0.503, 0.392, 1.545, 0.146, 2.638, 0.036);
    addBox(rubber, 0, 1.109, 1.39, 1.482, 0.069, 0.609, 0.026);
    addBox(pad, 0, 0.87, 1.008, 1.36, 0.448, 0.158, 0.061).rotation.x = 0.161;
    addBox(pad, 0, 1.27, 1.086, 0.199, 0.122, 0.126, 0.041);

    for (const s of [-1, 1]) {
        for (const rear of [false, true]) {
            buildPassengerSeat(body, kit, h, s, rear);
        }

        addBox(cloth, s * 0.751, 0.873, 0.243, 0.107, 0.528, 1.777, 0.037);
        addBox(black, s * 0.755, 1.124, 0.188, 0.104, 0.082, 1.955, 0.033);

        for (const z of [-0.238, 0.647]) {
            addBox(h ? pad : stripe, s * 0.697, 0.939, z, 0.041, 0.14, 0.712, 0.02);
            addBox(pad, s * 0.657, 0.885, z, 0.126, 0.073, 0.682, 0.026);
            addBox(tin, s * 0.681, 1.046, z - 0.177, 0.034, 0.054, 0.157, 0.014);
            addBox(black, s * 0.665, 1.046, z - 0.177, 0.012, 0.034, 0.129, 0.004);
        }

        addBox(black, s * 0.628, 0.936, -0.547, 0.014, 0.174, 0.198, 0.006);
        addBox(trim, s * 0.593, 0.958, -0.556, 0.029, 0.009, 0.12, 0.004);
        addBox(cloth, s * 0.706, 1.304, 0.238, 0.036, 0.366, 0.111, 0.017).rotation.z = s * 0.169;
        addBox(cloth, s * 0.631, max - 0.05, 0.704, 0.052, 0.044, 1.292, 0.017);

        tube(
            body,
            trim,
            [
                [s * 0.589, max - 0.025, 0.083],
                [s * 0.574, max - 0.068, 0.094],
                [s * 0.574, max - 0.072, 0.216],
                [s * 0.589, max - 0.025, 0.227],
            ],
            0.012,
            7,
        );
    }

    const edge = h ? 1.132 : 1.101;
    addBox(black, 0, 0.922, -0.822, 1.481, 0.397, 0.454, 0.051);
    addBox(pad, 0, edge, -0.812, 1.476, 0.063, 0.436, 0.027);
    addBox(plastic, -0.366, h ? 1.21 : 1.215, h ? -0.74 : -0.793, 0.389, 0.166, 0.223, 0.045);

    addBox(
        black,
        -0.366,
        h ? 1.237 : 1.251,
        h ? -0.683 : -0.723,
        0.38,
        0.103,
        0.206,
        0.041,
    ).rotation.x = -0.039;

    addBox(cloth, 0, 0.94, -0.631, 1.434, 0.111, 0.101, 0.046);
    addBox(h ? plastic : metal, 0.006, 0.996, -0.591, 1.38, 0.022, 0.009, 0.003);

    addBox(
        black,
        0.003,
        1.211,
        h ? -0.674 : -0.632,
        h ? 0.402 : 0.317,
        h ? 0.184 : 0.156,
        0.048,
        0.019,
    ).rotation.y = -0.119;

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            addBox(black, 0.677 * s + 0.011 * i, edge + 0.038, -0.843, 0.005, 0.009, 0.099, 0.002);
        }

        addBox(black, 0.396 * s, edge + 0.036, -0.966, 0.439, 0.009, 0.032, 0.004);

        tube(
            body,
            plastic,
            [
                [s * 0.728, edge - 0.005, -0.735],
                [s * 0.641, max - 0.125, -0.297],
                [s * 0.598, max - 0.061, 0.036],
            ],
            0.026,
            8,
        );

        addBox(cloth, 0.326 * s, max - 0.053, h ? -0.257 : -0.165, 0.423, 0.024, 0.151, 0.009);
        addBox(black, 0.326 * s, max - 0.054, h ? -0.257 : -0.165, 0.267, 0.026, 0.097, 0.009);
    }

    tube(
        body,
        black,
        [
            [-0.367, 1.057, -0.713],
            [-0.367, h ? 1.178 : 1.132, -0.445],
        ],
        0.048,
        12,
    );

    addBox(plastic, 0.007, 0.733, -0.119, 0.292, 0.317, 0.874, 0.039);
    addBox(h ? black : tin, 0.007, 0.891, -0.186, 0.274, 0.028, 0.604, 0.013);
    addBox(black, -0.059, 0.909, -0.344, 0.116, 0.016, 0.149, 0.007);

    addBox(
        pad,
        -0.059,
        0.958,
        -0.341,
        0.081,
        h ? 0.118 : 0.071,
        h ? 0.087 : 0.133,
        0.029,
    ).rotation.x = h ? -0.399 : -0.122;

    for (const z of [-0.273, -0.119]) {
        mesh(body, new T.CylinderGeometry(0.062, 0.062, 0.007, 18), metal, 0.067, 0.909, z);
        mesh(body, new T.CylinderGeometry(0.057, 0.057, 0.008, 18), rubber, 0.067, 0.913, z);
    }

    addBox(pad, 0, 0.916, 0.073, 0.261, 0.079, 0.297, 0.03);
    addBox(black, 0, max - 0.123, -0.343, 0.234, 0.073, 0.047, 0.021);

    tube(
        body,
        trim,
        [
            [0, max - 0.132, -0.357],
            [0, max - 0.119, -0.294],
            [0, max - 0.081, -0.196],
            [0, max - 0.07, -0.091],
        ],
        0.012,
        8,
    );

    addBox(cloth, 0, max - 0.068, h ? -0.067 : 0.031, 0.249, 0.036, 0.093, 0.017);
};
