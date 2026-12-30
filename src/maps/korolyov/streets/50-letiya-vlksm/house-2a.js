import {
    buildPlinth,
    buildTowerRoof,
    buildCondenser,
    buildBalconies,
    addAddressPlate,
    buildRainPipe,
    buildYardSeat,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';

import {vlksmEntrancePairs} from './clinic-plan.js';
import {buildMedikaMenteClinic} from './medika-mente.js';

const {PI} = Math;
const h = 2.814;
const base = 0.724;
const cap = base + 9 * h;
const roof = cap + 1.261;
const street = 'улица 50-летия ВЛКСМ';

const dark = 0x34_36_32,
    frame = 0xdd_d8_c9,
    plaster = 0xc8_c0_b4;

const buff = {h, base, rows: 9, height: 1.482, tile: wallFinish.stack, color: 0xff_f9_f4};
const grey = {h, base, rows: 9, height: 1.497, tile: wallFinish.squares, color: 0xed_eb_df};

// the lower rails are original. Each tenant has a different combination of infill and projecting frames
const sunrooms = (builder, x, seed, b) => {
    const {matte, metal, box, level} = builder;
    const lip = base + h;
    const span = 5.148;
    const pier = 0.453;
    const depth = 0.962;

    const side = (u, right) => {
        builder.pose(u, 0, -depth * 0.5, right ? PI * 0.5 : -PI * 0.5, () => {
            buildElevation(builder, {...buff, w: depth, base: lip, rows: 8, width: 0});
        });
    };

    buildElevation(builder, {...buff, x, w: pier, width: 0, seed});

    for (const s of [-1, 1]) {
        const center = x + s * (span + pier) * 0.5;
        side(x + s * pier * 0.5, s < 0);
        side(x + (span + pier * 0.5) * s, s > 0);

        buildElevation(builder, {
            ...buff,
            x: center,
            w: span,
            width: 3.595,
            rows: 1,
            seed: seed + s * 0.162,
        });

        box(matte, 0x94_89_79, center, (lip + cap) * 0.5, -depth * 0.5, 0.11, cap - lip, depth);

        for (const y of [lip, cap]) {
            box(matte, plaster, center, y, -depth * 0.452, span + 0.066, 0.208, depth + 0.172);
        }

        for (let i = 0; i < 8; i++) {
            const y = lip + h * i;
            const slab = seed + 0.36677 * i + s * 0.21239;

            for (const j of [-1, 1]) {
                const v = slab + 0.0291 * j;
                const u = center + j * span * 0.25;
                const id = (i * 67 + 11 * b + 19 * s + 37 * j + 79) % 13;
                const modern = id === 0 || id === 4 || id === 5 || id === 9;

                let profile;

                if (modern) {
                    profile = -0.008;
                } else if (id === 2) {
                    profile = -0.712;
                } else {
                    profile = id === 1 || id === 7 ? -0.419 : -0.251;
                }

                let paint;

                if (modern) {
                    paint = 0xf9_f8_ed;
                } else if (id === 2) {
                    paint = 0xa7_8a_78;
                } else {
                    paint = id === 6 ? 0xb7_af_a2 : 0xb8_b9_b5;
                }

                buildElevation(builder, {
                    x: u,
                    w: span * 0.5,
                    z: profile,
                    base: y,
                    h,
                    seed: v,
                    kind: wallStyle.retrofit,
                    tile: modern ? wallFinish.siding : wallFinish.painted,
                    color: paint,
                    height: modern ? 1.812 : 1.689,
                    width: span * 0.5 - 0.084,
                });

                level(292);

                if (!modern) {
                    const z = -0.048;
                    const sunroomsFrame = id === 8 || id === 12 ? 0x4e_3a_32 : 0x45_41_3c;
                    box(metal, sunroomsFrame, u, y + 0.924, z, span * 0.5, 0.053, 0.054);

                    for (const d of [-1, 0, 1]) {
                        box(metal, dark, u + d * span * 0.239, y + 0.513, z, 0.027, 0.875, 0.033);
                    }

                    const guard = id % 4 !== 1;
                    box(metal, sunroomsFrame, u, y + 0.673, z, span * 0.492, 0.036, 0.047);

                    if (guard) {
                        const colour = [0xc9_c9_b9, 0x99_8e_7c, 0xa0_a5_a4, 0xab_9d_90][id % 4];

                        box(
                            builder.plaster,
                            colour,
                            u,
                            y + 0.387,
                            z - 0.022,
                            span * 0.48,
                            0.586,
                            0.037,
                        );
                    }

                    if (id % 3 === 0) {
                        box(
                            metal,
                            0x74_6e_6a,
                            u,
                            y + h - 0.149,
                            -0.123,
                            span * 0.5,
                            0.05,
                            0.79,
                            0,
                            0.137,
                        );
                    }

                    if (id % 3 === 2) {
                        box(
                            metal,
                            sunroomsFrame,
                            u,
                            y + h - 0.298,
                            -0.091,
                            span * 0.499,
                            0.042,
                            0.053,
                        );

                        for (const d of [-1, 1]) {
                            box(
                                metal,
                                sunroomsFrame,
                                u + d * span * 0.239,
                                y + h - 0.222,
                                -0.086,
                                0.034,
                                0.311,
                                0.049,
                            );
                        }
                    }
                }

                level();
            }

            box(matte, 0xb7_ad_a2, center, y - 0.023, -depth * 0.451, span, 0.129, depth + 0.107);
            level(295);
            box(metal, 0x9e_9c_90, center, y - 0.095, 0.029, span, 0.048, 0.095);
            level();
        }
    }
};

const boulevard = (builder, w) => {
    const small = base + h;
    buildPlinth(builder, w, 0, base, -0.942, 0x66_5c_56);
    buildElevation(builder, {...buff, w, width: 0, base: cap, h: roof - cap, rows: 1});
    let left = -w * 0.5;

    const part = (right, n, width, seed, side = false) => {
        const x = (left + right) * 0.5;
        const d = right - left;
        buildElevation(builder, {...buff, w: d, x, n, width, seed});

        if (side) {
            buildBalconies(builder, {
                x,
                z: 0.1,
                w: 3.726,
                n: 1,
                base: small,
                h,
                rows: 8,
                depth: 0.961,
                seed: seed + 0.171,
            });
        }

        left = right;
    };

    part(-64.687, 1, 1.756, 0.784, true);
    part(-60.95, 1, 1.374, 0.438);

    const center = -50.736,
        period = 24.257;

    for (let i = 0; i < 5; i++) {
        const x = center + period * i;
        const id = 0.137 + 0.1744 * i;
        part(x - 5.3745, i && i !== 3 ? 2 : 1, 3.719, id);
        sunrooms(builder, x, id, i);
        left = x + 5.3745;

        if (i === 2) {
            part(left + 5.012, 1, 3.484, 0.181);
            part(left + 4.066, 1, 1.572, 0.876);
        }

        buildCondenser(builder, x - 9.136, base + h * (3.148 + (i % 4)), 0.017, i % 2 ? 1 : -1);

        if (i % 2 === 0) {
            buildCondenser(builder, x - 8.239, base + h * (3.164 + (i % 4)), 0.02, -1, 0.769);
        }

        if (i !== 3) {
            buildCondenser(builder, x + 7.962, base + 6.119 * h, 0.032, -1);
        }

        if (i > 2) {
            buildCondenser(builder, x + 10.946, base + 2.169 * h);
        }
    }

    part(62.636, 2, 3.579, 0.611);
    part(66.678, 1, 1.412, 0.324);
    part(w * 0.5, 1, 1.726, 0.169, true);
    addAddressPlate(builder, street, '2А', 64.598, 3.915);
    builder.level(282);
    builder.box(builder.metal, 0x62_5e_54, 0, base + h - 0.042, 0.122, w, 0.063, 0.071);

    for (const x of [-61.74, -32.62, -10.53, 7.439, 27.94, 58.714]) {
        builder.box(builder.metal, 0x62_5e_54, x, 2.088, 0.118, 0.074, 2.947, 0.073);
        builder.box(builder.metal, 0xd9_97_26, x, 1.691, 0.153, 0.143, 0.169, 0.126);
    }

    builder.level();
};

// each pair faces its own short path, with an enclosed yellow-tiled lobby and long side window
const lobby = (builder, x, y, s, index) => {
    const {box, metal, matte, concrete, level, lamp, light} = builder;
    const ox = x + 1.958 * s;
    const height = 3.102;
    const lip = 2.266;
    const sep = 0xbb_6d_32;
    const metallic = 0x6a_4e_40;
    const door = 0x83_3a_30;

    builder.pose(ox, y, 0, 0, () => {
        box(matte, sep, 0, 3.433, 1.137, 5.755, 0.592, 2.492);
        box(metal, 0x5e_57_4c, 0, 3.741, 1.157, 5.872, 0.068, 2.572);
        box(concrete, 0x7d_68_5e, 0, 0.011, 1.266, 5.462, 0.459, 2.731);
        box(matte, door, -s * 1.973, 1.478, lip - 0.652, 1.581, 2.806, 0.048);
        box(metal, 0x52_26_20, -s * 1.988, 1.41, lip - 0.587, 1.167, 2.498, 0.061);
        box(metal, door, -s * 2.013, 1.374, lip - 0.547, 1.067, 2.451, 0.037);
        box(lamp, light(0xff_df_96), -s * 1.998, 2.761, lip - 0.549, 0.368, 0.166, 0.144);
        box(matte, sep, s * 0.791, 0.991, lip - 0.04, 3.964, 1.989, 0.157);
        box(matte, metallic, s * 0.78, 2.524, lip - 0.04, 3.966, 1.19, 0.166);
        box(builder.glass, 0x6f_7a_7c, s * 0.79, 2.539, lip + 0.053, 3.83, 1.026, 0.041);

        for (const a of [-1, 1]) {
            const outside = s === a;

            builder.pose(a * 2.754, 0, lip * 0.5, -PI * 0.5 * a, () => {
                buildElevation(builder, {
                    w: lip,
                    base: 0.116,
                    h: height - 0.03,
                    width: 0,
                    tile: wallFinish.squares,
                    color: outside ? 0xf8_a5_49 : 0xa3_4b_38,
                });

                if (!outside) {
                    box(metal, metallic, 0.034, 1.66, 0.018, lip, 3.064, 0.047);
                }
            });
        }

        buildElevation(builder, {
            x: 0.795 * s,
            z: lip + 0.054,
            w: 3.965,
            base: 0.21,
            h: 1.755,
            width: 0,
            tile: wallFinish.squares,
            color: 0xff_d6_62,
        });

        buildElevation(builder, {
            x: 0.749 * s,
            z: lip + 0.061,
            w: 3.976,
            base: 0.224,
            h: 0.76,
            width: 0,
            tile: wallFinish.squares,
            color: 0xe7_95_35,
        });

        box(metal, frame, s * 0.79, 2.012, lip + 0.099, 3.994, 0.053, 0.166);

        for (let i = -1; i < 2; i++) {
            box(metal, metallic, s * 0.791 + i * 0.943, 2.531, lip + 0.112, 0.047, 1.068, 0.048);
        }

        box(metal, 0x7c_5d_44, -s * 1.196, 1.462, lip - 0.263, 0.115, 2.919, 0.56);
        box(matte, sep, -s * 1.94, 2.942, lip - 0.237, 1.651, 0.596, 0.786);
        box(matte, 0x8d_83_76, -s * 1.941, 0.087, lip + 0.56, 1.977, 0.223, 0.604);
        box(concrete, 0xc3_bf_b7, -s * 1.941, -0.012, lip + 0.974, 2.118, 0.163, 0.496);
        level(173);

        for (let i = -3; i <= 3; i++) {
            box(metal, 0xc5_84_46, i * 0.718, 3.419, lip + 0.123, 0.037, 0.537, 0.052);
        }

        for (let i = 0; i < 2; i++) {
            box(metal, 0xae_a3_95, -s * 1.622, 1.29 + i * 0.279, lip - 0.449, 0.053, 0.038, 0.183);
        }

        box(metal, frame, -s * 1.622, 1.427, lip - 0.377, 0.048, 0.297, 0.047);
        box(metal, dark, -s * 1.361, 1.452, lip - 0.505, 0.138, 0.259, 0.109);
        box(metal, 0xc0_ad_74, -s * 1.376, 1.448, lip - 0.438, 0.072, 0.089, 0.036);
        box(metal, 0x23_49_74, -s * 1.983, 2.957, lip + 0.173, 0.655, 0.349, 0.029);

        builder.panel(
            builder.letters(`№ ${index}`),
            0xff_ff_ff,
            -s * 1.983,
            2.963,
            lip + 0.196,
            0.526,
            0.19,
        );

        const innerX = -s * 0.664;
        box(metal, 0x76_51_3d, innerX, 1.366, lip + 0.094, 0.898, 0.739, 0.083);

        for (let i = 0; i < 5; i++) {
            const tone = [0xd9_e1_ef, 0xf2_ee_d5, 0xf0_f0_f3, 0xec_c7_67, 0xee_ee_e5][i];

            const u = innerX + ((i % 3) - 1) * 0.243,
                v = i < 3 ? 1.532 : 1.215;

            box(matte, tone, u, v, lip + 0.146, 0.218, 0.296, 0.015);

            for (let j = 0; j < 3; j++) {
                box(
                    metal,
                    0x6a_67_71,
                    u,
                    v + 0.063 - j * 0.045,
                    lip + 0.155,
                    0.156 - 0.014 * j,
                    0.008,
                    0.006,
                );
            }
        }

        level();
    });
};

const rear = (builder, w, d) => {
    const {box, metal, matte} = builder;
    buildPlinth(builder, w, 0, base, -0.984, 0x56_4f_55);
    buildElevation(builder, {...grey, w, width: 0, base: cap, h: roof - cap, rows: 1});

    for (const [i, center] of vlksmEntrancePairs.entries()) {
        const x = -center;
        const seed = 0.74431 + 0.38319 * i;
        const upper = base + h;
        const stairs = 3.352;
        const wing = 5.246;
        const gap = 5.587;
        const core = gap + stairs + wing;

        const edge = (u, edgeWidth, stock) =>
            buildElevation(builder, {
                ...grey,
                w: edgeWidth,
                x: u,
                seed: seed + u * 0.5913,
                ...stock,
            });

        // low blue plinth under the central bay
        for (const s of [-1, 1]) {
            edge(x + s * gap * 0.5, gap, {width: 3.58, z: 0.26});

            builder.pose(x + s * gap, 0, 0.129, -PI * 0.5 * s, () =>
                buildElevation(builder, {...grey, w: 0.262, width: 0}),
            );

            box(matte, 0x57_47_47, x + gap * s * 0.5, 0.091, 0.132, gap, 1.267, 0.258);
            const u = x + (gap + stairs * 0.5) * s;
            edge(u, stairs, {rows: 1, width: 0});

            edge(u, stairs, {
                rows: 8,
                base: upper,
                kind: wallStyle.stairs,
                width: 1.58,
                height: 1.967,
            });

            const v = x + (gap + stairs + wing * 0.5) * s;
            edge(v, wing, {rows: 1, width: 0});

            edge(v, wing, {
                rows: 8,
                base: upper,
                kind: wallStyle.landing,
                width: 3.31,
                height: 1.034,
            });

            const leaf = x + 5.967 * s;
            const floor = builder.ground(-leaf, -d * 0.5 - 2.67);
            lobby(builder, leaf, floor, s, i * 2 + (s > 0 ? 1 : 2));

            let half;

            if (s < 0) {
                half = i === 2 ? w * 0.5 + x : (vlksmEntrancePairs[i + 1] - center) * 0.5;
            } else {
                half = i === 0 ? w * 0.5 - x : (center - vlksmEntrancePairs[i - 1]) * 0.5;
            }

            const outer = half - core;
            edge(x + (core + 1.595) * s, 3.19, {width: 1.517});
            const other = outer - 3.19;

            edge(x + (core + 3.19 + other * 0.5) * s, other, {
                width: other > 7 ? 2.395 : 2.271,
                n: other > 5.786 ? 2 : 1,
            });

            if (i === 0) {
                buildCondenser(builder, x + s * 5.091, 2.64, 0.282, s, 0.746);

                if (s < 0) {
                    buildCondenser(builder, x - 5.095, 1.902, 0.29, s, 0.696);
                }

                if (s > 0) {
                    buildCondenser(builder, x + 0.014, 2.657, 0.285, s, 0.658);
                    buildCondenser(builder, x - 0.681, 2.583, 0.279, -s, 0.593);
                    buildCondenser(builder, x + 0.694, 2.642, 0.28, s, 0.579);
                }
            }

            if (s > 0 || i === 2) {
                buildCondenser(builder, x + s * 2.824, base + 1.142 * h, 0.224, s);
            }

            if (s > 0 && i !== 2) {
                buildCondenser(builder, x + s * 1.024, base + 1.128 * h, 0.311, s);
            }

            if (i === 2 || s < 0) {
                buildCondenser(builder, x + s * 4.352, base + h * (5.106 - i), 0.258, -1);
            }

            if (half > 22) {
                buildCondenser(builder, x + (core + 3.071) * s, base + h * (3.116 + i), 0.026, s);
            }

            if ((!i && s > 0) || (i === 2 && s < 0)) {
                addAddressPlate(builder, street, '2А', x + s * (core + 0.736), 3.798);
            }
        }

        if (i !== 2) {
            buildRainPipe(builder, x - (vlksmEntrancePairs[i + 1] - center) * 0.5, roof);
        }

        buildRainPipe(builder, x + 5.337, roof, 0.411);
    }

    builder.level(254);

    for (const u of [-72.83, -23.284, 23.956, 72.823]) {
        box(metal, 0x64_63_63, u, 2.214, 0.157, 0.056, 3.516, 0.066);
    }

    box(metal, 0x74_6d_5d, 0, base + h - 0.151, 0.145, w, 0.074, 0.073);
    builder.level();
};

export const buildVlksm2A = (builder, building) => {
    const {w} = building,
        d = building.l;

    buildTowerRoof(builder, w, d, roof, building.seed, false);

    for (const x of vlksmEntrancePairs) {
        for (const s of [-1, 1]) {
            buildYardSeat(builder, x + s * 9.237, -9.628, PI, -s);
        }
    }

    for (const x of vlksmEntrancePairs) {
        for (const s of [-1, 1]) {
            const c = x + s * 7.737;
            builder.box(builder.concrete, 0xba_af_a6, c, roof + 0.818, -3.181, 3.546, 2.132, 4.413);
            builder.box(builder.matte, 0x65_68_64, c, roof + 1.994, -3.18, 3.759, 0.227, 4.773);
            builder.box(builder.metal, 0x53_57_56, c, roof + 0.825, -0.951, 1.142, 1.535, 0.095);
        }
    }

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildPlinth(builder, d, 0, base, -0.916, 0x67_59_48);
            buildElevation(builder, {...buff, w: d, width: 0, h: roof - base, rows: 1});

            if (s > 0) {
                addAddressPlate(builder, street, '2А', 3.832, 3.566);
            }
        });
    }

    builder.pose(0, 0, -d * 0.5, PI, () => rear(builder, w, d));
    builder.pose(0, 0, d * 0.5, 0, () => boulevard(builder, w));
    buildMedikaMenteClinic(builder);
};
