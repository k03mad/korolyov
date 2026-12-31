import {
    buildCondenser,
    addNotices,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

import {isaevaWindowLayouts, isaevaWestWalk, hasShortIsaevaPorch} from './houses-2-10-plan.js';

const {PI} = Math,
    h = 2.812;

const ceramic = 0xd4_e1_f1;
const blue = 0x8d_b5_cb;
const basalt = 0x51_56_63;
const dust = 0xb3_b4_b2;
const zinc = 0xb1_b2_ac;
const wall = {kind: wallStyle.ceramic, tile: wallFinish.squares, color: ceramic};
const two = [-1, 1];

// the projecting stairwell has a separate enclosed vestibule with a high transom
const lobby = (builder, x, y, z, index) => {
    const {pose, box, metal, matte, concrete, level, rod} = builder;

    pose(x, y, z, 0, () => {
        box(concrete, ceramic, 0, 1.127, 2.38, 4.872, 3.349, 3.811);
        box(concrete, 0xa0_a7_ad, 0, -0.619, 2.4, 4.922, 1.314, 3.914);
        box(metal, 0x63_72_79, 0, 3.142, 2.373, 5.08, 0.129, 4.371);
        box(metal, 0xa6_bd_d0, 0, 2.932, 4.476, 5.043, 0.386, 0.134);

        for (const s of two) {
            pose(s * 2.445, 0, 2.38, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    ...wall,
                    w: 3.794,
                    base: -0.8,
                    h: 3.922,
                    width: 0,
                    color: 0xbb_c5_c6,
                });
            });
        }

        box(metal, 0xc0_c7_ca, 0, 1.11, 4.31, 4.676, 3.077, 0.077);
        box(builder.glass, 0x4f_61_66, 0, 2.144, 4.372, 4.617, 0.965, 0.078);
        box(metal, 0x66_63_5f, -1.69, 1.011, 4.389, 1.031, 2.031, 0.137);
        const n = 6;
        const d = 0.311;
        const step = 0.167;
        box(concrete, 0x96_91_87, 0, -0.743, 4.945, 4.761, 1.497, 1.287);

        for (let i = 0; i < n; i++) {
            const v = 5.728 + i * d;
            box(concrete, dust, 0, -0.682 - i * step * 0.5, v, 4.645, 1.343 - i * step, d + 0.018);
        }

        level(172);

        for (let j = 0; j <= 6; j++) {
            box(metal, 0xee_ea_e0, 4.583 * (j / 6 - 0.5), 2.139, 4.438, 0.054, 0.973, 0.091);
        }

        for (let j = 0; j < 3; j++) {
            box(metal, 0xa1_aa_aa, -1.013 + j * 1.193, 0.804, 4.391, 0.051, 1.615, 0.035);
        }

        box(metal, 0xb6_b8_b6, 0, 1.628, 4.453, 4.682, 0.106, 0.133);

        for (const s of two) {
            box(metal, 0xb1_b5_b4, 0, 0.883 + s * 0.511, 4.412, 4.476, 0.043, 0.028);
        }

        box(builder.lamp, builder.light(0xff_eb_c3), -1.42, 2.662, 4.503, 0.849, 0.09, 0.069);
        box(metal, 0x34_3a_3b, -1.163, 1.247, 4.49, 0.142, 0.269, 0.081);
        box(metal, 0xb0_a5_80, -1.399, 1.172, 4.482, 0.042, 0.349, 0.067);
        builder.panel(addNotices(builder, index), 0xff_ff_ff, -0.531, 1.124, 4.465, 0.864, 0.794);

        for (let i = 0; i < n; i++) {
            const v = 5.728 + i * d;
            const innerY = -0.006 - i * step;

            box(metal, 0x62_61_5a, 0, innerY - 0.048, v + 0.161, 4.653, 0.093, 0.027);

            if (!i || i === n - 1) {
                box(matte, 0xe3_ad_3d, 0, innerY + 0.004, v + 0.051, 4.653, 0.021, 0.089);
            }
        }

        for (const u of [-2.239, 0.983, 2.239]) {
            for (const [a, b] of [
                [4.606, 0],
                [5.684, 0],
                [6.482, -0.411],
                [7.226, -0.794],
            ]) {
                rod(metal, zinc, [u, b - 0.094, a], [u, b + 0.916, a], 0.044);
            }

            for (const [a, b] of [
                [0.923, 0.047],
                [0.509, 0.031],
                [0.283, 0.022],
            ]) {
                rod(metal, zinc, [u, a, 4.426], [u, a, 5.684], b);
                rod(metal, zinc, [u, a, 5.684], [u, a - 0.841, 7.297], b);
            }
        }

        for (const u of [1.315, 1.923]) {
            rod(metal, zinc, [u, 0.019, 5.573], [u, -0.984, 7.524], 0.083);
        }

        level(0);
    });
};

const passage = (builder, d) => {
    const {level, box, metal, concrete} = builder;
    const {left, right, cap} = isaevaWestWalk;
    const x = (left + right) * 0.5;
    const w = right - left;
    box(concrete, 0x87_84_78, x, cap + 0.134, 0, w + 0.074, 0.271, d + 0.035);

    for (const s of two) {
        const u = s > 0 ? right : left;

        builder.pose(u - 0.032 * s, 0, 0, s * PI * 0.5, () => {
            buildElevation(builder, {
                ...wall,
                base: -0.605,
                h: cap + 0.605,
                w: d,
                width: 0,
                color: 0x77_7a_76,
                tile: wallFinish.squares,
            });
        });

        builder.pose(x, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            for (const k of two) {
                buildElevation(builder, {
                    ...wall,
                    x: k * (w * 0.5 + 0.322),
                    z: 0.055,
                    w: 0.644,
                    width: 0,
                    base: -0.276,
                    h: cap + 1.018,
                    color: basalt,
                    tile: wallFinish.tile,
                });
            }

            buildElevation(builder, {
                ...wall,
                z: 0.057,
                w,
                width: 0,
                base: cap,
                h: 0.739,
                color: basalt,
                tile: wallFinish.tile,
            });
        });
    }

    level(158);

    for (const z of [-3.775, 0.25, 3.775]) {
        box(metal, 0x60_68_6a, x, cap - 0.054, z, 1.21, 0.125, 0.32);
        box(builder.lamp, builder.light(0xf7_ee_d4), x, cap - 0.119, z, 1.113, 0.047, 0.246);
    }

    for (const s of two) {
        box(metal, 0x4c_49_41, x + s * (w * 0.5 - 0.059), cap - 0.074, 0, 0.087, 0.124, d);
    }

    for (const i of [-2, -1, 0, 1, 2]) {
        box(metal, 0x6a_72_6a, x, cap - 0.011, i * 2.069, w, 0.036, 0.056);
    }

    level(0);
};

// each bay sits on its own level plinth as the street falls to the west
export const buildIsaevaPanelHouses = (builder, building, wing = building) => {
    const {pose, metal, matte, box, concrete, level} = builder;
    const west = building.id === 115;
    const short = building.id === 116;
    const close = hasShortIsaevaPorch(building.id);
    const {w, l: d, first = 1, centers = isaevaWindowLayouts.get(building.id)} = wing;
    const v = d * 0.5;
    const edge = w * 0.5;
    const {left, right, cap} = isaevaWestWalk;
    const roof = 12 * h;

    for (const [k, x] of centers.entries()) {
        const a = k ? x - 13.177 : -edge,
            t = k === centers.length - 1 ? edge : x + 13.177;

        const base = 1.064 + builder.ground(x, v + 6);
        const top = base + roof;
        const seed = building.seed * 86 + k * 0.163;

        const part = (l, r, bottom = -1.52) => {
            const mid = (l + r) * 0.5;
            box(concrete, ceramic, mid, (bottom + top) * 0.5, 0, r - l, top - bottom, d - 0.167);

            if (bottom < 0) {
                box(
                    concrete,
                    basalt,
                    mid,
                    (bottom + base) * 0.5,
                    0,
                    r - l,
                    base - bottom,
                    d + 0.065,
                );
            }
        };

        const arch = west && a < left && t > left;

        if (arch) {
            part(a, left);
            part(right, t);
            part(left, right, cap + 0.067);
        } else {
            part(a, t);
        }

        const mid = (a + t) * 0.5;
        box(concrete, 0xcb_cc_c8, mid, top + 0.586, 0, t - a, 1.197, d + 0.201);
        box(metal, 0x6a_74_79, mid, top + 1.195, 0, t - a + 0.042, 0.123, d + 0.346);
        box(concrete, 0xa9_a7_a5, x, top + 2.031, 2.573, 6.027, 2.112, 6.195);
        box(metal, 0x53_5e_5f, x, top + 3.095, 2.589, 6.188, 0.141, 6.373);

        for (const s of two) {
            box(metal, 0x27_32_3a, x + s * 2.113, top + 2.429, 5.691, 0.642, 0.56, 0.05);
            box(concrete, 0xad_ad_a1, x + s * 8.367, top + 1.647, -2.61, 1.365, 1.016, 1.431);
            box(metal, 0x41_47_42, x + s * 8.367, top + 2.168, -2.61, 1.491, 0.111, 1.499);
        }

        const tile = (u, z, tileWidth, width = 0, height = 1.526, extra = {}) => {
            buildElevation(builder, {
                ...wall,
                x: u,
                z,
                w: tileWidth,
                base,
                rows: 12,
                h,
                width,
                height,
                seed: seed + u * 0.802,
                ...extra,
            });
        };

        // both elevations leave the same opening, including the sill above the vault
        for (const front of [true, false]) {
            const sign = front ? 1 : -1;

            pose(0, 0, v * sign, front ? 0 : PI, () => {
                const run = (l, r, n, wide = false) => {
                    const dx = (r - l) / n;

                    for (let j = 0; j < n; j++) {
                        const start = l + dx * j;
                        const end = start + dx;
                        const skip = arch && start < right && end > left;
                        const at = (start + end) * 0.5;
                        const units = wide || j % 2 ? 1.483 : 2.023;

                        tile(
                            at * sign,
                            0.005,
                            dx,
                            units,
                            1.526,
                            skip ? {rows: 11, base: base + h} : {},
                        );

                        if (skip) {
                            const gap = (u, q) => {
                                if (q - u > 0.001) {
                                    tile((q + u) * 0.5 * sign, 0.009, q - u, 0, 0, {rows: 1});
                                }
                            };

                            gap(start, left);
                            gap(right, end);
                        }

                        if ((j + 2 * k + (front ? 1 : 0)) % 4 === 0) {
                            level(199);

                            buildCondenser(
                                builder,
                                at * sign + 1.091,
                                base + h * (3 + ((k * 7 + j) % 8)) + 0.303,
                                0.094,
                            );

                            level(0);
                        }
                    }
                };

                run(a, x - 5.866, Math.max(1, Math.round((x - 5.866 - a) / 3.588)));
                run(x + 5.866, t, Math.max(1, Math.round((t - x - 5.866) / 3.588)));
                const u = x * sign;

                if (front) {
                    box(concrete, ceramic, u, top * 0.5, 0.436, 5.357, top, 0.894);
                    box(metal, 0x79_7d_79, u, top + 0.033, 0.489, 5.617, 0.078, 1.083);
                    tile(u, 0.898, 2.155);

                    for (const j of two) {
                        tile(u + j * 1.871, 0.9, 1.587, 0.772, 0.721);
                        tile(u + j * 2.852, 0.449, 0.385, 0, 0, {color: blue});
                    }
                } else {
                    run(x - 2.67, x + 2.67, 2, true);
                }

                for (const j of two) {
                    const c = u + 4.268 * j;
                    const bottom = base + h;
                    tile(c, 0.027, 3.193, 1.35, 1.469, {rows: 1, color: blue});

                    tile(c, 0.859, 2.65, 2.538, 1.709, {
                        kind: wallStyle.loggia,
                        tile: wallFinish.rib,
                        base: bottom,
                        rows: 11,
                        color: 0xdf_db_d9,
                    });

                    for (const side of two) {
                        box(
                            concrete,
                            blue,
                            c + side * 1.392,
                            (bottom + top) * 0.5,
                            0.447,
                            0.134,
                            top - bottom,
                            0.936,
                        );

                        tile(c + side * 1.447, 0.921, 0.229, 0, 0, {
                            color: blue,
                            base: bottom,
                            rows: 11,
                        });
                    }

                    box(concrete, dust, c, bottom, 0.451, 2.96, 0.144, 1.024);
                    box(metal, dust, c, top, 0.431, 2.934, 0.149, 1.157);
                    level(222);

                    for (let i = 2; i < 12; i++) {
                        const y = base + h * i;
                        box(concrete, 0xae_ae_b1, c, y, 0.889, 2.772, 0.107, 0.136);
                    }

                    level(0);
                }
            });
        }

        lobby(builder, x, base - 0.12, v - (close ? 1.44 : 0.389), k + first);

        if (!k && (first === 1 || first === 6)) {
            addAddressPlate(
                builder,
                building.street,
                building.number,
                a + 2.715,
                base + 2.216,
                v + 0.135,
            );
        }

        for (const s of two) {
            if (s < 0 ? k !== 0 : k !== centers.length - 1) {
                continue;
            }

            pose(edge * s, 0, 0, -s * PI * 0.5, () => {
                for (const j of two) {
                    tile(j * v * 0.5, 0, v, short || !west ? 0 : 1.381, 1.476, {n: 2});
                    box(matte, 0x84_87_86, j * v * 0.488, top + 0.384, 0.026, 1.326, 0.409, 0.06);
                }
            });
        }

        level(199);
        buildRainPipe(builder, t - 0.33, top, v + 0.172, base - 0.42);
        level(0);
    }

    if (west) {
        passage(builder, d);
    }
};
