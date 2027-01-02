import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../../city/architecture/vaulted-porch.js';

import {apronDepth, porchDepth, porchWidth, sillBase, storey} from './apartment-plots.js';
import {basement, buildBay, chalk, cream, roofEdge} from './glazed-balconies.js';

const iron = 0x87_77_69;
const shade = 0x49_32_30;
const yellow = 0xe9_b8_5c;
const green = 0x22_65_51;
const sides = [-1, 1];

const buildLanding = (builder, s, levels, patterned, plain) => {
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

    if (plain) {
        return;
    }

    level(296);

    for (let i = 0; i < count; i++) {
        const y = base + i * storey;

        if (patterned && i >= 3) {
            box(matte, iron, 0, y + 0.125, 0.06, 2.139, 0.955, 0.089);
            box(matte, chalk, 0, y + 0.125, 0.108, 1.81, 0.678, 0.028);
            box(matte, 0x93_85_78, 0, y + 0.125, 0.133, 1.676, 0.547, 0.033);
        }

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

export const buildNotice = (builder, x, y, z) => {
    const {box, metal, matte, level} = builder;
    box(metal, 0x36_57_42, x, y, z, 1.02, 0.95, 0.107);
    level(112);

    for (let i = 0; i < 5; i++) {
        box(
            matte,
            i === 3 ? 0xe4_d4_93 : 0xde_dd_ce,
            x + ((i % 3) - 1) * 0.286,
            y + (i >= 3 ? -0.163 : 0.183),
            z + 0.056,
            0.241,
            0.298,
            0.016,
        );
    }

    level();
};

const buildPorch = (builder, pale, compact, whiteTrim) => {
    const {box, metal, matte, pose, concrete, level, rod} = builder;

    const d = porchDepth,
        w = porchWidth;

    const paint = pale ? 0xee_d7_96 : yellow;
    const cap = whiteTrim ? chalk : paint;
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
        rod(
            matte,
            whiteTrim ? 0xce_c3_b4 : 0xca_97_4c,
            [s * 0.704, 3.593, face + 0.078],
            [0, 3.84, face + 0.078],
            0.052,
        );
    }

    if (compact) {
        box(metal, shade, 0.236, 1.357, d + 0.155, 1.761, 2.426, 0.066);
        box(metal, 0x86_95_93, 0.305, 1.377, d + 0.194, 0.365, 2.321, 0.03);
        box(metal, 0x34_40_45, 0.305, 1.493, d + 0.214, 0.209, 1.897, 0.024);
        box(metal, 0xe3_d6_b8, -0.249, 1.398, d + 0.2, 0.047, 0.603, 0.085);
        box(concrete, 0xa9_8a_76, 0, 0.022, d + 0.519, w + 0.214, 0.391, 1.07);
        box(concrete, 0xa9_8a_76, 0, 0.003, d + 1.197, w + 0.279, 0.238, 0.347);
        box(metal, roofEdge, -3.019, 1.364, 0.177, 0.084, 2.783, 0.091);
        box(matte, 0xe7_db_be, 0.031, 2.818, d + 0.098, 0.446, 0.091, 0.123);
        buildNotice(builder, -1.251, 1.573, d + 0.103);

        if (whiteTrim) {
            box(metal, 0x83_83_78, 1.426, 1.583, d + 0.114, 0.517, 0.876, 0.083);
            box(matte, 0xca_c3_ac, 1.426, 1.583, d + 0.162, 0.418, 0.753, 0.031);
            box(metal, 0x73_31_2c, -2.372, 1.179, 0.223, 0.952, 2.351, 0.061);
            box(metal, shade, 0.416, 1.476, d + 0.232, 0.182, 1.436, 0.034);
            box(metal, iron, -0.428, 1.377, d + 0.207, 0.038, 0.927, 0.049);
            box(metal, iron, -0.604, 1.619, d + 0.21, 0.159, 0.315, 0.047);
        }

        return;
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

// узкое окно и круглая вставка под ним на углу у первого подъезда
const buildCornerTrim = (builder, levels) => {
    const {box, matte, metal, pose, level, drum} = builder;
    level(186);

    for (let i = 0; i < levels; i++) {
        const y = sillBase + storey * i + 0.339;
        const tint = i < levels - 2 ? cream : chalk;

        pose(
            0,
            y,
            0.077,
            0,
            () => {
                drum(matte, tint, 0, 0, 0, 0.248, 0.041, 0.248, 16);
                drum(matte, iron, 0, 0.021, 0, 0.216, 0.049, 0.216, 16);
            },
            1,
            Math.PI * 0.5,
        );
    }

    box(matte, 0x33_2b_26, 0, 0.463, 0.049, 1.229, 0.537, 0.143);

    for (let i = -3; i <= 3; i++) {
        box(metal, 0xba_ae_97, i * 0.159, 0.463, 0.126, 0.024, 0.522, 0.031);
    }

    level();
};

export const buildCourtWall = (
    builder,
    w,
    levels,
    seed,
    {
        edge = 0,
        pale = false,
        compact = false,
        white = false,
        patterned = false,
        landingPanels = patterned,
        plain = false,
        whiteTrim = false,
        ivory = false,
    } = {},
) => {
    const {box, matte, pose} = builder;
    const top = levels * storey + sillBase;
    box(matte, chalk, 0, top * 0.5, -0.759, 6.392, top, 1.346);
    box(matte, basement, 0, 0.263, -0.537, 6.407, 1.394, 1.491);

    for (const s of sides) {
        // окна площадок подъезда сдвинуты друг относительно друга на полмарша
        pose(s * 1.586, 0, 0.052, -s * 0.098, () =>
            buildLanding(builder, s, levels, landingPanels, plain),
        );

        const size = (w * 0.5 - 3.18) * 0.5;

        for (let i = 0; i < 2; i++) {
            const narrow = i > 0 && s === edge;
            const back = i === 0 ? 0xe5_b3_86 : chalk;
            const front = white ? back : cream;

            pose(s * (3.18 + (i + 0.5) * size), 0, i === 0 ? 0 : -0.217, 0, () => {
                buildBay(builder, size, levels, seed + 0.328 * i + 0.113 * s, {
                    narrow,
                    grille: whiteTrim || (i + Math.floor(seed * 11)) % 3 === 0,
                    depth: 1.456,
                    plaster: ivory ? chalk : front,
                });

                if (narrow) {
                    buildCornerTrim(builder, levels);
                }
            });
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

    if (white) {
        // на обратной стороне дома 26 только металлическая дверь
        box(builder.metal, shade, -1.031, 1.083, 0.279, 1.269, 2.213, 0.117, -0.107);
        box(builder.metal, 0x9a_91_80, -1.436, 1.043, 0.321, 0.067, 0.273, 0.151);
        box(matte, chalk, -1.395, 2.824, 0.278, 2.918, 0.178, 0.635);
        box(matte, iron, 1.647, 1.624, 0.224, 1.295, 1.013, 0.089);

        for (let i = 0; i < 9; i++) {
            box(builder.metal, chalk, 1.127 + i * 0.132, 1.624, 0.302, 0.036, 1.014, 0.068);
        }

        return;
    }

    buildPorch(builder, pale, compact, whiteTrim);
};
