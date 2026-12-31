import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';

import {podlipkiVestaCanopy} from './station-square-plan.js';

const blue = 0x0b_53_9d;
const navy = 0x16_33_59;
const steel = 0xb9_b9_b1;
const dark = 0x39_39_3c;

// a single shallow barrel runs along the wall above the sales window
const blueCanopy = (builder, base) => {
    const {box, metal, rod, skin, level} = builder;
    const {left, right, depth} = podlipkiVestaCanopy;
    const width = right - left;

    const arch = x =>
        Array.from({length: 11}, (_, i) => {
            const t = i * 0.1;

            return [
                x,
                base + 2.535 + 0.382 * (1 - (2 * t - 1) ** 2) + 0.246 * (1 - t),
                0.141 + t * depth,
            ];
        });

    const edges = [arch(left - 0.351), arch(right + 0.351)];
    skin(metal, 0x23_6b_af, edges);
    skin(metal, 0x30_5b_83, edges, true);
    box(metal, navy, (left + right) * 0.5, base + 2.502, depth, width + 0.771, 0.113, 0.139);

    for (const x of [left, right]) {
        box(metal, blue, x, base + 1.236, depth, 0.087, 2.573, 0.088);
        box(metal, navy, x, base + 0.048, depth, 0.199, 0.122, 0.201);
    }

    level(183);

    for (let i = 0; i < 6; i++) {
        const x = left + width * i * 0.2;
        const points = arch(x);

        builder.line(metal, navy, points, 0.057, 0.063, 5);
        rod(metal, navy, [x, base + 2.649, 0.103], [x, base + 2.479, depth], 0.049);

        for (let j = 1; j < 10; j++) {
            const z = points[j - (j % 2)][2];

            rod(
                metal,
                navy,
                [x, base + 2.645 - (0.175 * z) / depth, z],
                points[j + (j % 2 ? 0 : -1)],
                0.027,
            );
        }
    }

    for (const i of [3, 6, 9]) {
        rod(metal, navy, edges[0][i], edges[1][i], 0.047);
    }

    level();
};

const steps = (builder, base) => {
    const {box, concrete, metal} = builder;

    for (let i = 0; i < 3; i++) {
        const depth = 2.006 - i * 0.327;
        const h = base + 0.059 + i * 0.123;
        box(concrete, 0x8e_8a_7f, 3.112, h, depth * 0.5, 11.949 - i * 0.638, 0.131, depth);
        builder.level(137);

        for (let j = -13; j <= 13; j++) {
            box(
                concrete,
                0x60_5e_58,
                3.112 + j * 0.413,
                h + 0.067,
                depth - 0.173,
                0.01,
                0.006,
                0.341,
            );
        }

        builder.level();
    }

    box(metal, steel, 3.118, base + 0.558, 0.375, 10.433, 0.061, 0.061);

    for (let i = -4; i <= 4; i++) {
        box(metal, steel, 3.118 + i * 1.295, base + 0.448, 0.375, 0.047, 0.234, 0.047);
    }
};

export const buildVestaCounter = (builder, w, base, sign) => {
    const {box, metal, matte, level} = builder;
    const x = 1.953;
    const end = w * 0.5;
    const left = -2.938;
    const span = end - left;
    const mid = (end + left) * 0.5;
    buildCladdingSheets(builder, 0xa7_a8_a4, mid, 0.096, span, base, 3.054, 1.089, 0.63);
    box(metal, 0x69_6b_71, mid, base + 0.456, 0.115, span, 0.912, 0.052);
    box(metal, 0x4b_53_5d, mid, base + 2.779, 0.119, span, 0.481, 0.062);

    steps(builder, base);
    blueCanopy(builder, base);
    box(metal, blue, x, base + 1.726, 0.152, 1.624, 1.11, 0.204);
    box(matte, 0xe0_de_d2, x, base + 1.722, 0.269, 1.488, 0.976, 0.037);

    for (const u of [-0.633, -0.23, 0.155]) {
        box(metal, blue, x + u, base + 1.453, 0.315, 0.049, 0.476, 0.089);
    }

    box(metal, blue, x, base + 1.695, 0.307, 1.617, 0.058, 0.081);
    box(metal, steel, x, base + 1.122, 0.473, 1.774, 0.043, 0.773);
    sign(19, x, base + 2.605, 0.296, 1.601, 0.319);
    sign(20, x, base + 2.324, 0.296, 1.602, 0.246);
    const hatch = 5.178;
    box(metal, dark, hatch, base + 1.484, 0.167, 0.483, 0.669, 0.102);
    box(metal, 0xbd_6b_21, hatch, base + 1.492, 0.226, 0.433, 0.633, 0.041);
    box(metal, 0x92_4e_21, hatch, base + 1.274, 0.362, 0.48, 0.079, 0.374, 0, 0.472);

    const menu = -0.078;
    box(metal, dark, menu - 0.163, base + 2.628, 0.203, 2.355, 0.481, 0.123);
    box(matte, 0x33_24_27, menu - 0.163, base + 2.635, 0.274, 2.299, 0.409, 0.032);
    sign(18, menu, base + 1.914, 0.162, 0.956, 0.287, 0.051);
    box(matte, 0xe6_df_ce, menu, base + 1.331, 0.144, 0.959, 0.892, 0.028);
    level(168);

    for (let j = 0; j < 3; j++) {
        const y = base + 1.608 - j * 0.277;
        box(matte, blue, menu, y, 0.174, 0.893, 0.217, 0.022);
        builder.orb(matte, 0xdf_a4_54, menu - 0.303, y, 0.193, 0.109, 0.106, 0.017, 8);

        for (let i = 0; i < 3; i++) {
            box(
                matte,
                0xff_fc_f8,
                menu + 0.117,
                y + 0.041 - 0.046 * i,
                0.197,
                i ? 0.409 : 0.532,
                0.013,
                0.012,
            );
        }
    }

    for (let i = 0; i < 5; i++) {
        box(metal, 0x52_36_32, menu - 0.163, base + 2.481 + i * 0.071, 0.293, 2.296, 0.014, 0.013);
    }

    level();
};
