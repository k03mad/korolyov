import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';

const iron = 0x40_3c_34;
const chalk = 0xe6_df_cc;

export const buildHistoricPortal = (builder, b, x) => {
    const {box, metal, matte, concrete, rod} = builder;
    const y = builder.ground(x, b.l * 0.5 + 0.879);
    const isBrick = b.id === 2436;

    builder.pose(x, y, 0, 0, () => {
        box(concrete, 0xa0_99_8a, 0, -0.116, 0.492, 1.796, 0.503, 0.981);
        box(concrete, 0xca_c5_b6, 0, 0.131, 0.511, 1.814, 0.086, 0.943);
        box(matte, iron, 0, 1.361, 0.038, 1.408, 2.411, 0.106);
        box(metal, isBrick ? 0x83_39_31 : 0x32_2c_2a, 0, 1.339, 0.119, 1.308, 2.294, 0.126);
        box(metal, 0x68_67_5f, -0.412, 1.247, 0.202, 0.048, 0.469, 0.056);

        if (b.id === 2438) {
            buildArchedAwning(builder, 0, 2.761, 2.388, 1.282, 0.647, 0x46_32_2a);
        } else {
            box(
                metal,
                isBrick ? 0x8e_4d_41 : 0x62_53_4c,
                0,
                2.957,
                0.647,
                2.239,
                0.084,
                1.466,
                0,
                0.322,
            );

            for (const s of [-1, 1]) {
                rod(metal, iron, [s * 1.011, 2.045, 0.076], [s * 1.011, 2.721, 1.231], 0.047);
            }
        }

        if (b.id === 2437) {
            for (let i = 0; i < 6; i++) {
                const size = i % 2 === 0 ? 0.37 : 0.514;

                for (const s of [-1, 1]) {
                    box(
                        concrete,
                        chalk,
                        s * (0.725 + size / 2),
                        0.624 + 0.401 * i,
                        0.051,
                        size,
                        0.392,
                        0.138,
                    );
                }
            }

            box(concrete, chalk, 0, 2.711, 0.072, 1.566, 0.315, 0.144);
            box(concrete, 0xc3_b6_a0, 0, 2.928, 0.118, 2.492, 0.095, 0.271);
        }

        builder.level(168);
        box(metal, 0x72_70_60, 0.587, 1.552, 0.211, 0.116, 0.277, 0.068);
        box(metal, 0x45_44_42, -1.288, 1.825, 0.056, 0.583, 0.347, 0.071);

        for (const s of [-1, 1]) {
            box(matte, 0xca_c6_b9, -1.315 + s * 0.119, 1.824, 0.107, 0.199, 0.261, 0.033);
        }

        box(metal, 0x72_63_51, 0, 2.622, 0.171, 0.312, 0.127, 0.218);
        box(builder.lamp, 0xff_e8_b6, 0, 2.59, 0.281, 0.217, 0.092, 0.057);
        builder.level();
    });
};

export const buildGardenBalcony = (builder, x, floor, tint, trim, isCovered) => {
    const {box, metal, matte, level} = builder;

    builder.pose(x, floor, 0.019, 0, () => {
        box(builder.concrete, trim, 0, -0.059, 0.52, 2.246, 0.176, 1.055);
        box(metal, iron, 0, 1.004, 1.017, 2.184, 0.062, 0.059);
        box(matte, tint, 0, 0.544, 0.975, 2.121, 0.897, 0.052);

        for (const s of [-1, 1]) {
            box(matte, tint, 1.037 * s, 0.53, 0.527, 0.044, 0.902, 0.908);
            box(metal, iron, 1.042 * s, 1.003, 0.538, 0.053, 0.066, 0.969);
            box(metal, iron, 1.037 * s, 0.523, 1.02, 0.051, 0.985, 0.055);
        }

        if (isCovered) {
            box(metal, 0x68_68_66, 0, 2.728, 0.59, 2.443, 0.089, 1.351, 0, 0.095);

            for (const s of [-1, 1]) {
                box(metal, iron, 1.032 * s, 1.844, 1.02, 0.057, 1.693, 0.063);
            }
        }

        level(175);

        for (let i = -5; i <= 5; i++) {
            box(metal, iron, 0.177 * i, 0.556, 1.014, 0.024, 0.875, 0.033);
        }

        box(metal, chalk, -0.391, 0.546, 0.082, 0.742, 1.011, 0.095);
        level();
    });
};
