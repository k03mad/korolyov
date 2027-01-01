import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {basementLid, plantRacks, rearLift, servicePlatform, westWing} from './kanyon-plan.js';

const sand = 0xc4_9e_73;
const plinth = 0x47_39_35;
const silver = 0x9b_9e_a1;
const steel = 0x4c_4b_49;
const cream = 0xe6_e3_d7;

const casement = (builder, x, w, upper = false) => {
    const y = upper ? 5.103 : 2.013;
    const h = upper ? 1.751 : 0.941;
    builder.box(builder.matte, 0x33_2e_29, x, y + h / 2, 0.153, w + 0.263, h + 0.224, 0.069);

    buildShopBay(builder, x, 0.197, w, y, h, {
        n: 2,
        id: 22,
        frame: 0xb8_b9_b5,
        sill: 0.038,
        tint: 0x96_ab_b9,
    });

    builder.box(builder.metal, steel, x, y - 0.048, 0.246, w + 0.247, 0.068, 0.271);
};

const wallLamp = (builder, x, y) => {
    builder.box(builder.metal, steel, x, y, 0.245, 0.384, 0.264, 0.217, 0, 0.369);

    builder.box(
        builder.lamp,
        builder.light(0xff_f6_e7, 0.953),
        x,
        y - 0.05,
        0.369,
        0.309,
        0.183,
        0.048,
        0,
        0.369,
    );
};

const condenserRack = (builder, {x, w, depth, top, rows, count}, index) => {
    const {box, metal, rod} = builder;
    const frame = [0x71_46_33, 0x3c_4d_41, 0xc1_bf_bb][index];
    const y = top - 0.733 - (rows - 1) * 0.924;

    for (const s of [-1, 1]) {
        const u = x + s * (w / 2 - 0.117);
        box(metal, frame, u, top / 2 - 0.137, depth - 0.098, 0.059, top + 0.268, 0.063);
        rod(metal, frame, [u, 0.225, depth - 0.093], [u, top - 0.538, 0.173], 0.056);
        rod(metal, frame, [u, y, 0.136], [u, y, depth], 0.058);
    }

    for (let i = 0; i < rows; i++) {
        const level = y + 0.924 * i;
        box(metal, frame, x, level, depth * 0.5 + 0.053, w, 0.077, depth - 0.077);
        const n = i && index === 2 ? 2 : count;

        for (let j = 0; j < n; j++) {
            const offset = x + ((j - (n - 1) * 0.5) * w) / count;

            buildCondenser(
                builder,
                offset,
                level + 0.413,
                depth - 0.593,
                1,
                Math.min(w / count - 0.138, 1.005),
            );
        }
    }

    if (index === 1) {
        box(metal, steel, x, top + 0.057, depth * 0.51, w + 0.392, 0.137, depth + 0.285, 0, 0.137);

        for (let i = 0; i < 9; i++) {
            box(metal, silver, x + w * 0.366, 2.77 + 0.28 * i, depth, 0.518, 0.044, 0.055);
        }

        for (const s of [-1, 1]) {
            box(metal, steel, x + w * 0.366 + s * 0.245, 3.763, depth, 0.043, 2.991, 0.051);
        }
    }
};

const loadingBay = builder => {
    const {box, metal, concrete} = builder;
    const {x, w, depth, height} = servicePlatform;
    box(concrete, 0x90_84_73, x, height * 0.5, depth * 0.5, w, height, depth);
    buildShutter(builder, x, 0.231, 2.54, height, 2.569, silver, true);
    box(metal, silver, x, 3.47, depth * 0.5, w + 0.108, 0.135, depth + 0.156, 0, 0.123);
    wallLamp(builder, x, 3.16);

    const lift = rearLift;

    box(
        metal,
        0x83_88_8d,
        lift.x,
        lift.height * 0.5,
        lift.depth * 0.5,
        lift.w,
        lift.height,
        lift.depth,
    );

    box(
        metal,
        steel,
        lift.x,
        lift.height,
        lift.depth * 0.5,
        lift.w + 0.182,
        0.142,
        lift.depth + 0.164,
    );

    const lid = basementLid;
    box(concrete, steel, lid.x, 0.115, lid.depth / 2, lid.w, 0.393, lid.depth);

    box(
        metal,
        0x78_65_55,
        lid.x,
        0.536,
        lid.depth / 2,
        lid.w + 0.059,
        0.063,
        lid.depth + 0.092,
        0,
        0.261,
    );

    builder.level(137);

    for (const s of [-1, 0, 1]) {
        box(
            metal,
            plinth,
            lid.x + s * lid.w * 0.493,
            0.574,
            lid.depth / 2,
            0.049,
            0.051,
            lid.depth + 0.087,
            0,
            0.261,
        );
    }

    for (let i = 0; i <= 12; i++) {
        box(
            metal,
            silver,
            lift.x + (i / 12 - 0.5) * lift.w,
            lift.height * 0.5,
            lift.depth,
            0.049,
            lift.height,
            0.048,
        );
    }

    builder.level();
};

const railwaySide = builder => {
    const {box, metal} = builder;

    for (const x of [-14.467, -7.814, -2.163, 7.027, 12.175]) {
        if (x < 0) {
            casement(builder, x, 2.013);
        }

        casement(builder, x, 2.132, true);
    }

    for (const x of [-17.224, -10.65, -4.773, 0.732, 8.399, 17.177]) {
        buildRainPipe(builder, x, 7.812, 0.208);
    }

    for (const x of [-5.891, -0.331]) {
        buildCondenser(builder, x, 2.912, 0.173);
    }

    for (const x of [-16.822, 16.187]) {
        wallLamp(builder, x, 4.212);
    }

    plantRacks.forEach((q, i) => condenserRack(builder, q, i));
    loadingBay(builder);

    buildChannelLetters(
        builder,
        'АПТЕКА',
        -15.31,
        4.476,
        0.217,
        3.368,
        0.529,
        cream,
        plinth,
        0.097,
    );

    const red = 0x9e_2c_38;

    for (const y of [5.737, 6.668]) {
        box(metal, steel, -4.882, y, 0.425, 3.287, 0.038, 0.057);

        for (const s of [-1, 1]) {
            box(metal, steel, -4.882 + s * 1.516, y, 0.261, 0.043, 0.054, 0.324);
        }
    }

    buildChannelLetters(
        builder,
        'ЭЛИТ',
        -5.809,
        6.361,
        0.459,
        1.542,
        0.479,
        red,
        plinth,
        0.081,
        1.03,
        false,
    );

    buildChannelLetters(
        builder,
        'ТУР',
        -3.868,
        6.361,
        0.459,
        1.151,
        0.479,
        red,
        plinth,
        0.081,
        1.03,
        false,
    );

    box(metal, red, -4.882, 5.874, 0.487, 3.284, 0.253, 0.107);
    builder.panel(builder.letters('ТУРАГЕНТСТВО'), cream, -4.882, 5.884, 0.56, 2.045, 0.192);

    const sizes = builder.graphic('kanyon-sizes', 88, 626, (ctx, w, h) => {
        ctx.fillStyle = '#efece5';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 83px Arial';
        ctx.fillStyle = '#414043';

        [...'БОЛЬШИЕ'].forEach((letter, i) =>
            ctx.fillText(letter, w / 2, ((i + 0.5) * h) / 7, w - 7),
        );
    });

    box(metal, cream, -12.914, 5.643, 0.221, 0.529, 3.344, 0.141);
    builder.panel(sizes, 0xff_ff_ff, -12.914, 5.643, 0.302, 0.517, 3.334);
    box(metal, cream, -10.342, 4.237, 0.245, 4.633, 0.535, 0.113);

    builder.panel(
        builder.letters('РАЗМЕРЫ 2 этаж'),
        0x37_38_3b,
        -10.342,
        4.253,
        0.322,
        4.383,
        0.417,
    );
};

export const buildKanyonServiceWall = (builder, i, w) => {
    const {box, metal, matte} = builder;
    const rear = i === 0;
    const top = rear ? 7.794 : 4.129;

    if (rear) {
        box(matte, plinth, 0, 5.972, -0.086, w, 3.79, 0.224);
    }

    buildCladdingSheets(builder, plinth, 0, 0.129, w + 0.108, -0.284, 1.556, 1.11, 0.734, steel);

    buildCladdingSheets(
        builder,
        sand,
        0,
        0.117,
        w + 0.141,
        1.272,
        top - 1.272,
        1.107,
        0.953,
        0x85_66_51,
    );

    if (rear) {
        railwaySide(builder);
    } else if (i === 1) {
        const {x, depth, height, w: span} = westWing;
        box(matte, plinth, x, 0.484, depth * 0.5, span, 1.514, depth);
        box(matte, sand, x, 2.184, depth * 0.5, span, 1.892, depth);
        buildCladdingSheets(builder, sand, x, depth + 0.021, span, 1.234, height - 1.234);
        box(metal, steel, x, height, depth * 0.5, span + 0.324, 0.138, depth + 0.484, 0, 0.126);
        wallLamp(builder, -2.325, 3.628);

        builder.pose(x - span * 0.5, 0, depth * 0.559, Math.PI * 0.5, () => {
            buildShutter(builder, 0, 0.043, 0.773, 0.366, 2.061, plinth);
            box(builder.concrete, steel, 0, 0.084, 0.368, 0.903, 0.181, 0.659);
            box(builder.concrete, steel, 0, 0.211, 0.211, 0.903, 0.303, 0.384);
        });
    } else {
        casement(builder, -4.927, 2.208);
        wallLamp(builder, 0.305, 3.697);
        wallLamp(builder, -8.029, 3.697);
    }
};

export const buildKanyonGable = (builder, west) => {
    buildCladdingSheets(builder, sand, 0, 0.117, 23.652, 4.129, 3.653, 1.105, 0.946, 0x85_66_51);

    if (west) {
        casement(builder, -1.284, 2.226, true);

        const posters = builder.graphic('kanyon-gable', 1512, 298, (ctx, w, h) => {
            const line = (x, y, label, size, ink, width) => {
                ctx.fillStyle = ink;
                ctx.font = `bold ${size}px Arial`;
                ctx.fillText(label, x, y, width);
            };

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b9da7f';
            ctx.fillRect(0, 0, w, h);
            line(186, 60, 'ЦЕНЫ ЕЩЁ НИЖЕ', 37, '#454132', 345);
            line(186, 99, 'С КАРТОЙ', 27, '#913e4d', 243);
            ctx.fillStyle = '#30508a';
            ctx.beginPath();
            ctx.arc(236, 211, 79, 0, 2 * Math.PI);
            ctx.fill();
            line(236, 218, 'FIX price', 31, '#fbfff7', 134);
            ctx.fillStyle = '#e7e4dc';
            ctx.fillRect(377, 0, 384, h);
            line(568, 125, 'Аксессуары', 47, '#373637', 326);
            line(568, 167, 'Защитные стёкла', 24, '#484438', 327);

            ctx.fillStyle = '#324a4e';
            ctx.fillRect(761, 0, 377, h);

            for (const [i, t] of [
                'ЭКО•БИО',
                'МАГАЗИН',
                'ВСЁ ДЛЯ ЗДОРОВЬЯ',
                'ПРАВИЛЬНОЕ ПИТАНИЕ',
                'НАТУРАЛЬНАЯ КОСМЕТИКА',
                'ТРАВЫ',
                '2 ЭТАЖ',
            ].entries()) {
                line(945, 42 + 38 * i, t, i < 2 || i === 6 ? 42 : 19, '#efede1', 308);
            }

            for (const [i, t] of [
                'Более 2000',
                'необходимых',
                'товаров для',
                'всей семьи',
            ].entries()) {
                line(1327, 71 + 45 * i, t, 37, '#536143', 342);
            }

            line(1327, 268, 'fix-price.com', 31, '#355e84', 281);
        });

        for (const [i, x] of [-8.095, -4.419, 4.984, 9.331].entries()) {
            const r = i === 2 ? 1.291 : 1.75;
            builder.box(builder.metal, steel, x, 6.393, 0.206, r * 2 + 0.067, 2.862, 0.147);

            const row = (y, v) => [
                [x - r, y, 0.292, i / 4 + 0.002, v],
                [x + r, y, 0.292, (i + 1) / 4 - 0.002, v],
            ];

            builder.skin(posters, 0xff_ff_ff, [row(5.007, 0), row(7.776, 1)]);
        }

        wallLamp(builder, -7.707, 8.231);
    } else {
        casement(builder, -6.526, 2.207, true);
    }
};
