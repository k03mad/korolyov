// роспись на четырёх створках ворот мастерской со стороны Малой Комитетской
const band = (ctx, top, bottom, ...stops) => {
    const paint = ctx.createLinearGradient(0, top, 0, bottom);
    stops.forEach((value, i) => paint.addColorStop(i / (stops.length - 1), value));
    return paint;
};

const oval = (ctx, color, x, y, w, h) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
    ctx.fill();
};

const backdrop = ctx => {
    ctx.fillStyle = band(ctx, 0, 401, '#7ac7d3', '#ffefc8', '#f8e3b2', '#566371', '#a47142');
    ctx.fillRect(0, 0, 960, 401);

    for (let i = 0; i < 19; i++) {
        oval(ctx, '#fffae73c', i * 64 - 28, 78 + 37 * Math.sin(i), 74, 37);
    }

    for (let i = 0; i < 53; i++) {
        oval(
            ctx,
            i % 2 ? '#7b9d8d' : '#7599a3',
            i * 19,
            209 + 12 * Math.sin(i * 0.63),
            26,
            14 + 9 * Math.sin(i * 1.73),
        );
    }

    ctx.fillStyle = '#748faf';
    ctx.fillRect(363, 109, 245, 109);
    ctx.fillStyle = '#d5cec2';
    ctx.fillRect(374, 98, 221, 117);

    for (const x of [381, 544]) {
        ctx.fillStyle = '#c2b9ae';
        ctx.fillRect(x - 8, 55, 62, 151);
        ctx.fillStyle = '#fff0c8';
        ctx.fillRect(x, 50, 53, 156);

        for (let i = 0; i < 3; i++) {
            const mid = x + 11 + i * 15;
            oval(ctx, '#8499a5', mid, 74, 5, 8);
            ctx.fillStyle = '#8499a5';
            ctx.fillRect(mid - 5, 74, 10, 19);
        }

        ctx.fillStyle = '#feefd7';
        ctx.fillRect(x - 5, 39, 62, 15);
    }

    oval(ctx, '#786878', 490, 156, 41, 38);
    ctx.fillRect(449, 156, 82, 61);
    ctx.fillStyle = '#c59574';
    ctx.fillRect(487, 122, 6, 95);
    ctx.fillRect(451, 158, 78, 6);
    ctx.fillStyle = band(ctx, 204, 256, '#597392', '#30558a', '#dbcf9f');
    ctx.fillRect(0, 205, 817, 51);
};

const cruiser = (ctx, x, y, k, body, shade, rear = false) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);

    const polygon = (color, ...points) => {
        ctx.fillStyle = color;
        ctx.beginPath();

        for (const [u, v] of points) {
            ctx.lineTo(u, v);
        }

        ctx.closePath();
        ctx.fill();
    };

    oval(ctx, '#2228328c', 0, 48, 206, 21);
    const silver = band(ctx, -4, 40, '#e1f4ef', '#65788a', '#28354d', '#e9eee2', '#557493');
    polygon('#efede0', [-146, -12], [-82, -71], [36, -69], [91, -16]);

    polygon(
        band(ctx, -69, -18, '#c7e9ed', '#446284', '#243451'),
        [-132, -16],
        [-77, -65],
        [32, -64],
        [81, -16],
    );

    polygon('#eaf3ea', [-61, -17], [-31, -67], [-27, -67], [-47, -17]);

    for (const u of [-115, 48, 145]) {
        oval(ctx, '#202938', u, 32, 24, 36);
        oval(ctx, '#f1eada', u + 5, 32, 16, 29);
        oval(ctx, '#475865', u + 5, 32, 14, 23);
        oval(ctx, '#bfd0d4', u + 9, 28, 8, 15);
    }

    polygon(
        band(ctx, -26, 39, body, '#efffde', body, shade),
        [-197, -29],
        [55, -28],
        [207, -9],
        [200, 33],
        [78, 42],
        [60, 5],
        [32, 5],
        [18, 35],
        [-88, 26],
        [-99, 4],
        [-133, 1],
        [-141, 20],
        [-182, 10],
    );

    polygon(silver, [76, -8], [203, -7], [201, 33], [80, 40]);
    polygon('#f6f2de', [-189, -18], [66, -10], [198, -8], [64, -14]);
    polygon('#34465e', [89, -2], [191, -3], [190, 19], [91, 22]);

    if (!rear) {
        ctx.fillStyle = '#c7dce5';

        for (let i = 0; i < 9; i++) {
            ctx.fillRect(112 + i * 7, 0, 3, 20);
        }

        for (let i = 0; i < 3; i++) {
            ctx.fillRect(102, 3 + i * 6, 76, 2);
        }
    }

    for (const u of [88, 103, 179, 193]) {
        oval(ctx, '#657585', u, 9, 10, 12);
        oval(ctx, rear ? '#f16241' : '#faf2d3', u, 6, 7, 9);
    }

    polygon('#d1dce4', [-185, -3], [71, 12], [71, 15], [-183, 1]);
    polygon('#fff4ca', [79, 27], [201, 23], [201, 27], [81, 31]);
    ctx.fillStyle = '#45658c';
    ctx.fillRect(123, 25, 31, 11);
    ctx.restore();
};

const mural = ctx => {
    backdrop(ctx);
    ctx.save();
    ctx.translate(190, 251);
    ctx.scale(-1, 1);
    cruiser(ctx, 0, 0, 0.758, '#fcc757', '#c07230', true);
    ctx.restore();
    cruiser(ctx, 816, 255, 0.578, '#3896ec', '#174289');
    cruiser(ctx, 514, 266, 1.036, '#8bd9b3', '#218981');
};

export const buildGatePainting = builder => {
    const paint = builder.graphic('komitetskaya-cruisers', 960, 401, mural);
    builder.panel(paint, 0xff_ff_ff, -5.338, 1.352, 4.677, 6.449, 2.597);

    const logo = builder.graphic('komitetskaya-bodywork', 512, 384, (ctx, w, h) => {
        ctx.fillStyle = '#343439';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.font = 'bold 119px Arial';
        ctx.fillStyle = '#49b6ce';
        ctx.fillText('Cars-', w * 0.518, 117, 344);
        ctx.fillStyle = '#ed8749';
        ctx.fillText('Painting.ru', w * 0.589, 232, 403);
    });

    builder.panel(logo, 0xff_ff_ff, -0.36, 1.352, 4.678, 3.407, 2.597);
};

export const buildShopName = builder => {
    const name = builder.graphic('komitetskaya-repairs', 864, 78, (ctx, w, h) => {
        ctx.fillStyle = '#42434a';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#6598dd';
        ctx.font = '69px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('КУЗОВНОЙ РЕМОНТ', w * 0.5, 64, w - 11);
    });

    builder.panel(name, 0xff_ff_ff, -5.338, 3.144, 4.763, 3.782, 0.327);
};
