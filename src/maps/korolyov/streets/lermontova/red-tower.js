import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerWindows,
    buildTowerPier,
    buildTowerCurtainWall,
    buildRoofLedge,
    buildFireBalconies,
    buildZigzagFacade,
    ASH,
    WHITE,
    STEEL,
    buildStreetPoles,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    RED_TOWER_LONG_SIDE,
    RED_TOWER_ROOF_HEIGHT,
    RED_TOWER_WEST,
    RED_TOWER_EAST,
    RED_TOWER_PORTICO,
    redTowerCanopies,
    redTowerBollards,
} from './red-and-blue-towers-plan.js';

const {PI} = Math;
const vermilion = 0xee_3f_27;
const ochre = 0xcb_9e_7d;
const umber = 0x92_6b_57;
const cream = 0xe6_e1_d7;
const plum = 0x77_60_5f;
const red = 0xdb_34_26;
const graphite = 0x32_33_36;
const h = 3.012;
const base = 0.739;
const N = 25;
const cap = base + N * h;
const outer = 0.997;
const inner = 1.739;
const next = 15.586;
const lip = 12.666;
const middle = 5.994;
const tint = 0xaf_a8_a2;

const glazing = (builder, seed, rear) => {
    const count = lip - middle;
    const stand = (next + lip) * 0.5;

    const plain = [
        [3, vermilion],
        [23, WHITE],
        [25, ASH],
    ];

    for (const s of [-1, 1]) {
        const x = s * (next + RED_TOWER_LONG_SIDE) * 0.5;

        buildTowerWindows(
            builder,
            x,
            0,
            RED_TOWER_LONG_SIDE - next,
            base,
            h,
            3,
            vermilion,
            1.756,
            1.629,
            1,
            seed + s * 0.471,
        );

        const tones = [
            [1, WHITE],
            [5, ochre],
            [9, WHITE],
            [14, ochre],
            [18, WHITE],
            [22, ASH],
        ];

        buildTowerCurtainWall(
            builder,
            x,
            outer,
            RED_TOWER_LONG_SIDE - next,
            outer,
            base + 3 * h,
            h,
            N - 3,
            {tones, n: 4, cut: 0.622, seed: seed + s},
        );

        buildTowerPier(builder, s * stand, 0, next - lip, base, h, N, plain, 1.534, 1, 0.627 + s);
        const m = s * (lip + middle) * 0.5;

        buildTowerWindows(
            builder,
            m,
            0,
            count,
            base,
            h,
            1,
            rear ? vermilion : plum,
            1.716,
            1.59,
            2,
            seed + 0.411 * s,
        );

        buildTowerCurtainWall(builder, m, inner, count, inner, base + h, h, N - 1, {
            n: 8,
            cut: 0.581,
            tones: [
                [2, tint],
                [22, cream],
                [24, ASH],
            ],
            seed: 0.191 + s * 0.432,
        });

        builder.box(builder.metal, 0x64_57_5b, m, cap - 0.691, inner + 0.035, count, 0.05, 0.083);

        buildRoofLedge(
            builder,
            m - count * 0.5,
            m + count * 0.5,
            -0.047,
            inner + 0.035,
            cap + 0.054,
            RED_TOWER_ROOF_HEIGHT - cap + 0.327,
            WHITE,
            false,
        );

        buildRoofLedge(
            builder,
            x - (RED_TOWER_LONG_SIDE - next) * 0.5,
            x + (RED_TOWER_LONG_SIDE - next) * 0.5,
            0,
            outer,
            cap + 0.054,
            RED_TOWER_ROOF_HEIGHT - cap - 0.041,
            ASH,
            false,
        );

        builder.level(255);

        for (let i = 3; i < 21; i += 7) {
            buildCondenser(builder, s * stand, base + h * i + 0.453, 0.164, s, 0.788);
        }

        builder.level();
    }
};

const avenue = builder => {
    const window = 1.994;
    const packed = 1.365;
    const x = window + packed;

    for (let i = -1; i <= 1; i++) {
        const u = i * x;
        buildTowerWindows(builder, u, 0, window, base, h, 3, vermilion, 1.78, 1.563, 1, 0.573 + i);

        buildTowerWindows(
            builder,
            u,
            0,
            window,
            base + 3 * h,
            h,
            21,
            WHITE,
            1.78,
            1.563,
            1,
            0.853 + i,
        );

        buildTowerWindows(
            builder,
            u,
            0,
            window,
            base + 24 * h,
            h,
            1,
            ASH,
            1.78,
            1.563,
            1,
            0.191 + i,
        );

        if (i === 1) {
            buildCondenser(builder, u, base + 4 * h + 0.376, 0.118);
        }
    }

    for (const s of [-1, 1]) {
        const avenueX = (window + packed) * 0.5;

        const stripe = (u, w, offset) => {
            for (let i = 0; i < 25; i++) {
                let color;

                if (i < 3) {
                    color = vermilion;
                } else if (i > 22) {
                    color = ASH;
                } else {
                    color = (i + offset) % 3 === 0 ? ochre : red;
                }

                buildTowerWindows(builder, s * u, 0, w, base + h * i, h, 1, color);
            }
        };

        stripe(avenueX, packed, s === 1 ? 1 : 0);
        const u = window * 1.5 + packed;

        buildTowerWindows(
            builder,
            s * (middle + u) * 0.5,
            0,
            middle - u,
            base,
            h,
            N,
            WHITE,
            1.152,
            1.524,
            1,
            0.297 + s,
        );

        for (let i = 0; i < 3; i++) {
            buildTowerWindows(
                builder,
                s * (middle + u) * 0.5,
                0.018,
                middle - u,
                base + h * i,
                h,
                1,
                vermilion,
                1.152,
                1.524,
                1,
                0.784 + s,
            );
        }
    }

    for (const s of [-1, 1]) {
        buildRainPipe(builder, s * middle, cap, 0.151);
    }
};

const streetDoors = builder => {
    const {box, metal, lamp, light} = builder;

    for (const [a, z, b] of redTowerCanopies) {
        const u = -(a + b) * 0.5;
        const y = 3.172;
        const depth = RED_TOWER_WEST - z;
        box(metal, 0x90_6a_54, u, y + 0.573, depth * 0.5, b - a, 1.158, depth);
        box(metal, 0x71_57_51, u, y + 0.034, depth * 0.5, b - a + 0.022, 0.114, depth + 0.029);
        box(metal, STEEL, u, y + 1.128, depth * 0.5, b - a + 0.057, 0.082, depth + 0.079);

        for (let i = a + 1.167; i < b - 0.338; i += 2.423) {
            box(lamp, light(0xff_ed_ce), -i, y - 0.073, 1.836, 0.469, 0.074, 0.311);
        }
    }

    for (const x of [-18.485, -13.476, 1.908, 6.462, 11.02, 16.341, 19.149]) {
        const z = (x > 15 ? -11.837 : -11.649) - RED_TOWER_WEST;
        builder.drum(metal, STEEL, -x, 1.537, -z, 0.075, 3.407);
        builder.drum(metal, graphite, -x, 0.211, -z, 0.129, 0.421);
    }

    const shop = (x, num, id) => {
        const y = 0.381;
        box(builder.matte, 0x92_74_5f, x, 1.853, 0.237, 4.412, 3.146, 0.422);
        box(builder.matte, tint, x, 0.17, 1.425, 4.36, 0.404, 2.658);

        for (let i = 0; i < 2; i++) {
            box(
                builder.granite,
                STEEL,
                x,
                0.115 - i * 0.053,
                2.919 + i * 0.289,
                4.474,
                0.237 - 0.101 * i,
                0.299,
            );
        }

        if (num) {
            box(metal, 0x84_85_82, x + 1.009, 1.616, 0.548, 1.396, 2.831, 0.108);
            box(builder.glass, 0x28_48_35, x + 1.009, 1.657, 0.608, 1.294, 2.577, 0.111);
            buildRecessedEntry(builder, x + 1.009, y, 0.696, 1.231, 2.574, 0x30_54_3c, 1);
            box(metal, 0xab_48_86, x + 1.919, 1.923, 0.547, 0.337, 0.427, 0.167);
            builder.panel(builder.letters('WB'), 0xf8_eb_eb, x + 1.919, 1.94, 0.639, 0.282, 0.115);
            box(metal, 0x81_84_82, x - 2.833, 0.217, 1.947, 3.242, 0.266, 1.247, 0, 0, 0.101);

            for (const z of [1.381, 2.538]) {
                for (let i = 0; i < 5; i++) {
                    const a = x - 4.311 + i * 0.839;
                    const shopBase = 0.055 + 0.077 * i;
                    builder.drum(metal, STEEL, a, shopBase + 0.433, z, 0.021, 0.866, 0.02, 6);

                    if (i > 0) {
                        for (const height of [0.163, 0.733, 0.876]) {
                            builder.rod(
                                metal,
                                STEEL,
                                [a - 0.839, shopBase + height - 0.077, z],
                                [a, shopBase + height, z],
                                0.033,
                            );
                        }
                    }
                }
            }
        }

        for (const s of [-1, 1]) {
            if (num && s > 0) {
                continue;
            }

            const u = x + s * 1.009;
            buildShopInterior(builder, id, u, 1.659, 0.47, 1.834, 2.517, 0, 0, 1.842);

            if (s > 0) {
                buildRecessedEntry(builder, u, y, 0.511, 1.716, 2.531, 0xb7_b4_ad);
            } else {
                box(metal, 0xb9_af_a2, u, 1.735, 0.533, 0.053, 2.644, 0.103);

                for (const z of [0.411, 2.909]) {
                    box(metal, 0xb0_a8_99, u, z, 0.533, 1.86, 0.057, 0.091);
                }
            }
        }

        if (num) {
            box(metal, 0x65_46_43, x, 3.675, 3.815, 5.831, 0.861, 0.223);
            buildChannelLetters(builder, 'WB', x - 1.651, 3.733, 3.957, 0.971, 0.497, 0xe7_d9_ff);

            buildChannelLetters(
                builder,
                'ПЕРСПЕКТИВА+',
                x + 0.956,
                3.806,
                3.957,
                2.733,
                0.226,
                0xf5_eb_df,
            );

            buildChannelLetters(
                builder,
                'АГЕНТСТВО',
                x + 0.891,
                3.558,
                3.957,
                1.68,
                0.105,
                0xde_da_cc,
            );
        } else {
            box(metal, 0x76_57_5a, -2.899, 3.757, 3.709, 5.295, 1.389, 0.246);

            buildChannelLetters(
                builder,
                'OZON',
                -1.826,
                3.834,
                3.86,
                2.087,
                0.41,
                0xee_d8_fa,
                0x73_45_72,
                0.068,
            );

            buildChannelLetters(
                builder,
                'ОКНА',
                -4.223,
                3.987,
                3.865,
                1.699,
                0.297,
                0xed_ee_ee,
                0x52_48_40,
                0.068,
            );

            buildChannelLetters(
                builder,
                'ДВЕРИ',
                -4.236,
                3.511,
                3.866,
                1.677,
                0.286,
                0xef_e3_d8,
                0x4e_41_43,
                0.068,
            );
        }
    };

    shop(-9.224, 0, 15);
    shop(16.433, 1, 6);
    addAddressPlate(builder, 'улица Лермонтова', '10к1', -0.891, 4.91, 0.197);
};

const entrance = builder => {
    const {box, matte, metal, level} = builder;
    const w = 10.758;
    const d = RED_TOWER_PORTICO - RED_TOWER_EAST;
    const sides = [-1, 1];
    box(matte, vermilion, 0, cap * 0.5, 0.794, 5.984, cap, 1.647);
    buildTowerWindows(builder, 0, 1.633, 5.996, base, h, N, vermilion);

    for (const s of sides) {
        buildTowerWindows(
            builder,
            s * (middle + 3) * 0.5,
            0.018,
            middle - 3,
            base,
            h,
            N,
            umber,
            1.872,
            1.638,
            1,
            0.318 + s,
        );
    }

    buildFireBalconies(builder, 0, 1.655, 5.826, 1.951, base + 2 * h, h, 23, red, cream);
    box(matte, 0xb6_32_1f, 0, cap + 0.361, 1.778, 5.98, 0.841, 3.562);
    box(metal, STEEL, 0, cap + 0.812, 1.773, 6.323, 0.111, 3.799);
    box(matte, plum, 0, 1.648, 1.226, 9.534, 3.669, 2.773);
    box(matte, 0xa7_83_6f, 0, 4.086, 1.932, w, 1.765, 3.873);
    box(metal, vermilion, 0.649, 4.221, 3.917, 8.843, 1.533, 0.41);
    box(metal, 0x4b_42_40, 0, 3.277, 1.973, w + 0.076, 0.159, d + 0.193);
    box(metal, 0x71_64_68, 0, 5.167, 1.973, w + 0.066, 0.307, d + 0.156);

    for (const side of sides) {
        const x = side * 2.663;
        box(builder.glass, 0x44_56_67, x, 1.584, 2.656, 1.687, 2.824, 0.092);
        buildRecessedEntry(builder, x, 0.206, 2.717, 1.694, 2.712, 0xc3_b7_a9);
        box(metal, STEEL, side * 1.221, 1.724, 3.771, 0.168, 3.126, 0.21);
        box(metal, STEEL, side * 4.631, 1.724, 3.692, 0.215, 3.147, 0.274);
        box(builder.lamp, builder.light(0xff_eb_c3), x, 3.179, 3.159, 0.648, 0.051, 0.231);

        for (let j = 1; j < 5; j++) {
            buildCondenser(builder, side * 5.753, h * j - 0.031, 0.207, side, 0.771);
        }
    }

    box(matte, tint, 0, 0.083, 2.511, w, 0.225, 3.224);
    box(metal, 0x78_61_5a, -1.087, 2.147, 2.711, 0.494, 0.795, 0.12);
    level(211);

    for (let i = 1; i < 15; i++) {
        box(metal, 0xb5_2c_22, -3.817 + i * 0.593, 4.239, 4.142, 0.014, 1.536, 0.027);
    }

    for (let i = 0; i < 6; i++) {
        box(metal, graphite, -4.702 + i * 0.225, 0.467, 4.073, 0.046, 0.621, 0.421);
    }

    box(metal, graphite, -4.136, 0.772, 4.073, 1.193, 0.064, 0.392);
    level();
};

export const buildLermontova10K1 = builder => {
    const {box, pose, matte} = builder;
    buildStreetPoles(builder, redTowerBollards, 0.681);

    const d = RED_TOWER_EAST - RED_TOWER_WEST,
        z = (RED_TOWER_EAST + RED_TOWER_WEST) * 0.5;

    box(
        matte,
        0x83_56_50,
        0,
        cap * 0.5,
        z,
        RED_TOWER_LONG_SIDE * 2 - 0.148,
        cap - 0.056,
        d - 0.131,
    );

    box(builder.granite, 0x71_69_68, 0, 0.097, z, RED_TOWER_LONG_SIDE * 2, base * 2 - 0.171, d);

    buildRoofLedge(
        builder,
        -RED_TOWER_LONG_SIDE,
        RED_TOWER_LONG_SIDE,
        RED_TOWER_WEST,
        RED_TOWER_EAST,
        cap - 0.08,
        RED_TOWER_ROOF_HEIGHT - cap,
        ASH,
    );

    buildRoofLedge(
        builder,
        -5.474,
        6.121,
        RED_TOWER_WEST + 3.782,
        RED_TOWER_EAST - 1.777,
        RED_TOWER_ROOF_HEIGHT,
        2.581,
        0xaf_a3_91,
    );

    for (const s of [-1, 1]) {
        pose(s * RED_TOWER_LONG_SIDE, 0, z, -s * PI * 0.5, () =>
            buildZigzagFacade(builder, 0, d, 0.012, base, h, N, vermilion, red, ASH, 0.541),
        );

        pose(0, 0, s === 1 ? RED_TOWER_EAST : RED_TOWER_WEST, s === 1 ? 0 : PI, () => {
            glazing(builder, s * 0.165, s === 1);

            if (s === 1) {
                entrance(builder);
            } else {
                avenue(builder);
                streetDoors(builder);
            }
        });
    }
};
