import {buildLowRiseBalcony} from '../../../../../city/architecture/low-rise-houses.js';

const cream = 0xc6_ba_a6;
const zinc = 0xab_b0_b1;
const steel = 0x75_7b_7c;
const green = 0x5c_80_66;
const umber = 0x71_55_43;
const ochre = 0xae_79_39;
const brown = 0x79_56_42;
const white = 0xdd_db_d4;

// по двору слева направо, обшивка и остекление со второго этажа вверх
const corner = [
    [
        [ochre, 0xe3_cf_8b, steel, cream],
        [0, 0, 0, 2],
    ],
    [
        [green, 0x77_87_91, steel, 0x72_81_73],
        [2, 2, 3, 2],
    ],
    [
        [0x9c_65_4e, zinc, brown, white],
        [2, 0, 2, 2],
    ],
    [
        [cream, 0x72_87_95, zinc, white],
        [0, 0, 1, 0],
    ],
    [
        [umber, steel, 0x8c_83_78, zinc],
        [1, 1, 1, 0],
    ],
    [
        [white, white, steel, ochre],
        [2, 0, 1, 2],
    ],
    [
        [green, steel, white, 0x54_4e_4d],
        [2, 0, 0, 1],
    ],
    [
        [0xb7_b3_a6, cream, zinc, 0x90_a2_ab],
        [0, 0, 0, 1],
    ],
    [
        [brown, 0x8f_91_89, zinc, 0x7d_6e_5c],
        [1, 0, 0, 1],
    ],
    [
        [ochre, 0xa2_b3_a6, cream, brown],
        [3, 0, 0, 0],
    ],
];

const mint = [
    [
        [0x8a_90_97, zinc, steel, 0x70_7f_75],
        [1, 0, 1, 2],
    ],
    [
        [cream, white, 0x60_69_59, steel],
        [0, 0, 2, 1],
    ],
    [
        [0xb4_94_75, 0xe1_a7_1d, 0x65_62_60, steel],
        [1, 1, 1, 2],
    ],
    [
        [cream, steel, umber, 0xa2_6b_38],
        [0, 0, 1, 1],
    ],
    [
        [cream, 0xb6_98_41, white, 0x79_ae_97],
        [2, 2, 0, 2],
    ],
    [
        [0x80_6b_58, white, 0x3e_36_34, 0x57_57_53],
        [0, 0, 1, 0],
    ],
    [
        [0x70_62_4c, white, 0x35_97_64, 0xd4_a7_30],
        [2, 0, 0, 2],
    ],
    [
        [umber, 0x7a_85_81, steel, brown],
        [0, 0, 0, 1],
    ],
    [
        [steel, 0x9f_7a_38, 0x32_73_ac, green],
        [1, 2, 2, 1],
    ],
    [
        [brown, cream, white, 0x85_50_48],
        [2, 0, 3, 2],
    ],
];

const buildDryingRack = (builder, w, linen) => {
    const {box, rod, metal, matte} = builder;

    for (const s of [-1, 1]) {
        const x = s * (w * 0.5 - 0.026);
        rod(metal, 0x4d_45_42, [x, 1.08, 1.086], [x, 1.963, 1.489], 0.034, 0.035);
    }

    for (let i = 0; i < 3; i++) {
        box(metal, 0x95_95_91, 0, 1.913 - i * 0.249, 1.466 - i * 0.114, w, 0.015, 0.013);
    }

    if (linen) {
        for (const [x, width, h, color] of [
            [-0.738, 0.535, 0.738, 0x3a_50_71],
            [-0.182, 0.372, 0.61, 0xaf_a2_93],
            [0.346, 0.517, 0.761, 0x90_74_70],
        ]) {
            box(matte, color, x, 1.924 - h * 0.5, 1.49, width, h, 0.043, 0, 0.033);
        }
    }
};

export const buildBalconyStack = (builder, layout, i, j, court) => {
    const {base, floor, isCorner, offset} = layout;
    const {box, metal, level} = builder;
    const [colors, types] = (isCorner ? corner : mint)[j];
    const w = 2.486;

    for (let k = 0; k < 4; k++) {
        const seed = 0.5 + 0.444 * Math.sin(6.53 * j + 5.23 * k + i * 1.72);
        let kind = types[k];

        if (!court) {
            if (isCorner && k === 3 && [2, 3, 7].includes(j)) {
                kind = 3;
            } else if (seed < 0.241 || (isCorner && k === 3)) {
                kind = 2;
            } else {
                kind = seed < 0.425 ? 1 : 0;
            }
        }

        const color = court ? colors[k] : [cream, zinc, steel, green, brown][(k + j * 3) % 5];

        builder.pose(offset(i), base + (k + 1) * floor, 0.019, 0, () => {
            buildLowRiseBalcony(builder, w, floor, kind, seed, false);

            if (kind !== 3) {
                box(metal, color, 0, 0.603, 1.061, w + 0.069, 0.945, 0.052);
                box(metal, 0x4f_4c_49, 0, 1.104, 1.067, w + 0.107, 0.044, 0.061);
                level(107);
                const vertical = kind === 2 || kind === 1;
                const count = vertical ? 14 : 7;

                for (let r = 1; r < count; r++) {
                    const x = vertical ? w * (r / count - 0.5) : 0;
                    const y = vertical ? 0.614 : 0.128 + (0.948 * r) / count;

                    box(
                        metal,
                        color,
                        x,
                        y,
                        1.097,
                        vertical ? 0.028 : w,
                        vertical ? 0.937 : 0.026,
                        0.022,
                    );
                }

                level();
            }

            if (!court) {
                return;
            }

            level(144);

            if (
                isCorner &&
                ((j === 1 && k === 1) ||
                    (j === 5 && k === 0) ||
                    (j === 5 && k === 2) ||
                    (j === 6 && k === 0))
            ) {
                buildDryingRack(builder, w, j === 5 && k === 2);
            }

            if (!isCorner && j === 8 && k === 1) {
                builder.rod(metal, 0x60_5a_52, [0.447, 1.079, 1.104], [0.553, 1.414, 1.394], 0.053);
                builder.orb(builder.matte, 0xca_c9_c1, 0.553, 1.579, 1.44, 0.419, 0.43, 0.105, 12);
            }

            level();
        });
    }
};
