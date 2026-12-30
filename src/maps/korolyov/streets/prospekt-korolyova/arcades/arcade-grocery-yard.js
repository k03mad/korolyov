import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
    buildChainLetters,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {addRetailPhoto} from '../../../../../city/shops/retail-photos.js';
import {buildFlowerPot} from '../../../../../city/shops/summer-terrace.js';
import {buildShopEntranceSteps} from '../../../buildings/shops/storefronts.js';
import {
    STEPPED_BLOCK_BASE_HEIGHT,
    steppedBlockPlanters,
} from '../residential/stepped-blocks-plan.js';

const {PI} = Math;
const green = 0x11_66_39;
const ivory = 0xf2_f1_e9;
const iron = 0x35_36_39;
const tin = 0xb3_b6_b5;
const wine = 0xac_24_2b;
const dark = 0x31_2c_29;
const smoke = 0x89_87_86;
const blue = 0x15_52_93;

// the entrance and the grocery sign on the avenue are on different sides of one shop
const fascia = (builder, w, depth = 0.493) => {
    const {box, metal} = builder;
    box(metal, green, 0, 3.719, depth * 0.5, w + 0.08, 1.796, depth);
    box(metal, iron, 0, 4.637, depth * 0.5, w + 0.138, 0.116, depth + 0.106);
    box(metal, 0x35_40_37, 0, 2.833, depth * 0.5, w + 0.12, 0.091, depth + 0.05);
    builder.level(195);
    const n = Math.ceil(w / 1.003);

    for (let i = 1; i < n; i++) {
        box(metal, 0x0b_50_24, (i / n - 0.5) * w, 3.725, depth + 0.002, 0.014, 1.742, 0.011);
    }

    builder.level();
};

const groceryDoor = builder => {
    const {box, metal} = builder;
    const w = 11.724;

    builder.pose(-110.117, 0, 32.576, PI * 0.5, () => {
        buildCladding(builder, 0, 0.112, w, -1.47, 2.973, 0xa7_a6_a4, 1.089, 0.524);
        fascia(builder, w, 2.211);
        buildChainLetters(builder, 'five', -0.595, 3.709, 2.273, 9.961, 1.631);
        box(metal, 0xb6_b8_b5, 0, 2.407, 1.074, w, 0.885, 2.172);
        box(metal, iron, 0, 1.973, 1.076, w, 0.063, 2.211);
        buildShutter(builder, -4.238, 0.154, 2.796, -1.235, 3.148, 0xc3_c3_bd, true);

        buildShopBay(builder, 1.449, 0.224, 7.618, -1.137, 3.103, {
            n: 8,
            door: 2,
            leaves: 2,
            id: 16,
            frame: tin,
            transom: 2.537,
            depth: 3.913,
            sill: 0.027,
        });

        for (const s of [-1, 1]) {
            const x = 0.501 + s * 0.973;
            box(metal, 0x82_8e_91, x, 0.11, 0.455, 0.072, 2.451, 0.154);
            box(metal, 0x25_84_3e, x, -0.021, 0.546, 1.814, 0.098, 0.053);
        }

        for (const u of [-2.734, 0.33, 3.718]) {
            box(builder.concrete, 0xa9_a6_a3, u, -0.996, 1.815, 0.428, 0.706, 0.399);
            builder.drum(metal, tin, u, 0.598, 1.815, 0.082, 2.701, 0.082, 9);
            box(metal, 0x95_94_94, u, -0.661, 1.815, 0.366, 0.075, 0.36);
        }

        buildEntryLights(builder, 0, 1.947, 1.066, w, 4);
        builder.drum(metal, iron, -2.564, -0.802, 0.659, 0.202, 0.782, 0.182);
        box(metal, iron, 1.054, -1.158, 1.215, 3.77, 0.061, 1.521);
    });

    // grey flared corner with horizontal joints, capped by the continuous green sign
    const a = -110.117;
    const b = -103.978;
    const z = 26.714;
    const v = 20.253;

    buildGlassRoof(
        builder,
        [
            [a, z],
            [b, v],
            [b, z],
        ],
        STEPPED_BLOCK_BASE_HEIGHT,
        0.126,
        iron,
        0x59_56_55,
    );

    const width = Math.hypot(a - b, z - v);

    builder.pose((a + b) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, a - b), () => {
        const tilt = 0.118;
        box(metal, 0xa5_aa_a9, 0, 1.235, 0.06, width + 0.046, 6.021, 0.182);
        const n = 7;

        builder.pose(
            0,
            0.841,
            0.412,
            0,
            () => {
                buildCladding(
                    builder,
                    0,
                    0,
                    width,
                    -2.272,
                    2.266,
                    0xb4_b9_bd,
                    width / n,
                    0.456,
                    0x72_78_7c,
                );
            },
            1,
            -tilt,
        );

        for (const s of [-1, 1]) {
            box(metal, 0xa3_a5_a6, s * width * 0.5, 0.763, 0.303, 0.188, 4.634, 0.727);
        }

        fascia(builder, width + 0.543, 0.692);
        const logo = builder.letters('Я Маркет');
        box(metal, 0xbf_20_1c, 2.192, 3.72, 0.734, 0.519, 0.487, 0.074);
        builder.panel(logo, ivory, 3.134, 3.712, 0.813, 2.374, 0.438);
        builder.pose(width * 0.5, 0, 0, -0.806, () => fascia(builder, 1.833, 1.018));
    });
};

const sideShops = (builder, sign) => {
    const {box, metal} = builder;

    builder.pose(-110.117, 0, 38.438, PI, () => {
        const floor = -0.29;
        buildCladding(builder, 6.113, 0.081, 12.226, -1.694, 4.613, 0x94_8f_88, 1.431, 0.687);

        buildShopBay(builder, 2.094, 0.139, 3.929, floor, 3.117, {
            n: 4,
            door: 1,
            leaves: 2,
            id: 12,
            frame: ivory,
            depth: 2.61,
        });

        buildShopEntranceSteps(builder, 2.589, floor, 4.593, 0.935, 6, {
            ramp: 6.115,
            porch: 1.524,
            guard: true,
        });

        box(metal, ivory, 2.88, 3.738, 0.761, 5.746, 1.716, 1.533);
        sign(38, 3.153, 3.762, 1.56, 5.008, 1.537, 0.022);
        buildEntryLights(builder, 2.863, 2.891, 0.953, 4.997, 3);

        const wings = [
            [4.138, 0.231],
            [5.289, 1.076],
            [6.457, 1.455],
            [10.749, 1.455],
            [11.728, 1.106],
        ];

        for (let i = 1; i < wings.length; i++) {
            const [x, z] = wings[i - 1],
                [u, v] = wings[i],
                w = Math.hypot(u - x, v - z);

            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
                box(builder.concrete, 0x90_90_8a, 0, -0.874, -0.41, w + 0.202, 1.487, 0.842);

                buildShopBay(builder, 0, 0.076, w - 0.029, floor + 0.093, 3.126, {
                    n: Math.ceil(w / 1.324),
                    id: 12,
                    frame: ivory,
                    sill: 0.136,
                    depth: 1.827,
                });

                box(metal, ivory, 0, 3.747, -0.153, w + 0.221, 1.755, 0.886);

                if (i === 3) {
                    buildChannelLetters(
                        builder,
                        'ОРТОПЕДИЧЕСКАЯ ОБУВЬ',
                        0,
                        4.032,
                        0.312,
                        w - 0.092,
                        0.327,
                        green,
                        iron,
                        0.067,
                    );

                    buildChannelLetters(
                        builder,
                        'ДЛЯ ДЕТЕЙ И ВЗРОСЛЫХ',
                        0,
                        3.456,
                        0.312,
                        w - 0.176,
                        0.29,
                        green,
                        iron,
                        0.061,
                    );
                }
            });
        }

        buildGlassRoof(
            builder,
            [[4.138, -0.036], [13.492, -0.036], ...wings.toReversed()],
            4.691,
            0.084,
        );

        for (const x of [6.894, 8.314, 9.581]) {
            box(metal, 0xe9_e6_d9, x, 0.893, 1.59, 1.024, 0.06, 0.147);
            box(metal, 0xd1_da_d2, x, 1.618, 1.589, 1.024, 0.05, 0.143);

            for (let j = 0; j < 2; j++) {
                box(
                    metal,
                    j ? 0xb3_80_69 : 0x45_49_54,
                    x + 0.148 * j,
                    0.987 + 0.726 * j,
                    1.635,
                    0.505,
                    0.161,
                    0.112,
                );
            }
        }

        builder.pose(13.345, 0, 0.808, -0.255, () => {
            const w = 3.472;
            box(metal, 0xb5_20_2b, 0, 3.768, -0.288, w, 1.701, 1.192);

            for (const [i, t] of [...'ШАРЫ'].entries()) {
                buildChannelLetters(
                    builder,
                    t,
                    -1.266 + i * 0.843,
                    3.982,
                    0.351,
                    0.732,
                    0.839,
                    [0x41_7c_d3, 0x58_ab_5e, 0xe6_78_39, 0xff_db_14][i],
                    0x59_21_28,
                    0.058,
                );
            }

            buildChannelLetters(
                builder,
                'ВСЁ ДЛЯ ПРАЗДНИКА',
                0,
                3.274,
                0.346,
                3.066,
                0.242,
                ivory,
                0x8c_28_24,
                0.05,
            );

            buildShopBay(builder, 0, 0.12, w, floor, 3.171, {
                n: 3,
                id: 14,
                door: 2,
                frame: ivory,
                transom: 2.369,
                sill: 0.09,
            });

            addRetailPhoto(builder, 1, -0.619, 1.113, 0.143, 2.219, 2.214, 0.04, 0.961, 0xdd_de_df);
        });

        buildCladding(
            builder,
            22.559,
            0.081,
            14.924,
            -1.676,
            4.643,
            smoke,
            1.207,
            1.417,
            0x73_6f_6f,
        );

        const door = 18.487;
        box(metal, smoke, 15.151, 1.551, 0.15, 0.187, 6.042, 0.415);
        box(metal, 0x49_46_47, door, 0.868, 0.184, 2.239, 2.565, 0.128);

        buildShopBay(builder, door, 0.272, 1.991, -0.432, 2.453, {
            n: 2,
            id: 15,
            frame: ivory,
            door: 0,
            leaves: 2,
            sill: 0.046,
            transom: 2.027,
        });

        box(metal, ivory, door + 1.031, 0.843, 0.836, 0.089, 2.386, 1.038, 0);
        buildStoop(builder, door, 0.198, 3.718, -0.413, 6, 0.167, 1.188, true);
        box(builder.concrete, 0x95_92_8e, 15.863, -1.002, 0.826, 1.641, 1.185, 1.525);
        box(metal, tin, 22.694, 4.009, 0.266, 11.917, 1.23, 0.54);

        buildChannelLetters(
            builder,
            'ВСЁ ДЛЯ ДОМА',
            18.973,
            4.026,
            0.556,
            3.082,
            0.297,
            0xfe_d3_2a,
            0x72_33_25,
            0.085,
        );

        buildChannelLetters(
            builder,
            'СМЕШНЫЕ ЦЕНЫ',
            24.222,
            4.014,
            0.553,
            6.42,
            0.563,
            0xfe_d3_2a,
            0x72_33_25,
            0.109,
        );

        sign(37, door, 2.746, 0.207, 2.214, 0.917);
        buildAirConditioner(builder, 27.505, 2.784, 0.261);
        box(metal, 0x52_56_58, 23.431, 2.594, 0.149, 2.585, 1.111, 0.088);

        for (let j = 0; j < 2; j++) {
            buildChannelLetters(
                builder,
                j ? 'НИЗКИЕ ЦЕНЫ' : 'ОДЕЖДА ОБУВЬ',
                23.431,
                2.813 - j * 0.419,
                0.207,
                2.462,
                0.244,
                0xff_d3_51,
                iron,
                0.033,
            );
        }

        buildEntryLights(builder, 23.213, 3.425, 0.463, 9.915, 4);
    });
};

const grill = (builder, sign) => {
    const {box, metal} = builder;

    builder.pose(-91.8985, 0, 20.253, PI, () => {
        const w = 24.159;
        buildCladding(builder, 0, 0.142, w, -1.487, 2.962, 0x31_29_27, 1.4, 0.829);
        fascia(builder, w, 0.522);
        buildChainLetters(builder, 'five', 0.205, 3.713, 0.618, 10.944, 1.536);
        box(metal, dark, 0, 2.411, 0.531, w + 0.156, 0.775, 1.121);

        for (const y of [2.088, 2.785]) {
            box(metal, 0xae_90_81, 0, y, 1.116, w + 0.196, 0.041, 0.086);
        }

        buildChannelLetters(
            builder,
            'ШАУРМА ШАШЛЫК',
            -6.306,
            2.432,
            1.143,
            6.617,
            0.444,
            0xff_67_5c,
            0x72_1b_17,
            0.098,
        );

        sign(36, 1.388, 2.42, 1.156, 2.956, 0.603, 0.029);

        for (let i = 0; i < 27; i++) {
            builder.drum(
                builder.lamp,
                builder.light(0xff_e6_b7),
                11.582 - i * 0.888,
                2.002,
                0.867,
                0.054,
                0.099,
                0.063,
                6,
            );
        }

        buildShopBay(builder, -6.386, 0.174, 10.921, -0.912, 2.877, {
            n: 7,
            door: 0,
            id: 0,
            frame: iron,
            sill: 0.18,
        });

        buildShopBay(builder, 5.459, 0.185, 12.376, -0.977, 2.938, {
            n: 9,
            door: 0,
            id: 4,
            frame: iron,
            sill: 0.096,
        });

        for (let j = 0; j < 2; j++) {
            const x = 6.028 + j * 1.368;
            addRetailPhoto(builder, 2 + j, x, 0.637, 0.225, 1.233, 1.266, 0.117, 0.928, 0xef_d5_c1);
            box(metal, 0x98_1e_17, x, -0.235, 0.235, 1.237, 0.275, 0.093);
        }

        for (let j = 0; j < 6; j++) {
            const x = 1.617 + j * 1.657;
            box(metal, 0xa8_76_59, x, -0.147, 0.632, 1.01, 0.087, 0.778);
            box(metal, iron, x, -0.543, 0.632, 0.075, 0.787, 0.085);
        }

        {
            const mid = -6.029,
                width = 10.286;

            box(metal, 0x60_38_29, mid, 1.724, 1.861, width, 0.157, 3.545, 0, 0.135);

            for (let i = 0; i < 6; i++) {
                const x = mid + width * ((i + 0.095) / 5.19 - 0.5);
                box(metal, 0x36_71_5b, x, 0.333, 3.486, 0.074, 2.451, 0.086);

                if (i === 0 || i === 5) {
                    buildFlowerPot(builder, x, 3.417, -0.945, PI * 0.5, 1.041, 0xa2_5c_36);
                }

                if (i > 0 && i < 5) {
                    buildFlowerPot(builder, x, 3.428, 0.894, 0, 0.428, 0x67_3d_2a);
                }
            }

            box(metal, 0x93_65_45, mid, 1.499, 3.556, width, 0.193, 0.18);
        }
    });
};

const dairy = (builder, sign) => {
    const {box, metal} = builder;

    builder.pose(-66.428, 0, 20.253, PI, () => {
        const floor = -0.218;
        buildCladding(builder, 6.695, 0.118, 13.391, -1.18, 4.654, ivory);

        for (const [x, w, id] of [
            [4.087, 8.174, 18],
            [10.103, 3.857, 6],
        ]) {
            buildShopBay(builder, x, 0.146, w, floor, 3.713, {
                n: id === 6 ? 4 : 8,
                door: id === 6 ? 1 : 0,
                frame: ivory,
                leaves: id === 6 ? 2 : 1,
                transom: 2.57,
                id,
                sill: 0.079,
            });

            box(metal, wine, x, 3.998, 0.311, w - 0.075, 0.857, 0.52);
            sign(id === 6 ? 23 : 20, x, 4, 0.593, w - 0.177, 0.78, 0.024);
        }

        buildShopEntranceSteps(builder, 1.432, floor, 2.362, 0.56, 4, {
            guard: true,
            ramp: 6.94,
            porch: 1.174,
        });

        buildStoop(builder, 10.101, 0.289, 3.606, floor, 4, 0.148, 1.118, true);
        buildCladding(builder, 12.734, 0.511, 1.312, -0.951, 4.587, blue);
        box(metal, 0x3e_45_43, 12.778, 1.66, 0.606, 0.826, 1.062, 0.133);
        sign(23, 12.778, 1.676, 0.69, 0.708, 0.319, 0.025);
    });
};

export const buildArcadeGroceryYard = (builder, sign) => {
    groceryDoor(builder);
    sideShops(builder, sign);
    grill(builder, sign);
    dairy(builder, sign);

    for (const [x, z, w, d, a] of steppedBlockPlanters) {
        const y = builder.ground(x, z);

        builder.pose(x, y, z, a, () => {
            builder.box(builder.matte, 0x73_58_45, 0, 0.052, 0, w, 0.195, d);

            for (const s of [-1, 1]) {
                builder.box(
                    builder.concrete,
                    0x89_8d_88,
                    0,
                    0.061,
                    d * 0.5 * s,
                    w + 0.169,
                    0.271,
                    0.157,
                );

                builder.box(builder.concrete, 0x89_8d_88, w * 0.5 * s, 0.061, 0, 0.161, 0.271, d);
            }
        });
    }

    for (const [i, c] of [
        0x1f_84_48, 0xe1_bd_25, 0x69_a2_39, 0x1c_80_43, 0x1c_80_43, 0xf6_d4_3b,
    ].entries()) {
        builder.box(
            builder.metal,
            c,
            -29.417 + i * 1.241,
            3.944,
            6.812,
            i === 1 || i === 4 ? 0.368 : 0.931,
            0.867,
            0.115,
        );
    }
};
