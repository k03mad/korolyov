import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {
    buildHandrail,
    buildClinicSteps,
    buildClinicRamp,
} from '../../buildings/facades/hospital.js';
import {buildDodoPizzaSign} from '../../parks/central/pizzeria.js';

const {PI} = Math;
const half = PI * 0.5;
const iron = 0x38_36_33;
const steel = 0xaa_a7_9e;
const brick = 0xb9_61_44;
const white = 0xed_e8_db;
const red = 0xc6_38_21;
const roof = 0x50_34_2e;
const brown = 0x6a_48_3d;
const orange = 0xee_62_0d;

export const buildPizzeriaRack = (builder, x, z, y, w = 4, a = 0) => {
    builder.pose(x, y, z, a, () => {
        builder.level(152);

        for (let i = 0; i < w; i++) {
            const u = (i - (w - 1) * 0.5) * 0.732;

            const points = Array.from({length: 13}, (_, j) => {
                const t = (j * PI) / 6;
                return [u + Math.sin(t) * 0.314, 0.337 + Math.cos(t) * 0.31, 0];
            });

            builder.line(builder.metal, orange, points, 0.043, 0.043, 6);
            builder.box(builder.metal, iron, u, 0.051, 0, 0.063, 0.071, 0.667);
        }

        builder.level();
    });
};

const roofTriangle = (builder, x, y, z, w, h, d) => {
    const {box, metal, matte} = builder,
        rise = Math.atan2(2 * h, w);

    for (const s of [-1, 1]) {
        box(
            metal,
            roof,
            x + s * w * 0.25,
            y + h * 0.5 + 0.062,
            z - d * 0.5,
            Math.hypot(w * 0.5, h) + 0.22,
            0.139,
            d + 0.248,
            0,
            0,
            -rise * s,
        );

        box(
            metal,
            brown,
            x + s * w * 0.25,
            y + h * 0.5 + 0.087,
            z + 0.169,
            Math.hypot(w * 0.5, h) + 0.197,
            0.157,
            0.147,
            0,
            0,
            -rise * s,
        );
    }

    builder.skin(matte, brick, [
        [
            [x - w * 0.5, y, z],
            [x + w * 0.5, y, z],
        ],
        [
            [x, y + h, z],
            [x, y + h, z],
        ],
    ]);
};

const loft = builder => {
    const {box, metal, matte, pose} = builder;
    const shade = 0x49_36_30;
    box(matte, brick, -3.711, 5.037, 0.018, 18.651, 2.184, 19.386);
    box(matte, roof, -3.711, 6.715, -0.118, 18.622, 1.314, 14.215);

    for (const s of [-1, 1]) {
        box(metal, shade, -3.723, 5.838, s * 8.637, 19.06, 0.22, 4.261, 0, s * 0.958);
        box(metal, shade, -3.723, 8.205, s * 3.721, 19.04, 0.216, 7.919, 0, s * 0.201);
        box(metal, roof, -3.729, 4.222, s * 9.942, 19.141, 0.267, 0.218);
        box(metal, 0x89_7d_72, -3.729, 8.981, 0.02, 19.09, 0.204, 0.188);
        builder.level(189);

        for (let i = 0; i < 33; i++) {
            box(
                metal,
                roof,
                -12.883 + i * 0.574,
                5.921,
                s * 8.741,
                0.025,
                0.048,
                4.198,
                0,
                s * 0.958,
            );
        }

        builder.level();

        pose(-3.711 + s * 9.358, 0, 0, -s * half, () => {
            buildElevation(builder, {
                w: 18.981,
                z: 0.026,
                base: 4.047,
                h: 3.328,
                n: 6,
                width: 1.382,
                height: 1.962,
                tile: wallFinish.silicate,
                color: brick,
            });

            roofTriangle(builder, 0, 7.328, 0.041, 14.895, 1.504, 0.233);

            for (const u of [-1.104, 1.104]) {
                buildShopBay(builder, u, 0.122, 1.443, 7.547, 0.752, {
                    sill: 0.025,
                    frame: brown,
                    n: 2,
                    id: 7,
                });
            }
        });
    }

    const dormer = (x, w, large = false) => {
        const y = large ? 7.234 : 6.136,
            z = 9.926;

        box(matte, brick, x, 0.5 * y + 2.151, z - 1.42, w, y - 4.298, 2.834);

        buildElevation(builder, {
            x,
            z,
            w,
            base: 4.369,
            h: y - 4.365,
            n: large ? 6 : 1,
            width: large ? 0.894 : 0.808,
            height: large ? 1.66 : 1.172,
            tile: wallFinish.silicate,
            color: brick,
            seed: x * 0.113,
        });

        roofTriangle(builder, x, y, z, w, large ? 1.413 : 0.914, large ? 3.828 : 2.598);

        if (large) {
            for (const u of [-0.582, 0.582]) {
                buildShopBay(builder, x + u, z + 0.034, 0.773, y + 0.103, 0.676, {
                    frame: brown,
                    sill: 0.023,
                    id: 6,
                    n: 1,
                });
            }
        }
    };

    dormer(-7.71, 7.11, true);

    for (const u of [-12.282, -2.323, 1.088, 3.713]) {
        dormer(u, 1.419);
    }

    for (const x of [-10.023, -0.98, 3.496]) {
        for (const s of [-1, 1]) {
            box(matte, brick, x, 8.397, s * 3.178, 0.709, 1.821, 0.978);
            box(metal, 0x77_75_74, x, 9.359, s * 3.178, 0.896, 0.136, 1.081);
        }
    }

    for (const x of [-12.759, 0.948]) {
        buildRainPipe(builder, x, 4.264, 10.041, 0.327);
    }
};

const pizzaDoors = (builder, tag) => {
    const {box, metal, matte} = builder;
    // separate accessible landing and two entrances under a shallow gable
    box(matte, 0x99_80_5e, -4.897, 1.671, 10.534, 6.848, 4.538, 1.636);
    box(matte, 0xf5_81_20, -3.297, 1.971, 11.353, 3.818, 3.41, 0.138);

    for (let i = 0; i < 14; i++) {
        box(metal, 0xb3_5e_1b, -5.092 + i * 0.276, 1.793, 11.441, 0.012, 3.361, 0.027);
    }

    buildShopBay(builder, -2.886, 11.481, 1.759, 0.477, 2.294, {
        frame: iron,
        n: 2,
        door: 0,
        leaves: 2,
        transom: 2.164,
        id: 4,
        sill: 0.021,
    });

    buildShopBay(builder, -6.717, 11.404, 1.877, 0.319, 2.346, {
        frame: white,
        n: 2,
        door: 1,
        sill: 0.017,
        id: 5,
    });

    tag(0, -6.778, 3.196, 11.604, 2.893, 0.449);
    tag(1, -3.327, 3.149, 11.627, 3.949, 0.621);
    buildShowcase(builder, 9, -4.556, 1.707, 11.477, 0.71, 1.083);
    box(builder.granite, steel, -4.846, 0.071, 11.937, 6.714, 0.526, 1.276);
    box(builder.granite, steel, -3.667, 0.236, 12.027, 4.102, 0.503, 1.227);
    buildClinicSteps(builder, -2.824, 12.621, 2.292, 0, 0.498, 3);
    buildClinicSteps(builder, -6.971, 12.482, 2.419, 0, 0.362, 2);
    buildClinicRamp(builder, -4.862, 12.617, 1.481, -0.011, 0.511, 4.735);

    for (const s of [-1, 1]) {
        buildHandrail(builder, [
            [-2.819 + s * 1.14, 0.488, 11.864],
            [-2.819 + s * 1.14, 0.488, 12.599],
            [-2.819 + s * 1.14, 0, 13.691],
        ]);
    }

    box(metal, roof, -4.887, 3.699, 10.84, 7.654, 0.366, 3.413);
    box(metal, brown, -4.887, 4.088, 12.434, 7.641, 0.763, 0.166);

    for (const s of [-1, 1]) {
        box(metal, roof, -4.883 + s * 4.639, 3.963, 10.856, 1.686, 0.221, 3.478, 0, 0, -s * 0.397);
        box(metal, brown, -4.883 + s * 4.639, 3.977, 12.436, 1.736, 0.288, 0.178, 0, 0, -s * 0.397);
    }

    builder.level(213);

    for (let i = 0; i < 52; i++) {
        box(metal, 0x84_63_55, -8.631 + i * 0.146, 4.094, 12.536, 0.019, 0.711, 0.059);
    }

    for (const x of [-7.861, -4.788, -1.908]) {
        box(builder.lamp, builder.light(0xff_e6_be), x, 3.497, 12.164, 0.484, 0.038, 0.103);
    }

    builder.level();
};

export const buildLesnaya20Pizzeria = builder => {
    const {box, metal, matte} = builder;

    const tag = buildStoreStrips(builder, 'lesnaya-pizza', [
        ['СТОМАТОЛОГ и Я', '106495', 'fffdec'],
        ['ДОДО ПИЦЦА', 'ae511b', 'fff2e4'],
        'berries',
        ['TOPSCHOOL', 'e5852f', 'fff7e2'],
    ]);

    buildArcadeShell(
        builder,
        [
            [-13, -9.736],
            [13, -9.736],
            [13, 9.741],
            [-13, 9.741],
        ],
        4.151,
        brick,
        (i, w) => {
            box(metal, roof, 0, 3.831, 0.169, w + 0.413, 0.726, 0.536);
            box(metal, steel, 0, 4.189, 0.192, w + 0.575, 0.109, 0.603);

            if (i === 2) {
                buildElevation(builder, {
                    w: 13.996,
                    x: 6.017,
                    z: 0.014,
                    base: 0.381,
                    h: 3.269,
                    width: 0,
                    tile: wallFinish.brick,
                    color: red,
                });

                buildShopBay(builder, -10.806, 0.041, 2.439, 0.861, 1.754, {
                    n: 2,
                    frame: white,
                    sill: 0.023,
                    id: 7,
                });

                for (const [x, j] of [
                    [1.672, 10],
                    [6.523, 11],
                    [11.184, 8],
                ]) {
                    buildShopBay(builder, x, 0.053, 2.17, 0.732, 2.474, {
                        n: 1,
                        id: 0,
                        frame: iron,
                        sill: 0.218,
                    });

                    buildShowcase(builder, j, x, 2.074, 0.146, 0.891, 1.123);
                }

                buildChannelLetters(
                    builder,
                    'ПИЦЦЕРИЯ',
                    2.122,
                    3.843,
                    0.457,
                    3.303,
                    0.373,
                    white,
                    iron,
                    0.108,
                );

                buildDodoPizzaSign(builder, 7.122, 3.841, 0.452, 5.718, 0.481);

                buildChannelLetters(
                    builder,
                    'ДОСТАВКА',
                    11.573,
                    3.841,
                    0.453,
                    2.337,
                    0.343,
                    white,
                    iron,
                    0.085,
                );

                addAddressPlate(builder, 'Лесная улица', '20', -11.153, 3.169, 0.065);
            } else {
                buildElevation(builder, {
                    z: 0.009,
                    w,
                    base: 0.357,
                    h: 3.149,
                    n: i === 0 ? 8 : 6,
                    width: 1.467,
                    height: 1.671,
                    tile: wallFinish.brick,
                    color: i === 1 ? red : brick,
                    seed: i * 0.42,
                });

                if (i === 3) {
                    tag(0, -3.633, 3.122, 0.18, 4.393, 0.646);
                    tag(2, 7.812, 3.016, 0.139, 3.719, 0.611);

                    buildShopBay(builder, 7.603, 0.087, 1.763, 0.118, 2.44, {
                        door: 1,
                        id: 7,
                        n: 2,
                        sill: 0.028,
                        frame: white,
                    });

                    for (const x of [-4.292, -2.797]) {
                        buildCondenser(builder, x, 2.477, 0.125);
                    }
                }

                if (i === 0) {
                    tag(3, 5.939, 3.757, 0.547, 4.394, 0.601);
                }

                box(matte, iron, -4.164, 1.199, 0.091, 1.524, 2.396, 0.152);
                box(metal, 0x72_59_4d, -4.163, 1.167, 0.174, 1.381, 2.329, 0.045);
                box(metal, roof, -4.136, 2.46, 0.616, 2.233, 0.131, 1.272, 0, 0.084);
            }
        },
    );

    loft(builder);
    pizzaDoors(builder, tag);
    buildPizzeriaRack(builder, 1.553, 10.742, 0.028);

    for (const x of [7.174, 10.581]) {
        box(metal, steel, x, 4.753, -0.421, 1.672, 1.298, 1.344);
        box(metal, iron, x, 5.439, -0.421, 1.913, 0.128, 1.598);
    }
};
