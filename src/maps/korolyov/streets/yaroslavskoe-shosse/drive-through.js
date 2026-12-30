import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {pointSign, pointLogo, buildMenuStand, PINE} from '../../../../city/shops/fast-food.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math;
const iron = 0x34_37_37;
const steel = 0x98_9d_9a;
const white = 0xf2_ee_e3;
const timber = 0x98_5e_3a;

const awning = (builder, w, bright) => {
    const {box, metal, lamp, light} = builder;
    box(metal, 0x35_3c_3e, 0, 4.117, 0.258, w + 0.668, 1.956, 0.582, 0, -0.183);
    box(metal, 0x61_69_69, 0, 3.012, 0.564, w + 1.068, 0.149, 1.049, 0, 0.39);
    box(metal, 0x7d_80_7d, 0, 5.034, 0.475, w + 0.773, 0.153, 0.741);

    for (const s of [-1, 1]) {
        box(metal, iron, (w * 0.5 - 0.243) * s, 4.043, 0.276, 0.566, 1.921, 1.437);
    }

    if (bright) {
        box(metal, 0x67_3a_2b, 0, 4.117, 0.639, w - 0.841, 1.944, 0.463, 0, -0.172);
        box(metal, 0x64_39_25, 0, 3.016, 0.711, w - 0.752, 0.158, 1.003, 0, 0.373);
        box(metal, white, -9.443, 4.117, 0.868, 2.77, 1.952, 0.35);
        box(metal, PINE, -9.443, 4.119, 1.077, 1.971, 1.664, 0.134);
        pointLogo(builder, -9.44, 4.124, 1.242, 1.445);
        pointSign(builder, -0.066, 4.084, 1.194, 13.653, false);
    }

    builder.level(368);

    if (bright) {
        for (let i = 0; i < 14; i++) {
            const d = (i - 6.5) * 0.136;

            box(
                metal,
                i % 4 ? 0xaa_79_55 : 0xb9_84_63,
                3.097,
                4.119 + d,
                0.934 + 0.171 * d,
                w - 7.38,
                0.096,
                0.117,
            );
        }

        for (let i = 0; i < 14; i++) {
            box(
                metal,
                i % 4 ? 0xaa_79_55 : 0xb9_84_63,
                -12.289,
                3.239 + i * 0.136,
                0.788 + i * 0.023,
                3.043,
                0.096,
                0.117,
            );
        }
    }

    const n = Math.round(w / 3.673);

    for (let i = 0; i < n; i++) {
        box(
            lamp,
            light(0xff_dd_a9),
            ((i + 0.5 - n * 0.5) * w) / n,
            2.771,
            0.849,
            0.796,
            0.063,
            0.149,
        );
    }

    builder.level();
};

const windows = builder => {
    const {box, metal, light} = builder;

    for (let i = 0; i < 2; i++) {
        const x = -5.372 + i * 13.141;
        const width = i ? 3.483 : 2.883;
        box(metal, PINE, x, 1.404, 0.354, width + 0.574, 2.891, 0.576);

        buildShopBay(builder, x, 0.659, width, 0.977, 1.517, {
            n: 3,
            id: 11,
            sill: 0.023,
            frame: iron,
        });

        box(metal, steel, x, 0.969, 0.772, width + 0.083, 0.093, 0.494);
        box(metal, iron, x, 2.926, 1.121, width + 0.626, 0.119, 1.312);
        box(builder.lamp, light(0xff_ee_af), x, 2.852, 1.451, width - 0.141, 0.047, 0.061);

        builder.panel(
            builder.letters(i ? 'ВЫДАЧА' : 'ОПЛАТА'),
            light(white),
            x,
            2.699,
            0.651,
            1.691,
            0.293,
        );
    }

    pointSign(builder, 0, 3.937, 0.912, 7.764);
};

const apronLights = builder => {
    const {box, metal, light, ground} = builder;

    for (const [x, z] of [
        [-20.842, 33.94],
        [26.582, 36.739],
        [27.743, 6.576],
        [-36.412, 9.17],
    ]) {
        const y = ground(x, z);
        builder.drum(metal, steel, x, y + 3.173, z, 0.129, 6.394, 0.087, 8);
        builder.drum(builder.concrete, steel, x, y + 0.283, z, 0.331, 0.781, 0.319, 8);

        for (const s of [-1, 1]) {
            builder.line(
                metal,
                steel,
                [
                    [x, y + 6.276, z],
                    [x + 0.316 * s, y + 6.514, z],
                    [x + 1.371 * s, y + 6.514, z],
                ],
                0.086,
                0.092,
            );

            box(metal, iron, x + s * 1.438, y + 6.504, z, 0.764, 0.101, 0.335);
            box(builder.lamp, light(0xff_e6_c6), x + s * 1.438, y + 6.444, z, 0.743, 0.042, 0.293);
        }
    }

    builder.pose(-34.073, ground(-34.073, -1.748), -1.748, 1.223, () => {
        builder.drum(metal, iron, 0, 3.01, 0, 0.244, 6.263, 0.188, 10);
        box(metal, PINE, 0, 6.196, 0, 3.391, 3.453, 0.531);

        for (const a of [0, PI]) {
            builder.pose(0, 0, 0, a, () => {
                pointLogo(builder, 0, 6.393, 0.416, 1.92);

                builder.panel(
                    builder.letters('АВТО    24'),
                    light(white),
                    0,
                    4.982,
                    0.282,
                    2.279,
                    0.471,
                );
            });
        }
    });
};

export const buildYaroslavskoe101DriveThrough = builder => {
    const {box, metal, matte, light, ground} = builder;

    buildArcadeShell(
        builder,
        [
            [-14.56, -8.882],
            [14.56, -8.882],
            [14.56, 8.882],
            [-14.56, 8.882],
        ],
        4.863,
        timber,
        (i, w) => {
            box(matte, timber, 0, 1.419, 0.048, w + 0.021, 3.229, 0.106);
            box(builder.granite, 0xbf_b8_ab, 0, 0.192, 0.086, w + 0.145, 0.624, 0.244);
            builder.level(247);

            for (let j = 0; j < 12; j++) {
                box(metal, 0x57_36_27, 0, 0.546 + j * 0.211, 0.129, w, 0.015, 0.037);
            }

            builder.level();
            awning(builder, w, i === 2);

            if (i === 2) {
                buildShopBay(builder, -6.074, 0.167, 11.954, 0.011, 2.876, {
                    id: 0,
                    n: 10,
                    door: 2,
                    leaves: 2,
                    frame: iron,
                    sill: 0.028,
                });

                buildShopBay(builder, 4.147, 0.161, 6.231, 0.326, 2.559, {
                    id: 0,
                    n: 5,
                    frame: iron,
                    sill: 0.151,
                });

                for (const [x, k] of [
                    [-4.063, 8],
                    [-1.533, 10],
                    [3.177, 11],
                ]) {
                    buildShowcase(builder, k, x, 1.618, 0.247, 0.993, 1.264);
                }

                for (const x of [-12.193, 0.414, 13.114]) {
                    box(metal, iron, x, 1.433, 0.886, 0.191, 3.223, 0.203);
                }

                box(metal, iron, 10.837, 1.109, 0.162, 1.138, 2.346, 0.103);
                box(metal, 0x55_53_51, 10.834, 1.066, 0.239, 1.071, 2.251, 0.048);
            } else if (!i) {
                windows(builder);
            } else if (i === 1) {
                for (const x of [-1.141, 4.036]) {
                    box(metal, 0x59_57_57, x, 1.133, 0.193, 1.796, 2.412, 0.228);
                }

                box(metal, steel, 2.611, 2.093, 0.204, 0.924, 0.941, 0.262);
            } else {
                buildShopBay(builder, -3.381, 0.172, 9.417, 0.287, 2.601, {
                    n: 8,
                    id: 0,
                    frame: iron,
                    sill: 0.154,
                });

                pointLogo(builder, 0, 3.953, 0.931, 1.349);

                buildShopBay(builder, 5.491, 0.167, 3.391, 0.332, 2.472, {
                    n: 3,
                    id: 11,
                    sill: 0.156,
                    frame: iron,
                });
            }
        },
    );

    for (const [x, z] of [
        [-5.217, -2.841],
        [5.177, -3.182],
        [-1.446, 1.017],
    ]) {
        box(metal, steel, x, 5.263, z, 3.453, 0.846, 1.488);

        for (const s of [-1, 1]) {
            builder.drum(metal, iron, x + s * 0.788, 5.743, z, 0.594, 0.137, 0.613, 10);
        }
    }

    buildMenuStand(builder, -10.652, 0.086, -11.735, PI);

    for (const [x, z, a] of [
        [-14.892, -11.649, PI],
        [-29.264, 12.273, -1.588],
    ]) {
        builder.pose(x, ground(x, z), z, a, () => {
            box(metal, PINE, 0, 1.132, 0, 1.193, 2.266, 0.189);
            buildShowcase(builder, 8, 0, 1.464, 0.109, 1.077, 1.184);
            pointLogo(builder, -0.172, 0.463, 0.175, 0.397);
            builder.panel(builder.letters('24'), light(white), 0.289, 0.433, 0.114, 0.34, 0.405);
        });
    }

    builder.pose(6.167, 0, 9.75, 0.011, () => {
        builder.line(
            metal,
            steel,
            [
                [-1.204, 0.014, 0],
                [-1.204, 0.831, 0],
                [1.197, 0.831, 0],
                [1.197, 0.014, 0],
            ],
            0.057,
            0.057,
            8,
        );

        for (let i = 0; i < 7; i++) {
            builder.rod(
                metal,
                steel,
                [-0.918 + i * 0.306, 0.132, 0],
                [-0.918 + i * 0.306, 0.796, 0],
                0.029,
                0.026,
                6,
            );
        }
    });

    buildStreetPoles(
        builder,
        [
            [-15.882, 7.36],
            [-15.882, 4.226],
            [-15.881, 1.044],
            [-15.882, -2.171],
            [-15.881, -5.398],
        ],
        0.777,
        true,
    );

    apronLights(builder);
};
