import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {random as seeded} from '../../../../core/planar.js';

const {PI} = Math;
const lead = 0x32_38_37;
const stone = 0xaf_af_a9;
const iron = 0x6a_74_78;
const white = 0xe7_e6_df;
const blue = 0x16_3f_89;
const navy = 0x1b_35_60;
const cloud = 0xaa_c0_d2;
const slate = 0x48_67_7f;
const teal = 0x56_8b_9b;

const title = [
    ['ВКУСВИЛЛ', '183472', '65ba41', 'МАГАЗИН ПРОДУКТОВ У ДОМА'],
    ['ОДЕЖДА И ОБУВЬ', '183472', 'f7bd4c', 'ДЛЯ ВСЕЙ СЕМЬИ'],
    ['ЗДОРОВ.РУ', '647890', '95e64e', 'АПТЕКА'],
    ['ФОТОСМАРТ', '7e2936', 'eee0dc', 'ВСЕ ВИДЫ ФОТОУСЛУГ'],
    ['Ж/Д и АВИАКАССА', '236582', 'fffaf1'],
    ['МЕХОВОЕ АТЕЛЬЕ', '1477aa', 'fffdf3', '', '500 86px Arial'],
    ['WILDBERRIES', 'c9cdcc', 'a92c65'],
    ['Яндекс Маркет', '213445', 'fffefc', 'ПУНКТ ВЫДАЧИ'],
    ['OZON', '213445', 'fffefc', '', 'bold 94px Arial'],
    ['Avito', '213445', 'fffefc'],
    ['САЛОН АКВАРИУМОВ', '465f75', 'efc383'],
    ['АПТЕКА ЗДОРОВ.РУ', '779734', 'ffffef'],
    ['ПЕКАРНЯ', '183472', 'ffeacc', '', '500 91px Arial'],
];

const bakery = (builder, tag) => {
    const {box, metal, lamp, light} = builder;

    // a lower band of blue glass runs from the bakery to the pharmacy entrance
    builder.pose(6.215, 0, -12.742, PI, () => {
        buildCladdingSheets(builder, blue, 0, 0.643, 21.169, 3.257, 1.027, 1.457, 1.012, navy);
        box(metal, 0xd7_d1_c5, 0, 3.286, 0.26, 21.176, 0.131, 1.162);

        for (const i of [-1, 0, 1]) {
            const x = i * 6.939;

            let selectedId;

            if (i < 0) {
                selectedId = 27;
            } else {
                selectedId = i ? 3 : 4;
            }

            buildShopBay(builder, x, 0.124, 6.675, 0.041, 3.245, {
                n: 7,
                door: i > 0 ? 5 : 1,
                id: selectedId,
                sill: 0.211,
                frame: stone,
            });

            let signId;

            if (i === -1) {
                signId = 1;
            } else {
                signId = i ? 0 : 12;
            }

            tag(signId, x, 3.821, 0.679, 6.198, 0.841);
            box(lamp, light(0xff_f1_d4), x, 3.203, 0.461, 1.019, 0.051, 0.172);

            for (const k of [-1, 1]) {
                box(metal, blue, x + k * 3.427, 1.586, 0.24, 0.207, 3.512, 0.702);
            }
        }

        for (const x of [-10.289, 10.324]) {
            box(metal, blue, x, 1.973, 0.486, 0.512, 4.561, 0.572);
        }
    });

    builder.pose(16.731, 0, -9.873, -PI * 0.5, () => {
        box(metal, blue, 0, 3.819, 0.263, 6.351, 1.079, 1.021);

        buildShopBay(builder, 0, 0.072, 5.697, 0.023, 3.213, {
            n: 5,
            door: 2,
            id: 4,
            frame: slate,
            sill: 0.198,
        });

        buildChannelLetters(
            builder,
            'ПЕКАРНЯ',
            -0.667,
            3.809,
            0.809,
            3.892,
            0.497,
            0xff_fc_f6,
            navy,
            0.072,
        );

        box(metal, blue, -2.883, 1.667, 0.374, 0.427, 3.935, 0.658);
        builder.level(186);

        for (let i = 0; i < 16; i++) {
            const a = (i * PI) / 8;

            box(
                metal,
                white,
                2.211 + 0.374 * Math.cos(a),
                3.832 + 0.374 * Math.sin(a),
                0.842,
                0.176,
                0.039,
                0.063,
                0,
                0,
                a + PI * 0.5,
            );
        }

        builder.panel(builder.letters('ХЛЕБ'), 0xff_fb_ef, 2.211, 3.831, 0.858, 0.561, 0.266);
        builder.level(0);
    });
};

const pharmacy = (builder, tag) => {
    const {box, metal, matte, level, rod} = builder;

    builder.pose(-6.793, 0, -12.722, PI, () => {
        buildShopBay(builder, 0.126, 0.05, 3.884, 0.824, 2.964, {
            n: 3,
            id: 2,
            sill: 0.327,
            door: 1,
            frame: stone,
        });

        box(metal, slate, 0, 3.761, 0.246, 6.093, 1.071, 0.653);
        tag(2, 0, 3.754, 0.584, 5.241, 0.726);
        box(metal, blue, -2.61, 1.589, 0.976, 0.517, 3.847, 2.272);
        box(metal, blue, 0, 3.348, 1.414, 5.517, 0.255, 2.534);

        for (let i = 0; i < 5; i++) {
            const v = 0.428 + i * 0.341;

            box(
                builder.concrete,
                stone,
                -0.753,
                0.234 - i * 0.076,
                v,
                2.213,
                1.031 - i * 0.155,
                0.363,
            );

            box(
                matte,
                i ? iron : 0xe9_a3_3b,
                -0.753,
                0.706 - i * 0.154,
                v + 0.183,
                2.187,
                0.054,
                0.047,
            );
        }

        const l = 7.226;
        box(builder.concrete, stone, 1.268, 0.372, l * 0.5 + 0.193, 1.631, 0.263, l, 0, 0.112);
        level(181);

        for (const x of [0.465, 2.074]) {
            for (let j = 0; j <= 4; j++) {
                const z = 1.773 * j + 0.33;
                rod(metal, iron, [x, 0.841 - j * 0.204, z], [x, 1.812 - j * 0.204, z], 0.05);
            }

            for (const h of [1.804, 1.445]) {
                rod(metal, iron, [x, h, 0.33], [x, h - 0.816, 7.423], 0.05);
            }
        }

        level(0);
    });
};

const aquariums = builder => {
    const {box, metal, lamp} = builder;

    const tank = builder.graphic(
        'fish-on-isaeva',
        864,
        256,
        (ctx, w, h) => {
            const random = seeded(2548);
            const water = ctx.createLinearGradient(0, 0, 0, h);
            water.addColorStop(0, '#62b6bb');
            water.addColorStop(0.21, '#255871');
            water.addColorStop(0.76, '#0c3045');
            water.addColorStop(1, '#21342b');
            ctx.fillStyle = water;
            ctx.fillRect(0, 0, w, h);

            for (let i = 0; i < 32; i++) {
                const x = random() * w;
                ctx.fillStyle = 'rgba(141,248,255,.064)';
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x + random() * 54, 0);
                ctx.lineTo(x + 168, 247);
                ctx.fill();
            }

            for (let j = 0; j < 16; j++) {
                const x = random() * w,
                    y = h * (1 - random() * 0.159);

                for (let i = 0; i < 17; i++) {
                    const a = random() * 126 - 63,
                        b = random() * 137;

                    ctx.fillStyle = [
                        '#34715e',
                        '#538235',
                        '#15444b',
                        '#1d694d',
                        '#75a43c',
                        '#356c40',
                    ][Math.floor(random() * 6)];

                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.quadraticCurveTo(x + a * 1.126 - 25, y - b * 0.673, x + a, y - b);
                    ctx.quadraticCurveTo(x + a * 0.512 + 19, y - b * 0.44, x, y);
                    ctx.fill();
                }
            }

            for (let j = 0; j < 510; j++) {
                ctx.fillStyle = ['#807259', '#594f3e', '#49674b', '#898578'][j % 4];
                ctx.beginPath();

                ctx.ellipse(
                    random() * w,
                    h - 36 * random(),
                    random() * 15 + 2,
                    random() * 7 + 4,
                    random(),
                    0,
                    PI * 2,
                );

                ctx.fill();
            }

            for (let j = 0; j < 19; j++) {
                const x = 18 + random() * (w - 36),
                    y = 33 + random() * 141;

                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(0.69 * random() - 0.345);
                const s = 0.45 + 0.65 * random();
                ctx.scale(j % 3 ? -s : s, s);
                const shade = ctx.createLinearGradient(0, -12, 0, 12);
                shade.addColorStop(0, j % 4 ? '#ff8b18' : '#1daedf');
                shade.addColorStop(1, '#ffecbc');
                ctx.fillStyle = shade;
                ctx.beginPath();
                ctx.moveTo(12, 0);
                ctx.lineTo(31, -13);
                ctx.lineTo(27, 0);
                ctx.lineTo(31, 13);
                ctx.closePath();
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(0, 0, 19, 10.6, 0, 0, PI * 2);
                ctx.fill();
                ctx.fillStyle = '#19242c';
                ctx.beginPath();
                ctx.arc(-11, -1, 2.788, 0, PI * 2);
                ctx.fill();
                ctx.restore();
            }

            ctx.strokeStyle = 'rgba(232,246,255,.65)';
            ctx.lineWidth = 1.6;

            for (let i = 0; i < 60; i++) {
                ctx.beginPath();

                ctx.arc(
                    117 + 621 * (i % 2) + Math.sin(i) * 10,
                    random() * 212,
                    random() * 3 + 0.6,
                    0,
                    PI * 2,
                );

                ctx.stroke();
            }
        },
        true,
    );

    builder.level(138);

    for (const [x, y] of [
        [-6.121, 1.565],
        [-1.402, 1.444],
    ]) {
        box(metal, 0x26_38_39, x, y - 0.654, 0.19, 2.206, 0.53, 0.112);
        builder.panel(tank, 0xe7_fb_ff, x, y, 0.197, 2.204, 0.839);

        for (const s of [-1, 1]) {
            box(metal, lead, x, y + 0.409 * s, 0.217, 2.245, 0.062, 0.083);
            box(metal, white, x + s * 1.092, y, 0.233, 0.051, 0.886, 0.088);
        }

        box(lamp, builder.light(0xbf_ef_eb), x, y + 0.373, 0.213, 2.082, 0.025, 0.054);
    }

    builder.level(0);
};

const mainHall = (builder, tag) => {
    const {box, metal, concrete, rod, level} = builder;

    builder.pose(16.708, 0, -6.812, -PI * 0.5, () => {
        box(builder.concrete, cloud, -3.813, 1.887, 0, 7.644, 4.365, 0.143);

        buildShopBay(builder, -3.797, 0.125, 7.116, 0.318, 3.184, {
            n: 6,
            id: 0,
            frame: white,
            sill: 0.424,
            transom: 2.542,
        });

        aquariums(builder);

        buildChannelLetters(
            builder,
            'ПИРАНЬЯ',
            -3.855,
            4.22,
            0.236,
            5.417,
            0.633,
            0xe6_8c_37,
            0x74_3c_26,
            0.132,
        );

        tag(10, -3.927, 3.617, 0.245, 4.941, 0.337);

        for (const s of [-1, 1]) {
            box(
                metal,
                0x94_31_24,
                -3.824 + s * 3.072,
                4.096,
                0.244,
                0.911,
                0.073,
                0.133,
                0,
                0,
                s * 0.422,
            );
        }

        buildShopBay(builder, -6.61, 0.192, 12.997, 4.981, 2.131, {
            n: 12,
            frame: white,
            sill: 0.162,
            transom: 2.431,
            id: 15,
            tint: 0xd9_d3_c8,
        });

        buildCladdingSheets(
            builder,
            0x26_3e_52,
            -6.611,
            0.297,
            13.512,
            7.211,
            1.027,
            1.348,
            1,
            slate,
        );

        for (const [k, x, w] of [
            [8, -2.436, 3.716],
            [7, -7.062, 4.724],
            [9, -11.451, 2.371],
        ]) {
            tag(k, x, 7.739, 0.331, w, 0.769);
        }

        buildCladdingSheets(builder, slate, -13.513, 0.057, 1.179, 4.279, 3.811, 0.89, 1.165);

        for (const [u, c] of [
            [0.271, 0xea_29_66],
            [-4.473, 0xfa_cb_1c],
            [-9.929, 0x1c_9a_eb],
        ]) {
            box(metal, c, u, 7.769, 0.375, 0.416, 0.493, 0.122);
        }
    });

    // the returns of the stair project beyond the narrow display windows
    builder.pose(21.972, 0, 9.841, -PI * 0.5, () => {
        const w = 5.732;
        buildCladdingSheets(builder, slate, 0, 0.115, w, 0.667, 7.549, 1.37, 1.354);

        builder.pose(2.89, 0, -2.61, -PI * 0.5, () => {
            buildCladdingSheets(
                builder,
                slate,
                0,
                0,
                5.441,
                3.017,
                5.195,
                1.316,
                1.123,
                0x84_97_a3,
            );
        });

        for (const [i, t] of [6, 3, 4, 5].entries()) {
            tag(t, 0, 7.342 - 0.962 * i, 0.177, 5.385, 0.923);
        }

        box(metal, slate, 0, 0.222, 0.074, w, 0.933, 0.156);
        addAddressPlate(builder, 'улица Исаева', '2А', 0.617, 3.215, 0.331);

        for (let i = 0; i < 3; i++) {
            box(metal, i ? blue : white, 0.371, 2.781 - i * 0.222, 0.172, 1.017, 0.178, 0.117);
        }
    });

    builder.pose(19.687, 0, 4.034, -PI * 0.5, () => {
        buildShopBay(builder, 0, 0.136, 5.819, 0.668, 3.349, {
            n: 6,
            id: 10,
            door: 2,
            leaves: 2,
            frame: stone,
            transom: 2.271,
        });

        box(metal, 0xca_c9_c0, 0, 4.012, 1.476, 6.149, 0.422, 3.303);
        box(concrete, stone, 0, 0.195, 1.007, 6.172, 0.953, 2.124);

        for (let i = 0; i < 4; i++) {
            box(
                concrete,
                i % 2 ? stone : 0x93_8b_81,
                0,
                0.226 - i * 0.086,
                2.226 + 0.321 * i,
                6.132,
                0.641 - i * 0.109,
                0.339,
            );
        }

        for (const x of [-2.927, -1.056, 2.927]) {
            for (const v of [0.534, 2.071, 3.382]) {
                const y = v > 2.2 ? -0.023 : 0.698;
                rod(metal, iron, [x, y - 0.068, v], [x, y + 0.939, v], 0.045);
            }

            builder.line(
                metal,
                iron,
                [
                    [x, 1.639, 0.481],
                    [x, 1.639, 2.071],
                    [x, 0.916, 3.382],
                ],
                0.047,
            );
        }

        for (const x of [-2.871, 2.871]) {
            box(metal, white, x, 2.247, 1.986, 0.218, 3.314, 0.198);
        }

        level(180);

        for (let j = 0; j < 9; j++) {
            const x = (j - 4) * 0.697;
            box(metal, 0xaa_a7_9c, x, 3.784, 1.614, 0.027, 0.092, 2.941);
        }

        level(0);
    });
};

// blue profiled sheet roof over the back-of-house windows and the tunnel to the courtyard
const loadingWing = (builder, tag) => {
    const {box, metal, matte} = builder;

    builder.pose(-10.316, 0, 3.257, PI * 0.5 + 0.036, () => {
        box(builder.concrete, teal, 0, 1.763, -0.152, 17.716, 4.089, 0.295);

        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * 3.611;

            buildShopBay(builder, u, 0.041, 2.629, 2.505, 0.853, {
                frame: stone,
                n: 3,
                id: 10,
                sill: 0.075,
            });

            box(metal, 0x34_64_90, u, 0.465, 0.092, 0.457, 0.159, 0.124);

            if (!i) {
                buildCondenser(builder, u + 0.274, 2.459, 0.297, 0.918);
            }
        }

        tag(11, 7.233, 2.947, 0.168, 2.242, 0.736);
        box(metal, teal, 7.411, 1.026, 0.061, 1.346, 2.164, 0.108);
        box(metal, iron, 7.871, 1.186, 0.151, 0.078, 0.297, 0.086);
        box(builder.concrete, 0xb1_a5_99, 7.532, 0.043, 0.436, 1.986, 0.248, 0.972);
        box(metal, 0x1e_6b_c0, 0, 4.185, 0.31, 18.274, 0.101, 1.132, 0, 0.444);
        box(metal, 0xb7_b2_a1, 0, 3.838, 0.384, 18.114, 0.137, 0.973);
        box(metal, blue, 0, 3.953, 0.881, 18.263, 0.167, 0.171);
        builder.level(164);

        for (let i = -43; i <= 43; i++) {
            box(metal, 0x50_8a_cc, i * 0.209, 4.237, 0.309, 0.021, 0.027, 1.231, 0, 0.444);
        }

        builder.level(0);
    });

    builder.pose(5.484, 0, 12.407, 0.021, () => {
        box(matte, teal, 0, 1.895, -0.126, 32.532, 4.652, 0.257);
        box(metal, blue, 0, 4.138, 0.284, 32.747, 0.119, 0.997, 0, 0.394);

        for (const u of [-12.718, -10.07, -6.212, 1.66, 6.851, 14.517]) {
            buildShopBay(builder, u, 0.068, 1.882, 2.434, 0.92, {
                n: 2,
                id: 0,
                frame: stone,
                sill: 0.073,
            });
        }

        for (const u of [-2.848, 10.425]) {
            buildShutter(builder, u, 0.138, 2.519, 0.126, 2.744, 0x61_79_8a);
        }

        for (const u of [-15.57, -7.489, 4.352, 15.731]) {
            box(metal, stone, u, 1.885, 0.159, 0.141, 4.442, 0.141);

            if (u > 0) {
                buildCondenser(builder, u - 1.773, 2.581, 0.256);
            }
        }
    });

    box(builder.concrete, 0xa7_b0_b6, -17.31, 4.452, -9.116, 7.506, 0.348, 7.411);
    box(metal, blue, -17.226, 4.668, -9.167, 7.378, 0.112, 7.507);

    builder.pose(-18.868, 0, -9.196, PI * 0.5 + 0.397, () => {
        for (const u of [-1, 1]) {
            box(builder.concrete, iron, 0, 1.851, u * 1.632, 7.598, 4.985, 0.199);
        }

        box(matte, iron, 0, 2.376, 0, 7.606, 4.576, 3.307);
        box(metal, blue, 0, 4.689, 0, 7.749, 0.113, 3.631);

        buildElevation(builder, {
            w: 7.626,
            z: 1.739,
            base: -0.489,
            h: 4.833,
            width: 0,
            tile: wallFinish.metal,
            color: stone,
        });
    });
};

export const buildIsaeva2AFurHouse = builder => {
    const tag = buildStoreStrips(builder, 'fur-house', title);
    const {box, metal, matte, level, concrete, rod} = builder;

    const loop = [
        [-9.396, -12.776],
        [16.687, -12.776],
        [16.687, 0.974],
        [19.681, 0.974],
        [19.681, 7.152],
        [21.866, 7.152],
        [21.783, 12.767],
        [-10.646, 12.126],
        [-10.012, -5.572],
        [-12.48, -5.62],
    ];

    buildGlassRoof(builder, loop, 4.249, 0.191, navy, stone);
    box(concrete, cloud, 3.741, 1.792, -1.288, 25.948, 4.899, 22.731);
    box(matte, slate, 17.566, 1.828, 4.225, 4.099, 4.742, 6.406);
    box(matte, 0x79_95_9f, 18.716, 4.031, 9.816, 6.306, 8.316, 5.653);
    box(concrete, 0x87_9b_a4, 3.913, 6.106, 1.162, 25.329, 4.037, 15.731);
    box(metal, slate, 3.953, 8.202, 1.141, 25.917, 0.163, 16.279);
    box(metal, navy, 19.36, 8.211, 9.881, 5.546, 0.164, 5.936);

    builder.pose(3.89, 0, -6.831, PI, () => {
        buildCladdingSheets(builder, cloud, 0, 0.006, 25.376, 4.269, 3.939, 1.336, 1.21, slate);

        buildShopBay(builder, 0, 0.045, 24.879, 4.957, 2.196, {
            n: 22,
            id: 6,
            sill: 0.132,
            tint: 0xd9_dd_dd,
            frame: white,
        });

        buildCladdingSheets(builder, slate, 0, 0.249, 25.796, 7.267, 1.044, 1.289, 1.18, navy);
        tag(0, 7.559, 7.803, 0.286, 8.936, 0.924);

        buildChannelLetters(
            builder,
            'ДОМ',
            -9.578,
            9.174,
            0.243,
            4.826,
            1.389,
            white,
            navy,
            0.174,
            1.427,
            false,
        );

        buildChannelLetters(
            builder,
            'МЕХА',
            -0.362,
            9.148,
            0.244,
            5.236,
            1.355,
            white,
            navy,
            0.183,
            1.549,
            false,
        );

        // radial crest on the roof
        for (let i = -7; i <= 7; i++) {
            const a = i * 0.19,
                c = Math.cos(a),
                s = Math.sin(a);

            rod(
                metal,
                blue,
                [-5.04 + 0.724 * s, 8.419 + 0.724 * c, 0.111],
                [-5.04 + 2.446 * s, 8.419 + 2.49 * c, 0.111],
                0.121,
                0.189,
            );

            rod(
                metal,
                0x8c_ad_cf,
                [-5.04 + 0.736 * s, 8.427 + 0.736 * c, 0.232],
                [-5.04 + 2.303 * s, 8.427 + 2.466 * c, 0.232],
                0.05,
                0.043,
            );
        }

        level(269);

        for (let i = -11; i < 3; i += 2) {
            rod(metal, navy, [i, 7.98, 0], [i, 8.657, 0], 0.065);
            rod(metal, lead, [i, 8.657, 0], [i, 8.24, -1.388], 0.06);
        }

        level(0);
    });

    builder.pose(4.414, 0, 9.084, 0, () => {
        buildElevation(builder, {
            w: 22.435,
            base: 4.319,
            h: 3.689,
            n: 9,
            width: 2.012,
            height: 1.722,
            tile: wallFinish.painted,
            color: cloud,
        });

        for (const x of [-9.147, -5.478, 8.217]) {
            buildCondenser(builder, x, 5.169, 0.352);
        }
    });

    builder.pose(-8.844, 0, 1.142, PI * 0.5, () => {
        buildElevation(builder, {
            w: 15.876,
            base: 4.228,
            h: 3.874,
            n: 4,
            width: 1.715,
            height: 1.434,
            tile: wallFinish.stucco,
            color: 0xbb_c5_c8,
        });

        box(metal, blue, 0, 8.161, 0.076, 16.211, 0.197, 0.287);
    });

    mainHall(builder, tag);
    bakery(builder, tag);
    pharmacy(builder, tag);
    loadingWing(builder, tag);
};

const eastShops = [
    ['ВЫПЕЧКА', '864335', 'f9e7bc'],
    ['МИР ПРОДУКТОВ', '7b3330', 'fffdfa'],
    ['БАКАЛЕЯ', '692929', 'fcd695'],
    ['ФРУКТЫ И ОВОЩИ', 'b27b3b', 'fffffc'],
    ['СОКИ', 'ffb22e', '433126'],
];

export const buildIsaevaRedArcade = builder => {
    const {box, metal, matte} = builder;
    const tag = buildStoreStrips(builder, 'is-red-stand', eastShops);
    box(matte, 0x87_39_36, 0, 1.574, 0, 25.347, 4.427, 5.633);
    box(metal, 0x66_29_27, 0, 3.821, 0, 25.983, 0.124, 6.111);

    builder.pose(0, 0, -2.841, PI, () => {
        buildCladdingSheets(
            builder,
            0xb3_53_49,
            0,
            0.376,
            26.067,
            2.732,
            1.107,
            1.251,
            0.394,
            0x91_45_3c,
        );

        for (let i = 0; i < 4; i++) {
            const u = (i - 1.5) * 6.236;

            buildShopBay(builder, u, 0.036, 5.811, 0.034, 2.693, {
                n: 5,
                id: [3, 16, 6, 12][i],
                sill: 0.487,
                door: 1,
                frame: 0x81_45_37,
            });

            tag(i, u, 2.993, 0.416, 4.167, 0.656);
        }

        for (const x of [-12.43, 12.43]) {
            box(metal, 0x82_41_35, x, 1.356, 0.274, 0.25, 3.116, 0.194);
        }
    });

    for (const s of [-1, 1]) {
        builder.pose(s * 12.69, 0, 0, -PI * 0.5 * s, () => {
            buildCladdingSheets(
                builder,
                0xb3_53_49,
                0,
                0.344,
                5.986,
                2.726,
                1.115,
                1.131,
                0.394,
                0x91_45_3c,
            );

            for (const x of [-2.338, 2.338]) {
                box(metal, 0xd7_8f_7b, x, 1.236, 0.05, 0.077, 3.251, 0.14);
            }

            buildShopBay(builder, 0.411, 0.044, 2.826, 0.336, 2.45, {
                n: 3,
                id: 10,
                frame: 0x81_45_37,
            });
        });
    }

    box(metal, 0xf6_b5_34, -13.913, 1.211, -3.414, 1.667, 2.861, 1.547);

    builder.pose(-13.913, 0, -4.218, PI, () => {
        tag(4, 0, 2.211, 0.035, 1.511, 0.606);

        buildShopBay(builder, 0, 0.019, 1.479, 0.376, 1.599, {
            n: 2,
            id: 3,
            frame: 0xf9_cb_42,
            sill: 0.179,
        });
    });
};

export const buildIsaeva2BDepot = (builder, building) => {
    const {box, metal, pose} = builder;
    const h = 4.166;
    const {w} = building;
    const d = building.l;
    box(builder.concrete, 0xc0_ad_9c, 0, h * 0.5 - 0.361, 0, w, h + 0.721, d);
    box(metal, iron, 0, h + 0.062, 0, w + 0.295, 0.164, d + 0.292);

    for (const s of [-1, 1]) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.019,
                h: 4.252,
                base: -0.11,
                n: 3,
                width: s > 0 ? 0 : 1.142,
                height: 0.756,
                tile: wallFinish.silicate,
                color: 0xb6_9b_87,
            });

            for (const x of [-5.62, 0, 5.726]) {
                box(metal, 0x55_8a_81, x, 1.573, 0.057, 4.736, 3.211, 0.219);
                box(metal, 0x34_3b_3c, x, 1.534, 0.184, 0.076, 3.134, 0.034);
                box(metal, lead, x, 1.323, 0.192, 0.286, 0.169, 0.065);
            }
        });
    }
};
