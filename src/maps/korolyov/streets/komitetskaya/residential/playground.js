import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {buildPairedSwings, buildStraightSlide} from '../../../../../city/furniture/slide-tower.js';
import {buildSandbox} from '../../../../../city/furniture/small-playground.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {buildNestSeat} from '../../../../../city/furniture/wooden-playground.js';

import {playEdges, playItems} from './playground-plan.js';

const red = 0xd9_4a_2a;
const blue = 0x31_99_b6;
const green = 0x32_72_54;
const iron = 0x38_36_3c;
const sand = 0xe7_b8_49;
const wood = 0x9e_63_3a;
const sides = [-1, 1];

const buildBasket = builder => {
    const {box, metal, matte, rod} = builder;

    for (const s of sides) {
        for (const t of sides) {
            rod(metal, iron, [1.78 * s, -0.106, t * 1.013], [s * 1.62, 2.86, 0], 0.113);
        }

        box(matte, green, 1.745 * s, 0.869, 0, 0.112, 0.102, 1.391);
    }

    rod(metal, 0xa0_32_2c, [-1.733, 2.867, 0], [1.733, 2.867, 0], 0.143);
    buildNestSeat(builder, 0, 0, 0x27_66_ba);
};

const buildTowers = builder => {
    const {box, matte, metal, rod, pose} = builder;

    for (const s of sides) {
        const z = s * 0.939;
        box(matte, wood, 0, 1.232, z, 1.254, 0.111, 1.251);

        for (const t of sides) {
            for (const r of sides) {
                box(matte, wood, t * 0.576, 1.431, z + r * 0.574, 0.126, 3.131, 0.126);
            }

            box(
                matte,
                t < 0 ? blue : 0x52_b3_c2,
                t * 0.413,
                3.244,
                z,
                0.99,
                0.102,
                1.681,
                0,
                0,
                -t * 0.431,
            );
        }

        pose(0, 0, z, 0, () => {
            // боковая горка и два пологих спуска разного цвета вдоль оси башен
            pose(s * 1.088, 0, 0, -s * Math.PI * 0.5, () =>
                buildStraightSlide(builder, s > 0 ? red : blue),
            );

            if (s < 0) {
                pose(0, 0, -1.088, Math.PI, () => buildStraightSlide(builder, 0xe5_6d_33));
            } else {
                box(matte, green, 0.616, 1.678, 0, 0.109, 0.841, 1.094);
            }

            box(matte, 0xbc_63_41, -0.619, 1.768, 0, 0.081, 0.876, 1.111);

            for (let i = 0; i < 5; i++) {
                box(matte, 0xeb_d0_a7, -0.673, 1.765, 0, 0.041, 0.087, 0.696, 0, (i * Math.PI) / 5);
            }
        });
    }

    box(matte, wood, 0, 1.235, 0, 1.21, 0.109, 0.728);

    for (const s of sides) {
        box(matte, green, s * 0.568, 1.754, 0, 0.083, 0.891, 0.741);

        rod(
            metal,
            green,
            [-0.421, 1.959, 0.939 + s * 0.445],
            [-2.639, 0.82, 0.939 + s * 0.445],
            0.058,
        );

        rod(
            metal,
            iron,
            [-0.577, 1.294, 0.939 + s * 0.426],
            [-2.671, 0.08, 0.939 + s * 0.426],
            0.103,
        );
    }

    for (let i = 0; i < 7; i++) {
        box(matte, wood, -0.748 - i * 0.287, 1.144 - i * 0.164, 0.939, 0.312, 0.086, 0.849);
    }
};

const buildSpring = builder => {
    const {box, metal, matte, rod} = builder;
    box(metal, iron, 0, 0.183, 0, 0.182, 0.519, 0.199);
    box(matte, sand, 0, 0.454, 0, 1.051, 0.105, 0.347);

    for (const s of sides) {
        box(matte, blue, 0, 0.521, s * 0.189, 1.019, 0.408, 0.075, 0, 0, 0.238);
        box(matte, sand, 0.425, 0.739, s * 0.202, 0.421, 0.383, 0.082, 0, 0, -0.441);
    }

    rod(metal, iron, [0.304, 0.873, -0.294], [0.304, 0.873, 0.294], 0.057);
};

const buildBoard = builder => {
    for (const s of sides) {
        builder.box(builder.metal, sand, s * 0.717, 0.816, 0, 0.062, 1.833, 0.06);
        builder.rod(builder.metal, sand, [s * 0.717, 1.689, 0], [0, 1.882, 0], 0.074);
    }

    builder.box(builder.matte, 0xcc_a1_51, 0, 1.12, 0, 1.389, 1.048, 0.09);
};

export const buildSouthPlayground = builder => {
    const decks = [0x4d_67_72, 0x77_52_48, 0x46_6b_69];

    for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 4; i++) {
            const x = -19.1 + i * 4.12,
                z = -39.2 + j * 3.7;

            mat(builder, x, z, x + 4.12, z + 3.7, decks[(i + j) % 3]);
        }
    }

    const items = {
        basket: buildBasket,
        towers: buildTowers,
        pair: b => buildPairedSwings(b, false),
        sand: buildSandbox,
        spring: buildSpring,
        board: buildBoard,
    };

    builder.level(268);

    for (const item of playItems) {
        const [kind, x, z] = item;
        builder.pose(x, builder.ground(x, z), z, item[6], () => items[kind](builder));
    }

    buildPlayBorder(builder, playEdges, false);
    builder.level();
};
