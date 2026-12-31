import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildFascia,
    buildCurvedLabel,
    buildSteelRail,
    createLetterAtlas,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildStoop,
    buildAirConditioner,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {pointLogo, PINE} from '../../../../../city/shops/fast-food.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';
import {
    buildGardenTable,
    buildParasol,
    buildFlowerPot,
} from '../../../../../city/shops/summer-terrace.js';

import {heliosFrontFacade, heliosRearFacade} from './helios-plan.js';

const {PI} = Math;
const straw = 0xf5_c8_2e;
const fire = 0xaf_27_22;
const gold = 0xf3_b9_1a;
const red = 0xc5_2c_20;
const yellow = 0xf6_d1_0d;
const yellowEdge = 0xee_da_79;
const silver = 0xc6_ca_cc;
const steel = 0x9c_a5_a5;
const ash = 0x6a_65_61;
const iron = 0x31_34_3b;
const white = 0xf3_f2_ed;
const plum = 0xc5_22_77;
const top = 13.789;

const bands = [
    ['ЗООМАГАЗИН', '1867a7', 'ffffff'],
    ['ОРТОКРАФТ', '185245', 'ffffff', 'САЛОН ОРТОПЕДИИ'],
    ['ЗОЛОТОЙ', 'bd2b1c', 'fff2e5', 'ЮВЕЛИРНЫЙ САЛОН'],
    ['Тёплый Дом', 'f4f3f1', '098743', 'АГЕНТСТВО НЕДВИЖИМОСТИ'],
    ['Ламода', 'c1292c', 'ffffff'],
    ['ЗДОРОВ.ру', '0075bd', 'ffffff', 'АПТЕКА'],
    'fixGreen',
    'five',
    ['КОСМО КЛУБ', '71716e', '6641a1'],
    ['◕ СОВКОМБАНК', 'efefef', '233787'],
    ['Магия Цвета', '804137', 'ffdabc', 'ПАРИКМАХЕРСКАЯ САЛОН'],
    ['Я  Маркет', 'be271e', 'f7e3c2'],
    ['ДЛЯ БУДУЩИХ МАМ', '12487f', 'fff6f1', '3 ЭТАЖ'],
    ['РИГЛА', 'e2ebef', '156db4', 'АПТЕКА'],
    ['УЛЫБКА РАДУГИ', 'ede8dc', 'be2745', 'КОСМЕТИКА И ТОВАРЫ ДЛЯ ДОМА'],
    ['МАРМЕЛАШ', 'eae9e6', 'e54083'],
    ['CoralTravel', '136cc6', 'fffffd', 'ТУРАГЕНТСТВО'],
    ['Кадастр и Право', '282729', 'ffffff'],
    ['585 ✸ ЗОЛОТОЙ', 'cc2a17', 'fff6db', 'ЮВЕЛИРНЫЙ МАГАЗИН     ЛОМБАРД'],
    ['anex ♥', 'f5f4ed', 'ce2415', 'ТУРАГЕНТСТВО'],
    ['Коллегия адвокатов', '56445d', 'f6edeb', 'ЛУНЕВ И ПАРТНЁРЫ'],
    ['francesco marconi', '343039', 'eae2d3', 'ИТАЛИЯ'],
    ['◇ DIAMANT', '9b2823', 'fffcfa'],
    ['Печи и Печи', '872926', 'feeaa2', 'КАМИНЫ И ПОРТАЛЫ', 'italic bold 85px Georgia'],
    ['Оптика АЙКРАФТ', 'eeeeeb', '892820'],
    ['✣ СЕКОНД ХЕНД', 'e8e4de', 'c2201e'],
    ['МЕХА ЕЛЕНА', '282421', 'fffafa'],
    ['ЮВЕЛИРНЫЙ САЛОН', 'ddd7ca', '4e342e', 'АУРУМ'],
    ['OZON', '2189ad', 'fffcff'],
    ['ДЕТСКАЯ ОДЕЖДА', '1955ac', 'eeeaf8'],
    ['ЮВЕЛИРНЫЙ', 'c52823', 'fff6f2', 'МАГАЗИН'],
    ['мои документы', 'f1efea', '312f2d'],
    ['HELGA', 'b01e68', 'fcf5e8', '', 'bold 94px Georgia'],
    ['ЗООМАГАЗИН', 'ef6b15', 'fffaf1'],
    ['РИВ ГОШ', '303438', '5cc1ef'],
    ['парфюмерия', '303438', '41adde'],
    ['косметика', '303438', '41adde'],
    ['ЕСЛИ ОБУВЬ, ТО', 'bb237f', 'ffffff'],
    ['kari', 'bb237f', 'fffcfa', '', 'bold 114px Arial'],
    ['ПУНКТ ВЫДАЧИ', '672d74', 'fff7ff'],
    ['ЮВЕЛИРНЫЙ', 'eeece4', '2c2d2e', 'МАГАЗИН'],
    'berries',
];

const {curve, pose} = heliosFrontFacade;
const corners = [0, 12.531, 30.619, 48.95, 76.54, 107.11, 134.03, 154.49, heliosFrontFacade.length];

const hall = builder => {
    for (let i = 1; i < corners.length; i++) {
        const a = corners[i - 1],
            b = corners[i],
            n = Math.ceil((b - a) / 2.16);

        const points = curve(a, b, 0, n);

        buildGlassRibbon(builder, points, 0.222, top - 0.328, {
            n,
            rows: 9,
            split: false,
            seed: i * 0.317,
            unit: 3,
        });

        for (const [x, z] of points) {
            builder.box(builder.metal, yellowEdge, x, 6.818, z, 0.073, 13.791, 0.08);
        }

        for (const y of [2.431, 3.728, 8.121, 9.561]) {
            buildFascia(builder, points, y, 0.059, yellowEdge, 0.111);
        }

        const belt = (from, to, tint, extra = 0.057) => {
            buildFascia(builder, curve(a, b, extra, n), (from + to) * 0.5, to - from, tint, 0.137);
        };

        belt(-0.464, 0.109, ash);
        belt(0.109, 1.077, fire);
        belt(3.592, 4.717, i === 6 || i === 5 ? fire : red);
        belt(7.267, 8.664, fire);
        belt(10.349, 11.771, yellow);
        belt(12.572, 13.734, red);

        for (const y of [1.052, 3.616, 4.711, 7.284, 8.691, 10.36, 11.749, 12.58]) {
            buildFascia(builder, curve(a, b, 0.148, n), y, 0.042, yellowEdge, 0.061);
        }

        if (i === 6 || i === 5) {
            continue;
        }

        belt(4.734, 6.047, yellow);
        builder.level(319);

        for (let j = 0; j <= n; j++) {
            pose(builder, a + ((b - a) * j) / n, 0.143, () => {
                builder.box(builder.metal, yellowEdge, 0, 6.632, 0, 0.056, 13.27, 0.064);
            });
        }

        builder.level();
    }

    for (const [a, b, base, tint] of [
        [0, 12.531, 0, straw],
        [12.531, 24.145, 3.59, yellow],
        [48.95, 59.937, 0.237, gold],
        [76.54, 78.841, 0, gold],
        [101.037, 107.724, 0, gold],
        [134.03, 139.171, 0, yellow],
        [154.49, 163, 0.021, fire],
    ]) {
        buildFascia(builder, curve(a, b, 0.161), base + 1.861, 3.741, tint, 0.14);
    }

    // opposing diagonals run through the yellow panel at the end of the arcade
    for (const [d, direction] of [
        [11.673, -1],
        [15.441, 1],
    ]) {
        pose(builder, d, 0.28, () => {
            builder.skin(builder.metal, yellow, [
                [
                    [-3.241, 1.007, 0.086, 0, 0],
                    [3.241, 1.007, 0.086, 1, 0],
                ],
                [
                    [3.241 * direction, 3.638, 0.086, 0, 1],
                    [3.242 * direction, 3.638, 0.086, 1, 1],
                ],
            ]);

            builder.rod(
                builder.metal,
                yellowEdge,
                [-3.241 * direction, 1.007, 0.141],
                [3.241 * direction, 3.638, 0.141],
                0.077,
                0.073,
            );
        });
    }
};

const roofWords = builder => {
    const sun = (d, y, r) => {
        pose(builder, d, 0.36, () => {
            builder.orb(builder.metal, 0xb8_5d_14, 0, y, 0, r, r, 0.161, 28);

            builder.orb(
                builder.lamp,
                builder.light(0xff_bf_14),
                0,
                y,
                0.145,
                0.807 * r,
                0.807 * r,
                0.113,
                28,
            );

            for (let j = 0; j < 20; j++) {
                const a = j * PI * 0.1,
                    b = r * (j % 2 ? 1.32 : 1.415);

                builder.box(
                    builder.lamp,
                    builder.light(0xff_b1_14),
                    Math.cos(a) * b,
                    y + Math.sin(a) * b,
                    0.162,
                    r * 0.617,
                    r * 0.176,
                    0.118,
                    0,
                    0,
                    a,
                );
            }
        });
    };

    for (let i = 0; i < 6; i++) {
        pose(builder, 96.973 + 2.921 * i, 0.389, () => {
            builder.box(builder.metal, ash, 0, 14.148, -0.538, 0.112, 2.273, 0.129);
            builder.box(builder.metal, steel, 0, 14.418, -0.291, 0.131, 0.148, 0.632);

            buildChannelLetters(
                builder,
                'ГЕЛИОС'[i],
                0,
                14.356,
                0.081,
                2.514,
                2.163,
                white,
                0x6e_18_1b,
                0.334,
            );
        });
    }

    sun(114.912, 14.336, 1.181);
};

const displays = (builder, show) => {
    const board = (i, d, w, y = 8.021, h = 1.374, z = 0.243) => {
        const a = d - w * 0.5,
            b = d + w * 0.5,
            n = Math.ceil(w / 1.803);

        buildFascia(builder, curve(a, b, z, n), y, h + 0.029, iron, 0.129);
        show.curve(i, curve(a, b, z + 0.094, n), y, h);
    };

    for (const [d, w, index] of [
        [5.491, 6.864, 1],
        [19.949, 8.903, 3],
        [29.481, 7.199, 4],
        [38.348, 8.081, 6],
        [53.882, 9.672, 8],
        [62.14, 5.854, 10],
        [68.791, 6.872, 12],
        [74.137, 3.753, 14],
    ]) {
        board(index, d, w);
        let boardIndex;

        if (index === 1) {
            boardIndex = 0;
        } else {
            boardIndex = index === 3 ? 2 : index + 1;
        }

        board(boardIndex, d, w, 5.411, 1.323);
    }

    for (const [i, d, w] of [
        [16, 79.419, 4.219],
        [17, 84.227, 4.878],
        [18, 92.811, 9.095],
        [19, 106.418, 5.775],
        [20, 112.557, 6.261],
        [21, 122.91, 5.976],
        [22, 130.043, 5.358],
    ]) {
        board(i, d, w);
    }

    for (const [i, d, w] of [
        [23, 137.224, 5.417],
        [24, 143.32, 6.138],
        [25, 151.016, 8.843],
        [26, 161.044, 10.621],
    ]) {
        board(i, d, w, 10.01, 1.478);
    }

    for (const [i, d, w] of [
        [27, 142.161, 5.711],
        [28, 149.168, 7.334],
        [29, 157.821, 8.641],
    ]) {
        board(i, d, w);
    }

    // projecting steel band with open triangular supports, from the shoe shop to the pet store
    for (const [a, b, tint] of [
        [76.54, 88.169, plum],
        [88.169, 101.448, red],
        [101.448, 106.139, white],
        [106.139, 111.18, plum],
        [111.18, 127.627, iron],
        [127.627, 135.322, 0xfc_6b_17],
    ]) {
        const points = curve(a, b, 1.804);
        buildFascia(builder, points, 4.804, 1.663, tint, 0.219);
        buildFascia(builder, curve(a, b, 0.917), 5.555, 0.131, tint, 1.859);
        buildFascia(builder, curve(a, b, 0.917), 4.043, 0.121, tint, 1.859);
    }

    for (const [i, a, b] of [
        [37, 76.919, 83.23],
        [38, 83.32, 88.086],
        [30, 97.322, 101.359],
        [31, 101.476, 106.036],
        [32, 106.244, 111.109],
        [35, 111.33, 116.197],
        [34, 116.251, 123.67],
        [36, 123.719, 127.304],
        [33, 127.816, 134.889],
    ]) {
        show.curve(i, curve(a, b, 1.971), 4.817, 1.461);
    }

    const glyph = createLetterAtlas(
        builder,
        'helio-jewel',
        'SUNLIGHT',
        'bold 122px Arial',
        '#ffffff',
        21,
    );

    buildCurvedLabel(builder, curve(88.794, 97.065, 1.982), 4.756, 1.36, glyph, 0x66_2a_21);

    buildCurvedLabel(
        builder,
        curve(88.717, 96.992, 2.058),
        4.837,
        1.36,
        glyph,
        builder.light(white),
    );

    builder.level(293);

    for (let j = 0; j < 19; j++) {
        const at = 76.81 + 3.073 * j;

        pose(builder, at, 0.148, () => {
            builder.box(builder.metal, gold, 0, 3.975, 0.866, 0.086, 0.091, 1.783);

            for (const s of [-1, 1]) {
                builder.rod(
                    builder.metal,
                    gold,
                    [0, 3.943, 0.173],
                    [s * 0.824, 3.968, 1.612],
                    0.041,
                    0.051,
                );
            }

            if ([1, 5, 12, 18].includes(j)) {
                builder.box(builder.metal, gold, 0, 1.985, 1.584, 0.108, 4.012, 0.107);
                builder.box(builder.metal, gold, 0, 0.306, 1.594, 0.353, 0.726, 0.352);

                for (const s of [-1, 1]) {
                    builder.rod(
                        builder.metal,
                        gold,
                        [0, 3.084, 1.585],
                        [s * 0.591, 3.923, 1.585],
                        0.069,
                        0.071,
                    );
                }
            }
        });
    }

    builder.level();
};

const publicEntry = (builder, d, w, id, tint, y = 0.469, detached = false) => {
    pose(builder, d, 0.318, () => {
        builder.box(builder.metal, tint, 0, 1.874, -0.399, w, 3.737, 1.021);
        builder.box(builder.matte, 0x4b_43_32, 0, 1.623, 0.073, w - 0.374, 3.245, 0.19);

        buildShopBay(builder, 0, 0.2, w - 0.648, y, 3.015 - y, {
            id,
            n: 6,
            door: 2,
            frame: tint,
            leaves: 2,
            sill: 0.078,
            tint: 0xe9_e5_e3,
        });

        for (const s of [-1, 1]) {
            const x = (w * 0.5 - 0.168) * s;
            builder.box(builder.metal, tint, x, 1.789, 0.162, 0.468, 3.644, 0.642);
            builder.box(builder.metal, white, x, 1.916, 0.533, 0.327, 0.652, 0.085);
            builder.box(builder.metal, iron, x, 2.139, 0.586, 0.252, 0.077, 0.037);
        }

        for (let i = 0; i < 5; i++) {
            builder.box(
                builder.metal,
                tint,
                0,
                3.019 + 0.106 * i,
                0.301,
                w - 0.613,
                0.083,
                0.433,
                0,
                0.171,
            );
        }

        buildStoop(builder, 0, 0.327, w + 0.814, y, y > 0.39 ? 3 : 2, 0.156, 0.785, false);

        for (const s of [-1, 1]) {
            const x = s * (w * 0.5 + 0.32);
            buildSteelRail(builder, x, 0.541, x, 1.13, y, y);
            buildSteelRail(builder, x, 1.13, x, 2.329, y, -0.025);
        }

        buildEntryLights(builder, 0, 2.913, 0.352, w - 0.871, 3);

        if (detached) {
            for (const s of [-1, 1]) {
                builder.box(builder.metal, gold, w * 0.5 * s, 1.697, 0.783, 0.075, 3.287, 0.081);
            }
        }
    });
};

const kiosk = builder => {
    pose(builder, 70.786, 2.079, () => {
        const {box, metal, matte} = builder;
        const width = 13.368;
        box(matte, 0x92_89_81, 0, 1.337, 0, width, 2.809, 3.212);
        box(metal, 0x68_60_59, 0, 2.918, 0.271, width + 0.276, 0.734, 3.872);

        for (const s of [-1, 1]) {
            box(metal, 0x7d_77_72, s * width * 0.5, 1.368, 0.121, 0.121, 2.74, 3.717);
        }

        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * width * 0.196;

            buildShopBay(builder, u, 1.652, 2.494, 0.084, 2.351, {
                n: 2,
                id: i === 4 ? 8 : 3,
                frame: ash,
                sill: i === 3 ? 0.038 : 0.684,
                door: i === 3 ? 0 : -1,
            });

            if (i === 3) {
                continue;
            }

            box(matte, i === 4 ? ash : 0xde_6d_18, u, 0.387, 1.838, 2.311, 0.796, 0.941);
            buildShowcase(builder, i === 4 ? 15 : 13, u, 1.103, 1.897, 2.187, 0.676);

            for (let j = 0; j < 4; j++) {
                const x = u + (j - 1.5) * 0.568;
                box(matte, ash, x, 0.774, 2.054, 0.529, 0.233, 0.641, 0, 0.357);

                for (let l = 0; l < 3; l++) {
                    builder.orb(
                        builder.matte,
                        [0xb7_36_22, 0x6d_a3_31, 0xee_8d_24, 0xa7_37_37][(i + j) % 4],
                        x + (l - 1) * 0.142,
                        0.934,
                        2.094,
                        0.139,
                        0.124,
                        0.166,
                        7,
                    );
                }
            }
        }

        buildEntryLights(builder, 0, 2.516, 1.911, 12.27, 5);
    });
};

const cafe = builder => {
    const orange = 0xf3_70_0b,
        warm = 0x9b_62_44;

    // timber battens turn the corner to the second, round-the-clock entrance
    buildFascia(builder, curve(135.681, 167.886, 0.235), 4.944, 2.191, iron, 0.32);

    for (let i = 0; i < 10; i++) {
        buildFascia(
            builder,
            curve(135.716, 167.855, 0.424),
            3.953 + 0.211 * i,
            0.109,
            0xae_78_54,
            0.096,
        );
    }

    pose(builder, 145.438, 0.542, () => {
        builder.box(builder.metal, white, 0, 4.863, -0.128, 10.751, 1.639, 0.826);
        builder.box(builder.metal, PINE, 0, 4.863, 0.305, 7.672, 1.569, 0.044);

        for (const s of [-1, 1]) {
            pointLogo(builder, s * 4.493, 4.867, 0.372, 0.844);
        }

        const w = 6.573;

        buildChannelLetters(
            builder,
            'ВКУСНО',
            -1.919,
            4.895,
            0.393,
            2.678,
            0.438,
            white,
            iron,
            0.112,
        );

        builder.box(builder.lamp, builder.light(white), -0.232, 4.911, 0.456, 0.534, 0.077, 0.067);

        buildChannelLetters(
            builder,
            'И ТОЧКА',
            1.664,
            4.895,
            0.417,
            w * 0.445,
            0.442,
            white,
            iron,
            0.104,
        );
    });

    for (const d of [137.068, 141.341, 145.487, 149.632]) {
        pose(builder, d, 0.139, () => {
            buildShopBay(builder, 0, 0.131, 3.664, 0.254, 3.109, {
                n: 3,
                id: 21,
                door: d === 149.632 ? 1 : -1,
                frame: gold,
                sill: 0.251,
            });
        });
    }

    pose(builder, 159.281, 0.401, () => {
        builder.box(builder.metal, PINE, 0, 2.062, -0.336, 5.248, 4.369, 1.196);
        builder.box(builder.metal, white, 0, 4.318, 0.223, 5.452, 0.165, 0.804);

        for (const s of [-1, 1]) {
            builder.box(builder.metal, white, 2.561 * s, 2.04, 0.362, 0.182, 4.454, 0.64);
        }

        pointLogo(builder, -1.738, 3.708, 0.362, 0.728);

        buildChannelLetters(
            builder,
            'ЭКСПРЕСС',
            -0.071,
            2.939,
            0.371,
            3.336,
            0.435,
            white,
            iron,
            0.091,
        );

        for (let i = 0; i < 12; i++) {
            const a = (i / 6) * PI;

            builder.box(
                builder.metal,
                white,
                1.788 + Math.cos(a) * 0.411,
                3.685 + Math.sin(a) * 0.411,
                0.371,
                0.097,
                0.046,
                0.09,
                0,
                0,
                a,
            );
        }

        builder.panel(
            builder.letters('24'),
            builder.light(white),
            1.788,
            3.69,
            0.448,
            0.502,
            0.443,
        );

        for (let i = 0; i < 5; i++) {
            builder.box(builder.matte, warm, 0, 3.427 + 0.172 * i, 0.351, 2.166, 0.089, 0.111);
        }

        buildShopBay(builder, 0, 0.349, 3.185, 0.14, 2.291, {
            n: 4,
            door: 1,
            leaves: 2,
            frame: gold,
            id: 0,
            sill: 0.074,
        });

        buildShowcase(builder, 8, -2.059, 1.417, 0.356, 0.684, 1.178);
        buildShowcase(builder, 10, 2.083, 1.389, 0.356, 0.648, 1.165);
        buildStoop(builder, 0, 0.479, 4.838, 0.118, 1);
    });

    pose(builder, 140.521, 4.045, () => {
        builder.box(builder.matte, 0x8e_6e_5c, 0, 0.017, 0, 10.478, 0.302, 4.207);

        for (const u of [-3.519, 0, 3.519]) {
            buildParasol(builder, u, 0.041, 0.163, {r: 1.777, cover: orange, edge: warm, sign: ''});

            for (const s of [-1, 1]) {
                buildGardenTable(builder, u + s * 0.82, -0.561, 0.193, {
                    at: PI * 0.5,
                    oval: false,
                    tone: iron,
                    seat: warm,
                });

                buildGardenTable(builder, u + s * 0.82, 0.887, 0.193, {
                    at: PI * 0.5,
                    oval: false,
                    tone: iron,
                    seat: warm,
                });
            }
        }

        for (let j = 0; j < 7; j++) {
            buildFlowerPot(builder, (j - 3) * 1.466, 2.032, 0.167, 0, 1.285, PINE);
        }

        for (const s of [-1, 1]) {
            for (const v of [-1.314, 0.079, 1.443]) {
                buildFlowerPot(builder, 5.064 * s, v, 0.167, PI * 0.5, 1.237, PINE);
            }
        }
    });
};

const grey = 0x9c_a6_a4;

const backside = builder => {
    const {length} = heliosRearFacade;
    const path = heliosRearFacade.curve(0, length, 0, 104);
    buildGlassRibbon(builder, path, 0.122, 13.43, {n: 105, rows: 8, split: false, seed: 0.328});

    for (const [a, b, tint] of [
        [-0.567, 0.174, ash],
        [0.158, 1.017, fire],
        [3.491, 5.876, yellow],
        [5.828, 7.12, fire],
        [8.748, 10.342, yellow],
        [11.815, 13.746, red],
    ]) {
        buildFascia(builder, path, (a + b) * 0.5, b - a, tint, 0.213);
    }

    for (const [x, z] of path) {
        builder.box(builder.metal, yellowEdge, x, 6.677, z, 0.063, 13.409, 0.163);
    }

    for (const [s, n] of [
        [14, 2],
        [36, 1],
        [72, 1],
        [104, 2],
        [137, 2],
        [length - 9, 1],
    ]) {
        heliosRearFacade.pose(builder, s, 0.261, () => {
            const w = 5.644 * n;
            builder.box(builder.metal, ash, 0, 2.698, -0.588, w + 0.772, 5.523, 1.47);

            for (let k = 0; k < n; k++) {
                buildCargoDoor(
                    builder,
                    (k - (n - 1) * 0.5) * 5.644,
                    0.173,
                    3.839,
                    0.211,
                    3.78,
                    steel,
                    true,
                );
            }

            if (s > 48) {
                buildAirConditioner(builder, w * 0.357, 4.687, 0.112);
            }
        });
    }

    const cover = [
        ...curve(0, 76.54, 0, 28),
        ...curve(76.54, 134.03, 0, 23).slice(1),
        ...curve(134.03, heliosFrontFacade.length, 0, 15).slice(1),
        ...path.slice(1, -1),
    ];

    buildGlassRoof(builder, cover, top, 0.133, silver, 0x93_83_77);

    for (const [x, z, a] of [
        [-52, 36, -0.227],
        [2, 21, 0.082],
        [46, -17, -0.874],
        [-17, 38, 0.037],
        [17, 11, -0.697],
    ]) {
        builder.pose(x, top, z, a, () => {
            builder.box(builder.metal, grey, 0, 0.698, 0, 7.767, 1.644, 2.96);
            builder.box(builder.metal, ash, 0, 0.261, 3.632, 1.449, 0.514, 4.337);

            for (let j = -1; j <= 1; j++) {
                builder.drum(builder.metal, silver, j * 2.345, 1.551, 0, 1.072, 0.263, 1.097, 22);
                builder.drum(builder.metal, iron, j * 2.345, 1.687, 0, 0.914, 0.047, 0.914, 18);
            }
        });
    }
};

export const buildKosmonavtov20AHelios = builder => {
    const orange = 0xf2_70_16;
    const show = buildStoreStrips(builder, 'helios-new', bands);
    hall(builder);
    backside(builder);
    displays(builder, show);
    roofWords(builder);
    publicEntry(builder, 8, 5.848, 24, 0x39_36_31, 0.313);
    publicEntry(builder, 54.674, 6.754, 2, gold);
    publicEntry(builder, 104.181, 6.971, 24, gold, 0.471, true);
    publicEntry(builder, 129.644, 4.281, 19, orange, 0.291);

    pose(builder, 7.971, 0.853, () => {
        show(41, 0, 3.774, 0.103, 4.264, 0.809);
        addAddressPlate(builder, 'проспект Космонавтов', '20А', -4.726, 3.151, -0.042);
    });

    pose(builder, 50.101, 0.218, () => {
        for (const s of [-1, 1]) {
            builder.box(
                builder.lamp,
                builder.light(0x20_bb_62),
                -0.456,
                2.437,
                0.321 + 0.01 * s,
                s > 0 ? 0.718 : 0.267,
                s > 0 ? 0.251 : 0.718,
                0.113,
            );
        }
    });

    kiosk(builder);
    cafe(builder);
};
