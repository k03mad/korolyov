import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';

import {moskovskayaCabin} from './crossing-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const alloy = 0x9b_9c_9b,
    iron = 0x50_50_54,
    soot = 0x24_26_31;

const wine = 0x79_36_35;
const bronze = 0x6a_48_3d;
const leaf = 0x6a_75_3d;
const sand = 0xc5_b3_9a;

const wall = (builder, w, d, h, tone) => {
    const {box, metal, matte} = builder;
    box(matte, tone, 0, h * 0.5 - 0.621, 0, w, h + 1.207, d);
    box(builder.concrete, 0x92_89_82, 0, -0.276, 0, w + 0.124, 1.467, d + 0.13);
    box(metal, 0x77_6a_57, 0, h - 0.136, 0, w + 0.226, 0.191, d + 0.274);
    box(metal, 0x71_6e_67, 0, h + 0.016, 0, w + 0.612, 0.156, d + 0.577);
};

const doorman = (builder, sign) => {
    const {box, metal, matte, light, lamp, pose} = builder;
    const y = builder.ground(...moskovskayaCabin);

    pose(moskovskayaCabin[0], y, moskovskayaCabin[1], 0, () => {
        box(matte, 0xe2_cb_bb, 0, 1.238, 0, 5.296, 3.291, 4.247);
        box(matte, 0x86_65_56, 0, 0.131, 0, 5.433, 0.614, 4.374);
        buildGabledRoof(builder, 5.851, 4.961, 2.822, 3.851, wine, bronze);

        for (const s of sides) {
            pose(s * 2.648, 0, 0, -s * PI * 0.5, () => {
                buildShopBay(builder, 0.262, 0.074, 1.869, 1.021, 1.38, {
                    n: 2,
                    id: 4,
                    frame: bronze,
                });
            });
        }

        buildShopBay(builder, -0.911, 0.071 + 2.123, 1.11, 1.011, 1.37, {
            n: 2,
            id: 4,
            frame: bronze,
        });

        buildShutter(builder, 1.039, 2.218, 1.094, 0.145, 2.163, 0x68_40_39);
        box(metal, bronze, 1.051, 2.557, 2.673, 2.374, 0.129, 1.382);
        box(lamp, light(0xff_d0_95), 1.054, 2.409, 2.735, 0.598, 0.103, 0.119);
        sign(3, 1.022, 1.529, 2.327, 0.457, 0.283, 0.025);
        box(builder.concrete, 0x97_8c_81, 1.123, 0.013, 2.566, 1.941, 0.271, 1.038);

        for (const s of sides) {
            box(metal, 0x4c_3b_39, s * 2.586, 1.479, 2.171, 0.109, 2.948, 0.129);
        }

        for (const z of [-3.261, -1.617, 0.971]) {
            box(metal, iron, -2.632, 1.353, z, 0.084, 2.975, 0.092);

            for (const innerY of [0.347, 2.412]) {
                box(metal, iron, -2.611, innerY, z, 0.082, 0.046, 2.732);
            }
        }
    });
};

export const buildMoskovskayaWarehouseOffice = (builder, building) => {
    const {box, metal, matte, light, lamp, pose} = builder;
    const {w} = building;
    const d = building.l;
    const base = 0.417;
    const dy = 3.538;
    const top = base + 3 * dy;
    wall(builder, w, d, top + 0.51, sand);

    const sign = buildStoreStrips(builder, 'мебельные-ряды', [
        ['М Е Б Е Л Ь', '243d76', 'f6e1a3'],
        ['АРТМЕТАЛЛ', '2d4675', 'edece7'],
        ['ТЕКСТИЛЬКОМПЛЕКТ', 'f1e7d8', 'ac392c'],
        ['Б Ю Р О', 'ede1cb', '503220'],
        ['ПРОМЫШЛЕННЫЕ РЕШЕНИЯ', '264c6b', 'f2f1e9'],
        ['И Р И С', '8e656e', 'fff4d3'],
    ]);

    for (const s of sides) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.033,
                base,
                h: dy,
                n: 16,
                rows: 3,
                width: 1.829,
                height: 1.912,
                tile: wallFinish.whiteBrick,
                color: sand,
                seed: building.seed + s * 0.328,
            });

            for (const y of [0.7, top - 0.119, top + 0.292]) {
                box(matte, 0xb6_a4_8e, 0, y, 0.048, w + 0.063, 0.102, 0.136);
            }

            for (const k of [-0.491, -0.202, 0.184, 0.491]) {
                buildRainPipe(builder, k * w, top + 0.462, 0.161);
            }

            for (let j = 0; j < 3; j++) {
                let x;

                if (j === 0) {
                    x = -14.797;
                } else {
                    x = j === 1 ? 10.637 : 19.514;
                }

                if (s < 0 || j !== 2) {
                    buildCondenser(builder, x, dy * (j + 1) - 0.693, 0.092);
                }
            }

            if (s > 0) {
                box(matte, sand, -3.016, 2.231, 0.043, 5.67, 3.616, 0.107);

                buildShopBay(builder, -3.06, 0.139, 3.663, 0.214, 2.677, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    frame: soot,
                    id: 5,
                });

                box(metal, 0x40_40_39, -3.047, 3.039, 0.987, 5.793, 0.101, 1.926);
                box(lamp, light(0xff_dd_aa), -3.056, 2.943, 0.879, 0.913, 0.065, 0.191);
                sign(0, -3.021, 3.451, 1.686, 4.886, 0.725);
                sign(2, -7.664, 2.718, 0.125, 1.968, 0.447);
                sign(1, -7.639, 2.137, 0.129, 1.941, 0.458);
                sign(5, -7.638, 1.578, 0.133, 1.856, 0.412);
                addAddressPlate(builder, 'Московская', '3', 21.032, 3.542, 0.137);

                for (let i = 0; i < 2; i++) {
                    box(
                        builder.granite,
                        alloy,
                        -3.054,
                        0.182 - i * 0.144,
                        1.337 + i * 0.415,
                        4.805,
                        0.173,
                        2.543 - i * 0.329,
                    );
                }

                box(metal, 0xb6_37_2e, 1.247, 1.423, 0.347, 1.084, 1.472, 0.638);
                box(metal, 0x84_29_23, 1.247, 1.837, 0.679, 0.514, 0.074, 0.036);
                box(metal, 0x31_54_8b, -6.322, 1.329, 0.346, 0.735, 0.698, 0.561);
                box(metal, 0xd7_d8_d3, -6.322, 1.45, 0.64, 0.412, 0.037, 0.026);

                for (const x of [-17.892, -13.583, -9.231, 5.131, 9.559, 15.413]) {
                    box(matte, 0x96_45_37, x, 0.31, 0.492, 2.951, 0.342, 0.57);
                    box(matte, leaf, x, 0.509, 0.493, 2.861, 0.216, 0.587);
                }
            } else {
                for (const x of [-19.831, 0, 19.831]) {
                    buildShutter(builder, x, 0.176, 3.337, 0.124, 3.316, 0x6a_65_5b, true);
                    box(metal, iron, x, 3.776, 1.147, 4.117, 0.148, 2.418, 0, 0.056);
                }
            }
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.017,
                base,
                h: dy,
                n: 4,
                rows: 3,
                width: 1.433,
                height: 1.735,
                tile: wallFinish.whiteBrick,
                color: 0xbb_a9_90,
                seed: building.seed,
            });

            for (const k of sides) {
                box(
                    matte,
                    0xd5_c8_b3,
                    k * (d * 0.5 - 0.294),
                    top * 0.48,
                    0.071,
                    0.588,
                    top + 0.414,
                    0.184,
                );
            }

            if (s < 0) {
                return;
            }

            box(builder.concrete, alloy, 2.471, 0.036, 0.881, 3.851, 0.659, 1.943);
            buildShutter(builder, 2.614, 0.162, 1.343, 0.376, 2.449, wine);
            sign(4, 2.629, 3.217, 0.294, 3.649, 0.738);
            sign(1, 2.618, 4.021, 0.312, 3.563, 0.645);
        });
    }

    doorman(builder, sign);
};

export const buildMoskovskayaFurnitureWorks = (builder, building) => {
    const {box, metal, pose, matte} = builder;

    const {w} = building,
        d = building.l,
        top = building.height - 0.262;

    const sign = buildStoreStrips(builder, 'аллегро', [
        ['АЛЛЕГРО', '683e33', 'ffe8bb', 'МЯГКАЯ МЕБЕЛЬ', 'bold 94px Georgia'],
        ['МЕБЕЛЬ', '1d4d8c', 'fff1d2'],
        ['ТКАНИ', 'e3d4c2', '442c2e'],
    ]);

    wall(builder, w, d, top, 0xc3_ac_78);

    for (const s of sides) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.046,
                base: 0.414,
                h: 3.47,
                n: 10,
                width: 2.732,
                height: 1.968,
                tile: wallFinish.whiteBrick,
                color: 0xc2_aa_76,
                rows: 2,
                seed: building.seed + s * 0.044,
            });

            box(matte, 0x8c_70_54, 0, 3.878, 0.116, w, 0.265, 0.238);

            for (const x of [-20.662, -8.979, 9.065, 20.671]) {
                buildRainPipe(builder, x, top, 0.185);
            }

            if (s < 0) {
                for (const u of [-15.14, 0, 14.861]) {
                    buildShutter(builder, u, 0.193, 4.127, 0.029, 3.821, 0x66_67_6a, true);
                }

                return;
            }

            box(matte, 0xdc_bd_8b, -16.019, 1.971, 0.118, 5.476, 3.795, 0.199);
            buildRecessedEntry(builder, -16.007, 0.266, 0.278, 2.356, 2.663, 0x59_48_3f);
            box(metal, bronze, -16.009, 3.541, 0.863, 5.928, 0.153, 2.086);
            sign(0, -16.014, 3.637, 1.927, 5.864, 0.881);
            sign(1, -11.572, 2.849, 0.189, 2.724, 0.616);
            sign(2, -11.572, 2.182, 0.191, 2.724, 0.539);
            addAddressPlate(builder, 'Московская', '1', 17.662, 3.664, 0.319);
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.073,
                base: 0.422,
                h: 3.47,
                n: 4,
                width: 1.832,
                tile: wallFinish.whiteBrick,
                rows: 2,
                seed: building.seed,
                color: 0xcd_b8_83,
            });

            for (let j = 0; j < 2; j++) {
                buildCondenser(builder, -4.524 + j * 6.124, 3.04 + 3.46 * j, 0.117);
            }
        });
    }
};

export const buildMoskovskaya15Grocery = (builder, building) => {
    const {box, metal, pose} = builder;

    const {w} = building,
        d = building.l,
        top = 3.922;

    wall(builder, w, d, top, 0xc0_ad_90);

    const sign = buildStoreStrips(builder, 'томск-продукты', [
        ['Т О М С К', '84423c', 'f8eaca'],
        ['ПРОДУКТЫ', '73392f', 'ffedcc'],
    ]);

    for (const s of sides) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.046,
                base: 0.432,
                h: 3.248,
                n: 5,
                width: 1.627,
                height: 1.336,
                tile: wallFinish.whiteBrick,
                color: 0xc1_ac_92,
                seed: building.seed + s * 0.331,
            });

            if (s < 0) {
                return;
            }

            box(metal, 0x80_69_56, 2.471, 3.051, 0.814, 4.771, 0.125, 1.832);
            buildShutter(builder, 2.482, 0.245, 1.576, 0.246, 2.286, 0x6c_3e_36);
            sign(0, 2.477, 3.037, 1.793, 4.707, 0.651);
            sign(1, -4.144, 3.032, 0.193, 4.163, 0.633);
            addAddressPlate(builder, 'Московская', '15', 7.914, 3.097, 0.261);
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.063,
                base: 0.421,
                h: 3.25,
                n: 4,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xb9_a8_92,
            });

            if (s > 0) {
                buildShutter(builder, -4.823, 0.127, 2.863, 0.099, 2.597, iron);
            }
        });
    }
};
