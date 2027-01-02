import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../../city/architecture/vaulted-porch.js';

import {apronDepth, porchDepth, porchWidth} from './apartment-plots.js';
import {basement, buildBay, chalk, roofEdge, sillBase, storey} from './glazed-balconies.js';

const iron = 0x87_77_69;
const shade = 0x49_32_30;
const yellow = 0xe9_b8_5c;
const green = 0x22_65_51;
const sides = [-1, 1];

const buildLanding = (builder, s, levels) => {
    const {box, matte, level} = builder;
    const base = 2.504 - s * 0.681;
    const count = levels - 1;
    const top = levels * storey + sillBase;
    const w = 3.196;

    for (const [start, h, rows, width] of [
        [sillBase, base - sillBase, 1, 0],
        [base, storey, count, 1.724],
        [base + count * storey, top - base - count * storey, 1, 0],
    ]) {
        buildElevation(builder, {
            w,
            z: 0.019,
            base: start,
            h,
            rows,
            width,
            height: 0.728,
            color: chalk,
            tile: wallFinish.silicate,
            seed: 1.034 + s * 0.16,
        });
    }

    level(296);

    for (let i = 0; i < count; i++) {
        const y = base + i * storey;

        for (const [u, span] of [
            [0.646, 1.954],
            [1.658, 2.067],
            [1.826, 0.766],
        ]) {
            box(matte, iron, 0, y + u, 0.035, span, 0.129, 0.071);
        }

        for (const side of sides) {
            box(matte, iron, side * 0.964, y + 1.489, 0.051, 0.157, 0.293, 0.059);
        }
    }

    level();
};

const buildPorch = (builder, pale) => {
    const {box, metal, matte, pose, concrete, level, rod} = builder;

    const d = porchDepth,
        w = porchWidth;

    const cap = pale ? 0xee_d7_96 : yellow;
    const face = d + 0.737;
    box(matte, chalk, 0, 1.832, d * 0.5 - 0.148, w, 3.257, d + 0.296);
    box(matte, basement, 0, 0.217, d * 0.5, w + 0.035, 1.238, d + 0.07);

    buildElevation(builder, {
        w,
        z: d + 0.016,
        h: 2.319,
        base: 0.834,
        width: 0,
        color: chalk,
        tile: wallFinish.silicate,
    });

    box(metal, shade, 0.294, 1.474, d + 0.076, 1.591, 2.238, 0.124);
    box(metal, 0x33_26_24, 0.651, 1.469, d + 0.142, 0.825, 2.232, 0.026);
    box(metal, 0x83_4a_3a, -2.372, 1.179, 0.125, 0.948, 2.341, 0.16);
    box(metal, roofEdge, -2.487, 2.834, 0.257, 1.31, 0.153, 1.052, 0, 0, 0.201);
    box(matte, cap, 0, 3.286, (face - 0.14) * 0.5, w + 0.196, 0.355, face + 0.14);
    box(concrete, 0xa9_9b_86, 0, 3.097, (face - 0.14) * 0.5, w + 0.134, 0.128, face + 0.14);
    gabled(builder, 0, 3.437, face, w + 0.192, face + 0.24, 0.676, cap, roofEdge, roofEdge, 0.136);
    box(matte, cap, 0, 3.516, face + 0.024, 1.795, 0.432, 0.096);

    for (const s of sides) {
        rod(matte, 0xca_97_4c, [s * 0.704, 3.593, face + 0.078], [0, 3.84, face + 0.078], 0.052);
    }

    const start = d + 0.796;
    box(concrete, 0xa2_95_87, 0, 0.108, d + 0.41, w + 0.164, 0.603, 0.872);

    for (let i = 0; i < 3; i++) {
        box(
            concrete,
            0x9e_92_88,
            0.472,
            -0.056 - 0.063 * i,
            start + 0.186 + 0.362 * i,
            3.032,
            0.682 - 0.129 * i,
            0.397,
        );
    }

    pose(-1.536, 0.151, (start + d + apronDepth) * 0.5, 0, () => {
        box(concrete, 0xa9_9e_8e, 0, 0, 0, 0.978, 0.124, 1.314, 0, 0.34);
    });

    for (const [z, y] of [
        [d + 0.328, 1.282],
        [d + apronDepth, 0.891],
    ]) {
        box(metal, green, -2.031, y * 0.5 - 0.031, z, 0.056, y + 0.124, 0.056);
    }

    rod(metal, green, [-2.031, 1.278, d + 0.311], [-2.031, 0.904, d + apronDepth], 0.069);
    level(161);
    box(metal, 0x31_25_25, -0.667, 1.568, d + 0.105, 0.133, 0.336, 0.093);
    box(metal, 0xbc_b9_a2, -0.282, 1.452, d + 0.191, 0.049, 0.366, 0.086);
    box(metal, 0x44_40_36, -0.448, 2.818, d + 0.098, 0.412, 0.092, 0.146);
    box(matte, 0xdd_d6_b8, -0.443, 2.793, d + 0.165, 0.342, 0.052, 0.098);
    box(metal, roofEdge, -3.019, 1.364, 0.177, 0.084, 2.783, 0.091);
    level();
};

export const buildCourtWall = (builder, w, levels, seed, {edge = 0, pale = false} = {}) => {
    const {box, matte, pose} = builder;
    const top = levels * storey + sillBase;
    box(matte, chalk, 0, top * 0.5, -0.759, 6.392, top, 1.346);
    box(matte, basement, 0, 0.263, -0.537, 6.407, 1.394, 1.491);

    for (const s of sides) {
        // окна площадок подъезда сдвинуты друг относительно друга на полмарша
        pose(s * 1.586, 0, 0.052, -s * 0.098, () => buildLanding(builder, s, levels));
        const size = (w * 0.5 - 3.18) * 0.5;

        for (let i = 0; i < 2; i++) {
            const narrow = i > 0 && s === edge;

            pose(s * (3.18 + (i + 0.5) * size), 0, i === 0 ? 0 : -0.217, 0, () =>
                buildBay(builder, size, levels, seed + 0.328 * i + 0.113 * s, {
                    narrow,
                    grille: (i + Math.floor(seed * 11)) % 3 === 0,
                    depth: 1.456,
                }),
            );
        }
    }

    box(matte, chalk, 0, top + 0.292, -0.125, 6.382, 0.821, 0.713);

    gabled(
        builder,
        0,
        top + 0.659,
        0.235,
        5.928,
        1.619,
        0.798,
        chalk,
        0xbb_b3_a6,
        0xe2_dd_cb,
        0.078,
    );

    buildPorch(builder, pale);
};
