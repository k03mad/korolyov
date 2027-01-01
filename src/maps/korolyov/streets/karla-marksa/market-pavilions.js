import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildParasol} from '../../../../city/shops/summer-terrace.js';

import {buildMarketRoof, getMarketJoins} from './market-roof.js';

const leaf = 0x37_75_50;
const white = 0xee_ea_e3;
const iron = 0x36_36_3c;
const tin = 0xba_bb_b8;
const wine = 0x85_23_3c;
const taupe = 0x57_4c_43;

const buildCanopy = (builder, x, w, color = leaf) => {
    const {box, metal, rod} = builder;
    box(metal, color, x, 2.677, 0.799, w, 0.077, 1.411, 0, 0.218);
    box(metal, color, x, 2.476, 1.475, w, 0.147, 0.053);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.123);
        rod(metal, iron, [u, 2.181, 0.125], [u, 2.532, 1.452], 0.046, 0.039);
    }
};

const buildBakery = (builder, i, w, sign) => {
    const {box, metal} = builder;

    buildCladding(
        builder,
        0,
        0.128,
        w,
        -0.471,
        2.983,
        i === 2 ? 0x87_83_83 : taupe,
        1.324,
        i === 2 ? 0.158 : 0.711,
    );

    if (i === 1) {
        buildShopBay(builder, 0, 0.181, w - 0.178, 0.114, 2.451, {
            n: 4,
            door: 2,
            id: 4,
            frame: iron,
            sill: 0.09,
        });

        buildCanopy(builder, 0, w);
        sign(0, 0, 3.789, 1.121, 4.479, 0.615);
        sign(1, 0.437, 3.179, 1.234, 1.039, 0.27);
        buildEntryLights(builder, 0, 2.547, 0.812, 3.925, 2);
        return;
    }

    if (i === 2) {
        const span = 1.168;

        buildShopBay(builder, 1.772, 0.176, 4 * span, 0.879, 1.374, {
            n: 4,
            frame: tin,
            id: 4,
            sill: 0.053,
        });

        for (let j = 0; j < 4; j++) {
            const x = 1.772 + (j - 1.5) * span;
            sign(1, x, 1.077, 0.325, span - 0.159, 0.252, 0);

            for (const s of [-1, 1]) {
                const rim = x + span * s * 0.5;

                builder.skin(metal, s < 0 ? 0xa9_a7_a3 : 0xc2_bd_b2, [
                    [
                        [rim, 0.078, 0.198],
                        [rim, 0.883, 0.198],
                    ],
                    [
                        [x, 0.466, 0.251],
                        [x, 0.481, 0.251],
                    ],
                ]);
            }

            box(metal, tin, x, 0.478, 0.167, span, 0.818, 0.052);
        }

        sign(2, 0.279, 3.685, 1.125, 5.971, 0.777);

        const emblem = builder.graphic('kebab-marks', 192, 192, c => {
            c.fillStyle = '#24252b';
            c.fillRect(0, 0, 192, 192);
            c.strokeStyle = '#eeeae3';
            c.lineWidth = 5;
            c.beginPath();
            c.arc(96, 96, 88, 0, Math.PI * 2);
            c.stroke();
            c.fillStyle = c.strokeStyle;
            c.font = 'italic 700 33px Georgia';
            c.textAlign = 'center';
            c.fillText('Вкусно', 96, 88, 144);
            c.fillText('и Сочно', 96, 128, 134);
        });

        builder.panel(emblem, white, 0.301, 3.683, 1.155, 0.688, 0.691);
        return;
    }

    if (i === 3) {
        buildShowcaseBay(builder, 4.234, 0.174, 3.895, 0.131, 4, 4, 0, taupe, 2.533);
        buildShutter(builder, 0.735, 0.179, 2.967, 0.177, 2.491, 0xce_ce_c9, true);
        buildShowcaseBay(builder, -3.486, 0.167, 5.161, 0.19, 7, 5, 1, white, 2.521);
        buildCanopy(builder, 0, w);
        return;
    }

    if (i === 4) {
        buildShowcaseBay(builder, 0.081, 0.177, 6.192, 0.094, 7, 5, 1, white, 2.573);
        buildShutter(builder, -4.419, 0.159, 2.452, 0.131, 2.558, tin, true);
        buildCanopy(builder, 0, w);

        buildChannelLetters(
            builder,
            'НАПИТКИ',
            -1.423,
            3.635,
            1.085,
            2.964,
            0.493,
            0xcb_d2_6c,
            0x68_75_35,
        );

        buildChannelLetters(
            builder,
            'ТАБАК',
            1.511,
            3.635,
            1.085,
            2.208,
            0.49,
            0x94_50_3d,
            0x55_2c_29,
        );

        return;
    }

    buildAirConditioner(builder, -1.546, 2.414, 0.192);
    buildShutter(builder, 1.976, 0.142, 1.211, 0.121, 2.288, iron);
    sign(3, 3.891, 2.563, 0.278, 1.181, 0.378);
};

const buildFruitTables = (builder, x, z, width, count) => {
    const {box, matte} = builder;
    const dx = width / count;
    const tones = [0xd4_59_29, 0x9a_b7_4d, 0xd4_34_27, 0xd3_b5_59, 0x5c_8c_3c];
    box(matte, 0x74_48_36, x, 0.374, z, width, 0.773, 0.936);
    builder.level(121);

    for (let i = 0; i < count; i++) {
        const u = x + (i + 0.5 - count * 0.5) * dx;
        const h = 0.722 + (i % 3) * 0.041;
        box(matte, i % 2 ? 0x9c_73_47 : iron, u, h, z, dx - 0.023, 0.238, 0.834);

        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 4; k++) {
                builder.orb(
                    matte,
                    tones[i % tones.length],
                    u + (j - 1) * dx * 0.292,
                    h + 0.147 + 0.023 * (j % 2),
                    z + (k - 1.5) * 0.2,
                    0.105,
                    0.094,
                    0.103,
                    6,
                );
            }
        }
    }

    builder.level();
};

const buildFruitRow = (builder, i, w) => {
    const {box, metal, matte} = builder;
    buildCladding(builder, 0, 0.089, w, -0.383, 3.046, i === 1 ? iron : tin, 1.148, 1.16);

    if (i === 1) {
        buildShowcaseBay(builder, 0.676, 0.157, 3.061, 0.104, 7, 3, 0, iron, 2.498);
        box(matte, 0xc0_9a_67, 1.203, 0.531, 0.299, 1.902, 0.876, 0.071);
        buildAirConditioner(builder, -0.461, 2.607, 0.252);
        return;
    }

    if (i === 0) {
        buildCladding(builder, -7.726, 0.142, 5.116, 0.041, 2.955, iron);
        buildShutter(builder, -9.207, 0.203, 1.874, 0.623, 1.934, tin, true);
        buildShowcaseBay(builder, -6.669, 0.193, 2.487, 0.129, 7, 2, 1, iron, 2.554);
        buildShowcaseBay(builder, -3.504, 0.184, 3.746, 0.124, 3, 3, -1, white, 2.501);
        buildFruitTables(builder, -4.067, 1.132, 3.139, 5);
        buildParasol(builder, -4.133, 1.583, -0.133, {r: 1.425, sign: '', cover: 0xca_27_34});
        buildCanopy(builder, 2.066, 6.945, 0x76_83_a2);
        buildShowcaseBay(builder, 1.944, 0.218, 6.941, 0.142, 3, 6, 3, white, 2.512);
        buildShutter(builder, 7.877, 0.186, 4.558, 0.126, 2.567, tin, true);
        return;
    }

    if (i === 2) {
        buildShowcaseBay(builder, 6.656, 0.149, 6.518, 0.149, 3, 5, -1, iron, 2.469);
        buildFruitTables(builder, 6.621, 1.434, 6.484, 9);
        box(metal, taupe, 6.621, 2.656, 1.286, 6.781, 0.096, 2.617, 0, 0.137);
        box(matte, 0x48_46_76, 6.621, 2.255, 2.548, 6.792, 0.492, 0.074);

        for (const s of [-1, 1]) {
            box(metal, white, 6.621 + s * 3.211, 1.219, 1.925, 0.093, 2.578, 0.085);
            box(matte, 0x49_47_7c, 6.621 + s * 3.342, 2.321, 1.272, 0.057, 0.534, 2.529, 0, 0.116);
        }

        buildShowcaseBay(builder, -0.808, 0.145, 7.692, 0.138, 3, 6, -1, iron, 2.49);
        buildCanopy(builder, -0.808, 7.613, 0x84_9e_b1);
        buildFruitTables(builder, -0.973, 0.754, 6.211, 8);
        buildShowcaseBay(builder, -5.705, 0.16, 1.754, 0.141, 7, 2, 0, white, 2.481);
        buildShutter(builder, -8.243, 0.191, 3.151, 0.131, 2.537, tin, true);
    }
};

const buildInnerRow = (builder, i, w, sign) => {
    const {box, metal} = builder;

    if (i === 2 || i === 1) {
        const width = i === 2 ? 8.318 : w;
        const x = (w - width) * 0.5;
        buildCladding(builder, x, 0.164, width, -0.33, 3.112, wine, 2.327, 0.16, 0x5f_21_36);

        if (i === 1) {
            return;
        }

        buildShowcaseBay(builder, 3.846, 0.233, 3.128, 0.517, 7, 3, -1, white, 1.925);
        buildShutter(builder, 5.991, 0.204, 1.169, 0.238, 2.236, tin, true);
        buildStoop(builder, 5.991, 0.134, 1.722, 0.233, 2, 0.123, 0.411);
        sign(4, x, 3.523, 1.175, width + 0.092, 1.228);
        buildCladding(builder, -x, 0.156, w - width, -0.316, 3.16, 0xb6_b3_ae);
        buildShowcaseBay(builder, -2.495, 0.211, 5.649, 0.118, 18, 5, 2, white, 2.448);
        buildShutter(builder, -6.965, 0.17, 3.252, 0.154, 2.519, tin, true);
        return;
    }

    if (i === 3) {
        buildCladding(builder, 0, 0.156, w, -0.332, 2.96, white);
        buildShowcaseBay(builder, 2.842, 0.227, 5.344, 0.119, 18, 5, 2, white, 2.527);
        buildShutter(builder, -1.064, 0.137, 2.288, 0.14, 2.458, tin, true);
        box(metal, 0xb2_26_27, -3.883, 1.467, 0.232, 2.011, 2.025, 0.142);
        builder.panel(builder.letters('7'), white, -3.909, 1.483, 0.339, 1.319, 1.663);
        return;
    }

    buildCladding(builder, 0, 0.114, w, -0.331, 2.993, 0xa5_a4_a2, 1.337, 0.986);

    if (i === 0 || i === 5) {
        buildAirConditioner(builder, -2.131, 2.385, 0.135);
    }
};

export const buildStrekalovaKiosks = (builder, building) => {
    const sign = buildStoreStrips(builder, 'marks-market', [
        ['ШАУРМА  ПЕКАРНЯ', '30272a', 'f7f6ef'],
        ['Вкусно и Сочно', '23232b', 'ffffff', '', 'italic 700 78px Georgia'],
        ['ШАУРМА       ПЕКАРНЯ', '25252a', 'ffffff'],
        ['ТАБАК', '22252a', 'ffffff'],
        ['Пивная №1', '483331', 'f4f3f5', 'СЕТЬ МАГАЗИНОВ'],
    ]);

    const loop = corners(building, builder.f);
    const joins = getMarketJoins(loop);

    buildArcadeShell(builder, loop, 4.173, 0xbe_b9_b1, (i, w) => {
        buildMarketRoof(builder, w, joins[(i + 1) % joins.length], joins[i]);

        if (building.id === 2429) {
            buildBakery(builder, i, w, sign);
        } else if (building.id === 2427) {
            buildFruitRow(builder, i, w);
        } else {
            buildInnerRow(builder, i, w, sign);
        }
    });
};
