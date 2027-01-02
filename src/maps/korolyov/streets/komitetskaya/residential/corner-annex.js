import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';

const sides = [-1, 1];
const red = 0x9d_36_34;
const warm = 0xef_df_b9;
const white = 0xee_ea_dc;
const dark = 0x40_39_33;

const buildPortal = builder => {
    const {box, metal, matte, level} = builder;
    box(metal, red, 0, 3.239, -1.082, 7.855, 6.722, 2.184);
    box(metal, warm, -1.509, 5.048, 0.065, 3.233, 3.581, 0.132);
    box(metal, red, -1.391, 8.034, 0.048, 5.356, 0.849, 0.358);

    for (const x of [-3.519, 0.737]) {
        box(metal, red, x, 5.417, 0.131, 1.092, 4.973, 0.389);
    }

    buildGlassRibbon(
        builder,
        [
            [-2.965, 0.167],
            [0.163, 0.167],
        ],
        3.279,
        5.897,
        {n: 4, rows: 3, tint: white, split: false},
    );

    box(metal, 0xa5_a4_92, 0, 3.122, 0.317, 8.247, 0.111, 1.466, 0, 0.062);
    box(matte, warm, 0, 3.018, 0.289, 8.045, 0.133, 1.342);

    for (const x of [-3.536, 0.142, 3.779]) {
        box(metal, warm, x, 1.407, 0.261, 0.443, 3.221, 0.564);
    }

    // белый тамбур с оклеенными нижними стёклами
    box(metal, white, -1.709, 1.437, 0.067, 2.453, 2.912, 0.104);

    for (const s of sides) {
        for (const [x, w] of [
            [0.364, 0.647],
            [0.948, 0.411],
        ]) {
            box(matte, 0x9a_b2_ad, -1.709 + s * x, 1.309, 0.139, w, 1.665, 0.052);
            box(matte, 0x82_9a_88, -1.709 + s * x, 0.258, 0.139, w, 0.351, 0.052);
        }

        box(matte, 0x43_52_54, -1.709 + s * 0.952, 2.564, 0.138, 0.413, 0.596, 0.059);
    }

    box(matte, 0xac_bd_b5, -1.709, 2.576, 0.122, 1.323, 0.535, 0.061);
    box(metal, warm, -1.694, 2.941, 0.219, 3.217, 0.202, 0.377);
    level(141);

    // силуэт стрекозы на левой створке
    for (const s of sides) {
        for (const t of sides) {
            box(
                matte,
                0x32_56_41,
                -2.066 + s * 0.071,
                1.79 + t * 0.038,
                0.177,
                0.138,
                0.047,
                0.012,
                0,
                0,
                s * t * 0.445,
            );
        }
    }

    box(matte, 0x35_44_32, -2.066, 1.771, 0.179, 0.023, 0.217, 0.015);

    for (let i = 0; i < 32; i++) {
        box(metal, white, (i - 15.5) * 0.255, 3.174, 0.339, 0.08, 0.048, 1.462, 0, 0.061);
    }

    for (const s of sides) {
        box(metal, dark, -1.709 + s * 0.12, 1.098, 0.213, 0.038, 0.286, 0.069);
        box(metal, white, -1.709 + s * 0.729, 1.117, 0.214, 0.052, 2.159, 0.088);
    }

    level();
};

const buildShutters = builder => {
    const {box, metal} = builder;
    box(metal, red, 0, 3.226, -1.072, 6.192, 6.803, 2.17);
    box(metal, warm, 0.058, 4.924, 0.027, 6.084, 3.28, 0.157);
    buildCondenser(builder, 2.361, 3.617, 0.136);

    for (const x of [-0.943, 1.007]) {
        buildElevation(builder, {
            x,
            w: 1.403,
            z: 0.038,
            base: 1.063,
            h: 1.593,
            tile: wallFinish.siding,
            width: 0,
            color: 0xcb_cb_c3,
        });

        box(metal, white, x, 2.728, 0.123, 1.472, 0.167, 0.184);

        for (let i = 0; i < 13; i++) {
            box(metal, 0x81_81_77, x, 1.117 + i * 0.121, 0.054, 1.409, 0.018, 0.035);
        }
    }
};

const buildServiceCorner = builder => {
    const {box, metal, pose, level} = builder;
    // ниша под общей крышей с выходом к переулку и лестницей на кровлю
    box(metal, red, 0, 0.106, 0, 6.58, 0.432, 0.231);
    box(metal, white, 1.369, 1.284, 0.126, 1.486, 2.286, 0.116);
    box(metal, dark, 0.827, 1.161, 0.213, 0.047, 0.224, 0.056);
    box(metal, 0xba_b5_a9, 1.37, 0.024, 0.174, 1.541, 0.154, 0.302);
    box(metal, 0xa8_a9_a1, 0, 3.059, 0.733, 6.819, 0.127, 1.618, 0, 0.054);

    for (const [x, z, a] of [
        [0.474, 0, 0],
        [3.3, 1.775, Math.PI * 0.5],
    ]) {
        pose(x, 0, z, a, () => {
            for (const s of sides) {
                box(metal, white, s * 0.776, 4.612, 0.083, 0.792, 1.599, 0.207);

                buildGlassRibbon(
                    builder,
                    [
                        [s * 0.776 - 0.31, 0.198],
                        [s * 0.776 + 0.31, 0.198],
                    ],
                    3.963,
                    5.306,
                    {n: 1, rows: 2, split: false},
                );
            }
        });
    }

    level(248);

    for (const x of [2.403, 2.912]) {
        builder.line(
            metal,
            dark,
            [
                [x, 3.461, 0.277],
                [x, 6.878, 0.277],
                [x, 7.151, 0.042],
                [x, 7.144, -0.217],
                [x, 6.581, -0.372],
            ],
            0.041,
        );
    }

    for (let i = 0; i < 11; i++) {
        box(metal, dark, 2.655, 3.58 + i * 0.313, 0.277, 0.56, 0.035, 0.038);
    }

    level();
};

export const buildCornerAnnex = builder => {
    const {box, metal, pose} = builder;

    pose(0, builder.ground(-54.728, 2.299), 0, 0, () => {
        for (const [x, z, w, d] of [
            [-47.906, -3.501, 13.787, 13.791],
            [-44.794, 6.337, 6.802, 5.904],
            [-41.216, 4.748, 0.4, 2.706],
        ]) {
            box(metal, warm, x, 3.023, z, w, 6.892, d);
            box(metal, red, x, 6.146, z, w + 0.041, 0.966, d + 0.023);
            box(metal, 0x6a_67_5f, x, 6.622, z, w + 0.081, 0.098, d + 0.092);
        }

        box(metal, white, -44.782, 2.811, 9.313, 6.146, 5.846, 0.066);

        for (const s of sides) {
            box(metal, red, -44.799 + s * 3.189, 3.122, 9.251, 0.402, 6.859, 0.148);
        }

        pose(-55.8, 0, -0.4, Math.atan2(7.6, 2), () => buildPortal(builder));
        pose(-56.8, 0, -7.3, Math.PI * 0.5, () => buildShutters(builder));
        pose(-51.5, 0, 3.4, 0, () => buildServiceCorner(builder));

        pose(-41.395, 0, 7.706, -Math.PI * 0.5, () => {
            box(metal, red, 0, 1.239, 0.068, 3.15, 3.041, 0.097);
            box(metal, dark, 0.169, 1.188, 0.167, 1.109, 2.341, 0.124);

            for (const s of sides) {
                box(
                    metal,
                    0x69_60_55,
                    0.168 + s * 0.427,
                    2.555,
                    0.556,
                    0.986,
                    0.091,
                    1.157,
                    0,
                    0,
                    -s * 0.229,
                );
            }
        });
    });
};
