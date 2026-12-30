import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch, roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements} from '../../buildings/facades/civic-facades.js';

import {oktyabrskayaArcadeColumns} from './twin-houses-plan.js';

const sides = [-1, 1],
    {PI} = Math;

const orange = 0xf1_5f_1b;
const white = 0xf4_f0_e5;
const cream = 0xe6_e1_d5;
const iron = 0x36_33_39;
const grey = 0x9f_9e_94;
const purple = 0xb8_8c_c0;
const lemon = 0xf7_a1_32;
const green = 0x15_8e_48;
const wine = 0xbc_25_33;

const column = (builder, u, v = 2.536) => {
    builder.drum(builder.matte, white, u, 1.779, v, 0.291, 3.719, 0.285, 15);
    builder.drum(builder.concrete, grey, u, 0.059, v, 0.324, 0.423, 0.327, 14);
    builder.box(builder.matte, white, u, 3.588, v, 0.873, 0.321, 0.877);
    builder.box(builder.matte, cream, u, 3.769, v, 1.019, 0.129, 0.991);
};

const enclosedDoor = (builder, x, drug) => {
    const {box, metal, matte} = builder;

    arch(builder, x, 2.369, 0.298, 3.081, 0.079, {
        fill: 0x45_53_53,
        top: 0,
        rim: cream,
        rise: 0.951,
        width: 0.147,
    });

    buildShopBay(builder, x, 0.239, 6.163, 0.031, 2.331, {
        n: 6,
        door: 1,
        leaves: 2,
        frame: white,
        sill: 0.047,
        id: drug ? 2 : 17,
        transom: 2.237,
    });

    for (const s of sides) {
        box(metal, white, x, 2.376, 0.337, 6.324, 0.104, 0.08);
        box(metal, white, x + 1.332 * s, 2.775, 0.369, 0.073, 0.773, 0.085);
        box(metal, white, x + 3.174 * s, 1.17, 0.23, 0.201, 2.489, 0.248);

        if (drug) {
            const u = x + 3.461 * s;
            builder.rod(metal, cream, [u, 3.36, 0.127], [u, 3.829, 3.29], 0.092);
            box(metal, white, u, 3.761, 1.883, 0.144, 0.123, 3.467);
            box(metal, grey, u, 1.929, 3.134, 0.115, 3.911, 0.109);
            builder.rod(metal, cream, [x, 3.721, 3.161], [u, 3.161, 3.161], 0.063);
        }
    }

    box(matte, cream, x, 1.621, 0.426, 0.312, 3.388, 0.205);
    box(metal, white, x, 1.476, 0.57, 0.126, 2.95, 0.067);
    box(metal, white, x + 1.614, 1.112, 0.377, 0.062, 2.227, 0.079);
    box(metal, white, x + 1.55, 0.374, 0.373, 2.774, 0.677, 0.067);

    if (drug) {
        box(builder.lamp, builder.light(0xd0_ea_ff), x - 2.612, 1.216, 0.384, 0.063, 2.281, 0.049);
    } else {
        for (const s of sides) {
            box(metal, orange, x + s * 1.485, 1.584, 0.459, 0.298, 0.413, 0.023);
            box(builder.matte, white, x + s * 1.48, 1.586, 0.478, 0.217, 0.217, 0.029);
        }
    }
};

const arcade = (builder, sign, x, v) => {
    const {box, metal} = builder;

    for (const [a, b, col] of [
        [-34.204, -2.548, white],
        [-2.546, 34.154, orange],
    ]) {
        const u = (a + b) * 0.5;
        const d = b - a;
        box(builder.matte, col, u, 4.173, 1.474, d, 0.867, 2.847);
        box(metal, grey, u, 4.685, 1.495, d + 0.089, 0.136, 3.107);
        box(metal, col === white ? cream : purple, u, 3.807, 2.935, d, 0.219, 0.162);

        for (let i = 0; i < d / 2.016; i++) {
            box(
                metal,
                col === white ? 0xb7_b7_b2 : 0xa9_45_2b,
                a + 2.015 * i,
                4.316,
                2.908,
                0.016,
                0.687,
                0.027,
            );
        }

        for (let u0 = a + 1.523; u0 < b - 0.735; u0 += 3.007) {
            box(
                builder.lamp,
                builder.light(0xff_eb_c4, 0.83),
                u0,
                3.687,
                1.672,
                0.612,
                0.048,
                0.172,
            );
        }
    }

    box(builder.matte, white, x, 4.341, 3.197, 7.421, 0.998, 0.913);
    box(metal, grey, x, 4.909, 3.182, 7.697, 0.147, 1.093);
    sign(0, x, 4.344, 3.691, 6.897, 0.762, 0.056);

    for (const d of sides) {
        const u = x + d * 3.402;
        box(builder.lamp, builder.light(green), u, 4.32, 3.673, 0.517, 0.142, 0.094);
        box(builder.lamp, builder.light(green), u, 4.32, 3.673, 0.149, 0.529, 0.099);
    }

    const mark = x + 0.413;

    for (const d of sides) {
        builder.orb(
            builder.lamp,
            builder.light(wine),
            mark + d * 0.073,
            4.356,
            3.734,
            0.108,
            0.103,
            0.057,
            8,
        );
    }

    box(metal, wine, mark, 4.274, 3.737, 0.199, 0.196, 0.059, 0, 0, 0.785);
    box(metal, 0xd9_56_23, v, 4.222, 3.007, 8.234, 0.937, 0.253);

    buildChannelLetters(
        builder,
        'ДИКСИ',
        v + 0.283,
        4.229,
        3.151,
        2.147,
        0.472,
        white,
        0x96_4a_2c,
        0.069,
    );

    builder.orb(metal, 0xef_73_32, v - 1.282, 4.248, 3.213, 0.338, 0.331, 0.059, 10);

    builder.panel(
        builder.letters('Д'),
        builder.light(white),
        v - 1.281,
        4.269,
        3.288,
        0.476,
        0.515,
    );

    sign(2, 26.561, 4.278, 3.017, 3.631, 0.722, 0.096);
    sign(3, -27.889, 4.259, 3.042, 5.713, 0.759);

    // projecting fascia at the return, with a shallower run where the lane passes the end wall
    builder.pose(-34.221, 0, 0.075, PI * 0.5, () => {
        box(metal, white, -2.832, 4.137, 0.472, 11.419, 0.737, 0.686);
        box(metal, grey, -2.845, 4.582, 0.452, 11.612, 0.176, 0.793);
        sign(4, -1.882, 4.163, 0.923, 6.18, 0.717);

        buildShopBay(builder, -2.124, 0.194, 2.431, 0.412, 2.337, {
            n: 2,
            door: 0,
            id: 6,
            frame: iron,
        });

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                grey,
                -2.13,
                0.286 - i * 0.156,
                0.427 + i * 0.246,
                2.618,
                0.247,
                0.628,
            );
        }
    });

    for (const x0 of [-1.111, 3.065, 7.592, 16.934, 21.252, 30.411]) {
        builder.rod(metal, iron, [x0, 4.597, 2.87], [x0, 4.948, 3.615], 0.05);
        box(metal, iron, x0, 4.972, 3.679, 0.328, 0.137, 0.199, 0, -0.415);

        box(
            builder.lamp,
            builder.light(0xff_df_ad, 0.835),
            x0,
            4.914,
            3.605,
            0.206,
            0.035,
            0.149,
            0,
            -0.415,
        );
    }
};

const baskets = (builder, x, z) => {
    const {metal, matte, box} = builder;
    const y = builder.ground(x, z);

    builder.pose(x, y, z, 0, () => {
        builder.drum(metal, iron, 0, 1.88, 0, 0.068, 3.958, 0.06, 8);
        builder.drum(metal, iron, 0, 0.311, 0, 0.146, 0.724, 0.089, 8);

        for (const s of sides) {
            builder.line(
                metal,
                iron,
                [
                    [0, 2.889, 0],
                    [0.247 * s, 3.284, 0],
                    [s * 0.842, 3.698, 0],
                    [1.016 * s, 3.483, 0],
                ],
                0.056,
            );

            builder.line(
                metal,
                iron,
                [
                    [0, 3.708, 0],
                    [0.345 * s, 3.455, 0],
                    [0.699 * s, 3.573, 0],
                ],
                0.044,
            );

            box(metal, iron, 1.021 * s, 3.27, 0, 0.028, 0.643, 0.028);
            builder.drum(matte, 0x85_46_33, s * 1.021, 2.88, 0, 0.219, 0.409, 0.433, 10);
            builder.orb(matte, 0x47_58_2f, s * 1.021, 3.101, 0, 0.467, 0.171, 0.437, 8);

            for (let j = 0; j < 13; j++) {
                const a = j * 2.39;

                let orbColor;

                if (j % 2) {
                    orbColor = 0xa0_26_4c;
                } else {
                    orbColor = j % 3 ? 0xdc_66_45 : lemon;
                }

                builder.orb(
                    matte,
                    orbColor,
                    s * 1.021 + 0.392 * Math.sin(a),
                    3.161 + 0.122 * Math.sin(6.6 * j),
                    0.372 * Math.cos(a),
                    0.101,
                    0.073,
                    0.106,
                    5,
                );
            }
        }
    });
};

export const buildOktyabrskayaArcade = (builder, w) => {
    const sign = buildStoreStrips(builder, 'october-9', [
        ['здравсити     аптека', 'efeeea', '138bbb', '', 'bold 99px Arial'],
        ['ОКНА', 'efeeea', 'a12e23'],
        ['КОФЕ', 'ef5b1d', 'fffffe'],
        ['ЮККА  |  МЕЖКОМНАТНЫЕ ДВЕРИ', 'f6f7ed', '19447e'],
        ['ОКНА   ЛАТЕРАЛЬ', 'f5f6ea', '214783'],
    ]);

    const {box, metal} = builder;

    casements(builder, 0, 0.113, w, 1, {
        base: 4.026,
        h: 3.164,
        n: 17,
        width: 1.482,
        height: 1.737,
        kind: wallStyle.sash,
        tint: cream,
        tile: wallFinish.render,
        plinth: 0,
        cap: 0,
    });

    box(builder.matte, 0xda_d7_ca, 0, 1.866, 0.104, w + 0.046, 4.227, 0.244);
    box(builder.concrete, grey, 0, 0.042, 0.154, w + 0.074, 1.117, 0.277);
    box(metal, grey, 0, 7.097, 0.081, w + 0.139, 0.163, 0.526);

    const drug = -6.082,
        market = 14.435;

    for (const x of oktyabrskayaArcadeColumns) {
        column(builder, x);
    }

    for (const u of [
        -31.831, -28.058, -24.077, -20.202, -16.133, -11.982, -0.192, 3.971, 8.235, 20.565, 24.546,
        28.457, 32.238,
    ]) {
        if (u < -16 || u > 20) {
            if (u === -31.831 || u === 20.565) {
                continue;
            }

            buildShopBay(builder, u, 0.254, 1.707, 1.314, 1.743, {
                n: 2,
                id: u < 0 ? 6 : 17,
                sill: 0.041,
                transom: 1.243,
                frame: white,
            });
        } else {
            roundLight(builder, u, 0.27, 1.046, 2.357, 2.215, {
                rise: 1.073,
                frame: white,
                tint: 0xd9_d3_c7,
                bays: 1,
                jamb: 0.177,
                lintel: white,
            });

            box(builder.matte, 0xca_c6_b9, u, 1.882, 0.438, 2.194, 1.692, 0.083);
        }
    }

    enclosedDoor(builder, drug, true);
    enclosedDoor(builder, market, false);
    arcade(builder, sign, drug, market);

    for (const x of [10.26, 18.558]) {
        const v = 8.437;
        box(builder.concrete, white, x, 0.487, v, 0.871, 1.096, 0.873);
        box(metal, iron, x, 1.045, v, 0.692, 0.038, 0.684);

        for (let k = 0; k < 4; k++) {
            box(metal, grey, x - 0.29 + 0.19 * k, 0.491, v + 0.449, 0.062, 0.859, 0.041);
        }
    }

    baskets(builder, 9.712, 11.611);
};
