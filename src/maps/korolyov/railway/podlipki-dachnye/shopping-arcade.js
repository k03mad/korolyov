import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildArchedAwning,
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

import {buildCornerPavilion} from './corner-pavilion.js';
import {buildPlatformShed} from './east-parking.js';
import {buildStationBooth} from './north-underpass.js';
import {buildPlatformLane} from './platform-lane.js';
import {buildPlatformMarket} from './platform-market.js';
import {buildGrabinaProduceStand} from './produce-stand.js';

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
    ['ИЗГОТОВЛЕНИЕ', '25232a', 'f63c32', 'КЛЮЧЕЙ'],
    ['КЛЮЧИ', '423344', 'f2eee8', 'ЛЮБОЙ СЛОЖНОСТИ'],
    ['шаурма →', '452422', 'ffa42b', 'ШАШЛЫК   ·   НАПИТКИ'],
    ['ШАУРМА', '362321', 'ffb51e'],
    ['ПЛОВ ЦЕНТР', '432f28', 'fff3de'],
    ['БОЧОНОК', '514442', 'f7f0e2', '', '900 101px Arial'],
    ['Разливные', '514442', 'f7f0e2', 'НАПИТКИ', 'bold 103px Arial'],
    ['9—21', 'ec6c31', 'ffffff'],
    ['АПТЕКА     ВИТА', 'f26534', 'fffaf1', 'ЭКСПРЕСС', '900 94px Arial', vita],
    ['СЕТЬ МАГАЗИНОВ', 'a09e9c', 'b92d2e'],
];

const stairs = (builder, x, y, w, z = 0.207, h = 0.593, n = 4, bar = false, tread = 0.317) => {
    const {box, metal} = builder;

    for (let i = 0; i < n; i++) {
        const v = z + i * tread;
        const k = h - (i * h) / n;
        box(builder.concrete, stone, x, y + k * 0.5 - 0.19, v, w, k + 0.382, tread + 0.013);
        box(metal, zinc, x, y + k - 0.036, v + (tread + 0.019) * 0.5, w, 0.039, 0.017);
    }

    if (bar) {
        for (const d of [-1, 1]) {
            builder.pose(x + d * (w * 0.5 - 0.096), y, z, PI * 0.5, () => {
                buildShopRails(builder, -tread * 0.473, tread * (n - 0.547), h, 0.016, 0, iron, 2);
            });
        }
    }
};

const leadGrey = 0x52_55_58;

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

const grill = (builder, i, w, y, top, sign) => {
    const {box, metal, matte} = builder;

    if (i === 0) {
        return;
    }

    box(metal, 0xd4_cd_c1, 0, top - 0.847, 0.066, w + 0.046, 1.696, 0.253);
    box(metal, iron, 0, top + 0.051, 0.111, w + 0.052, 0.123, 0.381);
    box(metal, tin, 0, top - 1.566, 0.179, w + 0.035, 0.124, 0.237);

    if (i !== 1) {
        box(metal, blue, 0, top - 0.753, 0.191, w + 0.017, 0.593, 0.064);
        box(metal, ocean, 0, top - 0.704, 0.235, w + 0.013, 0.191, 0.034);
    }

    if (i === 10) {
        const x = -w * 0.5 + 1.567;

        buildCladdingSheets(
            builder,
            leadGrey,
            0,
            0.089,
            w,
            y,
            top - y - 1.586,
            2.1,
            1.412,
            charcoal,
        );

        box(matte, 0x68_53_45, x + 0.156, y + 1.517, 0.123, 3.257, 3.182, 0.052);

        buildShopBay(builder, x, 0.171, 1.789, y + 0.423, 2.236, {
            id: 29,
            frame: milk,
            n: 2,
            sill: 0.072,
            transom: 1.168,
        });

        box(metal, 0x35_97_9c, x - 0.457, y + 0.962, 0.214, 0.76, 0.857, 0.047);
        box(metal, 0x82_ad_4a, x - 0.457, y + 0.94, 0.242, 0.75, 0.078, 0.018);
        box(metal, iron, x, y + 1.55, 0.369, 1.976, 0.078, 0.586);
        buildArchedAwning(builder, x, y + 2.882, 2.329, 0.856, 0.24, leadGrey);
        sign(0, x, y + 2.693, 0.447, 2.147, 0.492);
        sign(1, x + 1.287, y + 2.152, 0.202, 0.621, 0.674, 0.038);

        for (let j = 0; j < 4; j++) {
            const t = y + 0.638 + j * 0.314;
            box(matte, j === 3 ? red : 0x42_7c_9b, x + 1.288, t, 0.202, 0.621, 0.3, 0.032);
            box(matte, white, x + 1.287, t, 0.226, 0.437, 0.049, 0.017);
        }

        box(builder.concrete, stone, x, y + 0.079, 0.702, 1.817, 0.681, 1.454);
        buildShopRails(builder, x - 0.89, x + 0.89, y + 0.42, y + 0.42, 1.401, milk, 2);

        for (const s of [-1, 1]) {
            builder.pose(x + 0.901 * s, y, 0.739, -s * PI * 0.5, () =>
                stairs(builder, 0, 0, 1.369, 0.143, 0.285, 2, false, 0.294),
            );

            buildShopRails(
                builder,
                x + s * 0.89,
                x + s * 1.472,
                y + 0.42,
                y + 0.093,
                1.401,
                milk,
                1,
            );
        }

        box(matte, 0xb6_87_46, 0.684, y + 2.639, 0.124, 1.164, 0.784, 0.084);
        box(metal, iron, 0.684, y + 2.603, 0.18, 1.19, 0.059, 0.053);
        buildCondenser(builder, -0.835, y + 2.499, 0.131);
        const u = w * 0.5 - 0.921;

        buildShopBay(builder, u, 0.137, 1.816, y + 0.253, 2.735, {
            id: 0,
            n: 2,
            transom: 2.022,
            frame: milk,
        });

        buildShutter(builder, 0.628, 0.068, 1.058, y + 0.108, 2.048, leadGrey);

        const tools = builder.graphic('grabina-tools', 236, 142, (ctx, width, height) => {
            ctx.fillStyle = '#bad8e8';
            ctx.fillRect(0, 0, width, height);
            ctx.translate(112, 82);
            ctx.rotate(-0.77);

            for (let j = 0; j < 4; j++) {
                ctx.fillStyle = ['#235c92', '#387bbd', '#5c9cc7', '#7abacb'][j];
                ctx.fillRect(-179, -92 + j * 32, 362, 32);
            }

            ctx.fillStyle = '#17293f';
            ctx.fillRect(22, -63, 9, 116);
            ctx.fillRect(-14, -67, 71, 20);
            ctx.fillRect(17, 7, 19, 49);
            ctx.rotate(1.48);
            ctx.fillStyle = '#faf9ea';
            ctx.fillRect(-18, -29, 12, 104);
            ctx.fillRect(-39, -42, 54, 23);
            ctx.fillStyle = '#234d80';

            for (let j = 0; j < 5; j++) {
                ctx.fillRect(-34 + j * 9, -45, 6, 16);
            }
        });

        builder.panel(tools, white, u - 0.177, top - 0.766, 0.271, 2.117, 1.321);
    } else if (i === 2) {
        buildShopBay(builder, 0, 0.083, w - 0.124, y + 0.167, 2.824, {
            n: 7,
            id: 0,
            frame: milk,
            sill: 0.208,
            door: 1,
        });

        sign(2, 0.484, top - 1.034, 0.347, 3.308, 0.931);
        box(metal, 0x28_35_44, 0, y + 0.259, 0.14, w - 0.233, 0.334, 0.173);

        for (const [x, text] of [
            [-1.938, 'ШАШЛЫК'],
            [1.942, 'ШАУРМА'],
        ]) {
            buildChannelLetters(
                builder,
                text,
                x,
                top - 0.319,
                0.375,
                3.364,
                0.463,
                0x22_26_30,
                white,
                0.087,
                1.3,
                false,
            );
        }
    } else if (i === 1) {
        const x = -w * 0.5 + 1.604;

        buildShopBay(builder, x, 0.073, 2.219, y + 0.413, 2.352, {
            n: 2,
            id: 0,
            door: 0,
            frame: milk,
        });

        stairs(builder, x - 0.464, y, 1.868, 0.343, 0.395, 3);
        box(metal, umber, x + 1.453, y + 2.989, 0.463, 5.057, 0.135, 1.728);
        sign(3, x - 0.329, y + 2.773, 0.348, 2.457, 0.54);

        buildShopBay(builder, x + 2.669, 0.125, 2.608, y + 0.991, 1.624, {
            n: 2,
            id: 0,
            frame: milk,
        });

        box(matte, umber, x + 2.654, y + 0.931, 0.384, 2.771, 0.085, 0.737);
        pictures(builder, x + 4.972, y + 1.61, 0.173, 1.429, 2.311);
        buildShutter(builder, 3.537, 0.096, 1.343, y + 0.075, 2.377);

        buildChannelLetters(
            builder,
            'ШАШЛЫК   ШАУРМА',
            -1.843,
            top - 0.489,
            0.284,
            5.862,
            0.353,
            white,
            iron,
            0.067,
        );
    } else {
        buildShopBay(builder, 0, 0.041, w - 0.021, y + 0.253, 2.735, {
            id: 0,
            n: 1,
            transom: 2.022,
            frame: milk,
        });
    }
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
        [2.302, 3.465, 3],
        [5.343, 1.947, 2],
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

    box(metal, milk, 5.336, y + 1.238, 0.371, 2.139, 0.062, 0.734);
    box(matte, 0xbf_a9_8d, 7.976, y + 1.64, 0.121, 2.723, 2.808, 0.162);
    box(metal, umber, 7.976, y + 3.023, 0.416, 2.786, 0.135, 1.228);

    for (let j = 0; j < 20; j++) {
        box(matte, 0x9b_80_64, 6.712 + j * 0.134, y + 2.041, 0.233, 0.081, 1.522, 0.076);
    }

    box(metal, claret, 0, y + 0.223, 0.078, w, 0.554, 0.207);
    box(metal, iron, 0, y + 0.016, 0.197, w, 0.235, 0.141);
    buildShopBay(builder, x, 0.132, 2.182, y + 0.597, 2.366, {n: 2, id: 0, frame: iron, door: 0});
    const bay = x - 1.955;
    box(builder.brick, umber, bay, y + 1.52, 0.735, 1.622, 3.027, 1.457);
    pictures(builder, bay, y + 1.711, 1.467, 1.316, 1.892);
    box(metal, umber, bay, y + 3.019, 0.855, 1.808, 0.102, 1.646);
    builder.level(118);

    for (let k = 0; k < 6; k++) {
        for (let j = 0; j < 8; j++) {
            box(
                builder.glass,
                0x6a_8a_8c,
                bay - 0.823,
                y + 0.901 + j * 0.224,
                0.204 + k * 0.212,
                0.043,
                0.205,
                0.195,
            );
        }
    }

    builder.level();
    stairs(builder, x, y, 2.109, 0.961, 0.607, 4);
    box(builder.brick, claret, x, y + 0.316, 0.487, 2.227, 0.631, 0.996);

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * 1.096, y + 1.792, 0.592, 0.073, 2.542, 1.092);
        box(metal, iron, x + s * 0.967, y + 1.777, 1.142, 0.236, 2.343, 0.084);
    }

    buildRecessedEntry(builder, x, y + 0.639, 1.124, 1.756, 2.229, iron, 1);
    box(metal, charcoal, x, y + 2.991, 0.569, 2.414, 0.188, 1.418);
    box(metal, 0x44_34_32, x, y + 3.531, 1.192, 2.247, 1.099, 0.213);
    buildChannelLetters(builder, 'ПЛОВ', x, y + 3.796, 1.308, 1.643, 0.416, white, iron, 0.074);
    buildChannelLetters(builder, 'ЦЕНТР', x, y + 3.305, 1.308, 1.884, 0.413, white, iron, 0.063);
    builder.orb(metal, 0xb6_97_56, x, y + 4.313, 1.218, 0.328, 0.328, 0.073, 17);

    for (const s of [-1, 1]) {
        builder.pose(x + s * 1.17, y + 2.749, 0.609, -s * PI * 0.5, () =>
            sign(4, 0, 0.146, 0.037, 1.373, 0.634),
        );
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

    const low = y + 0.642;

    for (const [x, width, n, door, id] of [
        [9.012, 1.323, 1, 0, 2],
        [4.858, 3.682, 4, -1, 2],
        [0.566, 3.758, 3, -1, 2],
        [-3.76, 3.147, 2, -1, 23],
        [-7.492, 2.788, 3, 1, 23],
    ]) {
        buildShopBay(builder, x, 0.107, width, low, 2.645, {
            n,
            id,
            door,
            frame: milk,
            sill: door >= 0 ? 0.121 : 0.411,
            transom: 2.013,
        });

        if (door < 0) {
            box(metal, white, x, low + 0.389, 0.201, width + 0.163, 0.102, 0.239);
        }
    }

    const split = -1.821;
    const length = w * 0.5 - split;
    box(metal, orange, split + length * 0.5, y + 3.839, 0.141, length, 1.138, 0.197);
    sign(8, 3.7, y + 3.838, 0.254, 9.808, 1.112, 0.052);
    box(metal, orange, 10.024, y + 2.139, 0.141, 0.529, 0.769, 0.103);
    sign(7, 10.024, y + 2.183, 0.199, 0.49, 0.263, 0);

    for (const side of [0, 1]) {
        box(
            builder.lamp,
            builder.light(0x16_9b_68, 1.261),
            9.826,
            y + 3.843,
            0.294,
            side ? 0.721 : 0.229,
            side ? 0.23 : 0.722,
            0.099,
        );
    }

    box(metal, 0x51_44_42, -6.134, y + 3.845, 0.141, 8.628, 1.148, 0.19);
    sign(5, -8.589, y + 3.832, 0.257, 3.687, 1.058, 0);
    sign(6, -3.941, y + 3.839, 0.257, 4.173, 1.059, 0);
    builder.orb(metal, 0xe3_d6_a6, -6.308, y + 3.834, 0.28, 0.457, 0.453, 0.076, 14);

    for (let k = 0; k < 5; k++) {
        const angle = k * 2.514;

        builder.orb(
            metal,
            k % 2 ? 0x7d_9b_4d : 0x5e_7e_48,
            -6.316 + Math.sin(angle) * 0.167,
            y + 3.841 + Math.cos(angle) * 0.124,
            0.349,
            0.113,
            0.149,
            0.061,
            8,
        );
    }

    buildCondenser(builder, -9.821, y + 2.819, 0.166);
    box(metal, iron, -4.619, y + 1.783, 0.144, 1.348, 1.327, 0.063);
    pictures(builder, -4.614, y + 1.782, 0.208, 1.263, 1.229);

    const left = -5.659,
        right = 7.718;

    const rise = 0.594;
    const run = right - left;
    const tilt = Math.atan2(rise, run);

    box(
        builder.concrete,
        stone,
        (left + right) * 0.5,
        low - rise * 0.5 - 0.412,
        0.847,
        Math.hypot(run, rise),
        0.811,
        1.462,
        0,
        0,
        tilt,
    );

    buildShopRails(builder, left, right, low - rise, low, 1.563, iron, 9);

    for (let k = 1; k < 63; k++) {
        if (k % 7 !== 0) {
            box(
                metal,
                iron,
                left + (run * k) / 63,
                low - rise + (rise * k) / 63 + 0.478,
                1.567,
                0.024,
                0.868,
                0.024,
            );
        }
    }

    box(builder.concrete, stone, 9.021, low - 0.452, 0.752, 2.629, 0.896, 1.528);
    buildShopRails(builder, right, 8.133, low, low, 1.562, iron, 1);
    stairs(builder, 9.012, y, 1.721, 1.454, 0.642, 4, true, 0.266);
    box(builder.concrete, stone, -7.653, low - 0.421, 0.784, 3.951, 0.832, 1.634);

    builder.pose(-9.633, y, 0.895, PI * 0.5, () =>
        stairs(builder, 0, 0, 1.422, 0.136, 0.636, 4, true),
    );

    buildShopRails(builder, -9.633, left, low, low, 1.579, iron, 3);

    for (const u of [7.651, -6.059]) {
        box(metal, iron, u, low + 0.214, 1.485, 0.396, 0.145, 0.263);
        box(metal, iron, u, low + 0.441, 1.521, 0.267, 0.46, 0.277);
        box(metal, 0xdb_bc_44, u, low + 0.621, 1.534, 0.269, 0.057, 0.294);
    }
};

const bristol = (builder, i, w, y, top, sign) => {
    const {box, metal} = builder;

    const trim = 0x77_75_72;
    buildCladdingSheets(builder, 0x9b_97_92, 0, 0.071, w, y, top - y - 0.416, 1.474, 0.631, trim);
    box(metal, 0x54_4d_4b, 0, top - 0.389, 0.438, w + 0.734, 0.232, 1.204);
    box(metal, 0x58_4a_40, 0, top - 0.199, 1.026, w + 0.788, 0.327, 0.164);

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

        sign(9, -2.576, top - 1.233, 0.134, 4.14, 0.381, 0.043);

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

        box(builder.concrete, stone, 0, y + 0.244, 0.251, 2.073, 0.967, 0.746);
        stairs(builder, 0, y, 2.046, 0.579, 0.738, 5, true, 0.267);

        for (const x of [-1.068, 1.068]) {
            box(metal, red, x, y + 2.617, 0.113, 0.297, 0.392, 0.038);
            box(metal, white, x, y + 2.688, 0.137, 0.176, 0.046, 0.023);
        }

        box(builder.lamp, builder.light(0xff_eb_c3), 0, top - 0.542, 0.714, 0.306, 0.064, 0.292);
    }
};

const cornerShop = (builder, i, w, y, top) => {
    if (i === 3) {
        return;
    }

    const {box, metal} = builder;
    buildCladdingSheets(builder, 0xab_a8_a5, 0, 0.07, w, y, top - y, 1.387, 0.727, tin);
    box(metal, 0x68_48_3a, 0, top - 0.39, 0.169, w + 0.246, 0.779, 0.372);

    if (i !== 0) {
        return;
    }

    const x = 0.36;

    buildShopBay(builder, x, 0.121, 2.665, y + 0.421, 2.178, {
        id: 17,
        n: 2,
        door: 1,
        sill: 0.19,
        frame: milk,
    });

    for (let j = 0; j < 4; j++) {
        box(metal, 0x95_87_76, x, y + 2.459 + j * 0.046, 0.263, 2.709, 0.039, 0.089);
    }

    box(metal, milk, x, y + 2.608, 0.353, 2.912, 0.182, 0.226);
    box(metal, 0x36_55_41, x - 0.573, y + 1.61, 0.158, 0.737, 0.729, 0.047);
    box(builder.matte, white, x - 0.573, y + 1.667, 0.193, 0.463, 0.056, 0.025);
    box(builder.concrete, stone, x, y + 0.121, 0.486, 2.197, 0.602, 1.001);
    stairs(builder, x, y, 2.182, 1.054, 0.293, 2, true);

    for (const dir of [-1, 1]) {
        builder.pose(x + dir, y, 0.178, PI * 0.5, () =>
            buildShopRails(builder, 0, 0.842, 0.426, 0.426, 0, iron, 1),
        );
    }
};

const serviceShed = (builder, i, w, y, top) => {
    const {metal, box} = builder;
    box(metal, 0x68_48_41, 0, top * 0.5, 0.013, w, top + 0.418, 0.123);
    box(metal, umber, 0, top, 0.062, w + 0.165, 0.103, 0.197);
    builder.level(112);

    for (let j = 0.1; j < w; j += 0.19) {
        box(metal, 0x7d_5d_55, j - w * 0.5, top * 0.5, 0.088, 0.064, top + 0.034, 0.043);
    }

    if (i === 1) {
        buildShutter(builder, 0.284, 0.119, 1.108, y + 0.14, 2.103, 0x6a_47_3c);
    }

    builder.level();
};

const makers = new Map([
    [15_174, buildCornerPavilion],
    [2563, grill],
    [30, chai],
    [31, apothecary],
    [2604, bristol],
    [2608, buildGrabinaProduceStand],
    [2609, buildStationBooth],
    [32, cornerShop],
    [2603, serviceShed],
]);

export const buildPodlipkiShoppingArcade = (builder, building) => {
    if (building.id === 15_176) {
        buildPlatformShed(builder, building);
        return;
    }

    if (building.id === 2605 || building.id === 15_175) {
        buildPlatformLane(builder, building);
        return;
    }

    if (building.id === 2602 || building.id === 2611) {
        buildPlatformMarket(builder, building);
        return;
    }

    const draw = makers.get(building.id);
    const sign = buildStoreStrips(builder, 'grabina-arcade', titles);

    buildShopShell(
        builder,
        building,
        (i, w, y) => draw(builder, i, w, y, building.height, sign),
        0x75_63_54,
        stone,
    );

    if (building.id === 2604) {
        builder.pose(0, 0, 0, building.a, () =>
            buildHippedRoof(builder, building.w + 1.295, building.l + 1.222, building.height, {
                tint: 0x5e_4d_43,
                lift: 1.324,
                hip: 3.691,
                flues: 0,
                guards: false,
            }),
        );
    }
};
