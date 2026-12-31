import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const dark = 0x4b_38_30;
const ivory = 0xe9_da_b5;
const edge = 0xa2_8c_72;
const granite = 0x9d_77_69;
const steel = 0xb7_b9_b6;
const red = 0xc3_27_24;
const sill = 1.714;
const {PI} = Math;

const point = (r, y, a) => [r * Math.sin(a), y, r * Math.cos(a)];

const steps = builder => {
    const {box, metal, rod} = builder;
    const rise = sill / 11;

    for (let i = 0; i < 11; i++) {
        const y = sill - i * rise;
        const r = 2.296 + i * 0.314;

        const arc = (radius, h) =>
            Array.from({length: 41}, (_, j) => point(radius, h, PI * (j / 40 - 0.5)));

        builder.skin(
            builder.granite,
            granite,
            [arc(r, y), arc(r, Math.max(-0.334, y - rise - 0.006))],
            true,
        );

        builder.skin(builder.granite, 0xc6_a5_93, [arc(r - 0.334, y), arc(r, y)], true);

        if (!i) {
            builder.skin(builder.granite, 0xbc_95_83, [arc(0, y), arc(r - 0.332, y)], true);
        }
    }

    for (const angle of [0, -1.045, 1.045]) {
        for (const y of [0.382, 0.681, 0.943]) {
            const a = point(2.1, sill + y, angle);
            rod(metal, steel, a, point(5.694, y, angle), 0.053);

            if (!angle) {
                rod(metal, steel, a, [0, sill + y, 1.747], 0.051);
            }
        }

        for (const i of [0, 3, 7, 10]) {
            const r = 2.132 + 0.314 * i;
            const y = sill - rise * i;
            const [x, , z] = point(r, 0, angle);
            box(metal, steel, x, y + 0.426, z, 0.059, 1.055, 0.059);
            box(metal, dark, x, y + 0.032, z, 0.165, 0.072, 0.155);
        }
    }
};

const emblem = builder => {
    const sign = builder.graphic('family-clinic-4', 340, 360, ctx => {
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#8c4d28';
        ctx.fillStyle = '#aa1726';
        ctx.beginPath();
        ctx.moveTo(241, 317);
        ctx.bezierCurveTo(35, 295, 4, 43, 179, 21);
        ctx.bezierCurveTo(60, 128, 169, 266, 280, 279);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e99c2a';
        ctx.beginPath();
        ctx.moveTo(175, 256);
        ctx.bezierCurveTo(308, 47, 114, 103, 236, 16);
        ctx.bezierCurveTo(344, 50, 279, 236, 175, 256);
        ctx.fill();
        ctx.fillStyle = '#cb2c2d';
        ctx.beginPath();
        ctx.arc(157, 122, 31, 0, 2 * PI);
        ctx.fill();
    });

    builder.panel(sign, 0xff_ff_ff, 0, 9.568, 2.284, 2.117, 2.17);
};

const glazedBay = (builder, front, x, z, w, a) => {
    builder.pose(x, 0, z, a, () => {
        buildCladding(builder, 0, 0.101, w + 0.045, 4.817, 5.756, ivory, 0.692, 0.517, edge);

        buildShopBay(builder, 0, 0.044, w, 5.759, 2.442, {
            n: front ? 7 : 2,
            tint: 0x91_a6_ab,
            frame: dark,
            transom: 1.877,
            sill: 0.039,
        });

        buildCladding(builder, 0, 0.084, w + 0.041, 8.118, 10.981, ivory, 0.661, 0.662, edge);
        builder.box(builder.metal, dark, 0, 11.012, 0.069, w + 0.152, 0.116, 0.214);

        if (front) {
            buildChannelLetters(
                builder,
                'СЕМЕЙНАЯ ПОЛИКЛИНИКА',
                0,
                5.274,
                0.177,
                w - 0.452,
                0.494,
                red,
                0x7d_24_1d,
                0.104,
            );
        }
    });
};

export const buildClinicEntrance = builder => {
    const {box, matte} = builder;
    steps(builder);

    for (const s of [-1, 1]) {
        buildShopBay(builder, s * 1.243, 0.099, 2.419, sill, 2.874, {
            n: 2,
            door: s > 0 ? 0 : 1,
            leaves: 1,
            frame: dark,
            doorFrame: dark,
            sill: 0.036,
            tint: 0x83_9c_9a,
        });

        box(matte, ivory, s * 2.983, 3.266, 0.891, 0.859, 3.139, 1.807);
        box(matte, 0x76_52_47, s * 2.983, 1.378, 0.911, 0.878, 1.517, 1.808);
        box(matte, ivory, s * 3.53, 7.777, 0.458, 1.706, 6.163, 0.839);
        glazedBay(builder, false, s * 3.762, 1.151, 2.225, -s * 0.974);
    }

    box(matte, ivory, 0, 7.981, 1.033, 6.293, 6.362, 2.016);
    box(matte, ivory, 0, 4.899, 1.021, 6.352, 0.335, 2.103);
    glazedBay(builder, true, 0, 2.083, 6.352, 0);
    emblem(builder);
};
