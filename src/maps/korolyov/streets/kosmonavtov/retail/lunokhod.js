import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildMallWall,
    buildFascia,
    buildCurvedLabel,
    buildSteelRail,
    createLetterAtlas,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    buildStoop,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../../city/shops/chizhik.js';
import {burgerDisc} from '../../../../../city/shops/fast-food.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

const {PI} = Math;
const steel = 0x9c_a4_a7;
const zinc = 0xd4_d8_da;
const grey = 0xb2_b5_b4;
const white = 0xf5_f2_ee;
const black = 0x28_27_2a;
const base = 0x69_6b_6b;
const red = 0xc3_1c_16;
const green = 0x00_6a_55;

const RADIUS = 13.949,
    cx = -6.581,
    cz = -0.133;

const arc = (a, b, d = 0, n = Math.ceil((b - a) / 6)) =>
    ellipse(cx, cz, RADIUS + d, RADIUS + d, (-a * PI) / 180, (-b * PI) / 180, n);

const radial = (builder, deg, d, draw) => {
    const a = (-deg * PI) / 180,
        r = RADIUS + d;

    builder.pose(cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r, a - PI * 0.5, draw);
};

const wrap = (builder, a, b, text, d = 0.341, y = 3.641, h = 1.046) => {
    const glyph = createLetterAtlas(builder, `luna-${text}`, text, '900 128px Arial', '#ffffff', 3);
    buildCurvedLabel(builder, arc(a, b, d - 0.121), y - 0.037, h, glyph, 0x3c_29_27);
    buildCurvedLabel(builder, arc(a, b, d), y, h, glyph, builder.light(white));
};

const foodCurve = builder => {
    const foodCurveSteel = 0xa8_b5_b7;
    const path = arc(90, 238, 0, 25);
    const outer = arc(90, 238, 1.091, 25);
    buildGlassRibbon(builder, path, 0.446, 8.514, {n: 19, rows: 4, split: false, seed: 0.491});

    buildGlassRibbon(builder, path, 8.494, 10.461, {
        n: 19,
        rows: 2,
        upper: outer,
        split: false,
        seed: 0.333,
    });

    buildFascia(builder, outer, 10.389, 0.139, foodCurveSteel, 0.17);
    buildFascia(builder, path, 8.536, 0.142, foodCurveSteel, 0.167);
    buildFascia(builder, path, 0.052, 0.804, base, 0.412, builder.concrete);
    buildFascia(builder, path, 0.486, 0.118, zinc, 0.244);

    for (const [a, b, color] of [
        [110, 173, red],
        [173, 238, green],
    ]) {
        buildFascia(builder, arc(a, b, 0.092), 3.657, 1.237, color, 0.176);

        for (const dy of [-0.619, 0.636]) {
            buildFascia(builder, arc(a, b, 0.157), 3.657 + dy, 0.077, foodCurveSteel, 0.096);
        }
    }

    wrap(builder, 119, 159, 'БУРГЕР КИНГ', 0.326, 3.664, 1.16);

    for (const deg of [114.7, 166]) {
        radial(builder, deg, 0.407, () => burgerDisc(builder, 0, 3.652, 0.012, 1.218));
    }

    radial(builder, 181, 0.226, () => {
        builder.box(builder.metal, 0xf8_ef_cd, 0, 3.612, 0.084, 2.966, 0.773, 0.183);

        buildChannelLetters(
            builder,
            'ПАПА ДЖОНС',
            0,
            3.6,
            0.184,
            2.788,
            0.433,
            red,
            0x96_3c_2b,
            0.05,
        );

        builder.box(builder.metal, 0x22_7e_8e, 0, 4.083, 0.113, 2.136, 0.281, 0.123);

        builder.panel(
            builder.letters('ПИЦЦА'),
            builder.light(white),
            0,
            4.093,
            0.218,
            1.486,
            0.227,
        );
    });

    wrap(builder, 190, 235, 'ЛУЧШЕ ИНГРЕДИЕНТЫ. ЛУЧШЕ ПИЦЦА.', 0.325, 3.664, 0.648);

    radial(builder, 207, 0.201, () => {
        buildShopBay(builder, 0, 0, 1.979, 0.438, 2.594, {
            id: 21,
            n: 2,
            door: 0,
            leaves: 2,
            frame: zinc,
            sill: 0.032,
        });

        builder.box(builder.matte, base, 0, 0.056, 0.617, 3.442, 0.794, 1.189);

        for (let i = 0; i < 3; i++) {
            builder.box(
                builder.concrete,
                foodCurveSteel,
                0,
                0.161 - 0.162 * i,
                1.307 + i * 0.325,
                3.412,
                0.231,
                0.346,
            );
        }

        for (const s of [-1, 1]) {
            buildSteelRail(builder, s * 1.631, 0.114, s * 1.631, 1.198, 0.448);
        }
    });

    builder.level(223);

    for (let i = 0; i < 9; i++) {
        radial(builder, 114 + 5.865 * i, 0.216, () => {
            builder.box(builder.metal, 0x9e_a0_a2, 0, 1.166, 0, 0.048, 1.589, 0.046);
            builder.box(builder.metal, 0xc3_c5_c6, 0, 1.765, 0.035, 0.311, 0.517, 0.049);
            builder.box(builder.matte, white, 0, 1.778, 0.073, 0.254, 0.391, 0.046);
            builder.orb(builder.matte, red, 0, 1.852, 0.096, 0.073, 0.073, 0.019, 10);
        });
    }

    for (const s of [106, 120, 134, 148, 162, 176, 190, 204, 218, 232]) {
        radial(builder, s, 0.038, () => {
            builder.box(builder.metal, zinc, 0, 4.717, 0, 0.041, 7.752, 0.063);
        });
    }

    builder.level();
};

const doorhood = (builder, show) => {
    builder.pose(-8.929, 0, -13.968, PI, () => {
        const {box, metal, matte} = builder;
        const width = 10.172;
        box(matte, grey, 0, 2.048, 0.101, width, 4.067, 0.551);
        box(matte, 0x48_51_5b, 0, 1.697, 0.297, 5.001, 2.834, 0.252);

        buildShopBay(builder, 0.081, 0.438, 4.749, 0.534, 2.755, {
            id: 24,
            n: 4,
            door: 1,
            leaves: 2,
            frame: steel,
            sill: 0.068,
        });

        for (const s of [-1, 1]) {
            const x = s * 3.661;
            box(metal, zinc, x, 1.867, 0.488, 2.418, 3.009, 0.423);
            show(s < 0 ? 0 : 1, x, 2.635, 0.769, 2.203, 1.137);
            show(s < 0 ? 2 : 3, x, 1.319, 0.769, 2.202, 1.081);
            box(metal, 0x66_6a_6c, x, 0.392, 0.489, 2.436, 0.811, 0.418);
            box(metal, 0x56_59_5d, 2.491 * s, 1.914, 0.383, 0.197, 3.157, 0.664);
        }

        const peak = [
            [-5.112, 0.276],
            [-4.991, 2.117],
            [-2.227, 4.215],
            [5.07, 1.028],
            [5.048, -0.867],
            [-4.931, -0.367],
        ];

        buildGlassRoof(builder, peak, 4.317, 1.074, grey, steel);
        box(matte, grey, 0, 3.285, 0.691, 9.418, 0.192, 2.767);

        builder.skin(matte, 0xb5_b7_b7, [
            peak.slice(1, 3).map(([x, z]) => [x, 3.24, z]),
            [peak[4], peak[3]].map(([x, z]) => [x, 3.24, z]),
        ]);

        for (const [a, b] of [
            [peak[1], peak[2]],
            [peak[2], peak[3]],
        ]) {
            buildMallWall(builder, a, b, w => {
                buildChannelLetters(
                    builder,
                    'ЛУНОХОД',
                    0,
                    3.814,
                    0.122,
                    w * 0.869,
                    0.581,
                    white,
                    0x5f_66_69,
                    0.13,
                    2.292,
                );
            });
        }

        buildEntryLights(builder, -0.142, 3.154, 1.227, 5.11, 4);
        box(matte, base, 0, 0.105, 1.027, 7.61, 0.801, 1.79);
        buildStoop(builder, 0, 0.956, 6.661, 0.521, 4, 0.146, 1.097, false);

        for (const s of [-1, 1]) {
            buildSteelRail(builder, s * 3.262, 0.961, s * 3.262, 2.039, 0.521);
            buildSteelRail(builder, s * 3.262, 2.039, s * 3.262, 3.352, 0.521, -0.038);
        }

        box(metal, 0x14_35_6d, -2.059, 1.361, 0.983, 0.614, 1.231, 0.149);
        box(metal, 0xfe_d0_38, -2.059, 1.185, 1.076, 0.543, 0.563, 0.065);

        buildChannelLetters(
            builder,
            'ВХОД',
            -2.067,
            1.77,
            1.078,
            0.437,
            0.145,
            white,
            steel,
            0.034,
        );
    });
};

const ash = 0x64_66_65;

const column = (builder, show) => {
    builder.pose(7.197, 0, -14.016, PI, () => {
        const {box, metal, matte} = builder;
        box(matte, grey, 0, 5.497, -0.131, 22.341, 11.754, 0.226);
        box(matte, grey, 12.611, 5.311, -0.066, 3.319, 10.614, 0.273);

        buildGlassRibbon(
            builder,
            [
                [10.597, 0.129],
                [13.899, 0.129],
            ],
            4.284,
            10.364,
            {n: 2, rows: 4, split: false, seed: 0.191},
        );

        box(metal, grey, 13.553, 8.981, 0.627, 0.246, 3.741, 1.159, 0.251);
        buildCladding(builder, 0, 0.251, 22.591, -0.39, 11.443, grey, 1.747, 0.683, steel);

        for (const [x, w] of [
            [-8.706, 4.388],
            [5.658, 2.543],
            [9.827, 1.846],
        ]) {
            const path = [
                [x - w * 0.5, 0.315],
                [x + w * 0.5, 0.315],
            ];

            buildGlassRibbon(builder, path, 0.594, 10.773, {
                n: Math.round(w / 1.82),
                rows: 6,
                split: false,
                seed: 0.347 + x * 0.013,
            });

            for (const s of [-1, 1]) {
                box(metal, zinc, x + w * 0.5 * s, 5.684, 0.329, 0.096, 10.347, 0.21);
            }
        }

        const x = -0.077;
        box(metal, 0xba_c0_c3, x, 8.367, 0.411, 7.522, 6.897, 0.356);

        for (let j = 0; j < 6; j++) {
            const y = 5.434 + j * 0.989;

            if (j === 5) {
                box(metal, 0xb9_c2_c3, x, y, 0.741, 6.216, 0.956, 0.175);
            } else {
                show([5, 4, 6, 7, 8][j], x, y, 0.759, 6.204, 0.92);
            }

            for (const s of [-1, 1]) {
                box(metal, zinc, x + s * 3.147, y, 0.756, 0.072, 1.017, 0.166);
            }
        }

        box(metal, white, x, 10.482, 0.821, 6.223, 0.814, 0.103);

        buildChannelLetters(
            builder,
            'БУРГЕР КИНГ',
            x + 0.425,
            10.476,
            0.942,
            4.782,
            0.633,
            red,
            0x71_2b_22,
            0.129,
        );

        burgerDisc(builder, x - 2.437, 10.495, 0.987, 0.838);
        box(metal, base, 0, 0.199, 0.227, 22.919, 0.814, 0.203);

        buildShopBay(builder, -0.243, 0.398, 1.951, 0.117, 2.293, {
            id: 24,
            n: 2,
            door: 0,
            leaves: 2,
            sill: 0.063,
            frame: zinc,
        });

        addAddressPlate(builder, 'проспект Космонавтов', '23А', -4.771, 2.512, 0.403);

        builder.pose(6.191, 7.057, 1.126, -1.571, () => {
            for (let j = 0; j < 2; j++) {
                box(
                    metal,
                    0x16_65_43,
                    0,
                    0,
                    0.054 * j,
                    j ? 0.441 : 1.524,
                    j ? 1.524 : 0.422,
                    0.186,
                );

                for (const s of [-1, 1]) {
                    box(
                        builder.lamp,
                        builder.light(0x24_cd_51),
                        0,
                        0,
                        0.181 * s + 0.044 * j,
                        j ? 0.291 : 1.39,
                        j ? 1.39 : 0.293,
                        0.044,
                    );
                }
            }
        });

        box(metal, ash, 6.191, 7.057, 0.663, 0.108, 0.107, 1.114);

        for (const innerX of [-2.143, 1.606]) {
            buildAirConditioner(builder, innerX, 1.225, 0.312);
        }

        buildSteelRail(builder, -4.571, 2.694, 3.034, 2.694, 0.136, 0.508);
        box(matte, base, -0.83, 0.061, 1.499, 7.993, 0.404, 2.411, 0, 0, 0.049);
        box(matte, base, 5.373, 0.093, 1.431, 4.636, 0.828, 2.612);
        buildSteelRail(builder, 3.034, 2.694, 8.186, 2.694, 0.508);
    });
};

const court = (builder, show) => {
    const points = [
        ...arc(90, 238).slice(-1),
        [-6.644, 13.964],
        [-0.233, 11.594],
        [3.954, 8.401],
        [20.57, -6.44],
        [16.26, -11.52],
        [18.95, -14],
        [17.893, -14],
    ];

    for (let i = 1; i < points.length; i++) {
        buildMallWall(builder, points[i - 1], points[i], w => {
            const end = i === 1;
            buildCladding(builder, 0, -0.018, w + 0.051, -0.501, 10.921, grey, 1.592, 0.698, steel);
            builder.box(builder.matte, base, 0, 0.068, 0.134, w + 0.037, 0.687, 0.318);

            if (end) {
                buildChizhikSign(builder, 0, 8.33, 0.183, w * 0.826, 1.14, false);

                buildShopBay(builder, -w * 0.201, 0.061, 1.372, 0.413, 2.465, {
                    n: 1,
                    id: 17,
                    door: 0,
                    frame: grey,
                    sill: 0.041,
                });

                buildStoop(builder, -w * 0.201, 0.294, 2.699, 0.426, 3);
            } else if (i === 2) {
                buildShopBay(builder, 0.126, 0.159, 3.914, 0.356, 2.552, {
                    n: 4,
                    door: 1,
                    id: 24,
                    leaves: 2,
                    sill: 0.107,
                });

                builder.box(builder.metal, 0x7d_7e_82, 0.12, 3.011, 0.841, w, 0.699, 1.941);
                buildStoop(builder, 0, 0.361, 3.68, 0.349, 3);
                show(2, 0, 5.529, 0.161, 3.287, 1.269);
                show(4, 0, 7.068, 0.15, 3.296, 1.676);
            } else if (i === 4) {
                for (let j = -2; j <= 2; j++) {
                    const x = j * 3.706;

                    buildGlassRibbon(
                        builder,
                        [
                            [x - 1.339, 0.034],
                            [x + 1.339, 0.034],
                        ],
                        0.503,
                        10.131,
                        {n: 2, rows: 4, split: false, seed: 0.116 * j},
                    );
                }

                for (const x of [3.941, 5.273]) {
                    builder.line(
                        builder.metal,
                        steel,
                        [
                            [x, 2.662, 0.074],
                            [x, 2.662, 0.771],
                            [x, 10.724, 0.771],
                            [x, 11.054, -0.193],
                            [x, 11.312, -1.986],
                        ],
                        0.601,
                        0.47,
                    );

                    for (let j = 0; j < 6; j++) {
                        builder.box(
                            builder.metal,
                            ash,
                            x,
                            3.249 + j * 1.284,
                            0.774,
                            0.629,
                            0.048,
                            0.5,
                        );
                    }
                }
            } else if (w > 3.18) {
                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.405, 0.046],
                        [w * 0.405, 0.046],
                    ],
                    0.416,
                    10.361,
                    {n: 3, rows: 4, seed: 0.416},
                );
            }
        });
    }

    return points;
};

const farmShops = builder => {
    const show = buildStoreStrips(builder, 'lunar-kiosks', [
        ['ОВОЩИ  ФРУКТЫ', '302f36', 'ffffff'],
        ['Городская база цветов', 'bb251f', 'ffffff'],
        ['Лавочка', '74ab9b', 'f2f1e2', '', 'italic bold 102px Georgia'],
    ]);

    const {box, metal, matte} = builder;

    builder.pose(16.651, builder.ground(16.651, -26.097), -26.097, PI, () => {
        const len = 18.381;
        box(matte, grey, 0, 1.357, 0, len, 2.983, 4.274);
        box(metal, 0x67_69_6b, 0, 3.019, 0, len + 0.477, 0.415, 4.83);
        box(metal, base, 0, 0.056, 0, len + 0.096, 0.254, 4.326);
        const w = len / 3;

        for (let i = 0; i < 3; i++) {
            const u = (i - 1) * w;
            const color = [0x30_2f_36, red, 0x8d_b6_a9][i];
            box(metal, color, u, 2.758, 2.283, w, 0.896, 0.616);
            show(i, u, 2.778, 2.744, w - 0.246, 0.846);

            buildShopBay(builder, u, 2.153, w - 0.356, 0.083, 2.229, {
                id: [3, 8, 19][i],
                n: 5,
                door: i === 1 ? 2 : 3,
                frame: steel,
                sill: 0.317,
            });

            box(metal, i === 1 ? 0x22_7e_8e : grey, u - w * 0.5, 1.119, 2.163, 0.262, 2.321, 0.257);
            buildEntryLights(builder, u, 2.264, 2.423, 4.213, 3);

            if (i < 2) {
                buildShowcase(builder, i ? 15 : 13, u - 1.837, 1.373, 2.276, 1.934, 1.713);
            }
        }

        for (const s of [-1, 1]) {
            builder.pose(s * len * 0.5, 0, 0, -s * PI * 0.5, () => {
                const i = s > 0 ? 2 : 0;
                box(metal, grey, 0, 2.812, 0.021, 5.184, 0.847, 0.761);
                show(i, 0, 2.82, 0.452, 5.183, 0.856);

                buildShopBay(builder, s * 0.876, 0.124, 2.238, 0.078, 2.132, {
                    n: 3,
                    id: s > 0 ? 19 : 3,
                    sill: 0.571,
                    frame: base,
                });

                for (const u of [-2, 0, 2]) {
                    builder.orb(builder.matte, 0xca_63_44, u, 0.067, 1.345, 0.26, 0.23, 0.26, 9);
                }
            });
        }

        for (let i = -1; i < 2; i++) {
            const u = i * w;
            box(metal, grey, u, 2.852, -2.253, w - 0.027, 0.843, 0.388);
            box(metal, ash, u - 2.423, 1.347, -2.163, 0.022, 2.433, 0.064);

            builder.line(
                matte,
                black,
                [
                    [u, 2.69, -2.257],
                    [u, 1.808, -2.273],
                    [u + 0.437, 1.733, -2.274],
                    [u + 0.61, 2.557, -2.28],
                ],
                0.024,
            );
        }
    });
};

export const buildKosmonavtov23ALunokhod = builder => {
    farmShops(builder);

    const show = buildStoreStrips(builder, 'lunar-windows', [
        ['РЕМОНТ', 'd42924', 'ffffff', 'ТЕЛЕФОНОВ'],
        ['✿ АПТЕКА', '087641', 'f9f8ef', 'РИГЛА'],
        ['INDI', '202020', 'ffffff', 'БЬЮТИ ПРОСТРАНСТВО'],
        ['БУРГЕР КИНГ', 'f2f1e7', 'c72412'],
        ['ЛОМБАРД', 'a62a29', 'ffffff', '1 ЭТАЖ'],
        'chizh',
        'ozon',
        ['Я  Маркет', 'ececec', '433632'],
        ['ИНДИ', '303332', 'ffffff'],
    ]);

    foodCurve(builder);
    doorhood(builder, show);
    column(builder, show);
    const rear = court(builder, show);
    const outline = [...arc(90, 238, 1.091, 25), ...rear.slice(1)];
    buildGlassRoof(builder, outline, 10.618, 0.224, zinc, 0x80_7d_73);

    for (const [x, z, r] of [
        [-13.316, 12.169, 2.722],
        [-6.858, -14.399, 0.047],
    ]) {
        builder.box(builder.metal, steel, x, 9.585, z, 0.836, 2.383, 1.774, r);
    }

    builder.box(builder.matte, grey, 6.937, 10.799, -13.352, 22.864, 1.312, 1.872);

    for (const x of [-8.324, 3.537]) {
        builder.box(builder.metal, steel, x, 11.354, -4.316, 4.682, 1.543, 2.327);

        for (let i = 0; i < 3; i++) {
            builder.drum(
                builder.metal,
                ash,
                x + (i - 1) * 1.329,
                12.148,
                -4.312,
                0.544,
                0.146,
                0.544,
                22,
            );

            builder.drum(
                builder.metal,
                black,
                x + (i - 1) * 1.329,
                12.214,
                -4.312,
                0.439,
                0.061,
                0.439,
                16,
            );
        }
    }

    builder.box(builder.matte, 0x97_99_94, 4.317, 11.078, 1.141, 4.118, 1.872, 2.675);
};
