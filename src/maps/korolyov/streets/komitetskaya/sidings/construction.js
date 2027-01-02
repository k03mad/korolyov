import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildVanChassis} from '../../../../../traffic/vehicles/delivery-van.js';

import {buildWorksBoundary} from './boundary.js';
import {buildPaintShop} from './paint-shop.js';
import {buildRepairCars} from './repair-yard.js';
import {buildTimberHouse} from './timber-house.js';
import {
    worksAxis,
    shopAxis,
    timberHouse,
    workCabin,
    scrapBin,
    stock,
    worksTruck,
} from './works-plan.js';

const {PI} = Math;
const iron = 0x5d_5c_57;
const zinc = 0xb3_b6_b5;
const blue = 0x20_63_a5;
const ivory = 0xde_df_dc;
const sides = [-1, 1];

const buildWarehouse = (builder, b) => {
    const {box, metal, matte, level, pose} = builder;
    const {l: w, w: d, height: h} = b;
    const small = b.id === 15_219;
    const roof = small ? 0x9c_a6_aa : 0x43_4d_52;
    const color = small ? 0x82_87_86 : 0xb1_b5_b8;
    box(builder.concrete, iron, 0, -0.116, 0, w + 0.089, 0.714, d + 0.078);
    box(matte, color, 0, h * 0.5, 0, w - 0.048, h, d - 0.049);

    const wall = span => {
        buildElevation(builder, {
            w: span,
            h: h - 0.193,
            base: 0.202,
            tile: wallFinish.metal,
            width: 0,
            color,
        });

        level(186);

        for (let x = -span * 0.5 + 0.119; x < span * 0.5; x += 0.227) {
            box(metal, color, x, h * 0.5 + 0.075, 0.018, 0.052, h - 0.173, 0.059);
        }

        level();
    };

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => wall(w));
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => wall(d));

        for (const y of [0.22, h - 0.161]) {
            box(metal, 0x73_7a_7d, s * w * 0.5, y, 0, 0.123, 0.123, d + 0.121);
        }

        for (const u of sides) {
            box(metal, roof, s * w * 0.5, h * 0.5, u * d * 0.5, 0.135, h, 0.143);
        }
    }

    box(metal, roof, 0, h + 0.062, 0, w + 0.316, 0.164, d + 0.385);

    if (!small) {
        box(metal, 0x62_65_68, 0, 2.053, d * 0.5 + 0.091, 4.27, 4.131, 0.109);

        for (const s of sides) {
            box(metal, 0x92_98_9a, s * 1.027, 2.002, d * 0.5 + 0.177, 2.023, 4.032, 0.073);
        }

        box(metal, iron, 0, 4.289, d * 0.5 + 0.64, 4.675, 0.127, 1.475, 0, 0.087);
    }
};

const buildCabin = (builder, w, d) => {
    const {box, metal, glass} = builder;
    box(metal, blue, 0, 1.197, 0, w, 2.537, d);
    box(metal, 0x28_7d_c2, 0, 2.516, 0, w + 0.178, 0.135, d + 0.119);

    for (const s of sides) {
        box(metal, zinc, s * w * 0.5, 1.246, d * 0.5, 0.093, 2.557, 0.093);
        box(metal, iron, 1.368 * s, 1.121, d * 0.5 + 0.069, 1.103, 2.17, 0.096);
    }

    box(metal, ivory, 1.368, 1.117, d * 0.5 + 0.148, 0.94, 2.064, 0.081);
    box(metal, blue, -1.368, 1.096, d * 0.5 + 0.158, 1.019, 2.119, 0.09);
    box(metal, ivory, -0.153, 1.557, d * 0.5 + 0.129, 0.988, 0.926, 0.087);
    box(glass, 0x43_55_66, -0.153, 1.557, d * 0.5 + 0.192, 0.846, 0.794, 0.063);
    box(metal, ivory, -0.152, 1.557, d * 0.5 + 0.237, 0.043, 0.811, 0.046);
    box(metal, zinc, 0.678, 2.37, d * 0.5 + 0.598, 3.287, 0.073, 1.281, 0, 0.055);
};

const buildSkip = ({box, metal, rod}, w, d) => {
    const brown = 0x82_49_38;
    box(metal, 0x5d_3b_31, 0, 0.317, 0, w - 0.174, 0.603, d - 0.174);

    for (const s of sides) {
        box(metal, brown, 0, 0.73, s * d * 0.459, w, 1.513, 0.101, 0, s * 0.105);
        box(metal, brown, 0, 1.481, s * d * 0.5, w, 0.135, 0.152);
        box(metal, brown, s * (w * 0.5 - 0.041), 0.724, 0, 0.129, 1.497, d);

        for (const x of [-1.838, -0.479, 0.479, 1.838]) {
            box(metal, brown, x, 0.757, s * d * 0.491, 0.114, 1.487, 0.073, 0, s * 0.105);
        }
    }

    for (let i = 0; i < 17; i++) {
        rod(
            metal,
            [iron, brown, zinc][i % 3],
            [1.97 * Math.sin(i), 0.671, 0.57 * Math.cos(i)],
            [1.842 * Math.sin(i * 0.747), 1.187 + 0.629 * Math.cos(i * 0.918), 0.788 * Math.sin(i)],
            0.094,
        );
    }
};

const buildMaterials = (builder, w, d, h, i) => {
    const {box, metal, matte, level} = builder;
    const timber = 0xbe_90_5c;
    const truss = i === 2 || i === 5;
    const n = truss ? 5 : 3;
    const step = h / n;

    for (let j = 0; j < n; j++) {
        const y = (j + 0.5) * step;

        if (truss) {
            for (const s of sides) {
                box(metal, blue, 0, y, s * d * 0.473, w, 0.132, 0.179);
                box(metal, blue, s * w * 0.467, y, 0, 0.179, 0.132, d);

                for (const u of sides) {
                    box(metal, blue, s * w * 0.467, y, u * d * 0.473, 0.119, step, 0.114);
                }
            }
        } else {
            const paint = [0xa2_7b_51, timber, 0xad_87_5a, 0x9f_77_56][(i + j) % 4];
            box(matte, paint, 0, y, 0, w, step - 0.042, d);

            for (const s of sides) {
                box(matte, timber, s * w * 0.383, y, 0, 0.093, step, d + 0.075);
                box(matte, timber, 0, y, s * d * 0.354, w + 0.06, step, 0.088);
            }

            level(157);

            for (let k = 0; k < 4; k++) {
                box(matte, paint, 0, y + step * (k - 1.5) * 0.24, 0, w + 0.026, 0.059, d + 0.028);
            }

            level();
        }
    }
};

const buildFlatbed = builder => {
    const {box, metal} = builder;
    buildVanChassis(builder, ivory, 0.34);
    box(metal, iron, 0, 0.773, -1.077, 2.172, 0.152, 4.137);

    for (const s of sides) {
        box(metal, blue, 1.058 * s, 1.09, -1.077, 0.072, 0.571, 4.137);

        for (const z of [-3.086, -1.077, 0.929]) {
            box(metal, zinc, 1.078 * s, 1.109, z, 0.078, 0.592, 0.092);
        }

        box(metal, blue, 1.042 * s, 1.813, 0.912, 0.092, 1.887, 0.113);
        box(metal, 0xb1_38_24, 0.731 * s, 0.658, -3.172, 0.321, 0.159, 0.079);
    }

    box(metal, blue, 0, 1.09, -3.139, 2.169, 0.59, 0.071);
    box(metal, blue, 0, 2.644, 0.912, 2.161, 0.114, 0.157);
};

const buildWorks = builder => {
    buildWorksBoundary(builder);

    for (const [item, render] of [
        [workCabin, buildCabin],
        [scrapBin, buildSkip],
    ]) {
        const [x, z, w, d, a] = item;
        builder.pose(x, builder.ground(x, z), z, a, () => render(builder, w, d));
    }

    for (const [i, [x, z, w, d, h]] of stock.entries()) {
        builder.pose(x, builder.ground(x, z), z, 0, () => buildMaterials(builder, w, d, h, i));
    }

    const [x, z, a] = worksTruck;
    builder.pose(x, builder.ground(x, z) - 0.018, z, a, () => buildFlatbed(builder));
};

export const registerWorks = (block, site, frame) => {
    site(frame(...worksAxis), buildWorks, 612, 94);
    site(frame(...shopAxis), buildPaintShop, 662, 21);
    site(frame(...shopAxis), buildRepairCars, 395, 19);
    site(frame(...timberHouse), buildTimberHouse, 608, 13);
    block(15_218, buildWarehouse, PI * 0.5, 674);
    block(15_219, buildWarehouse, PI * 0.5, 573);
};
