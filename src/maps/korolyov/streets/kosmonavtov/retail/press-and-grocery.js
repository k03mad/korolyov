import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildBarrelEntrance} from '../../../../../city/architecture/barrel-entrance.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {createLetterAtlas} from '../../../../../city/architecture/mall-parts.js';
import {getPavilionGlass} from '../../../../../city/architecture/pavilion-glass.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildCladding,
    buildAirConditioner,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildStreetPoles} from '../../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

import {buildFloristFrontage} from './prestige/shopping-centre.js';

const {PI} = Math;
const sand = 0xc4_a3_6a;
const bronze = 0x74_51_38;
const white = 0xf5_f2_e9;
const red = 0xc6_2d_28;
const blue = 0x23_4f_9e;
const inkBlue = 0x2a_31_79;
const ice = 0xdf_e2_e6;
const slate = 0x34_33_38;
const grey = 0x8c_8a_83;
const aluminium = 0xb3_b6_b5;

const ribbonShop = (builder, path, n, seed) => {
    buildGlassRibbon(builder, path, 4.177, 9.626, {n, rows: 4, amber: true, seed, split: false});

    for (const [x, z] of path) {
        builder.box(builder.metal, bronze, x, 6.91, z, 0.049, 5.49, 0.072);
    }
};

const cap = (u, v) => [u, 0.619 + Math.cos(v) * 1.518, 0.149 + Math.sin(v) * 1.481];

const news = (builder, show) => {
    builder.pose(0, 0, -9.097, PI, () => {
        buildCladding(builder, 0, 0.002, 45.702, -0.536, 9.762, sand, 1.255, 1.321);

        for (const x of [-18.518, -6.331, 3.718, 13.191, 18.817]) {
            buildShopBay(builder, x, 0.143, 3.617, 0.018, 3.491, {
                n: 3,
                id: 6,
                door: x === -18.518 ? 1 : 0,
                sill: 0.821,
                frame: bronze,
            });

            ribbonShop(
                builder,
                [
                    [x - 1.812, 0.112],
                    [x + 1.822, 0.112],
                ],
                3,
                0.411 + x * 0.161,
            );
        }

        const logo = createLetterAtlas(builder, 'studio-name', 'КОРОЛЁВ ТВ', '800 124px Arial');
        builder.panel(logo, 0x1e_25_20, -18.551, 3.832, 0.214, 4.278, 0.605);

        builder.orb(
            builder.lamp,
            builder.light(0x64_b4_31),
            -17.559,
            4.074,
            0.243,
            0.061,
            0.071,
            0.036,
            10,
        );

        show(2, -13.517, 3.305, 0.146, 4.276, 0.681);
        buildCargoDoor(builder, -1.099, 0.089, 2.994, 0.23, 3.2, 0xa4_84_63);

        for (const x of [-11.972, -7.645, 1.342, 5.381, 9.197, 16.523]) {
            buildAirConditioner(builder, x, 5.177, 0.053);
        }
    });

    builder.pose(22.82, 0, 0, -PI * 0.5, () => {
        buildCladding(builder, 0, -0.013, 18.317, -0.655, 9.655, sand, 1.132, 1.366);

        ribbonShop(
            builder,
            [
                [-9.192, 0.111],
                [0.137, 0.111],
            ],
            8,
            0.952,
        );

        ribbonShop(
            builder,
            [
                [4.712, 0.082],
                [5.779, 0.082],
            ],
            1,
            0.263,
        );

        builder.box(builder.concrete, white, 3.551, 0.145, 0.715, 10.288, 0.612, 1.581);

        builder.skin(
            builder.metal,
            0x76_51_3d,
            [-1.416, 8.576].map(x => Array.from({length: 13}, (_, i) => cap(x, i * 0.13))),
        );

        builder.box(builder.metal, sand, -1.94, 1.268, 0.521, 1.557, 2.739, 1.124);

        for (let i = 0; i < 8; i++) {
            builder.box(
                builder.metal,
                bronze,
                -1.956,
                1.687 + i * 0.088,
                1.111,
                1.116,
                0.065,
                0.044,
            );
        }
    });

    builder.pose(-22.819, 0, 0, PI * 0.5, () => {
        buildCladding(builder, 0, -0.003, 18.223, -0.574, 9.765, sand, 1.389, 1.333);

        ribbonShop(
            builder,
            [
                [-2.513, 0.087],
                [8.982, 0.087],
            ],
            8,
            0.928,
        );

        buildShopBay(builder, -0.081, 0.183, 2.944, 0.237, 3.302, {
            n: 3,
            door: 1,
            frame: bronze,
            id: 6,
        });

        addAddressPlate(builder, 'проспект Космонавтов', '4Г', 3.261, 2.795, 0.145);
        buildEntryLights(builder, -0.05, 3.53, 0.237, 2.844, 2);
    });
};

export const buildKosmonavtovPressHouse = builder => {
    const show = buildStoreStrips(builder, 'four-g', [
        ['Coral travel', '312f2d', 'efedef', 'ТУРАГЕНТСТВО'],
        ['АПТЕКА    ДИАЛОГ', '739e35', 'f9f8ed'],
        ['Калининградская правда', '344177', 'f2ede1', 'ГОРОДСКАЯ ГАЗЕТА', 'bold 86px Georgia'],
    ]);

    builder.box(builder.metal, grey, 0, 9.791, 0, 45.842, 0.217, 18.418);
    builder.box(builder.concrete, sand, 0, 1.812, 8.712, 45.677, 4.851, 0.763);
    buildCladding(builder, 0, 9.118, 45.734, -0.539, 4.189, sand, 1.131, 1.131);
    news(builder, show);

    ribbonShop(
        builder,
        Array.from({length: 32}, (_, i) => [-22.917 + (i * 45.876) / 31, 9.184]),
        31,
        0.775,
    );

    builder.box(builder.matte, bronze, 0, 9.676, 9.18, 45.893, 0.147, 0.122);
    builder.box(builder.metal, bronze, 0, 4.082, 9.218, 45.881, 0.151, 0.239);

    for (const x of [-16.167, -2.262, 8.828, 17.711]) {
        builder.box(builder.metal, aluminium, x, 10.301, -1.214, 2.543, 1.038, 1.741);
        builder.drum(builder.metal, grey, x, 10.957, -1.137, 0.643, 0.236);
    }

    buildFloristFrontage(builder, -18.314, 0.043, 9.236, 8.783, 3.891, true);
    builder.box(builder.metal, sand, -11.734, 1.869, 9.752, 5.469, 4.212, 1.493);

    buildShopBay(builder, -11.733, 10.558, 4.788, 0.061, 2.98, {
        n: 4,
        door: 0,
        frame: bronze,
        id: 7,
        sill: 0.673,
    });

    show(0, -11.794, 3.427, 10.71, 5.29, 0.969);
    builder.box(builder.metal, 0xe3_72_36, -11.698, 2.983, 10.748, 5.453, 0.133, 0.178);

    buildShopBay(builder, 0.208, 9.312, 10.848, 0.169, 2.916, {
        n: 11,
        id: 3,
        frame: bronze,
        door: 4,
        leaves: 2,
        sill: 0.048,
    });

    for (const x of [-6.727, 7.53, 9.122, 12.347]) {
        buildShopBay(builder, x, 9.212, 1.328, 0.087, 3.03, {
            n: 2,
            id: 2,
            sill: 0.753,
            frame: bronze,
        });
    }

    builder.box(builder.metal, slate, -1.526, 3.548, 9.481, 14.861, 0.796, 0.462);

    for (let i = 0; i < 3; i++) {
        builder.box(
            builder.metal,
            0x7b_b3_34,
            -7.353,
            3.343 + i * 0.197,
            9.727,
            2.952,
            0.064,
            0.053,
        );
    }

    builder.panel(
        createLetterAtlas(builder, 'yarche-four-g', 'Ярче!', 'italic 900 142px Georgia'),
        0xa0_e0_3d,
        -4.112,
        3.623,
        9.823,
        3.519,
        1.061,
    );

    buildChannelLetters(
        builder,
        'СУПЕРМАРКЕТ',
        -0.413,
        3.591,
        9.75,
        3.314,
        0.242,
        white,
        slate,
        0.094,
    );

    for (const y of [3.342, 3.827]) {
        builder.box(builder.metal, 0x90_ba_5c, -0.447, y, 9.727, 3.573, 0.054, 0.049);
    }

    buildChannelLetters(
        builder,
        'ВКУСВИЛЛ',
        3.753,
        3.557,
        9.754,
        3.944,
        0.426,
        0x25_a6_74,
        slate,
        0.103,
    );

    show(1, 9.033, 3.561, 9.815, 6.215, 0.903);
    builder.orb(builder.lamp, builder.light(white), 9.33, 3.574, 9.867, 0.407, 0.407, 0.074, 13);
    builder.orb(builder.metal, 0xba_30_29, 9.33, 3.558, 9.903, 0.321, 0.328, 0.069, 14);

    for (let i = 0; i < 2; i++) {
        builder.box(
            builder.lamp,
            builder.light(0x37_b0_57),
            5.973,
            3.602,
            9.87,
            i ? 0.312 : 1.027,
            i ? 1.071 : 0.311,
            0.166,
        );
    }

    buildEntryLights(builder, -1.227, 3.011, 9.532, 8.44, 7);
    builder.box(builder.metal, sand, 17.718, 1.854, 10.318, 10.22, 4.027, 2.992);

    for (const [s, x] of [
        [-1, 15.224],
        [1, 20.296],
    ]) {
        buildShopBay(builder, x, 11.878, 4.726, 0.152, 2.939, {
            n: 4,
            id: s > 0 ? 13 : 6,
            sill: 0.922,
            door: s > 0 ? 0 : 3,
            frame: bronze,
        });
    }

    buildChannelLetters(
        builder,
        'ОПТИМИСТ',
        18.664,
        3.515,
        11.873,
        3.53,
        0.417,
        0x26_83_ce,
        slate,
        0.116,
    );

    buildChannelLetters(builder, 'ОПТИКА', 21.645, 3.515, 11.882, 2.121, 0.422, red, slate, 0.121);
    builder.orb(builder.metal, red, 20.496, 3.467, 11.957, 0.239, 0.23, 0.112, 11);
    builder.orb(builder.metal, blue, 20.496, 3.467, 12.039, 0.111, 0.114, 0.092, 11);
};

const canopy = (builder, x, z, w, d, y, h) => {
    builder.pose(x, y, z, 0, () => {
        const post = (u, v) => {
            for (const s of [-1, 1]) {
                builder.box(
                    builder.metal,
                    blue,
                    u + s * 0.251,
                    -y * 0.5 - 0.043,
                    v,
                    0.078,
                    y + 0.179,
                    0.108,
                );
            }

            for (let j = 0; j < 6; j++) {
                const a = (j * y) / 6 - y,
                    l = u + (j % 2 ? -0.234 : 0.234);

                builder.rod(
                    builder.metal,
                    blue,
                    [l, a, v],
                    [2 * u - l, a + y / 6, v],
                    0.056,
                    0.059,
                );
            }
        };

        for (const innerX of [-w * 0.322, w * 0.322]) {
            post(innerX, d * 0.833);
            builder.box(builder.metal, inkBlue, innerX, -0.016, d * 0.451, 0.104, 0.082, d);
        }

        const shape = (u, t) => [w * (u - 0.5), h * 4 * u * (1 - u), t];
        const path = t => Array.from({length: 17}, (_, j) => shape(j / 16, t));
        builder.skin(getPavilionGlass(builder.w), 0x09_58_bc, [path(d), path(0)]);

        for (const v of [0, d * 0.517, d]) {
            builder.line(builder.metal, blue, path(v), 0.063, 0.059);
            builder.box(builder.metal, blue, 0, -0.044, v, w, 0.069, 0.077);

            for (let j = 0; j < 16; j++) {
                builder.rod(
                    builder.metal,
                    blue,
                    shape(j / 16, v),
                    [w * ((j + 1) / 16 - 0.5), -0.04, v],
                    0.037,
                    0.041,
                );
            }
        }

        for (let j = 0; j <= 8; j++) {
            builder.rod(builder.metal, blue, shape(j / 8, 0), shape(j / 8, d), 0.061, 0.059);
        }

        buildEntryLights(builder, 0, -0.148, d * 0.392, w * 0.678, Math.round(w * 0.388));
    });
};

const side = (builder, w, back) => {
    buildCladding(builder, 0, -0.013, w, -0.567, 9.413, ice, 1.311, 1.034);
    const n = back ? 2 : 3;

    for (let i = 0; i < n; i++) {
        const x = -w * 0.5 + (w / n) * (i + 0.5);

        buildGlassRibbon(
            builder,
            [
                [x - 3.475, 0.093],
                [x + 3.475, 0.093],
            ],
            4.044,
            8.819,
            {n: 5, rows: 3, blue: true, seed: x * 0.976},
        );

        if (i === 1) {
            buildAirConditioner(builder, x + 0.852, 3.478, 0.028);
        }

        if (i === n - 1) {
            buildCargoDoor(builder, x, 0.081, 2.978, 0.237, 3.011, inkBlue);
        } else {
            buildShopBay(builder, x, 0.043, 5.917, 0.289, 3.098, {
                n: 5,
                id: 17,
                sill: 0.632,
                frame: blue,
            });
        }
    }
};

export const buildKosmonavtovVerny = builder => {
    const show = buildStoreStrips(builder, 'seventh', [
        ['WILDBERRIES', 'c9cdd5', '882e63'],
        ['ЖИВАЯ  ВОДА', 'e2eff8', '214182'],
        ['славица', '276aba', 'fff5f1', 'МОРОЖЕНОЕ', 'italic bold 102px Georgia'],
    ]);

    const d = 16.547;
    builder.box(builder.concrete, grey, 0, 0.043, 0, 24.711, 0.871, 33.08);
    builder.box(builder.metal, aluminium, 0, 9.388, 0, 24.947, 0.235, 33.267);
    builder.pose(0, 0, -16.519, PI, () => side(builder, 24.767, true));
    builder.pose(-12.361, 0, 0, PI * 0.5, () => side(builder, 33.144, false));
    buildBarrelEntrance(builder);

    for (const [a, b, y, lo] of [
        [-12.359, -7.622, 9.208, 0.361],
        [-4.921, -2.962, 6.835, 0.279],
        [-2.919, 1.839, 8.943, 3.102],
        [1.893, 4.266, 6.378, 0.162],
        [7.995, 12.443, 9.382, 4.083],
    ]) {
        const paths = [
            [a, d + 0.09],
            [b, d + 0.09],
        ];

        const n = Math.max(2, Math.round((b - a) / 1.425));
        const rows = Math.max(2, Math.round((y - lo) / 1.463));
        buildGlassRibbon(builder, paths, lo, y, {n, rows, blue: true, seed: 0.321 + a * 0.184});

        for (let i = 0; i <= n; i++) {
            builder.box(
                builder.metal,
                inkBlue,
                a + (i * (b - a)) / n,
                (lo + y) * 0.5,
                d + 0.131,
                0.081,
                y - lo + 0.027,
                0.079,
            );
        }

        for (let i = 0; i <= rows; i++) {
            builder.box(
                builder.metal,
                blue,
                (a + b) * 0.5,
                lo + (i * (y - lo)) / rows,
                d + 0.141,
                b - a,
                0.065,
                0.09,
            );
        }
    }

    buildCladding(builder, 0, d - 0.031, 24.739, 0.331, 9.354, 0xd8_da_e0, 1.187, 1.074);
    builder.box(builder.metal, blue, 10.219, 2.159, 16.528, 4.412, 3.928, 0.179);

    buildShopBay(builder, -0.556, d + 0.212, 3.582, 0.199, 2.991, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 17,
        sill: 0.088,
        frame: blue,
    });

    buildShopBay(builder, -7.562, d + 0.184, 1.694, 0.22, 2.658, {
        n: 2,
        door: 0,
        id: 17,
        sill: 0.116,
        frame: blue,
    });

    buildShopBay(builder, 9.414, d + 0.228, 3.651, 0.208, 2.731, {
        n: 3,
        door: 1,
        id: 7,
        sill: 0.293,
        frame: blue,
    });

    builder.box(builder.concrete, grey, -2.315, 0.026, 18.103, 7.213, 0.338, 3.129);

    for (const [x, w, depth, y, h] of [
        [-2.315, 9.432, 4.764, 3.979, 0.972],
        [-8.941, 3.912, 2.29, 3.041, 0.344],
        [9.678, 3.752, 2.216, 3.217, 0.416],
    ]) {
        canopy(builder, x, 16.579, w, depth, y, h);
    }

    builder.panel(
        createLetterAtlas(builder, 'seventh-verny', 'верный', 'italic 900 133px Arial'),
        red,
        -5.217,
        8.277,
        16.761,
        4.611,
        1.131,
    );

    builder.panel(
        createLetterAtlas(builder, 'seventh-shop', 'универсам', 'italic bold 113px Arial'),
        red,
        -5.256,
        7.389,
        16.766,
        4.477,
        0.858,
    );

    show(0, 5.231, 7.34, 16.909, 4.452, 0.689);
    addAddressPlate(builder, 'проспект Космонавтов', '7Г', 6.304, 5.057, 16.743);
    show(1, -4.051, 2.225, 16.956, 1.933, 0.589);
    builder.box(builder.metal, white, 3.37, 1.327, 17.716, 2.138, 2.643, 1.993);
    show(2, 3.382, 2.337, 18.811, 2.237, 0.691);
    buildShowcase(builder, 14, 3.346, 1.196, 18.747, 2.003, 1.451);
    builder.box(builder.metal, slate, 3.82, 1.347, 18.815, 0.374, 0.647, 0.103);
    builder.box(builder.lamp, builder.light(0x89_e2_ec), 3.833, 1.439, 18.871, 0.243, 0.197, 0.036);

    for (let i = 0; i < 5; i++) {
        const x = -9.654 + i * 4.574;
        builder.box(builder.metal, aluminium, x, 9.958, -8.747, 3.269, 1.176, 2.638);
        builder.drum(builder.metal, grey, x, 10.564, -8.479, 0.755, 0.119);
    }

    buildStreetPoles(
        builder,
        Array.from({length: 7}, (_, i) => [-13.663 + i * 1.173, 20.671]),
        0.597,
    );
};
