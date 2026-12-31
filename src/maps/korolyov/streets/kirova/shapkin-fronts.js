import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {kirovaExcavation, royalEntrance} from './shapkin-plan.js';

const ivory = 0xeb_ea_df;
const ash = 0x5b_57_57;
const pine = 0x22_48_3d;
const bronze = 0x7b_56_36;
const orange = 0xe7_69_24;
const dark = 0x34_36_3b;
const zinc = 0x96_9d_a1;

const upperWindow = (builder, x, z, w) => {
    const {box, metal, glass} = builder;
    box(metal, dark, x, 6.118, z, w + 0.128, 2.426, 0.113);
    box(glass, 0x35_48_58, x, 6.118, z + 0.061, w, 2.266, 0.101);
    box(metal, dark, x, 6.118, z + 0.118, 0.084, 2.37, 0.093);
};

const shop = builder => {
    const {box, metal, glass, matte, level, rod} = builder;
    box(builder.concrete, 0xa7_a2_9a, 0, 0.03, 0, 17.093, 1.08, 14.597);
    box(matte, 0x70_a3_4d, 0, 0.417, 0, 17.113, 0.391, 14.62);
    box(matte, 0xde_db_d5, 0, 2.13, 0, 17.07, 3.126, 14.601);
    box(metal, orange, 0, 4.104, 0, 17.182, 0.978, 14.698);
    box(metal, ash, 0, 6.169, 0, 17.142, 3.212, 14.686);
    box(metal, dark, 0, 7.823, 0, 17.312, 0.171, 14.867);
    box(metal, 0x73_52_46, 3.04, 8, -2.16, 1.82, 1.247, 1.64);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, 7.339 * s, s > 0 ? 0 : Math.PI, () => {
            level(217);

            for (let i = 0; i < 80; i++) {
                box(metal, 0x4b_47_47, -8.403 + i * 0.213, 6.16, 0.007, 0.048, 3.11, 0.039);
            }

            level();

            for (const x of [-4.84, 2.71]) {
                upperWindow(builder, x, 0.046, 2.209);
            }
        });
    }

    for (const x of [-8.562, 8.562]) {
        builder.pose(x, 0, 0, x < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, () => {
            for (const u of [-4.194, 1.676]) {
                upperWindow(builder, u, 0.051, 1.625);
            }
        });
    }

    box(metal, orange, 4.03, 3.683, 8.007, 5.891, 0.489, 1.578);

    for (const x of [1.32, 6.729]) {
        box(metal, orange, x, 2.247, 7.89, 0.398, 3.485, 1.193);
    }

    buildShopBay(builder, 4.053, 7.418, 4.907, 0.598, 2.716, {door: 1, leaves: 2, id: 7});
    buildStoop(builder, 4.058, 7.419, 4.785, 0.598, 4, 0.151, 1.138);
    box(metal, zinc, -2.919, 2.201, 7.381, 2.643, 2.13, 0.076);
    box(glass, 0x5c_70_69, -2.919, 2.196, 7.434, 2.537, 2.053, 0.052);
    box(metal, zinc, -2.919, 2.197, 7.495, 0.056, 2.047, 0.048);

    for (const y of [1.31, 3.09]) {
        box(matte, orange, -2.919, y, 7.505, 2.554, 0.144, 0.034);
    }

    box(metal, 0x61_6d_77, -6.167, 1.683, 7.393, 1.327, 2.281, 0.104);
    buildStoop(builder, -6.167, 7.449, 1.69, 0.537, 3, 0.179, 1.118, false);
    box(builder.concrete, 0xb7_b0_a7, -1.842, 0.246, 8.213, 7.161, 0.163, 1.17, 0, 0, 0.077);

    for (const z of [7.624, 8.799]) {
        for (let i = 0; i < 5; i++) {
            box(metal, zinc, -5.408 + i * 1.77, 0.564 + i * 0.136, z, 0.054, 1.088, 0.054);
        }

        for (const y of [0.643, 1.019]) {
            rod(metal, zinc, [-5.41, y, z], [1.68, y + 0.547, z], 0.033);
        }
    }

    // the small glazed kiosk is set back from the bus platform
    builder.pose(17.33, builder.ground(17.33, 1.68), 1.68, 0.041, () => {
        box(metal, ash, 0, 1.386, 0, 8.65, 3.196, 4.811);
        box(metal, ivory, 0, 2.937, 2.477, 8.715, 0.521, 0.183);

        for (const x of [-2.167, 2.167]) {
            buildShopBay(builder, x, 2.445, 4.068, 0.183, 2.369, {door: 1, id: 7, leaves: 1});
        }
    });
};

// the two wings follow the changing angle of the bend opposite the beach
const unfinishedHouse = builder => {
    const {box, metal, matte, glass, level, rod} = builder;

    for (const [x, z, a, w] of [
        [-7.207, 1.459, -0.097, 13.835],
        [5.879, -1.325, -0.467, 14.882],
    ]) {
        const [dx, dz] = builder.f.local(266.73 + x, -2317.62 + z);

        builder.pose(dx, 0, dz, a - builder.f.a, () => {
            box(builder.concrete, 0x9d_97_90, 0, 3.174, 0, w, 7.19, 11.75);
            box(builder.concrete, 0xca_c1_b2, 0, 3.977, 6.492, w + 0.12, 0.438, 1.633);
            box(matte, 0xba_a9_99, 0, 4.392, 7.249, w, 0.814, 0.171);
            buildSlateRoof(builder, w + 0.565, 12.113, 6.698, 2.164, 0x44_46_49, 0);

            for (const s of [-1, 1]) {
                const u = s * 3.294;
                box(matte, 0x7c_5a_43, u, 7.063, 4.581, 2.052, 1.555, 2.497);
                box(matte, 0x36_2b_26, u, 6.97, 5.884, 1.715, 1.471, 0.124);
                box(metal, dark, u, 5.41, 5.914, 1.103, 2.781, 0.075);

                for (const k of [-1, 1]) {
                    box(
                        metal,
                        0x48_49_4a,
                        u + k * 0.618,
                        7.944,
                        4.35,
                        1.458,
                        0.098,
                        3.693,
                        0,
                        0,
                        -k * 0.439,
                    );
                }
            }

            for (const u of [-4.393, 0, 4.393]) {
                box(glass, 0x4c_49_40, u, 1.734, 5.911, 3.121, 2.875, 0.117);

                for (const k of [-1, 0, 1]) {
                    box(matte, ivory, u + k * 1.568, 1.791, 6.012, 0.063, 2.957, 0.082);
                }

                box(matte, ivory, u, 3.019, 6.019, 3.109, 0.078, 0.073);
                level(155);

                for (let j = 0; j < 8; j++) {
                    const angle = (j * Math.PI) / 8;
                    const p = t => [u + 1.559 * Math.cos(t), 3.071 + 0.465 * Math.sin(t), 6.021];
                    rod(matte, ivory, p(angle), p(angle + Math.PI / 8), 0.044);
                }

                level();
            }
        });
    }

    const [u, v] = builder.f.local(251.1, -2312.3);

    builder.pose(u, 0, v, -0.157 - builder.f.a, () => {
        for (let i = 0; i < 20; i++) {
            box(metal, bronze, -0.3, 3.88 - 0.196 * i, -3.57 + i * 0.36, 1.445, 0.1, 0.414);
        }

        for (const s of [-1, 1]) {
            const a = -0.3 + s * 0.687;
            rod(metal, bronze, [a, 3.88, -3.76], [a, -0.137, 3.64], 0.082);
            rod(metal, bronze, [a, 4.867, -3.76], [a, 0.857, 3.64], 0.049);
        }
    });
};

const restaurant = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x70_50_38, 0, 1.47, 0, 19.97, 3.317, 10.879);
    buildSlateRoof(builder, 20.56, 11.32, 3.076, 1.741, 0x76_43_31, 2);

    for (let i = -2; i <= 2; i++) {
        buildShopBay(builder, i * 3.821, 5.488, 3.473, 0.151, 2.53, {door: i === 0 ? 1 : 0, id: 5});
    }

    box(metal, bronze, 0, 2.878, 5.639, 20.307, 0.275, 0.232);
};

const summerGarden = builder => {
    const {box, metal, matte, level, panel, rod} = builder;
    box(matte, 0x45_87_45, 0, 0.067, -5.523, 2.394, 0.116, 11.13);

    for (const s of [-1, 1]) {
        const x = s * 1.671;
        box(metal, dark, x, 1.683, 0.138, 0.152, 3.698, 0.194);
        box(metal, dark, 12.417 * s, 1.726, 0, 21.671, 0.08, 0.102);
        box(metal, dark, 12.417 * s, 0.237, 0, 21.671, 0.088, 0.101);
        level(215);

        for (let j = 0; j < 116; j++) {
            box(metal, dark, s * (1.757 + j * 0.186), 0.854, 0, 0.035, 1.931, 0.035);
        }

        for (let j = 0; j < 5; j++) {
            box(metal, dark, s * (2.322 + j * 4.062), 0.94, 0, 0.121, 2.161, 0.12);

            builder.orb(
                builder.lamp,
                0xff_ed_cc,
                s * (2.322 + j * 4.062),
                2.109,
                0,
                0.121,
                0.137,
                0.121,
                8,
            );
        }

        level();
    }

    for (const [x, w, h, t] of [
        [-4.726, 3.53, 0.614, 'РЕСТОРАН'],
        [0, 4.169, 1.776, 'Роял'],
        [4.726, 3.53, 0.614, 'ГРИН ПАРК'],
    ]) {
        box(metal, ivory, x, 3.329, 0.148, w, h, 0.129);
        panel(builder.letters(t), pine, x, 3.325, 0.241, w * 0.824, h * 0.591);
    }

    builder.pose(-12.1, 0, -9.68, 0, () => {
        box(matte, bronze, 0, 0.083, 0, 11.96, 0.367, 8.81);
        box(metal, ivory, 0, 3.406, 0, 12.46, 0.232, 9.189);

        for (const side of [-1, 1]) {
            for (const x of [-5.91, -1.956, 1.956, 5.91]) {
                box(metal, dark, x, 1.783, side * 4.311, 0.116, 3.419, 0.121);

                for (const s of [-1, 1]) {
                    rod(
                        matte,
                        0x4d_46_44,
                        [x + s * 0.801, 3.271, side * 4.332],
                        [x, 0.887, side * 4.332],
                        0.124,
                    );
                }
            }
        }

        for (const x of [-3.884, 0, 3.884]) {
            for (const z of [-2.086, 2.086]) {
                box(matte, 0xe2_d6_c1, x, 1.053, z, 2.37, 0.131, 1.103);
                box(metal, dark, x, 0.655, z, 0.42, 0.821, 0.33);

                for (const s of [-1, 1]) {
                    box(matte, bronze, x, 0.58, z + s * 0.881, 2.483, 0.118, 0.398);
                    box(matte, bronze, x, 0.931, z + s * 1.08, 2.509, 0.577, 0.104);
                }
            }
        }
    });

    box(metal, 0x51_52_5a, 15.88, 1.359, -4.03, 14.37, 3.188, 5.606);
    box(metal, 0x71_3b_33, 15.88, 3.051, -4.03, 14.645, 0.318, 5.914);

    for (const x of [12.83, 16.93]) {
        box(metal, zinc, x, 3.994, -4.89, 0.443, 2.451, 0.449);
        box(metal, dark, x, 5.24, -4.89, 0.552, 0.129, 0.538);
    }
};

export const registerShapkinFronts = (block, site) => {
    block(9022, shop, Math.PI, 735);
    block(9026, unfinishedHouse, 0, 703);
    block(9029, restaurant, Math.PI, 708);
    site(createSiteFrame(...royalEntrance), summerGarden, 484, 33);
    buildConstructionSite(site, createSiteFrame(...kirovaExcavation.origin), kirovaExcavation, 59);
};
