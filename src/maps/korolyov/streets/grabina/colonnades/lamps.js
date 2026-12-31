// small paintings on the transformer house north of 9/1
const sides = [-1, 1];
const ink = '#233041';
const blue = '#406aa5';

const disc = (ctx, x, y, r, tint, h = r, a = 0) => {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.ellipse(x, y, r, h, a, 0, Math.PI * 2);
    ctx.fill();
};

const paintCurtain = (ctx, x, s) => {
    ctx.save();
    ctx.translate(x, 0);
    ctx.scale(s, 1);

    for (const [k, tint] of ['#be4d26', '#902b20', '#d76734', '#aa3824'].entries()) {
        const span = 94 - 19 * k;
        ctx.fillStyle = tint;
        ctx.beginPath();
        ctx.moveTo(1, 63);
        ctx.lineTo(span, 63);
        ctx.quadraticCurveTo(span * 0.71, 181, 9, 253);
        ctx.quadraticCurveTo(span * 0.75, 311, span * 0.88, 356);
        ctx.lineTo(1, 356);
        ctx.fill();
    }

    disc(ctx, 10, 253, 15, ink, 6);
    ctx.restore();
};

const paintBulb = (ctx, x, y, w) => {
    const light = ctx.createRadialGradient(x + 2, y, 1, x, y, w * 1.25);
    light.addColorStop(0, '#fff9cf');
    light.addColorStop(0.51, '#f1e7a9');
    light.addColorStop(0.667, '#7c725f');
    light.addColorStop(1, '#e6be65');
    disc(ctx, x, y, w, light, 49);
    ctx.fillStyle = ink;
    ctx.fillRect(x - 8, y + 42, 16, 24);
    ctx.fillRect(x - 3, y + 63, 6, 36);

    for (const s of sides) {
        disc(ctx, x + 11 * s, y + 83, 12, ink, 4, -s * 0.673);
    }
};

const paintHouse = (ctx, x, y) => {
    const tone = ctx.createLinearGradient(x, y, x, 370);
    tone.addColorStop(0, '#242444');
    tone.addColorStop(1, '#796795');
    ctx.fillStyle = tone;
    ctx.fillRect(x, y, 78, 372 - y);
    ctx.beginPath();
    ctx.moveTo(x, y + 1);
    ctx.lineTo(x + 17, y - 18);
    ctx.lineTo(x + 62, y - 18);
    ctx.lineTo(x + 78, y + 1);
    ctx.fill();
    ctx.fillRect(x + 48, y - 29, 9, 18);
    ctx.fillStyle = '#efe7b2';

    for (const v of [13, 24, 51, 63]) {
        ctx.fillRect(x + v, y + 11, 4, 9);
    }
};

const paintSky = (ctx, x, y) => {
    disc(ctx, x, y, 37, blue, 3);

    for (const s of [-1, 0, 1]) {
        const u = x + s * 13;
        disc(ctx, u, y - 8, 11, blue, s ? 8 : 17);
        disc(ctx, u - 2, y - 9, 6, '#82a3c6', s ? 4 : 9);
    }
};

const drawWall = (ctx, w, h) => {
    const long = w > 1100;
    ctx.fillStyle = '#d3d8e2';
    ctx.fillRect(0, 0, w, h);

    for (const s of sides) {
        paintCurtain(ctx, s > 0 ? 49 : w - 49, s);
    }

    for (const [u, v] of [
        [0.171, 242],
        [0.461, 213],
        [0.635, 181],
        [0.779, 261],
    ]) {
        paintSky(ctx, u * w, v);
    }

    paintHouse(ctx, 0.456 * w, 327);
    paintHouse(ctx, 0.842 * w, 293);

    if (long) {
        paintBulb(ctx, 406, 206, 27);

        for (const s of sides) {
            paintBulb(ctx, 406 + s * 65, 176, 32);
            ctx.fillStyle = ink;
            ctx.fillRect(404 + s * 65, 272, 5, 39);
        }

        ctx.fillRect(340, 306, 134, 6);
        ctx.fillRect(403, 290, 6, 79);
        disc(ctx, 406, 368, 21, ink, 6);

        for (const u of [892, 958]) {
            paintBulb(ctx, u, 212, 24);
            ctx.fillStyle = ink;
            ctx.fillRect(u - 3, 292, 6, 77);
            disc(ctx, u, 368, 16, ink, 5);
        }

        const red = ctx.createLinearGradient(650, 121, 752, 213);
        red.addColorStop(0, '#ebc8c0');
        red.addColorStop(1, '#ae3731');
        disc(ctx, 693, 173, 63, red);
        disc(ctx, 693, 173, 32, '#982e32');
        disc(ctx, 693, 178, 28, '#edada6');

        for (const s of sides) {
            disc(ctx, 693 + 12 * s, 174, 3.892, '#6a2035');
        }

        disc(ctx, 552, 274, 9, ink);
        disc(ctx, 552, 278, 23, '#373557', 6);
        ctx.fillStyle = '#fac54f';
        ctx.fillRect(547, 282, 10, 26);
    } else {
        for (const x of [271, 641]) {
            disc(ctx, x, 173, 29, '#c48583');
            disc(ctx, x, 174, 23, '#e9b9af');
            ctx.fillStyle = blue;
            ctx.fillRect(x - 2, 198, 4, 38);
            paintSky(ctx, x, 255);
        }
    }

    for (let j = 0; j < 52; j++) {
        for (let i = 0; i < 60; i++) {
            ctx.strokeStyle = 'rgba(53,45,58,.103)';
            ctx.strokeRect(i * 22 - (j % 2) * 11, j * 7.412, 22, 7.412);
        }
    }
};

export const buildPaintedWall = (builder, w, h, wide) => {
    const art = builder.graphic(
        wide ? 'grabina-lamps' : 'grabina-clouds',
        wide ? 1248 : 912,
        376,
        drawWall,
    );

    builder.panel(art, 0xff_ff_ff, 0, (h + 1.178) * 0.5, 0.026, w, h - 1.178);
};
