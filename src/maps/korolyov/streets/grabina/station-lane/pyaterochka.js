import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {drawPyaterochkaLogo} from '../../../../../city/shops/retail-logos.js';

import {coolers, loadingDoor, utilityRoom} from './store-courts-plan.js';
import {buildMarketDoor, buildShopCornice} from './storefront.js';

const red = 0xe6_18_1a;
const lead = 0x54_54_59;
const steel = 0x92_94_94;
const white = 0xf5_ee_e5;
const green = 0x23_9a_19;
const coolGrey = 0xab_b0_b8;

const roundLogo = builder =>
    builder.graphic(
        'grabina-five-round',
        146,
        146,
        ctx => {
            ctx.translate(-22, 0);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            drawPyaterochkaLogo(ctx);
        },
        true,
    );

const storeName = (builder, x, y, z) => {
    const text = builder.graphic(
        'grabina-five-name',
        638,
        131,
        ctx => {
            ctx.fillStyle = '#fffcf4';
            ctx.font = 'italic 900 112px Arial';
            ctx.fillText('Пятёрочка', 6, 112, 617);
            ctx.font = '900 22px Arial';
            ctx.fillText('У Н И В Е Р С А М', 419, 29, 193);
            ctx.strokeStyle = '#fffcf4';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(6, 37);
            ctx.quadraticCurveTo(93, 6, 174, 23);
            ctx.stroke();
        },
        true,
    );

    builder.panel(roundLogo(builder), builder.light(white), x - 2.418, y, z + 0.048, 1.259, 1.236);
    builder.panel(text, lead, x + 0.441, y - 0.037, z, 4.729, 0.931);
    builder.panel(text, builder.light(white), x + 0.414, y, z + 0.094, 4.73, 0.931);
};

const projectingLogo = (builder, x, y) => {
    const {box, metal, pose} = builder;

    for (const s of [-1, 1]) {
        box(metal, lead, x, y + s * 0.17, 0.713, 0.058, 0.05, 0.371);

        pose(x + 0.087 * s, y, 1.193, (-s * Math.PI) / 2, () =>
            builder.panel(roundLogo(builder), builder.light(white), 0, 0, 0.016, 0.971, 0.973),
        );
    }

    pose(
        x,
        y,
        1.193,
        0,
        () => {
            builder.drum(metal, red, 0, 0, 0, 0.354, 0.168, 0.354, 31);
        },
        1,
        0,
        Math.PI / 2,
    );
};

const windowDecals = (builder, x, y) => {
    for (const [dx, title, amount, ink] of [
        [-1.542, 'Доставка', '30', '#cb3033'],
        [1.542, 'Горячая выпечка', '9', '#eb8a29'],
    ]) {
        const mark = builder.graphic(
            `grabina-offer-${amount}`,
            200,
            234,
            ctx => {
                ctx.fillStyle = '#eeeee5';
                ctx.beginPath();
                ctx.roundRect(11, 7, 178, 82, 27);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(100, 135, 97, 0, 2 * Math.PI);
                ctx.fill();
                ctx.textAlign = 'center';
                ctx.fillStyle = '#343233';
                ctx.font = 'bold 24px Arial';
                const words = title.split(' ');

                for (const [i, t] of words.entries()) {
                    ctx.fillText(t, 100, words.length === 1 ? 49 : 32 + 25 * i, 165);
                }

                ctx.fillStyle = ink;
                ctx.font = '900 111px Arial';
                ctx.fillText(amount, amount === '30' ? 87 : 100, 173, 141);

                if (amount === '30') {
                    ctx.save();
                    ctx.translate(181, 144);
                    ctx.rotate(Math.PI * 0.5);
                    ctx.font = 'bold 19px Arial';
                    ctx.fillText('МИНУТ', 0, 10, 78);
                    ctx.restore();
                }
            },
            true,
        );

        builder.panel(mark, white, x + dx, y + 1.747, 0.221, 1.294, 1.537);
    }
};

const hatch = (builder, x, y, z, w) => {
    buildShutter(builder, x, z, w, y + 0.05, 2.218, 0x9b_9e_a3);

    builder.orb(
        builder.lamp,
        builder.light(0xff_df_95, 0.937),
        x,
        y + 2.505,
        z + 0.092,
        0.115,
        0.112,
        0.083,
        11,
    );
};

const front = (builder, r, y, top) => {
    const {metal, box} = builder;
    const h = top - 1.144;
    const {x, w, depth} = loadingDoor;
    storeName(builder, -0.484, top - 0.54, 0.601);
    projectingLogo(builder, r + 0.281, top - 0.488);

    const center = x - w / 2 - 3.934;

    buildShopBay(builder, center, 0.124, 7.728, y + 0.761, 1.952, {
        n: 5,
        id: 16,
        sill: 0.115,
        frame: lead,
        transom: 1.211,
    });

    windowDecals(builder, center, y);

    box(metal, coolGrey, x, y + (h - y) / 2, depth / 2, w, h - y, depth);
    buildCladdingSheets(builder, coolGrey, x, depth + 0.026, w, y, h - y, 1.283, 1.125);
    hatch(builder, x, y, depth + 0.137, 1.326);
    box(metal, lead, x, y + 1.09, depth + 0.27, 0.019, 2.162, 0.022);

    for (let i = 0; i < 3; i++) {
        const d = 0.311 * i;

        builder.line(
            metal,
            white,
            [
                [-3.677 - d, top - 0.256, 0.651],
                [-3.926 - d, top - 0.586, 0.651],
                [-3.677 - d, top - 0.883, 0.651],
            ],
            0.093,
            0.093,
        );
    }
};

const coolerCage = (builder, y) => {
    const {box, metal} = builder;
    const {x, w, depth} = coolers;

    builder.pose(x, y, 0, 0, () => {
        box(builder.concrete, steel, 0, 0.011, depth / 2, w + 1.013, 0.225, depth + 0.653);
        const mid = 1.528;
        box(metal, white, 0, mid, 0.497, 3.567, 1.067, 0.662);

        for (let i = -1; i <= 1; i++) {
            const cx = 1.154 * i;
            box(metal, lead, cx, 0.569, 0.341, 0.067, 1.033, 0.069);
            builder.orb(metal, 0x33_32_35, cx, mid, 0.831, 0.424, 0.424, 0.041, 23);
            builder.level(146);

            for (let k = 0; k < 6; k++) {
                const a = (Math.PI * k) / 3;

                box(
                    metal,
                    0x68_67_62,
                    cx + 0.194 * Math.cos(a),
                    mid + 0.194 * Math.sin(a),
                    0.872,
                    0.29,
                    0.127,
                    0.033,
                    0,
                    0,
                    a + 0.319,
                );
            }

            builder.level();
        }

        for (const s of [-1, 1]) {
            box(metal, steel, (s * w) / 2, 1.25, depth, 0.051, 2.351, 0.046);
            box(metal, steel, (s * w) / 2, 2.415, depth / 2, 0.052, 0.053, depth);
        }

        for (const h of [0.544, 2.412]) {
            box(metal, steel, 0, h, depth, w, 0.042, 0.038);
        }

        builder.level(83);

        for (let i = 1; i < 58; i++) {
            box(metal, steel, w * (i / 58 - 0.5), 1.481, depth, 0.012, 1.893, 0.014);
        }

        for (let i = 1; i < 23; i++) {
            box(metal, steel, 0, 0.544 + (1.868 * i) / 23, depth, w, 0.013, 0.014);
        }

        builder.level();
    });
};

const serviceRoom = (builder, y) => {
    const {box, metal, pose} = builder;
    const {x, w, depth} = utilityRoom;
    box(metal, 0x69_6d_72, x, y + 1.642, depth / 2, w, 3.531, depth);
    box(metal, lead, x, y + 3.479, depth / 2, w + 0.228, 0.118, depth + 0.256);
    const gate = x + 0.837;
    const end = gate - 1.773;
    const left = x - w / 2;

    for (let i = 0; i < 8; i++) {
        box(
            metal,
            0x88_88_84,
            (end + left) / 2,
            y + 0.239 + i * 0.286,
            depth,
            end - left,
            0.049,
            0.09,
        );

        box(metal, steel, left, y + 0.239 + i * 0.286, depth / 2, 0.039, 0.052, depth);
    }

    buildShutter(builder, gate, depth + 0.041, 3.407, y + 0.017, 2.973, 0x85_81_7c);
    box(metal, lead, gate, y + 1.505, depth + 0.146, 0.027, 2.976, 0.045);
    box(metal, lead, gate, y + 3.121, depth + 0.124, 3.613, 0.141, 0.148);
    box(metal, steel, gate, y + 3.162, depth + 0.235, 3.763, 0.041, 0.171);

    pose(x - w / 2, y, depth / 2, Math.PI / 2, () => {
        buildCladdingSheets(builder, 0x78_7c_81, 0, 0.019, depth, 0, 3.413, 1.272, 1.008);
        hatch(builder, depth / 2 - 1.189, 0, 0.076, 1.414);
        buildCondenser(builder, depth / 2 - 0.618, 3.009, 0.03);
    });
};

export const buildGrabinaPyaterochka = (builder, i, w, y, top) => {
    if (i > 4) {
        return;
    }

    const {metal, box} = builder;

    const l = -w / 2,
        r = w / 2;

    const h = top - 1.144;

    if (i === 0) {
        serviceRoom(builder, y);
        return;
    }

    if (i === 4) {
        buildCladdingSheets(builder, steel, 0, 0.066, w, y, top - y, 0.215, 4.212);
        const x = -1.944;
        buildShutter(builder, x, 0.147, 2.691, y + 0.045, 2.759, steel);
        box(metal, lead, x, y + 1.425, 0.248, 0.032, 2.754, 0.043);
        box(metal, lead, x, y + 1.447, 0.251, 2.693, 0.026, 0.034);

        for (const dx of [2.019, 2.674]) {
            box(metal, lead, x + dx, y + 2.127, 0.101, 0.348, 0.517, 0.051);
        }

        return;
    }

    buildCladdingSheets(builder, coolGrey, 0, 0.067, w, y, h - y, 1.346, 1.173);

    buildShopCornice(
        builder,
        l - (i === 1 ? 0 : 0.54),
        r + (i === 3 ? 0 : 0.534),
        top,
        red,
        0.535,
        0xad_1d_19,
    );

    if (i === 2) {
        front(builder, r, y, top);
    } else if (i === 3) {
        const x = r - 2.782;
        buildMarketDoor(builder, x, 0.076, y, 1.911, 2.373, h - y + 0.038, green);
        storeName(builder, x, top - 0.543, 0.621);
        buildShutter(builder, l + 3.73, 0.123, 1.364, y + 0.048, 2.267, lead);

        builder.pose(l + 0.927, 0, 0.577, 0.848, () => {
            box(builder.matte, 0xdb_da_d0, 0, y + 1.827, 0.018, 1.57, 4.366, 0.166);

            for (const v of [1.894, 3.073]) {
                buildCondenser(builder, 0, y + v, 0.111, 1, 0.842);
            }
        });

        for (const dx of [-5.059, 1.636]) {
            box(builder.matte, steel, x + dx, y + 0.197, 0.517, 0.437, 0.443, 0.427);
            box(metal, lead, x + dx, y + 0.431, 0.517, 0.411, 0.118, 0.397);
        }
    } else {
        hatch(builder, l + 2.736, y, 0.093, 1.092);

        for (const x of [l + 1.631, 0.142, r - 3.151]) {
            box(metal, lead, x, h - 0.344, 0.107, 0.47, 0.384, 0.052);

            for (let k = 0; k < 6; k++) {
                box(metal, steel, x, h - 0.484 + k * 0.052, 0.142, 0.431, 0.026, 0.027);
            }
        }

        coolerCage(builder, y);
    }
};
