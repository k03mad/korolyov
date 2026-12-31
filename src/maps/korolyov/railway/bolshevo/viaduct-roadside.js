import {buildBillboardDisplay} from '../../../../city/furniture/digital-billboards.js';

const zinc = 0x9a_9f_a7;
const {PI} = Math;

const sunflower = (ctx, w, h) => {
    ctx.fillStyle = '#b8bab6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#526429';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0.4 * w, h);
    ctx.quadraticCurveTo(0.47 * w, 0.62 * h, 0.5 * w, 0.41 * h);
    ctx.stroke();

    for (const [x, y, a] of [
        [0.33, 0.79, 0.146],
        [0.586, 0.731, -0.188],
        [0.827, 0.106, -0.632],
    ]) {
        ctx.fillStyle = '#395733';
        ctx.beginPath();
        ctx.ellipse(w * x, h * y, w * 0.184, h * 0.038, a, 0, PI * 2);
        ctx.fill();
    }

    ctx.translate(0.483 * w, 0.424 * h);
    ctx.rotate(0.146);

    for (let i = 0; i < 32; i++) {
        ctx.rotate(PI / 16);
        ctx.fillStyle = ['#fbc319', '#b98619', '#ffe052', '#e3b928'][i % 4];
        ctx.beginPath();

        ctx.ellipse(
            0,
            w * 0.282,
            w * 0.042,
            w * (0.112 + 0.049 * Math.cos(3.55 * i)),
            0.117,
            0,
            2 * PI,
        );

        ctx.fill();
    }

    ctx.fillStyle = '#644c21';
    ctx.beginPath();
    ctx.arc(0, 0, 0.235 * w, 0, 2 * PI);
    ctx.fill();

    for (let i = 1; i < 188; i++) {
        const d = Math.sqrt(i) * 0.0157 * w;
        ctx.fillStyle = i % 4 ? '#a57b2b' : '#443712';
        ctx.fillRect(Math.cos(i * 2.4) * d, Math.sin(i * 2.4) * d, 4, 4);
    }
};

const grove = (ctx, w, h) => {
    ctx.fillStyle = '#b6babe';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#527332';
    ctx.lineWidth = 7;

    for (const [x, y, r] of [
        [0.206, 0.333, 0.132],
        [0.48, 0.247, 0.155],
        [0.73, 0.288, 0.101],
        [0.787, 0.542, 0.13],
    ]) {
        ctx.beginPath();
        ctx.moveTo(x * w, 0.805 * h);
        ctx.lineTo(x * w, h * y);
        ctx.moveTo((x + r) * w, y * h);
        ctx.ellipse(x * w, y * h, w * r, h * 0.138, 0, 0, 2 * PI);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const start = y + 0.052 + 0.056 * i;
            ctx.beginPath();
            ctx.moveTo((x - r) * w, (start + 0.127) * h);
            ctx.quadraticCurveTo((x - r) * w, start * h, x * w, start * h);
            ctx.lineTo((x + r) * w, (start + 0.107) * h);
            ctx.stroke();
        }
    }
};

export const buildCabinet = builder => {
    const {box, metal, matte, level, panel, drum} = builder;
    box(matte, 0x71_72_70, 0, 0.05, 0, 1.718, 0.324, 2.586);
    box(metal, zinc, 0, 1.056, 0, 1.675, 1.872, 2.469);
    box(matte, 0xc4_c2_b3, 0, 2.042, 0, 1.843, 0.215, 2.648);
    level(204);

    panel(
        builder.graphic('viaduct-sunflower', 320, 356, sunflower),
        0xff_ff_ff,
        0,
        1.059,
        -1.246,
        1.666,
        1.853,
        PI,
    );

    panel(
        builder.graphic('viaduct-grove', 478, 356, grove),
        0xff_ff_ff,
        0.849,
        1.052,
        0,
        2.438,
        1.858,
        -PI * 0.5,
    );

    for (const s of [-1, 1]) {
        box(metal, 0x88_8d_94, -0.846, 1.064, 0.597 * s, 0.028, 1.774, 1.163);

        for (let i = 0; i < 7; i++) {
            box(metal, 0x46_49_49, -0.865, 0.319 + 0.045 * i, 0.597 * s, 0.019, 0.018, 0.734);
        }
    }

    level();
    drum(matte, zinc, -0.426, 3.737, -2.974, 0.142, 7.787, 0.094, 9);
    builder.rod(metal, 0x7d_5e_43, [-2.839, -0.112, -3.532], [-0.426, 6.973, -2.974], 0.071);
};

export const buildMedianScreen = (builder, k) => {
    const {box, metal, drum} = builder;
    drum(metal, 0x92_92_8f, 0, 3.36, 0, 0.293, 7.056, 0.234, 11);
    drum(metal, 0x75_74_70, 0, 0.163, 0, 0.473, 0.492, 0.451, 10);
    box(metal, 0x2d_32_39, 0, 7.812, 0, 6.31, 3.404, 0.512);

    for (const side of [-1, 1]) {
        buildBillboardDisplay(
            builder,
            0,
            7.823,
            side * 0.265,
            6.044,
            3.11,
            side === 1 ? 0 : PI,
            k + side * 0.735,
        );
    }

    builder.level(183);
    box(metal, zinc, 0, 6.123, 0, 6.446, 0.072, 0.63);
    box(metal, zinc, 0, 5.935, 0, 1.065, 0.376, 0.459);
};
