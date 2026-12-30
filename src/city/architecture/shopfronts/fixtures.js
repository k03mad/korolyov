import {stores} from '../../shops/catalog.js';
import {drawChainSign} from '../../shops/chain-signs.js';
import {buildChannelLetters} from '../../shops/channel-letters.js';

import {buildShopBay} from './arcade.js';
import {buildCladdingSheets} from './fittings.js';

const {PI} = Math,
    half = PI * 0.5;

const tin = 0xb6_b8_b9;
const slate = 0x5d_68_6c;
const iron = 0x36_3b_3e;
const concrete = 0x98_95_8e;

// a recessed seam between the cassettes shows only at street distance
export const buildCladding = (
    builder,
    x,
    z,
    w,
    lo,
    hi,
    color,
    step = 1.447,
    rise = 1.031,
    edge = 0x77_79_7a,
) => {
    buildCladdingSheets(builder, color, x, z, w, lo, hi - lo, step, rise, edge);
};

export const rectangle = (w, d) => [
    [w * 0.5, d * 0.5],
    [-w * 0.5, d * 0.5],
    [-w * 0.5, -d * 0.5],
    [w * 0.5, -d * 0.5],
];

export const buildAirConditioner = (builder, x, y, z, color = 0xe0_de_d8) => {
    const {box, metal, matte} = builder;
    builder.level(244);
    box(matte, color, x, y, z + 0.25, 0.889, 0.667, 0.407);
    box(metal, slate, x, y - 0.377, z + 0.253, 1.067, 0.087, 0.527);

    builder.pose(
        x - 0.116,
        y,
        z + 0.476,
        0,
        () => {
            builder.drum(metal, slate, 0, 0, 0, 0.259, 0.041, 0.262, 12);
        },
        1,
        half,
    );

    builder.level(82);

    for (let i = 0; i < 5; i++) {
        box(metal, tin, x - 0.116, y + (i - 2) * 0.082, z + 0.507, 0.417, 0.019, 0.016);
    }

    box(metal, 0x33_74_82, x + 0.322, y + 0.226, z + 0.464, 0.133, 0.067, 0.028);
    builder.level();
};

export const buildCargoDoor = (
    builder,
    x,
    z,
    width,
    lo = 0.131,
    h = 3.236,
    shade = 0x82_89_8c,
    hood = true,
) => {
    const {box, metal, matte} = builder;
    box(matte, iron, x, lo + h * 0.5, z + 0.073, width + 0.179, h + 0.131, 0.14);
    box(metal, shade, x, lo + h * 0.5, z + 0.144, width, h, 0.034);

    if (hood) {
        box(metal, iron, x, lo + h + 0.217, z + 0.544, width + 0.774, 0.11, 1.204, 0, 0.106);

        for (const s of [-1, 1]) {
            const u = x + s * (width * 0.5 - 0.091);

            builder.rod(
                metal,
                slate,
                [u, lo + h + 0.62, z + 0.031],
                [u, lo + h + 0.208, z + 0.973],
                0.053,
                0.066,
            );
        }
    }

    builder.level(160);
    const n = Math.round(h / 0.226);

    for (let j = 1; j < n; j++) {
        box(metal, slate, x, lo + (j * h) / n, z + 0.167, width, 0.023, 0.019);
    }

    box(metal, iron, x, lo + 0.21, z + 0.192, 0.376, 0.052, 0.075);
    builder.level();
};

export const buildStoop = (
    builder,
    x,
    z,
    w,
    y,
    count = 2,
    h = 0.148,
    landing = 0.867,
    rails = count >= 4,
) => {
    const {box, metal, granite} = builder;
    const gap = 0.326;
    const run = (count - 1) * gap;
    const lo = y - count * h;

    box(
        granite,
        concrete,
        x,
        (lo + y) * 0.5 - 0.226,
        z + landing * 0.5,
        w,
        y - lo + 0.451,
        landing,
    );

    for (let i = 1; i < count; i++) {
        box(
            granite,
            0xb7_b2_aa,
            x,
            y - i * h - 0.173,
            z + landing + (i - 0.5) * gap,
            w,
            0.346,
            gap + 0.003,
        );

        box(
            metal,
            0x67_69_6a,
            x,
            y - i * h - 0.013,
            z + landing + i * gap - 0.036,
            w,
            0.027,
            0.059,
        );
    }

    if (!rails) {
        return;
    }

    builder.level(230);

    for (const s of [-1, 1]) {
        if ((s < 0 && rails === 'right') || (s > 0 && rails === 'left')) {
            continue;
        }

        const u = x + s * (w * 0.5 - 0.117);

        for (const y0 of [0.548, 0.934]) {
            builder.line(
                metal,
                tin,
                [
                    [u, y + y0, z + 0.14],
                    [u, y + y0, z + landing],
                    [u, lo + h + y0, z + landing + run],
                ],
                0.05,
                0.05,
                7,
            );
        }

        for (const v of [0.154, landing, landing + run - 0.01]) {
            box(metal, tin, u, (v > landing ? lo + h : y) + 0.449, z + v, 0.07, 0.947, 0.071);
        }
    }

    builder.level();
};

export const buildEntryLights = (builder, x, y, z, w, number = 3, tint = 0xff_ee_d1) => {
    for (let i = 0; i < number; i++) {
        const u = x + ((i + 0.5) / number - 0.5) * w;
        builder.box(builder.metal, slate, u, y, z, 0.498, 0.1, 0.152);
        builder.box(builder.lamp, builder.light(tint, 1.179), u, y - 0.058, z, 0.482, 0.027, 0.13);
    }
};

export const birdGlass = (
    builder,
    x,
    z,
    w,
    y,
    h,
    {n = 9, door = 4, frame = 0xed_ed_eb, count = 1, sill = 0.168, circles = true} = {},
) => {
    buildShopBay(builder, x, z, w, y, h, {
        n,
        door,
        frame,
        leaves: count,
        sill,
        transom: 2.237,
        id: 17,
        tint: 0xb8_c3_b9,
    });

    if (!circles) {
        return;
    }

    builder.level(198);

    for (let i = 0; i < n; i++) {
        if ((i >= door && i < door + count) || i % 4 === 0) {
            continue;
        }

        const u = x + ((i + 0.5) / n - 0.5) * w;
        const size = Math.min((0.403 * w) / n, 0.376 + 0.16 * Math.cos(i * 1.72));

        builder.pose(
            u,
            y + h * (0.473 + 0.21 * Math.sin(i * 1.68)),
            z + 0.042,
            0,
            () => {
                builder.drum(builder.matte, 0xec_c2_12, 0, 0, 0, size, 0.023, size, 15);
            },
            1,
            half,
        );
    }

    builder.level();
};

// lettering fixed straight onto metal fins or glass, without a fascia
export const buildChainLetters = (builder, key, x, y, z, w, h, color = stores[key].fg) => {
    const fg = /^[a-f0-9]{6}$/i.test(color) ? `#${color}` : color;

    const front = builder.graphic(
        `shop-letters-${key}${fg}`,
        896,
        158,
        (c, b, a) => {
            c.scale(b / 512, a / 90);
            drawChainSign(c, {...stores[key], fg}, true);
        },
        true,
    );

    builder.panel(front, 0x22_25_2c, x + 0.014, y - 0.026, z, w, h);
    builder.panel(front, builder.light(0xff_ff_ff, 1.077), x, y, z + 0.089, w, h);
};

export const buildPharmacySign = (builder, x, y, z, w, height) => {
    const green = 0x00_93_58;

    for (const s of [-1, 1]) {
        const u = x + s * (w - height) * 0.5;

        for (const k of [0, 1]) {
            const a = k ? height * 0.32 : height,
                b = k ? height : height * 0.32;

            builder.box(builder.metal, 0xef_ef_ed, u, y, z + 0.072, a + 0.081, b + 0.082, 0.167);

            builder.box(
                builder.lamp,
                builder.light(green, 1.38),
                u,
                y,
                z + 0.169 + 0.008 * k,
                a,
                b,
                0.034,
            );
        }
    }

    const span = w - height * 2.479;

    buildChannelLetters(
        builder,
        'АПТЕКИ',
        x,
        y + height * 0.253,
        z + 0.041,
        span * 0.812,
        height * 0.367,
        0xea_ff_f8,
        green,
        0.118,
    );

    buildChannelLetters(
        builder,
        'ГОРЗДРАВ',
        x,
        y - height * 0.212,
        z + 0.044,
        span,
        height * 0.371,
        0xea_ff_f8,
        green,
        0.117,
    );
};

// the current supermarket roof sign omits the small descriptor printed on fascia boards
export const buildCloverSign = (builder, x, y, z, w, h, pale = false) => {
    const front = builder.graphic(
        pale ? 'shop-clover-white' : 'shop-clover-roof',
        1152,
        158,
        (ctx, b) => {
            ctx.save();
            ctx.translate(81, 78);

            for (const color of ['#00a453', '#01843c', '#7cdc32', '#19603d']) {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.moveTo(0, -5);
                ctx.bezierCurveTo(-11, -15, -28, -26, -28, -46);
                ctx.bezierCurveTo(-28, -83, 28, -83, 28, -46);
                ctx.bezierCurveTo(28, -26, 11, -15, 0, -5);
                ctx.fill();
                ctx.rotate(Math.PI * 0.5);
            }

            ctx.restore();
            ctx.font = '900 151px Arial';
            ctx.textAlign = 'left';
            ctx.fillStyle = pale ? '#f9f8f2' : '#069947';
            ctx.letterSpacing = '-5px';
            ctx.fillText('Перекрёсток', 169, 119, b - 183);
        },
        true,
    );

    builder.panel(front, 0x13_41_30, x + 0.025, y - 0.034, z, w, h);
    builder.panel(front, builder.light(0xff_ff_ff, 1.333), x, y, z + 0.125, w, h);
};
