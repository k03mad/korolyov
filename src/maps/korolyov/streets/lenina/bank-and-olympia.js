import {
    YELLOW,
    BUTTER,
    CLAY,
    COCOA,
    corners,
    BRICK_FLOOR_HEIGHT,
    floors,
    flatCourses,
    doorCap,
} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildBankDoor, buildCashPoint, ramp} from '../../../../city/architecture/bank-facade.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildServiceRoof,
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildAirConditioner,
    buildPharmacySign,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const white = 0xef_e9_dc;
const iron = 0x34_33_38;
const gray = 0x83_83_88;
const pine = 0x1b_5b_54;
const brick = 0xa8_58_46;
const ivory = 0xd4_c0_a3;

const lemon = 0xe6_b3_41,
    navy = 0x13_40_88,
    stone = 0xbe_b9_ad;

const {PI} = Math;

const entrance = (builder, x, w, sign, num, room, raised = 0.437) => {
    const {box, metal} = builder;
    box(builder.matte, 0x85_42_37, x, 1.596, 0.118, w + 0.033, 3.54, 0.18);

    buildShowcaseBay(
        builder,
        x,
        0.247,
        w - 0.618,
        raised,
        room,
        Math.max(3, Math.round(w / 1.179)),
        1,
        white,
        2.528,
    );

    box(metal, 0x5c_4d_48, x, raised + 2.931, 0.138, w, 0.797, 0.271);
    sign(num, x, raised + 2.934, 0.348, w, 0.808);
    buildStoop(builder, x, 0.353, w, raised, 3, 0.178, 1.113, true);
};

const avenueFood = (builder, sign) => {
    const {box, metal} = builder;

    for (const [x, id, room] of [
        [-10.7, 1, 3],
        [15.448, 3, 2],
        [28.163, 4, 18],
    ]) {
        const y = 0.746;
        box(builder.matte, brick, x, 1.953, 0.068, 10.253, 4.24, 0.148);

        for (const s of [-1, 1]) {
            buildOfficeLights(builder, x + s * 3.771, 0.187, 2, 1.224, 0.761, 1.69, white);
        }

        buildShowcaseBay(builder, x, 0.187, 3.283, y, room, 3, 0, white, 2.503, 2);

        if (id === 1) {
            buildChannelLetters(
                builder,
                'ВКУСВИЛЛ',
                x - 0.773,
                3.703,
                0.234,
                6.042,
                0.658,
                0x67_db_31,
                0x20_48_26,
                0.133,
            );

            buildChannelLetters(
                builder,
                'МАГАЗИН ПРОДУКТОВ',
                x + 3.831,
                3.665,
                0.191,
                2.736,
                0.214,
                0x8d_d2_47,
            );
        } else {
            sign(id, x, 3.598, 0.269, 6.784, 0.893);

            if (id === 3) {
                buildPharmacySign(builder, x + 3.994, 3.605, 0.205, 0.937, 0.92);
            }
        }

        buildStoop(builder, x, 0.223, 5.029, y, 5, 0.164, 1.221, true);
        ramp(builder, x - 2.389, 0.978, y, 6.974, -1);
        box(metal, 0x64_2e_22, x + 0.09, 3.271, 0.739, 4.828, 0.114, 1.341);
    }

    entrance(builder, 1.938, 5.665, sign, 2, 24, 0.476);

    for (const x of [-28.8, -19.257, 20.358, 23.658, 36.16]) {
        buildAirConditioner(builder, x, 6.193, 0.17);
    }
};

const side = (x, z) => [x + 0.131, z - 0.124];

const roundBank = (builder, sign, path, lo, top) => {
    const {box, metal} = builder;

    const glass = path.map(([x, z]) => side(x, z));

    buildGlassRibbon(builder, glass, 0.374, lo + 3.027, {
        n: 12,
        unit: 3,
        recess: 0.218,
        rows: 3,
        silver: true,
        tint: 0xb0_cc_dc,
    });

    const row = (y, s = 0.238) => path.map(([x, z]) => [x + s, y, z - s]);
    builder.skin(metal, navy, [row(2.877), row(3.95)]);
    builder.skin(metal, stone, [row(lo + 2.494), row(lo + 3.83)]);
    builder.line(metal, white, row(2.866), 0.121, 0.142);
    builder.line(metal, white, row(7.114), 0.179, 0.197);

    sign.curve(
        0,
        path.slice(1, 9).map(([x, z]) => [x + 0.247, z - 0.247]),
        10.537,
        0.897,
    );

    sign.curve(
        9,
        path.slice(1, 10).map(([x, z]) => [x + 0.264, z - 0.269]),
        3.415,
        0.944,
    );

    const [x, z] = path[5];

    builder.pose(x + 0.317, 0.289, z - 0.316, (-3 * PI) / 4, () => {
        buildShowcaseBay(builder, 0, 0.074, 3.491, 0.251, 6, 3, 1, white, 2.632);
        buildCashPoint(builder, 1.451, 0.217, 0.27, navy);
        buildStoop(builder, 0, 0.131, 4.432, 0.276, 3, 0.136, 1.029, true);
        box(metal, navy, 0, 2.948, 0.934, 4.753, 0.192, 2.154);

        builder.panel(
            builder.letters('24'),
            builder.light(0xff_ef_b5),
            -1.6,
            2.532,
            0.286,
            0.273,
            0.211,
        );
    });

    // на скруглении светлые лоджии продолжаются над банковским остеклением
    buildGlassRibbon(builder, glass, lo + BRICK_FLOOR_HEIGHT, top, {
        n: 12,
        rows: 22,
        unit: 4,
        loggia: true,
        recess: 0.636,
        tint: 0xc2_bd_b2,
    });

    for (let i = 1; i <= 23; i++) {
        const y = lo + i * BRICK_FLOOR_HEIGHT;

        let surfaceColor;

        if (i === 1) {
            surfaceColor = gray;
        } else {
            surfaceColor = i % 7 === 1 ? ivory : BUTTER;
        }

        builder.skin(builder.matte, surfaceColor, [row(y - 0.536), row(y + 0.604)]);

        if (i < 6 || i === 23) {
            builder.line(metal, white, row(y + 0.609), 0.087, 0.097);
        }
    }
};

export const buildLenina27Banks = (builder, building) => {
    const lo = 7.546,
        top = lo + 23 * BRICK_FLOOR_HEIGHT;

    const sign = buildStoreStrips(builder, 'banks27', [
        'gpb',
        'vkus',
        'ymarket',
        'planetHealth',
        'chilled',
        'ozon',
        ['ДОМ БЫТА', 'a95145', 'ededeb'],
        ['ГЕМОТЕСТ', 'f4f3ea', '289b73'],
        ['ШТОРЫ', 'ecebe0', '965837'],
        ['ГАЗПРОМБАНК', '193c71', 'f3f4ea'],
    ]);

    const path = [];

    for (let j = 0; j <= 10; j++) {
        const a = PI * 0.05 * j;
        path.push([33.392 + 9.108 * Math.cos(a), -14.521 - 9.108 * Math.sin(a)]);
    }

    const points = corners(building, builder.f);
    points.splice(0, 1, path[0]);

    for (let i = path.length - 1; i > 0; i--) {
        points.push(path[i]);
    }

    buildArcadeShell(builder, points, top, brick, (k, w) => {
        if (k > 5) {
            return;
        }

        const front = k === 0 || k === 5;

        buildElevation(builder, {
            w,
            n: Math.round(w / 3.034),
            h: lo * 0.5,
            rows: 2,
            z: 0.064,
            color: front ? brick : CLAY,
            tile: wallFinish.brick,
            width: 1.591,
            height: 1.74,
            kind: wallStyle.flat,
        });

        builder.box(builder.matte, 0x8d_78_72, 0, 0.294, 0.07, w, 0.892, 0.171);

        if (k === 5) {
            const course = [
                [6.079, COCOA, 2, 1.241, gray, 0.818],
                [1.998, YELLOW, 0],
                [4.897, YELLOW, 2, 1.37, gray, 1.054],
                [2.468, COCOA, 0, 0.268],
                [7.38, BUTTER, 1, 0.095, stone],
                [5.789, YELLOW, 0, 0.373, gray],
                [5.733, COCOA, 1, 0.789, ivory, 0.551],
                [4.718, COCOA, 2, 0.768, stone, 0.68],
                [2.774, YELLOW, 0, 1.543, gray],
                [6.232, BUTTER, 1, 1.114, stone, 0.861],
                [7.281, YELLOW, 0, 0.113, gray],
                [4.781, YELLOW, 1, 0.681, stone, 0.318],
                [2.623, 0xb8_89_5b, 0, 1.081, gray],
                [7.837, COCOA, 1, 0.062, stone],
                [3.926, BUTTER, 2, 0.437, stone],
            ];

            floors(builder, w, lo, 23, course, 0.726);
            avenueFood(builder, sign);
        } else if (k === 0) {
            const end = [
                [5.716, 0xb7_77_3e, 1],
                [4.661, COCOA, 0, 0.141, ivory],
                [6.556, BUTTER, 1, 0.441, gray, 0.337],
                [3.986, YELLOW, 0, 0.077, stone],
                [8.418, COCOA, 1, 0.725, ivory, 0.467],
                [7.746, YELLOW, 3, 1.098, stone],
            ];

            floors(builder, w, lo, 23, end, 0.056);
            builder.box(builder.matte, brick, 0, 2.503, 0.076, w, 5.721, 0.133);

            for (const x of [-17.316, -6.313, 7.419, 12.531]) {
                buildOfficeLights(builder, x, 0.139, 2, 1.103, 0.773, 1.735, white);
            }

            entrance(builder, -1.147, 4.03, sign, 5, 24, 0.736);
            entrance(builder, -11.446, 4.007, sign, 8, 7, 0.719);
            buildChannelLetters(builder, 'АВТОШКОЛА', 6.796, 3.448, 0.254, 5.773, 0.511, white);
            buildShowcaseBay(builder, 4.717, 0.198, 1.409, 0.69, 6, 1, 0, 0x79_48_37, 2.224);
            buildStoop(builder, 4.709, 0.324, 2.38, 0.698, 3);
            sign(6, -6.341, 3.415, 0.244, 4.792, 0.632);
            buildAirConditioner(builder, -2.564, 6.251, 0.146);
        } else {
            floors(builder, w, lo, 23, flatCourses(w, YELLOW, COCOA), k * 0.182);

            if (k === 3) {
                entrance(builder, 16.528, 5.617, sign, 7, 2);
            }

            if (w > 26) {
                for (const u of w > 40 ? [-20.636, 1.813] : [-1.458]) {
                    buildShowcaseBay(builder, u, 0.217, 3.266, 0.214, 6, 3, 1, white, 2.501);
                    buildServiceRoof(builder, u, 3.167, 0.35, 4.287, 3);
                    buildStoop(builder, u, 0.272, 4.196, 0.237);
                }
            }
        }
    });

    roundBank(builder, sign, path, lo, top);
    builder.pose(-6.25, 0, -15.567, 0, () => buildRooftopEquipment(builder, 61, 14, top));
    builder.pose(33.18, 0, 2.085, -PI * 0.5, () => buildRooftopEquipment(builder, 37, 17, top, 2));
};

const glassShops = (builder, w, sign) => {
    const {box, metal} = builder;
    box(builder.matte, lemon, 0, 3.728, 0.026, w, 8.205, 0.161);
    const step = w / 7;

    for (let j = 0; j < 7; j++) {
        const x = (j - 3) * step;
        buildOfficeLights(builder, x, 0.189, 5, 4.991, step * 0.157, 2.646, pine);

        if (j === 0 || j === 5) {
            const sber = !j;

            buildBankDoor(
                builder,
                x,
                0.253,
                step - 0.213,
                0.551,
                sign,
                sber ? 0 : 1,
                sber ? 'sber' : 'tkb',
                {frame: pine, steps: 4, height: 3.119, cover: false},
            );

            if (sber) {
                sign(2, x, 7.934, 0.414, step - 0.064, 0.682);
                ramp(builder, x + step * 0.5 - 0.124, 1.014, 0.547, 8.216, 1, pine);
            }
        } else {
            buildShowcaseBay(
                builder,
                x,
                0.207,
                step - 0.946,
                0.184,
                j === 6 ? 11 : 6,
                6,
                j === 6 ? 1 : -1,
                pine,
                3.313,
            );

            if (j === 6) {
                sign(3, x, 3.989, 0.514, step - 0.451, 0.968);
                buildStoop(builder, x, 0.377, 4.201, 0.227, 2);
                box(metal, iron, x, 3.436, 0.647, step - 0.415, 0.164, 1.103);
            }
        }
    }
};

const bar = (builder, w, sign) => {
    const {box, metal} = builder;
    box(builder.matte, lemon, 0, 3.791, 0.034, w, 8.446, 0.189);
    buildShowcaseBay(builder, -0.831, 0.238, 5.548, 0.391, 0, 5, 2, iron, 2.714);
    buildStoop(builder, -0.823, 0.35, 5.979, 0.408, 3, 0.177, 1.03, true);
    buildServiceRoof(builder, -0.734, 3.223, 0.341, 5.974);
    sign(4, -0.819, 3.513, 1.655, 5.856, 0.678);

    buildChannelLetters(
        builder,
        'РЕСТО',
        0.735,
        7.173,
        0.284,
        2.316,
        0.446,
        iron,
        0x34_25_1e,
        0.132,
        0.7,
        false,
    );

    builder.panel(builder.letters('’39'), iron, 0.646, 5.93, 0.273, 3.659, 1.962);

    buildChannelLetters(
        builder,
        'БАР',
        0.737,
        4.729,
        0.252,
        1.811,
        0.551,
        iron,
        0x39_2c_18,
        0.17,
        0.5,
        false,
    );

    buildOfficeLights(builder, -2.595, 0.248, 1, 4.761, 1.075, 2.751, iron);
    box(metal, 0x23_22_26, -0.794, 2.976, 0.751, 5.819, 0.334, 1.395, 0, 0.214);
};

const gagarinaRow = (builder, w, sign) => {
    const {box, metal} = builder;

    const list = [
        [6, 7.122, 19],
        [7, 5.013, 6],
        [8, 5.914, 17],
        [9, 5.886, 17],
        [10, 4.823, 19],
        [11, 4.185, 19],
        [12, 7.436, 4],
    ];

    let u = -w * 0.5;

    for (const [idx, d, room] of list) {
        const x = u + d * 0.5;

        if (idx === 12) {
            buildShowcaseBay(builder, x, 0.203, d - 0.157, 0.136, room, 6, 2, pine, 3.319);
            buildStoop(builder, x, 0.276, d - 0.123, 0.184, 2);
        } else {
            buildShowcaseBay(builder, x - 0.561, 0.222, 1.437, 0.267, room, 1, 0, pine, 2.481);
            buildOfficeLights(builder, x + 1.123, 0.162, 1, 0.761, 0.968, 1.843, pine);
            buildStoop(builder, x - 0.561, 0.26, 2.091, 0.238, 2);
        }

        box(metal, pine, x, 3.42, 0.694, d, 0.141, 1.449);
        sign(idx, x, 3.703, 1.446, d - 0.041, 0.761);

        if (idx === 7 || idx === 8 || idx === 9) {
            box(metal, pine, u, 1.602, 1.354, 0.112, 3.606, 0.126);
        }

        if (idx % 2 === 0) {
            buildAirConditioner(builder, u + 0.75, 5.476, 0.131);
        }

        u += d;
    }
};

const roundPorch = (builder, w, lo, start, rows) => {
    const {box, metal, matte} = builder;
    const r = Math.min(w * 0.51, 4.117);

    for (const s of [-1, 1]) {
        builder.drum(metal, pine, r * 0.687 * s, (lo - 1) * 0.5, 0.663, 0.266, lo + 1, 0.276, 10);
    }

    const level = lo + start * BRICK_FLOOR_HEIGHT;

    for (let j = 0; j <= rows; j++) {
        const y = level + BRICK_FLOOR_HEIGHT * j;
        builder.drum(matte, j <= 1 ? stone : BUTTER, 0, y, 0.014, r, 0.391, r, 12, 0, 0.438);

        if (j === rows) {
            continue;
        }

        box(matte, 0x44_38_32, 0, y + 1.33, 0.092, r * 1.791, 2.816, 0.135);
        box(metal, stone, 0, y + 1.17, r * 0.416, r * 1.55, 0.091, 0.106);
        builder.level(347);

        for (let i = 0; i < 15; i++) {
            box(metal, white, (i - 7) * r * 0.106, y + 0.728, r * 0.418, 0.035, 0.966, 0.054);
        }

        builder.level();
    }
};

// двухэтажная жёлтая галерея выходит на Ленина перед высокой частью здания
const lowWing = (builder, k, w, sign, lo) => {
    if (k === 11) {
        glassShops(builder, w, sign);
    }

    if (k === 1) {
        bar(builder, w, sign);
    }

    if (k === 10) {
        buildShowcaseBay(builder, 1.058, 0.173, 8.581, 0.215, 2, 8, 2, pine, 3.147);
        sign(5, 1.052, 3.978, 0.414, 8.697, 0.986);
        buildStoop(builder, 1.068, 0.235, 5.145, 0.227, 2);
    }

    if (k === 2) {
        buildShowcaseBay(builder, -6.343, 0.206, 4.485, 0.147, 1, 4, 0, pine, 2.63);
        buildServiceRoof(builder, -6.342, 2.996, 0.229, 5.263);
    }

    builder.box(builder.metal, 0xc7_99_5b, 0, lo + 0.016, 0.076, w + 0.073, 0.543, 0.186);
};

export const buildGagarinaOlympiaBlock = (builder, building) => {
    const sign = buildStoreStrips(builder, 'olympia', [
        'sber',
        'tkb',
        ['ОЛИМПИЯ ХОЛЛ', '27252a', 'efe6dd'],
        ['Капелька Солнца', '443124', 'ffedba', 'кофе  •  десерты'],
        ['РЕСТОБАР Г Р И Л Ь', '202028', 'f6eddb'],
        'formatDrug',
        ['Ангел', 'cd2b24', 'faf5ee'],
        ['НОТАРИУС', '69302c', 'f8efe9'],
        'wine',
        'bristol',
        ['ШАРИКИ', '38393d', 'f6d565'],
        ['АГЕНТСТВО', '25316d', 'f0bb32'],
        'breadCoffee',
    ]);

    const lo = 8.186,
        top = lo + 23 * BRICK_FLOOR_HEIGHT;

    const outline = corners(building, builder.f);

    buildArcadeShell(builder, outline, lo, lemon, (k, w) => {
        if (k !== 6 && k !== 11 && k !== 1) {
            buildElevation(builder, {
                w,
                n: Math.max(1, Math.round(w / 3.478)),
                h: lo * 0.5,
                rows: 2,
                z: 0.054,
                width: w > 2.612 ? 1.52 : 0,
                height: 2.144,
                tile: wallFinish.render,
                kind: wallStyle.flat,
                color: lemon,
            });

            builder.box(builder.matte, stone, 0, 0.131, 0.086, w, 0.417, 0.178);
        }

        if (k === 6) {
            buildElevation(builder, {
                w,
                z: 0.066,
                n: 14,
                width: 1.284,
                h: 4.007,
                rows: 2,
                height: 2.104,
                tile: wallFinish.render,
                color: lemon,
            });

            gagarinaRow(builder, w, sign);
        } else if (k === 8) {
            roundPorch(builder, w, lo, 0, 23);
            buildShowcaseBay(builder, -1, 0.176, 7.841, 0.176, 4, 6, 2, pine, 3.417);
            sign(12, -0.824, 3.997, 0.276, 7.658, 0.846);
        } else if (k === 3) {
            buildShowcaseBay(builder, 1.287, 0.261, 3.751, 0.21, 6, 3, 1, white, 2.553);
            doorCap(builder, 1.328, 0.137, 4.979, 0x17_74_5d);
        } else {
            lowWing(builder, k, w, sign, lo);
        }
    });

    const tower = [[-42.728, 20.659], ...outline.slice(3, 10)];
    buildGlassRoof(builder, tower, top + 0.318, 0.364, ivory, gray);

    for (const [i, [x, z]] of tower.entries()) {
        const k = i + 2,
            [u, v] = tower[(i + 1) % tower.length];

        const w = Math.hypot(u - x, v - z);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            builder.box(
                builder.matte,
                0xca_93_42,
                0,
                (top + lo) * 0.5,
                -0.203,
                w + 0.033,
                top - lo + 0.451,
                0.39,
            );

            if (k === 6) {
                floors(
                    builder,
                    w,
                    lo,
                    23,
                    [
                        [5.581, BUTTER, 3, 1.458, stone],
                        [4.625, BUTTER, 0, 0.377, stone],
                        [4.919, 0xd1_8d_35, 2, 0.982, stone, 0.519],
                        [7.327, YELLOW, 1, 0.308, stone],
                        [4.02, 0xd1_98_41, 0, 1.127, stone],
                        [7.346, YELLOW, 1, 0.113, stone],
                        [5.461, BUTTER, 0, 0.661, stone],
                        [2.612, YELLOW, 0, 0.374, stone],
                    ],
                    0.592,
                );
            } else if (k === 9) {
                floors(
                    builder,
                    w,
                    lo,
                    23,
                    [
                        [7.417, 0xbd_6e_34, 1, 0.249, stone],
                        ...Array.from({length: 5}, (_, itemIndex) => [
                            [5.346, BUTTER, 1, 1.089, stone, 0.951],
                            [3.892, YELLOW, itemIndex % 2 ? 0 : 1, 0.124, stone],
                            [2.256, BUTTER, 0, 0.317, stone],
                        ]).flat(),
                        [4.661, YELLOW, 3, 1.197, stone],
                        [5.639, YELLOW, 0, 0.166, stone],
                    ],
                    0.383,
                );
            } else if (k === 8) {
                floors(
                    builder,
                    w,
                    lo,
                    23,
                    [
                        [2.181, COCOA, -1, 0.083],
                        [8.892, 0x65_4a_3d, -1, 0.113],
                        [2.35, COCOA, -1, 0.074],
                    ],
                    0.915,
                );

                for (const s of [-1, 1]) {
                    buildGlassRibbon(
                        builder,
                        [
                            [s * 5.7 - 0.64, 0.21],
                            [s * 5.7 + 0.64, 0.21],
                        ],
                        lo,
                        top,
                        {n: 1, rows: 23},
                    );
                }
            } else {
                floors(builder, w, lo, 23, flatCourses(w, 0xd4_9b_42, stone), k * 0.121);
            }
        });
    }

    builder.pose(32.481, 0, -11.322, PI * 0.5, () => buildRooftopEquipment(builder, 37, 16, top));
    builder.pose(-8.531, 0, 11.06, 0, () => buildRooftopEquipment(builder, 56, 17, top + 0.318, 5));
};
