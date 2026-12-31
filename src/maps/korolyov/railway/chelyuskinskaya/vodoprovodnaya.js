import {buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';

import {buildVodoprovodnayaMarket} from './vodoprovodnaya-market.js';
import {servicePlots} from './vodoprovodnaya-plan.js';

const iron = 0x40_33_31;
const brown = 0x75_43_31;
const cream = 0xf0_e2_c8;
const half = Math.PI * 0.5;

const buildCornerShop = builder => {
    const {box, metal, matte, pose, level} = builder;
    box(matte, cream, 0, 3.519, 0, 16.865, 8.121, 20.837);
    box(metal, brown, 0, -0.077, 0, 16.894, 0.806, 20.912);
    box(matte, cream, 2.788, 1.496, -13.336, 11.272, 4.031, 5.812);
    box(metal, 0x71_58_4e, 2.776, 3.555, -13.285, 11.797, 0.131, 6.293, -0.004, -0.05);

    for (const s of [-1, 1]) {
        pose(s * 8.437, 0, 0, -s * half, () => {
            buildCladding(builder, 0, 0.066, 20.832, 0.286, 7.451, cream, 5.817, 0.536, 0xb5_9a_7b);
            box(metal, iron, 0, 7.383, 0.217, 21.762, 0.455, 0.556);

            for (const x of [-10.097, 10.097]) {
                box(metal, brown, x, 3.799, 0.097, 0.695, 7.766, 0.18);
            }

            if (s > 0) {
                buildShopBay(builder, -4.742, 0.135, 4.137, 0.451, 2.671, {
                    n: 3,
                    id: 24,
                    frame: iron,
                });

                box(metal, iron, -9.213, 2.505, 0.1, 0.326, 0.641, 0.165);
                box(metal, iron, 1.246, 6.26, 0.105, 0.693, 0.457, 0.155);
                box(metal, brown, -1.949, 2.755, 0.358, 0.417, 5.626, 0.742);
                box(metal, brown, -0.116, 3.73, 0.46, 4.812, 0.184, 1.272, 0, 0, 0.353);
            } else {
                for (const x of [-7.113, -3.195, 2.496, 6.31]) {
                    buildCountryWindow(builder, x, 5.927, 0.161, 1.981, 1.762, iron, 3);
                }
            }
        });

        pose(0, 0, s * 10.423, s > 0 ? 0 : Math.PI, () => {
            buildCladding(builder, 0, 0.071, 16.873, 0.292, 7.448, cream, 4.125, 0.494, 0xc0_ac_91);

            for (const x of [-8.012, 8.012]) {
                box(metal, brown, x, 3.67, 0.097, 0.861, 7.765, 0.236);
                box(metal, iron, x * 1.035, 3.628, 0.243, 0.098, 7.744, 0.112);
            }

            box(metal, brown, 0, 7.468, 0.292, 17.832, 0.648, 0.704);
            box(metal, 0x83_49_35, 0, 4.239, 0.138, 15.473, 0.575, 0.144);

            for (const x of [-5.993, -2.066, 1.924, 5.938]) {
                box(metal, brown, x, 5.91, 0.132, 2.502, 2.534, 0.147);
                buildCountryWindow(builder, x, 5.921, 0.208, 2.113, 2.101, iron, 3);
            }

            level(157);

            for (let i = 0; i < 56; i++) {
                box(metal, 0x63_37_29, -7.513 + i * 0.273, 4.238, 0.217, 0.022, 0.544, 0.037);
            }

            level();
        });
    }

    pose(0, 0, 0, half, () =>
        buildHippedRoof(builder, 20.873, 16.992, 7.722, {
            hip: 6.25,
            lift: 0.671,
            tint: 0x69_55_4d,
            flues: 0,
            guards: false,
        }),
    );

    buildVodoprovodnayaMarket(builder);
};

const buildGarageRow = (builder, {w, l, height}, i) => {
    const {box, matte, metal, level, ground, pose} = builder;

    const tones = [
        0x86_9a_88, 0x97_7a_61, 0xb7_af_99, 0x98_5d_43, 0x9b_9d_87, 0x95_58_43, 0x9b_aa_84,
        0xd1_d4_d1,
    ];

    const gates = [
        0x44_59_52, 0x6a_3a_31, 0xa0_9b_8b, 0x7f_93_87, 0x57_69_62, 0x77_81_64, 0x74_82_64,
        0x8c_5b_41,
    ];

    const n = i === 1 ? 8 : Math.round(w / 3.783);
    const step = w / n;

    for (let j = 0; j < n; j++) {
        const x = step * (j + 0.5 - n * 0.5);
        const z = l * 0.5;
        const y = ground(x, z);
        const h = height - 0.117 + 0.147 * Math.sin(5.96 * j);
        box(matte, tones[j], x, h * 0.5 - 0.249, 0, step, h + 0.498, l);
        box(metal, 0x55_59_4f, x, h + 0.065, 0, step + 0.06, 0.164, l + 0.477, 0, -0.019);
        box(metal, 0x55_65_58, x, h - 0.075, z + 0.172, step + 0.04, 0.189, 0.147);
        const near = i === 1 && j === n - 1;
        buildShutter(builder, x, z + 0.068, step * 0.776, y - 0.051, h - y - 0.32, gates[j], near);

        if (i === 1 && j === n - 2) {
            box(metal, 0x46_4c_42, x, h - 0.329, z + 0.184, 2.106, 0.266, 0.071);

            for (let k = 0; k < 6; k++) {
                box(metal, 0x72_7d_66, x, h - 0.43 + k * 0.044, z + 0.231, 2.034, 0.022, 0.043);
            }
        }
    }

    if (i === 1) {
        level(158);

        pose(w / 2, 1.921, 2.731, -half, () => {
            box(metal, 0x24_73_b1, 0, 0, 0.039, 1.256, 0.254, 0.079);

            for (let k = 0; k < 12; k++) {
                box(metal, 0xf2_f2_f2, (k - 5.5) * 0.084, 0.038, 0.084, 0.057, 0.063, 0.024);
            }

            box(metal, 0xe3_e7_e9, 0, -0.051, 0.084, 0.597, 0.036, 0.023);
        });

        level();
    }
};

export const registerVodoprovodnayaShops = (block, cityData) => {
    for (const [i, plot] of servicePlots.entries()) {
        const id = 15_144 + i;
        const turn = plot.origin[2] - cityData.architecture[id].a;

        block(
            id,
            i ? builder => buildGarageRow(builder, plot, i) : buildCornerShop,
            turn,
            i ? 509 : 783,
        );
    }
};
