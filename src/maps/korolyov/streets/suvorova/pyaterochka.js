import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {drawPyaterochkaLogo} from '../../../../city/shops/retail-logos.js';
import {drawShowcaseImage} from '../../../../city/shops/showcase.js';

import {suvorovaPyaterochkaBollards} from './block-plan.js';

const pine = 0x00_77_47;
const leaf = 0x18_86_3f;
const iron = 0x40_47_43;
const zinc = 0xb3_b4_ae;
const ash = 0x93_96_93;
const white = 0xe6_e5_de;
const {PI} = Math;

export const buildPyaterochkaLogo = (builder, x, y, z, size) => {
    const m = builder.graphic(
        'five-disc',
        200,
        200,
        ctx => {
            ctx.scale(1.63, 1.63);
            ctx.translate(-33.58, -7.42);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            drawPyaterochkaLogo(ctx);
        },
        true,
    );

    builder.orb(builder.metal, 0xb1_23_29, x, y, z - 0.063, size * 0.368, size * 0.368, 0.065, 20);
    builder.panel(m, builder.light(0xff_ff_ff, 0.965), x, y, z + 0.016, size, size);
};

export const buildPyaterochkaPoster = (builder, index, x, y, z, w, h) => {
    const poster = builder.graphic(`green-five-offer-${index}`, 272, 386, (ctx, width, height) => {
        ctx.fillStyle = '#f3f0e2';
        ctx.fillRect(0, 0, width, height);
        drawShowcaseImage(ctx, builder.w, [13, 12, 11][index], 0, 123, 272, 263);
        ctx.fillStyle = '#185d32';
        ctx.textAlign = 'center';
        ctx.font = '900 48px Arial';
        ctx.fillText(['СВЕЖЕЕ', 'ПЕЧЁМ', 'ВКУСНО'][index], 136, 55, 248);
        ctx.font = 'bold 31px Arial';
        ctx.fillText(['КАЖДЫЙ ДЕНЬ', 'ДЛЯ ВАС', 'С СОБОЙ'][index], 136, 93, 247);
        ctx.fillStyle = '#e93627';
        ctx.beginPath();
        ctx.arc(208, 312, 51, 0, 2 * PI);
        ctx.fill();
        ctx.font = '900 34px Arial';
        ctx.fillStyle = '#fff';
        ctx.fillText(`−${15 + 5 * index}%`, 208, 321);
    });

    builder.panel(poster, white, x, y, z, w, h);
};

const door = (builder, x, y, sign) => {
    const {box, metal, lamp} = builder;
    box(metal, leaf, x, y + 1.415, 0.466, 3.012, 3.061, 0.955);
    buildCladdingSheets(builder, leaf, x, 0.956, 2.966, y + 0.026, 2.983, 0.558, 0.474, 0x19_53_32);
    box(metal, 0x25_37_2c, x, y + 1.236, 0.973, 1.491, 2.36, 0.129);

    buildShopBay(builder, x - 0.084, 1.039, 1.432, y + 0.118, 2.297, {
        id: 16,
        n: 2,
        door: 0,
        leaves: 2,
        frame: white,
        sill: 0.028,
    });

    box(metal, pine, x, 3.669, 1.071, 3.838, 1.271, 2.446);
    box(metal, 0x47_6d_53, x, 4.292, 1.095, 3.948, 0.088, 2.546);

    for (const s of [-1, 1]) {
        box(metal, 0x13_58_38, x + s * 1.261, 3.658, 2.294, 0.014, 1.246, 0.027);
        box(lamp, builder.light(0xff_ef_d7), x + s * 0.711, 3.031, 1.73, 0.172, 0.074, 0.158);
    }

    buildPyaterochkaLogo(builder, x, 3.705, 2.397, 1.211);
    sign(1, x + 1.103, y + 1.397, 1.011, 0.722, 0.282, 0.039);
    buildPyaterochkaLogo(builder, x + 1.1, y + 1.793, 1.067, 0.249);
    box(builder.concrete, ash, x, y - 0.029, 1.276, 5.183, 0.246, 2.573);
    box(builder.matte, 0xb5_ab_94, x, y + 0.094, 1.29, 5.043, 0.038, 2.452);
    builder.level(152);

    for (let i = 0; i < 8; i++) {
        box(metal, zinc, x - 2.329 + i * 0.667, y + 0.115, 1.326, 0.024, 0.016, 2.423);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            builder.rod(
                metal,
                white,
                [x - 0.064, 0.276 + i * 0.132, 1.212],
                [x - 0.064 + s * 0.451, 0.661 + i * 0.132, 1.212],
                0.034,
            );
        }
    }

    builder.level();
};

export const buildSuvorova8Pyaterochka = (builder, building) => {
    const {w, l} = building;
    const side = w * 0.5;
    const end = l * 0.5;
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'pyaterochka-green', [
        ['Пятёрочка', '007745', 'fffdf4', '', 'bold 98px Arial', drawPyaterochkaLogo],
        ['8—23', '157446', 'ffffff', 'ЕЖЕДНЕВНО'],
        ['ВХОД', '007745', 'fffef3'],
    ]);

    const layout = [
        [-side, -end],
        [side, -end],
        [side, end],
        [-side, end],
    ];

    buildArcadeShell(builder, layout, 4.212, zinc, (i, span, y) => {
        const main = i === 2;
        const ends = i === 1 || i === 3;

        if (i === 0) {
            return;
        }

        box(metal, 0xa7_ac_aa, 0, 1.418, 0.013, span, 3.534, 0.195);
        builder.level(103);
        const n = Math.floor(span / 0.157);

        for (let j = 0; j < n; j++) {
            const u = span * ((j + 0.5) / n - 0.5);
            box(metal, 0xb5_b8_b4, u, 1.541, 0.121, 0.063, 3.346, 0.036);
        }

        builder.level();
        box(metal, pine, 0, 3.613, 0.188, span + 0.793, 1.092, 0.437);

        buildCladdingSheets(
            builder,
            pine,
            0,
            0.427,
            span + 0.692,
            3.059,
            1.088,
            1.629,
            1.169,
            0x12_54_37,
        );

        box(metal, iron, 0, 4.186, 0.145, span + 0.922, 0.098, 0.733);
        box(metal, ash, 0, 0.094, 0.102, span, 0.204, 0.149);

        if (main) {
            sign(0, 2.057, 3.617, 0.528, 6.042, 0.961, 0.088);
            door(builder, 11.632, builder.ground(11.632, end + 1.621), sign);

            for (const [j, x] of [-7.109, -2.131, 2.788].entries()) {
                buildShopBay(builder, x, 0.178, 2.21, y + 0.508, 1.782, {
                    n: 2,
                    id: 16,
                    tint: 0xd9_df_e1,
                    sill: 0.149,
                    frame: ash,
                });

                buildPyaterochkaPoster(builder, j, x + 0.411, y + 1.392, 0.23, 0.787, 1.159);
            }

            buildShutter(builder, 8.314, 0.194, 1.143, y + 0.039, 2.211, white);
            buildShutter(builder, -12.632, 0.171, 2.148, y + 0.093, 2.653, 0x82_84_81, true);
            buildRainPipe(builder, -side + 0.281, 4.25, 0.331);
            builder.drum(metal, iron, 5.693, y + 0.393, 0.622, 0.297, 0.814, 0.235, 8);
            builder.drum(metal, 0x1e_25_23, 5.693, y + 0.807, 0.622, 0.237, 0.066, 0.247, 8);
            box(metal, 0x59_66_5f, 5.691, y + 0.921, 0.344, 0.643, 0.851, 0.091);
        } else if (ends && i === 1) {
            buildShutter(builder, 0.237, 0.192, 2.048, y + 0.142, 2.637, 0x6a_72_6d, true);
            box(metal, 0x75_7b_80, 0.219, 2.886, 0.822, 4.931, 0.111, 1.683, 0, 0.107);

            for (const x of [-4.448, 3.799]) {
                buildCondenser(builder, x, 1.696, 0.268, 1, 1.394);
                buildCondenser(builder, x, 0.673, 0.268, 1, 1.313);
            }

            buildRainPipe(builder, -end + 0.383, 4.339, 0.324);
        } else {
            buildShutter(builder, -2.913, 0.157, 1.131, y + 0.186, 2.23);
            sign(0, 0, 3.616, 0.529, 5.591, 0.951, 0.088);
        }
    });

    for (const [x, z] of suvorovaPyaterochkaBollards) {
        const y = builder.ground(x, z);
        builder.orb(matte, 0xec_c3_42, x, y + 0.008, z, 0.233, 0.202, 0.233, 9, 6);
        builder.drum(matte, 0xc0_ad_77, x, y - 0.019, z, 0.243, 0.094, 0.239, 9);
    }

    for (const x of [-11.953, 3.751, 7.166]) {
        box(metal, ash, x, 4.641, -2.109, 2.311, 1.053, 1.681);
        box(metal, 0xc3_c5_bf, x, 5.179, -2.109, 2.433, 0.072, 1.726);
        builder.drum(matte, iron, x, 5.219, -2.109, 0.599, 0.055, 0.56, 12);
    }
};
