import {buildVanChassis} from '../../../../traffic/vehicles/delivery-van.js';

const iron = 0x5d_5c_57;
const zinc = 0xb3_b6_b5;
const ivory = 0xde_df_dc;
const sides = [-1, 1];

export const buildFlatbed = (builder, paint = 0x20_63_a5) => {
    const {box, metal} = builder;
    buildVanChassis(builder, ivory, 0.34);
    box(metal, iron, 0, 0.773, -1.077, 2.172, 0.152, 4.137);

    for (const s of sides) {
        box(metal, paint, 1.058 * s, 1.09, -1.077, 0.072, 0.571, 4.137);

        for (const z of [-3.086, -1.077, 0.929]) {
            box(metal, zinc, 1.078 * s, 1.109, z, 0.078, 0.592, 0.092);
        }

        box(metal, paint, 1.042 * s, 1.813, 0.912, 0.092, 1.887, 0.113);
        box(metal, 0xb1_38_24, 0.731 * s, 0.658, -3.172, 0.321, 0.159, 0.079);
    }

    box(metal, paint, 0, 1.09, -3.139, 2.169, 0.59, 0.071);
    box(metal, paint, 0, 2.644, 0.912, 2.161, 0.114, 0.157);
};
