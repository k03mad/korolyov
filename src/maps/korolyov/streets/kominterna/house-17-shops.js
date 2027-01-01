import {buildPlinth} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildEntryLights,
    buildCladding,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {shopDoors} from './house-17-plan.js';
import {buildBikeWindow} from './house-17-showroom.js';

const white = 0xef_ee_e7;
const steel = 0x9a_9b_9b;
const green = 0x08_a3_36;
const red = 0xcd_1a_24;
const zinc = 0x6a_6c_6d;

const decal = (builder, x, n) => {
    const m = builder.graphic(
        `kominterna-groceries-${n}`,
        246,
        246,
        (ctx, w, h) => {
            ctx.fillStyle = '#fffbec';
            ctx.beginPath();
            ctx.arc(123, 123, 116, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#323837';
            ctx.font = 'bold 22px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(['Горячая', 'Доставка', 'Готовая'][n], 123, 41, 131);

            if (n !== 1) {
                ctx.fillText(n === 2 ? 'еда' : 'выпечка', 123, 64);
            }

            ctx.fillStyle = n === 1 ? '#e31e2a' : '#e69a21';

            ctx.font = '900 119px Arial';
            ctx.fillText(['9⁹⁹', '30', '79'][n], n === 1 ? 107 : 135, 168, 151);
            ctx.font = 'bold 19px Arial';

            if (n === 1) {
                ctx.translate(w - 40, h - 88);
                ctx.rotate(-Math.PI * 0.5);
                ctx.fillText('МИН', 0, 0, 83);
            } else {
                ctx.fillText('от', 43, 105);
            }
        },
        true,
    );

    builder.panel(m, white, x, 1.968, 0.266, 1.613, 1.613);
};

const buildCross = (builder, x, y, z, angle = 0) => {
    builder.pose(x, y, z, angle, () => {
        for (const [w, h] of [
            [0.783, 0.235],
            [0.235, 0.783],
        ]) {
            builder.box(builder.metal, white, 0, 0, 0, w, h, 0.16);

            builder.box(
                builder.lamp,
                builder.light(0x00_82_42),
                0,
                0,
                w > h ? 0.098 : 0.106,
                w - 0.058,
                h - 0.058,
                0.034,
            );
        }
    });
};

const buildPharmacy = builder => {
    const {box, metal} = builder;
    const {x, width, depth, y} = shopDoors[0];

    buildChannelLetters(
        builder,
        'АПТЕКИ',
        -13.653,
        3.892,
        0.478,
        2.594,
        0.504,
        white,
        0x0a_63_36,
        0.098,
    );

    buildCross(builder, -11.788, 3.892, 0.513);

    buildChannelLetters(
        builder,
        'ГОРЗДРАВ',
        -9.252,
        3.892,
        0.478,
        3.949,
        0.504,
        white,
        0x0a_63_36,
        0.098,
    );

    box(metal, zinc, -5.348, 3.892, 0.718, 0.068, 0.15, 0.747);

    for (const s of [-1, 1]) {
        buildCross(builder, -5.35 + s * 0.074, 3.892, 1.117, -s * Math.PI * 0.5);
    }

    box(metal, 0x56_5b_61, x, 1.688, 0.228, 1.861, 2.748, 0.133);
    box(metal, 0x9f_9f_a2, x, 1.666, 0.324, 1.774, 2.648, 0.091);
    box(metal, 0x33_36_3c, x + 0.619, 1.385, 0.406, 0.129, 0.073, 0.124);

    for (let i = 0; i < 5; i++) {
        box(metal, zinc, x + 0.538, 3.1 + i * 0.046, 0.321, 0.353, 0.022, 0.041);
    }

    const arrow = builder.graphic('gorzdrav-to-five', 192, 236, (ctx, w, h) => {
        ctx.fillStyle = '#00985b';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fffcf0';
        ctx.fillRect(31, 18, 14, 47);
        ctx.fillRect(15, 35, 46, 14);
        ctx.font = '900 28px Arial';
        ctx.fillText('АПТЕКИ', 12, 93, 163);
        ctx.fillText('ГОРЗДРАВ', 12, 121, 168);
        ctx.beginPath();
        ctx.moveTo(21, 164);
        ctx.lineTo(119, 164);
        ctx.lineTo(119, 142);
        ctx.lineTo(169, 179);
        ctx.lineTo(119, 217);
        ctx.lineTo(119, 196);
        ctx.lineTo(21, 196);
        ctx.fill();
    });

    builder.panel(arrow, white, x - 0.384, 1.808, 0.377, 0.721, 0.903);
    buildStoop(builder, x, 0.253, width, y, 1, 0.165, depth - 0.253);
};

const buildFiveEntry = builder => {
    const {box, metal, granite} = builder;
    const {x, width, depth, y} = shopDoors[1];
    box(metal, green, x, 1.916, 0.183, width + 0.578, 2.973, 0.172);
    buildShowcaseBay(builder, x, 0.272, 1.795, y, 16, 2, 0, green, 2.67, 2);
    buildChainLetters(builder, 'five', x, 3.892, 0.471, 4.729, 0.881);
    const left = x - width * 0.5;
    const divider = left + 1.399;
    const right = x + width * 0.5;
    const start = 1.171;
    const base = 0.132;
    const fall = y - base;
    const run = depth - start;

    box(granite, steel, x, 0.196, 0.722, width, 0.572, 0.918);

    box(
        metal,
        steel,
        (divider + left) * 0.5,
        y - fall * 0.5 - 0.037,
        start + run * 0.5,
        divider - left,
        0.071,
        Math.hypot(run, fall),
        0,
        Math.atan2(fall, run),
    );

    for (let i = 0; i < 3; i++) {
        box(
            granite,
            0xb7_b2_aa,
            (divider + right) * 0.5,
            y - i * 0.121 - 0.232,
            start + ((i + 0.5) * run) / 3,
            right - divider,
            0.464,
            run / 3,
        );
    }

    for (const u of [left, divider, right]) {
        buildSteelRail(builder, u, 0.452, u, start, y, y, 0.901, 1.341, steel);
        buildSteelRail(builder, u, start, u, depth, y, base, 0.901, 1.275, steel);
    }

    for (const u of [1.046, 6.387]) {
        buildEntryLights(builder, u, 3.344, 0.382, 1.716, 1);
    }

    builder.drum(granite, 0x93_91_8b, 5.896, 0.576, 2.737, 0.266, 0.829, 0.273, 13);
    builder.drum(metal, 0x37_38_37, 5.896, 1.002, 2.737, 0.245, 0.026);
};

export const buildKominternaShops = (builder, w) => {
    const {box, metal} = builder;
    const left = -w * 0.5;
    const start = left + 2.691;
    const end = 8.084;
    const center = (end + start) * 0.5;
    const width = end - start;

    builder.pose((left + start) * 0.5, 0, 0, 0, () => {
        buildElevation(builder, {
            w: 2.697,
            h: 3.817,
            z: 0.058,
            base: 0.634,
            width: 0,
            color: 0xd9_c3_9d,
            tile: wallFinish.whiteBrick,
        });

        buildPlinth(builder, 2.688, 0.082, 0.651, -1, 0x87_43_44);

        const plate = builder.graphic(
            'kominterna-address-17',
            320,
            123,
            (ctx, widthPx, heightPx) => {
                ctx.fillStyle = '#fffcf6';
                ctx.fillRect(0, 0, widthPx, heightPx);
                ctx.fillStyle = '#1f3b6a';
                ctx.textAlign = 'center';
                ctx.font = 'bold 21px Georgia';
                ctx.fillText('УЛИЦА', 160, 38);
                ctx.font = 'bold 36px Georgia';
                ctx.fillText('КОМИНТЕРНА', 160, 93, 298);
            },
        );

        builder.panel(plate, white, -0.633, 3.024, 0.115, 1.089, 0.408);
        box(metal, white, -0.631, 2.631, 0.128, 0.447, 0.352, 0.081);
        builder.panel(builder.letters('17'), 0x1f_37_88, -0.631, 2.631, 0.181, 0.494, 0.319);
    });

    box(metal, 0x89_85_7d, center, 0.096, 0.02, width, 1.047, 0.248);

    buildCladding(
        builder,
        center,
        0.139,
        width,
        0.327,
        3.404,
        0xb9_b9_b8,
        1.182,
        1.077,
        0x70_74_73,
    );

    box(metal, green, center, 3.89, 0.187, width + 0.132, 0.994, 0.507);
    box(metal, 0x99_a1_95, center, 4.432, 0.263, width + 0.269, 0.116, 0.551);

    for (const [a, b, id] of [
        [start + 0.056, -9.434, 2],
        [-6.635, 1.882, 16],
        [5.713, 8.036, 16],
    ]) {
        const span = b - a;
        const n = Math.round(span / 1.327);

        buildShopBay(builder, (a + b) * 0.5, 0.225, span, 0.484, 2.897, {
            id,
            n,
            frame: white,
            sill: 0.231,
            transom: 2.131,
        });

        builder.level(102);

        for (let i = 0; i < n; i++) {
            const mid = a + ((i + 0.5) * span) / n;

            for (let j = 0; j < 4; j++) {
                box(
                    metal,
                    white,
                    mid + (j - 1.5) * 0.249,
                    0.996,
                    0.248,
                    0.109,
                    0.513,
                    0.019,
                    0,
                    0,
                    i % 2 ? 0.766 : -0.766,
                );
            }
        }

        builder.level();
    }

    decal(builder, -4.509, 0);
    decal(builder, -0.241, 1);
    decal(builder, -19.831, 2);
    buildPharmacy(builder);
    buildFiveEntry(builder);

    const bristol = shopDoors[2];
    box(metal, 0x8e_24_21, 14.344, 1.752, 0.154, 12.473, 3.46, 0.171);
    box(metal, 0xc6_23_20, 14.431, 3.897, 0.199, 12.674, 0.991, 0.473);

    const sign = builder.graphic(
        'bristol-kominterna',
        702,
        128,
        ctx => {
            ctx.fillStyle = '#fffcf3';
            ctx.beginPath();
            ctx.arc(65, 64, 59, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = 'bold 89px Arial';
            ctx.fillStyle = '#ad2026';
            ctx.fillText('Б', 35, 95, 65);
            ctx.font = 'bold 108px Arial';
            ctx.fillStyle = '#fffcf3';
            ctx.fillText('ристоль', 128, 95, 562);
        },
        true,
    );

    builder.panel(sign, 0x68_16_15, 10.927, 3.859, 0.474, 4.831, 0.872);
    builder.panel(sign, white, 10.896, 3.888, 0.489, 4.831, 0.872);
    buildShowcaseBay(builder, bristol.x, 0.281, 1.782, bristol.y, 17, 2, 0, white, 2.931, 2);

    buildStoop(
        builder,
        bristol.x,
        0.302,
        bristol.width,
        bristol.y,
        2,
        0.131,
        bristol.depth - 0.628,
    );

    buildShowcaseBay(builder, 15.742, 0.272, 9.123, 0.54, 17, 7, -1, white, 2.784);

    const mts = shopDoors[3];
    box(metal, red, 22.458, 1.665, 0.137, 3.894, 3.481, 0.247);
    box(metal, white, 27.343, 3.917, 0.492, 13.512, 0.962, 1.158);
    box(metal, red, mts.x, 3.937, 1.089, 1.042, 1.017, 0.09);

    for (const [x, y, t] of [
        [-0.259, 4.176, 'М'],
        [0.251, 4.176, 'Т'],
        [0.237, 3.718, 'С'],
    ]) {
        builder.panel(builder.letters(t), white, mts.x + x, y, 1.151, 0.836, 0.337);
    }

    buildShowcaseBay(builder, mts.x, 0.293, 1.478, mts.y, 29, 1, 0, 0xc7_17_24, 2.803);
    buildStoop(builder, mts.x, 0.343, mts.width, mts.y, 1, 0.181, mts.depth - 0.343);
    buildBikeWindow(builder);
};
