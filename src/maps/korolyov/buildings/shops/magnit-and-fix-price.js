import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildTyreWorkshop} from '../../streets/ordzhonikidze/storehouse.js';

import {buildClinicPorch} from './clinic-porch.js';

const {PI} = Math;
const brown = 0x5d_40_31;
const cream = 0xe7_d3_b3;
const white = 0xe8_e8_e4;
const black = 0x35_36_39;
const gun = 0x49_51_58;

const grey = 0x8c_91_95,
    metalGray = 0xbc_be_bd,
    scarlet = 0xe5_1e_25;

const kitchen = builder => {
    const {box, metal} = builder;

    for (const [x, w] of [
        [-5.451, 1.092],
        [-2.649, 1.101],
        [0.191, 0.611],
    ]) {
        box(metal, white, x, 3.98, 0.253, w, 0.053, 0.092);

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * PI,
                b = a + PI / 8;

            const dir = x === -2.649 ? -1 : 1;

            builder.rod(
                metal,
                white,
                [x + Math.cos(a) * w * 0.454, 4 + 0.243 * dir * Math.sin(a), 0.253],
                [x + Math.cos(b) * w * 0.454, 4 + 0.243 * dir * Math.sin(b), 0.253],
                0.079,
            );
        }
    }

    buildChannelLetters(
        builder,
        'М КУХНЯ',
        3.24,
        4.059,
        0.198,
        3.75,
        0.419,
        0xff_ff_ff,
        0x73_21_27,
        0.123,
        1.513,
        true,
        0.167,
    );
};

const blueArch = builder => {
    const {box, metal} = builder;
    const w = 4.966;
    const r = w * 0.5;
    const h = 1.791;
    box(metal, gun, 0, 5.683, 0.045, w, 0.776, 0.172);

    for (let i = 0; i < 16; i++) {
        const a = (PI * i) / 16,
            b = (PI * (i + 1)) / 16;

        const x = r * Math.cos(a);
        const u = r * Math.cos(b);
        const y = 5.791 + h * Math.sin(a);
        const t = 5.791 + h * Math.sin(b);

        box(
            metal,
            0x42_69_92,
            (x + u) * 0.5,
            (y + t) * 0.5,
            2.139,
            Math.hypot(x - u, y - t) + 0.014,
            0.078,
            4.129,
            0,
            0,
            Math.atan2(t - y, u - x),
        );

        for (const z of [0.124, 1.492, 2.882, 4.173]) {
            builder.rod(metal, metalGray, [x, y + 0.061, z], [u, t + 0.061, z], 0.085, 0.087);
        }
    }

    box(metal, 0x39_5e_89, -w * 0.5, 4.879, 2.117, 0.076, 1.88, 4.129);
    box(metal, 0x39_5e_89, w * 0.5, 4.879, 2.117, 0.076, 1.88, 4.129);

    for (const x of [-r, r]) {
        box(metal, grey, x, 4.959, 4.132, 0.119, 1.979, 0.128);
    }
};

const fenceDoor = builder => {
    const {box, metal} = builder;

    for (const [x, w, h] of [[-12.344, 6.602, 2.197]]) {
        box(metal, 0xc3_c8_cb, x, h * 0.5 - 0.083, 1.813, w, h + 0.158, 0.11);

        for (let j = 0; j < 21; j++) {
            box(metal, metalGray, x, 0.084 + 0.101 * j, 1.883, w, 0.031, 0.044);
        }
    }

    builder.pose(-20.821, 0, -0.339, 0.334, () => {
        for (const [x, w, h] of [
            [2.875, 5.289, 2.283],
            [-5.787, 2.687, 2.283],
            [-2.396, 10.606, 0.889],
        ]) {
            const high = h < 1 ? 3.681 : 0;
            box(metal, 0xc0_c5_c6, x, high + h * 0.5 - 0.052, 0, w, h + 0.096, 0.167);
            builder.level(165);

            for (let j = 0; j < h / 0.112; j++) {
                box(metal, metalGray, x, high + 0.123 + 0.112 * j, 0.091, w, 0.027, 0.049);
            }

            builder.level();
        }

        for (const x of [-4.718, 0.417]) {
            box(metal, 0xb7_bd_be, x, 2.576, 0, 0.461, 4.073, 0.261);
        }

        addAddressPlate(builder, 'Орджоникидзе', '11А', 0.264, 3.811, 0.239);

        builder.pose(-4.561, 0, -2.253, -PI / 2, () => {
            buildCladding(builder, 0, 0, 4.551, -0.347, 3.89, 0xb7_bd_be, 4.5, 0.16, 0x99_a2_a3);

            buildChannelLetters(
                builder,
                'ШИНОМОНТАЖ',
                0,
                2.685,
                0.096,
                3.353,
                0.326,
                0xb2_1e_1f,
                0x75_16_16,
                0.103,
            );
        });
    });
};

export const buildOrdzhonikidze11AMagnit = (builder, building) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'magnit-11a', [
        'ymarket',
        ['Магнит Маркет', 'd31e32', 'ffffff', 'пункт выдачи'],
    ]);

    const lower = [
        [14.99, 9.55],
        [5.54, 9.53],
        [5.56, 4],
        [-6.59, 4.06],
        [-6.57, 1.44],
        [-15.01, 1.41],
        [-14.95, -9.55],
        [15.01, -9.55],
    ];

    const upper = [
        [14.968, 3.101],
        [-6.509, 3.093],
        [-6.56, 1.419],
        [-14.973, 1.41],
        [-14.939, -9.506],
        [14.97, -9.521],
    ];

    buildArcadeShell(
        builder,
        lower,
        4.667,
        0xb7_b9_b9,
        (i, w, y) => {
            const customer = i < 5 || i === 7;

            buildCladding(
                builder,
                0,
                0.123,
                w,
                0.49,
                customer ? 3.421 : 4.553,
                customer ? 0xd4_d8_d8 : grey,
                1.383,
                0.741,
            );

            buildCladding(builder, 0, 0.136, w, y - 0.091, 0.568, gun, 1.382, 0.784, black);

            if (customer) {
                buildCladding(
                    builder,
                    0,
                    0.154,
                    w,
                    3.432,
                    4.686,
                    scarlet,
                    1.419,
                    0.697,
                    0xb0_26_24,
                );

                box(metal, white, 0, 3.938, 0.191, w, 0.068, 0.064);
            }

            if (i === 2) {
                buildShopBay(builder, 0.214, 0.188, 8.314, 0.079, 3.201, {
                    n: 8,
                    door: 2,
                    leaves: 2,
                    id: 16,
                    frame: white,
                    sill: 0.197,
                });

                sign(0, 4.848, 1.476, 0.194, 1.373, 0.371);
                sign(1, 4.821, 1.958, 0.221, 1.547, 0.398);
                buildEntryLights(builder, -0.323, 3.315, 0.438, 8.711, 4);
            }

            if (i === 0) {
                buildShutter(builder, 1.259, 0.136, 1.566, 0.082, 2.228, 0x90_95_97, true);
            }

            if (i === 6) {
                for (const x of [-12.64, -11.494, -10.318]) {
                    buildAirConditioner(builder, x, 3.488, 0.144);
                }

                buildCargoDoor(builder, 6.416, 0.137, 2.977, 0.174);
            }
        },
        gun,
    );

    const canopy = [
        [5.594, 9.561],
        [-6.664, 4.044],
        [5.617, 3.964],
    ];

    buildGlassRoof(builder, canopy, 4.678, 1.216, scarlet, 0x7d_7e_81);

    builder.pose(-0.528, 0, 6.782, 0.424, () => {
        buildCladding(builder, 0, 0.081, 13.374, 3.411, 4.711, scarlet, 1.367, 1.276, 0xc1_1b_25);
        box(metal, white, -0.066, 3.418, -0.084, 13.373, 0.087, 0.348);
        buildChainLetters(builder, 'magnit', -3.292, 4.041, 0.214, 5.173, 0.998);
        builder.pose(3.013, 1.321, 0.109, 0, () => kitchen(builder), 0.672);
        buildEntryLights(builder, 0.148, 3.356, -0.079, 10.61, 4);
    });

    buildArcadeShell(builder, upper, building.height, grey, (i, w) => {
        buildCladding(builder, 0, 0.115, w, 4.588, 8.026, 0x9c_a1_a7, 1.554, 1.118, 0x84_89_91);

        if (i === 0) {
            buildChainLetters(builder, 'fix', -2.245, 7.17, 0.169, 5.097, 0.948, '#fffefa');
            box(metal, 0xa6_1e_24, 5.681, 7.168, 0.181, 5.778, 1.163, 0.098);
            buildChainLetters(builder, 'magnit', 5.733, 7.167, 0.261, 5.336, 0.935);
            buildShopBay(builder, 4.351, 0.176, 2.336, 5.012, 1.53, {id: 25, n: 2, frame: white});
        } else if (i === 3 || i === 5) {
            buildShopBay(builder, 0, 0.199, 1.067, 5.536, 1.64, {n: 2, id: 25, frame: white});
            buildAirConditioner(builder, -2.628, 5.445, 0.164);
        }
    });

    box(metal, 0x38_61_83, -5.509, 6.229, 3.574, 5.813, 3.614, 0.661);

    buildCladding(
        builder,
        -5.509,
        3.925,
        5.833,
        4.726,
        8.032,
        0x49_77_98,
        0.977,
        1.179,
        0x35_5d_78,
    );

    builder.pose(-1.616, 1.323, 2.035, 0.426, () => blueArch(builder), 0.836);
    fenceDoor(builder);

    builder.pose(-19.79, builder.ground(-19.79, -18.48), -18.48, 0.077, () =>
        buildTyreWorkshop(builder),
    );

    builder.pose(-24.013, 0, -12.201, -PI / 2 - 0.046, () => {
        buildCladding(builder, 0, 0, 13.262, -0.461, 2.216, 0x91_9a_9c, 0.329, 2.694, 0x76_82_89);
    });
};

const patternedPane = (builder, x, z, width, lo, h) => {
    const n = width > 2.75 ? 3 : 1;

    buildShopBay(builder, x, z, width, lo, h, {
        n,
        id: 25,
        sill: 0.034,
        transom: h * 0.504,
        frame: brown,
    });

    const poster = builder.graphic('fix-stickers', 192, 144, (ctx, w, t) => {
        ctx.fillStyle = '#8cc51e';
        ctx.fillRect(0, 0, w, t);
        ctx.translate(100, 67);
        ctx.rotate(-0.128);
        ctx.beginPath();
        ctx.arc(0, 0, 38, 0, 2 * PI);
        ctx.fillStyle = '#fbfcf4';
        ctx.fill();
        ctx.font = '900 29px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#135d9e';
        ctx.fillText('FIX', -1, 4);
        ctx.fillStyle = '#5eab31';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('price', 1, 21);
    });

    builder.level(268);

    for (let i = 0; i < 2 * n; i++) {
        builder.panel(
            poster,
            0xff_ff_ff,
            x + (((i % n) + 0.5) / n - 0.5) * width,
            lo + h * (i < n ? 0.261 : 0.754),
            z + 0.033,
            width / n - 0.104,
            h * 0.5 - 0.11,
        );
    }

    builder.level();
};

const brickPilaster = (builder, x, z, w, h) => {
    const {box, matte} = builder;
    box(matte, 0xb5_98_7a, x, h * 0.5, z - 0.148, w, h, 0.413);

    buildElevation(builder, {
        w,
        x,
        z: z + 0.069,
        base: 0.032,
        h: h - 0.036,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: 0xbb_9a_7a,
    });

    const n = Math.floor(h / 0.32);
    builder.level(318);

    for (let j = 0; j < n; j++) {
        const u = j % 8 < 4 ? j % 4 : 7 - (j % 8);

        for (const s of [-1, 1]) {
            box(
                matte,
                0xb3_97_77,
                x + (w * 0.5 + u * 0.068) * s,
                (j + 0.44) * 0.32,
                z - 0.041,
                0.161 + u * 0.112,
                0.309,
                0.116,
            );
        }
    }

    builder.level();
};

const barredSteps = builder => {
    const {box, metal, matte} = builder;
    const x = -2.482;

    const sign = buildStoreStrips(builder, 'komitetskaya-15', [['WB', 'a32197', 'fffdfa']]);

    buildStoop(builder, x, 0.247, 4.327, 1.072, 7, 0.152, 1.549, false);

    for (const s of [-1, 1]) {
        const u = x + s * 2.013;

        builder.line(
            metal,
            black,
            [
                [u, 1.981, 0.239],
                [u, 1.981, 1.864],
                [u, 1.094, 3.715],
                [u, 0.124, 3.725],
            ],
            0.083,
            0.079,
            8,
        );

        for (let j = 0; j < 8; j++) {
            const v = 0.322 + j * 0.444;
            const lo = 1.044 - Math.max(0, v - 1.773) * 0.471;
            box(metal, black, u, lo + 0.447, v, 0.046, 0.948, 0.044);
            builder.level(176);
            const curve = [];

            for (let q = 0; q < 14; q++) {
                const a = q * 0.41;
                curve.push([u, lo + 0.44 + Math.sin(a) * 0.259, v + 0.218 + Math.cos(a) * 0.212]);
            }

            builder.line(metal, black, curve, 0.029);
            builder.level();
        }

        const arch = [];

        for (let j = 0; j < 14; j++) {
            const a = (j * 1.494) / 13;
            arch.push([u, 1.169 + 3.449 * Math.sin(a), 0.219 + 3.411 * Math.cos(a)]);
        }

        builder.line(metal, black, arch, 0.117, 0.127);
    }

    for (const v of [1.451, 2.644]) {
        const h = 1.163 + Math.sqrt(3.464 ** 2 - (v - 0.218) ** 2);
        box(metal, brown, x, h, v, 4.123, 0.067, 0.088);
    }

    buildShopBay(builder, x, 0.213, 2.216, 1.061, 2.985, {
        n: 2,
        id: 11,
        door: 0,
        leaves: 2,
        frame: brown,
    });

    box(matte, 0x21_8b_58, x - 1.321, 2.026, 0.317, 0.491, 1.977, 0.287);
    builder.panel(builder.letters('F'), 0xff_ff_ff, x - 1.324, 2.679, 0.478, 0.318, 0.437);
    sign(0, x + 1.328, 2.814, 0.456, 0.534, 0.517);
    builder.panel(builder.letters('КОФЕЙНЯ'), 0x31_33_39, -9.352, 4.981, 0.381, 2.363, 0.432);
    buildEntryLights(builder, x, 3.991, 1.267, 2.715, 2);
};

export const buildBolshayaKomitetskaya15 = (builder, building) => {
    const {box, metal, matte} = builder;

    const {w} = building,
        d = building.l,
        front = d * 0.5;

    const top = building.height;

    buildArcadeShell(
        builder,
        rectangle(w, d),
        top - 0.749,
        cream,
        (i, len, y) => {
            buildElevation(builder, {
                w: len,
                z: 0.044,
                base: 0.41,
                h: top - 1.21,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: cream,
            });

            box(matte, 0x80_79_70, 0, 0.392, 0.028, len, 0.729, 0.203);

            if (i) {
                const k = i === 2 ? 6 : 5;

                for (let j = 0; j < k; j++) {
                    const x = len * ((j + 0.5) / k - 0.5);

                    if (i === 3 && j > 0 && j < k - 1) {
                        if (j === 2) {
                            buildClinicPorch(builder);
                        }
                    } else if (j === 0 && i !== 1) {
                        buildShutter(builder, x, 0.109, 1.594, y + 0.125, 2.534, brown);
                    } else {
                        buildShopBay(builder, x, 0.081, 1.832, 0.578, 2.494, {
                            n: 2,
                            id: 6,
                            frame: brown,
                            sill: 0.244,
                        });
                    }

                    buildShopBay(builder, x, 0.117, 2.121, 4.584, 2.726, {
                        n: 3,
                        id: 25,
                        frame: brown,
                    });
                }

                for (const x of [-1, 1]) {
                    buildRainPipe(builder, x * (len * 0.5 - 0.46), 9.617, 0.247, 0.251);
                }

                if (i === 2) {
                    for (const x of [-6.732, 1.726, 7.163]) {
                        buildAirConditioner(builder, x, 4.224, 0.117);
                    }
                }
            } else {
                for (const x of [-7.641, 1.272, 8.978, 12.875]) {
                    brickPilaster(builder, x, 0.649, 0.614, 9.478);
                }

                for (const x of [-12.791, -11.751]) {
                    box(metal, brown, x, 4.172, 0.153, 0.149, 8.273, 0.163);
                }

                buildCladding(
                    builder,
                    -9.942,
                    0.126,
                    4.717,
                    2.332,
                    7.961,
                    0xf2_e5_ce,
                    2.728,
                    2.218,
                    0xb2_a4_90,
                );

                buildChainLetters(builder, 'fix', -10.116, 7.274, 0.298, 3.989, 0.896);
                box(matte, 0x99_7d_61, -5.632, 5.384, 0.131, 3.963, 10.317, 0.792);

                buildElevation(builder, {
                    x: -5.619,
                    z: 0.596,
                    w: 3.983,
                    base: 0.315,
                    h: 10.17,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: cream,
                });

                brickPilaster(builder, -7.469, 0.621, 0.354, 10.638);

                const bow = [
                    [1.719, 0.249],
                    [3.605, 0.919],
                    [5.126, 1.125],
                    [6.829, 0.947],
                    [8.617, 0.273],
                ];

                for (let k = 0; k < 4; k++) {
                    const [u, v] = bow[k],
                        [r, t] = bow[k + 1];

                    const arcadeShellLen = Math.hypot(u - r, v - t);

                    builder.pose(0.5 * (u + r), 0, 0.5 * (v + t), Math.atan2(t - v, r - u), () => {
                        box(
                            matte,
                            0xba_a0_84,
                            0,
                            5.342,
                            -0.524,
                            arcadeShellLen + 0.059,
                            3.687,
                            1.164,
                        );

                        box(metal, brown, 0, 3.459, 0.137, arcadeShellLen + 0.098, 0.149, 0.271);
                        patternedPane(builder, 0, 0.081, arcadeShellLen - 0.097, 4.513, 2.637);
                    });
                }

                for (const x of [2.611, 5.128, 7.543]) {
                    buildShopBay(builder, x, 0.179, 1.834, 1.133, 2.225, {
                        n: 2,
                        id: 11,
                        frame: brown,
                    });
                }

                builder.line(
                    metal,
                    brown,
                    [
                        [1.683, 3.467, 0.337],
                        [1.683, 7.441, 0.296],
                        [5.051, 8.925, 0.371],
                        [8.641, 7.412, 0.296],
                        [8.641, 3.467, 0.311],
                    ],
                    0.139,
                    0.158,
                );

                builder.pose(-4.986, 0, 1.232, 0.384, () =>
                    patternedPane(builder, 0, 0.081, 3.197, 4.893, 2.722),
                );

                box(matte, 0xb8_a7_8d, -4.932, 4.718, 0.889, 3.258, 0.253, 0.944, 0.384);
                buildChainLetters(builder, 'berries', -4.99, 7.98, 0.716, 2.873, 0.67);

                builder.panel(
                    builder.letters('АНАЛИЗЫ'),
                    0x19_67_44,
                    5.386,
                    3.969,
                    1.254,
                    4.178,
                    0.578,
                );

                barredSteps(builder);
                addAddressPlate(builder, 'Большая Комитетская', '15', -9.886, 4.136, 0.343);

                buildShopBay(builder, 10.845, 0.109, 2.673, 1.057, 6.507, {
                    n: 3,
                    id: 25,
                    frame: brown,
                    sill: 0.127,
                    transom: 3.106,
                    tint: 0x85_7a_76,
                });
            }
        },
        brown,
    );

    for (const s of [-1, 1]) {
        const tiles = 0x84_55_4b;

        box(
            metal,
            tiles,
            w * s * 0.25,
            top - 0.264,
            0,
            w * 0.5 + 1.144,
            0.173,
            d + 1.921,
            0,
            0,
            -s * 0.079,
        );

        box(
            metal,
            brown,
            w * s * 0.25,
            top - 0.42,
            front + 0.883,
            w * 0.5 + 1.164,
            0.271,
            0.237,
            0,
            0,
            -s * 0.079,
        );
    }

    box(metal, grey, -5.612, 10.554, front + 0.214, 4.461, 0.168, 1.053);

    for (const x of [-5.633, 3.619]) {
        box(metal, gun, x, 10.16, -5.176, 0.692, 1.718, 0.816);
    }
};
