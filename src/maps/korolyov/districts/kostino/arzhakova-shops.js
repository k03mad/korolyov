import {
    addAddressPlate,
    buildRainPipe,
    buildEntrance,
    buildCondenser,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildTowerWindows,
    buildTowerCurtainWall,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildKostinoDeliveryEntrance} from './strela-factory.js';

const {PI} = Math,
    half = PI * 0.5;

const clay = 0xce_46_26;
const grey = 0xc0_c2_c2;
const glass = 0xa9_bb_c0;
const lead = 0x46_50_59;
const white = 0xf8_f8_ed;
const ochre = 0xc2_a2_74;
const steel = 0xad_b3_b5;
const rust = 0xa3_46_34;
const pearl = 0xeb_dd_be;
const sides = [-1, 1];

const ramp = (builder, x, z, direction = 1) => {
    const {box, metal, matte, line} = builder;
    const k = direction;
    box(matte, 0x99_8e_81, x, 0.151, z + 0.943, 5.854, 0.782, 1.919);

    for (let i = 0; i < 4; i++) {
        box(matte, 0xb4_a9_9c, x, 0.284 - i * 0.137, z + 2.056 + i * 0.341, 5.528, 0.311, 0.379);
    }

    for (const s of [-1, 1]) {
        const d = z + 0.944 + 0.717 * s;

        box(
            metal,
            0xb8_b4_a9,
            x + 6.394 * k,
            0.164,
            d - 0.39 * s,
            7.079,
            0.229,
            1.027,
            0,
            0,
            -0.076 * k,
        );

        for (const h of [0.751, 0.994]) {
            line(
                metal,
                steel,
                [
                    [x + 2.914 * k, 0.55 + h, d],
                    [x + 10.14 * k, h - 0.031, d],
                ],
                0.052,
            );
        }

        for (let i = 0; i < 6; i++) {
            box(metal, steel, x + k * (3.092 + i * 1.382), 0.995 - 0.1 * i, d, 0.056, 1.052, 0.066);
        }
    }
};

const connector = builder => {
    const {box, pose, metal, glass: builderGlass, panel, letters} = builder;
    const connectorGrey = 0x9c_a5_ab;
    box(metal, connectorGrey, 23.349, 6.873, 5.581, 22.214, 4.334, 5.543);

    for (const s of sides) {
        pose(23.349, 0, 5.581, s < 0 ? PI : 0, () => {
            buildTowerWindows(builder, 0, 2.788, 22.018, 4.719, 4.363, 1, 0xc0_c4_c6);
            box(builderGlass, 0x6a_77_7c, 0, 7.692, 2.824, 17.777, 0.889, 0.081);

            for (let j = 0; j <= 16; j++) {
                box(metal, 0xd1_d2_cc, (j - 8) * 1.114, 7.669, 2.914, 0.051, 0.966, 0.128);
            }

            box(metal, 0x52_63_72, 0, 7.083, 2.893, 17.966, 0.091, 0.102);
            box(metal, white, 0, 5.895, 2.892, 3.636, 2.124, 0.126);
            panel(letters('↑ Р ↑'), 0x11_4f_90, 0, 6.207, 2.964, 3.289, 1.113);
            panel(letters('ПАРКОВКА'), 0x11_4f_90, 0, 5.379, 2.964, 3.005, 0.37);
            box(metal, 0x76_7d_85, 0, 9.066, 2.669, 22.344, 0.162, 0.42);
        });
    }

    for (let j = 0; j < 4; j++) {
        box(
            builder.lamp,
            builder.light(0xff_ed_cd, 0.674),
            14.69 + j * 5.61,
            4.681,
            5.489,
            0.445,
            0.087,
            1.355,
        );
    }
};

const automobile = builder => {
    const {box, metal, matte, pose, level, letters, panel} = builder;
    box(matte, 0xb8_b6_b2, 0, 6.471, 0, 24.806, 13.687, 36.891);
    box(matte, 0xa6_98_86, 0, -0.133, 0, 24.963, 1.132, 37.133);

    for (const s of sides) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            box(metal, clay, 0, 13.014, 18.447, 26.483, 1.512, 1.993);
            box(metal, 0x5c_63_66, 0, 13.92, 18.408, 26.501, 0.111, 2.126);

            if (s === 1) {
                buildGlassRibbon(
                    builder,
                    [
                        [-12.468, 18.569],
                        [-6.644, 18.569],
                    ],
                    0.316,
                    12.493,
                    {n: 5, rows: 6, unit: 4, tint: glass, seed: 0.383},
                );

                buildTowerWindows(
                    builder,
                    2.899,
                    18.547,
                    19.086,
                    8.834,
                    3.765,
                    1,
                    grey,
                    1.411,
                    1.99,
                    5,
                );

                buildGlassRibbon(
                    builder,
                    [
                        [-6.661, 18.57],
                        [12.487, 18.57],
                    ],
                    4.361,
                    8.877,
                    {n: 16, rows: 2, unit: 4, tint: glass, seed: 0.821},
                );

                buildGlassRibbon(
                    builder,
                    [
                        [5.137, 18.57],
                        [12.487, 18.57],
                    ],
                    0.477,
                    4.344,
                    {n: 6, rows: 2, unit: 3, tint: glass, seed: 0.419},
                );

                box(metal, clay, -12.131, 6.458, 19.056, 1.416, 12.115, 1.031);
                box(metal, ochre, -0.547, 4.486, 19.171, 11.946, 0.417, 1.337);

                buildShopBay(builder, -0.627, 18.738, 11.736, 0.542, 3.812, {
                    n: 10,
                    id: 1,
                    leaves: 2,
                    door: 2,
                    frame: steel,
                    doorFrame: white,
                    transom: 2.552,
                });

                for (let j = -1; j <= 1; j++) {
                    box(metal, 0xb9_91_63, -0.677 + j * 5.63, 2.389, 19.673, 0.471, 4.123, 0.421);
                }

                ramp(builder, -0.365, 18.674);
                box(matte, 0x21_59_3d, -5.431, 9.061, 18.721, 1.614, 0.969, 0.299);
                panel(letters('ТК'), white, -5.435, 9.058, 18.879, 1.27, 0.573);

                buildChannelLetters(
                    builder,
                    'АВТОЗАПЧАСТИ',
                    0.011,
                    9.117,
                    18.829,
                    8.622,
                    0.686,
                    white,
                    lead,
                    0.114,
                    1.613,
                );

                buildChannelLetters(
                    builder,
                    '24',
                    5.067,
                    9.245,
                    18.778,
                    1.086,
                    0.558,
                    white,
                    lead,
                    0.114,
                    1.447,
                );

                panel(letters('ЧАСА'), white, 5.049, 8.778, 18.791, 1.152, 0.206);
                panel(letters('КИБ-ОРТО'), 0x97_e2_f5, -3.767, 7.015, 18.656, 4.113, 0.658);
                panel(letters('МОСКВА'), 0x97_e2_f5, -3.787, 6.317, 18.656, 3.898, 0.634);

                panel(
                    letters('ПРОТЕЗНОЕ ПРЕДПРИЯТИЕ'),
                    0xac_da_e4,
                    2.516,
                    6.773,
                    18.661,
                    4.895,
                    0.462,
                );

                level(197);

                for (let j = 0; j < 5; j++) {
                    const x = 5.962 + 1.398 * j;

                    builder.pose(
                        x,
                        3.419,
                        18.675,
                        0,
                        () => {
                            builder.drum(metal, 0x1c_2a_30, 0, 0, 0, 0.49, 0.106, 0.49, 18);
                            builder.drum(metal, steel, 0, 0.068, 0, 0.362, 0.063, 0.366, 14);

                            for (let t = 0; t < 6; t++) {
                                box(
                                    metal,
                                    0x50_59_62,
                                    0.173 * Math.sin((t * PI) / 3),
                                    0.12,
                                    0.173 * Math.cos((t * PI) / 3),
                                    0.089,
                                    0.066,
                                    0.247,
                                    (-t * PI) / 3,
                                );
                            }
                        },
                        1,
                        half,
                    );
                }

                level();
            } else {
                buildTowerWindows(
                    builder,
                    0,
                    18.551,
                    24.877,
                    0.491,
                    3.954,
                    3,
                    grey,
                    1.395,
                    1.798,
                    7,
                );

                buildShopBay(builder, 4.65, 18.746, 6.983, 0.311, 3.268, {
                    n: 5,
                    id: 4,
                    door: 2,
                    frame: lead,
                    doorFrame: white,
                });
            }
        });
    }

    for (const s of sides) {
        pose(0, 0, 0, -s * half, () => {
            const front = -s * 13.535;
            buildTowerWindows(builder, 0, 12.493, 37.064, 0.058, 4.13, 3, grey, 1.383, 1.789, 11);

            buildGlassRibbon(
                builder,
                [
                    [front - 4.993, 12.545],
                    [front + 4.993, 12.545],
                ],
                0.381,
                8.902,
                {n: 8, rows: 4, tint: glass, seed: 0.292 + s * 0.071},
            );

            box(metal, clay, 0, 13.056, 12.691, 37.988, 1.47, 1.287);
            level(204);

            for (let j = 0; j < 5; j++) {
                buildCondenser(builder, -13.775 + 5.183 * j, 10.547, 12.827);
            }

            level();
        });
    }

    box(metal, 0x72_78_7a, 0, 13.575, 0, 24.924, 0.156, 37.631);

    for (let j = -4; j <= 4; j++) {
        box(metal, lead, j * 2.761, 13.997, 18.467, 0.075, 0.306, 0.351, 0, 0.311);
    }

    connector(builder);
};

const discount = builder => {
    const {box, metal, level, letters, panel} = builder;

    const outline = [
        [13.104, 32.396],
        [-24.472, 32.298],
        [-24.472, -31.793],
        [-4.49, -32.396],
        [-3.105, -29.106],
        [16.583, -29.649],
        [17.238, 15.122],
        [24.377, 15.096],
        [24.472, 25.078],
        [12.274, 25.319],
    ];

    buildArcadeShell(builder, outline, 15.386, 0xc4_c3_bf, (i, w) => {
        const main = i === 0 || i === 1 || i === 5;
        buildTowerWindows(builder, 0, 0.047, w, 0.375, 3.865, 1, 0xc2_ad_91);

        buildTowerWindows(
            builder,
            0,
            0.189,
            w,
            4.241,
            3.421,
            3,
            0xd6_d6_d5,
            w > 3.218 ? 1.563 : 0,
            1.241,
            Math.max(1, Math.round(w / (main ? 4.387 : 3.819))),
            0.464 + i * 0.087,
        );

        box(metal, clay, 0, 15.001, 0.088, w + 0.136, 1.116, 0.526);
        box(metal, lead, 0, 15.619, 0.091, w + 0.183, 0.081, 0.612);
        box(metal, lead, 0, 4.219, 0.102, w + 0.356, 0.098, 0.405);

        if (!i) {
            buildGlassRibbon(
                builder,
                [
                    [-16.977, 0.29],
                    [-12.27, 0.29],
                ],
                0.42,
                14.389,
                {n: 3, rows: 7, tint: 0xba_cc_cd, unit: 3, seed: 0.154},
            );

            box(metal, clay, w * 0.5 - 1.024, 7.632, 0.329, 1.436, 15.011, 0.299);
            box(metal, 0x67_41_86, -5.183, 4.11, 0.542, 6.343, 0.756, 0.999);

            for (const s of sides) {
                box(metal, 0x6c_42_9a, -5.165 + 2.827 * s, 2.199, 0.422, 0.68, 3.742, 0.739);
            }

            buildShopBay(builder, -5.166, 0.379, 5.127, 0.534, 3.232, {
                n: 4,
                id: 22,
                door: 1,
                leaves: 2,
                frame: lead,
                doorFrame: white,
            });

            ramp(builder, -5.165, 0.43);

            buildChannelLetters(
                builder,
                'чеснок',
                -5.337,
                5.269,
                0.427,
                4.802,
                0.913,
                0xff_d2_36,
                0x6a_33_87,
                0.093,
                1.183,
            );

            panel(letters('ДИСКАУНТЕР'), 0x6d_26_53, -5.016, 6.054, 0.256, 3.982, 0.352);
            addAddressPlate(builder, 'Калининградская', '5', 14.356, 3.172, 0.219);
            box(metal, 0x8c_86_7e, 14.286, 1.487, 0.195, 2.218, 2.792, 0.239);
            level(244);

            for (let j = 0; j < 16; j++) {
                box(metal, 0x68_6b_67, -17.84 + j * 2.378, 16.086, 0, 0.057, 1.038, 0.052);
            }

            box(metal, 0x73_76_76, 0, 16.557, 0, w, 0.063, 0.056);
            level();
        }

        if (i === 1) {
            buildKostinoDeliveryEntrance(builder, -14.779, 0.246, -1);

            buildGlassRibbon(
                builder,
                [
                    [-10.361, 0.237],
                    [-4.273, 0.237],
                ],
                0.089,
                14.349,
                {n: 4, rows: 6, tint: glass, unit: 4},
            );

            buildChannelLetters(
                builder,
                'чеснок',
                23.577,
                6.016,
                0.356,
                5.473,
                0.98,
                0xff_d2_36,
                0x71_36_81,
                0.128,
                1.298,
            );

            panel(letters('ДИСКАУНТЕР'), 0x6d_26_53, 23.577, 7.107, 0.354, 4.413, 0.466);
        }
    });
};

const yellowHouse = (builder, building) => {
    const {box, pose, matte, level} = builder;
    const {w} = building;
    const d = building.l;
    const top = 27.711;
    const dy = 2.973;
    const z = d * 0.5;
    const pitch = w / 5;
    box(builder.concrete, 0xa0_56_45, 0, 0.219, 0, w, 0.946, d);
    box(matte, 0xcc_c6_b8, 0, 13.859, 0, w - 0.213, 26.565, d - 0.27);

    for (const s of sides) {
        pose(0, 0, 0, -s * half, () => {
            buildElevation(builder, {
                w: d,
                z: w * 0.5,
                rows: 9,
                n: 2,
                h: dy,
                width: 0,
                color: 0xdf_d5_c1,
                base: 0.52,
                kind: wallStyle.panel,
                tile: wallFinish.render,
            });

            box(matte, rust, 0, 1.454, w * 0.5 + 0.057, d, 3.396, 0.152);
        });
    }

    for (let j = 0; j < 5; j++) {
        const x = (j - 2) * pitch;

        pose(x, 0, 0, 0, () => {
            buildElevation(builder, {
                w: pitch,
                z,
                rows: 9,
                n: 8,
                base: 0.499,
                h: dy,
                width: 1.381,
                height: 1.439,
                color: pearl,
                seed: building.seed + j * 0.11,
                kind: wallStyle.panel,
            });

            box(matte, 0xac_58_41, 0, 1.532, z + 0.008, pitch, 3.149, 0.021);

            buildElevation(builder, {
                w: pitch,
                z: z + 0.027,
                n: 8,
                base: 0.532,
                h: 2.79,
                width: 1.339,
                height: 1.457,
                color: 0xac_55_3f,
                seed: building.seed + j * 0.117,
            });

            for (const row of [2, 6]) {
                buildElevation(builder, {
                    w: pitch * 0.5,
                    x: -2.42,
                    z: z + 0.042,
                    base: 0.499 + row * dy,
                    rows: 1,
                    h: dy,
                    width: 1.316,
                    height: 1.512,
                    n: 4,
                    color: row === 2 ? 0xa6_4c_40 : 0xb3_4a_40,
                    kind: wallStyle.panel,
                    seed: 0.146 + j * 0.131,
                });
            }

            let x0;

            if (j === 4) {
                x0 = 10.14;
            } else {
                x0 = j === 0 ? -10.149 : 7.748;
            }

            buildTowerCurtainWall(builder, x0, z + 0.073, 6.703, 1.241, 3.242, dy, 8, {
                n: 8,
                cut: 0.637,
                tones: [[8, 0xe8_a6_30]],
                rail: 0xe8_c8_6d,
                seed: 0.654 + j * 0.135,
            });

            level(243);

            for (let k = 0; k < 4; k++) {
                buildCondenser(
                    builder,
                    -5.058 + 3.281 * (k % 3),
                    6.395 + 2.982 * ((3 * j + 2 * k) % 7),
                    z + 0.132,
                );
            }

            level();

            if (j === 0 || j === 4) {
                buildRainPipe(builder, j === 0 ? 13.089 : -13.044, 27.383, z + 0.159);
            }
        });

        pose(x, 0, 0, PI, () => {
            buildElevation(builder, {
                w: pitch,
                z,
                rows: 9,
                n: 8,
                h: dy,
                base: 0.512,
                width: 1.352,
                height: 1.536,
                color: 0xe6_d7_bd,
                kind: wallStyle.panel,
                seed: building.seed + j * 0.076,
            });

            buildElevation(builder, {
                w: 3.422,
                z: z + 0.079,
                h: dy,
                rows: 9,
                base: 0.461,
                n: 1,
                width: 0.992,
                height: 1.339,
                color: 0xc2_b9_a2,
                seed: 0.137 + j * 0.321,
            });

            buildEntrance(builder, 0, z + 0.191, 0, {
                color: 0xab_54_3f,
                door: 0x56_47_38,
                index: j,
            });

            buildTowerCurtainWall(builder, -8.314, z + 0.045, 4.189, 1.066, 3.353, dy, 8, {
                n: 5,
                cut: 0.633,
                tones: [[8, 0xe8_b4_4d]],
                seed: building.seed + j * 0.142,
            });
        });
    }

    addAddressPlate(builder, 'Калининградская', '4', w * 0.5 - 0.872, 2.733, z + 0.174);
    buildTowerRoof(builder, w, d, top - 0.312, building.seed);
};

export const registerArzhakovaStopShops = block => {
    block(50, discount, half, 1154);
    block(2891, automobile, half, 1126);
    block(2871, yellowHouse, PI, 1793);
};
