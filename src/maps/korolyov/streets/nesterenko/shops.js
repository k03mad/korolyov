import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    birdGlass,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const white = 0xe6_e5_de;
const gray = 0x8c_8d_89;
const black = 0x37_38_37;
const brown = 0x57_3f_37;
const red = 0xc9_1e_29;
const pearl = 0xdc_c6_ac;
const peach = 0xe0_c1_a6;
const blue = 0x0b_5b_95;
const lightSteel = 0xb3_b6_b8;

// two identical former department stores with their original deep wings at the street corners
const shopStreet = (builder, building, bird) => {
    const {box, metal, matte} = builder;
    const wall = bird ? peach : 0xd9_d3_ca;
    const border = bird ? white : 0x29_5a_7b;
    const lo = bird ? 0.274 : 0.796;
    const high = building.height;
    const frame = bird ? white : 0xd7_d5_d0;

    buildElevation(builder, {
        w: 37.676,
        z: 0.074,
        base: 0.073,
        h: high - 0.167,
        tile: wallFinish.tile,
        width: 0,
        color: wall,
    });

    box(matte, 0x92_7c_6a, 0, lo * 0.5 - 0.19, 0.112, 37.698, lo + 0.376, 0.108);

    for (const [x, w] of [
        [-5.111, 5.872],
        [1.221, 5.891],
        [7.664, 5.91],
        [13.908, 5.668],
    ]) {
        buildShopBay(builder, x, 0.158, w, 4.611, 3.291, {
            n: 5,
            id: bird ? 6 : 25,
            frame,
            sill: 0.179,
            transom: 2.362,
            depth: 3.283,
            tint: bird ? 0xa9_bb_c0 : 0xa0_ad_af,
        });

        if (bird) {
            birdGlass(builder, x, 0.163, w, lo, 3.057, {
                n: 5,
                door: x === 1.221 ? 2 : -1,
                frame,
                sill: 0.412,
                circles: x < 9,
            });
        } else {
            buildShopBay(builder, x, 0.16, w, lo, 2.911, {
                n: 5,
                id: 17,
                frame,
                door: x > 11 ? 3 : -1,
                sill: 0.293,
            });
        }
    }

    buildCladding(builder, -13.528, 0.125, 10.367, 0.21, 4.228, pearl, 1.046, 4.164, 0xc0_ad_9d);
    box(matte, wall, -13.496, 6.45, 0.152, 10.752, 4.342, 0.174);
    box(metal, white, 0, 8.05, 0.132, 37.812, 0.243, 0.361);
    box(metal, white, 4.276, 4.619, 0.143, 25.893, 0.24, 0.373);
    box(metal, border, 0, 4.232, 0.196, 37.842, 0.197, 0.54);

    if (bird) {
        buildShopBay(builder, -9.244, 0.191, 1.88, 0.27, 2.903, {
            door: 0,
            n: 2,
            leaves: 2,
            frame: 0xfc_c8_00,
            id: 17,
        });

        box(metal, gray, -13.436, 3.914, 1.102, 10.796, 0.143, 2.378, 0, 0.052);

        for (const x of [-18.328, -15.638, -12.93, -10.28, -8.156]) {
            box(metal, white, x, 1.879, 2.116, 0.114, 3.918, 0.122);
        }

        buildEntryLights(builder, -13.528, 3.758, 1.826, 7.236, 3);
        buildChizhikSign(builder, -4.132, 3.837, 0.277, 6.43, 0.782);
        buildChizhikSign(builder, 10.219, 3.851, 0.274, 4.572, 0.714, false);

        const plate = buildStoreStrips(builder, 'nesterenko15', [
            ['ПРОДУКТЫ', 'f0ede4', '296248', 'магазин у дома'],
            ['САУНА 24', '322824', 'edcc80'],
        ]);

        plate(0, -12.751, 5.557, 0.294, 3.352, 0.72);
        builder.pose(-18.873, 0, -1.576, half, () => plate(1, 0, 2.734, 0.118, 2.669, 0.543));
        addAddressPlate(builder, 'Нестеренко', '15', 17.347, 5.29, 0.387);
    } else {
        box(metal, border, 0, 3.932, 0.238, 37.736, 0.736, 0.359);
        box(metal, 0xf1_6d_1a, -0.74, 4.023, 0.417, 9.817, 0.934, 0.218);

        buildChannelLetters(
            builder,
            'ДИКСИ',
            0.047,
            4.036,
            0.55,
            4.744,
            0.674,
            0xff_ff_ff,
            0xce_53_12,
            0.119,
        );

        buildShopBay(builder, -9.59, 0.188, 2.544, 0.775, 2.739, {
            n: 2,
            door: 0,
            leaves: 2,
            id: 17,
            frame,
            transom: 2.176,
        });

        for (const x of [-9.651, 15.175]) {
            buildStoop(builder, x, 0.198, 3.933, 0.755, 4, 0.159, 1.071);
            buildEntryLights(builder, x, 3.552, 0.482, 2.89, 2);
        }

        addAddressPlate(builder, 'Нестеренко', '13', -15.939, 5.398, 0.283);
    }

    for (const x of [-18.688, 18.614]) {
        buildRainPipe(builder, x, high, 0.322, 0.24);
    }
};

const greens = builder => {
    const {box, metal} = builder;
    const roof = 0xc2_bd_b2;
    box(metal, lightSteel, 0, 1.366, 0, 4.713, 2.792, 2.307);
    box(metal, roof, 0, 2.777, 0.089, 4.918, 0.168, 2.711);
    box(metal, 0x33_65_4b, 0, 2.423, 1.175, 4.729, 0.426, 0.086);
    builder.panel(builder.letters('ФРУКТЫ  ОВОЩИ'), 0xff_ed_c4, 0, 2.445, 1.242, 3.935, 0.361);
    buildShopBay(builder, 0, 1.197, 4.326, 0.171, 1.943, {n: 5, frame: gray, id: 3, sill: 0.278});

    for (const u of [-1.631, 1.631]) {
        buildShowcase(builder, 13, u, 1.218, 1.283, 0.823, 1.089);
    }

    buildEntryLights(builder, 0, 2.618, 1.375, 4.29, 3);
    builder.level(164);

    for (let j = 0; j < 28; j++) {
        box(metal, 0x89_85_7c, (j - 13.5) * 0.167, 1.417, -1.167, 0.041, 2.672, 0.058);
    }

    builder.level();
};

export const buildNesterenkoStores = (builder, building) => {
    const bird = building.id === 8431;

    const loop = [
        [18.83, 7.21],
        [-18.79, 7.21],
        [-18.88, 2.44],
        [-15.35, 2.47],
        [-15.42, -7.15],
        [15.74, -7.21],
        [15.76, 3.41],
        [18.88, 3.48],
    ];

    buildArcadeShell(
        builder,
        loop,
        building.height,
        bird ? peach : pearl,
        (i, w, y) => {
            if (!i) {
                shopStreet(builder, building, bird);
                return;
            }

            const end = i === 1 || i === 7;
            const back = i === 4;

            let bayType;

            if (back) {
                bayType = 9;
            } else {
                bayType = w > 8 ? 3 : 1;
            }

            buildElevation(builder, {
                w,
                base: 0.176,
                z: 0.067,
                h: (building.height - 0.341) * 0.5,
                rows: 2,
                n: bayType,
                width: i % 2 || back ? 1.763 : 0,
                height: end ? 2.185 : 1.824,
                color: bird ? 0xe9_c9_ae : 0xe1_df_d3,
                tile: wallFinish.silicate,
                kind: end ? wallStyle.transom : wallStyle.flat,
                seed: 0.3 + i * 0.109,
            });

            builder.box(builder.metal, 0xd7_d0_bc, 0, 4.273, 0.113, w, 0.143, 0.311);

            if (i === 3 || i === 5) {
                buildShutter(builder, 1.669, 0.085, 1.301, y + 0.233, 2.471, brown);
                buildAirConditioner(builder, -2.131, 3.276, 0.116);
            }

            if (back) {
                for (const x of [-11.186, 2.988, 10.314]) {
                    buildAirConditioner(builder, x, 4.654, 0.137);
                }

                for (const x of [-5.324, 5.218]) {
                    buildShutter(builder, x, 0.188, 2.894, y + 0.154, 2.83, gray, true);
                }

                buildRainPipe(builder, -14.481, building.height, 0.196);
            }
        },
        bird ? gray : 0x27_54_74,
    );

    if (!bird) {
        builder.pose(-9.155, 0.167, 16.573, 0.018, () => greens(builder));
    }
};

const metalLanding = (builder, x, z, color, side) => {
    const {box, metal} = builder;
    const base = 1.148;
    box(metal, color, x, base - 0.112, z + 0.869, 2.603, 0.194, 1.511);

    for (const u of [-1.226, 1.226]) {
        for (const v of [0.246, 1.526]) {
            box(metal, color, x + u, base * 0.887, z + v, 0.082, base * 1.78, 0.084);
        }
    }

    for (let i = 0; i < 6; i++) {
        box(
            metal,
            color,
            x + side * (1.444 + i * 0.306),
            base - 0.191 - i * 0.144,
            z + 0.877,
            0.311,
            0.101,
            1.417,
        );
    }

    for (const v of [0.218, 1.557]) {
        builder.rod(
            metal,
            color,
            [x + side * 1.214, base - 0.099, z + v],
            [x + side * 3.076, 0.164, z + v],
            0.103,
            0.142,
        );

        builder.line(
            metal,
            color,
            [
                [x + side * 1.215, base + 0.871, z + v],
                [x + side * 3.004, 1.168, z + v],
                [x + side * 3.004, 0.279, z + v],
            ],
            0.087,
        );
    }

    for (let j = 0; j < 3; j++) {
        box(metal, color, x, base + 0.192 + j * 0.332, z + 1.568, 2.493, 0.062, 0.07);
    }

    for (let i = 0; i < 5; i++) {
        box(metal, color, x + (i - 2) * 0.393, base + 0.439, z + 1.561, 0.038, 0.862, 0.037);
    }
};

export const buildNesterenkoVeteransOffice = (builder, building) => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'veterans', [
        ['БОЕВОЕ БРАТСТВО', '235991', 'e5f4fe', 'КОРОЛЁВСКОЕ ОТДЕЛЕНИЕ'],
        ['ВЕТЕРИНАРНЫЙ УЧАСТОК', '2d7183', 'ffffff'],
        ['БЫТОВЫЕ УСЛУГИ', 'f3cf33', '193954'],
    ]);

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0xc7_bc_a9,
        (i, w) => {
            box(matte, 0x9c_51_45, 0, 0.312, 0.032, w, 1.443, 0.164);
            box(metal, brown, 0, building.height - 0.139, 0.111, w + 0.282, 0.409, 0.354);

            for (let j = 0; j < Math.ceil(w / 4.318); j++) {
                box(
                    matte,
                    black,
                    ((j + 0.5) / Math.ceil(w / 4.318) - 0.5) * w,
                    0.548,
                    0.123,
                    0.731,
                    0.491,
                    0.074,
                );
            }

            if (!i) {
                buildElevation(builder, {
                    w,
                    z: 0.102,
                    base: 1.028,
                    h: 3.334,
                    n: 8,
                    rows: 2,
                    width: 1.886,
                    height: 1.762,
                    kind: wallStyle.flat,
                    tile: wallFinish.whitewash,
                    color: 0xdf_dd_d6,
                    seed: 0.189,
                });

                box(matte, gray, 0, 4.052, 0.911, 24.352, 0.148, 1.821, 0, 0.047);
                box(matte, 0x89_88_83, 0.112, 3.944, 1.786, 24.279, 0.127, 0.106);

                for (const [x, color, door] of [
                    [-8.042, blue, 1],
                    [7.981, brown, -1],
                ]) {
                    metalLanding(builder, x, 0.062, color, door);

                    buildShopBay(builder, x, 0.154, 1.679, 1.127, 2.553, {
                        n: 2,
                        door: 0,
                        leaves: 2,
                        id: x < 0 ? 24 : 5,
                        frame: color,
                    });

                    buildEntryLights(builder, x, 3.823, 1.369, 2.624, 1);
                }

                box(metal, 0x29_3d_54, -9.362, 3.529, 0.219, 2.973, 0.097, 0.088);

                buildChannelLetters(
                    builder,
                    'OZON',
                    -9.362,
                    3.518,
                    0.291,
                    2.379,
                    0.397,
                    0xfe_fe_ff,
                    0x15_23_3e,
                    0.079,
                );

                for (const x of [-10.982, -7.113]) {
                    box(metal, 0x17_43_bc, x, 3.18, 0.232, 0.579, 0.591, 0.16);

                    builder.panel(
                        builder.letters('OZON'),
                        builder.light(0xff_ff_ff),
                        x,
                        3.212,
                        0.326,
                        0.537,
                        0.168,
                    );

                    box(metal, 0xe2_35_84, x, 3.012, 0.312, 0.391, 0.061, 0.084);
                }

                box(matte, white, 0.069, 1.844, 0.131, 3.626, 3.527, 0.171);

                for (const x of [-1.183, 1.292]) {
                    buildShopBay(builder, x, 0.263, 0.69, 0.938, 1.592, {
                        n: 1,
                        id: 5,
                        frame: white,
                        sill: 0.027,
                    });
                }

                buildStoop(builder, 0.026, 0.162, 1.441, 0.188, 1, 0.142, 0.466);
                box(metal, 0x37_57_95, -1.092, 2.528, 0.367, 0.536, 0.311, 0.071);

                builder.panel(
                    builder.letters('9 – 20'),
                    0xe7_ee_ff,
                    -1.093,
                    2.532,
                    0.415,
                    0.476,
                    0.164,
                );

                buildShutter(builder, 0.013, 0.224, 1.249, 0.188, 2.421, brown);

                buildChannelLetters(
                    builder,
                    'ПАРИКМАХЕРСКАЯ',
                    0,
                    3.052,
                    0.24,
                    4.631,
                    0.374,
                    0xff_60_3d,
                    brown,
                    0.112,
                );

                sign(0, 5.213, 7.366, 0.247, 8.981, 0.618);
                sign(2, -7.416, 5.426, 0.162, 2.251, 0.5);
                addAddressPlate(builder, 'Нестеренко', '17', -10.967, 4.547, 0.231);
            } else if (i === 3) {
                buildElevation(builder, {
                    w,
                    z: 0.073,
                    base: 1.017,
                    h: 3.321,
                    n: 4,
                    width: 0,
                    rows: 2,
                    tile: wallFinish.silicate,
                    color: 0xdf_ce_b3,
                });

                for (const x of [-4.797, -3.69, -2.516, 0.37, 4.131]) {
                    buildAirConditioner(builder, x, x < 0.1 ? 3.194 : 6.682, 0.112);
                }

                for (const x of [-0.69, 1.199]) {
                    box(matte, 0xdb_d6_c6, x, 2.66, 0.089, 1.587, 1.672, 0.089);
                }

                for (const x of [-2.129, -1.514]) {
                    box(metal, brown, x, 4.639, 0.406, 0.079, 6.898, 0.079);
                }

                builder.level(156);

                for (let j = 0; j < 21; j++) {
                    box(metal, brown, -1.82, 1.484 + j * 0.321, 0.403, 0.689, 0.048, 0.057);
                }

                builder.level();
            } else {
                buildElevation(builder, {
                    w,
                    z: 0.073,
                    base: 1.026,
                    h: 3.338,
                    n: i === 1 ? 4 : 8,
                    width: 1.687,
                    height: 1.619,
                    rows: 2,
                    tile: wallFinish.silicate,
                    color: i === 1 ? 0xe5_e2_d9 : 0xe2_ce_b6,
                    seed: 0.179 * i,
                });

                buildRainPipe(builder, w * 0.5 - 0.146, building.height, 0.212);

                if (i === 1) {
                    buildShopBay(builder, -0.426, 0.121, 1.718, 1.108, 2.393, {
                        n: 2,
                        door: 0,
                        frame: brown,
                        id: 25,
                    });

                    sign(1, -0.366, 3.912, 0.246, 3.497, 0.452);
                    buildStoop(builder, -0.417, 0.12, 2.047, 1.103, 6, 0.162, 0.972);
                }
            }
        },
        brown,
    );
};

const bands = (builder, w, h) => {
    buildCladding(builder, 0, 0.146, w, 0.021, h - 0.11, 0xd6_ce_bc, 0.918, 0.94, 0x92_87_7f);

    for (const y of [0.663, 3.153, 6.844]) {
        buildCladding(
            builder,
            0,
            0.179,
            w,
            y - 0.536,
            y + 0.539,
            0x94_89_7f,
            1.085,
            1.153,
            0x76_6e_64,
        );
    }

    for (let j = 0; j < Math.floor(w / 3.129); j++) {
        const u = w * ((j + 0.5) / Math.floor(w / 3.129) - 0.5);

        builder.rod(
            builder.metal,
            gray,
            [u, h - 0.027, 0.148],
            [u, h + 0.286, 0.977],
            0.042,
            0.059,
        );

        builder.box(builder.metal, black, u, h + 0.257, 0.962, 0.214, 0.091, 0.143, 0, 0.536);
    }
};

const redBand = (builder, x, z, w, side = false) => {
    const {box, metal} = builder;
    const color = side ? 0xcb_23_54 : red;
    box(metal, white, x, 3.749, z - 0.222, w, 0.204, 0.792);

    buildCladding(
        builder,
        x,
        z,
        w,
        3.832,
        5.011,
        color,
        1.341,
        1.28,
        side ? 0x97_12_33 : 0xa5_1d_24,
    );

    box(metal, white, x, 5.043, z - 0.09, w, 0.074, 0.245);
    const faces = side ? [0x9e_13_31, 0xef_a9_bf] : [0x8f_0d_1d, 0xda_39_41];

    for (const u of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const n = x + u * (w * 0.331 + (i - 1) * 0.719);

            box(
                metal,
                faces[i % 2],
                n,
                4.412,
                z + 0.036,
                0.497,
                1.088,
                0.041,
                0,
                0,
                (i % 2 ? 0.319 : -0.413) * u,
            );
        }
    }

    buildChainLetters(
        builder,
        side ? 'cosmetic' : 'magnit',
        x,
        4.457,
        z + 0.066,
        side ? 5.179 : 4.841,
        0.954,
    );
};

export const buildNesterenkoDrivingSchool = (builder, building) => {
    const {box, metal, matte} = builder;
    const w = building.l;
    const d = building.w;
    const ink = 0x35_2f_35;

    buildArcadeShell(builder, rectangle(w, d), building.height, 0x89_85_7f, (i, len, y) => {
        bands(builder, len, building.height);

        if (!i) {
            buildShopBay(builder, -5.985, 0.199, 4.152, 1.159, 1.211, {
                n: 4,
                frame: white,
                sill: 0.06,
                id: 2,
                transom: 0.645,
            });

            buildShopBay(builder, -5.987, 0.205, 4.616, 5.833, 1.558, {
                n: 5,
                frame: ink,
                id: 25,
                sill: 0.03,
                tint: 0x73_73_80,
            });

            buildCladding(
                builder,
                -6.199,
                0.263,
                7.288,
                3.861,
                4.943,
                red,
                1.089,
                1.22,
                0xa4_1f_25,
            );

            buildChannelLetters(
                builder,
                'АВТОШКОЛА',
                -6.273,
                4.423,
                0.275,
                4.726,
                0.451,
                0xff_f9_f1,
                0x84_1d_29,
                0.097,
            );

            box(matte, 0xdd_d4_c6, 3.486, 6.672, 0.381, 12.924, 4.479, 0.674);
            box(metal, 0xa7_9d_91, 3.489, 8.517, 0.658, 12.924, 0.711, 0.189);

            buildShopBay(builder, 3.519, 0.737, 12.832, 5.206, 2.552, {
                n: 10,
                id: 25,
                frame: ink,
                sill: 0.058,
                transom: 2.267,
                tint: 0x62_5e_70,
            });

            redBand(builder, 3.458, 0.788, 12.941);

            buildShopBay(builder, 5.1, 0.212, 3.946, 0.912, 2.643, {
                n: 3,
                id: 16,
                frame: white,
                sill: 0.119,
                transom: 1.831,
            });

            buildShopBay(builder, 0.941, 0.193, 2.373, 0.931, 2.473, {
                n: 2,
                id: 16,
                door: 0,
                leaves: 2,
                frame: white,
                sill: 0.028,
            });

            buildChannelLetters(
                builder,
                'АПТЕКА',
                0.971,
                3.536,
                0.281,
                2.014,
                0.269,
                0x27_a8_50,
                0x19_57_37,
                0.067,
            );

            addAddressPlate(builder, 'Нестеренко', '19', -8.329, 2.642, 0.261);
            buildStoop(builder, 0.943, 0.135, 3.741, 0.931, 5, 0.159, 0.966);
            buildEntryLights(builder, 1.034, 3.552, 0.718, 3.894, 3);
            builder.rod(metal, lightSteel, [2.948, 1.824, 0.993], [7.657, 1.181, 0.992], 0.071);
            box(matte, gray, 5.231, 0.491, 0.701, 5.264, 0.221, 1.212, 0, 0, -0.153);

            for (let j = 0; j < 5; j++) {
                box(
                    metal,
                    lightSteel,
                    2.956 + j * 1.171,
                    1.326 - j * 0.166,
                    0.99,
                    0.064,
                    0.967,
                    0.071,
                );
            }
        } else if (i === 3) {
            box(matte, 0xd5_cc_bc, 0, 6.521, 0.424, len + 0.731, 4.732, 0.577);
            box(metal, 0xa7_9d_91, 0, 8.516, 0.728, len + 0.769, 0.716, 0.138);

            buildShopBay(builder, -4.226, 0.774, 13.445, 5.211, 2.572, {
                n: 12,
                id: 6,
                frame: ink,
                sill: 0.069,
                tint: 0x5d_5c_74,
            });

            buildShopBay(builder, 6.367, 0.77, 4.504, 5.65, 1.557, {
                n: 5,
                id: 6,
                frame: ink,
                sill: 0.044,
                tint: 0x8a_77_90,
            });

            redBand(builder, 0, 0.799, len + 0.964, true);

            buildShopBay(builder, -7.754, 0.214, 3.664, 0.962, 2.579, {
                n: 4,
                id: 6,
                frame: white,
                transom: 1.831,
            });

            buildShopBay(builder, 0.885, 0.216, 3.391, 1.331, 1.287, {n: 3, id: 2, frame: ink});
        } else {
            for (const x of [-5.712, 1.373, 6.773]) {
                buildShopBay(builder, x, 0.209, 3.533, 5.612, 1.612, {n: 3, frame: ink, id: 6});
            }

            buildShutter(
                builder,
                i === 2 ? 2.918 : 4.94,
                0.192,
                i === 2 ? 2.983 : 1.193,
                y + 0.194,
                2.651,
                gray,
                i === 2,
            );

            if (i === 2) {
                for (const x of [-5.756, -4.552, -3.448, 7.824]) {
                    buildAirConditioner(builder, x, 4.159, 0.224);
                }
            }
        }
    });
};
