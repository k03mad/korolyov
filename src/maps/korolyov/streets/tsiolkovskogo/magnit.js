import {
    buildBalconies,
    buildEntrance,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {TSIOLKOVSKOGO_MAGNIT_PODIUM as front} from './block-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const red = 0xcf_19_28;
const crimson = 0x9b_19_29;
const black = 0x22_25_2b;
const white = 0xe6_e1_d8;
const green = 0x17_64_63;
const brass = 0xc6_ac_8b;
const width = 53.084;
const high = 27.979;
const dy = 2.819;

const stock = {
    color: 0xd9_c7_ae,
    tile: wallFinish.whiteBrick,
    kind: wallStyle.flat,
    h: dy,
    rows: 8,
    base: 4.768,
    width: 1.689,
    height: 1.681,
    seed: 0.477,
};

const optician = builder => {
    const {box, metal} = builder;

    buildShopBay(builder, -18.295, front + 0.088, 10.227, 0.398, 3.027, {
        n: 5,
        id: 12,
        sill: 0.304,
        frame: green,
        transom: 2.156,
        tint: 0xaf_ce_ca,
    });

    buildShopBay(builder, -10.977, front + 0.074, 3.767, 0.277, 3.217, {
        n: 3,
        door: 1,
        sill: 0.057,
        id: 12,
        frame: green,
        transom: 2.29,
    });

    buildCladdingSheets(builder, green, -11.059, front + 0.191, 3.863, 2.822, 0.587);

    builder.panel(
        builder.letters('ОПТИКА'),
        0xc3_ec_e4,
        -11.064,
        3.088,
        front + 0.215,
        2.343,
        0.384,
    );

    buildChannelLetters(
        builder,
        'ОПТИКА',
        -15.807,
        3.962,
        front + 0.478,
        5.715,
        0.566,
        0xff_ff_ff,
        0x56_18_24,
        0.098,
    );

    const lens = builder.graphic('улица Циолковского · линзы', 384, 522, (ctx, w, h) => {
        ctx.fillStyle = '#bad065';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#edf7e2';
        ctx.beginPath();
        ctx.arc(168, 237, 221, 0, 2 * PI);
        ctx.fill();
        ctx.save();
        ctx.translate(182, 229);
        ctx.rotate(-0.417);

        for (const s of [-1, 1]) {
            ctx.strokeStyle = '#184732';
            ctx.lineWidth = 15;
            ctx.beginPath();
            ctx.ellipse(81 * s, 0, 65, 57, 0.041, 0, 2 * PI);
            ctx.stroke();
            ctx.fillStyle = '#b8d7b1';
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(143 * s, -18);
            ctx.lineTo(166 * s, -99);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(0, 0, 19, PI, 2 * PI);
        ctx.stroke();
        ctx.restore();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#184959';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ПРОВЕРКА ЗРЕНИЯ', 181, 84, 334);
        ctx.font = '900 48px Arial';
        ctx.fillText('ОПТИКА', 180, 371);
        ctx.fillStyle = '#19837a';
        ctx.fillRect(0, 433, w, 89);
        ctx.font = 'bold 26px Arial';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('ОЧКИ   •   ЛИНЗЫ', 182, 478);
    });

    builder.panel(lens, 0xff_ff_ff, -16.258, 1.841, front + 0.238, 1.892, 2.32);

    builder.box(
        builder.concrete,
        0xa6_9b_8a,
        -11.073,
        0.218,
        front + 0.528,
        3.769,
        0.233,
        1.107,
        0,
        0.097,
    );

    box(metal, 0x1d_38_36, -18.257, 0.594, front + 0.147, 10.412, 0.282, 0.127);
    box(metal, white, -18.257, 0.741, front + 0.191, 10.413, 0.087, 0.184);
};

const fans = builder => {
    const {box, metal} = builder;

    builder.pose(-3.646, builder.ground(-3.643, 12.941), front + 0.681, 0, () => {
        box(metal, 0x6a_63_60, 0, 0.213, 0, 2.891, 0.126, 0.936);

        for (const s of [-1, 1]) {
            box(metal, 0x65_4d_44, s * 1.295, 0.111, 0, 0.115, 0.267, 0.874);
            box(metal, 0xa7_a5_a1, s * 1.292, 0.176, 0, 0.168, 0.056, 0.914);
        }

        box(metal, 0xca_cb_c6, 0, 0.938, 0, 2.884, 1.282, 0.823);

        for (const s of [-1, 1]) {
            const x = 0.73 * s;

            builder.pose(x, 0.932, 0.429, 0, () => {
                builder.pose(
                    0,
                    0,
                    0,
                    0,
                    () => {
                        builder.drum(builder.matte, black, 0, 0, 0, 0.559, 0.122, 0.557, 17);

                        builder.drum(
                            builder.matte,
                            0x11_15_18,
                            0,
                            0.07,
                            0,
                            0.461,
                            0.057,
                            0.471,
                            18,
                        );
                    },
                    1,
                    half,
                );

                builder.level(111);

                for (let i = 0; i < 8; i++) {
                    const a = i * PI * 0.25;

                    box(
                        metal,
                        0x39_3e_3d,
                        0.273 * Math.cos(a),
                        0.273 * Math.sin(a),
                        0.086,
                        0.381,
                        0.112,
                        0.033,
                        0,
                        0.034,
                        a - 0.304,
                    );

                    box(builder.matte, 0x13_18_1b, 0, 0, 0.111, 1.102, 0.017, 0.024, 0, 0, a * 0.5);
                }

                builder.orb(metal, 0x7d_77_72, 0, 0, 0.118, 0.089, 0.092, 0.03, 8);
                builder.level();
            });
        }

        builder.line(
            metal,
            0x4c_49_47,
            [
                [-1.408, 0.422, -0.168],
                [-2.116, 0.429, -0.188],
                [-2.287, 1.876, -0.501],
            ],
            0.061,
            0.059,
            6,
        );
    });
};

const grocer = builder => {
    const {box, metal, matte} = builder;

    const label = buildStoreStrips(builder, 'магнит 23а', [
        'magnit',
        ['ОПТИКА', '165451', 'ffffff'],
    ]);

    box(builder.concrete, 0x42_42_3f, 0.222, 1.994, 8.52, 51.439, 5.151, 7.63);

    for (const s of [-1, 1]) {
        const x = s > 0 ? 25.901 : -25.514;

        builder.pose(x, 0, 8.498, -s * half, () => {
            buildCladdingSheets(builder, white, 0, 0.177, 7.918, -0.551, 4.675);
            buildCladdingSheets(builder, 0x32_35_3a, 0, 0.216, 7.984, -0.632, 1.271);
            buildCladdingSheets(builder, red, 0, 0.312, 8.174, 3.451, 1.178, 1.764, 0.609, crimson);
        });
    }

    builder.pose(0.227, 0, front, 0, () => {
        buildCladdingSheets(builder, white, 0, 0.054, 51.507, -0.448, 4.031);
        buildCladdingSheets(builder, 0x39_3c_42, 0, 0.079, 51.621, -0.611, 1.259);
        buildCladdingSheets(builder, red, 0, 0.404, 51.931, 3.431, 1.179, 1.816, 0.594, 0x67_1f_25);
        box(metal, crimson, 0, 3.409, 0.158, 52.141, 0.089, 0.647);

        for (let i = -5; i <= 5; i++) {
            const x = 4.874 * i;
            box(metal, black, x, 4.42, 0.552, 0.291, 0.09, 0.311, 0, -0.469);

            box(
                builder.lamp,
                builder.light(0xff_ef_df, 0.706),
                x,
                4.369,
                0.573,
                0.242,
                0.043,
                0.262,
                0,
                -0.469,
            );
        }
    });

    box(metal, 0x74_70_6a, 0.169, 4.613, 8.731, 52.058, 0.107, 8.337);
    box(metal, 0x62_5e_55, 0.22, 4.721, front + 0.404, 52.092, 0.078, 0.199);

    for (const x of [-18.717, 4.316, 7.477]) {
        box(metal, 0x98_98_9b, x, 4.924, 7.923, 2.337, 0.644, 1.688);
        box(metal, 0x43_48_47, x, 4.977, 8.793, 1.883, 0.337, 0.056);
        box(metal, 0xb7_b5_b2, x, 5.304, 7.901, 2.487, 0.143, 1.847);
    }

    optician(builder);

    for (const [x, w, id] of [
        [-1.833, 7.923, 16],
        [6.758, 8.913, 17],
    ]) {
        buildShopBay(builder, x, front + 0.111, w, 0.169, 3.273, {
            n: 7,
            frame: white,
            sill: 0.578,
            transom: 2.646,
            id,
            tint: 0xe8_e5_e2,
        });
    }

    label(0, 2.117, 4.038, front + 0.571, 5.852, 0.941);

    buildShopBay(builder, 18.069, front + 0.12, 10.964, -0.044, 3.428, {
        n: 10,
        door: 4,
        leaves: 2,
        frame: white,
        sill: 0.089,
        transom: 2.602,
        id: 16,
        tint: 0xd6_e0_e1,
    });

    for (const x of [13.279, 22.697]) {
        box(metal, 0xa7_18_22, x, 1.674, 14.344, 0.571, 3.838, 0.658);
        box(metal, 0xbf_20_2d, x, 1.743, 14.697, 0.635, 3.758, 0.095);
        box(metal, 0x34_2a_26, x, 0.038, 14.389, 0.693, 0.416, 0.751);
    }

    box(metal, red, 17.989, 3.456, 13.511, 10.916, 0.884, 2.46);

    buildCladdingSheets(
        builder,
        red,
        17.99,
        14.813,
        10.999,
        3.017,
        1.114,
        1.794,
        0.554,
        0x88_21_2a,
    );

    label(0, 17.971, 3.584, 14.948, 7.451, 1.044);

    for (const x of [14.847, 17.972, 21.097]) {
        box(builder.lamp, builder.light(0xff_f0_d7), x, 2.967, 13.478, 1.093, 0.059, 0.469);
    }

    box(matte, 0x97_92_8a, 17.954, -0.078, 13.436, 10.566, 0.235, 2.17);
    addAddressPlate(builder, 'Циолковского', '23А', -24.331, 2.791, front + 0.171);
    fans(builder);
};

export const buildTsiolkovskogo23A = builder => {
    const {box, metal} = builder;
    box(builder.concrete, brass, 0.163, 13.614, -0.17, 52.716, 28.639, 9.832);
    const end = high - 0.784;

    builder.pose(0, 0, 5.006, 0.0105, () => {
        buildElevation(builder, {...stock, w: 53.114, n: 16, z: 0.048});

        for (let j = 0; j < 7; j++) {
            const x = (j - 3) * 7.436;
            const color = [0xe4_db_d3, 0xe8_e5_e3, 0xd5_cc_bf][j % 3];

            buildBalconies(builder, {
                x,
                z: 0.066,
                w: 6.873,
                n: 2,
                base: stock.base,
                h: dy,
                rows: 8,
                depth: 1.066,
                color,
                seed: 0.184 * j + 0.077,
                kind: wallStyle.loggia,
                tile: wallFinish.rib,
                sides: false,
                band: 0xc2_b7_a3,
            });

            box(builder.plaster, brass, x - 3.442, 15.711, 0.541, 0.296, 22.943, 1.119);

            for (let f = 0; f < 8; f++) {
                const y = stock.base + f * dy;
                box(builder.granite, color, x, y + 0.287, 1.147, 7.199, 0.592, 0.092);
                box(metal, 0x92_85_71, x, y + 0.051, 1.211, 7.312, 0.097, 0.097);
            }

            if (j % 2) {
                buildCondenser(builder, x + 2.282, 9.663, 1.191);
            }
        }

        box(builder.concrete, brass, 0, 27.635, 0.033, width, 0.993, 0.197);
    });

    for (const s of [-1, 1]) {
        builder.pose(s < 0 ? -26.381 : 26.566, 0, -0.079, -s * half, () => {
            buildElevation(builder, {
                ...stock,
                w: 10.47,
                n: 3,
                seed: 0.263 + s * 0.419,
                base: 0.461,
                h: 3.021,
                rows: 9,
                width: 0,
            });

            box(builder.concrete, 0x85_5b_54, 0, -0.116, 0, 10.483, 1.235, 0.169);
            box(builder.concrete, brass, 0, 27.832, 0, 10.512, 0.403, 0.188);
        });
    }

    builder.pose(0, 0, -5.246, PI, () => {
        buildElevation(builder, {
            ...stock,
            w: 53.157,
            n: 16,
            z: 0.067,
            base: 0.631,
            h: 4.19,
            rows: 1,
        });

        buildElevation(builder, {...stock, w: 53.157, n: 16, z: 0.061, color: 0xdf_bf_9d});
        box(builder.concrete, 0x98_65_57, 0, 0.062, 0.015, width, 1.171, 0.177);
        box(metal, 0x65_67_65, 0, 27.677, 0, width, 1.147, 0.204);

        for (const x of [-17.2, 0, 17.8]) {
            buildBalconies(builder, {
                x,
                z: 0.079,
                w: 6.11,
                n: 2,
                base: 4.752,
                h: dy,
                rows: 8,
                depth: 1.142,
                color: 0xb8_a7_9a,
                seed: 0.325 + x,
                kind: wallStyle.loggia,
            });

            buildEntrance(builder, x, 0, builder.ground(-x, -6.431), {
                color: 0xdc_d6_cc,
                door: 0x99_2d_21,
                posts: false,
            });
        }

        for (const x of [-25.822, -9.641, 9.198, 25.932]) {
            buildRainPipe(builder, x, end, 0.16);
        }
    });

    buildTowerRoof(builder, width + 0.19, 10.714, high, 0.736);
    grocer(builder);
};
