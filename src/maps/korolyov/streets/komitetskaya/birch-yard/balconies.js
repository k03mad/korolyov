import {buildLowRiseBalcony} from '../../../../../city/architecture/low-rise-houses.js';

const steel = 0x75_7a_7b;
const zinc = 0xb3_b4_af;
const sage = 0x7d_91_82;
const ochre = 0xb9_86_53;
const fog = 0xb2_bc_ba;
const turquoise = 0x43_93_9e;

// на фото от южного торца к северному, снизу вверх
const paired = [
    [0x73_86_95, 0xb6_ad_95, zinc, fog],
    [0x97_95_87, 0x9e_96_37, fog, steel],
    [0x89_8d_83, 0xa0_99_35, zinc, sage],
    [0x16_5d_b9, 0x9b_9d_92, 0xc5_bb_ac, 0x80_76_6a],
    [steel, 0x9a_b5_c5, 0xc2_b7_a9, steel],
    [0xe3_cc_93, fog, 0xaf_b9_af, 0x8e_79_6d],
    [0x85_a5_bc, 0x98_8c_84, 0x84_6c_5c, zinc],
    [0xbf_ba_b4, 0x9a_a6_aa, 0xda_99_64, steel],
];

const single = [
    [0xaa_8b_64, 0xd1_a6_7c, steel, 0x8d_7e_70],
    [0x9c_a4_ab, 0x8b_ac_b8, 0xa6_af_b2, 0x89_77_65],
    [0x8c_9a_91, zinc, 0xc5_ba_b0, 0xc6_c0_b6],
    [ochre, 0x81_9a_93, 0xd1_9f_5c, turquoise],
];

const street = [
    [0x79_9a_ad, steel, sage, fog],
    [steel, zinc, 0x75_92_a5, 0x81_88_72],
    [0x8a_9d_a6, sage, steel, zinc],
    [0xa1_aa_98, 0xb2_be_b9, steel, sage],
    [0xab_a2_91, ochre, steel, 0x81_87_7d],
    [0x79_8f_84, 0x62_93_b3, zinc, 0xb4_9e_84],
];

const balconyKind = (raised, court, j, k) => {
    if (!court) {
        return (j + 3 * k) % 7 === 3 ? 2 : 0;
    }

    if (raised) {
        if ((k === 0 && j !== 1) || (k === 1 && j === 1) || (j === 3 && k < 3)) {
            return 2;
        }

        return j === 0 || (j === 1 && k === 0) ? 1 : 0;
    }

    if (j === 1 || j === 2) {
        return k < 2 ? 2 : 0;
    }

    if ((j === 5 && k === 0) || (j === 6 && k === 2)) {
        return 1;
    }

    return 0;
};

export const buildBalconyStack = (builder, x, w, layout, court, j) => {
    const {raised, base, floor} = layout;
    const {box, metal, level} = builder;
    const garden = raised ? single : paired;
    const paint = court ? garden : street;

    for (let k = 0; k < 4; k++) {
        const color = paint[j % paint.length][k];
        const id = balconyKind(raised, court, j, k);
        const seed = 0.5 + 0.442 * Math.sin(13.14 * j + 6.78 * k + 0.83 * x);

        builder.pose(x, base + (k + 1) * floor, 0.021, 0, () => {
            buildLowRiseBalcony(builder, w, floor, id, seed, false);
            const patch = raised && court && k === 0 && j >= 2;
            box(metal, color, 0, 0.603, 1.061, w + 0.069, 0.945, 0.052);
            box(metal, 0x54_55_53, 0, 1.1, 1.066, w + 0.117, 0.056, 0.073);

            if (patch) {
                box(
                    metal,
                    j === 2 ? 0xa9_8c_6c : 0xb5_ae_9e,
                    -0.263 * w,
                    0.6,
                    1.089,
                    0.451 * w,
                    0.941,
                    0.024,
                );
            }

            level(113);

            if (!k && court) {
                const folded = raised || j === 3 || j === 7;
                const count = folded ? 23 : 6;

                for (let r = 1; r < count; r++) {
                    const u = folded ? w * (r / count - 0.5) : 0;
                    const v = folded ? 0.614 : 0.128 + (0.948 * r) / count;

                    box(
                        metal,
                        color,
                        u,
                        v,
                        1.099,
                        folded ? 0.026 : w,
                        folded ? 0.932 : 0.026,
                        0.022,
                    );
                }
            }

            if (court && j === 4 && k === 0) {
                for (let i = -2; i <= 2; i++) {
                    box(metal, 0x5e_56_51, i * 0.518, 0.978, 1.131, 0.037, 0.315, 0.096);
                }
            }

            level();
        });
    }
};
