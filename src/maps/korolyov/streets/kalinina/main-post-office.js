import {
    buildRainPipe,
    buildCondenser,
    addAddressPlate,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {arch, roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildGuletskayaEaves} from '../../buildings/facades/guletskaya-facades.js';

const sides = [-1, 1];
const yellow = 0xe7_c7_79;
const pink = 0xe5_b2_a1;
const white = 0xf5_f2_e5;
const chalk = 0xe1_df_d2;
const grey = 0x9c_a1_9e;
const lead = 0x58_55_58;
const claret = 0x89_44_35;
const blue = 0x16_41_6a;
const red = 0xab_20_25;

const outline = [
    [-32.181, -8.571],
    [-18.773, -8.601],
    [-18.709, -5.786],
    [23.451, -5.724],
    [23.474, -8.651],
    [32.144, -8.67],
    [32.181, 8.67],
    [-32.157, 8.67],
];

const groundFloor = 5.263;
const dy = 3.294;
const top = groundFloor + dy * 3;
const frontBay = 64.338 / 17;

// two-storey white oriels with plaster medallions on the apron below the upper windows
export const buildUpperBayWindow = (builder, x) => {
    const shape = [
        [-1.758, 0.011],
        [-1.035, 0.922],
        [1.035, 0.922],
        [1.758, 0.011],
    ];

    const {box, metal, matte} = builder;

    builder.pose(x, groundFloor + dy - 0.049, 0, 0, () => {
        box(matte, chalk, 0, dy, 0.411, 2.526, dy * 2, 0.795);

        for (let i = 0; i < 3; i++) {
            const [a, b] = shape[i],
                [c, d] = shape[i + 1],
                w = Math.hypot(c - a, d - b);

            builder.pose((a + c) * 0.5, 0, (b + d) * 0.5, Math.atan2(d - b, c - a), () => {
                for (let j = 0; j < 2; j++) {
                    box(matte, white, 0, dy * j + 0.527, -0.029, w + 0.027, 1.138, 0.108);
                    box(matte, chalk, 0, dy * j + 3.031, -0.016, w + 0.019, 0.596, 0.118);
                    box(metal, white, 0, dy * j + 1.062, 0.083, w + 0.164, 0.158, 0.266);
                    box(matte, white, 0, dy * j + 0.008, 0.079, w + 0.177, 0.162, 0.254);

                    if (!j) {
                        builder.level(188);
                        const n = i === 1 ? 3 : 1;

                        for (let k = 0; k < n; k++) {
                            const u = (k + 0.5 - n * 0.5) * 0.564;

                            builder.orb(
                                matte,
                                0xbf_b8_a4,
                                u,
                                0.509,
                                0.057,
                                0.168,
                                0.168,
                                0.045,
                                10,
                            );

                            for (let loopAngle = 0; loopAngle < 5; loopAngle++) {
                                builder.orb(
                                    matte,
                                    white,
                                    u + 0.086 * Math.sin(loopAngle * 1.257),
                                    0.509 + 0.086 * Math.cos(loopAngle * 1.257),
                                    0.099,
                                    0.064,
                                    0.071,
                                    0.028,
                                    5,
                                );
                            }
                        }

                        builder.level();
                    }
                }

                for (const s of sides) {
                    box(matte, white, s * w * 0.5, dy, 0.035, 0.109, dy * 2 + 0.318, 0.123);
                }
            });
        }

        for (let i = 0; i < 2; i++) {
            buildGlassRibbon(builder, shape, dy * i + 1.123, dy * i + 2.86, {
                n: 5,
                home: true,
                rows: 1,
                unit: 3,
                seed: 0.614 + x * 0.027 + 0.178 * i,
                tint: 0xe9_e9_df,
            });
        }

        box(matte, chalk, 0, -0.071, 0.413, 2.529, 0.161, 0.972);
        box(metal, grey, 0, dy * 2 + 0.131, 0.478, 3.588, 0.149, 1.217);
    });
};

const archedEntrance = (builder, x, shop = false) => {
    const {matte, metal, box, lamp, light, panel, letters} = builder;
    const shade = shop ? red : blue;

    builder.pose(x, 0, 0, 0, () => {
        const r = 1.469;

        roundLight(builder, 0, 0.142, 0.402, 3.878, r * 2, {
            jamb: 0.189,
            frame: chalk,
            bar: 0.096,
            bays: 3,
            rails: 1,
        });

        box(matte, white, 0, 1.513, 0.287, 2.691, 2.337, 0.199);

        for (const s of sides) {
            box(metal, white, s * 0.446, 1.533, 0.41, 0.888, 2.251, 0.109);
            box(builder.glass, 0x34_42_47, s * 0.446, 1.773, 0.478, 0.726, 1.603, 0.045);
            box(metal, s < 0 ? grey : 0xd9_d3_b9, s * 0.167, 1.388, 0.52, 0.039, 0.384, 0.063);
        }

        const y = 2.824,
            z = 1.932;

        arch(builder, 0, y, z, r, 1.909, {
            rise: 1.288,
            fill: 0,
            rim: shade,
            width: 0.039,
            top: shade,
            steps: 21,
            flashing: 0.034,
        });

        box(metal, shade, 0, y, z, 2 * r + 0.068, 0.099, 0.063);

        for (let i = -4; i <= 4; i++) {
            const a = i * 0.303;

            builder.rod(
                metal,
                lead,
                [0, y, z],
                [r * Math.sin(a), y + 1.288 * Math.cos(a), z],
                0.024,
                0.027,
            );
        }

        for (const s of sides) {
            box(metal, lead, s * r, y, 0.996, 0.087, 0.095, 2.061);
        }

        box(lamp, light(0xff_ec_cb), 0, y + 0.142, 1.129, 0.714, 0.041, 0.107);

        for (let i = 0; i < 3; i++) {
            box(
                builder.granite,
                shop ? 0xa7_50_4b : 0xbd_b6_a9,
                0,
                0.278 - 0.154 * i,
                1.113 + i * 0.179,
                2.864 + 0.11 * i,
                0.202,
                1.967 + i * 0.36,
            );
        }

        const ss = shop ? red : 0x9f_4f_40;

        for (const s of sides) {
            builder.line(
                metal,
                ss,
                [
                    [1.349 * s, 0.31, 0.674],
                    [1.349 * s, 1.296, 0.674],
                    [1.349 * s, 1.296, 1.989],
                    [1.349 * s, 0.905, 2.814],
                    [1.349 * s, 0.037, 2.814],
                ],
                0.062,
                0.054,
                6,
            );
        }

        if (shop) {
            box(metal, red, -1.394, 1.428, 1.962, 0.083, 2.829, 0.082);
            box(metal, red, 1.394, 1.428, 1.962, 0.083, 2.829, 0.082);

            buildChannelLetters(
                builder,
                'Красное',
                2.639,
                3.619,
                0.198,
                2.201,
                0.444,
                0xb9_21_21,
                0x7d_24_28,
                0.076,
                1.119,
            );

            buildChannelLetters(
                builder,
                '&Белое',
                4.877,
                3.619,
                0.194,
                2.151,
                0.444,
                white,
                0x93_26_2b,
                0.076,
                1.14,
            );

            builder.level(121);
            box(matte, red, 2.918, 0.596, 1.513, 0.597, 1.289, 0.119);
            panel(letters('К&Б'), white, 2.91, 0.854, 1.593, 0.507, 0.212);
            builder.level();
            return;
        }

        buildChannelLetters(
            builder,
            'ПОЧТА РОССИИ',
            -0.853,
            4.733,
            0.156,
            2.909,
            0.313,
            0x19_3a_70,
            white,
            0.049,
            1.236,
        );

        buildChannelLetters(
            builder,
            'ВТБ',
            2.165,
            4.69,
            0.151,
            1.068,
            0.357,
            0x1e_4d_8c,
            white,
            0.046,
            1.321,
        );

        for (let i = 0; i < 3; i++) {
            box(metal, blue, 1.241 + 0.064 * i, 4.561 + 0.121 * i, 0.182, 0.477, 0.051, 0.049);
        }

        box(metal, 0xb8_22_89, -5.839, 4.682, 0.177, 0.636, 0.568, 0.139);
        panel(letters('WB'), white, -5.839, 4.683, 0.258, 0.55, 0.278);

        buildChannelLetters(
            builder,
            'WILDBERRIES',
            -4.135,
            4.722,
            0.168,
            2.533,
            0.242,
            0x94_22_84,
            white,
            0.043,
            1.187,
        );

        for (const [u, col] of [
            [-1.131, 0x33_69_89],
            [1.193, 0x25_49_89],
        ]) {
            box(matte, col, u, 2.163, 0.42, 0.394, 0.477, 0.069);
            panel(letters('141070'), white, u, 2.149, 0.465, 0.357, 0.113);
        }

        box(metal, blue, 1.821, 1.742, 0.329, 0.694, 0.741, 0.485);
        box(metal, 0x25_4d_7e, 1.821, 2.126, 0.336, 0.763, 0.099, 0.483, 0, 0.091);
        box(metal, 0x26_39_57, 1.821, 1.935, 0.575, 0.51, 0.063, 0.029);
        panel(letters('ПОЧТА'), white, 1.821, 1.689, 0.584, 0.532, 0.136);
        box(metal, 0x2b_49_71, -1.823, 1.849, 0.178, 0.526, 0.784, 0.074);
        panel(letters('ВТБ'), white, -1.823, 1.894, 0.221, 0.436, 0.222);
        box(metal, claret, 5.44, 0.029, 0.708, 8.183, 0.167, 1.383, 0, 0, -0.063);

        for (const d of [1.223, 1.406]) {
            builder.line(
                metal,
                0x93_41_35,
                [
                    [1.539, 0.447, d],
                    [1.539, 1.301, d],
                    [9.431, 0.813, d],
                    [9.431, -0.141, d],
                ],
                0.046,
                0.044,
                7,
            );
        }

        for (let j = 0; j < 5; j++) {
            box(metal, claret, 2.839 + 1.231 * j, 0.589 - 0.075 * j, 1.396, 0.042, 1.146, 0.05);
        }
    });
};

export const buildMainPostOffice = (builder, building) => {
    const {box, metal, matte, pose} = builder;

    buildArcadeShell(builder, outline, top + 0.274, yellow, (i, w, base) => {
        const main = i === 6;
        const end = i === 5 || i === 7;
        const back = i === 2;
        const body = main ? yellow : pink;
        let n;

        if (main) {
            n = 17;
        } else {
            n = end ? 4 : Math.max(1, Math.round(w / 3.576));
        }

        box(matte, claret, 0, 0.199, 0.027, w + 0.099, 1.371, 0.138);
        box(matte, 0x9e_59_46, 0, 0.917, 0.135, w + 0.145, 0.148, 0.278);

        buildElevation(builder, {
            w,
            n,
            base: groundFloor,
            h: dy,
            rows: 3,
            z: 0.044,
            tile: wallFinish.render,
            kind: wallStyle.classical,
            color: body,
            width: w < 3 ? 0 : 1.448,
            height: 1.771,
            seed: 0.314 + i * 0.078,
        });

        buildGuletskayaEaves(builder, w, top, body);

        if (!main) {
            buildElevation(builder, {
                w,
                n,
                z: 0.054,
                base: 0.938,
                h: groundFloor - 0.931,
                tile: wallFinish.render,
                kind: wallStyle.classical,
                color: body,
                width: w < 3 ? 0 : 1.462,
                height: 1.855,
                seed: building.seed + i * 0.047,
            });

            if (end) {
                buildRainPipe(builder, -w * 0.5 + 0.393, top, 0.157);
            }

            if (back) {
                for (const [j, x] of [-14.038, 0, 14.018].entries()) {
                    buildEntrance(builder, x, 0.056, base, {
                        index: 3 - j,
                        posts: false,
                        color: 0xdf_a0_91,
                        door: 0x57_3f_39,
                    });

                    box(metal, lead, x, base + 3.027, 1.31, 4.983, 0.121, 2.829);
                    buildRainPipe(builder, x - 3.332, top, 0.197);
                    buildCondenser(builder, x + 2.124, 4.593, 0.161, 1, 0.948);
                }
            }

            return;
        }

        box(matte, white, 0, 2.867, 0.141, w, 0.139, 0.21);
        box(matte, yellow, 0, 3.072, 0.013, w, 4.358, 0.127);

        for (let j = -8; j <= 8; j++) {
            const x = j * frontBay;
            const k = Math.abs(j);

            if (k > 6) {
                buildElevation(builder, {
                    x,
                    w: frontBay,
                    z: 0.229,
                    base: 0.994,
                    h: 4.29,
                    width: 1.476,
                    height: 1.876,
                    color: yellow,
                    kind: wallStyle.classical,
                    tile: wallFinish.render,
                });
            } else if (j === 0 || j === 6) {
                archedEntrance(builder, x, j === 6);
            } else {
                roundLight(builder, x, 0.13, 1.014, 3.163, 2.576, {
                    rise: 1.263,
                    bar: 0.082,
                    jamb: 0.169,
                    frame: chalk,
                    bays: 3,
                    rails: 1,
                });
            }

            if (k === 3 || k === 6) {
                buildUpperBayWindow(builder, x);
            }

            if (k === 1 || k === 4 || k === 5 || k === 7) {
                for (let r = 1; r < 3; r++) {
                    pose(x, groundFloor + dy * r, 0.136, 0, () => {
                        let kind;

                        if (r === 1) {
                            if (j === 4) {
                                kind = 3;
                            } else {
                                kind = j < 0 ? 1 : 0;
                            }
                        } else {
                            kind = j % 2 ? 3 : 1;
                        }

                        buildLowRiseBalcony(
                            builder,
                            2.917,
                            dy,
                            kind,
                            0.343 + 0.17 * Math.sin(j),
                            true,
                        );

                        for (const s of sides) {
                            box(matte, chalk, s * 0.972, -0.186, 0.398, 0.372, 0.352, 0.756);
                            box(matte, white, s * 0.972, -0.371, 0.238, 0.354, 0.322, 0.534);
                        }
                    });
                }
            }

            if (k === 2 || j === 8) {
                buildCondenser(builder, x, 5.776, 0.154, 1, 0.822);
            }
        }

        addAddressPlate(builder, building.street, building.number, 30.84, 5.389, 0.246);

        for (const x of [-31.756, -18.958, -6.519, 16.738, 31.681]) {
            buildRainPipe(builder, x, top, 0.338);
        }
    });

    builder.pose(0, 0, 1.441, 0, () =>
        buildHippedRoof(builder, building.w, 14.451, top + 0.409, {
            flues: 5,
            hip: 5.383,
            lift: 1.233,
            tint: 0x8e_83_80,
            guards: true,
            flue: 0xba_a3_90,
        }),
    );

    for (const [x, w] of [
        [-25.477, 13.384],
        [27.819, 8.706],
    ]) {
        builder.pose(x, 0, -6.613, 0, () =>
            buildHippedRoof(builder, w, 3.994, top + 0.395, {
                hip: 1.75,
                lift: 0.594,
                tint: 0x8e_83_80,
                guards: false,
                flues: 0,
            }),
        );
    }
};
