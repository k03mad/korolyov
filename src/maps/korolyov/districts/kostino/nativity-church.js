import * as T from 'three';

import {arch, gabled, roundLight} from '../../../../city/architecture/vaulted-porch.js';

import {buildKostinoChurchyard} from './nativity-churchyard.js';

const {PI} = Math,
    half = PI * 0.5;

const offWhite = 0xff_fc_f4;
const plaster = 0xf4_f3_ef;
const blue = 0x19_3e_9e;
const azure = 0x24_54_c2;
const iron = 0x2d_30_37;
const brown = 0x62_49_3d;
const trim = 0xe0_de_d8;
const shine = 0xf2_bc_4f;

const turn = (profile, steps) =>
    new T.LatheGeometry(
        profile.map(([r, y]) => new T.Vector2(r, y)),
        steps,
    );

const bud = turn(
    [
        [0.79, 0],
        [0.93, 0.19],
        [1, 0.46],
        [0.962, 0.72],
        [0.823, 0.966],
        [0.575, 1.226],
        [0.287, 1.465],
        [0.124, 1.688],
        [0.026, 1.785],
    ],
    24,
);

const pendant = turn(
    [
        [0.981, 0],
        [1, 0.089],
        [0.833, 0.191],
        [0.676, 0.44],
        [0.526, 1.033],
        [0.433, 1.211],
        [0.245, 1.3],
        [0, 1.358],
    ],
    12,
);

const cross = (builder, y, large = false) => {
    const {orb, gold, rod, box} = builder;
    const side = large ? 2.56 : 2.308;
    orb(gold, shine, 0, y, 0, 0.346, 0.243, 0.346);
    box(gold, shine, 0, y + side * 0.483, 0, 0.13, side, 0.105);
    box(gold, shine, 0, y + side * 0.692, 0, side * 0.786, 0.139, 0.118);

    if (large) {
        box(gold, shine, 0, y + side * 0.936, 0, 0.906, 0.103, 0.119);
        rod(gold, shine, [-0.62, y + 0.952, 0], [0.62, y + 0.567, 0], 0.123, 0.106);
    }
};

const bells = (builder, y, z, radii) => {
    const {box, rod, metal, level, geometry, orb} = builder;
    const w = radii.reduce((itemWidth, r) => itemWidth + 2 * r + 0.173, 0);
    box(metal, 0x55_40_3a, 0, y, z, w + 0.435, 0.195, 0.242);
    level(492);
    let x = -w * 0.5;

    for (const r of radii) {
        x += r + 0.0865;
        rod(metal, iron, [x, y, z], [x, y - 0.432, z], 0.085);
        geometry(metal, 0x96_75_55, pendant, x, y - 0.292 - r * 1.416, z, r, r, r);
        orb(metal, iron, x, y - 0.322 - r * 1.416, z, r * 0.167, r * 0.39, r * 0.167, 6);
        x += r + 0.0865;
    }

    level();
};

const drumLights = (builder, r, y, h, n) => {
    const {drum, box, pose, metal, glass, porcelain, level} = builder;
    drum(porcelain, offWhite, 0, y + h * 0.5, 0, r, h, r, n * 3);
    drum(porcelain, trim, 0, y + h - 0.155, 0, r + 0.119, 0.286, r + 0.14, 20);
    drum(metal, blue, 0, y + h - 0.031, 0, r + 0.175, 0.12, r + 0.178, 20);
    level(792);

    for (let i = 0; i < n; i++) {
        pose(0, y + h * 0.5, 0, (i * 2 * PI) / n, () => {
            box(metal, 0x56_45_40, 0, 0.017, r, 0.346, h - 0.259, 0.086);
            box(glass, 0x41_58_6c, 0, 0.026, r + 0.05, 0.185, h - 0.47, 0.036);
        });
    }

    level();
};

const spire = builder => {
    const {drum, box, pose, metal, porcelain, rod, gold, orb, level} = builder;
    // open octagon with bell frames under the tent
    drum(porcelain, plaster, 0, 17.146, 0, 6.32, 2.582, 6.179, 8, PI / 8);
    drum(porcelain, trim, 0, 18.403, 0, 6.402, 0.282, 6.424, 8, PI / 8);
    drum(metal, blue, 0, 18.604, 0, 6.443, 0.143, 6.441, 8, PI / 8);

    for (let i = 0; i < 8; i++) {
        pose(0, 0, 0, (i * PI) / 4, () => {
            box(porcelain, offWhite, 2.169, 20.411, 5.23, 0.778, 3.719, 0.94, PI / 8);
            box(porcelain, trim, 2.169, 21.616, 5.23, 0.962, 0.465, 1.151, PI / 8);

            if (i % 2 === 0) {
                arch(builder, 0, 21.827, 5.974, 1.875, 2.008, {
                    fill: 0,
                    width: 0.416,
                    top: blue,
                    rise: 1.425,
                });
            } else {
                gabled(builder, 0, 21.827, 5.725, 4.502, 2.282, 1.684, offWhite, blue);
            }

            if (i % 2 === 0) {
                bells(builder, 21.67, 4.984, [0.577, 0.398, 0.287, 0.181]);
            }

            level(381);

            for (let k = -6; k <= 6; k++) {
                box(metal, iron, k * 0.323, 19.021, 5.519, 0.041, 0.874, 0.042);
            }

            box(metal, iron, 0, 19.477, 5.519, 4.149, 0.068, 0.071);
            level();
        });
    }

    drum(porcelain, trim, 0, 22.996, 0, 5.705, 0.335, 5.766, 8, PI / 8);
    drum(metal, blue, 0, 28.476, 0, 5.895, 10.887, 1.834, 8, PI / 8);

    for (let i = 0; i < 8; i++) {
        const a = PI * (i * 0.25 + 0.125),
            c = Math.cos(a),
            s = Math.sin(a);

        rod(
            gold,
            shine,
            [5.933 * c, 23.05, 5.933 * s],
            [1.899 * c, 33.922, 1.899 * s],
            0.137,
            0.129,
            6,
        );
    }

    drum(porcelain, offWhite, 0, 33.916, 0, 1.964, 0.442, 2.004, 8, PI / 8);
    drumLights(builder, 1.643, 34.092, 2.532, 10);
    drum(metal, blue, 0, 36.64, 0, 2.113, 0.214, 2.032, 22);
    orb(gold, shine, 0, 36.783, 0, 1.921, 1.579, 1.921, 24);
    cross(builder, 38.276, true);
};

const ribs = builder => {
    const {box, metal, porcelain, granite, pose, level} = builder;
    // a deeply recessed central bay flanked by the two narrow vertical lights
    box(porcelain, plaster, 0, 8.386, 8.84, 8.704, 15.803, 1.309);
    box(granite, 0xac_73_5d, 0, 1, 9.026, 8.827, 2.558, 1.241);
    arch(builder, 0, 16.293, 10.114, 4.179, 1.346, {rise: 3.638, width: 0.41, top: blue});
    box(porcelain, plaster, 0, 16.076, 9.139, 8.347, 1.456, 0.742);
    roundLight(builder, 0, 9.492, 16.114, 1.845, 3.953, {rise: 1.726, bays: 3, bar: 0.143});

    for (const s of [-1, 1]) {
        const x = s * 6.348;
        box(porcelain, offWhite, x, 7.72, 8.863, 4.331, 14.662, 1.323);
        box(granite, 0xa1_6b_56, x, 1.012, 8.935, 4.498, 2.588, 1.431);
        arch(builder, x, 14.937, 9.987, 1.983, 3.046, {width: 0.329, top: blue, fill: 0});
        arch(builder, x, 14.937, 9.526, 1.985, 0.075, {width: 0, top: 0});

        roundLight(builder, x, 9.539, 7.828, 7.486, 0.597, {
            bays: 1,
            jamb: 0.14,
            rails: 4,
            bar: 0.071,
        });

        roundLight(builder, s * 1.18, 9.504, 8.386, 6.677, 0.939, {
            bays: 1,
            jamb: 0.114,
            rails: 4,
            bar: 0.104,
            rise: 0.02,
        });

        for (const [u, y, h] of [
            [4.154, 9.201, 14.22],
            [8.245, 8.528, 13.119],
        ]) {
            box(porcelain, offWhite, u * s, y, 9.695, 0.442, h, 0.68);
            box(porcelain, trim, u * s, y + 0.49 * h, 9.717, 0.603, 0.351, 0.785);
        }

        level(331);

        pose(0, 0, 0, 0, () => {
            box(metal, trim, s * 8.554, 8.3, 9.761, 0.141, 13.24, 0.148);

            for (let j = 1; j <= 6; j++) {
                box(metal, 0xa4_9b_97, s * 8.553, j * 2.091, 9.761, 0.151, 0.067, 0.158);
            }
        });

        level();
    }
};

const gabledHalf = (builder, x, y, z, w, d, a) => {
    builder.box(builder.metal, blue, x, y, z, w, 0.135, d, 0, 0, a);
    builder.box(builder.porcelain, offWhite, x, y - 0.171, z, w, 0.214, d - 0.064, 0, 0, a);
};

const flanks = (builder, length) => {
    const {box, porcelain, granite, metal, pose, level} = builder;
    const depth = length - 8.412;
    const centre = length - depth * 0.5;
    box(granite, 0xb6_76_5b, 0, 1.012, centre, 12.919, 2.582, depth + 0.193);
    box(porcelain, offWhite, 0, 3.682, centre, 12.727, 2.864, depth);
    box(porcelain, trim, 0, 5.121, centre, 13.031, 0.312, depth + 0.17);
    box(porcelain, offWhite, 0, 4.613, centre, 7.863, 4.746, depth + 0.028);
    gabled(builder, 0, 6.968, length + 0.024, 7.863, depth, 2.714, plaster, blue);
    roundLight(builder, 0, length + 0.026, 3.658, 3.638, 3.449, {bays: 4, rails: 1, jamb: 0.226});

    for (const s of [-1, 1]) {
        box(porcelain, offWhite, s * 3.732, 4.408, length + 0.068, 0.425, 5.191, 0.316);
        gabledHalf(builder, s * 5.187, 5.621, centre, 3.028, depth + 0.57, -s * 0.349);
        roundLight(builder, s * 5.16, length, 2.688, 2.171, 1.677);

        pose(s * 6.367, 0, centre, -s * half, () => {
            for (let j = 0; j < 2; j++) {
                roundLight(
                    builder,
                    (j - 0.5) * depth * 0.458,
                    0,
                    2.649,
                    2.235,
                    Math.min(2.365, depth * 0.315),
                    {bays: 3},
                );
            }
        });
    }

    box(metal, 0x68_43_38, 0, 2.242, length + 0.174, 2.422, 2.631, 0.3);
    box(metal, brown, 0, 1.158, length + 0.186, 3.743, 1.769, 0.255);

    arch(builder, 0, 3.021, length + 1.788, 1.216, 1.755, {
        fill: 0,
        width: 0.053,
        rise: 0.634,
        top: azure,
    });

    level(261);

    for (const s of [-1, 1]) {
        box(metal, iron, s * 1.249, 1.583, length + 1.657, 0.081, 2.98, 0.088);

        for (let i = 0; i < 2; i++) {
            box(
                metal,
                0x84_54_45,
                s * 0.537,
                1.675 + i * 0.905,
                length + 0.336,
                0.934,
                0.783,
                0.048,
            );
        }
    }

    for (let i = 0; i < 6; i++) {
        box(
            granite,
            0xd7_cf_bf,
            0,
            0.373 - i * 0.096,
            length + 0.571 + i * 0.348,
            2.685,
            0.901 - i * 0.134,
            0.433,
        );
    }

    level();
};

const entrance = builder => {
    const {box, pose, porcelain, granite, metal, level, rod, line} = builder;
    box(porcelain, plaster, 0, 4.594, 13.682, 8.925, 5.517, 8.643);
    box(granite, 0xab_70_52, 0, 1.039, 13.731, 9.079, 2.733, 8.809);
    box(porcelain, trim, 0, 7.406, 13.766, 9.193, 0.267, 8.981);
    gabled(builder, 0, 7.55, 18.059, 8.963, 8.692, 2.434, offWhite, blue);

    for (const s of [-1, 1]) {
        pose(s * 4.472, 0, 13.662, -s * half, () => {
            for (const x of [-2.167, 1.438]) {
                roundLight(builder, x, 0.001, 2.906, 3.039, 2.024, {bays: 3, jamb: 0.188});
            }
        });
    }

    arch(builder, 0, 5.564, 18.519, 2.272, 0.49, {width: 0.699, rise: 2.248, top: 0});
    arch(builder, 0, 5.585, 21.068, 3.014, 2.699, {width: 0.088, rise: 2.803, top: blue, fill: 0});

    for (const s of [-1, 1]) {
        box(porcelain, trim, s * 2.761, 4.221, 18.266, 0.698, 2.842, 0.414);
        box(porcelain, offWhite, s * 2.576, 3.7, 18.227, 0.631, 3.878, 0.376);
    }

    roundLight(builder, 0, 18.061, 1.964, 5.548, 3.642, {
        rise: 1.885,
        bar: 0.153,
        bays: 4,
        frame: 0x73_43_2a,
        jamb: 0.192,
        lintel: 0x70_41_2a,
    });

    for (const s of [-1, 1]) {
        box(metal, 0x71_39_1c, 0.918 * s, 3.701, 18.29, 1.819, 3.603, 0.147);
    }

    box(granite, 0xe2_d6_c6, 0, 0.815, 19.151, 8.465, 2.256, 2.235);

    for (let i = 0; i < 12; i++) {
        const y = 1.92 - i * 0.168;
        box(granite, 0xee_e7_db, 0, y * 0.5 - 0.169, 20.411 + i * 0.324, 8.371, y + 0.331, 0.343);
    }

    level(261);

    for (const s of [-1, 1]) {
        for (let j = 0; j < 3; j++) {
            box(metal, 0x99_59_31, 0.917 * s, 2.623 + j * 1.085, 18.38, 1.494, 0.958, 0.075);
            box(metal, 0x80_46_26, 0.917 * s, 2.623 + j * 1.085, 18.428, 1.377, 0.811, 0.054);
        }

        box(metal, 0xd6_9c_54, s * 0.131, 3.361, 18.467, 0.061, 0.477, 0.139);
        const x = 4.129 * s;

        for (const d of [0, 0.766, 0.957]) {
            line(
                metal,
                offWhite,
                [
                    [x, 1.921 + d, 18.16],
                    [x, 1.921 + d, 20.343],
                    [x, -0.072 + d, 24.121],
                ],
                0.068,
            );
        }

        for (let j = 0; j <= 16; j++) {
            const z = 18.377 + j * 0.351;
            const h = 1.94 - Math.max(0, z - 20.298) * 0.518;
            box(metal, offWhite, x, h + 0.458, z, 0.04, 0.983, 0.04);

            if (j % 2 === 0) {
                line(
                    metal,
                    offWhite,
                    [
                        [x, h + 0.169, z + 0.174],
                        [x, h + 0.42, z + 0.032],
                        [x, h + 0.64, z + 0.174],
                        [x, h + 0.408, z + 0.326],
                        [x, h + 0.169, z + 0.174],
                    ],
                    0.023,
                );
            }
        }

        const a = 3.925 * s;
        box(metal, offWhite, a, 3.812, 20.973, 0.105, 3.779, 0.097);
        rod(metal, offWhite, [a, 5.641, 20.973], [s * 3.045, 5.484, 20.973], 0.093);
        rod(metal, offWhite, [a, 5.641, 20.973], [s * 3.874, 6.322, 18.21], 0.079);

        for (let j = 0; j < 6; j++) {
            const path = Array.from({length: 11}, (_, i) => {
                const innerAngle = (j + 0.06) * 0.245 + i * 0.0225,
                    r = 2.914 - 0.277 * Math.sin((i * PI) / 10);

                return [
                    s * r * Math.sin(innerAngle),
                    5.584 + (r - 0.179) * Math.cos(innerAngle),
                    21.028,
                ];
            });

            line(metal, 0xe6_db_ab, path, 0.036);
        }
    }

    level();
    // the west-facing gallery is a second, smaller open belfry
    box(porcelain, offWhite, 0, 10.631, 10.719, 8.367, 0.351, 2.636);
    arch(builder, 0, 11.876, 12.138, 3.914, 3.112, {fill: 0, width: 0.339, top: blue, rise: 3.383});

    for (const s of [-1, 1]) {
        box(porcelain, offWhite, s * 4.053, 11.238, 10.696, 0.374, 1.316, 2.789);
    }

    bells(builder, 14.064, 11.11, [0.148, 0.163, 0.194, 0.233, 0.31, 0.382, 0.457, 0.524]);
    box(metal, 0x79_40_21, 0, 11.5, 9.773, 0.916, 1.367, 0.288);
    level(387);

    for (let j = -13; j <= 13; j++) {
        box(metal, iron, j * 0.304, 11.299, 11.788, 0.035, 1.029, 0.041);
    }

    for (const y of [10.923, 11.81]) {
        box(metal, iron, 0, y, 11.788, 7.895, 0.066, 0.059);
    }

    level();
};

export const buildKostinoNativityChurch = builder => {
    buildKostinoChurchyard(builder);
    const {box, pose, porcelain, granite, metal, geometry, orb, drum} = builder;

    pose(-0.578, 0, -4.265, 0, () => {
        box(granite, 0xa3_72_5e, 0, 0.931, 0, 17.757, 2.615, 17.757);
        box(porcelain, offWhite, 0, 8.451, 0, 17.39, 12.751, 17.39);
        box(porcelain, offWhite, 0, 14.748, 0, 16.485, 2.127, 16.475);

        for (let j = 0; j < 4; j++) {
            pose(0, 0, 0, half * j, () => ribs(builder));
        }

        for (const s of [-1, 1]) {
            for (const k of [-1, 1]) {
                pose(s * 6.404, 0, k * 6.299, 0, () => {
                    drumLights(builder, 1.61, 15.791, 3.975, 8);
                    geometry(metal, azure, bud, 0, 19.781, 0, 1.961, 1.933, 1.961);
                    cross(builder, 23.058);
                });
            }
        }

        for (const s of [-1, 1]) {
            pose(0, 0, 0, s * half, () => flanks(builder, s > 0 ? 14.685 : 15.795));
        }

        drum(porcelain, offWhite, 0, 8.016, -7.903, 3.897, 12.633, 3.897, 22);
        drum(granite, 0xac_77_5e, 0, 1.008, -7.902, 4.02, 2.655, 4.02, 22);
        orb(metal, blue, 0, 14.224, -7.903, 4.056, 2.593, 4.056, 22);

        for (const j of [-1, 0, 1]) {
            pose(0, 0, -7.903, PI + 0.766 * j, () =>
                roundLight(builder, 0, 3.839, 6.712, 6.644, 0.746, {
                    rails: 4,
                    bays: 1,
                    rise: 0.069,
                }),
            );
        }

        spire(builder);
        pose(-0.412, 0, 0, 0, () => entrance(builder));
    });
};
