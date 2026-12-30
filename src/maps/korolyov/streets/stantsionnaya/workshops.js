import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x5d_69_73;
const ivory = 0xd4_cf_c5;
const steel = 0x8e_8d_88;
const soot = 0x38_36_33;
const white = 0xe6_e1_d6;
const iron = 0x48_45_48;
const clay = 0x97_47_37;
const dull = 0x68_66_61;

const shed = (builder, x, z, w, d, h, wall, front, trim = steel) => {
    const {box, metal, matte} = builder;
    box(matte, wall, x, h * 0.5 - 0.504, z, w, h + 0.937, d);
    box(metal, dull, x, h - 0.035, z, w + 0.482, 0.178, d + 0.519);
    box(metal, trim, x, h - 0.183, z, w + 0.517, 0.263, d + 0.566);

    for (const s of sides) {
        builder.pose(x, 0, z + s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.042,
                base: 0.118,
                h: h - 0.26,
                width: 0,
                color: wall,
                tile: wallFinish.weathered,
            });

            box(builder.concrete, 0xa6_9b_88, 0, -0.094, 0.035, w + 0.079, 0.716, 0.227);

            if (s > 0) {
                front();
            }
        });

        builder.pose(x + s * w * 0.5, 0, z, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.035,
                base: 0.113,
                h: h - 0.249,
                width: 0,
                color: wall,
                tile: wallFinish.flaking,
            });

            for (const u of [-0.47, 0.11, 0.47]) {
                box(metal, trim, u * d, h * 0.48, 0.114, 0.09, h - 0.179, 0.14);
            }
        });
    }
};

// the service yard has an open passage between two newer sheds
export const buildStantsionnayaCarService = (builder, building) => {
    const {box, metal, lamp, light, matte, level, pose} = builder;

    const sign = buildStoreStrips(builder, 'аше-гараж', [
        ['АВТОСЕРВИС', '2a2726', 'fff8e6', 'ВСЕ ВИДЫ РАБОТ'],
        ['РЕМОНТ  •  ДИАГНОСТИКА', '2a2726', 'fcbe41', 'СЛЕСАРНЫЙ УЧАСТОК'],
        ['А Ш Е', '4c5462', 'e9e9e3'],
        ['ШИНОМОНТАЖ', 'ecb63f', '372f2b'],
        ['ПОКРАСКА', '385243', 'fff5cf'],
        ['ПРИЁМКА', '364757', 'f5f0e2'],
    ]);

    shed(builder, 0, 0, building.w, building.l, 5.076, 0xa9_9a_8d, () => {
        for (const [j, x] of [-7.512, -2.62, 2.38, 7.37].entries()) {
            buildShutter(
                builder,
                x,
                0.153,
                4.117,
                -0.002,
                3.588,
                j === 2 ? 0x42_85_70 : 0x5c_54_4d,
                true,
            );

            box(lamp, light(0xff_c5_83), x, 3.948, 0.271, 0.813, 0.073, 0.181);
        }

        sign(4, 2.383, 4.448, 0.285, 4.128, 0.691);
    });

    shed(
        builder,
        -8.156,
        18.42,
        9.113,
        9.087,
        5.183,
        blue,
        () => {
            buildShutter(builder, 2.396, 0.117, 2.393, 0.124, 3.361, 0x64_54_4b, true);
            buildShopBay(builder, -2.125, 0.057, 4.273, 0.884, 1.58, {n: 5, id: 4, frame: soot});
            sign(2, -1.994, 3.142, 0.177, 4.362, 0.692);

            for (const x of [-4.337, 4.376]) {
                buildRainPipe(builder, x, 5.037, 0.141);
            }

            addAddressPlate(builder, 'Станционная', '71', 2.584, 4.418, 0.217);
        },
        0x43_4a_4f,
    );

    shed(builder, 6.137, 19.031, 9.134, 7.648, 4.163, ivory, () => {
        for (const x of [-2.386, 1.316]) {
            buildShutter(
                builder,
                x,
                0.113,
                3.258,
                0.057,
                3.118,
                x < 0 ? 0x8b_88_80 : 0xc2_bd_b2,
                true,
            );

            box(metal, 0x9a_95_89, x - 1.752, 1.716, 0.072, 0.135, 3.272, 0.213);
        }

        buildShutter(builder, 3.844, 0.195, 0.948, 0.036, 2.236, soot);
        sign(5, 3.772, 2.656, 0.315, 1.276, 0.453);
        box(metal, clay, -2.394, 1.859, 0.298, 1.218, 1.392, 0.057);
        box(metal, white, -2.391, 1.809, 0.339, 0.899, 0.205, 0.048);

        for (const x of [-4.514, 4.444]) {
            buildRainPipe(builder, x, 4.119, 0.314);
        }
    });

    box(matte, soot, -1.022, 3.92, 21.457, 5.312, 0.802, 2.612);
    box(builder.concrete, ivory, -1.021, 3.992, 22.731, 5.259, 0.763, 0.196);

    for (const k of sides) {
        box(metal, steel, -1.022 + k * 2.559, 1.689, 22.458, 0.152, 3.747, 0.332);
        box(lamp, light(0xff_e6_bf), -1.022 + k * 1.954, 3.474, 21.967, 0.752, 0.071, 0.149);
    }

    box(metal, iron, 6.386, 4.223, 22.998, 10.965, 0.419, 0.319);
    sign(0, 4.292, 4.358, 23.272, 6.714, 1.086);
    sign(1, 9.883, 4.352, 23.267, 4.46, 1.041);
    level(159);

    for (const x of [1.209, 5.072, 9.831]) {
        box(metal, iron, x, 4.044, 23.436, 0.042, 1.329, 0.046);
        box(metal, iron, x, 4.771, 23.599, 0.054, 0.084, 0.981);
        box(metal, dull, x, 4.744, 24.117, 0.441, 0.104, 0.334);
        box(lamp, light(0xff_e1_ad), x, 4.676, 24.106, 0.439, 0.061, 0.274);
    }

    for (const x of [-12.031, -4.273, 1.767, 10.066]) {
        for (let i = 0; i < 3; i++) {
            const y = 0.234 + i * 0.253;
            builder.drum(matte, 0x28_27_2a, x, y, 23.466, 0.379, 0.226, 0.381, 12);
            builder.drum(matte, 0x17_17_19, x, y + 0.111, 23.466, 0.246, 0.034, 0.243, 12);
        }
    }

    level();

    pose(-3.595, 0, 15.966, PI * 0.5, () => {
        buildShutter(builder, 0.476, 0.135, 1.166, 0.084, 2.263, soot);
        sign(3, 0.517, 2.869, 0.193, 2.98, 0.573);
    });
};

export const buildStantsionnayaBuildersYard = (builder, building) => {
    const {box, metal, matte, pose} = builder;

    if (building.id === 8531) {
        const loop = [
            [10.776, -5.618],
            [10.758, 5.811],
            [-10.739, 5.811],
            [-10.776, -5.811],
            [-4.855, -5.808],
            [-4.858, 0.113],
            [5.43, 0.138],
            [5.487, -5.59],
        ];

        buildArcadeShell(
            builder,
            loop,
            4.015,
            0xca_c8_c2,
            (i, w) => {
                buildElevation(builder, {
                    w,
                    z: 0.046,
                    base: 0.337,
                    h: 3.568,
                    width: i === 2 ? 2.176 : 0,
                    n: 4,
                    tile: wallFinish.whitewash,
                    color: 0xd9_d3_c7,
                });

                box(metal, dull, 0, 3.958, 0.013, w + 0.441, 0.163, 0.519);

                if (i === 2) {
                    for (let j = 0; j < 4; j++) {
                        const x = w * ((j + 0.5) / 4 - 0.5);

                        for (let k = 0; k < 8; k++) {
                            box(
                                metal,
                                iron,
                                x + (k - 3.5) * 0.258,
                                2.102,
                                0.097,
                                0.022,
                                1.864,
                                0.036,
                            );
                        }

                        for (const y of [1.204, 1.661, 2.526, 3.005]) {
                            box(metal, iron, x, y, 0.109, 2.213, 0.029, 0.037);
                        }
                    }
                }

                if (i === 6) {
                    buildShutter(builder, 0, 0.135, 4.332, 0.138, 3.113, 0x7f_84_7d);
                }
            },
            steel,
        );

        return;
    }

    const sign = buildStoreStrips(builder, 'альфа-строй', [
        ['АЛЬФА-СТРОЙ', 'fcf7e6', '783b28', 'ВОРОТА   •   КАЛИТКИ   •   АВТОМАТИКА'],
        ['КОФЕ С СОБОЙ', '5f3827', 'fae9c3'],
        ['В Ъ Е З Д', '7a3d27', 'f6e8cd'],
    ]);

    shed(builder, 0, 0, building.w, building.l, 5.321, 0x9d_97_93, () => {
        for (const x of [-1.023, 4.784]) {
            buildShutter(
                builder,
                x,
                0.152,
                5.373,
                0.081,
                3.417,
                x < 0 ? 0x95_63_58 : 0x6a_56_54,
                true,
            );
        }

        sign(0, 0.928, 4.222, 0.244, 7.615, 1.074);
        addAddressPlate(builder, 'Станционная', '73', 8.428, 3.882, 0.227);
        sign(2, 8.868, 1.892, 0.184, 1.743, 0.39);
        box(matte, 0x65_49_3a, -7.334, 1.618, 0.122, 5.131, 3.568, 0.526);

        buildShopBay(builder, -7.372, 0.464, 4.199, 0.263, 2.131, {
            id: 5,
            n: 4,
            door: 0,
            frame: iron,
        });

        sign(1, -7.342, 2.817, 0.643, 4.118, 0.571);
        box(metal, soot, -7.337, 3.338, 0.86, 5.254, 0.149, 2.386, 0, 0.095);

        pose(-7.327, 0, 1.228, 0, () => {
            box(matte, ivory, 0, 4.731, 0, 4.431, 2.928, 2.448);

            for (const x of [-2.187, 2.187]) {
                box(metal, iron, x, 4.646, 1.229, 0.114, 2.959, 0.158);
            }

            box(metal, iron, 0, 6.119, 0, 4.865, 0.179, 2.891);

            buildElevation(builder, {
                w: 3.866,
                z: 1.291,
                base: 3.339,
                h: 2.626,
                n: 2,
                width: 1.561,
                height: 1.826,
                tile: wallFinish.rib,
                color: 0x8b_89_83,
            });
        });
    });
};
