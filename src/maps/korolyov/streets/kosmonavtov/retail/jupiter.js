import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildFascia,
    buildCurvedLabel,
    buildSteelRail,
    createLetterAtlas,
    buildMallWall,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildPyaterochkaLogo} from '../../suvorova/pyaterochka.js';

import {jupiterFacadeBays, jupiterFacadeRibs} from './jupiter-plan.js';

const {PI} = Math;
const silver = 0xd2_d4_d7;
const iron = 0x38_3b_42;
const steel = 0x93_97_9d;
const smoke = 0x6a_71_76;
const orange = 0xe5_57_24;
const white = 0xfb_f9_ed;
const gold = 0xf8_c3_39;
const plum = 0x99_2d_91;
const base = 1.542;
const top = 14.288;
const cap = 13.039;
const pitch = (cap - base) / 10;

const brands = [
    ['СТОМАТОЛОГИЯ', '233958', 'fafafa'],
    ['WB', 'a921a7', 'ffffff', '', 'bold 114px Arial'],
    ['ОДЕЖДА', 'ebeccc', 'ac1418', 'ДЛЯ ВСЕЙ СЕМЬИ'],
    ['К У Р Т К И    С У М К И', 'bd1812', 'ffffff'],
    ['П А Л Ь Т О    О Б У В Ь', 'bf1b19', 'ffffff'],
    ['1 ЭТАЖ', 'eee7db', 'bf2316', 'павильон 194'],
    ['ADA', '9d2115', 'f2bd34', '1 этаж  •  павильон 114', 'bold 89px Georgia'],
    ['РЕМОНТ', 'ebeae2', '194f8d', 'СОТОВЫХ ТЕЛЕФОНОВ'],
    ['СКУПКА', 'c8dfe3', '1865a8', 'НОУТБУКИ  •  СМАРТФОНЫ'],
    ['ПРОДАЖА', 'b9dbe5', '1867ad', 'АКСЕССУАРЫ И ЗАПЧАСТИ'],
    ['ФОТО', '219546', 'ffffff'],
    ['Kodak', 'f6b911', 'b43116'],
    ['CoralTravel', 'bec5cb', 'f6fafb', 'ТУРАГЕНТСТВО'],
    ['Пивная №1', 'c6c6c4', 'fffefd', 'СЕТЬ МАГАЗИНОВ'],
    ['1000 СОРТОВ', '35251e', 'f35134', '90  КРАНОВ'],
    ['АПТЕКА', '187585', 'ffffff'],
    ['ПЛАНЕТА', '226684', 'ffffff', 'ЗДОРОВЬЯ'],
    ['АРЕНДА   ПРОДАЖА', 'f6f1e7', 'c23826', 'ТОРГОВЫЕ ПЛОЩАДИ ОТ 80 М²'],
    ['ЮВЕЛИРНЫЙ', 'd0cfc9', 'fffefe', 'АУРУМ'],
    ['COFFEE', '271f19', 'f4ecd5'],
    ['СОЗВЕЗДИЕ', '98b5be', '054d62', 'СТОМАТОЛОГИЯ'],
    ['ЕРМОЛИНО', '92aeba', 'f3f6fa'],
];

const coral = (builder, x, y, z, size) => {
    const hues = [0xd9_36_28, 0xee_8d_0d, 0x6f_38_44, 0x12_8a_d0, 0x16_5b_9b];

    // the travel agency uses a striped sun
    for (let j = 0; j < 20; j++) {
        const t = (j + 0.5) / 10 - 1;

        builder.box(
            builder.lamp,
            builder.light(hues[Math.floor(j / 4)]),
            x,
            y - size * 0.5 * t,
            z,
            size * Math.sqrt(1 - t * t),
            size * 0.052,
            0.097,
        );
    }
};

const roundFront = (builder, k, show) => {
    const {pose, curve, length} = jupiterFacadeBays[k];
    const n = k === 3 ? 19 : 10;
    const path = curve(0, length, 0, n);
    buildFascia(builder, path, 0.536, 2.079, 0xb7_b6_ac, 0.19, builder.concrete);

    buildGlassRibbon(builder, path, base, cap, {
        n,
        rows: 10,
        unit: k === 3 ? 4 : 3,
        split: false,
        seed: k * 0.379 + 0.17,
    });

    buildFascia(builder, path, (top + cap) * 0.5, top - cap, silver, 0.193);

    for (const h of [base, cap, top - 0.041]) {
        buildFascia(builder, path, h, 0.068, 0xa0_a5_a9, 0.254);
    }

    for (const [x, z] of path) {
        builder.box(builder.metal, silver, x, (cap + base) * 0.5, z, 0.062, cap - base, 0.084);
    }

    const belt = (a, b, row, rows, tint) => {
        buildFascia(
            builder,
            curve(a, b, 0.055),
            base + (row + rows * 0.5) * pitch,
            rows * pitch,
            tint,
            0.045,
        );
    };

    const board = (index, a, b, row, rows = 1) => {
        show.curve(
            index,
            curve(a, b, 0.13, Math.ceil(b - a) + 1),
            base + (row + rows * 0.5) * pitch,
            pitch * rows - 0.032,
        );
    };

    const label = (title, a, b, shade, sz = 0.819) => {
        const mask = createLetterAtlas(builder, `jupiter${title}`, title, 'bold 111px Arial');
        buildCurvedLabel(builder, curve(a + 0.043, b + 0.043, 0.246), 13.547, sz, mask, iron);
        buildCurvedLabel(builder, curve(a, b, 0.319), 13.636, sz, mask, builder.light(shade));
    };

    if (k === 0) {
        belt(0, 8.739, 0, 1, plum);
        belt(0, 7.267, 1, 1, 0xd7_d5_d9);
        belt(8.739, 14.4, 0, 1, orange);
        board(0, 0.761, 8.759, 7);
        board(1, 2.976, 4.566, 1);
        board(2, 9.951, 12.137, 1, 2);

        for (let i = 0; i < 17; i++) {
            pose(builder, 0.327 + 0.404 * i, 0.142, () => {
                if (i < 7 || i > 10) {
                    builder.orb(
                        builder.matte,
                        [plum, 0x56_98_b2, 0xdb_86_63][i % 3],
                        0,
                        3.198 + 0.31 * Math.cos(i * 2),
                        0,
                        0.107,
                        0.099,
                        0.021,
                        7,
                    );
                }
            });
        }
    } else if (k === 1) {
        belt(0, 13.928, 0, 1, orange);
        board(3, 0.132, 13.815, 2);
        board(4, 0.132, 13.815, 1);
        board(5, 2.118, 4.668, 0);
        board(6, 7.122, 10.123, 0);
    } else if (k === 2) {
        label('МУЗЫКАЛЬНЫЕ', 0.237, 6.496, 0xd5_36_17, 0.721);
        label('ИНСТРУМЕНТЫ', 7.828, 13.623, 0xb5_1d_13, 0.731);

        for (let i = 0; i < 3; i++) {
            board(9 - i, 8.123, 13.815, i);
        }
    } else {
        belt(0.156, 13.874, 0, 1, orange);
        board(10, 6.187, 10.667, 1);
        board(11, 10.708, 12.256, 1);
        pose(builder, 6.076, 0.311, () => buildPyaterochkaLogo(builder, 0, 13.649, 0.031, 1.311));
        label('Пятёрочка', 6.847, 12.883, 0xd3_26_1b, 0.986);
        label('CoralTravel', 16.929, 23.631, 0xf5_f2_ea, 0.754);
        pose(builder, 16.319, 0.279, () => coral(builder, 0, 13.679, 0.016, 0.79));
    }

    builder.level(241);

    for (let i = 0; i <= n; i++) {
        pose(builder, (i * length) / n, 0.11, () => {
            builder.box(builder.metal, smoke, 0, 13.68, 0, 0.026, 1.186, 0.031);

            builder.box(
                builder.metal,
                0xd6_d6_d2,
                0,
                (cap + base) * 0.5,
                0.034,
                0.057,
                cap - base,
                0.042,
            );
        });
    }

    for (let i = 1; i < 10; i++) {
        buildFascia(builder, curve(0, length, 0.146, n), base + i * pitch, 0.042, silver, 0.034);
    }

    for (let i = 0; i < 4; i++) {
        buildFascia(builder, curve(0, length, 0.093, n), 0.188 + i * 0.364, 0.014, steel, 0.025);
    }

    if (k < 3) {
        pose(builder, k === 2 ? 6.723 : 11.087, 0.152, () => {
            builder.box(builder.metal, iron, 0, 0.859, 0, 1.259, 0.633, 0.041);

            for (let i = 0; i < 9; i++) {
                builder.box(
                    builder.metal,
                    steel,
                    (i - 4) * 0.142,
                    0.859,
                    0.04,
                    0.019,
                    0.626,
                    0.015,
                );
            }

            for (let i = 0; i < 4; i++) {
                builder.box(builder.metal, steel, 0, 0.594 + i * 0.172, 0.039, 1.289, 0.019, 0.019);
            }
        });
    }

    builder.level();
};

const stairs = (builder, x, z, w, central) => {
    const count = 9;
    const step = 0.174;
    const d = 0.332;
    const run = d * (count - 1);
    const rise = base;
    const tone = 0xb7_4d_37;
    builder.box(builder.granite, 0xb6_9b_87, x, 0.634, z - 1.024, w, 1.772, 2.418);
    builder.box(builder.metal, tone, x, rise - 0.053, z - 0.922, w + 0.044, 0.107, 1.927);

    for (let i = 0; i < count - 1; i++) {
        const h = rise - (i + 1) * step;

        builder.box(
            builder.concrete,
            0xa5_48_35,
            x,
            h * 0.5 - 0.122,
            z + (i + 0.5) * d,
            w,
            h + 0.215,
            d + 0.009,
        );

        builder.box(
            builder.matte,
            0xca_65_4a,
            x,
            h - 0.035,
            z + (i + 0.5) * d,
            w + 0.013,
            0.067,
            d + 0.013,
        );

        builder.box(
            builder.metal,
            0xad_81_72,
            x,
            h - 0.014,
            z + (i + 0.93) * d,
            w + 0.02,
            0.034,
            0.049,
        );
    }

    for (const u of [x - w * 0.5 + 0.114, x + (central ? -2.178 : 0.1), x + w * 0.5 - 0.117]) {
        buildSteelRail(builder, u, z, u, z + run, rise, rise - 8 * step, 0.94, 1.286, smoke);
        buildSteelRail(builder, u, z - 1.231, u, z, rise, rise, 0.94, 1.432, smoke);
    }

    if (!central) {
        for (const u of [x - w * 0.5 + 0.361, x - w * 0.5 + 0.862]) {
            builder.rod(
                builder.metal,
                silver,
                [u, rise + 0.016, z],
                [u, 0.097, z + run + 0.176],
                0.177,
                0.066,
            );
        }
    }
};

// silver, orange and white panels step round the corner to the chemist's vestibule
const westWing = (builder, show) => {
    builder.box(builder.metal, silver, -37.357, 6.897, 4.273, 4.824, 14.668, 18.783);
    builder.box(builder.metal, silver, -31.175, 6.857, 7.263, 7.792, 14.721, 7.412);

    for (const [x, w, shade] of [
        [-34.49, 0.764, orange],
        [-33.508, 1.139, silver],
        [-32.958, 0.221, orange],
        [-31.004, 0.313, orange],
        [-29.305, 0.267, orange],
    ]) {
        builder.box(builder.metal, shade, x, 3.719, 11.021, w, 7.514, 0.116);
        builder.box(builder.metal, shade, x + 1.762, 10.996, 11.027, w, 6.545, 0.117);
        builder.box(builder.metal, shade, x + 0.873, 7.546, 11.032, 1.75 + w, w, 0.118);
    }

    buildCladding(builder, -37.407, 13.686, 4.831, 0.131, top, silver, 1.141, 1.194);

    buildGlassRibbon(
        builder,
        [
            [-38.401, 13.728],
            [-36.578, 13.729],
        ],
        4.425,
        13.301,
        {n: 2, rows: 7, unit: 2, blue: true, split: false},
    );

    for (const [x, y] of [
        [-31.496, 7.653],
        [-31.451, 11.346],
    ]) {
        buildGlassRibbon(
            builder,
            [
                [x - 0.71, 11.144],
                [x + 0.71, 11.144],
            ],
            y - 0.592,
            y + 0.593,
            {n: 2, rows: 1, split: false},
        );
    }

    builder.box(builder.metal, silver, -31.236, 6.057, 11.191, 7.423, 1.171, 0.244);

    for (let i = 1; i <= 11; i++) {
        builder.box(builder.metal, smoke, -31.315, 1.19 * i, 11.126, 7.477, 0.024, 0.021);
    }

    show(13, -29.686, 6.045, 11.365, 3.718, 0.861);
    show(14, -29.131, 3.062, 11.297, 1.761, 2.669);
    show(16, -33.818, 6.065, 11.364, 2.239, 0.79);

    buildChannelLetters(
        builder,
        'ЛОМБАРД',
        -31.287,
        12.842,
        11.147,
        4.872,
        0.674,
        gold,
        iron,
        0.177,
    );

    buildChannelLetters(
        builder,
        'OZON',
        -31.22,
        9.79,
        11.191,
        2.809,
        0.434,
        white,
        0x0b_64_b4,
        0.196,
    );

    builder.box(builder.metal, 0x28_6a_b3, -31.22, 9.79, 11.159, 3.041, 0.56, 0.117);

    builder.pose(-34.908, 0, 12.177, -PI * 0.5, () => {
        show(15, 0, 6.071, 0.102, 2.677, 0.842);

        for (const s of [-1, 1]) {
            builder.box(
                builder.lamp,
                builder.light(0x1a_a0_a8),
                1.857,
                6.061,
                0.132 + s * 0.01,
                s > 0 ? 0.679 : 0.299,
                s > 0 ? 0.272 : 0.681,
                0.257,
            );
        }
    });

    for (const x of [-34.222, -31.351]) {
        builder.box(builder.metal, x < -33 ? iron : orange, x, 2.857, 11.169, 1.674, 2.731, 0.226);

        buildShopBay(builder, x, 11.299, 1.386, base, 2.448, {
            n: 2,
            id: x < -33 ? 2 : 22,
            door: 0,
            frame: iron,
            sill: 0.075,
        });
    }

    stairs(builder, -31.557, 13.339, 7.448, false);
    buildEntryLights(builder, -31.273, 5.394, 11.397, 6.422, 3);
    builder.box(builder.metal, smoke, -37.459, 2.417, 13.739, 4.876, 2.985, 0.423);
    builder.box(builder.granite, 0xb7_b7_ba, -37.459, 0.348, 13.748, 4.874, 1.426, 0.434);
    show(17, -37.449, 3.74, 14.013, 4.729, 0.706);

    for (let i = 0; i < 15; i++) {
        builder.box(
            builder.metal,
            0x73_76_7a,
            -37.477,
            1.136 + i * 0.151,
            13.973,
            4.803,
            0.027,
            0.059,
        );
    }

    buildShopBay(builder, -37.474, 14.036, 1.4, 0.043, 2.287, {
        id: 5,
        n: 2,
        door: 1,
        sill: 0.091,
        frame: iron,
    });

    const hood = Array.from({length: 11}, (_, i) => [
        -37.474 + 0.937 * Math.sin((i - 5) * 0.237),
        2.139 + 0.659 * Math.cos((i - 5) * 0.237),
    ]);

    for (const z of [14.044, 15.146]) {
        builder.line(
            builder.metal,
            iron,
            hood.map(([x, y]) => [x, y, z]),
            0.057,
            0.069,
            5,
        );
    }

    builder.skin(
        builder.metal,
        0x49_49_58,
        [14.014, 15.185].map(z => hood.map(([x, y], i) => [x, y, z, i * 0.1, z])),
    );

    addAddressPlate(builder, 'проспект Космонавтов', '34Б', -35.811, 2.946, 14.021);
};

const slope = builder => {
    const run = (x, z, u, v, a, b) => {
        const l = Math.hypot(u - x, v - z);
        const w = 1.264;
        const t = Math.atan2(v - z, u - x);

        builder.pose(x, 0, z, t, () => {
            builder.rod(builder.granite, steel, [0, a - 0.104, 0], [l, b - 0.104, 0], 0.227, w);

            for (const s of [-1, 1]) {
                buildSteelRail(builder, 0, s * 0.591, l, s * 0.591, a, b, 0.959);

                builder.rod(
                    builder.metal,
                    smoke,
                    [0, a, s * 0.619],
                    [l, b, s * 0.619],
                    0.08,
                    0.132,
                );
            }

            for (let i = 1; i < l; i += 1.269) {
                const y = a + ((b - a) * i) / l;
                builder.box(builder.metal, smoke, i, y * 0.5 - 0.146, 0, 0.117, y + 0.219, 0.977);
            }
        });
    };

    run(18.985, 12.462, 18.985, 15.669, base, 1.336);
    builder.box(builder.metal, steel, 18.997, 1.22, 16.197, 1.244, 0.228, 1.249);
    run(19.543, 16.217, 29.399, 16.217, 1.336, 0.099);
    buildSteelRail(builder, 18.381, 15.621, 18.381, 16.817, 1.336);
    buildSteelRail(builder, 18.381, 16.817, 19.561, 16.817, 1.336);
};

const gateway = (builder, show) => {
    const bottom = 10.681;
    const hi = 9.413;
    const cx = 12.518;
    buildCladding(builder, cx, bottom, 13.452, -0.448, top, silver, 1.382, 1.189);

    for (const s of [-1, 1]) {
        for (const [u, w] of [
            [3.802, 0.296],
            [4.723, 0.917],
        ]) {
            builder.box(builder.metal, orange, cx + s * u, 11.838, 10.732, w, 4.891, 0.126);
        }
    }

    builder.box(builder.metal, 0xaa_c2_ca, cx, 5.315, 10.774, 13.478, 8.231, 0.218);

    for (let i = 0; i < 8; i++) {
        builder.box(builder.metal, steel, cx, 1.441 + i * 1.126, 10.888, 13.371, 0.029, 0.052);
    }

    for (let i = 1; i < 9; i++) {
        builder.box(builder.metal, steel, 5.772 + i * 1.509, 5.354, 10.884, 0.019, 7.931, 0.036);
    }

    builder.box(builder.matte, iron, 9.292, 3.037, 10.948, 4.899, 3.289, 0.172);

    buildShopBay(builder, 9.367, 11.062, 4.547, base, 2.929, {
        door: 2,
        n: 6,
        leaves: 2,
        frame: steel,
        id: 16,
        sill: 0.057,
    });

    show(19, 7.651, 4.246, 11.222, 1.243, 0.411);
    show(18, 6.353, 4.681, 11.118, 1.495, 0.601);
    show(20, 10.288, 7.628, 11.117, 4.377, 0.618);
    show(21, 9.97, 6.148, 11.048, 3.583, 0.732);
    buildChannelLetters(builder, 'ЛОМБАРД', 6.855, 6.108, 11.061, 2.799, 0.398, gold, iron, 0.137);

    buildChannelLetters(
        builder,
        'СЫР    МАСЛО',
        13.342,
        6.134,
        11.019,
        2.774,
        0.289,
        orange,
        0x80_62_22,
        0.084,
    );

    show(12, 14.342, 4.996, 11.092, 3.263, 0.667);
    coral(builder, 12.417, 4.989, 11.136, 0.773);

    buildChannelLetters(
        builder,
        'ОПТИКА',
        13.614,
        3.689,
        11.085,
        3.664,
        0.613,
        0x3d_a7_35,
        0x15_4e_24,
        0.157,
    );

    buildChannelLetters(
        builder,
        'ЗООЗАВР',
        16.979,
        3.668,
        11.091,
        2.571,
        0.391,
        white,
        iron,
        0.111,
    );

    buildChannelLetters(
        builder,
        'СЕТЬ ЗООМАГАЗИНОВ',
        16.982,
        4.116,
        11.039,
        2.494,
        0.136,
        white,
        iron,
        0.057,
    );

    buildEntryLights(builder, 9.48, 4.624, 11.145, 4.983, 3);
    stairs(builder, 12.119, 12.923, 12.11, true);
    slope(builder);

    for (const [x, u] of [
        [6.687, 7.499],
        [11.407, 18.032],
    ]) {
        buildSteelRail(builder, x, 12.648, u, 12.648, base, base, 0.936);
    }

    const y = 11.757;

    for (const [r, h, tone] of [
        [2.536, 10.846, iron],
        [2.491, 11.015, white],
        [2.101, 11.113, silver],
        [1.672, 11.17, 0x6b_39_3a],
        [1.569, 11.273, 0xad_44_44],
        [1.033, 11.375, 0xe5_bd_86],
    ]) {
        builder.orb(builder.metal, tone, cx, y, h, r, r, 0.164, 48);
    }

    for (const j of [0, 1, 2, 3, 4, 5]) {
        const x = cx + (j - 2.5) * 2.179;
        builder.box(builder.metal, steel, x, 14.811, 10.31, 0.093, 2.151, 0.119);
        builder.box(builder.metal, steel, x, 15.364, 10.546, 0.111, 0.134, 0.651);

        buildChannelLetters(
            builder,
            'ЮПИТЕР'[j],
            x,
            15.382,
            10.838,
            1.838,
            1.119,
            j < 2 ? white : 0xf2_bd_52,
            0x69_54_47,
            0.256,
        );
    }

    // bent steel blades carry a shallow glazed hood over the broad brick staircase
    const point = (x, t) => [
        x,
        hi * Math.sin(t * PI * 0.5) - 0.027,
        10.65 + 7.396 * Math.cos(t * PI * 0.5),
    ];

    for (const x of jupiterFacadeRibs) {
        const path = Array.from({length: 25}, (_, i) => point(x, i / 24));
        builder.line(builder.metal, silver, path, 0.367, 0.437);

        for (const s of [-1, 1]) {
            builder.line(
                builder.metal,
                white,
                path.map(([u, pointY, z]) => [u + s * 0.163, pointY, z - 0.188]),
                0.059,
                0.071,
            );
        }

        builder.box(builder.concrete, steel, x, 0.204, 18.033, 0.472, 0.618, 0.713);
    }

    const arc = Array.from({length: 14}, (_, i) => 0.647 + (0.353 * i) / 13);
    const roof = arc.map(t => [4.889, 20.265].map((x, i) => [...point(x, t), i, t]));
    builder.skin(builder.metal, 0x86_a8_b7, roof);

    for (const t of [0.647, 0.768, 0.892, 1]) {
        builder.rod(builder.metal, silver, point(4.865, t), point(20.31, t), 0.114, 0.149);
    }

    for (let i = 0; i <= 11; i++) {
        builder.line(
            builder.metal,
            steel,
            arc.map(t => point(4.893 + i * 1.395, t)),
            0.049,
            0.057,
        );
    }

    buildEntryLights(builder, 12.496, 8.025, 14.253, 12.57, 6, 0xe1_ec_fc);
};

const service = builder => {
    const first = [-39.768, 13.668];
    const end = [40.232, 4.369];

    const walls = [
        end,
        [39.929, -15.187],
        [-36.19, -15.188],
        [-36.122, -5.75],
        [-40.228, -5.676],
        first,
    ];

    for (let j = 1; j < walls.length; j++) {
        buildMallWall(builder, walls[j - 1], walls[j], w => {
            buildCladding(builder, 0, -0.074, w, -0.592, top, 0xbe_bd_bc, 1.959, 1.253);
            builder.box(builder.granite, steel, 0, 0.573, 0, w, 1.935, 0.195);
            builder.box(builder.metal, orange, 0, 9.253, 0.021, w, 0.618, 0.13);

            if (j === 5) {
                for (const row of [2.236, 6.36, 10.971]) {
                    for (const x of [-7.19, -1.23, 5.113]) {
                        const half = row < 3 ? 1.943 : 1.381;

                        buildGlassRibbon(
                            builder,
                            [
                                [x - half, 0.051],
                                [x + half, 0.051],
                            ],
                            row,
                            row + 1.184,
                            {n: 3, rows: 1, split: false, seed: x * 0.791},
                        );
                    }
                }

                return;
            }

            if (w < 6) {
                return;
            }

            const n = Math.max(1, Math.floor(w / 9.493));

            for (let i = 0; i < n; i++) {
                const x = w * ((i + 0.5) / n - 0.5);

                buildGlassRibbon(
                    builder,
                    [
                        [x - 1.773, 0.033],
                        [x + 1.773, 0.033],
                    ],
                    5.269,
                    8.398,
                    {n: 3, rows: 2, seed: 0.337 * i, split: false},
                );

                if (i % 3 === 1) {
                    buildCargoDoor(builder, x, 0.121, 3.966, 0.109, 3.448, smoke, j !== 1);
                }

                if (i % 2 === 0) {
                    buildAirConditioner(builder, x + 2.03, 4.619, 0.041);
                }
            }
        });
    }

    for (const [x, w] of [
        [-16.097, 1.168],
        [-4.905, 1.388],
    ]) {
        buildCladding(builder, x, 10.775, w, -0.563, top, silver, 1.3, 1.186);
    }

    const cover = [first, [-35.047, 13.676], [-35.048, 11.027]];

    for (const {curve, length} of jupiterFacadeBays) {
        cover.push(...curve(0, length, 0, Math.ceil(length / 1.351)));
    }

    cover.push(...walls.slice(1, -1));
    buildGlassRoof(builder, cover, top, 0.131, steel, 0x93_95_97);

    for (const [x, z, r] of [
        [-29, -5, 0],
        [11, -6, PI],
        [30, 4, 0],
    ]) {
        builder.pose(x, top, z, r, () => {
            builder.box(builder.metal, 0xb5_b7_b1, 0, 0.569, 0, 7.435, 1.221, 3.342);

            for (const u of [-2.226, 0, 2.226]) {
                builder.drum(builder.metal, silver, u, 1.26, 0, 1.03, 0.22, 1.014, 16);
                builder.drum(builder.metal, smoke, u, 1.378, 0, 0.891, 0.07, 0.87, 16);
            }

            builder.box(builder.metal, steel, -1.7, 0.39, 3.09, 1.332, 0.562, 3.04);
        });
    }
};

export const buildKosmonavtov34BJupiter = builder => {
    const show = buildStoreStrips(builder, 'jupiter-34', brands);
    service(builder);

    for (let i = 0; i < 4; i++) {
        roundFront(builder, i, show);
    }

    westWing(builder, show);
    gateway(builder, show);
};
