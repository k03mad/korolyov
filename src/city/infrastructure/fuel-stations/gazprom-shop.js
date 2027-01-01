import {buildShopInterior} from '../../shops/interior-glass.js';

import {buildStationGlazing} from './glazing.js';

const {PI} = Math;
const steel = 0x9b_9d_9a;
const edge = 0x55_58_5a;
const ivory = 0xde_df_dc;
const white = 0xe7_e6_de;
const black = 0x21_25_28;

export const buildGpnShop = (builder, s, art, e) => {
    const {box, metal, matte, level, pose, light} = builder;
    const {w, d, h} = e;

    const x = w * 0.5,
        z = d * 0.5;

    const blue = 0x04_56_bb;

    const mark = builder.graphic(
        'Вывеска магазина Газпромнефти',
        956,
        179,
        ctx => {
            const strokes = (u, y, k, color) => {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.moveTo(u, y);
                ctx.lineTo(u + k * 0.54, y - k * 0.685);
                ctx.quadraticCurveTo(u + k * 0.67, y - k * 0.861, u + k * 1.319, y - k * 0.838);
                ctx.lineTo(u + k * 0.762, y - k * 0.142);
                ctx.quadraticCurveTo(u + k * 0.635, y, u, y);
                ctx.fill();
            };

            strokes(4, 104, 97, '#f3a517');
            strokes(41, 166, 164, '#e53e12');
            strokes(753, 82, 63, '#f3a517');
            strokes(761, 145, 83, '#e53e12');
            strokes(865, 82, 64, '#e53e12');
            ctx.fillStyle = '#fffcf6';
            ctx.font = 'bold 118px Arial';
            ctx.fillText('Магазин', 186, 128, 532);
        },
        true,
    );

    const fascia = (left, right, offset) => {
        box(metal, blue, (left + right) * 0.5, 3.588, 0.135, right - left, 1.121, 0.271);
        level(322);
        builder.panel(mark, light(0xff_ff_ff, 1.11), offset, 3.597, 0.294, 4.461, 0.812);
        level();
    };

    box(matte, 0xca_cd_ce, 0, h * 0.5 - 0.218, 0, w, h + 0.429, d);
    box(metal, ivory, 0, h - 0.273, 0, w + 0.254, 0.561, d + 0.248);
    box(metal, edge, 0, 0.106, 0, w + 0.09, 0.275, d + 0.093);

    pose(0, 0, z, 0, () => {
        const shift = -1.935;
        pose(shift, 0, 0, 0, () => buildStationGlazing(builder, 10.36, 0.061, s, art));
        fascia(-x - 0.221, x + 0.126, shift);
        box(metal, blue, 5.206, 1.598, 0.035, 4.003, 2.994, 0.183);

        const poster = builder.graphic('Чашка кофе в окне АЗС', 421, 421, ctx => {
            const shade = ctx.createLinearGradient(0, 0, 421, 421);
            shade.addColorStop(0, '#e06820');
            shade.addColorStop(1, '#ffb434');
            ctx.fillStyle = shade;
            ctx.fillRect(0, 0, 421, 421);

            for (const [color, y, radius, depth] of [
                ['#fff5ce', 239, 144, 36],
                ['#452518', 240, 106, 22],
                ['#1d2845', 232, 75, 31],
            ]) {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.ellipse(211, y, radius, depth, 0, 0, 2 * PI);
                ctx.fill();
            }

            ctx.fillRect(136, 137, 150, 95);

            for (const [tint, radius] of [
                ['#aeecd6', 75],
                ['#392419', 69],
            ]) {
                ctx.fillStyle = tint;
                ctx.beginPath();
                ctx.ellipse(211, 137, radius, 0.36 * radius, 0, 0, 2 * PI);
                ctx.fill();
            }
        });

        builder.panel(poster, white, 5.16, 1.769, 0.139, 2.931, 2.598);

        for (let i = 0; i < 4; i++) {
            box(metal, edge, 3.694 + 0.977 * i, 1.769, 0.153, 0.044, 2.611, 0.042);
            box(metal, edge, 5.156, 0.472 + 0.866 * i, 0.151, 2.974, 0.034, 0.044);
        }

        level(146);

        for (let i = 0; i < 5; i++) {
            const u = -0.644 + i * 0.752;
            box(matte, 0x24_38_3e, u, 0.642, 0.578, 0.743, 1.289, 0.65);
            box(metal, 0xd1_2c_12, u, 1.311, 0.584, 0.742, 0.166, 0.658);

            for (let j = 0; j < 4; j++) {
                box(metal, 0x65_8d_92, u + 0.167 * (j - 1.5), 0.862, 0.906, 0.143, 0.451, 0.031);
            }
        }

        level();
    });

    pose(-x, 0, 0, PI * 0.5, () => {
        const start = -z + 3.474,
            width = z - start;

        buildShopInterior(builder, 17, start + width * 0.5, 1.652, 0.037, width, 2.832, 0, 0, 1.84);

        for (let j = 0; j <= 4; j++) {
            box(metal, black, start + j * width * 0.25, 1.637, 0.118, 0.074, 2.891, 0.132);
        }

        box(metal, blue, start - 0.479, 1.614, 0.081, 0.943, 2.945, 0.216);
        fascia(start - 0.951, z + 0.281, 1.316);
    });

    pose(0, 0, -z, PI, () => {
        box(metal, edge, -2.631, 1.182, 0.026, 1.161, 2.434, 0.121);
        box(metal, steel, -2.631, 1.198, 0.093, 1.068, 2.294, 0.023);
        box(metal, steel, -2.631, 2.573, 0.405, 1.632, 0.117, 0.962);
    });

    for (const dir of [-1, 1]) {
        pose(dir * x, 0, 0, -dir * PI * 0.5, () => {
            const n = dir === 1 ? 8 : 2;

            for (let j = 1; j <= n; j++) {
                box(metal, steel, -z + (d * j) / 9, 2.133, 0.011, 0.021, 4.247, 0.022);
            }
        });
    }

    level();
};
