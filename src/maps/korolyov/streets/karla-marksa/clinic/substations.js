import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {mural, service} from './substations-plan.js';

const {PI} = Math;

const drawBell = (ctx, x, y, h, s) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, 1);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#2e472d';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-0.141 * h, -h, 0.198 * h, -0.93 * h);
    ctx.stroke();
    ctx.fillStyle = '#314b2b';

    for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(-5 + dir * 27, -h * (dir > 0 ? 0.66 : 0.451), 11, 45, dir * 0.681, 0, 2 * PI);
        ctx.fill();
    }

    ctx.translate(0.198 * h, -0.934 * h);
    ctx.rotate(0.384);
    ctx.fillStyle = '#e59024';
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.quadraticCurveTo(24, 7, 37, 35);
    ctx.quadraticCurveTo(3, 24, -29, 36);
    ctx.quadraticCurveTo(-23, 6, -2, 0);
    ctx.fill();
    ctx.restore();
};

const drawMushroom = (ctx, x, y, h, red) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(h / 100, h / 100);
    ctx.fillStyle = '#ce7021';
    ctx.fillRect(-6, -57, 12, 57);
    ctx.fillStyle = '#f8c963';
    ctx.fillRect(-4, -56, 6, 56);
    ctx.fillStyle = red ? '#c83230' : '#dc7920';
    ctx.beginPath();
    ctx.moveTo(0, -100);
    ctx.bezierCurveTo(7, -78, 33, -66, 17, -54);
    ctx.bezierCurveTo(12, -50, -15, -50, -20, -56);
    ctx.bezierCurveTo(-28, -65, -5, -80, 0, -100);
    ctx.fill();
    ctx.fillStyle = '#f5c940';
    ctx.beginPath();
    ctx.ellipse(0, -53, 18, 8, 0, 0, 2 * PI);
    ctx.fill();
    ctx.fillStyle = '#bf522d';

    for (let i = 0; i < 5; i++) {
        ctx.fillRect(-4, -41 + i * 8, 3, 4);
    }

    ctx.restore();
};

const muralTexture = (builder, side) =>
    builder.graphic(`marksa-flowers-${side}`, side % 2 ? 1240 : 960, 526, (ctx, w, h) => {
        ctx.fillStyle = '#a5a4d5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#dfac7e';
        ctx.fillRect(0, 301, w, h - 301);
        ctx.fillStyle = side === 0 ? '#99cab6' : '#428451';
        ctx.beginPath();
        ctx.moveTo(0, 337);

        for (let x = 0; x <= w + 7; x += 6) {
            ctx.lineTo(x, 345 + 17 * Math.sin(0.014 * x + side));
        }

        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();

        if (side === 2) {
            ctx.fillStyle = '#92988c';
            ctx.beginPath();
            ctx.moveTo(101, h);
            ctx.quadraticCurveTo(150, 381, 420, 336);
            ctx.lineTo(468, 335);
            ctx.quadraticCurveTo(322, 398, 243, h);
            ctx.fill();
        }

        for (let i = 0; i < 7; i++) {
            const x = ((i + 0.45) * w) / 7;

            if (i % 3 === 2) {
                drawBell(ctx, x, 362, 243 + 74 * Math.sin(i + side), i % 2 === 0 ? 1 : -1);
            } else {
                drawMushroom(ctx, x, 338, 148 + 41 * Math.sin(i * 1.6 + side), i % 3 === 0);
            }

            ctx.lineWidth = 5;
            ctx.strokeStyle = '#477dc8';
            ctx.beginPath();
            const y = 85 + 47 * Math.cos(i * 2.744 + side);
            ctx.moveTo(x - 38, y - 14);
            ctx.quadraticCurveTo(x - 13, y - 17, x, y);
            ctx.quadraticCurveTo(x + 3, y - 17, x + 29, y - 19);
            ctx.stroke();
        }

        // полосы швов проходят и через роспись на кирпиче
        ctx.fillStyle = 'rgba(56,48,42,0.12)';

        for (let j = 0; j < 52; j++) {
            ctx.fillRect(0, j * 10, w, 1.3);

            for (let x = (j % 2) * 16; x < w; x += 32) {
                ctx.fillRect(x, j * 10, 1, 10);
            }
        }
    });

const shell = (builder, plot, tint, wall) => {
    const {box, metal, matte} = builder;
    const [w, d] = plot.loop[2].map(n => n * 2);
    const top = plot.height - 0.237;
    box(matte, 0x68_6d_64, 0, -0.091, 0, w + 0.047, 0.847, d + 0.055);
    box(matte, tint, 0, top * 0.5, 0, w - 0.048, top, d - 0.048);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, PI * i * 0.5, () => {
            builder.pose(0, 0, (i % 2 ? w : d) * 0.5, 0, () => {
                const span = i % 2 ? d : w;

                buildElevation(builder, {
                    w: span,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: tint,
                    base: 0.245,
                    h: top - 0.245,
                });

                wall(i, span, top);
            });
        });
    }

    box(builder.concrete, 0xba_bb_ac, 0, top - 0.026, 0, w + 0.296, 0.283, d + 0.312);
    box(metal, 0x6a_6c_67, 0, top + 0.176, 0, w + 0.499, 0.122, d + 0.504);
};

export const buildFlowerSubstation = builder => {
    const {box, metal, level} = builder;

    shell(builder, mural, 0x99_9b_c4, (side, w, top) => {
        builder.panel(
            muralTexture(builder, side),
            0xff_ff_ff,
            0,
            (top + 0.119) / 2,
            0.027,
            w,
            top - 0.387,
        );

        if (side % 2 !== 0) {
            box(metal, 0x91_94_be, -1.207, 3.575, 0.107, 1.351, 1.06, 0.209);
            box(metal, 0x82_86_ad, -1.207, 4.117, 0.171, 1.456, 0.065, 0.347);
        }

        if (side !== 2) {
            return;
        }

        for (const s of [-1, 1]) {
            const x = s * 2.967;
            box(metal, 0x26_4e_3d, x, 1.072, 0.053, 0.918, 1.054, 0.043);

            for (let j = 0; j < 9; j++) {
                box(metal, 0x37_79_4c, x, 0.558 + j * 0.124, 0.118, 0.864, 0.031, 0.196, 0, 0.316);
            }
        }

        level(181);

        for (let i = 0; i < 7; i++) {
            const x = (i - 3) * 1.233;
            box(metal, 0x62_3a_31, x, 0.108, 0.697, 0.067, 0.819, 0.063);

            if (i % 2 === 0) {
                box(metal, 0x64_3c_34, x, 0.177, 0.121, 0.064, 0.723, 0.062);
            }
        }

        for (let i = 0; i < 9; i++) {
            box(metal, 0x74_46_39, 0, 0.53, 0.071 + 0.092 * i, 7.712, 0.082, 0.079);
        }

        level();
    });
};

export const buildServiceSubstation = builder => {
    const {box, metal, level} = builder;

    shell(builder, service, 0x95_bc_a9, i => {
        if (i !== 1) {
            return;
        }

        for (const x of [-2.236, 2.214]) {
            box(metal, 0x59_32_2c, x, 1.528, 0.125, 2.494, 2.736, 0.238);
            box(metal, 0x89_28_24, x, 1.553, 0.274, 2.348, 2.612, 0.083);
            box(metal, 0x66_31_2a, x, 1.553, 0.335, 0.043, 2.627, 0.045);
            box(metal, 0x73_36_2c, x, 3.026, 0.321, 2.685, 0.123, 0.841, 0, 0.241);
            level(168);

            for (const s of [-1, 1]) {
                for (let j = 0; j < 7; j++) {
                    box(
                        metal,
                        0x61_2e_29,
                        x + s * 0.633,
                        0.54 + j * 0.075,
                        0.348,
                        0.659,
                        0.034,
                        0.027,
                    );
                }
            }

            level();
        }
    });
};
