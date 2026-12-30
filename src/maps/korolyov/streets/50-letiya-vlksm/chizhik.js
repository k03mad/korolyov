import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';

const iron = 0x32_38_3e;
const gray = 0x55_57_5c;
const white = 0xf5_f2_ee;
const tin = 0xc4_c5_c6;

const {PI} = Math,
    half = PI * 0.5;

const lemon = 0xff_c4_05;

const waterKiosk = builder => {
    const {box, metal, matte, lamp, light} = builder;
    box(matte, 0xe9_ec_ea, 0, 1.052, 0, 0.948, 2.104, 0.832);
    box(metal, 0x80_65_3b, -0.072, 2.22, 0, 0.793, 0.186, 0.461);
    box(matte, 0x2d_3b_45, 0.055, 1.364, 0.422, 0.62, 0.792, 0.064);
    box(metal, 0x7d_8f_8e, 0.082, 1.371, 0.46, 0.441, 0.686, 0.043);
    box(metal, iron, 0.082, 1.576, 0.504, 0.068, 0.275, 0.047);

    for (const x of [-0.198, 0.099]) {
        box(lamp, light(0x9f_e5_ee), x, 1.926, 0.441, 0.227, 0.076, 0.031);
    }

    const sign = buildStoreStrips(builder, 'water-vlksm', [
        ['ВОДА', '108688', 'fafafa'],
        ['ПИТЬЕВАЯ ВОДА', 'e4e6e5', '144984', '19 ЛИТРОВ'],
    ]);

    sign(0, 0, 0.776, 0.443, 0.893, 0.193, 0);
    sign(1, 0, 0.47, 0.451, 0.817, 0.28, 0);

    for (let i = 0; i < 5; i++) {
        box(metal, 0x81_b3_d4, 0.257, 0.122 + i * 0.032, 0.442, 0.344, 0.019, 0.02);
    }
};

const coffee = builder => {
    const {matte, box, metal, light, lamp} = builder;
    box(metal, 0x34_33_38, 0, 0.973, 0, 1.011, 1.86, 0.431);

    for (let i = 0; i < 12; i++) {
        box(matte, 0xa6_5d_2e, -0.471 + i * 0.085, 0.448, 0.23, 0.039, 0.873, 0.053);
    }

    box(lamp, light(0xff_c6_53), 0, 0.907, 0.244, 0.957, 0.034, 0.027);
    box(matte, 0x16_16_17, -0.129, 1.306, 0.254, 0.359, 0.51, 0.027);
    box(matte, 0x97_43_3a, -0.129, 1.18, 0.283, 0.138, 0.17, 0.052);
    box(lamp, light(0xff_fe_d8), 0.235, 1.427, 0.253, 0.22, 0.186, 0.031);
    box(metal, 0x26_20_1d, 0, 1.981, 0.136, 1.092, 0.217, 0.279);

    builder.panel(
        builder.letters('КОФЕ С СОБОЙ'),
        light(0xff_f0_cc),
        0,
        1.978,
        0.289,
        0.981,
        0.157,
    );
};

const entryHall = builder => {
    const {box, metal, light, lamp, level} = builder;

    buildGlassRibbon(
        builder,
        [
            [-7.921, 29.52],
            [0.576, 29.52],
        ],
        3.82,
        8.941,
        {rows: 2, seed: 0.225, unit: 18, n: 8, split: false, tint: 0x9f_a7_ad},
    );

    const base = 0.295;

    buildShopBay(builder, -3.63, 29.427, 8.531, base, 3.555, {
        n: 8,
        door: 3,
        leaves: 2,
        frame: iron,
        transom: 2.361,
        sill: 0.081,
        tint: 0x83_92_9a,
        id: 4,
    });

    box(metal, 0x58_55_52, -3.84, 0.041, 30.208, 8.796, 0.501, 2.863);
    box(metal, 0x41_42_44, -3.621, 4.049, 30.151, 6.287, 1.137, 1.468);

    for (let i = 0; i < 4; i++) {
        box(metal, lemon, -5.988 + i * 1.573, 4.049, 30.184, 1.552, 1.09, 1.493);
    }

    for (const s of [-1, 1]) {
        const x = -3.63 + s * 2.355;
        box(metal, iron, x, 1.865, 30.19, 1.527, 3.316, 1.456);

        for (let i = 0; i < 3; i++) {
            box(metal, lemon, x, 0.84 + 1.068 * i, 30.196, 1.552, 1.043, 1.478);
        }

        box(metal, gray, -3.623 + s * 4.204, 4.628, 29.67, 0.113, 8.598, 0.189);

        for (let j = 0; j < 2; j++) {
            box(
                lamp,
                light(0xff_ed_b5),
                -3.63 + s * 1.094,
                3.468,
                29.879 + j * 0.691,
                0.371,
                0.038,
                0.129,
            );
        }
    }

    level(182);

    for (let i = 0; i < 7; i++) {
        box(metal, iron, -6.812 + 1.066 * i, 6.344, 29.555, 0.041, 5.193, 0.064);
    }

    box(metal, iron, -3.702, 6.33, 29.569, 8.491, 0.063, 0.071);

    const sign = buildStoreStrips(builder, 'bird-entrance', [
        ['ЧИЖИК', 'ffcf16', '201e16', 'ЕЖЕДНЕВНО  8 – 22'],
        ['ВХОД', '20242a', 'f7e9bc'],
    ]);

    sign(0, -4.143, 1.674, 29.745, 0.517, 0.396, 0);
    sign(1, -3.091, 1.596, 29.734, 0.444, 0.157, 0);

    for (const s of [-1, 1]) {
        box(metal, 0x2c_36_3c, -3.628 + s * 0.094, 1.413, 29.809, 0.029, 0.693, 0.049);

        builder.orb(
            lamp,
            light(0xff_d6_35),
            -3.627 + s * 0.654,
            1.643,
            29.776,
            0.081,
            0.081,
            0.011,
        );
    }

    builder.pose(-7.329, 0.308, 29.829, 0, () => coffee(builder));
    builder.pose(1.233, 0.326, 30.126, 0, () => waterKiosk(builder));

    for (let i = 0; i < 3; i++) {
        const u = -9.337 + i * 0.493;

        builder.line(
            metal,
            iron,
            [
                [u, 0.223, 29.924],
                [u, 0.567, 29.933],
                [u, 0.718, 30.137],
                [u, 0.719, 30.548],
                [u, 0.531, 30.778],
                [u, 0.222, 30.773],
            ],
            0.036,
            0.036,
            7,
        );
    }

    for (const [x, z] of [
        [-7.452, 31.154],
        [7.973, 30.22],
    ]) {
        box(metal, 0x45_49_49, x, 0.739, z, 0.405, 0.942, 0.447);
        box(metal, 0x1d_24_28, x, 1.044, z + 0.228, 0.34, 0.147, 0.023);
        box(metal, 0x60_64_65, x, 1.222, z, 0.442, 0.051, 0.462, 0, 0.107);
    }

    level();
};

const wingWall = builder => {
    const {box, metal, level} = builder;
    box(metal, 0x54_54_57, 4.279, 5.166, 29.58, 7.471, 11.02, 0.252);

    for (let i = 0; i < 6; i++) {
        box(metal, white, 1.183 + i * 1.234, 5.282, 29.668, 1.219, 10.744, 0.131);
    }

    box(metal, 0xe6_e1_d7, 4.285, 10.665, 29.604, 7.628, 0.102, 0.557);
    buildChizhikSign(builder, 4.272, 7.514, 29.891, 6.035, 0.868);

    buildChannelLetters(
        builder,
        'WILDBERRIES',
        4.312,
        6.304,
        29.948,
        4.109,
        0.364,
        white,
        0x73_23_58,
        0.126,
        0.722,
    );

    buildChannelLetters(
        builder,
        'OZON',
        4.92,
        5.473,
        29.928,
        1.959,
        0.363,
        white,
        0x14_31_aa,
        0.122,
        0.878,
    );

    level(315);
    box(metal, 0xc5_33_86, 3.096, 5.5, 29.947, 1.161, 0.421, 0.154);

    builder.panel(
        builder.letters('ПВЗ'),
        builder.light(0xff_ff_ff),
        3.099,
        5.503,
        30.051,
        0.91,
        0.352,
    );

    for (const y of [6.198, 7.369, 5.421]) {
        for (const s of [-1, 1]) {
            box(metal, iron, 4.31 + s * (y > 6 ? 1.724 : 0.784), y, 29.842, 0.042, 0.163, 0.214);
        }
    }

    level();
};

// the west end is split between a recessed two-storey window and a tall white sign wall
export const buildVlksm13VChizhik = builder => {
    const {metal, box, pose, level} = builder;
    box(builder.granite, 0x83_7b_6d, 0, -0.219, 0, 15.988, 1.486, 59.135);
    box(metal, 0x39_3e_43, 0, 5.141, -0.114, 15.844, 10.396, 58.756);
    box(metal, 0x3a_40_45, 0, 9.643, 29.377, 15.939, 1.391, 0.304);
    box(metal, 0x84_85_82, 0, 10.285, 0.007, 15.812, 0.2, 59.131);
    entryHall(builder);
    wingWall(builder);

    for (const s of [-1, 1]) {
        pose(s * 7.923, 0, 0, -s * half, () => {
            box(metal, 0x33_3b_41, 0, 5.118, 0.013, 59.139, 10.361, 0.116);
            box(metal, 0x27_2d_32, 0, 10.283, 0.078, 59.259, 0.187, 0.173);
            box(metal, tin, s * 27.791, 5.187, 0.076, 3.61, 10.897, 0.127);

            for (let j = 0; j < 3; j++) {
                box(metal, white, s * (26.591 + j * 1.208), 5.202, 0.147, 1.19, 10.941, 0.052);
            }

            box(metal, white, s * 27.824, 10.659, 0.035, 3.693, 0.107, 0.373);

            for (const u of [-25.531, -10.608, 5.039, 23.841]) {
                box(metal, iron, u, 4.6, 0.218, 0.153, 9.382, 0.118);
                box(metal, gray, u, 3.641, 0.366, 0.284, 0.347, 0.236);

                box(
                    builder.lamp,
                    builder.light(0xff_f0_db, 0.224),
                    u,
                    3.412,
                    0.396,
                    0.316,
                    0.043,
                    0.194,
                );
            }

            level(220);

            for (let i = 0; i <= 93; i++) {
                box(
                    metal,
                    i % 2 ? 0x36_3c_43 : 0x3a_41_48,
                    -25.722 + i * 0.55,
                    5.353,
                    0.079,
                    0.034,
                    9.688,
                    0.044,
                );
            }

            for (const u of s > 0 ? [10.138, -21.239] : [-15.142]) {
                box(metal, iron, u, 1.174, 0.154, 1.52, 2.782, 0.116);
                box(metal, gray, u, 1.176, 0.224, 1.376, 2.631, 0.065);
                box(metal, tin, u + 0.515, 1.046, 0.274, 0.097, 0.238, 0.052);
            }

            level();
        });
    }

    pose(0, 0, -29.561, PI, () => {
        for (const u of [-3.982, 1.821]) {
            box(metal, iron, u, 2.124, 0.068, 4.865, 4.876, 0.427);
            box(metal, 0x8c_90_95, u, 2.034, 0.283, 4.258, 4.202, 0.164);

            for (let j = 0; j < 11; j++) {
                box(metal, 0x66_69_6b, u, 0.135 + j * 0.372, 0.376, 4.251, 0.037, 0.044);
            }
        }
    });

    for (const x of [-6.001, 6.003]) {
        box(metal, 0x29_2d_2f, x, 10.295, -18.663, 2.469, 0.336, 5.823);
        box(metal, tin, x, 10.745, -18.636, 2.263, 0.791, 5.661);

        for (const z of [-20.392, -18.686, -16.981]) {
            builder.drum(metal, gray, x, 11.132, z, 0.707, 0.206, 0.744, 10);
        }
    }
};
