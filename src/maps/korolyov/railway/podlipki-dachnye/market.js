import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawMagnitLogo} from '../../../../city/shops/retail-logos.js';
import {buildBouquetDisplay} from '../../streets/tereshkovoy/flower-shop.js';

import {podlipkiMarketWalls, podlipkiMarketStalls} from './station-square-plan.js';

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

const gate = (builder, sign) => {
    const {box, metal, matte, level} = builder;
    box(metal, red, 0.106, 3.487, 0.166, 6.37, 1.094, 0.967);
    box(metal, berry, 0.106, 4.039, 0.15, 6.461, 0.097, 1.041);
    sign(0, 0.179, 3.461, 0.664, 3.847, 0.851, 0);

    buildShopBay(builder, 0.01, 0.16, 2.324, 0.583, 2.381, {
        n: 3,
        id: 1,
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
    sign(1, 0, 6.12, 0.308, 4.355, 1.414, 0);
    sign(2, 0, 4.735, 0.308, 4.355, 1.284, 0);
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
            id: 5,
            n: 4,
            door: 2,
            frame: cream,
            sill: 0.147,
        });
    } else {
        buildShopBay(builder, 0, 0.103, w - 0.214, 0.145, 2.662, {
            id: 5,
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
            'КОФЕ',
            0.648,
            3.288,
            0.362,
            width * 0.328,
            0.407,
            white,
            iron,
            0.054,
        );

        buildChannelLetters(
            builder,
            'ХОТ-ДОГ',
            2.828,
            3.288,
            0.362,
            width * 0.358,
            0.346,
            white,
            iron,
            0.054,
        );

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

    buildShopBay(builder, 0.411, 0.06, w - 1.236, 0.091, 2.906, {
        n: 8,
        door: 1,
        frame: blue,
        id: 8,
        sill: 0.32,
    });

    level(203);

    for (const x of [-3.566, 0.138, 3.843]) {
        box(metal, iron, x, 0.538, 0.686, 0.047, 1.002, 0.048);
        box(metal, iron, x, 0.284, 0.434, 0.057, 0.063, 0.563);
    }

    for (const h of [0.309, 0.786]) {
        box(matte, 0x71_62_4c, 0.124, h, 0.465, 7.697, 0.047, 0.552);
        box(metal, blue, 0.124, h + 0.073, 0.728, 7.697, 0.106, 0.057);
    }

    level(99);

    for (let i = 0; i < 14; i++) {
        const x = -3.285 + i * 0.511;
        buildBouquetDisplay(builder, x, 0.474, 0.498, 3, 0);

        if (i % 5 !== 0) {
            buildBouquetDisplay(builder, x, 0.938, 0.429, 5, 0);
        }
    }

    level();
};

export const buildPodlipkiStationMarket = builder => {
    const {box, metal, matte, level} = builder;

    const sign = buildStoreStrips(builder, 'station market', [
        ['МАГНИТ', 'd51e23', 'ffffff', '', '900 99px Arial', drawMagnitLogo],
        ['ЦИРЮЛЬНИКЪ', 'c3272c', 'ffffff', 'САЛОН КРАСОТЫ', 'bold 77px Georgia'],
        ['СТРИЖКА  499 ₽', 'bf1c24', 'fff4d8', 'ВХОД ВО ДВОРЕ   →'],
        ['У Палыча', '225e94', 'fff5cc', '', 'italic 87px Georgia'],
        ['АЛИРА', '2389ba', 'dd2338'],
        ['ТАБАК', '3b3031', 'fff3bb'],
    ]);

    buildArcadeShell(builder, podlipkiMarketWalls, 5.129, 0xba_b5_b0, (i, w) => {
        if (i === 5 || i === 6 || i === 7) {
            buildTowerWindows(builder, 0, 0.056, w, 0.091, 4.763, 1, cream);
        }

        if (i === 8 || i === 3) {
            buildTowerWindows(builder, 0, 0.032, w, 0.089, 4.739, 1, 0xc3_bd_b8);

            buildShopBay(builder, 0, 0.055, w - 0.596, 1.325, 2.529, {
                frame: tin,
                n: 2,
                id: 1,
                transom: 1.829,
            });

            box(metal, red, 0, 4.921, 0.218, w + 0.223, 0.989, 0.943);

            for (let j = 1; j <= 2; j++) {
                box(metal, berry, ((j - 1.5) * w) / 2, 4.921, 0.697, 0.023, 0.999, 0.014);
            }
        } else if (i === 4 || i === 9 || i === 2) {
            box(metal, red, 0, 4.935, 0.094, w + 0.636, 0.989, 0.742);
        }

        if (i === 2) {
            buildShopBay(builder, 0, 0.03, w - 0.152, 0.116, 2.966, {
                frame: blue,
                id: 20,
                n: 3,
                door: 1,
                sill: 0.076,
            });

            box(metal, blue, 0, 3.499, 0.144, w + 0.233, 0.918, 0.594);
            sign(3, 0, 3.461, 0.463, w - 0.027, 0.677, 0);
        }

        if (i === 1) {
            box(metal, blue, 0, 3.477, 0.237, w, 0.788, 0.618);

            for (let j = 0; j < 3; j++) {
                const span = w / 3,
                    x = (j - 1) * span;

                sign(j + 3, x, 3.477, 0.568, span - 0.277, 0.642, 0);

                buildShopBay(builder, x, 0.043, span - 0.489, 0.128, 2.93, {
                    frame: j ? blue : cream,
                    n: 4,
                    door: 1,
                    id: [20, 8, 17][j],
                });
            }
        }

        if (i === 0 || i === 11) {
            for (let j = 0; j < Math.floor(w / 6); j++) {
                const x = ((j + 0.5) * w) / Math.floor(w / 6) - w * 0.5;

                buildShopBay(builder, x, 0.035, 3.818, 0.863, 2.215, {
                    id: 1,
                    n: 3,
                    frame: tin,
                    transom: 1.649,
                });
            }
        }
    });

    box(metal, tin, 0, 5.635, -1.48, 6.113, 1.126, 3.261);
    box(metal, steel, 0, 6.237, -1.486, 6.298, 0.187, 3.393);
    gate(builder, sign);

    buildArcadeShell(builder, podlipkiMarketStalls, 3.904, 0xbe_b9_b1, (i, w) => {
        if (i === 2) {
            flowerStall(builder, w);
        }

        if (i === 3 || i === 4) {
            snackBar(builder, w, 3.791);
        }

        if (i === 5) {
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
