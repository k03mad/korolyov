import {random} from '../../../../../core/planar.js';

// the real windows cut through the painted carriages on both sides
const ink = '#292a31';
const chalk = '#d8d5c9';

const ellipse = (ctx, color, x, y, w, h = w) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
};

const paintedWindow = (ctx, x, y, width, height, paint) => {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, 9);
    ctx.fillStyle = paint;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.stroke();
};

const coach = (ctx, west, rnd) => {
    ctx.fillStyle = '#d2b686';
    ctx.fillRect(0, 0, 2048, 416);

    // narrow belt of trees above the roof
    for (let i = 0; i < 530; i++) {
        const x = rnd() * 2048;
        const y = 74 + Math.cos(x * 0.024) * 8;

        ellipse(
            ctx,
            ['#80a676', '#456d55', '#617e62', '#8eb692'][i % 4],
            x,
            y + rnd() * 14,
            8 + rnd() * 28,
            11 + rnd() * 29,
        );
    }

    for (const [y, color] of [
        [94, '#394746'],
        [98, '#a4a8a4'],
        [109, '#dbd6c6'],
        [116, '#cc7875'],
        [133, '#a7acaa'],
        [287, '#d7cdbf'],
        [290, '#c8736e'],
        [309, '#988f87'],
        [312, '#686d70'],
        [383, '#475457'],
    ]) {
        ctx.fillStyle = color;
        ctx.fillRect(0, y, 2048, 416 - y);
    }

    ctx.fillStyle = '#ded9cc';

    for (let y = 321; y < 383; y += 13) {
        ctx.fillRect(0, y, 2048, 2);
    }

    const water = ctx.createLinearGradient(0, 138, 0, 279);
    water.addColorStop(0, '#386666');
    water.addColorStop(0.52, '#78a99d');
    water.addColorStop(1, '#abd4cc');

    for (let i = 0; i < (west ? 5 : 1); i++) {
        const x = (west ? 17 : 49) + i * 407;
        ctx.fillStyle = '#474944';
        ctx.fillRect(x - 4, 98, 4, 311);
        paintedWindow(ctx, x + 37, 149, 128, 45, water);
        paintedWindow(ctx, x + 37, 198, 128, 80, water);

        if (!west) {
            continue;
        }

        paintedWindow(ctx, x + 179, 141, 127, 132, chalk);
        paintedWindow(ctx, x + 317, 141, 71, 132, ink);

        for (const y of [177, 238]) {
            ctx.beginPath();
            ctx.moveTo(x + 353, y - 32);
            ctx.lineTo(x + 382, y);
            ctx.lineTo(x + 353, y + 32);
            ctx.lineTo(x + 323, y);
            ctx.fillStyle = '#d5cabb';
            ctx.fill();
        }

        // passengers seen in profile
        const u = x + 226 + 21 * rnd();
        ellipse(ctx, ink, u, 177, 20, 23);
        ellipse(ctx, ink, u + 2, 246, 39, 39);
        ctx.fillStyle = ink;
        ctx.fillRect(u - 6, 181, 14, 47);
        ctx.fillRect(u - 21, 174, 47, 7);
        ctx.fillStyle = chalk;
        ctx.fillRect(u - 10, 174, 23, 3);
        ctx.fillRect(u - 29, 237, 59, 5);
    }
};

const engine = (ctx, rnd) => {
    ctx.fillStyle = '#d4ba91';
    ctx.fillRect(0, 0, 672, 688);

    for (let i = 0; i < 550; i++) {
        const x = rnd() * 672,
            y = rnd() * 349;

        ellipse(ctx, i % 2 ? '#a69985' : '#b1aa9d', x, y, 2 + rnd() * 10, rnd() * 6);
    }

    ellipse(ctx, '#595651', 326, 450, 324, 321);
    ellipse(ctx, chalk, 334, 454, 315, 317);
    ellipse(ctx, '#282936', 337, 461, 296, 305);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(337, 461, 296, 305, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#60686a';
    ctx.fillRect(32, 310, 604, 351);

    const body = ctx.createLinearGradient(0, 330, 0, 688);

    for (const [t, col] of [
        [0, '#cad0cb'],
        [0.43, '#a3adaf'],
        [0.44, '#c2cac9'],
        [0.51, '#7393a0'],
        [0.54, '#2d71a7'],
        [1, '#304f70'],
    ]) {
        body.addColorStop(t, col);
    }

    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(187, 307);
    ctx.lineTo(382, 230);
    ctx.lineTo(483, 230);
    ctx.lineTo(619, 314);
    ctx.lineTo(619, 701);
    ctx.lineTo(187, 701);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ac534c';
    ctx.fillRect(44, 411, 574, 50);
    ctx.fillStyle = '#e2d5bf';
    ctx.fillRect(44, 454, 574, 6);

    for (const x of [154, 367]) {
        paintedWindow(ctx, x, 324, 217, 72, '#3f5058');
    }

    for (let x = 307; x < 551; x += 18) {
        ctx.fillStyle = '#252e37';
        ctx.fillRect(x, 624, 11, 67);
    }

    for (const x of [226, 567]) {
        ellipse(ctx, ink, x, 529, 18);
        ellipse(ctx, chalk, x, 529, 10);
        ellipse(ctx, ink, x, 495, 8);
    }

    ctx.fillStyle = '#182a36';
    ctx.fillRect(267, 557, 93, 42);
    ctx.fillStyle = '#c9c4b8';
    ctx.fillRect(272, 572, 80, 6);
    ctx.restore();

    for (const [x, y, r] of [
        [432, 237, 39],
        [401, 154, 29],
        [355, 99, 21],
        [296, 62, 11],
    ]) {
        ellipse(ctx, ink, x, y, r + 3);
        ellipse(ctx, chalk, x, y, r);
        ellipse(ctx, '#49555c', x, y, r * 0.64);
        ellipse(ctx, '#ded4ba', x - r * 0.18, y - r * 0.21, r * 0.19);
    }
};

const mortar = (ctx, w, h, rnd) => {
    for (let j = 0; j < h / 6.7; j++) {
        const y = j * 6.7;

        for (let x = j % 2 === 0 ? -11 : 0; x < w; x += 22) {
            ctx.fillStyle = rnd() > 0.45 ? '#ffe9c414' : '#4939321e';
            ctx.fillRect(x, y, 22, 6.7);
            ctx.fillStyle = '#3e343066';
            ctx.fillRect(x, y, 22, 1);
            ctx.fillRect(x, y, 1, 6.7);
            ctx.fillStyle = '#fff7e330';
            ctx.fillRect(x + 1, y + 1, 20, 0.8);
        }
    }
};

// all four walls share a texture, in separate bands to keep the brick scale
const sheets = [
    [768, 832, 858, 310],
    [0, 0, 2048, 416],
    [0, 832, 672, 688],
    [0, 416, 2048, 416],
];

export const buildFrameMural = (builder, face, w, base, top) => {
    const paint = builder.graphic('grabina-train', 2048, 1536, ctx => {
        const rnd = random(82_610);

        for (const [i, [x, y, width, height]] of sheets.entries()) {
            ctx.save();
            ctx.translate(x, y);
            ctx.beginPath();
            ctx.rect(0, 0, width, height);
            ctx.clip();

            if (i === 2) {
                engine(ctx, rnd);
            } else if (i === 0) {
                ctx.fillStyle = '#b89e81';
                ctx.fillRect(0, 0, width, height);
                ctx.save();
                ctx.translate(18, -194);
                ctx.scale(0.794, 0.784);
                engine(ctx, rnd);
                ctx.restore();
            } else {
                coach(ctx, i === 3, rnd);
            }

            mortar(ctx, width, height, rnd);
            ctx.restore();
        }
    });

    const [x, y, width, height] = sheets[face];

    const row = (h, v) => [
        [-w / 2, h, 0.049, (x + 1) / 2048, v],
        [w / 2, h, 0.049, (x + width - 1) / 2048, v],
    ];

    builder.skin(paint, 0xff_ff_ff, [
        row(base, 1 - (y + height - 1) / 1536),
        row(top, 1 - (y + 1) / 1536),
    ]);
};
