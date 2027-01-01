export const buildResidentialSign = (builder, withExit = false) => {
    const {metal, box} = builder;
    builder.level(235);
    builder.drum(metal, 0xa2_a3_a8, 0, 1.506, 0, 0.048, 3.126, 0.043, 8);
    box(metal, 0xbb_bd_ba, 0, 2.788, 0.065, 0.775, 1.063, 0.066);

    const image = builder.graphic('residential-area', 320, 448, (ctx, w, h) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#105dac';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fff';
        ctx.fillRect(196, 7, 118, 211);

        const circle = (x, y, r) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * Math.PI);
            ctx.fill();
        };

        circle(86, 232, 18);
        circle(211, 297, 11);
        circle(154, 413, 12);
        circle(45, 180, 12);
        circle(143, 180, 12);
        ctx.fillRect(26, 113, 137, 62);

        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 12;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(31, 122);
        ctx.lineTo(51, 64);
        ctx.lineTo(139, 64);
        ctx.lineTo(155, 122);
        ctx.stroke();

        const lines = [
            [80, 262, 76, 335],
            [76, 326, 43, 411],
            [76, 326, 116, 410],
            [83, 268, 131, 309],
            [82, 264, 40, 306],
            [215, 322, 230, 365],
            [231, 361, 197, 404],
            [231, 361, 273, 405],
            [218, 331, 178, 341],
            [219, 331, 252, 304],
        ];

        for (const [k, [x, y, u, v]] of lines.entries()) {
            ctx.lineWidth = k < 3 ? 24 : 13;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(u, v);
            ctx.stroke();
        }

        ctx.fillStyle = '#105dac';

        for (const y of [26, 76, 126]) {
            for (const x of [214, 264]) {
                ctx.fillRect(x, y, 29, 33);
            }
        }

        ctx.fillRect(240, 175, 29, 48);
        circle(53, 141, 12);
        circle(135, 141, 12);
    });

    builder.panel(image, 0xff_ff_ff, 0, 2.788, 0.107, 0.756, 1.041);

    if (withExit) {
        builder.panel(image, 0xff_ff_ff, 0, 2.788, -0.052, 0.756, 1.041, Math.PI);

        builder.rod(
            metal,
            0xd4_31_2c,
            [-0.346, 2.325, -0.072],
            [0.346, 3.257, -0.072],
            0.078,
            0.023,
        );
    }

    builder.level();
};
