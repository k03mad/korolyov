import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const dark = '#222232';
const green = '#74a134';
const cream = '#edece7';
const red = '#bd3438';

const paintWall = (ctx, w, h, i) => {
    const fill = (color, x, y, a, b) => {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, a, b);
    };

    const arch = (x, y, a, b, color) => {
        ctx.beginPath();
        ctx.roundRect(x, y, a, b, [a * 0.49, a * 0.49, 0, 0]);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.stroke();
    };

    const oval = (x, y, rx, ry, color) => {
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.stroke();
    };

    const line = (...points) => {
        ctx.beginPath();

        for (const [x, y] of points) {
            ctx.lineTo(x, y);
        }

        ctx.stroke();
    };

    const glass = (x, y, a, b) => {
        arch(x, y, a, b, '#19538a');
        oval(x + a * 0.5, y + b * 0.365, a * 0.433, b * 0.201, '#3582ae');
        oval(x + a * 0.5, y + b * 0.365, a * 0.137, a * 0.154, '#8dc1ca');
        line([x, y + b * 0.36], [x + a, y + b * 0.36]);
        line([x + a * 0.5, y], [x + a * 0.5, y + b]);
        line([x, y + b * 0.76], [x + a, y + b * 0.76]);
    };

    fill(cream, 0, 0, w, h);
    ctx.scale(w / 920, h / 384);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3;
    fill('#85924a', 0, 353, 920, 31);

    if (i === 3) {
        // paired transformer doors facing the lane
        for (const [j, x] of [51, 486].entries()) {
            fill('#777e89', x, 59, 381, 304);

            for (const u of [x + 3, x + 193]) {
                arch(u, 78, 185, 284, '#374449');
                line([u + 92, 82], [u + 92, 58]);
            }

            fill('#3d7443', x, 333, 381, 25);
            line([x + 191, 58], [x + 191, 358]);
            const u = x + 254;
            fill(red, u, 208, 92, 126);
            glass(u, 108, 92, 119);
            line([u, 227], [u + 92, 334], [u, 334], [u + 92, 227]);
            ctx.fillStyle = '#ffcb34';
            line([x + 165, 207], [x + 193, 161], [x + 221, 207], [x + 165, 207]);
            ctx.fill();
            line([x + 191, 176], [x + 182, 189], [x + 200, 189], [x + 189, 203]);
            ctx.font = 'bold 22px Arial';
            ctx.fillStyle = '#1d2027';
            ctx.fillText('ТП-126', x + 38, 207);

            if (j) {
                fill('#1d2c37', x + 29, 227, 111, 101);
                oval(x + 81, 258, 23, 20, '#84b9bf');
                oval(x + 81, 274, 49, 11, '#4d9d99');
            } else {
                arch(x + 61, 245, 62, 88, '#c24635');
            }
        }
    } else if (i === 0) {
        fill(dark, 0, 56, 211, 89);
        fill(red, 212, 7, 143, 64);
        fill(dark, 356, 72, 131, 280);
        fill(red, 356, 72, 131, 71);
        fill(dark, 487, 140, 432, 32);
        fill(dark, 687, 42, 128, 100);
        arch(82, 60, 178, 294, '#7c7d80');
        arch(94, 74, 154, 280, red);
        oval(195, 153, 16, 56, '#275eaf');
        oval(148, 218, 28, 12, '#69bbe0');

        for (const [u, r] of [
            [48, 13],
            [285, 19],
        ]) {
            line([u, 188], [u, 354]);
            oval(u, 223, r, u === 48 ? 69 : 24, green);
        }

        arch(308, 222, 39, 132, '#bc885c');
        glass(385, 209, 71, 144);
        oval(754, 92, 29, 25, '#4f81a8');
        arch(519, 246, 64, 108, '#d39054');
        glass(530, 27, 42, 81);

        for (const u of [212, 355, 486, 601, 686, 815]) {
            line([u, 0], [u, 139]);
        }
    } else {
        fill(red, 119, 92, 194, 109);
        fill(dark, 314, 202, 112, 148);
        fill(red, 426, 202, 173, 148);
        fill(red, 600, 44, 201, 146);
        fill(dark, 800, 102, 120, 56);
        line([0, 92], [314, 92], [315, 201], [71, 201]);
        line([345, 0], [358, 105], [424, 353]);
        line([479, 0], [479, 203], [600, 203], [600, 0]);
        oval(274, 147, 21, 23, '#646ca1');
        glass(344, 234, 61, 119);
        glass(54, 143, 48, 74);
        arch(508, 57, 59, 86, '#8579ae');
        arch(704, 68, 124, 286, red);
        glass(739, 136, 68, 192);
        oval(671, 208, 24, 139, '#688c41');
        glass(848, 24, 36, 64);
    }

    for (let row = 0; row < 32; row++) {
        fill('rgba(37,34,32,0.12)', 0, row * 12, 920, 1.3);

        for (let x = (row % 2) * 18; x < 920; x += 36) {
            fill('rgba(37,34,32,0.08)', x, row * 12, 1.58, 12);
        }
    }
};

export const buildSubstation126 = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, 0xc0_c1_bf, (i, w) => {
        box(matte, 0x6a_6c_6c, 0, 3.994, 0.041, w + 0.132, 0.571, 0.223);
        box(metal, 0xa0_32_26, 0, 3.721, 0.161, w + 0.221, 0.124, 0.205);

        if (i === 1) {
            return;
        }

        const mural = builder.graphic(`tp126-${i}`, 1024, 480, (ctx, width, height) =>
            paintWall(ctx, width, height, i),
        );

        builder.panel(mural, 0xff_ff_ff, 0, 1.716, 0.086, w, 3.913);

        if (i === 3) {
            for (const s of [-1, 1]) {
                const x = w * 0.236 * s;

                box(
                    metal,
                    s < 0 ? 0x3f_82_28 : 0xbb_2b_2d,
                    x,
                    3.389,
                    0.134,
                    w * 0.428,
                    0.466,
                    0.073,
                );

                for (let j = 0; j < 5; j++) {
                    box(
                        metal,
                        0x32_51_76,
                        x,
                        3.237 + j * 0.079,
                        0.191,
                        w * 0.407,
                        0.056,
                        0.093,
                        0,
                        0.366,
                    );
                }

                box(metal, 0x2a_2d_35, x, 1.731, 0.105, 0.031, 3.021, 0.035);
            }
        } else {
            const x = w * (i === 0 ? 0.312 : -0.267);
            box(metal, 0x47_61_48, x, 0.508, 0.236, 1.154, 1.181, 0.343);
            box(metal, 0x53_8c_35, x, 1.124, 0.254, 1.196, 0.066, 0.53, 0, 0.243);

            for (let j = 0; j < 12; j++) {
                box(metal, 0x52_6c_50, x, j * 0.084 + 0.093, 0.415, 1.143, 0.044, 0.082);
            }
        }
    });
};
