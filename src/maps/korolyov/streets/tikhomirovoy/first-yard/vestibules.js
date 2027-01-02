import {entranceDepth, thresholdHeight} from './sections.js';

const asphalt = 0x40_3c_3c;
const zinc = 0x9e_a6_a9;

const buildSteps = (builder, n, rise) => {
    const {box, concrete, metal} = builder;

    for (let i = 0; i < n; i++) {
        const length = i === n - 1 ? 0.844 : 0.307;
        const z = entranceDepth(n) - 0.304 * i - length * 0.5;
        const h = (rise * (i + 1)) / n;
        box(concrete, 0x89_7b_69, 0, h * 0.5 - 0.076, z, 2.974, h + 0.152, length);
        box(metal, 0x6a_51_41, 0, h - 0.027, z + length * 0.5, 2.995, 0.058, 0.043);
    }
};

const buildDoor = (builder, isCorner, entry) => {
    const {metal, box, matte, level} = builder;
    const color = isCorner ? 0x8c_85_7e : 0x59_63_75;
    const side = entry === 1 && !isCorner ? 1 : -1;

    box(matte, 0x33_32_30, 0, 1.128, 1.069, 2.614, 2.312, 0.067);
    box(metal, color, 0, 1.116, 1.121, 2.58, 2.24, 0.058);
    box(metal, isCorner ? 0x80_79_70 : 0x51_5b_6d, 0.208 * side, 1.044, 1.161, 0.942, 2.086, 0.034);

    level(114);

    for (const y of [0.338, 1.728]) {
        box(metal, 0x51_4d_49, -0.281 * side, y, 1.179, 0.036, 0.141, 0.032);
    }

    box(metal, 0x26_25_25, 0.816 * side, 1.294, 1.179, 0.102, 0.219, 0.037);
    box(metal, zinc, 0.816 * side, 1.394, 1.204, 0.094, 0.038, 0.023);
    box(metal, 0x50_49_45, 0.562 * side, 0.911, 1.226, 0.042, 0.212, 0.097);
    box(matte, 0xde_df_e1, 1.065 * side, 1.463, 1.181, 0.217, 0.303, 0.01);

    for (let i = 0; i < 6; i++) {
        box(matte, 0x8b_8c_94, 1.065 * side, 1.55 - i * 0.027, 1.19, 0.166, 0.007, 0.008);
    }

    if (isCorner && entry === 0) {
        box(matte, 0xd1_d4_dc, 1.302 * side, 1.463, 1.183, 0.21, 0.312, 0.01);
    }

    if (isCorner || entry !== 1) {
        const x = isCorner ? -0.812 : -1.408;
        box(metal, isCorner ? 0x1b_2a_4b : 0xce_c9_bd, x, 1.852, 1.177, 0.245, 0.134, 0.023);
    }

    if (!isCorner) {
        for (const s of [-1, 1]) {
            if (entry === 1 && s === -1) {
                continue;
            }

            builder.orb(
                builder.lamp,
                builder.light(0xff_ef_cc),
                s * 0.941,
                2.129,
                1.195,
                0.089,
                0.092,
                0.057,
                8,
            );
        }

        if (entry !== 1) {
            box(metal, 0xe2_a3_27, -1.629, 0.608, 0.871, 0.058, 1.663, 0.056);
            box(metal, 0xcc_97_2b, -1.629, 1.529, 0.873, 0.168, 0.226, 0.103);
        }
    }

    level();
};

export const buildVestibule = (builder, layout, entry, y) => {
    const {box, matte, concrete, metal, pose, level} = builder;
    const {offset, entries, isCorner, base, floor} = layout;
    const x = offset(entries[entry]);
    const n = layout.steps[entry];
    const rise = thresholdHeight(n, isCorner);

    if (isCorner) {
        box(matte, 0xe8_a2_1e, x, base + floor * 0.484, 0.032, 4.429, floor * 0.972, 0.024);
    }

    pose(x, y, 0, 0, () => buildSteps(builder, n, rise));

    pose(x, y + rise, 0.019, 0, () => {
        box(concrete, isCorner ? 0x95_8e_82 : 0x9b_b5_b2, 0, 0.974, 0.523, 3.051, 2.693, 1.101);

        for (const s of [-1, 1]) {
            box(
                matte,
                isCorner ? 0x90_88_7e : 0x53_c6_ce,
                1.403 * s,
                1.091,
                1.116,
                0.237,
                2.34,
                0.101,
            );
        }

        buildDoor(builder, isCorner, entry);
        box(concrete, 0x5c_59_53, 0, 2.311, 0.821, 3.735, 0.139, 1.756, 0, 0.046);
        box(matte, asphalt, 0, 2.412, 0.832, 3.818, 0.079, 1.814, 0, 0.05);
        box(matte, asphalt, 0, 2.511, 0.115, 3.579, 0.215, 0.23, 0, 0.25);

        level(157);

        if (isCorner || entry === 2) {
            box(metal, zinc, 0, 2.199, 1.757, 3.975, 0.071, 0.128);

            for (const s of [-1, 1]) {
                box(metal, zinc, s * 1.508, 2.197, 1.628, 0.053, 0.04, 0.282);
            }
        }

        level();
    });
};
