import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildMallWall,
    buildFascia,
    buildSteelRail,
    createLetterAtlas,
    buildCurvedLabel,
    buildFanStairs,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildCargoDoor,
    buildStoop,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {saturnFrontage, saturnPillars} from './saturn-plan.js';

const {PI} = Math;
const sand = 0xdf_c7_75;
const light = 0xe7_d6_97;
const corn = 0xcc_ae_63;
const brown = 0x59_42_36;
const wine = 0x9b_45_38;
const stone = 0x9c_53_49;
const ivory = 0xec_e6_d6;
const iron = 0x4c_49_47;
const rust = 0xa8_43_2c;
const bronze = 0xba_94_78;
const red = 0xc8_31_27;
const slate = 0x69_6b_6b;
const ink = 0x24_21_26;
const white = 0xf2_f1_e9;
const glazing = {pitch: 1.168, tint: bronze, amber: true, split: false, unit: 6, seed: 0.3642};

const types = [
    ['АВТОШКОЛА', 'e4ce81', 'c53834'],
    ['WILDBERRIES', 'e3cd84', 'aa2274'],
    ['ТКАНИ', 'e4ce81', 'cc2017', 'ВСЁ ДЛЯ ШИТЬЯ'],
    ['СДЭК', 'e4ce81', '158357'],
    ['ОКНА', 'dfc987', '1b262f', 'ПРЕСТИЖ'],
    ['ОПТИКА', 'dec47a', '751c29'],
    ['СТОМАТОЛОГИЯ', 'e8d591', '341925'],
    ['ПАРИКМАХЕРСКАЯ', 'e1c573', 'ba382b'],
    ['ЭЛЬТА-ТУР.РФ', '861e21', 'ffde70', 'ТУРИСТИЧЕСКОЕ АГЕНТСТВО'],
    ['ТАБАК', 'e7d388', 'c13126'],
    ['ОЗОН', '182770', 'ffffff', 'ПУНКТ ВЫДАЧИ'],
    ['ДОКРОС', '29877a', 'ffffff', 'МЕДИЦИНСКИЙ ЦЕНТР'],
    ['РЕМОНТ', 'e1cc7d', 'c63426', 'БЫТОВОЙ ТЕХНИКИ'],
    ['НОВАЯ', 'e1cc7d', 'bf3d29', 'ПАРИКМАХЕРСКАЯ № 1'],
    ['ДОКРОС', 'f3f5ec', '327b9b', 'СТОМАТОЛОГИЯ'],
    ['Яндекс   Маркет', 'ffce06', '141414'],
    ['АВТОШКОЛА', 'efc033', 'e03618'],
    ['ОПТИКА', '57184f', 'fff6e3'],
    ['ПУНКТ ВЫДАЧИ', '235cba', 'ffffff'],
];

const {curve, pose, length} = saturnFrontage;

const flutes = (builder, a, b, height, low = 1.746) => {
    const n = Math.ceil((b - a) / 0.162);

    for (let i = 0; i < n; i++) {
        const [x, z, r] = saturnFrontage.at(a + ((b - a) * i) / n, 0.021);
        builder.box(builder.metal, corn, x, (height + low) * 0.5, z, 0.026, height - low, 0.039, r);
    }
};

const ledge = builder => {
    const shell = curve(0, length, -0.069);
    buildFascia(builder, shell, 0.522, 2.388, stone, 0.141, builder.concrete);
    buildFascia(builder, shell, 5.854, 8.35, sand, 0.137);

    for (let i = 0; i < 7; i++) {
        buildFascia(
            builder,
            curve(0, length, 0.004),
            0.118 + i * 0.211,
            0.019,
            brown,
            0.036,
            builder.matte,
        );
    }

    const trim = (a, b, y, offset = 0.003) =>
        buildFascia(builder, curve(a, b, offset), y, 0.128, iron, 0.107);

    trim(0, length, 1.714);
    trim(0, length, 10.063);
    buildFascia(builder, curve(6.182, 30.601, -0.223), 11.189, 3.368, sand, 0.456);
    trim(6.181, 30.601, 12.841);
    const roof = curve(6.183, 30.598, -0.042);

    buildGlassRoof(
        builder,
        [[-12.078, -0.061], [12.021, -0.078], ...roof.toReversed()],
        12.825,
        0.164,
        corn,
        slate,
    );

    for (const s of [-1, 1]) {
        const [x, z] = roof[s < 0 ? 0 : roof.length - 1];

        buildMallWall(builder, [s * 12.013, -0.092], [x, z], w =>
            builder.box(builder.metal, sand, 0, 11.311, 0, w + 0.074, 3.007, 0.192),
        );
    }

    builder.box(builder.metal, sand, 0, 11.267, 0, 24.161, 3.071, 0.149);

    for (let i = 0; i < 4; i++) {
        const x = -9.621 + 6.466 * i;
        builder.box(builder.metal, slate, x, 13.589, 2.479, 0.064, 1.617, 0.058);
        builder.box(builder.metal, iron, x, 14.206, 2.461, 0.856, 0.051, 0.041);

        for (const z of [1.341, 3.726]) {
            builder.rod(builder.metal, iron, [x, 12.834, z], [x, 14.369, 2.458], 0.022);
        }
    }

    builder.level(210);
    flutes(builder, 0.019, length, 5.516);
    flutes(builder, 0, 6.178, 10.047, 6.171);
    flutes(builder, 30.608, length, 10.047, 6.179);
    flutes(builder, 6.188, 30.6, 12.778, 12.129);
    builder.level(0);
};

// at the two ends of the barrel a diagonal metal panel cuts through the curtain wall
const slant = (builder, a, b, reverse) => {
    const points = curve(a, b, 0.119, 6);
    const heights = points.map((_, i) => 7.852 - 3.435 * (reverse ? 1 - i / 6 : i / 6));
    buildGlassRibbon(builder, points, 1.774, heights, {...glazing, n: 4, rows: 5});

    builder.line(
        builder.metal,
        brown,
        points.map(([x, z], i) => [x, heights[i], z]),
        0.075,
        0.127,
    );

    for (const d of [a, b]) {
        pose(builder, d, 0.146, () => {
            builder.box(builder.metal, brown, 0, 4.728, 0, 0.057, 6.102, 0.078);
        });
    }
};

const glass = builder => {
    // the two side shop windows and the continuous amber upper tier
    slant(builder, 0, 5.977, false);
    slant(builder, 30.789, length, true);

    for (const [a, b, n] of [
        [6.251, 13.074, 5],
        [13.491, 16.513, 2],
        [16.942, 19.918, 2],
        [20.342, 23.357, 2],
        [23.788, 30.596, 5],
    ]) {
        const q = curve(a, b, 0.119, n);
        buildGlassRibbon(builder, q, 5.697, 12.071, {...glazing, n, rows: 5, pitch: 1.267});

        for (const [x, z] of q) {
            builder.box(builder.metal, brown, x, 8.884, z + 0.019, 0.059, 6.463, 0.063);
        }

        for (let i = 0; i <= 5; i++) {
            buildFascia(builder, q, 5.686 + 1.273 * i, 0.044, brown, 0.107);
        }
    }

    for (const d of [6.179, 13.286, 16.739, 20.129, 23.554, 30.633]) {
        pose(builder, d, 0.122, () => {
            builder.box(builder.metal, light, 0, 9.054, 0, 0.445, 6.259, 0.141);
        });
    }

    for (const s of [-1, 1]) {
        const d = s < 0 ? 6.173 : 30.633;
        const path = curve(d, d - s * 2.888, 0.237, 4);
        const cap = path.map(([x, z], i) => [x, 8.004 - (2.151 * i) / 4, z]);
        builder.skin(builder.metal, sand, [path.map(([x, z]) => [x, 5.783, z]), cap], s > 0);
        builder.line(builder.metal, brown, cap, 0.076, 0.094);
    }

    buildGlassRibbon(builder, curve(10.731, 16.322, 0.091, 6), 2.854, 5.241, {
        ...glazing,
        n: 4,
        rows: 2,
    });

    buildGlassRibbon(builder, curve(20.441, 26.036, 0.091, 6), 2.857, 5.243, {
        ...glazing,
        n: 4,
        rows: 2,
    });

    for (const [d, dy] of [
        [5.728, 1.028],
        [31.052, -1.03],
    ]) {
        pose(builder, d, 0.116, () => {
            builder.box(builder.metal, brown, 0, 3.167, 0, 0.098, 2.176, 0.128, 0, 0, dy);
        });
    }
};

const lettering = (builder, show) => {
    for (const d of saturnPillars) {
        const [x, z] = saturnFrontage.at(d, 1.119);
        builder.drum(builder.metal, wine, x, 2.447, z, 0.363, 5.667, 0.378, 16);

        for (const y of [0.217, 1.731, 3.257, 4.797]) {
            builder.drum(builder.metal, rust, x, y, z, 0.371, 0.038, 0.384, 16);
        }
    }

    buildFascia(builder, curve(0.081, length - 0.079, 0.735), 5.541, 1.107, light, 1.441);

    for (const y of [5.016, 6.079]) {
        buildFascia(builder, curve(0.001, length, 1.449), y, 0.074, brown, 0.092);
    }

    const letters = (s, e, y, h, str, hex, weight = '900 119px Arial') => {
        const path = curve(s, e, 1.556);
        const mask = createLetterAtlas(builder, `saturn-${str}`, str, weight);
        buildCurvedLabel(builder, curve(s, e, 1.506), y - 0.067, h, mask, 0x44_33_2a);
        buildCurvedLabel(builder, path, y, h, mask, hex);
    };

    letters(10.731, 26.051, 6.897, 1.561, 'ТОРГОВЫЙ ЦЕНТР', 0xe1_78_40);

    for (let i = 0; i < 8; i++) {
        pose(builder, 11.337 + 2.01 * i, 1.271, () => {
            builder.box(builder.metal, slate, 0, 6.531, 0, 0.066, 0.996, 0.087);
        });
    }

    letters(15.82, 21.861, 5.498, 1.272, 'САТУРН', 0x1e_57_b8, 'bold 124px Arial');

    pose(builder, 15.151, 1.529, () => {
        builder.orb(builder.lamp, builder.light(0xde_57_3a), 0, 5.526, 0, 0.287, 0.293, 0.123, 14);

        const ring = Array.from({length: 29}, (_, i) => {
            const x = Math.cos((i * PI) / 14),
                y = Math.sin((i * PI) / 14);

            return [x * 0.48 + 0.117 * y, 5.526 + y * 0.35 - x * 0.226, 0.087 - 0.083 * y];
        });

        builder.line(builder.lamp, builder.light(0x23_54_bf), ring, 0.116, 0.087);
    });

    for (const [i, s, e] of [
        [0, 0.285, 2.323],
        [1, 2.214, 7.683],
        [2, 7.688, 10.46],
        [3, 11.342, 14.124],
        [4, 21.997, 24.682],
        [5, 24.769, 27.775],
        [6, 27.931, 31.25],
        [7, 31.26, 36.681],
    ]) {
        show.curve(i, curve(s, e, 1.545), 5.553, 0.831);
    }

    for (const s of [-1, 1]) {
        const d = s < 0 ? 8.207 : 28.576;

        pose(builder, d, 0.364, () => {
            buildShopBay(builder, 0, 0.025, 2.961, 0.134, 2.337, {
                n: 3,
                id: s > 0 ? 14 : 7,
                door: 1,
                leaves: 2,
                sill: 0.124,
                frame: brown,
                transom: 2.069,
            });

            buildStoop(builder, 0, 0.02, 3.074, 0.136, 1, 0.141, 0.49, false);

            if (s > 0) {
                show(8, -0.091, 3.096, 0.244, 2.689, 0.975);
                show(11, 1.787, 3.228, 0.452, 0.977, 1.622);
                show(14, 0.012, 4.139, 0.346, 2.572, 0.836);
            } else {
                buildChannelLetters(
                    builder,
                    'ТАБАК',
                    0,
                    4.098,
                    0.177,
                    2.613,
                    0.624,
                    red,
                    wine,
                    0.111,
                );

                buildChannelLetters(
                    builder,
                    'OZON',
                    0,
                    3.134,
                    0.197,
                    2.111,
                    0.427,
                    white,
                    0x10_39_94,
                    0.166,
                );

                builder.box(builder.metal, 0x31_5d_d4, 0, 3.12, 0.166, 2.259, 0.596, 0.059);
            }
        });
    }

    pose(builder, 2.749, 0.197, () => {
        buildChannelLetters(builder, 'МИРОВЫЕ', 0, 9.419, 0, 3.727, 0.314, 0x16_84_67, iron, 0.092);
        buildChannelLetters(builder, 'КОВРЫ', 0, 8.793, 0, 3.453, 0.543, red, wine, 0.087);
        show(12, 0.462, 7.926, 0.154, 3.831, 0.981);
    });

    pose(builder, 34.179, 0.219, () => {
        buildChannelLetters(builder, 'ЛОКОН', 0, 9.241, 0, 3.691, 0.667, red, wine, 0.124);
        show(13, -0.057, 8.281, 0.154, 3.513, 0.826);
    });
};

const profile = d => [
    [-2.202 - d * 0.514, 1.227 + d * 0.628],
    [-1.661 - 0.471 * d, 1.801 + d],
    [1.661 + 0.471 * d, 1.801 + d],
    [2.202 + d * 0.514, 1.227 + d * 0.628],
];

const stairway = builder => {
    pose(builder, 18.403, 0.105, () => {
        const y = buildFanStairs(builder, profile, 0.347, 10, 0.171, 0xa8_4b_35);
        builder.box(builder.concrete, stone, 0, 0.731, 0.801, 4.315, 1.822, 1.737);
        const landing = profile(0.088);
        landing.reverse();
        const path = [[-2.2, -0.311], [2.198, -0.311], ...landing];
        buildGlassRoof(builder, path, y, 0.134, brown, 0xb8_66_43);

        buildShopBay(builder, 0, 0.221, 3.637, y, 3.36, {
            id: 5,
            n: 4,
            door: 1,
            leaves: 2,
            frame: brown,
            transom: 2.174,
        });

        for (const s of [-1, 1]) {
            const x = s * 2.206;
            buildSteelRail(builder, x, 0.233, x, 1.292, y, y, 0.932, 0.927, 0xae_6d_44);

            buildSteelRail(
                builder,
                x,
                1.292,
                x + s * 1.168,
                4.765,
                y,
                0.182,
                0.932,
                1.283,
                0xbb_79_4e,
            );

            builder.box(builder.metal, corn, s * 1.421, 2.772, 0.336, 0.121, 1.536, 0.151);

            for (let j = 0; j < 10; j++) {
                const a = profile(0.347 * j + 0.19);
                const i = s < 0 ? 0 : 3;

                builder.box(
                    builder.concrete,
                    rust,
                    a[i][0] - s * 0.077,
                    y - j * 0.171 - 0.871,
                    a[i][1] - 0.733,
                    0.197,
                    1.711,
                    1.481,
                );
            }
        }

        const a = 3.196,
            b = 4.124;

        builder.rod(
            builder.concrete,
            stone,
            [a, y - 0.105, 0.628],
            [b, 0.017, 5.294],
            1.586,
            0.213,
        );

        buildSteelRail(
            builder,
            a + 0.738,
            0.628,
            b + 0.738,
            5.294,
            y,
            0.114,
            0.897,
            1.183,
            0xbd_84_51,
        );

        buildEntryLights(builder, 0, 4.953, 0.981, 4.889, 4, 0xff_d4_9d);
    });
};

const sides = (builder, show) => {
    const lf = curve(0, length);
    const left = lf[0];
    const right = lf.at(-1);
    const rearL = [-17.967, -20.221];
    const rearR = [17.976, -20.279];
    lf.reverse();
    buildGlassRoof(builder, [rearL, rearR, ...lf], 10.071, 0.183, brown, slate);

    for (const [a, b, n] of [
        [right, rearR, 1],
        [rearR, rearL, 0],
        [rearL, left, -1],
    ]) {
        buildMallWall(builder, a, b, w => {
            builder.box(builder.concrete, stone, 0, 0.517, -0.178, w + 0.059, 2.432, 0.382);
            builder.box(builder.metal, sand, 0, 5.814, -0.19, w + 0.077, 8.591, 0.381);

            for (const y of [1.672, 9.931]) {
                builder.box(builder.metal, corn, 0, y, 0.048, w + 0.133, 0.105, 0.155);
            }

            builder.level(157);

            for (let j = 1; j < w / 0.212; j++) {
                builder.box(
                    builder.metal,
                    corn,
                    -w * 0.5 + j * 0.212,
                    5.96,
                    0.012,
                    0.027,
                    8.122,
                    0.046,
                );
            }

            builder.level(0);

            for (const x of n ? [-15, -8.892, -2.083, 3.765, 10.349] : [-13.191, 5.663, 12.112]) {
                if (n === 1 && x > 5) {
                    continue;
                }

                buildGlassRibbon(
                    builder,
                    [
                        [x - 0.786, 0.076],
                        [x + 0.786, 0.076],
                    ],
                    1.442,
                    8.637,
                    {...glazing, n: 1, rows: 5, pitch: 1.442},
                );

                for (let i = 0; i <= 5; i++) {
                    builder.box(
                        builder.metal,
                        brown,
                        x,
                        1.461 + i * 1.428,
                        0.122,
                        1.625,
                        0.078,
                        0.073,
                    );
                }

                if (n !== 0) {
                    for (const y of [2.171, 5.016, 7.892]) {
                        for (const s of [-1, 1]) {
                            builder.box(
                                builder.metal,
                                ivory,
                                x + s * 0.596,
                                y,
                                0.163,
                                0.069,
                                1.191,
                                0.094,
                            );

                            builder.box(
                                builder.metal,
                                ivory,
                                x,
                                y + s * 0.571,
                                0.161,
                                1.237,
                                0.054,
                                0.072,
                            );
                        }
                    }
                }
            }

            for (const [i, x] of [
                -16, -12.535, -6.211, -4.791, 1.316, 7.263, 9.113, 12.248, 14.387,
            ].entries()) {
                if (n === 1 && x > 6) {
                    continue;
                }

                if (n === -1 && x > 9) {
                    continue;
                }

                if (i !== 3 || !n) {
                    buildAirConditioner(builder, x, 3.184, 0.057);
                }

                if (!n || i % 4 === 0) {
                    buildAirConditioner(builder, x, 6.368, 0.045);
                }
            }

            if (n) {
                const x = -n * (w * 0.5 - 1.42);

                buildGlassRibbon(
                    builder,
                    [
                        [x - 1.447, 0.098],
                        [x + 1.447, 0.098],
                    ],
                    1.782,
                    7.775,
                    {...glazing, n: 2, rows: 5},
                );

                if (n === -1) {
                    show(0, 12.407, 8.768, 0.128, 5.978, 0.826);
                } else {
                    show(16, -11.176, 8.942, 0.168, 4.776, 0.833);
                    show(15, -11.221, 7.863, 0.168, 4.719, 0.971);

                    builder.drum(
                        builder.metal,
                        0xa8_85_48,
                        -11.219,
                        2.473,
                        0.457,
                        0.478,
                        5.636,
                        0.39,
                    );

                    builder.rod(
                        builder.metal,
                        corn,
                        [-11.219, 5.287, 0.516],
                        [-11.219, 5.687, 1.199],
                        0.927,
                        0.873,
                        14,
                    );

                    builder.rod(
                        builder.matte,
                        ink,
                        [-11.219, 5.672, 1.174],
                        [-11.219, 5.714, 1.242],
                        0.875,
                        0.849,
                        14,
                    );
                }
            }

            if (n <= 0) {
                const x = n ? -5.611 : -4.331;

                buildShopBay(builder, x, 0.271, 3.344, 0.089, 2.396, {
                    id: 1,
                    n: 3,
                    door: 1,
                    frame: ivory,
                });

                builder.box(builder.metal, brown, x, 2.766, 0.819, 4.184, 0.131, 1.897);

                for (const s of [-1, 1]) {
                    builder.box(
                        builder.metal,
                        wine,
                        x + s * 1.823,
                        1.348,
                        1.703,
                        0.065,
                        2.943,
                        0.091,
                    );
                }
            } else {
                for (let i = 0; i < 2; i++) {
                    const x = 9.696 + i * 4.435;
                    buildCargoDoor(builder, x, 0.076, 2.731, 0.331, 2.711);
                    buildStoop(builder, x, 0.061, 2.782, 0.327, 2, 0.157, 1.612, false);
                }
            }
        });
    }

    for (let i = 0; i < 4; i++) {
        const x = -14.324 + 9.477 * i;
        builder.box(builder.metal, 0x8c_81_70, x, 10.736, -9.244, 3.278, 1.338, 2.768);

        for (let j = 0; j < 2; j++) {
            builder.drum(builder.metal, slate, x - 0.724 + j * 1.443, 11.423, -9.194, 0.606, 0.191);
        }
    }
};

const lightboxes = (builder, show) => {
    for (const [x, z, r, i] of [
        [-13.959, 20.746, 0.147, 14],
        [16.517, 21.417, -0.29, 11],
    ]) {
        builder.pose(x, 0, z, r, () => {
            builder.box(builder.metal, slate, 0, 1.31, 0, 1.337, 2.658, 0.846);
            builder.box(builder.metal, ink, 0, 2.683, 0, 1.414, 0.119, 0.982);

            for (const a of [0, PI]) {
                builder.pose(0, 0, 0, a, () => {
                    show(i, 0, 2.272, 0.485, 1.261, 0.488);
                    builder.box(builder.metal, 0x29_65_80, 0, 1.129, 0.443, 1.222, 1.718, 0.066);
                    builder.orb(builder.matte, ivory, 0, 1.462, 0.508, 0.419, 0.43, 0.037, 17);
                    builder.box(builder.metal, 0x36_56_79, 0, 1.502, 0.574, 0.371, 0.086, 0.057);
                    builder.box(builder.metal, 0x36_56_79, 0, 1.502, 0.567, 0.086, 0.379, 0.058);

                    for (let j = 0; j < 4; j++) {
                        builder.box(
                            builder.matte,
                            light,
                            0,
                            0.98 - j * 0.089,
                            0.52,
                            0.945 - j * 0.104,
                            0.027,
                            0.039,
                        );
                    }
                });
            }
        });
    }
};

export const buildSaturnCentre = builder => {
    const show = buildStoreStrips(builder, 'saturn', types);
    sides(builder, show);
    ledge(builder);
    glass(builder);
    lettering(builder, show);
    stairway(builder);
    lightboxes(builder, show);
};

export const buildSaturnAnnex = builder => {
    builder.box(builder.concrete, 0xa9_a8_9f, 0, 2.817, 0, 28.434, 7.143, 13.553);
    builder.box(builder.metal, slate, 0, 6.535, 0, 28.681, 0.291, 13.757);

    for (const j of [0, 1, 2, 3]) {
        builder.pose(0, 0, 0, PI * 0.5 * j, () => {
            const w = j % 2 ? 13.595 : 28.49,
                z = j % 2 ? 14.23 : 6.797;

            builder.box(builder.concrete, 0x57_ab_a1, 0, 1.231, z, w, 3.664, 0.073);
            builder.box(builder.concrete, 0x87_76_66, 0, 3.054, z, w + 0.482, 0.176, 0.387);

            for (let i = 1; i < (j % 2 ? 3 : 6); i++) {
                const x = -w * 0.5 + i * 4.639;

                if (j === 0 && i !== 1) {
                    continue;
                }

                buildCargoDoor(builder, x, z + 0.116, 2.831, 0.057, 2.634, 0x54_7b_7d, false);

                builder.box(
                    builder.metal,
                    0xd1_ad_46,
                    x - 0.416,
                    1.596,
                    z + 0.228,
                    0.242,
                    0.292,
                    0.041,
                );
            }
        });
    }
};
