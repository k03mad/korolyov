import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildTimberDeck,
    buildRooftopEquipment,
    buildKidsSign,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    rectangle,
    buildCladding,
    buildChainLetters,
    buildCargoDoor,
    buildEntryLights,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math;
const iron = 0x34_3b_45;
const taupe = 0xbc_b8_b2;
const concrete = 0x95_96_9a;
const panel = 0xd4_cd_c4;

const cream = 0xee_e9_e2,
    maroon = 0x8e_37_28,
    top = 15.543;

const captions = [
    ['ЛЕСНАЯ  14', 'e9e9e4', '243d58', 'Т О Р Г О В Ы Й   Ц Е Н Т Р'],
    ['САЛОН КРАСОТЫ', '302f39', 'eceae5'],
    ['ЭКО   МЯСО №1', '52382e', 'b0d557'],
    ['ПОНЧИК', '482f26', 'e5aa49'],
    ['Универсам', 'c32233', 'fff9e9'],
    ['SAVA MARI', '333342', 'f9f0e2'],
    ['БРОСЬ ВЫЗОВ', 'f2bd43', 'bf3142'],
    ['СТИРКА • ЧИСТКА', '225692', 'fffdf3'],
    ['ПОДАРКИ   СУВЕНИРЫ', 'c7d556', 'a12d29'],
    ['АРТЕЗИЯ', 'e8b011', '941829', 'ЦЕНТР   ТАНЦА'],
    ['ЕДИНОБОРСТВА', '363b47', 'f8f6e1', 'СИБИРЬ'],
    ['Детский мир', '315487', 'ffffff'],
    ['ОПТИКА', 'f5f2e9', 'd82a34'],
    ['Товары для дома', 'c3793d', 'fff4e6'],
    ['ПЕКАРНЯ', '4d4041', 'fdf3e4'],
    ['ЛАБОРАТОРИЯ', 'f0ece1', '167aa8'],
];

const eastFace = (builder, tag) => {
    const {box, metal} = builder;

    for (const [j, y] of [5.711, 9.253, 12.775].entries()) {
        for (const [x, n] of [
            [-16.472, 1],
            [-12.471, 1],
            [-7.413, 1],
            [-1.731, 1],
            [4.715, 1],
            [8.627, 2],
            [13.305, 1],
            [16.604, 1],
        ]) {
            if ((x < 0 && j === 0) || (x === -16.472 && j === 2)) {
                continue;
            }

            buildOfficeLights(
                builder,
                x,
                0.121,
                n,
                y,
                n === 2 ? 0.952 : 1.034,
                j === 2 ? 0.991 : 1.419,
            );
        }
    }

    for (const x of [-16.386, -9.491, -6.49, 1.396, 4.542, 16.597]) {
        buildOfficeLights(builder, x, 0.12, 1, 1.587, 1.024, 1.487);
    }

    const door = 8.77;
    box(metal, maroon, door, 3.519, 0.261, 8.936, 1.156, 0.681);
    tag(0, door, 3.516, 0.743, 4.63, 1.151);
    buildShowcaseBay(builder, door, 0.204, 8.091, 0.163, 7, 8, 2, cream, 2.857, 4);
    box(builder.concrete, concrete, door, 0.041, 0.777, 8.172, 0.38, 1.377);
    box(builder.concrete, concrete, door, 0.024, 1.642, 8.637, 0.168, 0.409);

    for (const s of [-1, 1]) {
        buildSteelRail(
            builder,
            door + s * 4.227,
            0.348,
            door + s * 4.227,
            1.71,
            0.198,
            0.064,
            0.851,
        );
    }

    buildEntryLights(builder, door, 2.931, 0.469, 7.23);
    tag(1, 1.453, 4.894, 0.219, 4.973, 0.634);
    buildChainLetters(builder, 'five', door - 0.437, 4.879, 0.132, 5.041, 0.74, '#c32227');
    buildChainLetters(builder, 'ozon', 14.707, 4.886, 0.122, 3.587, 0.688);
    buildKidsSign(builder, 7.012, 8.242, 0.171, 13.053, 0.984);

    buildChannelLetters(
        builder,
        'XFIT',
        3.971,
        11.923,
        0.18,
        2.779,
        0.774,
        0xc0_e0_56,
        iron,
        0.143,
        1.271,
        true,
        -0.132,
    );

    buildChannelLetters(
        builder,
        'ФИТНЕС  КЛУБ',
        10.43,
        11.84,
        0.151,
        7.369,
        0.594,
        0x68_b7_2d,
        0x58_73_3a,
        0.127,
        2.331,
    );

    box(metal, 0xb8_9c_5f, 8.59, 11.821, 0.073, 14.007, 0.054, 0.107);

    buildChannelLetters(
        builder,
        'КЛУБ ЕДИНОБОРСТВ',
        -10.533,
        8.241,
        0.125,
        8.365,
        0.454,
        0x32_35_3a,
        0xe5_e2_dd,
    );

    buildChannelLetters(
        builder,
        'УЛЫБКА РАДУГИ',
        -10.438,
        5.324,
        0.151,
        7.482,
        0.469,
        0xcd_2c_5b,
        0xf3_ee_eb,
    );

    buildChannelLetters(
        builder,
        'ЗДРАВСИТИ  АПТЕКА',
        -7.873,
        3.587,
        0.14,
        6.347,
        0.459,
        0x36_a6_c4,
        cream,
    );

    buildShowcaseBay(builder, -7.93, 0.171, 5.923, 0.262, 2, 5, 4, cream, 2.709);
    tag(14, -15.527, 3.091, 0.177, 3.528, 0.598);
    buildShowcaseBay(builder, -15.49, 0.179, 3.392, 0.137, 4, 3, 1, cream, 2.65);
    box(builder.concrete, concrete, -8.126, 0.049, 0.716, 6.587, 0.353, 1.336);

    for (const x of [-14.04, -12.549]) {
        buildAirConditioner(builder, x, 10.117, 0.128);
    }

    const u = 15.929;
    box(metal, 0xb7_b1_a3, u, 1.261, 0.412, 1.202, 2.313, 0.716);
    box(metal, 0x64_64_69, u, 1.822, 0.817, 0.797, 0.615, 0.108);
    box(builder.glass, 0x84_b2_cc, u, 1.831, 0.886, 0.648, 0.471, 0.106);
    box(metal, 0x62_5e_55, u, 1.212, 0.798, 0.694, 0.103, 0.119);
    builder.level(169);
    const curve = [];

    for (let i = 0; i < 11; i++) {
        const t = (i / 10 - 0.5) * Math.PI;
        curve.push([u + 1.501 * Math.sin(t), 2.677 + 0.656 * Math.cos(t), 1.389]);
    }

    builder.line(metal, iron, curve, 0.061, 0.061);
    builder.skin(metal, 0x71_43_38, [curve.map(([x, y]) => [x, y, 0.084]), curve]);
    builder.skin(metal, 0x63_3f_31, [curve, curve.map(([x, y]) => [x, y, 0.084])]);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            iron,
            [u + s * 1.456, 2.226, 0.104],
            [u + s * 1.456, 2.664, 1.379],
            0.046,
        );
    }

    builder.level();
};

const northFace = (builder, tag) => {
    for (const x of [-12.418, -7.446, -2.841, 1.753, 6.247, 10.731]) {
        for (let i = 0; i < 3; i++) {
            const y = 5.684 + i * 3.431;

            if (x < 0 && x > -9 && i !== 1) {
                builder.box(builder.metal, 0xcb_b1_6d, x, y + 0.657, 0.136, 4.438, 1.784, 0.188);
            } else {
                buildOfficeLights(builder, x, 0.104, 2, y, 1.208, 1.439);
            }
        }
    }

    for (const [i, x, y] of [
        [4, 6.642, 13.705],
        [5, 6.642, 11.735],
        [6, 10.594, 11.27],
        [7, 10.554, 8.29],
        [8, 6.642, 9.916],
        [9, 6.642, 8.091],
        [10, 6.642, 6.334],
        [11, -2.858, 13.688],
    ]) {
        tag(i, x, y, 0.361, 3.731, 1.648);
    }

    buildChannelLetters(builder, 'XFIT', 16.555, 11.91, 0.176, 3.36, 0.829, 0x80_a9_39, iron);

    // перед главной стеной тянется низкий ряд магазинов в деревянной обшивке
    const bays = [
        [-15.04, 9.837, 20, 3, 7],
        [-4.524, 10.751, 18, 2, 1],
        [10.592, 18.792, 4, -1, 13],
    ];

    for (const [x, width, id, i, door] of bays) {
        const y = builder.ground(0, 0) + 0.039;
        builder.box(builder.matte, 0x52_41_3b, x, 1.814, 1.099, width, 3.943, 2.302);

        buildShowcaseBay(
            builder,
            x,
            2.311,
            width - 0.257,
            y,
            id,
            Math.round(width / 1.125),
            door,
            iron,
            2.561,
        );

        buildTimberDeck(builder, x, 2.288, width, 3.177, 1.071, 0x85_55_36);

        if (i > 0) {
            tag(i, x, 3.174, 2.649, i === 2 ? 5.293 : 3.71, 0.627);
        }

        builder.box(builder.metal, iron, x, 3.769, 1.337, width + 0.058, 0.129, 2.623);
        builder.box(builder.concrete, concrete, x, 0.106, 2.64, width, 0.286, 0.533);
        buildEntryLights(builder, x, 2.589, 2.487, width - 0.518);
    }

    buildSteelRail(builder, 2.053, 3.163, 12.388, 3.163, 0.041, 0.023, 0.829, 1.653, 0x52_56_5d);
};

const southFace = builder => {
    const {box, metal} = builder;

    for (const [x, h] of [
        [-14.296, 12.411],
        [-7.871, 6.127],
        [11.301, 8.23],
        [17.013, 10.33],
    ]) {
        buildOfficeLights(builder, x, 0.117, 2, h, 1.018, 1.44);
    }

    for (const s of [-1, 1]) {
        box(metal, iron, s * 4.727, 7.938, 0.182, 0.123, 14.859, 0.209);
        box(metal, 0x7d_7a_71, s * 4.727, 0.476, 0.285, 0.178, 0.882, 0.227);
    }

    buildCargoDoor(builder, -12.181, 0.097, 3.649, 0.092, 3.129);
    buildShowcaseBay(builder, -3.149, 0.119, 8.372, 0.142, 7, 7, 2, iron, 2.883);
    buildCondensers(builder, 9.324, 0.101, 3.967, 3);
    box(metal, 0x3c_39_37, 11.408, 0.063, 0.193, 10.417, 0.431, 0.356);
};

export const buildLesnaya14ShoppingCentre = builder => {
    const tag = buildStoreStrips(builder, 'lesnaya-centre', captions);

    buildArcadeShell(builder, rectangle(42.121, 36.996), top, panel, (i, w) => {
        buildCladding(builder, 0, 0.038, w, 0.083, top, panel, 1.191, 1.144, 0x9b_95_8d);
        builder.box(builder.metal, iron, 0, top - 0.153, 0.028, w + 0.058, 0.295, 0.18);
        builder.box(builder.metal, 0x50_52_54, 0, 0.206, 0.038, w + 0.081, 0.755, 0.161);

        if (i === 3) {
            eastFace(builder, tag);
        }

        if (i === 2) {
            northFace(builder, tag);
        }

        if (i === 0) {
            southFace(builder);
        }

        if (i === 1) {
            for (const x of [-13, -7, 7, 13]) {
                for (const y of [6.34, 9.71]) {
                    buildOfficeLights(builder, x, 0.122, 1, y, 1.355, 1.529);
                }
            }

            buildCargoDoor(builder, 6.175, 0.12, 4.244, -0.145, 3.557);
            buildCondensers(builder, 1.643, 0.119, 5.618, 4);
        }
    });

    buildRooftopEquipment(builder, 41, 36, top, 6);
    builder.box(builder.metal, panel, 2.781, top + 0.605, 0.119, 27.333, 1.336, 21.418);
    builder.box(builder.metal, iron, 2.781, top + 1.314, 0.119, 27.478, 0.093, 21.559);

    for (const x of [-6.031, 8.891]) {
        builder.drum(builder.metal, iron, x, top + 2.938, -6.554, 0.073, 4.023, 0.048, 8);

        for (let i = 0; i < 3; i++) {
            const a = (i * PI * 2) / 3;

            builder.box(
                builder.metal,
                taupe,
                x + Math.sin(a) * 0.28,
                top + 4.107,
                -6.55 + Math.cos(a) * 0.28,
                0.378,
                1.433,
                0.158,
                -a,
            );
        }
    }
};

export const buildLesnaya14Pavilion = builder => {
    const tag = buildStoreStrips(builder, 'lesnaya-centre', captions);

    buildArcadeShell(builder, rectangle(26.931, 12.486), 5.808, panel, (i, w) => {
        buildCladding(
            builder,
            0,
            0.043,
            w,
            0.111,
            5.647,
            i === 3 ? 0xb0_a9_9b : 0xc2_bb_b2,
            1.236,
            1.144,
        );

        builder.box(builder.metal, iron, 0, 5.669, 0.072, w + 0.151, 0.328, 0.315);

        if (i === 1) {
            tag(12, 1.894, 4.529, 0.25, 5.288, 0.88);
            buildShowcaseBay(builder, 1.426, 0.152, 6.334, 0.167, 12, 6, 2, cream, 3.772, 2);
            builder.box(builder.metal, 0xa9_80_56, 1.465, 3.613, 1.068, 7.127, 0.146, 2.051);

            for (const s of [-1, 1]) {
                builder.rod(
                    builder.metal,
                    iron,
                    [1.465 + s * 3.311, 5.122, 0.086],
                    [1.465 + s * 3.311, 3.697, 1.943],
                    0.065,
                );
            }
        } else if (i === 2) {
            buildShowcaseBay(builder, -6.359, 0.154, 11.761, 0.073, 2, 9, 5, iron, 3.273, 2);
            buildShowcaseBay(builder, 6.418, 0.154, 12.517, 0.067, 14, 10, 3, cream, 3.084, 2);
            buildChainLetters(builder, 'cityDrug', -6.137, 4.156, 0.188, 6.123, 0.915, '#1b9052');
            buildChainLetters(builder, 'fourPaws', 6.744, 4.152, 0.186, 6.968, 0.873, '#ffffff');
            buildEntryLights(builder, 0, 3.529, 0.202, 23.43, 7);
        } else if (i === 3) {
            buildCargoDoor(builder, 6.537, 0.091, 3.982, 0.043, 3.527);
            buildCondensers(builder, -6.341, 0.121, 3.166, 2);
        } else {
            buildShowcaseBay(builder, 2.877, 0.139, 3.168, 0.116, 7, 3, 0, cream, 2.648);
            buildOfficeLights(builder, -2.536, 0.151, 2, 1.026, 1.063, 1.241);
        }
    });

    buildRooftopEquipment(builder, 26.898, 12.118, 5.796, 2);
};
