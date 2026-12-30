import {
    buildPlinth,
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const bronze = 0x8e_57_32;
const clay = 0xc5_8b_54;
const ochre = 0xe6_b9_75;
const iron = 0x4c_49_46;
const pale = 0xe6_d6_c3;
const stone = 0xa0_8c_75;
const rock = 0xa9_8a_66;
const brick = 0xd4_b6_8f;
const copper = 0x78_4c_31;
const brown = 0x6a_36_2d;
const base = 4.464;
const step = 3.216;
const roof = 18.097;

const rustication = (builder, w, n, salt, tone, weathered) => {
    const {box, metal} = builder;
    buildPlinth(builder, w, 0.076, 0.674, -0.967, weathered ? 0x92_37_28 : 0x9d_47_3a);

    buildElevation(builder, {
        w,
        n,
        base: 0.669,
        z: 0.084,
        h: 3.781,
        width: 1.482,
        height: 1.98,
        kind: wallStyle.classical,
        tile: weathered ? wallFinish.weathered : wallFinish.render,
        seed: salt,
        color: tone,
    });

    box(metal, 0x76_2f_25, 0, 0.68, 0.193, w + 0.047, 0.106, 0.157);
    box(builder.plaster, rock, 0, 4.301, 0.161, w + 0.081, 0.32, 0.227);
    box(builder.plaster, tone, 0, 4.407, 0.194, w + 0.264, 0.231, 0.24);
    box(metal, iron, 0, 4.544, 0.249, w + 0.378, 0.063, 0.331);
    builder.level(208);

    for (let i = 0; i < 8; i++) {
        const y = 0.876 + i * 0.475;

        if (i === 2 || i === 6) {
            for (let j = 1; j < n; j++) {
                const w2 = w / n;
                box(builder.matte, rock, w2 * (j - n * 0.5), y, 0.101, w2 - 1.727, 0.019, 0.027);
            }
        } else if (i > 1 && i < 6) {
            continue;
        } else {
            box(builder.matte, rock, 0, y, 0.102, w, 0.024, 0.038);
        }
    }

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);
        box(builder.plaster, pale, x, 3.456, 0.143, 1.803, 0.198, 0.193);
        box(metal, 0x85_68_54, x, 1.31, 0.153, 1.763, 0.118, 0.217);

        for (const s of sides) {
            box(builder.plaster, 0xc0_ad_98, x + s * 0.796, 2.4, 0.13, 0.067, 2.014, 0.117);
        }
    }

    builder.level();
};

const brickwork = (builder, w, n, salt, bays, back = false) => {
    const {box, metal} = builder;

    const dx = w / n,
        x = i => dx * (i + 0.5) - w * 0.5;

    rustication(builder, w, n, salt, back ? 0xdd_bf_93 : ochre, back);
    const tint = back ? 0xdf_ba_97 : brick;

    buildElevation(builder, {
        w,
        n,
        base,
        z: 0.047,
        h: step,
        width: 1.556,
        height: 1.874,
        rows: 4,
        kind: wallStyle.flat,
        tile: wallFinish.whiteBrick,
        seed: salt,
        color: tint,
    });

    box(builder.plaster, brick, 0, 14.064, 0.067, w + 0.131, 0.146, 0.138);
    box(builder.plaster, brick, 0, 17.549, 0.031, w + 0.113, 0.687, 0.274);
    box(builder.concrete, rock, 0, 17.726, 0.147, w + 0.282, 0.131, 0.307);
    box(builder.concrete, pale, 0, 17.877, 0.224, w + 0.471, 0.212, 0.412);
    box(metal, iron, 0, 18.028, 0.393, w + 0.713, 0.113, 0.691);

    for (const [k, i] of bays.entries()) {
        for (let j = 1; j < 4; j++) {
            const pat = (j * 0.693 + k * 0.374 + salt) % 1;
            let enclosed;

            if (pat > 0.877) {
                enclosed = 1;
            } else {
                enclosed = pat < 0.146 ? 2 : 0;
            }

            buildClassicBay(builder, x(i), base + j * step, step, 2.377, enclosed, pat, clay, true);
        }
    }

    for (let i = 0; i < n; i++) {
        if (i % 6 === 1) {
            buildRainPipe(builder, x(i) + dx * 0.49, roof, 0.319);
        }

        if (i % 6 === 3) {
            const u = x(i) + dx * 0.5;
            box(builder.plaster, brick, u, 10.762, 0.158, 0.314, 12.853, 0.31);
            box(builder.plaster, rock, u, 16.932, 0.221, 0.436, 0.63, 0.338);

            for (let j = 0; j < 3; j++) {
                box(metal, iron, u, 8.107 + 2.519 * j, 0.19, 0.477, 0.057, 0.231);
                box(metal, brick, u, 8.14 + 2.519 * j, 0.19, 0.548, 0.094, 0.283);
            }
        }

        if (i % 4 === 0) {
            buildCondenser(builder, x(i) + 1.143, 4.036, 0.131, 1, 0.811);
        }
    }

    builder.level(192);

    for (let i = 0; i < n; i++) {
        for (let f = 0; f < 4; f++) {
            const y = base + step * f;
            box(metal, bronze, x(i), y + 2.708, 0.119, 1.694, 0.149, 0.158);
            box(metal, copper, x(i), y + 0.731, 0.141, 1.76, 0.062, 0.197);

            for (const s of sides) {
                box(
                    builder.plaster,
                    brick,
                    x(i) + s * 0.818,
                    y + 1.681,
                    0.091,
                    0.132,
                    1.919,
                    0.092,
                );
            }
        }
    }

    const teeth = Math.round(w / 0.357);

    for (let i = 0; i < teeth; i++) {
        box(
            builder.plaster,
            brick,
            w * ((i + 0.5) / teeth - 0.5),
            17.459,
            0.254,
            0.157,
            0.277,
            0.243,
        );
    }

    builder.level();
};

const entry = (builder, x, lab = false) => {
    const {box, metal} = builder;
    const k = lab ? 0x50_36_35 : 0x95_39_29;

    builder.pose(x, builder.ground(-x, -6.857), 0.109, 0, () => {
        box(builder.plaster, lab ? 0xe5_cf_b2 : 0xc0_a3_7c, 0, 1.779, 0.049, 2.473, 4.466, 0.25);
        box(metal, pale, 0, 2.141, 0.186, 1.612, 2.747, 0.177);
        box(metal, k, 0, 2.013, 0.299, 1.376, 2.536, 0.142);

        if (lab) {
            box(builder.glass, 0x30_41_4d, 0, 2.429, 0.378, 1.216, 1.597, 0.075);
            box(metal, k, 0, 2.363, 0.433, 1.316, 0.064, 0.11);

            for (const s of sides) {
                box(metal, pale, s * 0.381, 2.655, 0.417, 0.218, 0.314, 0.043);
                box(metal, k, s * 0.381, 2.688, 0.446, 0.173, 0.044, 0.023);
            }

            buildCondenser(builder, 1.194, 3.496, 0.329);
        } else {
            box(metal, 0xea_d8_b8, 0, 2.844, 0.388, 0.297, 0.243, 0.027);
        }

        box(metal, 0xb7_af_97, 0.416, 1.96, 0.417, 0.086, 0.291, 0.122);
        box(metal, 0x64_49_39, 0.744, 1.977, 0.361, 0.132, 0.332, 0.078);

        if (lab) {
            const rib = i => [
                1.344 * Math.cos((i * PI) / 10),
                3.493 + Math.sin((i * PI) / 10) * 0.535,
            ];

            for (let i = 1; i <= 10; i++) {
                const [u, v] = rib(i - 1),
                    [a, b] = rib(i);

                builder.skin(builder.metal, 0x55_59_5a, [
                    [
                        [u, v, 0.157],
                        [a, b, 0.157],
                    ],
                    [
                        [u, v, 1.776],
                        [a, b, 1.776],
                    ],
                ]);

                for (const z of [0.618, 1.788]) {
                    builder.rod(metal, 0x30_2a_29, [u, v, z], [a, b, z], 0.057);
                }
            }

            for (const s of sides) {
                const innerX = s * 1.231;

                builder.line(
                    metal,
                    iron,
                    [
                        [innerX, 2.91, 0.158],
                        [innerX, 3.631, 1.517],
                        [innerX, 3.659, 0.124],
                    ],
                    0.047,
                );
            }
        } else {
            box(builder.concrete, 0xa6_9b_8c, 0, 3.694, 0.686, 2.479, 0.169, 1.833, 0, 0.057);
            box(metal, brown, 0, 3.789, 0.69, 2.598, 0.096, 1.881, 0, 0.057);
        }

        box(builder.lamp, builder.light(0xff_e6_c6, 0.82), 0, 3.396, 0.674, 0.412, 0.097, 0.112);
        box(builder.concrete, 0x91_74_63, 0, 0.459, 0.637, 1.774, 0.684, 1.296);

        for (let i = 0; i < 4; i++) {
            const innerX = 0.947 + i * 0.296;

            box(
                metal,
                lab ? 0x7d_68_59 : 0x87_81_7c,
                innerX,
                0.663 - i * 0.129,
                0.689,
                0.357,
                0.14,
                1.281,
            );

            box(metal, 0xb2_a5_8d, innerX + 0.13, 0.723 - i * 0.129, 0.681, 0.052, 0.041, 1.271);
        }

        builder.line(
            metal,
            brown,
            [
                [2.014, 0.393, 1.296],
                [2.014, 1.182, 1.296],
                [0.899, 1.671, 1.296],
                [-0.826, 1.672, 1.296],
                [-0.826, 0.697, 1.296],
            ],
            0.046,
            0.048,
            7,
        );

        for (const innerX of [-0.315, 0.138, 0.792]) {
            box(metal, brown, innerX, 1.211, 1.299, 0.03, 0.919, 0.03);
        }
    });
};

const pharmacy = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'медицина на Циолковского', [
        ['ДНКОМ', 'faf5ec', 'cd2537', 'ЛАБОРАТОРИЯ'],
    ]);

    sign(0, -29.876, 3.983, 0.34, 4.639, 0.763, 0.065);

    buildChannelLetters(
        builder,
        'АПТЕКА',
        34.564,
        3.825,
        0.241,
        5.193,
        0.523,
        0x34_91_58,
        0x2d_55_35,
        0.078,
    );

    for (const x of [-30.528, -11.283, 12.174, 32.469]) {
        const y = builder.ground(x, 6.525);

        builder.pose(x, y, 0.147, 0, () => {
            box(builder.plaster, ochre, 0, 1.791, 0.051, 2.316, 3.483, 0.264);

            buildShopBay(builder, 0, 0.212, 1.684, 0.271, 2.917, {
                id: x < 0 ? 6 : 2,
                n: 2,
                door: 0,
                sill: 0.062,
                frame: x > 31 ? 0x22_65_45 : iron,
            });

            box(metal, x > 31 ? 0x36_77_58 : iron, 0, 3.177, 0.738, 2.443, 0.138, 1.417, 0, 0.106);
            box(builder.concrete, stone, 0, 0.138, 0.549, 2.113, 0.34, 1.139);
            box(builder.lamp, builder.light(0xff_e6_cf), 0, 3.061, 0.818, 0.937, 0.091, 0.116);
        });
    }

    box(metal, 0x4f_56_55, 39.438, 4.578, 0.613, 0.107, 0.166, 1.567);

    for (const [w, h, d] of [
        [0.143, 0.587, 1.286],
        [0.153, 1.256, 0.586],
    ]) {
        box(metal, 0x24_5d_3c, 39.435, 4.567, 1.003, w, h, d);

        for (const s of sides) {
            box(
                builder.lamp,
                builder.light(0x20_ac_55),
                39.435 + s * 0.095,
                4.567,
                1.003,
                0.061,
                h - 0.121,
                d - 0.121,
            );
        }
    }
};

const pickup = builder => {
    const {box, metal} = builder;
    const sign = buildStoreStrips(builder, 'выдача Циолковского 25', ['ozon']);
    const red = 0x7e_1d_36;
    const pickupOchre = 0xdd_cf_9c;

    builder.pose(42.374, -0.14, -1.682, 0, () => {
        box(builder.plaster, pickupOchre, 0, 1.143, 0, 4.382, 2.687, 7.573);
        box(metal, red, 0, 0.284, 0, 4.423, 0.749, 7.616);
        box(metal, pickupOchre, 0, 2.798, 0.046, 2.652, 0.84, 7.633);
        const cap = 0x54_3a_3c;
        box(metal, cap, 0, 3.291, 0, 2.834, 0.153, 7.813);

        for (const s of sides) {
            box(metal, cap, 1.874 * s, 2.846, 0, 1.447, 0.127, 7.826, 0, 0, -s * 0.747);
        }

        for (const s of sides) {
            builder.pose(s * 2.186, 0, 0, -s * PI * 0.5, () => {
                buildCladdingSheets(
                    builder,
                    pickupOchre,
                    0,
                    0.078,
                    7.623,
                    0.56,
                    1.906,
                    1.149,
                    0.979,
                    0x61_4d_44,
                );
            });

            builder.pose(0, 0, s * 3.794, s < 0 ? PI : 0, () => {
                buildCladdingSheets(
                    builder,
                    pickupOchre,
                    0,
                    0.079,
                    4.403,
                    0.488,
                    1.953,
                    1.103,
                    0.941,
                    0x62_4f_44,
                );

                box(metal, red, 0, 2.865, 0.011, 2.794, 1.173, 0.267);

                for (const d of sides) {
                    box(metal, red, d * 1.738, 2.379, 0.131, 1.47, 1.048, 0.258, 0, 0, -d * 0.744);
                }
            });
        }

        buildShopBay(builder, 0, 3.949, 1.496, 0.186, 2.13, {
            n: 2,
            id: 24,
            frame: 0xe4_e4_de,
            door: 0,
            transom: 0,
            sill: 0.058,
        });

        sign(0, -0.013, 2.872, 4.143, 2.88, 0.907, 0.137);
        box(builder.concrete, 0x9f_90_7c, 0, 0.067, 4.064, 1.711, 0.205, 0.682);
        box(metal, red, -1.317, 1.792, 3.913, 0.492, 0.539, 0.106);
        builder.panel(builder.letters('ОЗОН'), 0xff_ff_ff, -1.317, 1.823, 3.987, 0.424, 0.208);
    });
};

export const buildTsiolkovskogo25 = builder => {
    builder.box(builder.concrete, rock, 0.134, 8.247, -0.22, 79.597, 19.226, 10.571);

    for (const [x, z] of [
        [40.192, 5.545],
        [-39.86, 5.182],
        [-40.199, -5.546],
        [40.017, -5.535],
    ]) {
        builder.box(builder.plaster, brick, x, 10.844, z, 0.144, 12.747, 0.192);
    }

    const face = (x, z, a, w, n, salt, bays, rear) =>
        builder.pose(x, 0, z, a, () => brickwork(builder, w, n, salt, bays, rear));

    face(0.182, 5.377, 0.0054, 80.168, 24, 0.373, [1, 5, 7, 10, 13, 16, 19, 22]);
    face(0, -5.58, PI, 80.477, 24, 0.711, [1, 5, 8, 11, 15, 20, 22], true);
    face(-40.039, -0.227, PI * 0.5 - 0.034, 10.754, 3, 0.224, [0, 2]);
    face(40.138, -0.004, -PI * 0.5 - 0.018, 11.179, 3, 0.743, [0, 2]);
    builder.pose(0.179, 0, 5.379, 0.0054, () => pharmacy(builder));

    builder.pose(0, 0, -5.587, PI, () => {
        for (const x of [32.188, 11.241, -10.384, -31.307]) {
            entry(builder, x);
        }

        entry(builder, 34.938, true);
    });

    buildHippedRoof(builder, 80.514, 11.396, 18.111, {
        hip: 3.864,
        lift: 0.937,
        tint: 0x69_69_64,
        flues: 8,
    });

    addAddressPlate(builder, 'Циолковского', '25', 38.274, 2.739, 5.926);
    pickup(builder);
};
