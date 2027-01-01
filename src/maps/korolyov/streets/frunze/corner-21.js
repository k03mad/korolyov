import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildFireEscape} from './fire-escape.js';

const {PI} = Math,
    half = PI * 0.5;

const sage = 0xd6_d1_8b;
const slate = 0x34_60_52;
const blue = 0x22_4f_88;
const red = 0xc4_31_24;
const peach = 0xf5_eb_ca;
const brown = 0x57_3c_31;
const cream = 0xe6_e1_d7;
const tin = 0xa9_aa_a6;
const iron = 0x4e_50_53;

const house = [
    [-6.61, -8.76],
    [11.11, -8.76],
    [11.22, -3.96],
    [8.8, -2.24],
    [5.67, -2.8],
    [4.58, 8.46],
    [-2.02, 8.76],
    [-2.23, 3.96],
    [-11.22, 4.37],
];

const greenHip = (builder, x, z, w, d, y, h) => {
    const {box, metal} = builder;

    const rim = [
        [w, d],
        [-w, d],
        [-w, -d],
        [w, -d],
    ];

    const point = ([a, b], t) => [a * 0.5 * (1 - t), h * t, b * 0.5 * (1 - t)];

    builder.pose(x, y, z, 0, () => {
        for (let i = 0; i < 4; i++) {
            const a = rim[i],
                b = rim[(i + 1) % 4];

            builder.skin(builder.matte, slate, [
                [point(a, 0), point(b, 0)],
                [point(a, 0.999), point(b, 0.999)],
            ]);

            builder.rod(metal, 0x82_94_8a, point(a, 0), point(a, 1), 0.093);
            builder.level(188);
            const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 1.491);

            for (let j = 1; j < n; j++) {
                const c = a.map((v, k) => v + ((b[k] - v) * j) / n);
                builder.rod(metal, 0x52_75_69, point(c, 0), point(c, 0.53), 0.027, 0.058);
            }

            builder.level();
        }

        box(metal, slate, 0, -0.071, 0, w, 0.153, d);
    });
};

const rooflet = (builder, x, y, z, w, d) => {
    const {box, metal} = builder;
    box(metal, 0x39_4d_41, x, y - 0.22, z + d * 0.492, w, 0.177, d * 1.07, 0, 0.354);
    box(metal, 0x42_64_59, x, y - d * 0.186 - 0.253, z + d, w, 0.211, 0.144);

    for (const s of [-1, 1]) {
        box(
            metal,
            0x46_75_66,
            x + s * (w * 0.5 - 0.035),
            y - 0.199,
            z + d * 0.493,
            0.088,
            0.148,
            d * 1.06,
            0,
            0.354,
        );
    }

    builder.level(227);
    const n = Math.ceil(w / 0.573);

    for (let i = 1; i < n; i++) {
        box(
            metal,
            0x57_7d_67,
            x + w * (i / n - 0.5),
            y - 0.134,
            z + d * 0.49,
            0.032,
            0.066,
            d * 1.072,
            0,
            0.354,
        );
    }

    builder.level();
};

const buildNotaryEntrance = (builder, door) => {
    const {box, metal, panel, letters} = builder;
    const white = 0xf2_f2_ea;
    const board = 0x70_24_33;
    box(metal, board, door, 3.892, 0.639, 4.613, 0.777, 1.128);

    const crest = builder.graphic(
        'frunze-notary-crest',
        128,
        128,
        c => {
            c.fillStyle = '#efece5';
            c.beginPath();
            c.moveTo(64, 4);
            c.lineTo(119, 17);
            c.quadraticCurveTo(124, 87, 64, 124);
            c.quadraticCurveTo(4, 87, 9, 17);
            c.fill();
            c.fillStyle = '#8c5660';
            c.textAlign = 'center';
            c.font = 'bold 69px Georgia';
            c.fillText('Н', 64, 81);
        },
        true,
    );

    panel(crest, white, door - 1.837, 3.89, 1.223, 0.696, 0.703);

    buildChannelLetters(
        builder,
        'НОТАРИУС',
        door + 0.382,
        3.894,
        1.217,
        3.574,
        0.453,
        white,
        board,
        0.048,
    );

    builder.pose(door - 2.327, 3.892, 0.638, half, () => {
        panel(letters('НОТАРИАЛЬНАЯ'), white, 0, 0.137, 0.018, 1.059, 0.173);
        panel(letters('КОНТОРА'), white, 0, -0.116, 0.018, 0.792, 0.174);
    });

    rooflet(builder, door, 4.85, 0.128, 4.784, 1.159);

    const seal = builder.graphic(
        'frunze-translation',
        84,
        96,
        c => {
            c.fillStyle = '#292276';
            c.beginPath();
            c.moveTo(42, 0);

            for (let i = 1; i <= 6; i++) {
                c.lineTo(42 + 47 * Math.sin((i * PI) / 3), 48 - 48 * Math.cos((i * PI) / 3));
            }

            c.fill();
            c.fillStyle = '#fff';
            c.fillRect(20, 33, 18, 34);
            c.fillRect(46, 33, 18, 34);
        },
        true,
    );

    panel(seal, white, -2.636, 3.914, 0.275, 0.653, 0.75);

    for (const [text, x, y, w, h] of [
        ['ЮРИДИЧЕСКИЙ', -1.234, 5.439, 3.444, 0.342],
        ['ЦЕНТР', -1.234, 4.99, 1.392, 0.335],
        ['БЮРО', -0.893, 4.111, 1.104, 0.316],
        ['ПЕРЕВОДОВ', -0.893, 3.728, 2.658, 0.332],
    ]) {
        buildChannelLetters(builder, text, x, y, 0.177, w, h, white, iron, 0.076);
    }
};

export const buildFrunze21Notary = builder => {
    const {box, metal} = builder;

    buildArcadeShell(builder, house, 7.598, sage, (i, w) => {
        const shaft = i === 1 || i === 2 || i === 3 || i === 8;

        if (shaft) {
            return;
        }

        const n = Math.ceil(w / 3.311);

        buildElevation(builder, {
            w,
            z: 0.066,
            base: -0.022,
            h: 3.766,
            n,
            rows: 2,
            color: sage,
            tile: wallFinish.render,
            width: i === 0 ? 0 : 1.482,
            height: 1.988,
            seed: 0.725 + i * 0.31,
        });

        box(metal, peach, 0, 7.448, 0.12, w + 0.045, 0.212, 0.32);
        box(metal, 0x68_72_5d, 0, 0.294, 0.133, w + 0.023, 0.728, 0.206);

        if (i === 0) {
            const door = 3.116;

            buildElevation(builder, {
                w: 3.949,
                z: 0.096,
                x: door,
                base: 3.913,
                h: 3.394,
                n: 1,
                color: sage,
                tile: wallFinish.render,
                width: 2.287,
                height: 1.849,
                seed: 3.144,
            });

            buildShopBay(builder, door, 0.184, 3.039, 0.411, 2.664, {
                n: 3,
                door: 1,
                frame: brown,
                id: 6,
                sill: 0.023,
            });

            buildStoop(builder, door, 0.266, 4.294, 0.405, 2, 0.154, 1.336);
            rooflet(builder, door, 3.491, 0.163, 4.933, 1.738);

            for (const x of [door - 2.125, door + 2.125]) {
                box(metal, iron, x, 1.594, 1.612, 0.127, 2.598, 0.125);
                builder.rod(metal, iron, [x, 1.936, 1.608], [x, 3.132, 0.172], 0.075);
            }

            buildNotaryEntrance(builder, door);
            buildEntryLights(builder, door, 2.662, 1.274, 3.478);
        } else if (i === 4 || i === 7) {
            for (const s of [-1, 1]) {
                buildRainPipe(builder, s * (w * 0.5 - 0.31), 7.589, 0.173);
            }

            if (i === 4) {
                buildAirConditioner(builder, 1.504, 3.361, 0.215);
            }
        }
    });

    // the green roof is interrupted by two corner towers and the glass stair hall
    greenHip(builder, 0.161, -2.413, 15.292, 13.696, 7.633, 2.633);
    greenHip(builder, 1.357, 5.576, 7.553, 7.033, 7.613, 1.518);
    greenHip(builder, -6.518, 0.958, 9.94, 7.756, 7.574, 1.478);

    builder.pose(8.164, 0, -6.363, 0, () => {
        const loop = [
            [-2.87, -2.883],
            [2.792, -2.883],
            [2.792, 1.643],
            [0.486, 3.433],
            [-2.87, 2.874],
        ];

        buildArcadeShell(builder, loop, 9.967, sage, (i, w) => {
            buildElevation(builder, {
                w,
                z: 0.067,
                base: 0.219,
                h: 3.165,
                rows: 3,
                n: i === 0 ? 2 : 1,
                seed: 3.421 + i * 0.287,
                color: sage,
                tile: wallFinish.render,
                width: i === 0 ? 0 : 1.237,
                height: 1.987,
            });

            box(metal, peach, 0, 9.674, 0.106, w + 0.125, 0.293, 0.311);

            if (i === 0) {
                const green = 0x15_74_54;

                buildElevation(builder, {
                    w: w - 0.16,
                    z: 0.084,
                    h: 3.13,
                    base: 6.541,
                    n: 2,
                    color: sage,
                    tile: wallFinish.render,
                    width: 1.088,
                    height: 1.673,
                    seed: 3.421,
                });

                buildShopBay(builder, -1.747, 0.106, 1.116, 0.616, 2.104, {
                    n: 2,
                    id: 6,
                    frame: brown,
                    sill: 0.274,
                });

                buildChannelLetters(builder, 'РЕСО', 0.638, 4.831, 0.219, 2.145, 0.546, green);
                box(metal, green, -0.781, 4.818, 0.271, 0.441, 0.441, 0.086, 0, 0, PI / 4);

                for (const a of [0, half]) {
                    box(metal, cream, -0.781, 4.818, 0.327, 0.072, 0.399, 0.034, 0, 0, a);
                }

                builder.panel(builder.letters('ГАРАНТИЯ'), green, 0.638, 4.393, 0.247, 2.147, 0.17);
                buildChannelLetters(builder, 'СТРАХОВАНИЕ', 0.3, 4.021, 0.226, 2.807, 0.241, green);
                addAddressPlate(builder, 'ФРУНЗЕ', '21', 0.273, 3.371, 0.277);
            }
        });

        greenHip(builder, 0, 0.047, 6.311, 6.357, 9.986, 2.226);
    });

    builder.pose(-8.408, 0, -6.567, 2.054, () => {
        const bay = [
            [-2.241, -2.265],
            [2.247, -2.258],
            [2.257, 1.008],
            [1.545, 2.231],
            [-1.527, 2.226],
            [-2.254, 1.034],
        ];

        buildArcadeShell(builder, bay, 9.968, 0xc0_bd_a1, (i, w) => {
            if (i === 0) {
                return;
            }

            box(metal, brown, 0, 5.12, 0.032, w + 0.054, 9.435, 0.11);

            for (let j = 0; j < 3; j++) {
                buildShopBay(builder, 0, 0.143, w - 0.117, 0.733 + j * 2.965, 2.876, {
                    n: w > 2 ? 2 : 1,
                    frame: brown,
                    id: 1,
                    transom: 2.106,
                    tint: 0xb5_cb_d6,
                    sill: 0.066,
                });
            }

            if (i === 3) {
                addAddressPlate(builder, 'ФРУНЗЕ', '21', 0, 3.588, 0.364);
            }

            box(metal, peach, 0, 9.837, 0.134, w + 0.129, 0.269, 0.352);
        });

        greenHip(builder, 0, 0, 4.947, 4.958, 10.017, 0.787);
    });

    builder.pose(-10.523, 0, -0.158, half, () => {
        box(builder.matte, sage, 0, 3.705, -0.842, 9.233, 7.385, 1.814);

        for (const x of [-2.856, 0.026, 2.883]) {
            buildShopBay(builder, x, 0.203, 1.778, 0.144, 2.687, {
                n: 2,
                frame: brown,
                id: 6,
                sill: 0.829,
            });

            if (x < 0) {
                continue;
            }

            buildShopBay(builder, x, 0.287, 1.629, 3.841, 2.721, {
                n: 2,
                frame: brown,
                id: 6,
                sill: 0.691,
            });
        }

        buildChannelLetters(
            builder,
            'НОТАРИАЛЬНАЯ',
            -2.441,
            6.775,
            0.157,
            3.29,
            0.336,
            cream,
            iron,
            0.087,
        );

        buildChannelLetters(
            builder,
            'КОНТОРА',
            -3.142,
            6.322,
            0.157,
            1.885,
            0.336,
            cream,
            iron,
            0.087,
        );

        rooflet(builder, 0, 4.041, 0.217, 9.671, 1.187);

        for (const x of [-4.477, 4.449]) {
            box(metal, peach, x, 3.704, 0.23, 0.464, 7.612, 0.338);
        }
    });
};

export const buildFrunze21AAvangard = (builder, building) => {
    const {box, metal} = builder;

    const ginger = 0xb4_52_2c,
        porcelain = 0xd8_d8_d6,
        umber = 0x72_45_37;

    buildArcadeShell(builder, rectangle(building.w, building.l), 9.769, porcelain, (i, w) => {
        buildCladding(builder, 0, 0.098, w, -0.437, 4.523, ginger, 1.168, 0.915);
        buildCladding(builder, 0, 0.146, w, 0.086, 0.719, iron, 1.18, 0.939);

        buildCladding(
            builder,
            0,
            0.375,
            w + 0.281,
            4.243,
            9.748,
            porcelain,
            1.469,
            0.917,
            0xba_b9_b6,
        );

        box(metal, 0x42_41_41, 0, 4.215, 0.185, w + 0.355, 0.145, 0.551);
        box(metal, iron, 0, 9.713, 0.231, w + 0.394, 0.181, 0.524);
        const n = w > 19 ? 4 : 3;
        const dx = (w - 0.593) / n;

        for (let j = 0; j < n; j++) {
            const x = dx * (j + 0.5 - n * 0.5);
            const color = (i === 3 && j === 0) || (i === 0 && j === 2) ? ginger : umber;

            buildCladding(
                builder,
                x,
                0.416,
                dx - 0.013,
                6.262,
                8.338,
                color,
                1.431,
                1.036,
                0x60_3a_30,
            );

            if (i !== 3 || j === 1) {
                buildShopBay(builder, x, 0.488, dx - 0.507, 6.241, 2.119, {
                    n: 4,
                    frame: cream,
                    id: 31,
                    tint: 0x8e_ad_c0,
                    transom: 1.552,
                    sill: 0.046,
                });
            }

            buildCladding(
                builder,
                x,
                0.193,
                dx - 0.695,
                0.927,
                3.927,
                j % 2 === 0 ? 0x65_63_61 : umber,
                1.868,
                1.519,
            );

            const door = i === 1 && j === 1;

            let selectedSill;

            if (door) {
                selectedSill = 0.062;
            } else {
                selectedSill = i === 3 ? 0.181 : 0.812;
            }

            buildShopBay(
                builder,
                x,
                0.268,
                dx - (i === 2 && j === 3 ? 1.958 : 0.884),
                door ? 0.234 : 0.941,
                door ? 3.264 : 2.856,
                {
                    n: 5,
                    door: door ? 2 : -1,
                    leaves: 2,
                    id: 31,
                    tint: 0x90_a5_b3,
                    depth: 3.766,
                    frame: cream,
                    sill: selectedSill,
                    transom: door ? 2.287 : 2.132,
                },
            );

            if (door) {
                buildStoop(builder, x + 0.79, 0.293, 4.549, 0.24, 2, 0.169, 1.254);
                buildEntryLights(builder, x, 3.679, 0.737, 4.554, 3);
            }
        }

        if (i === 3) {
            box(metal, iron, 6.759, 5.406, 0.522, 1.237, 2.28, 0.157);
            rooflet(builder, 6.759, 6.961, 0.461, 1.463, 0.943);
            buildFireEscape(builder, 6.759, 4.292, 9.769, -1, 4.775, 0x82_40_36);
        } else if (i === 1) {
            buildChannelLetters(builder, 'АВАНГАРД', 0, 5.667, 0.524, 6.591, 0.752, blue);
            buildChannelLetters(builder, 'ШКОЛА ЕДИНОБОРСТВ', 0, 4.731, 0.524, 11.347, 0.722, blue);
        } else if (i === 2) {
            builder.pose(
                11.997,
                2.964,
                0.353,
                0,
                () => addAddressPlate(builder, 'ФРУНЗЕ', '21А', 0, 0, 0.117),
                0.351,
            );

            const star = builder.graphic(
                'avangard-star',
                96,
                96,
                c => {
                    c.beginPath();

                    for (let j = 0; j < 10; j++) {
                        const r = j % 2 === 0 ? 47 : 19;
                        const a = (PI * j) / 5;
                        c.lineTo(48 + r * Math.sin(a), 50 - r * Math.cos(a));
                    }

                    c.clip();
                    c.fillStyle = '#283987';
                    c.fillRect(0, 0, 48, 96);
                    c.fillStyle = '#b2313a';
                    c.fillRect(48, 0, 48, 96);
                },
                true,
            );

            for (const x of [-4.56, 4.522]) {
                builder.panel(star, 0xff_ff_ff, x, 5.243, 0.583, 0.837, 0.827);
            }

            buildChannelLetters(builder, 'САМБО', -6.811, 5.231, 0.524, 3.523, 0.745, blue);
            buildChannelLetters(builder, 'БОЕВОЕ САМБО', 0, 5.232, 0.526, 7.939, 0.717, red);
            buildChannelLetters(builder, 'ДЗЮДО', 6.919, 5.231, 0.523, 3.771, 0.747, blue);
        } else if (i === 0) {
            for (const x of [-5.614, 3.181, 6.712]) {
                buildAirConditioner(builder, x, 5.232, 0.471);
            }
        }
    });

    for (const x of [-8.726, -6.315, 7.552]) {
        box(metal, tin, x, 10.211, 3.627, 1.731, 0.835, 1.475);
        builder.drum(metal, iron, x, 10.659, 3.625, 0.584, 0.119, 0.586, 10);
    }
};
