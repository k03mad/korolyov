import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {casements} from '../../../buildings/facades/civic-facades.js';

import {buildStaffSteps, buildTrainingPorch} from './porch.js';

const both = [-1, 1];
const {PI} = Math;
const buff = 0xd7_b6_8d;
const mortar = 0xae_a9_9e;
const cream = 0xf5_f1_e8;
const grey = 0x5b_5b_58;
const red = 0x88_3d_36;
const iron = 0x45_43_43;
const top = 11.084;
const base = 0.77;
const floor = 3.271;

const buildClassrooms = (builder, west, front) => {
    const {box, metal, matte, level} = builder;

    const run = (l, r, n, rows = 3, start = 0, width = 2.21) => {
        const x = (l + r) / 2;

        casements(builder, x, 0.046, r - l, rows, {
            n,
            base: base + floor * start,
            h: floor,
            height: 1.946,
            width,
            tint: west ? 0xd4_b9_94 : buff,
            tile: wallFinish.silicate,
            kind: wallStyle.transom,
            plinth: !start && (west ? iron : red),
            cap: rows + start === 3 ? top - base - floor * 3 : 0,
            sill: 0x9c_9b_96,
            seed: 0.491 + Math.sin(x * 0.313) * 0.291,
        });

        if (!width) {
            return;
        }

        level(193);
        const w = Math.min(width, (r - l) / n - 0.532);

        for (let i = 0; i < n; i++) {
            const u = l + ((i + 0.5) * (r - l)) / n;

            for (let j = start; j < start + rows; j++) {
                const y = base + (j + 0.5) * floor;
                box(matte, mortar, u, y + 1.069, 0.107, w + 0.553, 0.181, 0.159);
                box(metal, cream, u, y + 0.507, 0.127, w + 0.013, 0.067, 0.067);
                box(metal, cream, u, y + 0.747, 0.128, 0.057, 0.453, 0.07);

                for (const s of both) {
                    box(metal, cream, u + s * w * 0.184, y - 0.217, 0.131, 0.058, 1.492, 0.071);
                }
            }

            if (!west || start || !front) {
                continue;
            }

            level(109);

            for (let k = -4; k <= 4; k++) {
                box(
                    metal,
                    0xb7_b4_ac,
                    u + k * w * 0.103,
                    base + floor * 0.5,
                    0.204,
                    0.023,
                    1.994,
                    0.031,
                );
            }

            for (const dy of [-0.491, 0.148, 0.669]) {
                box(metal, 0xb7_b4_ac, u, base + floor * 0.5 + dy, 0.206, w, 0.032, 0.029);
            }

            level(193);
        }

        level();
    };

    return run;
};

const stairwell = (builder, x, depth, west) => {
    const {box, matte, glass, metal} = builder;
    const paint = west ? 0x3e_4d_5d : 0x74_3d_35;
    const y = builder.ground(x, depth + 1.2) + 0.697;
    box(matte, west ? iron : red, x, 1.611, 0.096, 2.104, 3.319, 0.093);
    box(glass, 0x71_89_9c, x, 5.981, 0.087, 2.081, 5.412, 0.208);

    for (const i of [-1, 0, 1]) {
        box(metal, cream, x + i * 1.038, 5.981, 0.216, 0.063, 5.466, 0.094);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, cream, x, 3.267 + 1.802 * i, 0.209, 2.119, 0.061, 0.088);
    }

    builder.skin(matte, 0x42_3e_3d, [
        [
            [x - 1.071, 8.688, 0.144],
            [x + 1.071, 8.688, 0.144],
        ],
        [
            [x - 1.481, 11.488, 0.144],
            [x + 1.481, 11.488, 0.144],
        ],
    ]);

    box(matte, buff, x, 11.267, 0.034, 5.439, 0.456, 0.157);
    box(metal, grey, x, 11.527, 0.044, 5.628, 0.112, 0.465);
    buildStaffSteps(builder, x, y, paint, !west && x > 0);
    builder.orb(builder.lamp, builder.light(0xff_f2_dc), x, 2.964, 0.274, 0.097, 0.097, 0.072, 6);
};

const buildFront = (builder, w, d, west) => {
    const run = buildClassrooms(builder, west, true);
    const inner = 9.157;
    const outer = 14.144;
    run(-w, -outer, 3);
    run(-outer, -inner, 1, 3, 0, 0);
    run(-inner, inner, 6, 2, 1);
    run(-inner, -3.052, 2, 1);
    run(-3.052, 3.052, 1, 1, 0, 0);
    run(3.052, inner, 2, 1);
    run(inner, outer, 1, 3, 0, 0);
    run(outer, w, 3);

    for (const s of both) {
        stairwell(builder, s * 11.768, d, west);

        if (west) {
            buildCondenser(builder, s * 14.922, 4.481, 0.149, s, 0.873);
        }
    }

    buildTrainingPorch(builder, west, d);
};

const buildEnd = (builder, s, d, w, west) => {
    const {box, metal} = builder;
    const run = buildClassrooms(builder, west, false);

    if (west && s > 0) {
        run(-d, -2.337, 1, 3, 0, 0);
        run(-2.337, d, 2);

        for (let i = 0; i < 3; i++) {
            buildCondenser(builder, 1.433, 2.667 + i * 2.99, 0.138, 1, 0.803);
        }

        const tag = builder.graphic('grabina-2b-tag', 436, 201, ctx => {
            ctx.strokeStyle = '#373331';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(6, 173);
            ctx.bezierCurveTo(57, 17, 109, 113, 23, 85);
            ctx.bezierCurveTo(72, 40, 151, 35, 102, 127);
            ctx.bezierCurveTo(184, 196, 108, 10, 170, 26);
            ctx.bezierCurveTo(201, 35, 140, 188, 183, 154);
            ctx.bezierCurveTo(239, 158, 179, 73, 321, 42);
            ctx.bezierCurveTo(221, 23, 192, 109, 264, 135);
            ctx.bezierCurveTo(330, 89, 292, 210, 357, 64);
            ctx.bezierCurveTo(367, 188, 447, 17, 410, 96);
            ctx.stroke();
        });

        tag.alphaTest = 0.384;
        builder.panel(tag, 0xff_ff_ff, -4.923, 1.385, 0.097, 3.657, 1.685);
    } else if (!west && s < 0) {
        run(-d, -2.866, 1);
        run(-2.866, d, 1, 3, 0, 0);
        const landing = builder.ground(-w, 0.598) + 0.863;
        box(metal, 0x4c_32_30, 0.598, landing + 1.13, 0.14, 1.204, 2.284, 0.156);
        box(metal, 0x97_99_9b, 0.908, landing + 0.976, 0.239, 0.149, 0.062, 0.088);
        box(builder.concrete, 0xa9_a7_a2, 0.598, landing - 0.612, 0.637, 1.676, 1.211, 1.279);

        for (let i = 0; i < 5; i++) {
            const h = landing - 0.143 * (i + 1);

            box(
                builder.concrete,
                0xb7_b3_ab,
                1.568 + i * 0.274,
                h - 0.621,
                0.722,
                0.287,
                1.232,
                1.099,
            );
        }

        box(builder.concrete, 0x89_89_88, 0.719, landing - 0.442, 1.263, 1.987, 1.059, 0.124);

        for (let i = 0; i < 9; i++) {
            const u = -4.989 + i * 0.242;
            box(metal, 0xc0_c1_bd, u, 2.369, 0.249, 0.029, 1.942, 0.034);
        }
    } else {
        run(-d, d, 1, 3, 0, 0);
    }

    if (s < 0) {
        const number = west ? '2Б' : '2А';

        const label = builder.graphic(`grabina-${number}`, 209, 279, (ctx, width, h) => {
            ctx.fillStyle = '#efece3';
            ctx.fillRect(0, 0, width, h);
            ctx.fillStyle = '#21334c';
            ctx.font = 'bold 252px Arial';
            ctx.fillText('2', 14, 222, 128);
            ctx.font = 'bold 74px Arial';
            ctx.fillText(number[1], 143, 222, 59);
        });

        builder.panel(label, 0xff_ff_ff, d - 0.627, 2.425, 0.105, 0.873, 1.175);
    }

    box(metal, grey, 0, top + 0.292, 0.066, d * 2 + 0.306, 0.098, 0.253);
};

const buildRear = (builder, w, d, west) => {
    const run = buildClassrooms(builder, west, false);
    const left = west ? -w + 7.109 : -w + 7.374;
    const right = w - 5.3;
    run(-w, left, 1, 3, 0, 0);
    run(left, right, 11, 3, 0, 2.201);
    run(right, w, 1, 3, 0, 0);

    for (const s of both) {
        buildRainPipe(builder, s * w * 0.659, top, 0.147);
    }

    if (west) {
        return;
    }

    const {metal, box} = builder;
    const y = builder.ground(-w + 1.058, -d - 1.127);
    const start = w - 5.493;
    box(builder.matte, buff, start + 2.669, y + 0.681, 0.831, 5.314, 1.388, 1.581);
    box(metal, grey, start + 2.058, y + 1.424, 0.878, 4.873, 0.186, 1.823, 0, 0, 0.409);
    box(metal, red, w - 0.827, y + 2.316, 1.042, 2.482, 0.661, 2.315);

    for (const z of [0.181, 2.046]) {
        box(metal, 0x71_36_2c, w + 0.213, y + 1.123, z, 0.081, 2.399, 0.083);
    }

    for (let i = 0; i < 6; i++) {
        box(metal, 0x68_32_2c, w + 0.21, y + 0.974, 0.307 + i * 0.303, 0.039, 2.051, 0.042);
    }

    box(metal, iron, w + 0.263, y + 1.151, 1.041, 0.079, 2.283, 1.813);
};

export const buildTrainingCentre = (builder, building) => {
    const {box, matte, metal} = builder;
    const west = building.id === 2336;
    const w = building.w * 0.5;
    const d = building.l * 0.5;
    box(matte, buff, 0, top * 0.5 - 0.506, 0, 2 * w, top + 0.986, 2 * d);
    box(metal, grey, 0, top + 0.043, 0, 2 * w + 0.173, 0.171, 2 * d + 0.671);

    for (const s of both) {
        builder.pose(w * s, 0, 0, (-s * PI) / 2, () => buildEnd(builder, s, d, w, west));
        box(matte, buff, s * (w - 0.087), top + 0.147, 0, 0.178, 0.259, d * 2 + 0.218);
        box(metal, grey, s * (w - 0.092), top + 0.299, 0, 0.31, 0.069, d * 2 + 0.274);

        // raised staircase enclosures with independent metal caps
        box(matte, west ? 0xc0_ac_90 : buff, s * 11.768, top + 0.634, 2.123, 5.839, 1.253, 6.953);
        box(metal, grey, s * 11.768, top + 1.286, 2.126, 6.143, 0.107, 7.194);

        for (const v of both) {
            box(matte, mortar, s * 11.768 + v * 2.878, top + 0.824, 2.114, 0.242, 1.477, 7.167);
            box(metal, iron, s * 11.768 + v * 2.878, top + 1.571, 2.114, 0.31, 0.086, 7.264);
        }

        box(metal, 0x8c_8d_8a, s * 11.768, top + 0.148, 6.217, 5.125, 0.263, 2.094);
    }

    builder.pose(0, 0, d, 0, () => buildFront(builder, w, d, west));
    builder.pose(0, 0, -d, PI, () => buildRear(builder, w, d, west));
};
