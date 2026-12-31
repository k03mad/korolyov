import {buildPlinth} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildShopGable} from './shop-canopies.js';

const white = 0xee_de_cd;
const cherry = 0xb4_1b_1f;
const green = 0x42_8e_34;
const ridge = 0x53_37_32;
const gray = 0x61_59_56;
const red = 0xd1_14_1e;

export const buildPushkinaMagnit = (builder, b) => {
    const {box, metal} = builder;

    const strips = buildStoreStrips(builder, 'pushkina-one', [
        ['МАГНИТ', 'f6f1e7', 'c41222'],
        'zdravCity',
    ]);

    tracedWalls(builder, b, b.height, 0xee_ea_e3, (i, w) => {
        buildPlinth(builder, w, 0.025, 0.592, -0.844, cherry);
        box(metal, red, 0, 3.713, 0.059, w, 0.919, 0.139);

        if (i === 2) {
            buildShopBay(builder, -1.7, 0.117, 14.499, 0.16, 3.035, {
                n: 11,
                id: 16,
                sill: 0.459,
                transom: 2.537,
                frame: white,
            });

            box(metal, white, -1.925, 3.724, 0.169, 5.673, 1.103, 0.122);
            strips(0, -1.925, 3.649, 0.246, 5.421, 0.791);

            buildChannelLetters(
                builder,
                'УНИВЕРСАМ',
                -1.865,
                4.181,
                0.277,
                2.526,
                0.189,
                cherry,
                gray,
                0.037,
            );

            buildShopBay(builder, 7.616, 0.128, 2.124, 0.016, 2.511, {
                n: 2,
                id: 16,
                door: 0,
                sill: 0.359,
                frame: white,
            });

            buildArchedAwning(builder, 7.613, 2.288, 2.949, 1.799, 0.708, red);

            for (const x of [6.399, 8.837]) {
                box(metal, gray, x, 1.273, 1.727, 0.046, 2.509, 0.047);
            }
        } else if (i === 3) {
            buildShopBay(builder, 0.197, 0.09, 3.427, 0.053, 2.866, {
                n: 3,
                id: 2,
                sill: 0.073,
                frame: white,
                door: 0,
            });

            strips(1, 0.125, 3.481, 0.157, 3.86, 0.715);
        } else if (i === 5) {
            box(metal, gray, 4.166, 1.667, 0.041, 3.788, 3.552, 0.123);
        }
    });
};

export const buildDeli = (builder, b) => {
    const strips = buildStoreStrips(builder, 'velikates', [
        ['ВЕЛИКАТЕС', '3e3737', 'f8d68d', 'МЯСО  •  СЫРЫ  •  МОЛОКО'],
    ]);

    tracedWalls(builder, b, b.height, 0xe2_df_d3, (i, w) => {
        if (i !== 1 && i !== 2) {
            return;
        }

        buildPlinth(builder, w, 0.066, 0.358, -0.813, 0x7d_34_36);
        builder.box(builder.metal, 0x4c_3a_3b, 0, 3.374, 0.107, w + 0.112, 0.879, 0.228);
        strips(0, 0, 3.346, 0.258, 3.821, 0.796);

        if (i === 2) {
            builder.box(builder.metal, 0x68_2f_39, 0, 2.927, 0.771, 5.377, 0.108, 1.594);

            buildShopBay(builder, -0.118, 0.098, 2.767, 0.102, 2.662, {
                n: 2,
                id: 18,
                door: 1,
                sill: 0.184,
                frame: 0xe9_e9_df,
            });
        } else {
            buildShopBay(builder, 1.759, 0.044, 1.639, 0.09, 2.527, {
                n: 2,
                id: 18,
                door: 0,
                frame: white,
            });
        }
    });
};

const groceries = (builder, w, sign) => {
    const {metal, box} = builder;
    const shell = 0x58_32_2f;
    box(metal, shell, 0, 3.549, 0.177, w, 1.112, 0.294);
    buildShopGable(builder, 0, 4.293, 0.171, w, 30.763, 2.388, ridge, 0x63_3f_37);

    buildChannelLetters(
        builder,
        'Мечтайка',
        0.283,
        5.113,
        0.296,
        5.295,
        0.728,
        0xff_f0_cc,
        0x9b_80_64,
        0.113,
    );

    sign(0, 0.263, 4.462, 0.327, 2.408, 0.477);

    for (const [x, span, id, door] of [
        [-5.562, 4.15, 3, 2],
        [-1.916, 2.868, 17, 1],
        [1.113, 2.717, 2, 1],
        [5.067, 4.865, 0, 1],
    ]) {
        buildShopBay(builder, x, 0.094, span, 0.056, 2.673, {
            id,
            door,
            n: span > 4 ? 4 : 3,
            sill: 0.264,
            frame: white,
        });
    }

    sign(1, -5.471, 3.537, 0.367, 3.294, 0.655);
    sign(2, -1.91, 3.519, 0.367, 2.867, 0.542);

    buildChannelLetters(
        builder,
        'АПТЕКА',
        1.112,
        3.493,
        0.35,
        2.759,
        0.524,
        green,
        0x19_3e_1e,
        0.083,
    );

    sign(3, 5.098, 3.491, 0.367, 4.711, 0.616);

    builder.pose(
        -5.586,
        2.755,
        1.179,
        0,
        () => box(metal, 0xf5_eb_ca, 0, 0, 0, 4.311, 0.092, 2.635),
        1,
        0.236,
    );

    for (const x of [-7.385, -3.872]) {
        box(metal, gray, x, 1.335, 2.261, 0.047, 2.771, 0.054);
    }

    builder.level(117);

    for (let i = 0; i < 5; i++) {
        const x = -7.147 + 0.729 * i;
        box(builder.matte, 0x84_5d_34, x, 0.496, 1.176, 0.701, 0.876, 0.701);

        box(
            builder.matte,
            [0x97_b1_32, 0xee_c0_37, 0x89_a0_39, 0xb9_29_25, 0xf0_a1_24][i],
            x,
            0.963,
            1.181,
            0.635,
            0.224,
            0.636,
        );
    }

    for (const x of [-4.302, -3.039, -1.789]) {
        buildAirConditioner(builder, x, 4.31, 0.533);
    }

    builder.level();
};

export const buildStationArcade = (builder, b) => {
    const sign = buildStoreStrips(builder, 'station-arcade', [
        ['ПРОДУКТЫ', 'f0ede7', '2e3439'],
        ['ФРУКТЫ', 'f2edf1', 'a63432'],
        ['ПИВБАЗАР', '573a36', 'fdefe6'],
        ['ВОСТОЧНАЯ КУХНЯ', '542b24', 'faf5eb'],
        ['ТАБА44КА', '302e2e', 'ffffff'],
        ['Авито', 'f4f4f4', '22935a'],
        ['ЦВЕТЫ', '5a3759', 'f0e2d4'],
        ['ШАУРМА', '2086ab', 'ffffff'],
    ]);

    tracedWalls(builder, b, 4.279, 0xe7_be_77, (i, w) => {
        buildPlinth(builder, w, 0.092, 0.691, -0.732, ridge);

        if (i === 3) {
            groceries(builder, w, sign);
        } else if (i === 2) {
            builder.box(builder.metal, ridge, 0, 3.975, 0.114, w, 0.632, 0.247);

            sign(7, -12.031, 0.513, 0.337, 2.382, 0.477);

            buildShopBay(builder, -12.031, 0.15, 5.729, 0.121, 2.638, {
                frame: white,
                n: 4,
                sill: 0.485,
                id: 0,
            });

            for (const [j, x, id] of [
                [4, -6.653, 17],
                [5, 0.678, 24],
                [6, 9.241, 19],
            ]) {
                buildShopBay(builder, x, 0.124, 4.519, 0.017, 2.644, {
                    frame: ridge,
                    n: 4,
                    sill: 0.213,
                    id,
                    door: 2,
                });

                sign(j, x, 3.215, 0.201, 4.676, 0.734);
                builder.box(builder.metal, ridge, x, 2.751, 0.827, 5.472, 0.121, 1.661);
            }
        }
    });
};

export const buildBristol = (builder, b) => {
    const {box, metal, concrete, rod} = builder;

    const sign = buildStoreStrips(builder, 'coop-shops', [
        ['АПТЕКА', '0e8854', 'ffffff'],
        ['ПАРИКМАХЕРСКАЯ', 'd74652', 'ffe6db'],
        ['МАГАЗИН У ДОМА', 'b21f1f', 'fff6e2'],
        'ymarket',
    ]);

    tracedWalls(builder, b, b.height, white, (i, w) => {
        buildPlinth(builder, w, 0.088, 0.848, -0.955, 0x84_7b_72);
        buildCladding(builder, 0, 0.138, w, 0.832, b.height, 0xeb_e8_e3, 1.674, 0.843);

        if (i !== 4) {
            return;
        }

        box(metal, cherry, 0, 4.296, 0.166, w, 0.667, 0.128);
        const outer = 4.175;

        for (const x of [-7.161, -3.781, 2.988, 6.843]) {
            buildShopBay(builder, x, 0.164, 2.063, 1.016, 2.926, {
                n: 2,
                frame: white,
                transom: 2.451,
                sill: 1.168,
                id: 17,
            });
        }

        sign(3, 1.793, 2.411, 0.204, 1.139, 0.311);
        sign(0, -7.161, 4.042, 0.292, 2.366, 0.552);
        sign(1, 0.173, 4.783, outer + 0.092, 3.617, 0.722);
        sign(2, 5.261, 4.276, 0.292, 4.179, 0.494);

        buildChannelLetters(
            builder,
            'WILDBERRIES',
            -3.562,
            4.284,
            0.258,
            3.421,
            0.452,
            0xf4_53_cc,
            0x81_24_63,
            0.077,
        );

        buildShopBay(builder, 0.149, 0.146, 2.034, 0.977, 2.562, {
            n: 2,
            door: 0,
            frame: gray,
            sill: 0.058,
            id: 17,
        });

        buildStoop(builder, 0.244, 0.143, 2.368, 0.977, 6, 0.16, 1.984, false);
        box(concrete, 0xa6_a1_98, -1.686, 0.428, 0.784, 1.495, 1.099, 1.378);

        builder.pose(
            -1.686,
            0.567,
            3.032,
            0,
            () => box(concrete, 0x98_8e_86, 0, 0, 0, 1.48, 0.142, 3.981),
            1,
            0.234,
        );

        const copper = 0x8e_48_28;
        box(metal, copper, 0.095, 3.812, outer, 4.275, 1.266, 0.375);

        for (const s of [-1, 1]) {
            const x = 0.095 + s * 1.952;
            box(metal, copper, x, 1.679, outer, 0.357, 3.666, 0.368);
            box(concrete, 0xa8_9b_8c, 0.244 + s * 1.232, 0.677, 1.019, 0.156, 1.691, 1.904);
            box(metal, copper, 0.095 + s * 1.986, 3.812, outer * 0.5, 0.285, 1.266, outer);
        }

        box(metal, 0xd3_c6_b8, 0.095, 3.746, outer * 0.5, 4.024, 0.317, outer);
        box(metal, red, 0.095, 3.761, outer + 0.223, 3.636, 0.794, 0.213);

        buildChannelLetters(
            builder,
            'Бристоль',
            0.095,
            3.773,
            outer + 0.362,
            3.216,
            0.61,
            0xff_f2_d3,
            0x7c_18_17,
            0.085,
        );

        buildEntryLights(builder, 0.095, 3.075, outer * 0.5, 3.832, 2);
        rod(metal, gray, [-2.462, 1.959, 1.211], [-2.462, 1.09, 4.962], 0.046);

        for (let j = 0; j < 4; j++) {
            box(metal, gray, -2.462, 1.373 - 0.274 * j, 1.211 + 1.246 * j, 0.042, 1.177, 0.043);
        }

        buildAirConditioner(builder, 5.151, 3.426, 0.226);
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.207, {
        tint: 0x91_69_4c,
        lift: 1.591,
        hip: 5.356,
        flues: 0,
        guards: false,
    });
};
