import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {
    buildPairedSwings,
    buildStraightSlide,
    buildSeesaw,
} from '../../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';

import {playEdges, playBounds, equipment} from './playground-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const cream = 0xf5_df_aa;
const green = 0x5c_a0_3c;
const wood = 0xb8_78_43;
const orange = 0xe6_75_32;
const zinc = 0xbc_c4_c1;

const buildRoof = (builder, x, y, hip) => {
    const {box, metal, matte, skin} = builder;
    const ridge = hip ? 0.016 : 0.889;
    const tint = hip ? 0x31_77_6a : 0xb2_6d_48;

    builder.pose(x, y, 0, 0, () => {
        for (let i = 0; i < 4; i++) {
            const wide = i % 2 === 0;
            const r = wide ? ridge : 0.012;
            const z = wide ? 0 : ridge;

            builder.pose(0, 0, 0, i * PI * 0.5, () => {
                skin(metal, tint, [
                    [
                        [-0.892, 0, 0.892, 0, 0],
                        [0.892, 0, 0.892, 1, 0],
                    ],
                    [
                        [-r, 0.665, z, 0.5 - r, 1],
                        [r, 0.665, z, 0.5 + r, 1],
                    ],
                ]);

                box(matte, cream, 0, -0.041, 0.867, 1.792, 0.115, 0.076);
                builder.rod(metal, cream, [-0.887, 0.023, 0.89], [-r, 0.69, z], 0.05);

                for (let j = 0; j < 7; j++) {
                    box(matte, cream, (j - 3) * 0.249, -0.109, 0.857, 0.096, 0.192, 0.076);
                }
            });
        }
    });
};

const buildTowers = builder => {
    const {box, matte, metal, pose, rod} = builder;
    const platform = 1.274;
    const west = -3.133;
    const east = 3.35;
    const middle = 0.335;
    pose(middle + 1.088, 0, 0, -PI * 0.5, () => buildStraightSlide(builder, 0xee_b9_33));
    pose(east, 0, 1.282 - 1.088, PI, () => buildStraightSlide(builder, green));

    for (const [x, top] of [
        [west, 3.396],
        [middle, 2.973],
        [east, 2.635],
    ]) {
        box(matte, wood, x, platform - 0.076, 0, 1.444, 0.152, 1.443);
        buildRoof(builder, x, top, x !== east);

        for (const s of sides) {
            for (const t of sides) {
                box(
                    matte,
                    wood,
                    x + s * 0.613,
                    top * 0.5 - 0.064,
                    t * 0.614,
                    0.148,
                    top + 0.128,
                    0.149,
                );

                box(metal, 0x4c_49_46, x + s * 0.613, 0.112, t * 0.614, 0.16, 0.334, 0.16);
            }

            if (s < 0 || x === east) {
                box(matte, cream, x, 1.697, s * 0.645, 1.121, 0.822, 0.096);

                box(
                    matte,
                    orange,
                    x,
                    1.715,
                    s * 0.704,
                    0.927,
                    0.093,
                    0.047,
                    0,
                    0,
                    x === east ? -0.614 : 0.611,
                );
            }
        }

        if (x === west) {
            box(matte, green, x - 0.608, 1.739, 0, 0.112, 0.933, 1.129);
        }
    }

    for (const [a, b] of [
        [west, middle],
        [middle, east],
    ]) {
        const x = (a + b) * 0.5;
        const w = b - a - 1.268;
        box(matte, wood, x, 1.208, 0, w, 0.123, 1.22);

        for (const s of sides) {
            box(matte, a === west ? green : cream, x, 1.65, s * 0.564, w, 0.748, 0.064);
            box(matte, orange, x, 2.084, s * 0.562, w, 0.104, 0.097);

            if (a !== west) {
                for (let i = 0; i < 6; i++) {
                    box(matte, green, x + (i - 2.5) * 0.257, 1.711, s * 0.609, 0.069, 0.616, 0.039);
                }
            }
        }
    }

    for (let i = 0; i < 6; i++) {
        box(matte, wood, west, 1.064 - i * 0.18, 0.858 + i * 0.275, 0.817, 0.084, 0.307);
    }

    for (const s of sides) {
        const x = west + 0.395 * s;
        box(matte, wood, x, 0.412, 2.252, 0.098, 1.021, 0.096);
        rod(matte, cream, [x, 2.012, 0.612], [x, 0.853, 2.308], 0.106);
        rod(matte, cream, [x, 1.156, 0.602], [x, 0.054, 2.387], 0.124);

        for (let i = 0; i < 6; i++) {
            box(matte, cream, x, 1.391 - i * 0.191, 0.888 + i * 0.251, 0.057, 0.816, 0.074);
        }
    }
};

const buildBars = builder => {
    const {rod, metal, box} = builder;

    for (const [x, h] of [
        [-1.972, 2.143],
        [-0.571, 2.414],
        [0.571, 2.414],
        [1.972, 1.997],
    ]) {
        box(metal, 0x49_4d_4f, x, h * 0.5 - 0.072, 0, 0.088, h + 0.144, 0.092);
        box(metal, green, x, h - 0.039, 0, 0.112, 0.094, 0.113);
    }

    for (let i = 0; i < 8; i++) {
        rod(metal, zinc, [-0.567, 0.359 + i * 0.261, 0], [0.571, 0.359 + i * 0.261, 0], 0.053);
    }

    for (const s of sides) {
        rod(
            metal,
            zinc,
            [s * 0.571, 1.876 - s * 0.069, 0],
            [s * 1.973, 1.876 - s * 0.069, 0],
            0.056,
        );
    }
};

const buildGlobe = builder => {
    const {metal, line} = builder;

    for (let i = 0; i < 6; i++) {
        const a = (i * PI) / 6;
        const points = [];

        for (let j = 0; j <= 16; j++) {
            const t = (j * PI) / 8;
            const r = Math.cos(t);
            points.push([r * Math.cos(a), 1.212 + 1.043 * Math.sin(t), r * Math.sin(a)]);
        }

        line(metal, i % 2 ? orange : cream, points, 0.057);
    }

    for (const s of [-1, 0, 1]) {
        const points = [];
        const r = s === 0 ? 1 : 0.831;

        for (let j = 0; j <= 16; j++) {
            points.push([
                r * Math.cos((j * PI) / 8),
                1.212 + s * 0.581,
                r * Math.sin((j * PI) / 8),
            ]);
        }

        line(metal, orange, points, 0.054);
    }

    for (const x of [-0.429, 0.429]) {
        builder.box(metal, orange, x, 0.118, 0, 0.097, 0.556, 0.096);
    }
};

const parts = {
    towers: buildTowers,
    bars: buildBars,
    wheel: buildGlobe,
    swings: builder => buildPairedSwings(builder, false),
    seesaw: buildSeesaw,
};

export const buildFrunzePlayground = builder => {
    mat(builder, ...playBounds, 0x59_66_6e, 0.031);

    for (const [x, z, u, v, shade] of [
        [-11.21, -7.77, -4.704, -1.827, 0x42_90_6c],
        [-11.21, -1.827, -4.704, 3.269, 0x42_7b_a1],
        [-4.704, -4.51, 6.148, 3.269, 0x54_96_72],
        [6.148, -7.77, 11.21, -1.827, 0x45_83_a3],
        [6.148, -1.827, 11.21, 3.269, 0x49_91_6b],
        [-8.014, 3.269, -2.588, 7.757, 0xbd_63_40],
    ]) {
        mat(builder, x, z, u, v, shade, 0.047);
    }

    buildPlayBorder(builder, playEdges);
    builder.level(211);

    for (const [name, x, z] of equipment) {
        const draw = parts[name];

        if (draw) {
            builder.pose(x, builder.ground(x, z), z, 0, () => draw(builder));
        }
    }

    builder.level();
};
