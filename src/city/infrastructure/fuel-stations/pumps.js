import {buildFuelFlame} from './flame.js';

const {PI} = Math;
const ivory = 0xe6_e5_df;
const aluminium = 0xb6_ba_b7;
const steel = 0x8c_93_93;
const rubber = 0x1a_1b_1b;

const filler = (builder, art, bay) => {
    const {box, rod, metal, matte, line, pose} = builder;
    const {face, grade, terminal, base} = art;
    // a narrow pump head, nozzle cradle, hanging hose and coloured handles on either face
    box(matte, 0x35_3c_3d, 0, 0.151, 0, 1.713, 0.257, 0.563);
    box(metal, ivory, 0, 1.316, -0.016, 1.648, 2.127, 0.54);
    box(metal, aluminium, 0, 2.364, 0, 1.74, 0.139, 0.656);
    box(metal, 0xf5_f2_e7, 0, 2.449, 0, 1.762, 0.045, 0.67);

    for (const s of [-1, 1]) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            const grades = art.fuels;
            const count = grades.length || 4;
            const spacing = Math.min(0.202, 0.841 / count);
            const u = s * 0.336;
            const head = -s * 0.435;
            box(metal, base, head, 0.627, 0.289, 0.733, 0.87, 0.084);
            box(metal, rubber, head, 1.504, 0.264, 0.748, 0.54, 0.144);
            box(metal, steel, head, 1.161, 0.33, 0.711, 0.157, 0.117);
            box(matte, 0xb7_b8_b4, head, 1.17, 0.399, 0.391, 0.052, 0.098);
            face(art.tag(bay + (s > 0 ? 1 : 0)), head, 0.711, 0.334, 0.314, 0.332);
            face(terminal, head, 1.526, 0.341, 0.703, 0.426);
            box(matte, 0x29_2c_2e, u, 1.249, 0.237, spacing * count, 2.055, 0.191);

            for (let j = 0; j < count; j++) {
                const x = u + (j - 0.5 * (count - 1)) * spacing;
                const n = grades[j];
                const col = art.gradeColors[n] ?? 0x36_38_3a;
                box(metal, aluminium, x, 1.601, 0.343, 0.142, 1.314, 0.066);
                box(matte, 0x23_26_27, x, 1.087, 0.365, 0.127, 0.477, 0.094);
                box(matte, col, x, 2.134, 0.361, spacing * 0.909, 0.239, 0.062);

                if (n !== undefined) {
                    face(grade(n), x, 2.144, 0.399, spacing * 0.823, 0.192);
                }

                const z = 0.491 + j * 0.009;
                const lineColor = j === 3 ? 0x26_26_25 : rubber;

                line(
                    matte,
                    lineColor,
                    [
                        [x, 2.032, 0.37],
                        [x, 1.58, z],
                        [x, 0.439, z + 0.036],
                        [x, 0.319, z + 0.092],
                        [x, 0.331, z + 0.138],
                        [x, 0.452, z + 0.154],
                        [x, 1.049, 0.543],
                    ],
                    0.037,
                    0.037,
                    5,
                );

                rod(metal, 0xb5_b9_b8, [x, 1.083, 0.511], [x, 1.324, 0.359], 0.051, 0.051, 5);
                box(matte, col, x, 1.199, 0.507, 0.091, 0.092, 0.208, 0, 0.293);
                box(matte, col, x, 1.094, 0.557, 0.071, 0.213, 0.086, 0, -0.418);
                rod(metal, 0x28_2d_2b, [x, 1.094, 0.522], [x, 1.092, 0.42], 0.03, 0.026);
            }
        });
    }
};

// the raised island, the foot of the pillar and the two bollards have the same bounds as the collider
export const buildFuelDispenser = (builder, s, art, [x, z, a], k) => {
    const {metal, matte, light, lamp, pose, box, level, drum, panel, line} = builder;
    const {base, tone, face, logo, i} = art;
    const y = builder.ground(x, z);
    const h = s.roof.cap - y;
    const n = 2 * (s.signage.reverseBays ? s.pumps.length - 1 - k : k) + 1;

    const single =
        i === 1 || i === 3 || i === 7 || i === 5 || s.index === 3 || s.index === 5 || i === 6;

    const post = single ? 1.31 : 1.824;
    const reverse = i === 7 || i === 4;
    const under = 0xd9_d8_d2;

    pose(x, y, z, a, () => {
        panel(builder.shadow, 0x18_16_16, 0, 0.098, 0, 4.59, 8.15, 0, -PI * 0.5);
        box(matte, steel, 0, -0.035, 0, 1.153, 0.372, 4.167);
        box(matte, 0x94_96_92, 0, 0.147, 0, 1.147, 0.082, 4.145);

        for (const dir of [-1, 1]) {
            drum(matte, 0x91_94_93, 0, 0.017, dir * 2.013, 0.552, 0.33, 0.552, 10, 0, 0.599);
        }

        for (const t of single ? [1] : [-1, 1]) {
            const u = reverse ? -t : t,
                v = u * post;

            const tint = i === 7 || i === 5 ? tone : ivory;

            if (i === 7) {
                box(metal, tint, 0, h * 0.46, v, 0.786, h * 0.92, 0.658);

                for (const side of [-1, 1]) {
                    builder.skin(
                        metal,
                        aluminium,
                        [
                            [0.69, 0.2],
                            [0.86, 0.358],
                            [1, 0.751],
                        ].map(([f, d]) => [
                            [side * 0.405, h * f, v - d],
                            [side * 0.405, h * f, v + d],
                        ]),
                    );
                }
            } else if (i === 1) {
                box(metal, 0x33_37_36, 0, h * 0.5, v, 0.709, h, 0.682);

                for (const dx of [-0.46, 0.46]) {
                    drum(metal, 0x67_ac_3a, dx, 0.398, v + 0.696, 0.064, 0.915, 0.064, 8);
                }
            } else if (i === 3 || s.signage.numberDiamond) {
                drum(metal, ivory, 0, h * 0.5, v, 0.41, h, 0.404, 12);
                drum(metal, aluminium, 0, h - 0.111, v, 0.53, 0.244, 0.544, 12);
            } else {
                const width = single ? 0.711 : 0.408;
                const thick = single ? 0.623 : 0.381;
                box(metal, ivory, 0, h * 0.5, v, width, h, thick);

                if (i === 2) {
                    box(metal, tone, 0, 0.644, v, width + 0.036, 0.754, thick + 0.041);

                    for (const innerY of [1.12, h - 0.538]) {
                        box(metal, tone, 0, innerY, v, width + 0.044, 0.071, thick + 0.066);
                    }
                }

                if (tint !== ivory) {
                    box(metal, tint, 0, h * 0.347, v, width + 0.023, h * 0.684, thick + 0.035);
                }

                box(metal, aluminium, 0, h - 0.191, v, width + 0.206, 0.397, thick + 0.142);
                level(154);

                for (const m of [-1, 1]) {
                    box(
                        metal,
                        0x91_94_97,
                        width * 0.468,
                        h * 0.5,
                        v + thick * m * 0.441,
                        0.064,
                        h,
                        0.044,
                    );
                }

                level();
            }

            box(metal, steel, 0, 0.247, v, 0.806, 0.252, 0.801);
        }

        let offset;

        if (single) {
            offset = reverse ? 0.383 : -0.383;
        } else {
            offset = 0;
        }

        // simplified solid below, the cradle and hoses become visible on approach
        box(matte, base, 0, 0.656, offset, 0.526, 0.892, 1.619);
        box(matte, ivory, 0, 1.662, offset, 0.479, 1.105, 1.596);

        for (const side of [-1, 1]) {
            const faceX = side * 0.069;
            const deep = (single ? 1.398 : 1.712) * side;
            const innerY = h - 0.977;
            level(258);

            if (s.signage.pumpLogo) {
                pose(faceX, 0, 0, side > 0 ? -PI * 0.5 : PI * 0.5, () => {
                    box(
                        metal,
                        ivory,
                        -side * offset,
                        innerY,
                        0.152,
                        single ? 2.45 : 2.34,
                        1.195,
                        0.191,
                    );

                    const width = single ? 2.3 : 2.181;

                    face(
                        i === 2 ? [1282, 1154, 252, 124] : logo,
                        -side * offset,
                        innerY,
                        0.256,
                        i === 2 ? 1.744 : width,
                        i === 2 ? 0.929 : 1.011,
                        under,
                    );

                    if (i === 4) {
                        box(metal, ivory, 0, innerY, 0.273, 2.284, 1.076, 0.074);
                        face(logo, -0.461, innerY + 0.08, 0.324, 0.915, 0.211, 0xc0_c1_c3);

                        face(
                            art.tag(n + (side > 0 ? 0 : 1)),
                            0.699,
                            innerY - 0.017,
                            0.323,
                            0.429,
                            0.586,
                            0xb6_31_28,
                        );
                    }

                    if (i === 3) {
                        box(
                            matte,
                            tone,
                            -side * offset,
                            innerY - 0.497,
                            0.274,
                            2.291,
                            0.114,
                            0.061,
                        );

                        box(
                            lamp,
                            light(0x71_bc_ff, 0.78),
                            -side * offset,
                            innerY - 0.558,
                            0.269,
                            2.287,
                            0.039,
                            0.08,
                        );
                    }

                    box(
                        metal,
                        aluminium,
                        -side * offset,
                        innerY + 0.725,
                        0.154,
                        0.047,
                        0.517,
                        0.066,
                    );
                });
            }

            if (s.signage.numberDiamond) {
                const num = n + (side === 1 ? 0 : 1);

                pose(0, h - 1.144, 0, side > 0 ? -PI * 0.5 : PI * 0.5, () => {
                    if (side === 1) {
                        box(metal, 0x24_3d_81, 0, 0, 0, 0.493, 0.493, 0.091, 0, 0, PI * 0.25);
                        builder.rod(metal, ivory, [0, 0.271, 0], [0, 1.145, 0], 0.023);
                    }

                    pose(
                        0,
                        0,
                        0.048,
                        0,
                        () => drum(metal, ivory, 0, 0, 0, 0.242, 0.051, 0.242, 16),
                        1,
                        PI * 0.5,
                    );

                    face(art.tag(num), 0, 0, 0.08, 0.325, 0.364, 0x1d_39_72);
                });
            }

            // the front edge of the canopy carries a number for each direction
            if (s.signage.numberPost && (!single || side === (reverse ? -1 : 1))) {
                const sign = n + (side === 1 ? 0 : 1);

                pose(0, h * 0.553, deep, side > 0 ? 0 : PI, () => {
                    box(metal, i === 0 ? base : tone, 0, 0, 0.389, 0.518, 0.489, 0.065);
                    face(art.tag(sign), 0, 0.021, 0.427, 0.329, 0.397);
                });
            }

            level(126);
            const tip = side * 2.16;

            const hand =
                i === 2 || i === 3 || i === 7 || s.signage.numberDiamond ? 0xd4_49_25 : ivory;

            if (i === 1 || i === 4) {
                level();
                continue;
            }

            line(
                metal,
                hand,
                [
                    [-0.527, 0.153, tip],
                    [-0.527, 0.693, tip],
                    [-0.449, 0.788, tip],
                    [0.445, 0.788, tip],
                    [0.527, 0.693, tip],
                    [0.527, 0.153, tip],
                ],
                0.117,
                0.117,
                7,
            );

            for (const end of [-1, 1]) {
                drum(metal, steel, 0.527 * end, 0.198, tip, 0.094, 0.084, 0.093, 7);

                drum(
                    metal,
                    hand === ivory ? 0xaa_37_32 : ivory,
                    0.527 * end,
                    0.523,
                    tip,
                    0.06,
                    0.105,
                    0.061,
                    7,
                );
            }

            level();
        }

        level(112);
        pose(0, 0, offset, PI * 0.5, () => filler(builder, art, n));

        for (const side of single ? [reverse ? -1 : 1] : [-1, 1]) {
            const v = side * post;
            drum(metal, 0xc5_27_1c, -0.374, 0.487, v, 0.103, 0.621, 0.103, 8);
            drum(metal, 0x94_25_1e, -0.374, 0.823, v, 0.103, 0.081, 0.064, 8);
            box(matte, rubber, -0.374, 0.902, v, 0.082, 0.062, 0.174);
        }

        level();
    });
};

export const buildFuelPriceBoard = (builder, s, art) => {
    const {box, metal, matte, level, lamp, light, pose} = builder;
    const [x, z, a] = s.sign;
    const {i, tone, pylon, face} = art;
    let h;

    if (i === 3) {
        h = 8.172;
    } else if (i === 7) {
        h = 7.313;
    } else {
        h = 7.664;
    }

    const color = i === 0 || i === 1 || i === 7 ? 0x2d_3b_49 : 0xce_d0_d1;

    pose(x, builder.ground(x, z), z, a, () => {
        box(matte, steel, 0, 0.118, 0, 0.854, 0.481, 2.217);
        box(metal, color, 0, h * 0.516, 0, 0.566, h * 0.968, 1.938);
        box(metal, aluminium, 0, h + 0.016, 0, 0.636, 0.109, 1.984);

        if (i === 1) {
            pose(0, h + 0.053, 0, PI * 0.5, () => buildFuelFlame(builder, 0));
        }

        for (const side of [-1, 1]) {
            pose(0, (h + 0.667) * 0.5, 0, side * PI * 0.5, () => {
                const span = h - 0.719;
                box(metal, tone, 0, 0, 0.303, 1.913, span, 0.056);
                face(pylon(side), 0, 0, 0.341, 1.882, span, builder.light(0xff_ff_ff, 0.981));

                for (const edge of [-1, 1]) {
                    let lightColor;

                    if (i === 2) {
                        lightColor = 0x7d_b9_e7;
                    } else {
                        lightColor = i === 3 ? 0x25_8c_fd : 0xe6_e9_ff;
                    }

                    box(lamp, light(lightColor, 0.904), edge * 0.944, 0, 0.345, 0.033, span, 0.036);
                }
            });
        }

        level(176);

        for (const side of [-1, 1]) {
            if (i === 4) {
                box(metal, steel, 0, 0.408 * h, side * 0.977, 0.525, h * 0.759, 0.042);
                box(metal, 0xb3_30_37, 0, 0.892 * h, side * 0.977, 0.566, h * 0.21, 0.049);
                continue;
            }

            box(metal, tone, 0, h * 0.519, side * 0.977, 0.511, h * 0.904, 0.039);
            box(lamp, light(0xce_d5_ff), 0, h * 0.54, side * 1.005, 0.047, h * 0.861, 0.038);
        }

        if (s.signage.numberDiamond) {
            for (let j = 0; j < 4; j++) {
                const y = h + 0.244 - j * 0.511;
                box(metal, 0x1d_39_72, 0, y, -1.318, 0.154, 0.305, 0.305, 0, PI * 0.25);
                box(metal, steel, 0, y - 0.186, -1.153, 0.039, 0.045, 0.466, 0, 0.619);

                pose(
                    0,
                    y,
                    -1.318,
                    0,
                    () => builder.drum(metal, ivory, 0, 0, 0, 0.151, 0.167, 0.151, 16),
                    1,
                    0,
                    PI * 0.5,
                );

                for (const side of [-1, 1]) {
                    pose(0, y, -1.318, side * PI * 0.5, () => {
                        if (j === 0) {
                            builder.panel(
                                builder.letters('24'),
                                0x1b_35_6f,
                                0,
                                0,
                                0.088,
                                0.177,
                                0.155,
                            );
                        } else if (j === 1) {
                            box(metal, tone, 0, 0, 0.093, 0.191, 0.139, 0.012);
                            box(metal, ivory, 0, 0.021, 0.104, 0.193, 0.03, 0.012);
                        } else if (j === 2) {
                            box(metal, tone, 0, -0.032, 0.091, 0.151, 0.111, 0.017);

                            builder.line(
                                metal,
                                tone,
                                [
                                    [-0.043, 0.021, 0.093],
                                    [-0.043, 0.071, 0.093],
                                    [0.043, 0.071, 0.093],
                                    [0.043, 0.021, 0.093],
                                ],
                                0.02,
                            );
                        } else {
                            box(metal, tone, 0, 0, 0.091, 0.041, 0.194, 0.018, 0, 0, 0.32);
                        }
                    });
                }
            }
        }

        for (let loopIndex = 1; loopIndex <= 5; loopIndex++) {
            box(metal, steel, 0, 0.149 + loopIndex * 0.087, 0, 0.59, 0.018, 1.958);
        }

        level();
    });
};
