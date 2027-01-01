import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawMagnitLogo} from '../../../../city/shops/retail-logos.js';
import {buildBouquetDisplay} from '../../streets/tereshkovoy/flower-shop.js';

import {flowerShelves, marketHall, marketWing, marketYard, marketStalls} from './market-plan.js';

const zinc = 0x8c_8f_89;
const steel = 0x97_97_97;
const red = 0xd4_26_23;
const berry = 0xa8_20_23;
const iron = 0x45_46_4c;
const tin = 0xaa_a9_a1;
const white = 0xf5_f2_e7;
const cream = 0xe0_db_d0;
const brown = 0x4e_3b_2d;
const blue = 0x24_83_b5;

const stairs = builder => {
    const {box, metal, matte, level, rod} = builder;
    box(builder.concrete, 0xa1_98_8b, 0, 0.219, 0.823, 7.58, 0.726, 1.695);
    const n = 3;

    for (let i = 0; i < n; i++) {
        const y = 0.582 - 0.144 * (i + 1),
            z = 1.859 + i * 0.384;

        box(builder.concrete, 0xbf_b9_a9, 0, y - 0.261, z, 7.618, 0.526, 0.392);
        box(matte, 0xe5_ae_24, 0, y - 0.038, z + 0.199, 7.614, 0.103, 0.038);
    }

    for (const s of [-1, 1]) {
        const x = 3.526 * s;

        for (const [z, y] of [
            [0.256, 0.576],
            [1.458, 0.576],
            [2.718, 0.168],
        ]) {
            box(metal, iron, x, y + 0.477, z, 0.057, 0.978, 0.057);
        }

        for (const h of [0.31, 0.531, 0.991]) {
            const points = [
                [x, 0.576 + h, 0.22],
                [x, 0.576 + h, 1.482],
                [x, h + 0.168, 2.733],
            ];

            builder.line(metal, tin, points, 0.052, 0.052, 6);
        }
    }

    level(167);

    for (const stairsCount of [1.357, 2.048]) {
        for (const s of [-1, 1]) {
            const x = stairsCount + 0.066 * s;
            rod(metal, steel, [x, 0.648, 1.477], [x, 0.051, 3.154], 0.041, 0.046);
        }

        rod(
            metal,
            0x89_85_7e,
            [stairsCount, 0.615, 1.477],
            [stairsCount, 0.026, 3.154],
            0.143,
            0.047,
        );
    }

    box(matte, 0x50_48_40, 0.121, 0.597, 0.641, 3.135, 0.027, 0.93);
    level();
};

const buildWestWing = (builder, sign) => {
    const {box, metal, matte, level, rod} = builder;

    buildArcadeShell(builder, marketWing, 3.911, 0xb6_b6_b4, (i, w) => {
        if (i !== 1 && i !== 2) {
            return;
        }

        const side = i === 1;
        box(metal, blue, 0, 3.416, 0.289, w + 0.252, 0.892, 0.701);

        for (let j = 0; j < 5; j++) {
            box(metal, 0x1e_62_95, 0, 3.013 + j * 0.189, 0.647, w + 0.224, 0.022, 0.023);
        }

        if (side) {
            // со стороны Калинина половина витрины закрыта светлыми панелями
            buildShopBay(builder, -2.262, 0.048, 5.668, 0.091, 2.833, {
                id: 20,
                frame: blue,
                door: 2,
                n: 5,
                sill: 0.078,
                transom: 2.223,
            });

            for (let j = 0; j < 5; j++) {
                const x = 0.534 + (j + 0.5) * 0.943;
                box(metal, 0xaa_b3_be, x, 1.493, 0.063, 0.906, 2.871, 0.087);
                box(metal, blue, x - 0.464, 1.493, 0.1, 0.041, 2.886, 0.086);
            }

            for (const y of [0.873, 2.285]) {
                box(metal, blue, 2.921, y, 0.112, 4.632, 0.045, 0.086);
            }

            buildChannelLetters(
                builder,
                'У ПАЛЫЧА',
                -0.313,
                3.438,
                0.693,
                4.159,
                0.48,
                white,
                iron,
                0.083,
            );

            for (let j = 0; j < 6; j++) {
                const x = -1.13 + j * 1.158;
                box(metal, 0x40_56_67, x, 0.078, 0.297, 0.046, 0.563, 0.051);
            }

            box(metal, 0x3e_4d_5d, 1.765, 0.334, 0.296, 5.83, 0.063, 0.072);
        } else {
            buildShopBay(builder, -1.908, 0.054, 4.115, 0.123, 2.835, {
                id: 3,
                frame: blue,
                n: 4,
                door: 2,
                sill: 0.183,
            });

            box(metal, brown, -1.916, 3.414, 0.662, 4.238, 0.822, 0.09);
            sign(1, -1.924, 3.409, 0.722, 4.17, 0.758, 0);

            buildShopBay(builder, 1.517, 0.045, 2.663, 0.077, 2.865, {
                id: 17,
                frame: white,
                n: 3,
                door: 1,
                sill: 0.094,
                transom: 2.231,
            });

            buildChannelLetters(
                builder,
                'ТАБАК',
                1.494,
                3.41,
                0.701,
                2.019,
                0.383,
                berry,
                iron,
                0.06,
            );

            buildShopBay(builder, 3.452, 0.058, 1.049, 0.091, 2.831, {
                id: 20,
                n: 1,
                door: 0,
                frame: blue,
                sill: 0.043,
            });

            rod(metal, brown, [3.411, 3.442, 0.658], [3.411, 3.442, 0.737], 0.655, 0.66, 16);
            sign(2, 3.411, 3.445, 0.748, 0.599, 0.336, 0);
            box(metal, 0xd1_a7_3d, 2.959, 1.402, 0.521, 0.063, 3.119, 0.061);
        }

        level(153);

        for (let j = 0; j < 4; j++) {
            box(
                builder.lamp,
                builder.light(0xff_f1_ca, 1.113),
                (w * (j - 1.5)) / 4,
                2.957,
                0.39,
                0.166,
                0.024,
                0.139,
            );
        }

        level();
    });

    // у угла между двумя дверями стоит высокий уличный автомат
    box(metal, 0x32_48_5b, 12.827, 1.2, -10.787, 1.177, 2.585, 1.155);
    box(metal, 0x25_44_62, 12.827, 2.513, -10.787, 1.228, 0.122, 1.243);
    box(matte, 0x22_27_30, 12.827, 1.223, -10.188, 1.108, 2.332, 0.065);
    box(metal, 0x77_9e_45, 12.827, 2.221, -10.139, 1.084, 0.242, 0.067);
    box(metal, steel, 12.693, 0.853, -10.141, 0.522, 1.143, 0.073);
    box(matte, 0x32_3b_3d, 12.693, 0.94, -10.087, 0.416, 0.673, 0.057);
    box(metal, tin, 12.699, 0.593, -10.028, 0.476, 0.066, 0.148);
    box(matte, 0x58_94_42, 13.191, 1.232, -10.13, 0.263, 0.821, 0.086);

    for (let j = 0; j < 3; j++) {
        const [x, z] = marketYard[j],
            [u, v] = marketYard[j + 1];

        const length = Math.hypot(u - x, v - z);
        const turn = Math.atan2(v - z, u - x);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, turn, () => {
            box(builder.corrugated || metal, 0x96_9b_9d, 0, 0.941, 0, length + 0.039, 2.293, 0.134);
            box(metal, zinc, 0, 2.102, 0, length + 0.059, 0.063, 0.172);
            const n = Math.ceil(length / 2.103);

            for (let k = 0; k <= n; k++) {
                box(metal, iron, (k / n - 0.5) * length, 0.945, 0, 0.079, 2.361, 0.171);
            }
        });
    }
};

const buildMarketBillboard = builder => {
    const face = builder.graphic('podlipki-frunze-advert', 640, 410, (ctx, w, h) => {
        ctx.fillStyle = '#bd1b2b';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff5db';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 68px Georgia';
        ctx.fillText('ЦИРЮЛЬНИКЪ', 320, 54, 594);
        ctx.font = 'bold 24px Arial';
        ctx.fillText('ФЕДЕРАЛЬНАЯ СЕТЬ САЛОНОВ КРАСОТЫ', 320, 99, 585);
        ctx.fillRect(23, 118, 594, 3);
        ctx.fillRect(23, 278, 594, 3);
        ctx.font = 'bold 59px Arial';
        ctx.fillText('СТРИЖКА', 186, 167, 313);
        ctx.fillText('МАНИКЮР', 186, 235, 313);
        ctx.font = 'bold 143px Arial';
        ctx.fillText('499', 476, 208, 223);
        ctx.font = 'bold 38px Arial';
        ctx.fillText('Р', 607, 244);
        ctx.fillStyle = '#f3cb3d';
        ctx.fillRect(114, 316, 437, 68);
        ctx.beginPath();
        ctx.moveTo(77, 348);
        ctx.lineTo(117, 301);
        ctx.lineTo(117, 394);
        ctx.fill();
        ctx.fillStyle = '#34241b';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ул. Фрунзе 1Д, корп. 2', 325, 351, 413);
    });

    builder.panel(face, white, 0, 5.49, 0.309, 4.357, 2.78);
};

const gate = (builder, sign) => {
    const {box, metal, matte, level} = builder;
    box(metal, red, 0.106, 3.487, 0.166, 6.37, 1.094, 0.967);
    box(metal, berry, 0.106, 4.039, 0.15, 6.461, 0.097, 1.041);
    sign(0, 0.179, 3.461, 0.664, 3.847, 0.851, 0);

    buildShopBay(builder, 0.01, 0.16, 2.324, 0.583, 2.381, {
        n: 3,
        id: 16,
        door: 1,
        leaves: 2,
        frame: tin,
        sill: 0.041,
    });

    box(matte, berry, -1.374, 1.747, 0.182, 0.387, 2.314, 0.079);

    for (const s of [-1, 1]) {
        const x = 2.217 * s;
        box(metal, steel, x, 2.139, 0.101, 0.038, 3.61, 0.062);
        box(matte, berry, x, 0.684, 0.113, 0.137, 0.199, 0.092);

        for (const z of [-2.114, 0.162]) {
            box(metal, iron, x, 5.096, z, 0.078, 3.778, 0.075);
        }

        builder.rod(metal, iron, [x, 6.945, 0.162], [x, 4.276, -2.163], 0.064, 0.057);
        builder.rod(metal, iron, [x, 6.945, 0.162], [x, 6.214, -2.114], 0.044, 0.044);
    }

    for (const z of [-2.071, 0.188]) {
        for (const y of [4.031, 6.956]) {
            box(metal, iron, 0, y, z, 4.522, 0.078, 0.073);
        }
    }

    box(metal, berry, 0, 5.49, 0.239, 4.446, 2.852, 0.101);
    buildMarketBillboard(builder);

    builder.pose(3.266, 0, -0.115, -Math.PI * 0.5, () => {
        box(metal, red, 0, 3.487, 0.006, 1.498, 1.094, 0.405);
        sign(0, 0, 3.476, 0.217, 1.467, 0.548, 0);

        buildShopBay(builder, 0.254, -0.028, 0.948, 0.584, 2.359, {
            id: 16,
            n: 1,
            frame: tin,
            door: 0,
            sill: 0.042,
        });
    });

    for (const side of [-1, 1]) {
        const a = side * 2.995;
        builder.rod(metal, iron, [a, 6.11, 0.041], [0, 7.344, 0.041], 0.085, 0.102);
        box(metal, 0xb8_b8_af, a * 0.5, 6.74, -1.604, 3.261, 0.113, 3.334, 0, 0, -side * 0.39);

        builder.skin(
            matte,
            0xca_c9_c5,
            [
                [
                    [a, 6.096, 0.021, 0, 0],
                    [0, 6.096, 0.021, 1, 0],
                ],
                [
                    [0, 7.29, 0.021, 0, 1],
                    [0.001 * side, 7.29, 0.021, 1, 1],
                ],
            ],
            side > 0,
        );
    }

    level(224);

    for (let i = 0; i <= 7; i++) {
        const x = (i - 3.5) * 0.623;

        for (const y of [4.123, 6.864]) {
            box(metal, steel, x, y, 0.351, 0.044, 0.051, 0.035);
        }
    }

    for (let j = 0; j < 3; j++) {
        box(metal, steel, -1.359, 2.696 - j * 0.196, 0.219, 0.242, 0.112, 0.042);
        box(metal, iron, -1.359, 2.696 - j * 0.196, 0.242, 0.161, 0.032, 0.011);
    }

    level();
    stairs(builder);
};

const snackBar = (builder, w, h) => {
    const {box, metal, matte, level} = builder;
    box(builder.corrugated || matte, brown, 0, h * 0.5, 0.014, w - 0.013, h, 0.103);

    if (w > 6) {
        buildShopBay(builder, 1.814, 0.094, 4.736, 0.161, 2.693, {
            id: 11,
            n: 4,
            door: 2,
            frame: cream,
            sill: 0.147,
        });
    } else {
        buildShopBay(builder, 0, 0.103, w - 0.214, 0.145, 2.662, {
            id: 11,
            n: 4,
            door: 1,
            frame: cream,
            sill: 0.129,
        });
    }

    box(metal, 0x30_2d_28, 0, 3.298, 0.122, w + 0.153, 0.955, 0.452);
    const width = Math.min(w - 0.37, 5.536);

    if (w >= 6) {
        buildChannelLetters(
            builder,
            'Шаурма',
            -0.821,
            3.289,
            0.363,
            width * 0.51,
            0.484,
            white,
            iron,
            0.052,
        );

        buildChannelLetters(
            builder,
            'кофе',
            2.634,
            3.291,
            0.364,
            width * 0.35,
            0.455,
            white,
            iron,
            0.052,
        );

        const ring = Array.from({length: 25}, (_, j) => [
            1.097 + 0.303 * Math.cos((j * Math.PI) / 12),
            3.292 + 0.324 * Math.sin((j * Math.PI) / 12),
            0.374,
        ]);

        builder.line(metal, cream, ring, 0.022, 0.022, 5);
        box(metal, tin, 1.103, 3.256, 0.38, 0.108, 0.262, 0.034, 0, 0, -0.287);

        for (let i = 0; i < 3; i++) {
            box(metal, white, 0.984 + 0.064 * i, 3.447, 0.383, 0.038, 0.129, 0.036, 0, 0, -0.31);
        }

        return;
    }

    buildChannelLetters(
        builder,
        'ШАУРМА',
        -1.012,
        3.296,
        0.36,
        2.191,
        0.418,
        0xf0_73_37,
        iron,
        0.087,
    );

    buildChannelLetters(
        builder,
        'И ТОЧКА',
        1.148,
        3.296,
        0.36,
        1.978,
        0.401,
        0x43_c1_ad,
        iron,
        0.087,
    );

    level(182);

    for (const s of [-1, 1]) {
        box(metal, white, 0.019 + s * 0.137, 1.264, 0.268, 0.038, 0.461, 0.056);
    }

    level();
};

const flowerStall = (builder, w) => {
    const {box, metal, matte, level} = builder;
    const top = 3.696;
    box(metal, blue, 0, top - 0.404, 0.18, w + 0.136, 0.703, 0.426);
    box(metal, 0x20_69_93, 0, top - 0.006, 0.102, w + 0.151, 0.109, 0.642);

    for (let j = -1; j <= 1; j++) {
        box(metal, 0x30_9d_d1, 0, top - 0.341 + j * 0.23, 0.392, w - 0.022, 0.033, 0.059);
    }

    buildChannelLetters(builder, 'ЦВЕТЫ', -2.586, 3.346, 0.436, 2.538, 0.513, berry, iron, 0.092);

    buildChannelLetters(
        builder,
        'АЛИРА',
        2.274,
        3.346,
        0.436,
        2.356,
        0.497,
        0xda_33_3b,
        iron,
        0.084,
    );

    buildShopBay(builder, 1.293, 0.06, w - 3.037, 0.091, 2.906, {
        n: 7,
        door: 4,
        frame: blue,
        id: 8,
        sill: 0.32,
    });

    for (let i = 0; i < 3; i++) {
        box(metal, 0xb7_b5_ac, -4.865 + i * 0.971, 1.512, 0.062, 0.956, 2.917, 0.141);
    }

    builder.rod(metal, 0x15_45_78, [-0.193, 3.317, 0.39], [-0.193, 3.317, 0.547], 0.645, 0.654, 18);

    for (let j = 0; j < 5; j++) {
        const a = (2 * Math.PI * j) / 5;

        builder.rod(
            matte,
            berry,
            [-0.193 + 0.149 * Math.cos(a), 3.317 + 0.152 * Math.sin(a), 0.547],
            [-0.193 + 0.149 * Math.cos(a), 3.317 + 0.152 * Math.sin(a), 0.591],
            0.211,
            0.217,
            9,
        );
    }

    builder.rod(metal, 0xf2_b7_4e, [-0.193, 3.317, 0.592], [-0.193, 3.317, 0.628], 0.17, 0.169, 9);

    for (const [center, span] of flowerShelves) {
        level(203);
        const supports = Math.ceil(span / 3.092);

        for (let i = 0; i <= supports; i++) {
            const x = center + (0.5 - i / supports) * (span - 0.178);
            box(metal, iron, x, 0.538, 0.686, 0.047, 1.002, 0.048);
            box(metal, iron, x, 0.284, 0.434, 0.057, 0.063, 0.563);
        }

        for (const h of [0.309, 0.786]) {
            box(matte, 0x71_62_4c, center, h, 0.465, span, 0.047, 0.552);
            box(metal, blue, center, h + 0.073, 0.728, span, 0.106, 0.057);
        }

        level(99);
        const n = Math.floor(span / 0.504);

        for (let i = 0; i < n; i++) {
            const x = center + span * ((i + 0.5) / n - 0.5);
            buildBouquetDisplay(builder, x, 0.474, 0.498, 3, 0);

            if (i % 5 !== 0) {
                buildBouquetDisplay(builder, x, 0.938, 0.429, 5, 0);
            }
        }
    }

    level();
};

export const buildPodlipkiStationMarket = builder => {
    const {box, metal, matte, level} = builder;

    const sign = buildStoreStrips(builder, 'station market', [
        ['МАГНИТ', 'd51e23', 'ffffff', '', '900 99px Arial', drawMagnitLogo],
        ['ЛАВКА ТРАВ', '452e27', 'fffdeb'],
        ['У Палыча', '563a32', 'fff4c2', '', 'italic bold 102px Georgia'],
    ]);

    buildArcadeShell(builder, marketHall, 5.129, 0xba_b5_b0, (i, w) => {
        if (i === 5 || i === 6 || i === 7) {
            buildTowerWindows(builder, 0, 0.056, w, 0.091, 4.763, 1, cream);
        }

        if (i === 8 || i === 3 || i === 2) {
            buildTowerWindows(builder, 0, 0.032, w, 0.089, 4.739, 1, 0xc3_bd_b8);

            buildShopBay(builder, 0, 0.055, w - 0.596, 1.325, 2.529, {
                frame: tin,
                n: 2,
                id: 16,
                transom: 1.829,
            });

            box(metal, red, 0, 4.921, 0.218, w + 0.223, 0.989, 0.943);

            for (let j = 1; j <= 2; j++) {
                box(metal, berry, ((j - 1.5) * w) / 2, 4.921, 0.697, 0.023, 0.999, 0.014);
            }
        } else if (i === 4 || i === 9) {
            box(metal, red, 0, 4.935, 0.094, w + 0.636, 0.989, 0.742);
        }

        if (i === 11) {
            box(builder.corrugated || metal, 0xa9_a7_9c, 0, 1.737, 0.06, w, 3.722, 0.146);
            box(metal, zinc, 0, 3.568, 0.126, w, 0.144, 0.271);
            box(metal, iron, 6.36, 1.145, 0.165, 1.146, 2.563, 0.093);
            box(metal, 0x6a_6c_6c, 6.368, 1.157, 0.217, 1.03, 2.438, 0.074);
        }
    });

    buildWestWing(builder, sign);
    box(metal, 0x38_83_56, -6.073, 0.639, 1.743, 1.095, 1.428, 0.419);

    for (let j = 0; j < 3; j++) {
        box(metal, 0x4a_81_51, -6.073, 0.361 + j * 0.44, 1.884, 1.16, 0.101, 0.462);
        buildBouquetDisplay(builder, -6.073, 0.445 + j * 0.44, 1.844, 4, j % 2);
    }

    box(metal, tin, 0, 5.635, -1.48, 6.113, 1.126, 3.261);
    box(metal, steel, 0, 6.237, -1.486, 6.298, 0.187, 3.393);
    gate(builder, sign);

    buildArcadeShell(builder, marketStalls, 3.904, 0xbe_b9_b1, (i, w) => {
        if (i === 2) {
            flowerStall(builder, w);
        }

        if (i === 3 || i === 4) {
            snackBar(builder, w, 3.791);
        }

        if (i === 5) {
            box(builder.corrugated || metal, 0x66_62_5c, 0, 1.544, 0.047, w - 0.039, 3.666, 0.098);
            box(metal, iron, 0, 1.224, 0.013, 1.351, 2.355, 0.083);
            box(metal, zinc, 0, 1.247, 0.099, 1.239, 2.248, 0.092);
        }
    });

    for (let j = -1; j <= 1; j++) {
        const z = -10 + j * 3.674;
        box(metal, 0x74_73_74, -3.676, 5.646, z, 2.869, 0.991, 2.826);
        box(metal, zinc, -3.676, 6.214, z, 2.941, 0.16, 2.971);
    }

    level(274);

    for (let j = 0; j < 4; j++) {
        box(metal, steel, 1 + j * 0.531, 6.276, -15.12, 0.234, 2.566, 0.235);
    }

    for (const x of [-16, 1.033]) {
        box(matte, tin, x, 5.693, -13.6, 2.146, 1.433, 1.999);
    }

    level();
};
