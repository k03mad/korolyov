import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {buildPairedSwings, buildStraightSlide} from '../../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';

import {halfWidth, halfDepth, items, playEdges} from './playground-plan.js';

const sides = [-1, 1];
const {PI} = Math;
const iron = 0x44_43_4b;
const wood = 0x9a_63_3a;
const blue = 0x28_6a_b6;
const orange = 0xe6_66_34;
const gold = 0xef_b8_35;
const green = 0x41_91_51;
const red = 0xc9_37_23;

const buildTowers = builder => {
    const {box, metal, matte, orb, pose} = builder;

    for (const s of sides) {
        const x = s * 1.092;

        for (const t of sides) {
            for (const r of sides) {
                box(matte, wood, x + 0.596 * t, 1.357, 0.598 * r, 0.105, 3.257, 0.105);
            }

            box(matte, s > 0 ? green : gold, x, 2.821, t * 0.611, 1.227, 0.356, 0.091);
            box(matte, s > 0 ? red : blue, x + t * 0.608, 1.838, 0.572, 0.124, 0.79, 0.139);
        }

        box(matte, wood, x, 1.215, 0, 1.275, 0.127, 1.342);

        for (const [a, tint] of [
            [PI * 0.5, s > 0 ? red : blue],
            [s > 0 ? PI : 0, s > 0 ? gold : green],
        ]) {
            pose(x, 0, 0, a, () => pose(0, 0, 1.088, 0, () => buildStraightSlide(builder, tint)));
        }

        for (let i = 0; i < 6; i++) {
            box(metal, green, x, 1.18 - i * 0.197, 0.737 + i * 0.212, 1.089, 0.066, 0.235);
        }

        for (const t of sides) {
            builder.rod(
                metal,
                wood,
                [x + t * 0.529, 1.277, 0.623],
                [x + t * 0.529, -0.117, 2.101],
                0.133,
            );
        }
    }

    box(matte, wood, 0, 1.22, 0, 1.183, 0.097, 0.971);

    for (let i = 0; i < 4; i++) {
        box(
            matte,
            [red, gold, green, blue][i],
            (i - 1.5) * 0.212,
            1.671,
            0.562,
            0.182,
            0.844,
            0.062,
        );
    }

    orb(matte, gold, -1.092, 2.96, -0.639, 0.731, 0.356, 0.074, 14);
    orb(matte, gold, -1.532, 3.145, -0.661, 0.324, 0.337, 0.074, 14);
    orb(matte, orange, -1.818, 3.081, -0.661, 0.249, 0.086, 0.093);
    orb(matte, iron, -1.581, 3.232, -0.739, 0.044, 0.052, 0.025, 9);
};

const buildTrain = builder => {
    const {box, metal, matte, drum, pose} = builder;
    box(matte, blue, 0, 0.446, 0, 3.399, 0.374, 1.207);

    pose(
        0.594,
        0.948,
        0,
        0,
        () => drum(metal, blue, 0, 0, 0, 0.467, 1.89, 0.467, 14),
        1,
        0,
        PI * 0.5,
    );

    drum(metal, blue, 1.046, 1.609, 0, 0.156, 0.489, 0.247);

    for (const s of sides) {
        for (const x of [-1.132, -0.448, 0.812, 1.319]) {
            pose(
                x,
                0.307,
                0.59 * s,
                0,
                () => {
                    drum(metal, iron, 0, 0, 0, 0.306, 0.122, 0.303, 12);
                    drum(metal, gold, 0, 0.083 * s, 0, 0.133, 0.071, 0.134, 10);
                },
                1,
                PI * 0.5,
            );
        }

        for (const x of [-1.424, -0.337]) {
            box(matte, orange, x, 1.32, s * 0.49, 0.151, 1.594, 0.137);
        }

        box(matte, orange, -0.88, 1.118, s * 0.491, 1.173, 1.093, 0.138);
        box(matte, orange, -0.88, 2.039, s * 0.491, 1.173, 0.167, 0.138);
        box(matte, gold, -0.887, 1.03, s * 0.51, 1.04, 0.449, 0.163);
    }

    box(matte, gold, -0.884, 2.217, 0, 1.378, 0.121, 1.284);
};

export const buildPlayground = builder => {
    mat(builder, -halfWidth, -halfDepth, halfWidth, halfDepth, 0x55_52_52);

    const models = {
        train: buildTrain,
        towers: buildTowers,
        swings: b => buildPairedSwings(b, false),
    };

    builder.level(237);

    for (const item of items) {
        const [name, x, z] = item;
        const a = item[6];
        builder.pose(x, builder.ground(x, z), z, a, () => models[name](builder));
    }

    buildPlayBorder(builder, playEdges, false);
    builder.level();
};
