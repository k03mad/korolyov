import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5b_39_31;
const bark = 0x40_2c_27;
const lead = 0x38_3c_3e;
const tin = 0xaa_af_b1;
const white = 0xf5_f2_eb;
const orange = 0xcd_5d_27;
const clay = 0xac_52_35;
const brick = 0xd9_84_46;
const cream = 0xe7_d5_a5;
const leaf = 0x28_82_3a;
const grass = 0x97_be_2a;
const red = 0xae_23_1a;

const details = (builder, x, y, z) => {
    const {box, metal} = builder;
    box(builder.matte, 0xdd_dd_da, x, y, z + 0.275, 0.829, 0.671, 0.383);

    builder.pose(
        x - 0.123,
        y,
        z + 0.469,
        0,
        () => builder.drum(metal, 0x68_68_65, 0, 0, 0, 0.24, 0.064, 0.242, 12),
        1,
        half,
    );

    box(metal, lead, x, y - 0.399, z + 0.23, 0.973, 0.057, 0.539);
};

const panels = (builder, x, z, w, lo, hi, n, m, tint) => {
    const step = w / n;
    const rise = (hi - lo) / m;
    builder.box(builder.matte, 0x55_54_59, x, (lo + hi) * 0.5, z - 0.065, w, hi - lo, 0.102);

    for (let i = 0; i < n; i++) {
        const u = x - w * 0.5 + step * (i + 0.5);

        for (let j = 0; j < m; j++) {
            builder.box(
                builder.metal,
                tint,
                u,
                lo + (j + 0.5) * rise,
                z + 0.016,
                step - 0.021,
                rise - 0.023,
                0.067,
            );
        }
    }
};

const script = builder => {
    const sign = builder.graphic(
        'vesna-script',
        768,
        256,
        ctx => {
            ctx.font = '900 italic 232px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#491f19';
            ctx.lineWidth = 14;
            ctx.strokeText('Весна', 381, 211, 730);
            ctx.fillStyle = '#b9162b';
            ctx.fillText('Весна', 381, 211, 730);
            ctx.fillStyle = '#ed2628';
            ctx.fillText('Весна', 381, 205, 730);
            ctx.beginPath();
            ctx.moveTo(10, 246);
            ctx.quadraticCurveTo(322, 195, 730, 235);
            ctx.quadraticCurveTo(376, 224, 10, 246);
            ctx.fill();
        },
        true,
    );

    builder.panel(sign, builder.light(0xff_ff_ff), 0, 13.418, 0.062, 9.033, 2.994);
    builder.panel(sign, 0xbd_63_40, 0, 13.39, -0.097, 9.023, 2.986, PI);

    for (let i = 0; i < 5; i++) {
        const x = -3.969 + 1.983 * i;
        builder.box(builder.metal, brown, x, 12.437, -0.044, 0.068, 2.559, 0.081);
        builder.rod(builder.metal, lead, [x, 13.224, -0.084], [x, 11.099, -2.066], 0.061, 0.059);
    }

    for (const y of [12.487, 13.149]) {
        builder.box(builder.metal, brown, 0, y, -0.041, 8.558, 0.054, 0.072);
    }
};

const glassTower = builder => {
    const {box, metal, matte} = builder;

    builder.pose(-8.388, 0, 6.544, 0, () => {
        box(matte, clay, 0, 6.419, -0.93, 8.312, 10.971, 2.162);

        for (const s of [-1, 1]) {
            panels(builder, s * 3.872, 0.152, 0.644, 0.078, 11.974, 1, 7, clay);
        }

        buildGlassRibbon(
            builder,
            [
                [-3.568, 0.163],
                [3.568, 0.163],
            ],
            3.056,
            11.082,
            {rows: 4, n: 5, unit: 3, recess: 0.098, tint: brown, split: false, seed: 0.442},
        );

        buildShopBay(builder, 0, 0.162, 7.127, 0.211, 2.845, {
            door: 2,
            n: 6,
            leaves: 2,
            id: 3,
            frame: tin,
        });

        for (const y of [3.567, 7.052, 10.872]) {
            box(metal, 0xa8_4b_29, 0, y, 0.291, 7.8, 0.241, 0.201);
        }

        box(metal, brown, 0, 11.44, 0.221, 8.022, 1.119, 0.32);

        buildChannelLetters(
            builder,
            'МЕБЕЛЬНЫЙ САЛОН',
            0,
            11.482,
            0.418,
            7.408,
            0.507,
            white,
            bark,
            0.074,
            1.067,
        );

        box(metal, orange, 0, 11.988, -0.905, 8.603, 0.147, 2.997);
        builder.pose(0, 0, 0.286, 0, () => script(builder));
        box(metal, 0x79_37_25, 0, 3.257, 0.862, 8.014, 0.476, 1.369);

        for (const x of [-2.471, -0.592, 0.592, 2.471]) {
            box(builder.lamp, builder.light(0xff_e6_aa), x, 3.018, 0.812, 1.021, 0.045, 0.147);
        }

        box(builder.granite, 0xb6_ac_a2, 0, -0.071, 0.87, 7.757, 0.533, 1.667);
    });
};

const silverWall = (builder, w, door) => {
    const {box, metal} = builder;
    const side = Math.round(w / 2.362);
    const n = side * 2;
    panels(builder, 0, 0.011, w, 4.099, 7.045, side, 2, 0xbe_c4_c7);
    panels(builder, 0, 0.018, w, 8.072, 10.47, side, 2, 0xb7_bd_c1);

    buildShopBay(builder, 0, 0.035, w - 0.26, 7.007, 1.128, {
        n,
        id: 3,
        frame: 0xe5_e7_e4,
        sill: 0.047,
        transom: 0,
    });

    box(metal, tin, 0, 7.037, 0.123, w, 0.117, 0.303);
    box(metal, 0x78_7e_81, 0, 10.557, 0.067, w, 0.162, 0.241);

    if (!door) {
        panels(builder, 0, 0.043, w, 0.011, 4.018, side, 3, 0xca_c9_c1);
        box(metal, lead, 1.213, 1.222, 0.135, 2.103, 2.569, 0.197);
        return;
    }

    const i = 9;
    panels(builder, 15.832, 0.036, 17.017, -0.481, 4.079, 8, 3, 0xd3_cf_c5);

    buildShopBay(builder, -7.763, 0.017, 29.921, 0.334, 3.663, {
        door: i,
        n: 23,
        leaves: 2,
        id: 17,
        frame: 0xa7_a8_a3,
        sill: 0.282,
        tint: 0x9c_a9_90,
    });

    for (const [x, y, r] of [
        [-18.639, 1.281, 0.284],
        [-15.825, 2.309, 1.02],
        [-13.484, 1.048, 0.548],
        [-12.331, 2.946, 0.43],
        [-7, 1.643, 0.331],
        [-6.121, 2.597, 0.404],
        [-3.916, 1.353, 1.184],
        [-1.217, 3.129, 0.609],
        [0.647, 1.983, 0.362],
        [4.735, 2.346, 0.738],
    ]) {
        builder.pose(
            x,
            y,
            0.084,
            0,
            () => builder.drum(builder.matte, 0xe6_bf_19, 0, 0, 0, r, 0.029, r, 20),
            1,
            half,
        );
    }

    box(metal, 0xf4_de_7a, -9.658, 3.317, 0.225, 4.835, 0.667, 0.107);
    buildChizhikSign(builder, -9.687, 3.323, 0.304, 3.297, 0.539, false);
    box(metal, 0x77_77_76, -9.652, 4.106, 0.515, 8.23, 0.107, 1.309);
    box(builder.granite, 0xa8_a4_97, -9.715, 0.004, 0.798, 5.096, 0.654, 1.656);

    for (let j = 0; j < 2; j++) {
        box(
            builder.granite,
            0x77_79_75,
            -9.699,
            0.095 - j * 0.123,
            1.787 + 0.304 * j,
            5.081,
            0.162,
            0.343,
        );
    }

    box(metal, 0x8c_93_93, 17.881, 1.794, 0.108, 3.635, 3.719, 0.17);
    builder.level(208);

    for (let j = 0; j < 17; j++) {
        box(metal, tin, 17.881, 0.122 + 0.204 * j, 0.198, 3.472, 0.023, 0.047);
    }

    for (const x of [-20.25, -13.462, -1.167, 13.063]) {
        box(metal, lead, x, 10.783, -0.115, 0.402, 0.277, 0.306, 0, 0.373);
    }

    builder.level();
};

export const buildVesnaCentre = builder => {
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'vesna', [
        ['X • FIT', '383736', 'b1dc35', 'ФИТНЕС-КЛУБ'],
        ['МЕБЕЛЬ', 'a9351a', 'ffffff'],
        ['ТОРГОВЫЙ ЦЕНТР', 'bc4823', 'ffffff'],
    ]);

    buildArcadeShell(
        builder,
        [
            [24.291, 6.539],
            [-24.309, 6.539],
            [-24.309, -6.539],
            [24.291, -6.539],
        ],
        10.658,
        0x97_8d_7b,
        (i, w) => {
            if (i === 2) {
                silverWall(builder, w, true);
                return;
            }

            if (i === 1 || i === 3) {
                silverWall(builder, w, false);
                return;
            }

            box(matte, clay, 0, 4.185, 0.013, w, 1.416, 0.241);
            panels(builder, 0, 0.067, w, 8.452, 10.543, 25, 2, orange);

            buildShopBay(builder, 0, 0.021, w - 0.245, 0.152, 3.662, {
                n: 40,
                id: 6,
                frame: 0xc9_c5_bd,
                transom: 2.536,
            });

            buildShopBay(builder, 0, 0.018, w - 0.183, 4.897, 3.597, {
                n: 40,
                id: 1,
                frame: tin,
                transom: 2.352,
                sill: 0.021,
            });

            for (let j = 0; j <= 8; j++) {
                const x = -24.017 + 6.001 * j;
                box(metal, clay, x, 2.384, 0.203, 0.43, 4.942, 0.302);
                box(metal, brown, x, 6.627, 0.109, 0.339, 3.828, 0.181);
            }

            signs(0, -18.54, 8.559, 0.187, 6.715, 1.377);
            signs(1, 11.682, 4.192, 0.21, 7.972, 0.863);
            signs(2, 7.671, 8.876, 0.243, 16.533, 0.997);
            buildChizhikSign(builder, 3.111, 4.161, 0.214, 5.659, 0.774);
            box(metal, orange, 0, 10.553, 0.075, w, 0.15, 0.227);
        },
    );

    glassTower(builder);

    for (const x of [-15.137, 6.317, 19.356]) {
        box(metal, 0x70_75_78, x, 10.866, 0, 1.981, 0.626, 1.491);
        box(metal, 0x9a_9d_9a, x, 11.282, 0, 2.047, 0.212, 1.638);
    }
};

// the low shops form a second street below the entrance to Vesna
const eaves = (builder, w, h = 4.66) => {
    const {box, metal, matte, level} = builder;
    box(matte, brown, 0, h - 0.576, 0.131, w + 0.033, 1.239, 0.351);
    box(metal, 0x70_53_49, 0, h + 0.062, 0.191, w + 0.093, 0.114, 0.463);
    box(metal, bark, 0, h - 1.159, 0.347, w + 0.101, 0.161, 0.512);
    box(metal, 0x9f_84_60, 0, h - 1.282, 0.305, w + 0.074, 0.076, 0.466);
    level(200);
    const n = Math.ceil(w / 0.259);

    for (let i = 0; i < n; i++) {
        box(metal, 0x48_32_2b, ((i + 0.5) / n - 0.5) * w, h - 0.57, 0.316, 0.044, 1.112, 0.045);
    }

    level();
};

const shop = (builder, u, w, y, door, id = 4, n = 0) => {
    buildShopBay(builder, u, 0.048, w, y, 3.262 - y, {
        door,
        n: n || Math.max(3, Math.round(w / 1.211)),
        id,
        frame: bark,
        doorFrame: brown,
        sill: 0.219,
        transom: 2.186,
    });

    builder.box(builder.granite, 0x83_77_72, u, y - 0.241, 0.241, w + 0.191, 0.469, 0.537);
};

const endMarket = (builder, i, width) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'end-gorkogo', [
        ['ДЕСЕРТЫ', '4d322d', 'f4e9dc', 'PP DESSERT'],
        ['ПИВО', '533632', 'e7a41d'],
        ['СУШИ ♥ LOVE', '4e3029', '86ce24'],
        ['ЦВЕТЫ • 24', '293c2e', 'fff2e4'],
        ['ПАРИКМАХЕРСКАЯ', '61403a', 'f1e7d8'],
        ['СЛАСТЁНА', 'a6404f', 'feece0'],
        ['АТЕЛЬЕ', 'bba187', '302121'],
        ['ОВОЩИ И ФРУКТЫ', '437231', 'faf6ac'],
        ['ТАБАК', '40312f', 'f7e9c2'],
    ]);

    if (i === 0) {
        return;
    }

    eaves(builder, width, 4.477);

    if (i === 2) {
        for (const [x, k] of [
            [-11.786, 3],
            [-5.335, 4],
            [0.245, 6],
            [5.74, 5],
            [11.27, 7],
        ]) {
            shop(builder, x, 5.115, 0.114, 1, 3);
            sign(k, x, 3.731, 0.414, 5.194, 0.712, 0.08);
        }

        buildShowcase(builder, 15, -13.454, 1.593, 0.239, 1.103, 1.374);
        buildShowcase(builder, 13, 12.173, 1.567, 0.234, 0.934, 1.381);

        for (const x of [-9.14, 3.274]) {
            details(builder, x, 2.811, 0.028);
        }
    }

    if (i === 1) {
        shop(builder, -2.068, 3.957, 0.082, 1, 4);
        shop(builder, 2.076, 3.939, 0.091, 1, 3);
        sign(7, -2.113, 3.801, 0.463, 3.994, 0.599);
        sign(0, 2.087, 3.803, 0.468, 3.972, 0.606);
        buildShowcase(builder, 12, 3.332, 1.424, 0.226, 0.938, 1.485);
    }

    if (i === 3) {
        shop(builder, 0, 7.913, 0.157, 2, 12);
        sign(3, 0.069, 3.841, 0.451, 6.519, 0.629);
        buildShowcase(builder, 15, 2.696, 1.473, 0.245, 2.118, 1.446);
        box(metal, 0x5f_5e_54, 3.771, 1.574, 0.094, 0.341, 3.156, 0.22);
    }
};

export const buildGorkogo6GStalls = builder => {
    buildArcadeShell(
        builder,
        [
            [15.031, 4.206],
            [-15.031, 4.206],
            [-15.031, -4.206],
            [15.031, -4.206],
        ],
        4.619,
        cream,
        (i, w) => endMarket(builder, i, w),
    );
};

export const buildGorkogo6EHealthShops = builder => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'north-gorkogo', [
        'planetHealth',
        ['ДЕСЕРТЫ', '573832', 'f4e9dc', 'PP DESSERT'],
        ['ПИВО', '54372f', 'ffad22'],
        ['СУШИ ♥ LOVE', '4d332c', '7ec737'],
        ['ТАБАК', '423129', 'f1dcbe'],
        ['СВЕЖИЕ ПРОДУКТЫ', '2e7c48', 'eaf3fb'],
    ]);

    buildArcadeShell(
        builder,
        [
            [15.031, 4.598],
            [-15.031, 4.598],
            [-15.031, -4.598],
            [15.031, -4.598],
        ],
        4.935,
        cream,
        (i, w) => {
            if (i === 2) {
                return;
            }

            eaves(builder, w, 4.827);

            if (i === 0) {
                const bays = [
                    [-13.112, 3.598, 1, 4],
                    [-9.171, 3.818, 2, 3],
                    [-4.856, 4.232, 1, 3],
                    [0.41, 6.101, 1, 2],
                    [9.029, 11.783, 5, 16],
                ];

                for (const [x, width, door, id] of bays) {
                    shop(builder, x, width, 0.149, door, id);
                }

                for (const [k, x, size] of [
                    [1, -13.131, 3.47],
                    [2, -9.131, 3.613],
                    [3, -4.848, 4.37],
                ]) {
                    sign(k, x, 4.139, 0.471, size, 0.652);
                }

                for (const x of [-13.938, -2.732]) {
                    buildShowcase(builder, x < -4 ? 12 : 11, x, 1.4, 0.225, 0.899, 1.377);
                }

                buildChannelLetters(
                    builder,
                    'АПТЕКА',
                    -0.547,
                    4.187,
                    0.375,
                    3.99,
                    0.524,
                    grass,
                    lead,
                    0.121,
                );

                sign(0, 3.311, 4.19, 0.425, 3.982, 0.87, 0.084);

                buildChannelLetters(
                    builder,
                    'ВкусВилл',
                    10.485,
                    4.186,
                    0.369,
                    6.502,
                    0.492,
                    leaf,
                    0xe8_ed_da,
                    0.115,
                    1.126,
                );

                box(metal, leaf, 8.931, 3.218, 0.218, 11.746, 0.164, 0.381);

                for (let j = 0; j < 4; j++) {
                    const x = 3.817 + j * 1.173;
                    box(matte, 0x52_83_40, x, 1.479, 0.208, 1.103, 2.057, 0.029);

                    if (j === 0 || j === 3) {
                        buildShowcase(builder, 13, x, 1.354, 0.228, 1.049, 1.472);
                    }
                }
            } else if (i === 1) {
                shop(builder, 0, 8.626, 0.091, 2, 4);
                sign(1, -2.527, 4.056, 0.462, 3.631, 0.689);
                sign(2, 1.814, 4.053, 0.462, 3.661, 0.69);
            } else {
                shop(builder, 0, 8.937, 0.173, 2, 3);
                sign(4, 2.997, 4.161, 0.461, 2.961, 0.626);
                sign(5, -1.384, 4.191, 0.452, 4.766, 0.677);
                box(metal, leaf, -1.681, 3.212, 0.188, 5.576, 0.129, 0.309);
                box(metal, brown, 3.225, 1.712, 0.179, 2.473, 3.417, 0.156);
                box(metal, lead, 3.172, 1.683, 0.315, 1.382, 0.913, 0.207);
            }
        },
    );
};

// from the diagonal corner towards the crossing, a lower addition sits between two glazed pavilions
const eco = builder => {
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'gorkogo-eco', [
        ['СВЕЖОВЪ', '372928', 'f7e4c1'],
        ['МЯСНОЙ ДОМ', '4c2b21', 'faefd5'],
        ['МЯСНОЙ ГУРМАН', '53342b', 'ffffff'],
        ['ИКОРНЫЙ', '5a3b2c', 'ffffff'],
        ['ТОРТЫ  ●  ТОРТЫ', '452d22', 'fff8eb'],
        ['ПИВНАЯ МАСТЕРСКАЯ', '52372a', 'ffaf39'],
        ['ЦВЕТЫ', 'd22675', 'fff1ea'],
        ['ЕРМОЛИНО', 'b02327', 'fff2e1'],
        ['ТАБАК', '3b2f27', 'e5c25f'],
        ['МИР СУХОФРУКТОВ', '7a3a22', 'fcdd8c'],
        ['ОВОЩИ И ФРУКТЫ', '32874b', 'f2eb99'],
        ['КАФЕ ДОЛИНА ПЕКАРНЯ', '282625', 'fff7e2'],
        ['КОФЕ С СОБОЙ', '22302b', 'f5dec0'],
    ]);

    const centres = [
        [-29.505, 3.988, 0],
        [-24.737, 4.729, 5],
        [-19.759, 5.095, 1],
        [-13.371, 7.387, 2],
        [-7.151, 4.771, 3],
        [-1.448, 6.169, 4],
        [4.613, 5.468, 6],
        [9.717, 4.553, 7],
        [13.486, 2.528, 8],
        [16.678, 3.627, 9],
        [20.957, 4.693, 10],
        [27.524, 7.769, 11],
    ];

    builder.pose(-14.869, 0, 0, 0, () => eaves(builder, 34.69, 4.672));
    builder.pose(27.683, 0, 0, 0, () => eaves(builder, 8.981, 4.664));
    box(matte, brick, 12.803, 1.976, 0.023, 20.991, 4.084, 0.271);
    box(metal, brown, 12.809, 3.846, 0.093, 20.957, 0.864, 0.432);
    box(metal, 0xb6_b8_b7, 12.793, 4.286, 0.151, 21.093, 0.131, 0.711);
    box(metal, 0x94_8e_87, 12.797, 3.014, 0.612, 21.503, 0.162, 1.074, 0, 0.138);

    for (const [x, width, k] of centres) {
        const base = 0.168 + 0.00451 * x;

        if (k === 11 || k === 4) {
            shop(builder, x, width, base, k === 11 ? 2 : 3, k === 11 ? 4 : 20);
            signs(k, x, 4.079, 0.485, width + 0.189, 0.782);

            if (k === 11) {
                buildShowcase(builder, 12, x - 2.599, 1.263, 0.239, 2.181, 1.498);
            }

            continue;
        }

        const near = k === 6 || k === 7 || k === 8 || k === 9 || k === 10;
        const front = near ? 0.244 : 0.113;

        box(
            matte,
            near ? 0xd2_96_56 : cream,
            x,
            1.548,
            near ? 0.122 : 0.021,
            width + 0.091,
            3.651,
            0.144,
        );

        const door = k === 3 || k === 0 || k === 1 || k === 10 || k === 9;
        box(metal, bark, x - width * 0.5, 1.602, front + 0.066, 0.166, 3.797, 0.202);

        if (door) {
            buildShopBay(builder, x, front, width * 0.56, base, 2.724, {
                n: 3,
                door: 1,
                id: 18,
                frame: brown,
                sill: 0.228,
            });

            box(
                builder.granite,
                0x79_6c_63,
                x,
                base - 0.25,
                front + 0.264,
                width * 0.644,
                0.502,
                0.507,
            );
        } else {
            buildShopBay(builder, x, front, Math.min(1.919, width * 0.72), base, 2.621, {
                n: 2,
                id: 4,
                frame: white,
                sill: 0.685,
            });

            if (k === 6 || k === 7) {
                buildShowcase(builder, k === 6 ? 15 : 11, x, 1.538, front + 0.175, 1.772, 1.246);
            }

            if (k === 2) {
                for (const x1 of [x - 2.49, x + 2.42]) {
                    buildShopBay(builder, x1, front, 1.483, base, 2.612, {
                        n: 2,
                        id: 18,
                        frame: brown,
                        sill: 0.701,
                    });
                }
            }
        }

        signs(
            k,
            x,
            near ? 3.823 : 4.062,
            near ? 0.373 : 0.457,
            width - 0.079,
            near ? 0.549 : 0.736,
        );
    }

    for (const x of [-21.947, -18.747, -15.655, -12.417, -9.116, -5.539]) {
        box(metal, lead, x, 5.055, 0.231, 0.067, 1.499, 0.082);
        builder.rod(metal, lead, [x, 5.699, 0.221], [x, 4.461, -0.924], 0.066, 0.062);
    }

    box(metal, lead, -13.913, 5.304, 0.241, 18.066, 0.059, 0.068);

    buildChannelLetters(
        builder,
        'ЭКО ГАСТРОНОМ',
        -13.852,
        5.413,
        0.31,
        18.12,
        1.038,
        0x4e_a1_20,
        0x2b_4d_21,
        0.17,
        1.615,
    );

    builder.level(180);

    for (const x of [-28.474, -26.886, -25.984]) {
        details(builder, x, 2.885, 0.083);
    }

    for (const x of [3.631, 6.065, 18.946, 22.335]) {
        box(matte, 0x72_54_40, x, 0.337, 0.501, 1.112, 0.562, 0.616);

        for (let i = 0; i < 5; i++) {
            const u = x - 0.411 + i * 0.207;
            builder.orb(matte, 0x5a_85_32, u, 0.736, 0.494, 0.208, 0.258, 0.242);

            builder.orb(
                matte,
                i % 3 ? 0xdd_5d_6e : 0xf9_ed_6c,
                u,
                0.918,
                0.583,
                0.123,
                0.119,
                0.122,
            );
        }
    }

    for (let i = 0; i < 6; i++) {
        box(metal, brown, 3.634 + i * 3.667, 1.488, 1.054, 0.063, 3.077, 0.073);
    }

    builder.level();
};

export const buildGorkogoMarketHall = builder => {
    const {box, metal} = builder;

    const signs = buildStoreStrips(builder, 'gorkogo-tools', [
        'berries',
        'bristol',
        ['ЗА СТЕКЛОМ', '52626b', 'f8efe9'],
        ['ЛАВКА ИНСТРУМЕНТА', '253844', 'eca136'],
        ['ЗООМАГАЗИН', '376831', 'fffde8'],
        ['РЫБОЛОВ', '335566', 'fff6ca'],
        ['СОВЕТ', 'f3f5e9', '176849', 'АПТЕКА'],
    ]);

    buildArcadeShell(
        builder,
        [
            [37.28, 9.42],
            [-27.11, 8.92],
            [-37.29, -9.42],
            [37.29, -9.42],
        ],
        4.789,
        cream,
        (i, w) => {
            if (i === 0) {
                eco(builder);
                return;
            }

            eaves(builder, w);

            if (i === 1) {
                shop(builder, -4.952, 10.143, 0.077, 3, 17);
                signs(1, -5.326, 4.046, 0.427, 8.173, 1.041);
                shop(builder, 5.194, 9.844, 0.131, 1, 13);
                signs(2, 5.311, 4.093, 0.432, 6.927, 0.76);
            }

            if (i === 2) {
                for (const [x, width, k] of [
                    [-32.277, 9.461, 3],
                    [-25.536, 4.179, 0],
                    [-8.976, 7.021, 5],
                    [-2.871, 4.658, 4],
                    [3.893, 8.381, 6],
                ]) {
                    let shopId;

                    if (k === 0) {
                        shopId = 24;
                    } else {
                        shopId = k === 6 ? 2 : 4;
                    }

                    shop(builder, x, width, 0.056 - x * 0.005, 2, shopId);
                    signs(k, x, 4.091, 0.452, Math.min(7.617, width), 0.729);
                }

                for (const x of [-17.895, 12.937, 25.917]) {
                    box(metal, 0x96_92_82, x, 1.343, 0.032, 4.163, 3.161, 0.131);

                    for (let j = 0; j < 14; j++) {
                        box(metal, lead, x, 0.112 + j * 0.189, 0.107, 4.101, 0.031, 0.033);
                    }

                    box(metal, brown, x, 3.097, 0.53, 4.46, 0.17, 1.134);
                    details(builder, x + 2.823, 2.993, 0.063);
                }
            }

            if (i === 3) {
                shop(builder, -4.431, 9.337, 0.256, 2, 4);
                signs(3, 3.984, 4.012, 0.413, 7.066, 0.734);
                signs(2, -4.456, 4.013, 0.42, 7.893, 0.739);
                box(metal, lead, 4.063, 1.612, 0.082, 3.097, 3.382, 0.131);
            }
        },
    );
};

export const buildGorkogo6Zh = builder => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'gorkogo-red', [
        'magnit',
        ['У ДОМА', 'bf151e', 'fff9ee'],
    ]);

    buildArcadeShell(
        builder,
        [
            [11.613, 8.932],
            [-11.613, 8.932],
            [-11.613, -8.932],
            [11.613, -8.932],
        ],
        4.725,
        0xda_d7_d0,
        (i, w) => {
            box(matte, 0x4a_47_41, 0, 0.235, 0.047, w, 0.746, 0.113);
            panels(builder, 0, 0.046, w, 0.615, 3.031, Math.ceil(w / 1.524), 3, 0xe3_e0_d9);
            box(metal, red, 0, 3.434, 0.176, w + 0.571, 0.998, 0.52);
            box(metal, 0xe4_e0_d7, 0, 4.073, 0.251, w + 0.481, 0.37, 0.657);
            box(metal, lead, 0, 4.557, 0.106, w + 0.295, 0.124, 0.546);

            if (i === 0) {
                sign(0, -0.967, 3.443, 0.481, 7.145, 0.952, 0);

                for (const x of [-8.207, -2.323, 4.197, 8.493]) {
                    const gate = x < 0 && x > -6;

                    buildShopBay(builder, x, 0.121, gate ? 5.692 : 3.532, 0.096, 2.87, {
                        n: gate ? 5 : 3,
                        id: 16,
                        door: gate ? 2 : -1,
                        leaves: 2,
                        frame: white,
                        sill: gate ? 0.095 : 0.604,
                    });

                    if (!gate) {
                        buildShowcase(builder, x > 5 ? 12 : 13, x, 1.571, 0.272, 3.433, 1.494);
                    }
                }

                box(builder.granite, 0x82_7c_73, -2.372, -0.114, 0.394, 6.071, 0.41, 0.867);
            } else if (i === 3) {
                sign(0, -0.57, 3.411, 0.487, 6.371, 0.962, 0);

                for (const x of [-5.287, 0.048, 5.412]) {
                    buildShopBay(builder, x, 0.129, 4.144, 0.103, 2.889, {
                        id: 16,
                        sill: 0.618,
                        frame: tin,
                    });
                }
            } else {
                box(metal, 0x8e_90_8d, 0.616, 1.412, 0.147, 3.226, 3.058, 0.114);

                for (let j = 0; j < 14; j++) {
                    box(metal, 0x64_68_69, 0.616, 0.176 + j * 0.183, 0.216, 3.209, 0.027, 0.02);
                }

                box(metal, lead, 0.616, 3.027, 0.509, 3.761, 0.097, 1.149);
            }
        },
    );
};
