import {ellipse, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {pointLogo, PINE} from '../../../../../city/shops/fast-food.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';
import {buildGardenTable, buildFlowerPot} from '../../../../../city/shops/summer-terrace.js';

const iron = 0x38_40_43;
const steel = 0xb1_b5_b4;
const white = 0xf3_ef_e4;
const gray = 0xa9_a6_a4;

const signs = [
    'fixGreen',
    ['КАМКОМБАНК', '272836', 'ffffff'],
    ['МОНОЛИТ  ТУР', '225ca7', 'ffcf16'],
    ['АРМОНИЯ', '3056aa', 'ffffff', 'СТОМАТОЛОГИЧЕСКАЯ КЛИНИКА', 'bold 83px Georgia'],
    ['Г Е Р А', '393334', 'f5f2e7', 'СТУДИЯ  КРАСОТЫ', 'bold 86px Georgia'],
    ['СТАТУС', 'd2c8bc', '26211e', 'ДЕЛОВОЙ  ЦЕНТР'],
    ['ЭКСПРЕСС', '29392d', 'f5f5ec'],
    ['Кафе', '834125', 'fff5f1', '', 'italic bold 102px Georgia'],
    ['ЭКСПРЕСС ЛАБОРАТОРИЯ »»', 'bf2232', 'ffffff', 'АНАЛИЗЫ • КЛИНИКА ЗДОРОВЬЕ'],
    ['МЯТА  LOUNGE', '1d2634', 'f0f3ea', '6 ЭТАЖ'],
    ['ВТБ  БАНК', '122e64', 'ffffff'],
    ['СБЕР', 'f1f3eb', '238b39'],
    ['ЗДОРОВЬЕ', 'f4f3e7', '008764', 'КЛИНИКА'],
    ['УЗИ 4D', 'bd2130', 'fff4ee', '', 'italic bold 85px Georgia'],
    ['ЭКГ    ТЕРАПЕВТ    ЛОР', 'c82638', 'fff9e7', 'ПЕДИАТР • ДЕТСКИЕ ВРАЧИ'],
    ['СИТИЛАБ', 'eef4f7', '3b67ab'],
    ['Я Маркет', '2a3036', 'fff8ef'],
    ['АВГУСТ-РАШТ', 'd1d1d5', 'bb1932', 'ОДЕЖДА  И  ОБУВЬ'],
    'ozon',
];

const span = (builder, left, right, draw) => {
    const [x, z] = left,
        [u, v] = right,
        l = Math.hypot(u - x, v - z);

    builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => draw(l));
};

const columns = (builder, line, h = 3.817) => {
    for (const [x, z] of line) {
        builder.box(builder.metal, 0xb7_b9_b8, x, h * 0.5 + 0.314, z, 0.582, h - 0.536, 0.521);
        builder.box(builder.metal, iron, x, 0.764, z, 0.591, 0.158, 0.538);
        builder.box(builder.metal, steel, x, 3.669, z, 0.663, 0.223, 0.638);
    }
};

const railing = builder => {
    const {metal, rod, line} = builder;

    const path = [
        [-8.597, 6.392],
        [-7.564, 7.845],
        [-6.181, 9.112],
        [-4.155, 10.168],
        [-1.668, 11.081],
        [0.932, 11.721],
        [2.538, 12.021],
        [2.538, 13.413],
    ];

    builder.level(236);

    for (const [x, z] of path) {
        rod(metal, steel, [x, 0.75, z], [x, 1.882, z], 0.063, 0.063, 7);
    }

    for (const d of [1.124, 1.426, 1.884]) {
        line(
            metal,
            steel,
            path.map(([x, z]) => [x, d, z]),
            0.048,
            0.05,
            7,
        );
    }

    builder.level();
};

// a shallow ramp along the garden tables connects to the lower landing on the right
const alt = i => 0.835 - 0.884 * i;

const track = i => [10.12 + 12.113 * i, alt(i), 12.98 - 1.544 * i];

const ramp = builder => {
    const {box, metal, matte, granite, line, rod} = builder;

    for (let i = 0; i < 6; i++) {
        const [x, h, z] = track((i + 0.5) / 6);
        box(granite, 0x87_82_7e, x, h * 0.5 - 0.219, z, 2.079, h + 0.276, 1.804, -0.127);
    }

    const [cx, cy, cz] = track(0.5);
    box(matte, 0xa8_a3_9c, cx, cy - 0.068, cz, 12.303, 0.135, 1.843, -0.127, 0, -0.0722);
    builder.level(215);

    for (const s of [-1, 1]) {
        const pt = (i, d) => {
            const [x, h, z] = track(i);
            return [x + 0.11 * s, h + d, z + s * 0.838];
        };

        for (const d of [0.069, 0.521, 0.836, 1.009]) {
            line(metal, steel, [pt(0, d), pt(1, d)], 0.054, 0.054, 7);
        }

        for (let i = 0; i <= 7; i++) {
            rod(metal, steel, pt(i / 7, -0.071), pt(i / 7, 1.012), 0.065, 0.065, 7);
        }
    }

    builder.level();
};

const canopy = (builder, tag, edge, inner) => {
    const {box, metal, matte, rod, light, lamp} = builder;
    const upper = edge.map(([x, z]) => [x, 4.87, z]);
    const lower = inner.map(([x, z]) => [x, 5.384, z]);
    builder.skin(builder.glass, 0xb7_cf_db, [upper, lower]);
    builder.line(metal, steel, upper, 0.122);
    builder.line(metal, iron, lower, 0.132);

    for (let i = 0; i < edge.length; i++) {
        rod(metal, steel, upper[i], lower[i], 0.115, 0.143);

        if (i === edge.length - 1) {
            continue;
        }

        span(builder, edge[i], edge[i + 1], w => {
            let boxColor;

            if (i < 10) {
                boxColor = 0x55_58_5d;
            } else {
                boxColor = i === 10 ? 0xc1_bc_b2 : 0x49_39_35;
            }

            box(metal, boxColor, 0, 4.228, -0.159, w + 0.077, 1.062, 0.45);

            box(metal, steel, 0, 3.661, -0.182, w + 0.021, 0.148, 0.611);

            if (i === 10) {
                box(metal, PINE, 0, 4.228, 0.091, 1.309, 0.962, 0.072);
                pointLogo(builder, 0, 4.228, 0.213, 0.831);
            }

            builder.level(295);

            if (i > 10 && i !== 13) {
                for (let k = 0; k < 8; k++) {
                    box(
                        matte,
                        k % 2 ? 0xa5_74_4f : 0xb9_8c_63,
                        0,
                        3.773 + k * 0.132,
                        0.122,
                        w + 0.048,
                        0.085,
                        0.115,
                    );
                }
            }

            const n = Math.ceil(w / 2.5);

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);
                builder.drum(metal, iron, x, 3.572, -0.278, 0.147, 0.053, 0.147, 8);
                builder.drum(lamp, light(0xff_ef_d6), x, 3.537, -0.278, 0.097, 0.022, 0.097, 8);
            }

            builder.level();
        });
    }

    for (const [i, l, r] of [
        [0, 1, 3],
        [1, 3, 5],
        [2, 5, 6],
        [3, 6, 8],
        [4, 8, 10],
    ]) {
        const sl = edge
            .slice(l, r + 1)
            .map(([x, z]) => [6.671 + (x - 6.671) * 1.012, 3.945 + (z - 3.945) * 1.025]);

        tag.curve(i, sl, 4.232, 0.975);
    }

    buildChannelLetters(builder, 'ВКУСНО', 26.14, 4.216, 9.801, 3.114, 0.488, white, iron, 0.108);
    builder.box(lamp, light(white), 28.161, 4.216, 9.867, 0.637, 0.079, 0.03);
    buildChannelLetters(builder, 'И ТОЧКА', 30.761, 4.216, 9.801, 4.118, 0.488, white, iron, 0.108);
};

const restaurant = (builder, tag) => {
    const {box, metal, matte, light, pose} = builder;

    span(builder, [19.041, 7.035], [23.365, 8.225], l => {
        box(matte, 0x33_37_39, 0, 2.193, -0.17, l, 5.442, 0.319);

        buildShopBay(builder, 0, 0.01, l, 0.806, 2.982, {
            id: 0,
            n: 3,
            frame: steel,
            tint: 0xaf_cd_d4,
            sill: 0.461,
        });
    });

    box(matte, 0x30_36_36, 29.418, 2.135, 8.124, 12.569, 5.572, 0.219);
    box(builder.granite, 0x92_89_87, 29.403, 0.473, 8.406, 12.569, 2.051, 0.487);

    buildShopBay(builder, 29.43, 8.449, 12.303, 1.401, 2.401, {
        n: 8,
        id: 0,
        frame: steel,
        sill: 0.068,
        transom: 1.75,
        tint: 0xc2_cb_cd,
    });

    for (const x of [23.234, 35.696]) {
        box(metal, 0xd1_c9_bd, x, 2.24, 8.448, 0.354, 4.714, 0.478);
    }

    for (let i = 0; i < 2; i++) {
        box(metal, 0x8b_85_7f, 29.491, 0.514 + i * 0.52, 8.657, 12.224, 0.022, 0.02);
    }

    for (let i = 0; i < 13; i++) {
        box(metal, 0x8b_85_7f, 23.61 + i * 0.969, 0.643, 8.656, 0.021, 1.502, 0.021);
    }

    // express window and its dedicated stair
    pose(39.492, 0, 9.816, 0.451, () => {
        box(metal, PINE, 0, 1.989, -0.143, 8.594, 5.43, 0.414);

        buildShopBay(builder, -0.084, 0.111, 3.664, 1.599, 1.322, {
            n: 3,
            id: 11,
            sill: 0.03,
            transom: 1.68,
            frame: steel,
        });

        for (const s of [-1, 1]) {
            box(metal, white, s * 2.911, 2.402, 0.419, 1.341, 3.278, 1.167);
            box(metal, white, s * 3.856, 2.219, 0.196, 0.865, 4.857, 1.136);
        }

        box(metal, white, 0, 3.701, 0.437, 5.211, 0.259, 1.425);
        tag(6, 0, 3.181, 0.217, 2.724, 0.36);
        pointLogo(builder, -1.815, 3.172, 0.237, 0.424);
        builder.panel(builder.letters('24'), light(white), 1.732, 3.183, 0.199, 0.462, 0.442);

        for (const s of [-1, 0, 1]) {
            box(builder.lamp, light(0xff_eb_b2), s * 1.288, 3.546, 0.844, 0.849, 0.026, 0.057);
        }

        box(builder.granite, 0x91_8b_84, 0, 0.251, 0.973, 7.593, 1.261, 1.866);

        for (let i = 0; i < 6; i++) {
            box(builder.granite, gray, 0, 0.785 - i * 0.155, 1.934 + i * 0.341, 4.481, 0.19, 0.375);
        }

        for (const s of [-1, 1]) {
            const x = s * 2.167;

            builder.line(
                metal,
                steel,
                [
                    [x, 1.857, 0.807],
                    [x, 1.857, 1.9],
                    [x, 0.964, 3.809],
                ],
                0.076,
                0.076,
                8,
            );

            for (const [v, h] of [
                [0.829, 0.847],
                [1.812, 0.841],
                [2.938, 0.376],
                [3.776, 0.014],
            ]) {
                box(metal, steel, x, h + 0.471, v, 0.062, 1.059, 0.063);
            }
        }
    });
};

const projection = (builder, tag) => {
    const {box, metal, lamp, light} = builder;

    // double-sided blade up against the eastern pilaster
    builder.pose(43.741, 0, 13.416, 0.61, () => {
        box(metal, iron, 0, 7.823, 0.361, 0.237, 3.966, 1.713);

        for (const dy of [-1.63, 1.62]) {
            box(metal, steel, 0, 7.827 + dy, -0.761, 0.139, 0.111, 1.114);
        }

        for (const s of [-1, 1]) {
            builder.pose(0, 0, 0.359, s * Math.PI * 0.5, () => {
                box(metal, PINE, 0, 9.122, 0.151, 1.675, 1.309, 0.065);
                pointLogo(builder, 0, 9.103, 0.252, 1.021);
                tag(7, 0, 7.839, 0.215, 1.649, 1.099, 0.088);

                builder.panel(
                    builder.letters('ЭКСПРЕСС'),
                    light(0xfa_fa_e8),
                    0,
                    6.972,
                    0.16,
                    1.473,
                    0.282,
                );

                builder.panel(
                    builder.letters('24'),
                    light(0xff_e6_cd),
                    0,
                    6.467,
                    0.163,
                    0.511,
                    0.428,
                );

                box(lamp, light(white), 0, 7.222, 0.158, 1.67, 0.04, 0.031);
            });
        }
    });
};

export const buildStatusPorch = (builder, steps) => {
    const tag = buildStoreStrips(builder, 'status-portico', signs);
    const {box, metal, matte} = builder;

    const edge = [
        ...ellipse(6.671, 3.945, 16.462, 8.56, Math.PI - 0.133, 0.122, 16).slice(0, 13),
        [20.411, 9.961],
        [23.237, 9.55],
        [34.961, 9.55],
        [37.869, 10.223],
        [42.89, 12.964],
        [44.364, 13.133],
    ];

    const inner = [
        ...ellipse(6.671, 3.245, 14.01, 6.25, Math.PI - 0.157, 1.001, 12).slice(0, 12),
        [16.674, 7.462],
        [19.738, 6.753],
        [23.343, 6.114],
        [34.843, 6.973],
        [37.477, 7.718],
        [42.611, 10.478],
        [44.177, 12.812],
    ];

    const rail = [
        [-8.812, 4.659],
        [-7.131, 6.616],
        [-4.981, 7.793],
        [-1.361, 8.956],
        [2.756, 9.395],
        [10.297, 9.395],
        [15.274, 8.271],
        [19.041, 7.035],
    ];

    buildGlassRoof(
        builder,
        [
            ...rail,
            [23.365, 8.225],
            [35.598, 8.225],
            [43.864, 12.042],
            [43.168, 7.324],
            [28.467, 2.964],
            [-7.684, 2.67],
        ],
        4.882,
    );

    buildGlassRoof(
        builder,
        [...edge.slice(0, 13), [21.282, 9.737], [22.438, 8.081], [18.404, 5.931], [-7.529, 3.614]],
        0.842,
        1.372,
        0x94_8b_82,
        0xb4_af_a8,
    );

    for (let i = 1; i < rail.length; i++) {
        span(builder, rail[i - 1], rail[i], w => {
            const door = i === 5;
            box(matte, 0x30_32_35, 0, 2.265, -0.149, w + 0.077, 5.152, 0.289);

            buildShopBay(builder, 0, 0.014, w, 0.814, 3.012, {
                id: i >= 5 ? 11 : 7,
                n: door ? 7 : Math.round(w / 1.316),
                sill: door ? 0.041 : 0.229,
                frame: steel,
                door: door ? 3 : -1,
                leaves: 2,
                transom: 2.319,
            });

            if (door) {
                tag(5, -2.628, 1.942, 0.206, 1.372, 0.608);

                for (let j = 0; j < 4; j++) {
                    box(metal, white, -2.634, 1.421 - 0.111 * j, 0.182, 1.245, 0.084, 0.085);
                }

                for (const x of [-0.087, 0.995]) {
                    box(metal, iron, x, 2.711, 0.189, 0.035, 1.54, 0.088);
                }
            }
        });
    }

    canopy(builder, tag, edge, inner);

    columns(builder, [
        [-6.098, 8.431],
        [-1.63, 10.598],
        [2.042, 11.291],
        [10.182, 11.491],
        [15.266, 10.715],
        [19.979, 9.39],
    ]);

    restaurant(builder, tag);
    projection(builder, tag);
    steps(builder, 6.283, 11.879, 7.491, 0.841, [2.748, 9.863]);
    ramp(builder);
    railing(builder);

    for (const u of [-0.271, 12.055, 14.818, 17.832]) {
        let z;

        if (u < 3) {
            z = 10.146;
        } else if (u < 13) {
            z = 10.774;
        } else {
            z = u < 16 ? 9.806 : 8.804;
        }

        buildGardenTable(builder, u, z, 0.85, {tone: iron, seat: 0xb7_8a_60, at: -0.183});
    }

    for (const u of [2.335, 6.34, 10.104]) {
        buildFlowerPot(builder, u, 13.134, 0.853, 0, 1.01, 0x68_50_39);
        buildFlowerPot(builder, u, 14.774, 0.268, 0, 0.941, 0x74_5a_41);
        buildFlowerPot(builder, u, 15.322, -0.01, 0, 0.962, 0x83_62_4a);
    }

    builder.level(136);
    buildShowcase(builder, 8, 2.111, 2.448, 11.589, 0.521, 1.516);
    buildShowcase(builder, 10, 10.172, 2.329, 11.799, 0.483, 1.224);
    builder.level();
    tag(8, 54.321, 4.194, 12.833, 7.937, 1.011, 0.534);
    return tag;
};

export const buildStatusClinicEntrance = (builder, tag) => {
    const {box, metal, matte, light} = builder;

    // the side laboratory entrance is around the corner, facing the service court
    span(builder, [56.998, 10.792], [43.927, -3.884], w => {
        const tint = 0xbf_25_32;

        for (const s of [-1, 1]) {
            box(metal, gray, s * (w * 0.5 - 0.203), 2.153, 0.98, 0.431, 4.93, 0.783);
        }

        box(matte, 0xb3_ad_a1, 0, 2.241, 0.573, w, 5.372, 1.158);
        box(builder.granite, 0x92_89_81, 0, 0.026, 1.151, w, 1.681, 0.396);

        for (const x of [-6.592, -4.372, -0.516, 1.679, 5.737, 7.741]) {
            buildShopBay(builder, x, 1.176, 1.311, 0.821, 2.762, {
                n: 2,
                frame: steel,
                id: 7,
                sill: 0.618,
                transom: 2.886,
            });
        }

        buildShopBay(builder, 3.679, 1.184, 2.038, 0.712, 2.579, {
            n: 2,
            id: 5,
            frame: white,
            sill: 0.03,
            door: 0,
            leaves: 2,
        });

        box(metal, tint, 0, 4.056, 1.357, w, 1.005, 1.072);
        tag(14, -2.884, 4.046, 1.925, 12.679, 0.919);
        tag(13, 5.832, 4.052, 1.939, 4.543, 0.891);
        tag(12, 5.824, 5.029, 1.717, 4.034, 0.96);
        box(metal, tint, 6.214, 2.291, 1.28, 0.678, 1.059, 0.294);
        tag(12, 6.214, 2.349, 1.459, 0.632, 0.478);

        buildChannelLetters(
            builder,
            'АНАЛИЗЫ',
            -1.339,
            4.896,
            1.611,
            4.169,
            0.617,
            0xdf_31_38,
            0x81_20_1d,
            0.104,
        );

        for (const x of [-6, -2, 2, 6]) {
            box(builder.lamp, light(0xff_e8_c1), x, 3.539, 1.623, 1.731, 0.041, 0.093);
        }

        box(builder.granite, 0x83_7c_76, 3.629, 0.193, 1.871, 4.917, 1.031, 1.457);

        for (let i = 0; i < 4; i++) {
            box(
                builder.granite,
                gray,
                3.637,
                0.614 - 0.168 * i,
                2.678 + i * 0.341,
                4.911,
                0.176,
                0.372,
            );
        }

        for (const x of [1.315, 5.959]) {
            builder.line(
                metal,
                steel,
                [
                    [x, 0.692, 1.569],
                    [x, 1.636, 1.569],
                    [x, 1.636, 2.498],
                    [x, 1.036, 3.82],
                    [x, 0.055, 3.82],
                ],
                0.059,
                0.059,
                8,
            );
        }
    });
};

export const buildStatusWestArcade = (builder, tag, steps) => {
    const {box, metal, matte} = builder;
    box(matte, 0x93_95_98, -45.758, 2.173, 13.418, 25.376, 5.741, 0.854);
    box(metal, 0x40_56_87, -45.87, 4.286, 14.488, 25.244, 1.128, 1.498);

    for (const [x, w, id, s] of [
        [-55.421, 6.12, 12, 7],
        [-47.989, 8.739, 15, 6],
        [-38.561, 10.031, 9, 11],
    ]) {
        const n = Math.round(w / 1.396);

        buildShopBay(builder, x, 13.957, w, 0.756, 2.973, {
            id: s,
            n,
            transom: 2.409,
            sill: 0.051,
            door: 1,
            leaves: 2,
            frame: steel,
        });

        tag(id, x, 4.284, 15.284, w - 0.031, 0.98);
        box(metal, steel, x - w * 0.5, 2.231, 14.49, 0.517, 3.124, 0.73);
    }

    steps(builder, -45.83, 13.913, 25.104, 0.748, [-57.991, -52.073, -43.403, -37.624, -33.655]);

    for (const [x, z, a, l, id] of [
        [-23.431, 9.223, -0.721, 12.916, 11],
        [-15.744, 3.329, -0.012, 4.27, 10],
    ]) {
        builder.pose(x, 0, z, a, () => {
            box(builder.granite, 0xbf_b8_ab, 0, 0.018, -0.133, l, 1.49, 0.524);

            buildShopBay(builder, 0, 0.129, l, 0.592, 3.452, {
                id: 7,
                n: Math.round(l / 1.11),
                transom: 2.362,
                sill: 0.071,
                door: l > 9 ? 4 : 1,
                leaves: 2,
                frame: steel,
            });

            tag(id, -0.161, 3.615, 0.419, l > 9 ? 3.691 : 3.433, 0.71);
        });
    }

    steps(builder, -15.78, 3.691, 4.181, 0.571, [-17.77, -13.789]);

    span(builder, [-26.314, 13.987], [-13.955, 9.978], l => {
        box(metal, 0xae_a7_a2, 0, 0.988, -0.273, l, 2.834, 0.614);

        buildShopBay(builder, 0, 0.091, l - 0.191, 0.008, 1.785, {
            id: 5,
            n: 7,
            frame: steel,
            transom: 1.886,
        });

        tag(16, -4.65, 2.082, 0.159, 2.747, 0.504);
        tag(17, -0.109, 2.361, 0.161, 6.223, 0.596);
        tag(18, 4.625, 2.058, 0.16, 2.716, 0.517);
    });
};
