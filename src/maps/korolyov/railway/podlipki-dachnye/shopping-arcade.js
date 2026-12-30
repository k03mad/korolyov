import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildCladdingSheets,
    buildShutter,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildBouquetDisplay} from '../../streets/tereshkovoy/flower-shop.js';

const {PI} = Math;
const milk = 0xe6_e1_d2;
const white = 0xfd_f6_e9;
const zinc = 0x9a_99_92;
const tin = 0x74_75_79;
const stone = 0x7d_77_72;
const iron = 0x41_3b_39;
const charcoal = 0x32_2d_2d;
const umber = 0x54_33_2a;
const claret = 0x85_35_2e;
const blue = 0x33_81_b1;
const ocean = 0x14_7d_a1;
const red = 0xda_24_23;
const orange = 0xe9_58_21;

const vita = ctx => {
    ctx.save();
    ctx.translate(88, 69);
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, PI * 2);
    ctx.fillStyle = '#fffbef';
    ctx.fill();

    for (let i = 0; i < 3; i++) {
        ctx.rotate(0.237 + PI * 0.09 * i);
        ctx.beginPath();
        ctx.ellipse(-31 + i * 25, -4, 15, 48, 0.017, 0, 2 * PI);
        ctx.fillStyle = ['#88b844', '#13a773', '#389ed3'][i];
        ctx.fill();
    }

    ctx.restore();
};

const titles = [
    ['ПЕКАРНЯ', '253145', 'ffd064', 'ХЛЕБ   ·   ШАУРМА   ·   ШАШЛЫК'],
    ['ФОТОСЕРВИС', '414966', 'ffe9c9'],
    ['ФОТО НА ДОКУМЕНТЫ', 'd6dbe0', '194471', 'ПЕЧАТЬ И КОПИРОВАНИЕ'],
    ['ШАУРМА', '362321', 'ffb51e'],
    ['ТАБАК', '79282a', 'ffe6db'],
    ['ШАХ', '31241f', 'ffede4', 'ПЛОВ'],
    ['ПЛОВ ЦЕНТР', '332621', 'fbecce'],
    ['ПЛОВНАЯ', '4d3328', 'ffefef'],
    ['АПТЕКА     ВИТА', 'f26534', 'fffaf1', 'ЭКСПРЕСС', '900 94px Arial', vita],
    ['Разливные', '483f3f', 'e6e1c9', 'НАПИТКИ', 'italic bold 103px Georgia'],
    ['9—21', 'ec6c31', 'ffffff'],
    ['СЕТЬ МАГАЗИНОВ', 'a09e9c', 'b92d2e'],
    ['ЦВЕТЫ', '873b1d', 'ffce31'],
    ['САЖЕНЦЫ', '824529', 'faf1ac', 'САД И ОГОРОД'],
    ['ОБУВЬ', '772426', 'f8ecdf'],
    ['ФРУКТЫ', '2a6036', 'f0dfab'],
    ['ГАЛАНТЕРЕЯ', '205784', 'deefff'],
    ['НОСКИ', '5b5149', 'e9dfba'],
    ['КОФЕ', '463125', 'f9e3cf'],
    ['ОРЕХИ', 'c78b4b', '39251b', 'СУХОФРУКТЫ'],
    ['СВЕЖИЙ ХЛЕБ', '483224', 'f7c74d'],
    ['ПРЕССА', '24568b', 'e9f4f3'],
    ['ЧАЙ И КОФЕ', '402d20', 'f6edce'],
    ['МЁД', 'f4aa2e', '581c13'],
];

const stairs = (builder, x, y, w, z = 0.207, h = 0.593, n = 4, bar = false) => {
    const {box, metal} = builder;

    for (let i = 0; i < n; i++) {
        const v = z + i * 0.317;
        const k = h - (i * h) / n;
        box(builder.concrete, stone, x, y + k * 0.5 - 0.19, v, w, k + 0.382, 0.33);
        box(metal, zinc, x, y + k - 0.036, v + 0.168, w, 0.039, 0.017);
    }

    if (bar) {
        for (const d of [-1, 1]) {
            builder.pose(x + d * (w * 0.5 - 0.096), y, z, -PI * 0.5, () => {
                buildShopRails(builder, 0, 0.316 * n, h, 0.016, 0, iron, 2);
            });
        }
    }
};

const leadGrey = 0x52_55_58;

const bakery = (builder, i, w, y, top, sign) => {
    const {box, metal, matte} = builder;
    const side = i > 2 && i < 10;

    if (i === 0) {
        return;
    }

    box(metal, 0xd4_cd_c1, 0, top - 0.847, 0.066, w + 0.046, 1.696, 0.253);
    box(metal, blue, 0, top - 0.753, 0.191, w + 0.017, 0.593, 0.064);
    box(metal, ocean, 0, top - 0.704, 0.235, w + 0.013, 0.191, 0.034);
    box(metal, iron, 0, top + 0.051, 0.111, w + 0.052, 0.123, 0.381);
    box(metal, tin, 0, top - 1.566, 0.179, w + 0.035, 0.124, 0.237);

    if (side) {
        buildShopBay(builder, 0, 0.041, w - 0.021, y + 0.264, 2.781, {
            id: 20,
            n: 1,
            transom: 2.217,
            frame: milk,
        });

        return;
    }

    if (i === 10) {
        const l = -w * 0.5;

        buildCladdingSheets(
            builder,
            leadGrey,
            0,
            0.089,
            w,
            y,
            top - y - 1.586,
            1.07,
            1.014,
            charcoal,
        );

        buildShopBay(builder, l + 1.754, 0.119, 3.349, y + 0.341, 2.535, {
            id: 29,
            door: 1,
            frame: milk,
            n: 3,
        });

        stairs(builder, l + 1.867, y, 1.993, 0.284, 0.347, 3, true);

        buildShopBay(builder, w * 0.5 - 0.956, 0.137, 1.816, y + 0.253, 2.871, {
            id: 20,
            n: 2,
            transom: 2.203,
            frame: milk,
        });

        sign(1, l + 1.751, y + 2.704, 0.331, 3.351, 0.371);
        sign(2, l + 1.828, top - 0.776, 0.291, 3.477, 0.619, 0.07);
        sign(3, w * 0.5 - 1.139, top - 0.851, 0.293, 2.45, 0.828, 0.119);
        box(matte, 0xca_94_46, 0.771, y + 2.563, 0.119, 1.289, 0.804, 0.062);
        box(metal, iron, 0.773, y + 2.584, 0.176, 1.32, 0.081, 0.072);
        buildCondenser(builder, -0.729, y + 2.136, 0.129);

        for (let j = 0; j < 5; j++) {
            box(
                matte,
                j % 2 ? 0xa7_3a_42 : 0x50_77_8a,
                l + 0.362,
                y + 0.842 + j * 0.297,
                0.279,
                0.593,
                0.268,
                0.044,
            );

            box(matte, white, l + 0.363, y + 0.844 + j * 0.297, 0.308, 0.461, 0.091, 0.012);
        }
    } else if (i === 2) {
        buildShopBay(builder, 0, 0.083, w - 0.124, y + 0.167, 2.954, {
            n: 7,
            id: 20,
            frame: milk,
            sill: 0.297,
            door: 1,
        });

        sign(0, -0.153, top - 0.776, 0.375, w - 0.832, 1.583);
        box(metal, 0x28_35_44, 0, y + 0.336, 0.14, w - 0.233, 0.396, 0.173);

        for (const s of [-1, 1]) {
            box(metal, zinc, s * w * 0.414, top - 0.481, 0.305, 0.173, 0.304, 0.294);
        }
    } else if (i === 1) {
        const x = -1.674;

        buildShopBay(builder, x, 0.073, 3.417, y + 0.371, 2.566, {
            n: 3,
            id: 19,
            door: 1,
            frame: iron,
        });

        stairs(builder, x, y, 2.265, 0.326, 0.39, 3);
        sign(4, x, y + 2.991, 0.24, 3.666, 0.531);
        buildShutter(builder, 2.631, 0.119, 1.434, y + 0.113);
        sign(20, 1.596, top - 0.812, 0.333, 5.49, 0.862);
    }
};

const pictures = (builder, x, y, z, w, h) => {
    const art = builder.graphic('plov-board', 386, 524, (ctx, W, H) => {
        ctx.fillStyle = '#2e201b';
        ctx.fillRect(0, 0, W, H);

        for (let j = 0; j < 7; j++) {
            for (let i = 0; i < 5; i++) {
                const u = 44 + 74 * i;
                const v = 39 + 74 * j;
                const k = i + j * 5;

                const disk = (r, fill, diskX = 0, diskY = 0) => {
                    ctx.fillStyle = fill;
                    ctx.beginPath();
                    ctx.arc(u + diskX, v + diskY, r, 0, PI * 2);
                    ctx.fill();
                };

                disk(29, '#c89e59');
                disk(26, '#e1ddc2');
                disk(21, k % 3 ? '#c16b2d' : '#874532');

                for (let m = 0; m < 22; m++) {
                    const a = k + m * 2.419,
                        r = 4 + 3.073 * (m % 5);

                    disk(
                        m % 3 ? 3 : 6,
                        ['#557644', '#934e2e', '#ecd187', '#e3b674', '#c77942'][m % 5],
                        r * Math.cos(a),
                        r * Math.sin(a),
                    );
                }

                ctx.fillStyle = '#d5bea1';
                ctx.fillRect(u - 19, v + 32, 38, 2);
            }
        }
    });

    builder.box(builder.metal, umber, x, y, z, w + 0.148, h + 0.115, 0.153);
    builder.panel(art, white, x, y, z + 0.082, w, h);
};

const chai = (builder, i, w, y, top, sign) => {
    if (i !== 3 && i !== 1) {
        return;
    }

    const {box, rod, metal, matte, skin} = builder;
    const l = -w * 0.5;
    const roof = top - 1.483;

    skin(
        metal,
        umber,
        [
            [
                [l - 0.223, roof, 0.552],
                [-l + 0.218, roof, 0.552],
            ],
            [
                [l - 0.221, top + 0.174, -0.355],
                [-l + 0.221, top + 0.174, -0.355],
            ],
        ],
        true,
    );

    box(metal, charcoal, 0, roof, 0.382, w + 0.497, 0.146, 0.414);
    box(matte, 0xcc_8e_5b, 0, y + 1.457, 0.028, w, 3.151, 0.116);
    builder.level(227);

    for (let k = 0; k < 4; k++) {
        const t = 0.238 * k;

        box(
            metal,
            0x69_43_38,
            0,
            roof + t * 1.659 + 0.019,
            0.594 - t * 0.902,
            w + 0.391,
            0.037,
            0.089,
        );
    }

    for (let j = l - 0.163; j < w * 0.5 + 0.166; j += 0.326) {
        rod(metal, 0x57_31_29, [j, roof, 0.583], [j, top + 0.134, -0.289], 0.056, 0.089);
    }

    builder.level();

    if (i === 1) {
        return;
    }

    const x = -0.976;

    for (const [u, d, n] of [
        [-6.46, 4.027, 3],
        [3.491, 4.949, 4],
        [7.518, 2.129, 2],
    ]) {
        buildShopBay(builder, u, 0.117, d, y + 0.61, 2.083, {
            n,
            id: 0,
            frame: umber,
            transom: 1.679,
            sill: 0.084,
        });

        for (const s of [-1, 1]) {
            box(metal, umber, u + s * (d * 0.5 + 0.117), y + 1.661, 0.197, 0.238, 2.863, 0.236);
        }

        box(metal, umber, u, y + 0.639, 0.233, d + 0.308, 0.163, 0.259);
    }

    box(metal, claret, 0, y + 0.223, 0.078, w, 0.554, 0.207);
    box(metal, iron, 0, y + 0.016, 0.197, w, 0.235, 0.141);
    buildShopBay(builder, x, 0.132, 2.182, y + 0.597, 2.366, {n: 2, id: 0, frame: iron, door: 0});
    pictures(builder, x - 2.207, y + 1.594, 0.311, 2.015, 2.252);
    stairs(builder, x, y, 2.109, 0.961, 0.607, 4);
    box(builder.brick, claret, x, y + 0.316, 0.487, 2.227, 0.631, 0.996);

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * 1.096, y + 1.792, 0.592, 0.073, 2.542, 1.092);
        box(metal, iron, x + s * 0.967, y + 1.777, 1.142, 0.236, 2.343, 0.084);
    }

    buildRecessedEntry(builder, x, y + 0.639, 1.124, 1.756, 2.229, iron, 1);
    box(metal, charcoal, x, y + 2.991, 0.569, 2.414, 0.188, 1.418);
    box(metal, 0x44_34_32, x, y + 3.531, 1.192, 2.247, 1.099, 0.213);
    buildChannelLetters(builder, 'ШАХ', x, y + 3.794, 1.308, 1.147, 0.403, white, iron, 0.072);

    buildChannelLetters(
        builder,
        'ПЛОВ',
        x,
        y + 3.299,
        1.308,
        1.776,
        0.435,
        0xff_53_2c,
        white,
        0.062,
    );

    sign(7, 4.157, y + 2.754, 0.286, 4.379, 0.467);

    for (const s of [-1, 1]) {
        builder.pose(x + s * 1.17, y + 2.749, 0.609, -s * PI * 0.5, () => {
            sign(6, 0, 0.146, 0.037, 1.373, 0.634);
        });
    }

    box(metal, tin, 6.661, top + 0.312, -1.314, 0.173, 1.361, 0.175);
};

const apothecary = (builder, i, w, y, top, sign) => {
    if (i !== 0 && i !== 1) {
        return;
    }

    const {metal, box} = builder;
    buildCladdingSheets(builder, 0xa7_a1_9c, 0, 0.051, w, y, top - y, 1.472, 0.44, stone);
    box(metal, iron, 0, top + 0.038, 0.039, w + 0.176, 0.083, 0.194);

    if (i === 1) {
        buildShutter(builder, 0, 0.14, 1.446, y + 0.103);
        return;
    }

    const a = 3.625;

    const L = a - 6.517,
        R = a + 6.516;

    const low = y + 0.641;

    for (const [x, width, n, door, id] of [
        [R - 0.938, 1.402, 1, 0, 2],
        [5.074, 3.423, 3, -1, 2],
        [0.917, 3.227, 3, -1, 2],
        [L + 0.951, 1.474, 1, 0, 2],
        [-7.12, 5.328, 4, 2, 23],
    ]) {
        buildShopBay(builder, x, 0.107, width, low, 2.645, {
            n,
            id,
            door,
            frame: milk,
            sill: door >= 0 ? 0.121 : 0.34,
            transom: 2.013,
        });

        if (door < 0) {
            box(metal, white, x, low + 0.303, 0.201, width + 0.163, 0.102, 0.239);
        }
    }

    box(metal, orange, a, y + 3.771, 0.141, 13.55, 1.096, 0.197);
    sign(8, a + 0.14, y + 3.778, 0.254, 9.808, 1.053, 0.052);
    sign(9, -6.852, y + 3.749, 0.237, 7.357, 1.129);
    sign(10, R + 0.007, y + 2.12, 0.129, 0.711, 0.403, 0.043);

    for (const side of [0, 1]) {
        box(
            builder.lamp,
            builder.light(0x16_9b_68, 1.261),
            R - 0.433,
            y + 3.772,
            0.294,
            side ? 0.721 : 0.229,
            side ? 0.23 : 0.722,
            0.099,
        );
    }

    box(builder.concrete, stone, a, low - 0.409, 0.635, 13.146, 0.809, 1.312);
    buildShopRails(builder, L + 0.33, R - 1.846, low, low, 1.335, iron, 7);

    const d = 6.566,
        x = L + 0.676;

    box(builder.concrete, stone, x - 0.61, low - 0.46, 1.747, 2.499, 0.896, 1.012);
    box(builder.concrete, stone, x + d * 0.5, y + 0.174, 1.792, d, 0.198, 1.081, 0, 0, -0.081);
    buildShopRails(builder, x, x + d, low - 0.057, y + 0.082, 2.227, iron, 4);
    stairs(builder, R - 0.851, y, 1.789, 1.473, 0.677, 4, true);
    stairs(builder, -6.466, y, 2.496, 0.385, 0.653, 4, true);

    for (const u of [4.526, -0.588]) {
        box(metal, iron, u, low + 0.219, 1.267, 0.566, 0.145, 0.287);
        box(metal, iron, u, low + 0.487, 1.434, 0.293, 0.516, 0.288);
        box(metal, 0xdb_bc_44, u, low + 0.723, 1.444, 0.295, 0.052, 0.319);
    }
};

const bristol = (builder, i, w, y, top, sign) => {
    const {box, metal} = builder;

    if (i === 2 || i === 3) {
        return;
    }

    const trim = 0x77_75_72;
    buildCladdingSheets(builder, 0x9b_97_92, 0, 0.071, w, y, top - y - 0.416, 1.474, 0.631, trim);
    box(metal, 0x54_4d_4b, 0, top - 0.389, 0.438, w + 0.294, 0.232, 1.204);
    box(metal, zinc, 0, top - 0.199, 1.026, w + 0.248, 0.327, 0.164);

    if (i === 6) {
        buildChannelLetters(
            builder,
            'РИСТОЛЬ',
            2.621,
            top - 1.259,
            0.201,
            3.719,
            0.562,
            red,
            iron,
            0.126,
            0.774,
        );

        builder.orb(builder.lamp, white, 0.233, top - 1.253, 0.172, 0.51, 0.507, 0.089, 18);

        buildChannelLetters(
            builder,
            'Б',
            0.237,
            top - 1.251,
            0.26,
            0.587,
            0.602,
            red,
            white,
            0.063,
        );

        sign(11, -2.576, top - 1.233, 0.134, 4.14, 0.381, 0.043);

        for (let j = 0; j < 20; j++) {
            box(metal, tin, (j - 9.5) * 0.599, top - 0.539, 0.466, 0.012, 0.044, 0.856);
        }

        buildRainPipe(builder, -w * 0.5 + 0.144, top - 0.333, 0.179);
    }

    if (i === 5) {
        buildShopBay(builder, 0, 0.141, 1.733, y + 0.732, 2.552, {
            n: 1,
            door: 0,
            id: 23,
            frame: milk,
            transom: 2.252,
        });

        stairs(builder, 0, y, 2.046, 0.637, 0.738, 5, true);
        box(builder.lamp, builder.light(0xff_eb_c3), 0, top - 0.542, 0.714, 0.306, 0.064, 0.292);
    }
};

const gardenStall = (builder, i, w, y, top, sign) => {
    const {box, metal} = builder;

    buildCladdingSheets(
        builder,
        i === 1 ? 0x9d_a1_a1 : umber,
        0,
        0.057,
        w,
        y,
        top - y,
        0.465,
        1.264,
        iron,
    );

    box(metal, 0xba_54_20, 0, top - 0.484, 0.119, w + 0.12, 0.866, 0.438);

    if (i !== 1 && i !== 2) {
        if (i === 3) {
            buildShutter(builder, 1.245, 0.128, 1.317, y + 0.024);
        }

        return;
    }

    if (i === 1) {
        sign(13, 0, top - 0.517, 0.417, w - 0.37, 0.712);
        return;
    }

    for (const x of [-3.627, 3.629]) {
        buildShutter(builder, x, 0.103, 2.68, y + 0.116, 2.319, 0x9a_84_74, true);
    }

    buildShopBay(builder, -0.483, 0.077, 3.117, y + 0.104, 2.543, {
        n: 3,
        id: 8,
        door: 2,
        frame: umber,
    });

    box(metal, umber, 0.473, top - 0.561, 0.525, 3.934, 1.009, 0.466);
    sign(12, 0.428, top - 0.529, 0.785, 3.42, 0.77);
    builder.level(136);
    box(metal, iron, -2.936, y + 0.298, 0.741, 2.434, 0.541, 0.682);

    for (let loopIndex = 0; loopIndex < 5; loopIndex++) {
        buildBouquetDisplay(
            builder,
            -3.859 + loopIndex * 0.477,
            y + 0.661,
            0.764,
            8,
            loopIndex % 2,
        );
    }

    builder.level();
};

const stall = (builder, building, i, w, y, top, sign) => {
    const wrap = building.id === 32;
    const market = building.id === 2602 || building.id === 2611;
    let face;

    if (market) {
        face = 2;
    } else {
        face = wrap ? 0 : 1;
    }

    const short = w < 3.19;

    let claddingColor;

    if (wrap) {
        claddingColor = 0xb7_af_ac;
    } else {
        claddingColor = market ? 0xb7_a9_90 : 0x90_8a_7c;
    }

    buildCladdingSheets(builder, claddingColor, 0, 0.061, w, y, top - y, 1.383, 0.641, stone);

    if (i !== face && !(building.id === 2603 && i === 2) && !(building.id === 2602 && i === 1)) {
        if (w > 12) {
            for (let j = 1; j < w - 2; j += 7.483) {
                buildShutter(builder, j - w * 0.5, 0.087, 1.349, y + 0.21, 2.38);
            }
        }

        return;
    }

    const n = Math.max(1, Math.floor(w / 4.521));
    const step = w / n;

    for (let j = 0; j < n; j++) {
        const u = (j + 0.5 - n * 0.5) * step;
        const m = (j * 7 + building.id) % 10;

        if (!short) {
            buildShopBay(
                builder,
                u,
                0.106,
                step - 0.347,
                y + 0.236,
                Math.min(2.579, top - y - 0.944),
                {
                    n: Math.max(3, Math.floor(step / 1.211)),
                    id: [9, 10, 7, 3, 11, 18, 4, 9, 23, 3][m],
                    door: j % 2 ? 1 : 0,
                    frame: milk,
                },
            );

            sign(14 + m, u, top - 0.543, 0.341, step - 0.242, 0.634);
        }

        builder.box(builder.metal, umber, u - step * 0.5, top - 1.762, 0.172, 0.143, 3.544, 0.223);
    }
};

const makers = new Map([
    [2563, bakery],
    [30, chai],
    [31, apothecary],
    [2604, bristol],
    [2608, gardenStall],
]);

export const buildPodlipkiShoppingArcade = (builder, building) => {
    const draw = makers.get(building.id);
    const sign = buildStoreStrips(builder, 'grabina-arcade', titles);

    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            if (draw) {
                draw(builder, i, w, y, building.height, sign);
            } else {
                stall(builder, building, i, w, y, building.height, sign);
            }
        },
        0x75_63_54,
        stone,
    );
};
