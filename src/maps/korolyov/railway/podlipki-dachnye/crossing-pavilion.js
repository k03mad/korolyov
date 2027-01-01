import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildCounterLights} from './corner-pavilion.js';
import {crossingPavilion, crossingBins} from './market-plan.js';

const iron = 0x2d_2c_32;
const steel = 0x42_42_46;
const wood = 0x93_62_47;
const white = 0xed_e9_db;
const zinc = 0x88_89_83;

const buildAwning = (builder, x, w) => {
    const {box, rod, matte, level, metal} = builder;
    box(matte, 0xca_c5_b6, x, 2.799, 0.715, w, 0.059, 1.271, 0, 0.281);
    box(matte, 0xc3_bd_b2, x, 2.591, 1.313, w, 0.152, 0.06);
    level(161);
    const count = Math.floor(w / 0.205);

    for (let i = 0; i < count; i++) {
        const u = x + w * ((i + 0.5) / count - 0.5);
        rod(matte, 0xc3_bd_b2, [u, 2.539, 1.277], [u, 2.539, 1.336], w / count, w / count, 9);
    }

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.076);
        rod(metal, steel, [u, 2.104, 0.194], [u, 2.569, 1.251], 0.032, 0.04);
    }

    level();
};

const buildCounter = (builder, w, front, sign) => {
    const {box, metal, matte, level} = builder;
    const s = front ? 1 : -1;
    const x = s * (w * 0.5 - 1.339);
    box(matte, 0x53_53_54, 0, 1.401, 0.048, w, 3.546, 0.123);
    box(metal, steel, 0, 3.443, 0.154, w + 0.347, 0.754, 0.446);
    level(115);

    for (let i = 0; i < 17; i++) {
        box(metal, 0x43_43_43, 0, 0.085 + i * 0.176, 0.115, w, 0.009, 0.009);
    }

    level();
    sign(0, 0, 3.478, 0.388, w - 0.448, 0.54, 0);
    buildCounterLights(builder, w, 0, 3.711, [-1, 1]);

    buildShopBay(builder, x, 0.132, 2.186, 0.782, 1.735, {
        id: 11,
        n: 2,
        frame: iron,
        sill: 0.162,
        transom: 1.523,
        depth: 1.172,
    });

    box(metal, iron, x, 0.891, 0.26, 2.289, 0.089, 0.393);
    buildAwning(builder, x - s * 0.311, 3.068);

    level(154);

    for (let j = 0; j < 3; j++) {
        box(
            metal,
            [0xd4_a4_5a, 0xad_5d_31, white][j],
            x - 0.851 + j * 0.166,
            1.063,
            0.263,
            0.093,
            0.265,
            0.094,
        );
    }

    for (let i = 0; i < 6; i++) {
        const u = x + ((i % 3) - 1) * 0.719,
            y = 0.267 + 0.332 * Math.floor(i / 3);

        box(matte, 0x41_30_21, u, y, 0.152, 0.716, 0.327, 0.055);
        builder.orb(matte, white, u, y, 0.177, 0.284, 0.121, 0.043, 8);

        for (let j = 0; j < 3; j++) {
            builder.orb(
                matte,
                [0xca_85_4b, 0x96_56_2b, 0x67_80_42][(i + j) % 3],
                u + (j - 1) * 0.102,
                y,
                0.216,
                0.083,
                0.073,
                0.03,
                6,
            );
        }
    }

    level();
};

const buildLotteryEntrance = (builder, w, sign) => {
    const {box, metal, matte} = builder;
    box(metal, steel, 0, 3.443, 0.154, w + 0.347, 0.754, 0.446);
    box(matte, 0x52_32_25, 0, 1.455, 0.03, w, 3.335, 0.081);

    buildShopBay(builder, -1.842, 0.133, 3.624, 0.218, 2.77, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 11,
        frame: white,
        sill: 0.075,
    });

    box(metal, 0x5b_47_46, -1.842, 0.037, 0.247, 3.661, 0.339, 0.574);
    builder.pose(-1.842, 0, 0, 0, () => buildCounterLights(builder, 3.706, 0, 3.711, [1]));
    sign(1, -1.063, 2.605, 0.318, 1.043, 0.392);

    for (let i = 0; i < 5; i++) {
        box(metal, wood, 0.049 + 0.147 * i, 1.511, 0.174, 0.11, 3.149, 0.202);
    }

    buildShopBay(builder, 2.217, 0.108, 2.612, 0.153, 2.873, {
        n: 3,
        door: 1,
        id: 13,
        frame: iron,
        tint: 0x96_98_9f,
        sill: 0.056,
    });

    box(metal, iron, 2.19, 0, 0.225, 2.142, 0.268, 0.53);

    buildChannelLetters(
        builder,
        'СТОЛОТО',
        2.164,
        3.456,
        0.41,
        2.451,
        0.352,
        0xf1_b4_25,
        iron,
        0.072,
    );

    box(metal, wood, 3.688, 1.525, 0.158, 0.209, 3.133, 0.263);
};

const buildShopRow = (builder, w, sign) => {
    const {box, metal, level, matte} = builder;
    box(metal, iron, 0, 3.378, 0.135, w + 0.049, 0.785, 0.349);
    box(matte, 0x44_2a_22, 0, 1.311, 0.038, w, 3.482, 0.119);
    const step = w / 9;

    for (let j = 0; j < 9; j++) {
        const x = w * 0.5 - step * (j + 0.5);
        const hasDoor = j === 1 || j === 4;
        const y = hasDoor ? 0.111 : 0.354;

        buildShopBay(builder, x, 0.149, step - 0.156, y, 2.947 - y, {
            n: 1,
            id: j < 3 ? 18 : 9,
            door: hasDoor ? 0 : -1,
            frame: 0x46_30_2a,
            sill: 0.054,
            transom: 2.274,
            depth: 1.415,
        });

        if (j < 3) {
            box(matte, 0x59_91_23, x, 2.491, 0.233, step - 0.266, 0.223, 0.031);
        }
    }

    for (let j = 0; j <= 9; j++) {
        const u = w * 0.5 - j * step;
        box(metal, wood, u, 1.422, 0.145, j === 3 || j === 9 ? 0.307 : 0.139, 3.082, 0.302);
    }

    sign(2, 4.287, 3.401, 0.333, 4.22, 0.726, 0);
    level(144);

    for (const j of [5, 6]) {
        const x = w * 0.5 - step * (j + 0.5);

        for (const side of [-0.533, 0.533]) {
            for (let k = 0; k < 14; k++) {
                box(
                    builder.lamp,
                    builder.light(0xff_f6_e7, 1.121),
                    x + side,
                    0.635 + k * 0.15,
                    0.228,
                    0.065,
                    0.065,
                    0.038,
                );
            }
        }
    }

    // цветные контуры на стекле витрины с воздушными шарами
    for (const [j, color] of [0xdf_61_b1, 0x49_aa_dc].entries()) {
        const x = w * 0.5 - step * 3.5 + (j - 0.476) * 0.277;

        const thread = Array.from({length: 17}, (_, i) => [
            x + 0.186 * Math.sin((i * Math.PI) / 8),
            2.251 + 0.219 * Math.cos((i * Math.PI) / 8) + j * 0.134,
            0.242 + j * 0.003,
        ]);

        thread.push([x, 1.944, 0.241], [x + 0.09, 1.787, 0.241]);
        builder.line(metal, color, thread, 0.026, 0.025, 5);
    }

    level();
};

export const buildCrossingPavilion = builder => {
    const {box, metal, matte, level, drum} = builder;

    const sign = buildStoreStrips(builder, 'podlipki-strekalova-1a', [
        ['ШАШЛЫК • ШАУРМА', '414146', 'fffaf1', '', '900 102px Arial'],
        ['АРЕНДА', 'bb2724', 'ffffff'],
        [
            'ОКРАИНА ВКУСНЕЕ',
            '252628',
            '9cd130',
            'КОЛБАСЫ   ДЕЛИКАТЕСЫ   ПОЛУФАБРИКАТЫ',
            'bold 78px Arial',
            ctx => {
                ctx.save();
                ctx.fillStyle = '#eeeeeb';
                ctx.beginPath();
                ctx.arc(93, 67, 55, 0, Math.PI * 2);
                ctx.fill();
                ctx.lineWidth = 7;

                for (const [i, tint] of ['#50afc2', '#8aba26'].entries()) {
                    ctx.strokeStyle = tint;
                    ctx.beginPath();
                    ctx.arc(93, 68, 42, i * Math.PI + 0.17, i * Math.PI + 2.971);
                    ctx.stroke();
                }

                ctx.fillStyle = '#4b4c42';
                ctx.font = 'bold 17px Arial';
                ctx.fillText('ОКРАИНА', 93, 68, 91);
                ctx.restore();
            },
        ],
    ]);

    buildArcadeShell(
        builder,
        crossingPavilion,
        3.817,
        0x47_38_30,
        (i, w) => {
            if (i === 0 || i === 7) {
                buildCounter(builder, w, i === 0, sign);
            } else if (i === 6) {
                buildLotteryEntrance(builder, w, sign);
            } else if (i === 1) {
                buildShopRow(builder, w, sign);
            } else {
                box(builder.corrugated || matte, 0x39_2f_29, 0, 1.535, 0.034, w, 3.814, 0.117);
                box(metal, iron, 0, 3.571, 0.109, w + 0.049, 0.417, 0.218);
            }
        },
        steel,
    );

    for (const z of crossingBins) {
        drum(metal, iron, -0.577, 0.431, z, 0.279, 0.912, 0.279, 16);

        for (let j = 0; j < 3; j++) {
            drum(metal, steel, -0.577, 0.229 + j * 0.277, z, 0.288, 0.053, 0.288, 16);
        }

        drum(metal, zinc, -0.577, 0.911, z, 0.286, 0.043, 0.286, 16);
    }

    level(206);

    for (const x of [1.32, 2.922]) {
        drum(metal, zinc, x, 4.227, 2.616, 0.125, 0.957, 0.127, 9);
        drum(metal, steel, x, 4.728, 2.616, 0.169, 0.103, 0.119, 9);
    }

    level();
};
