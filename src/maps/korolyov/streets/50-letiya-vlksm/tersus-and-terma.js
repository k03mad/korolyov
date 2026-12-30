import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay, buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const ivory = 0xef_e9_dc;
const tin = 0xab_ad_ae;
const lead = 0x43_4a_4f;
const smalt = 0x31_5e_9d;

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x26_2b_2f;

const wheel = (builder, x, y, z) => {
    const red = 0xd6_53_32;

    for (let i = 0; i < 3; i++) {
        const r = 0.68 - i * 0.176;
        const arc = [];

        for (let j = 0; j <= 16; j++) {
            const a = i * 0.557 + j * (0.147 + 0.076 * i) + 0.523;
            arc.push([x + r * Math.cos(a) - 0.053 * i, y + r * Math.sin(a) - 0.014 * i, z]);
        }

        builder.line(builder.matte, red, arc, 0.121, 0.121, 6);
    }

    builder.box(builder.matte, red, x - 0.05, y - 0.034, z, 0.252, 0.252, 0.142, 0, 0, 0.785);
};

const telecomPorch = builder => {
    const {box, metal, lamp, light} = builder;

    for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 3.121;
        box(metal, smalt, x, 1.748, 11.233, 0.566, 3.669, 0.584);
        box(metal, tin, x, 0.395, 11.231, 0.621, 0.794, 0.623);
        box(metal, lead, x, 3.472, 11.231, 0.623, 0.286, 0.62);

        if (i < 4) {
            box(lamp, light(0xff_ec_c8, 0.543), x + 1.543, 3.362, 10.452, 1.536, 0.033, 0.116);
        }
    }

    box(metal, 0x7b_7f_81, 0, 4.234, 10.29, 14.486, 1.636, 3.321);
    box(metal, 0xf5_f2_ee, 0, 4.271, 11.99, 14.572, 1.577, 0.14);
    box(metal, ivory, 0, 5.114, 10.313, 14.673, 0.129, 3.532);

    const navy = 0x18_24_44,
        red = 0xe4_51_28;

    wheel(builder, -1.839, 4.349, 12.188);

    buildChannelLetters(
        builder,
        'Т',
        -1.024,
        4.268,
        12.137,
        0.526,
        0.711,
        navy,
        lead,
        0.131,
        1.06,
        false,
    );

    for (const rise of [-0.261, 0, 0.261]) {
        box(builder.matte, red, -0.454, 4.268 + rise, 12.216, 0.468, 0.165, 0.132);
    }

    buildChannelLetters(
        builder,
        'РСУС',
        0.957,
        4.268,
        12.137,
        2.184,
        0.711,
        navy,
        lead,
        0.131,
        1.19,
        false,
    );

    box(builder.granite, 0xbf_b5_ac, 0, -0.076, 10.361, 14.463, 0.548, 3.626);

    for (let i = 0; i < 2; i++) {
        box(
            builder.granite,
            0xa9_9f_95,
            0,
            0.048 - i * 0.116,
            12.183 + i * 0.323,
            10.764,
            0.212,
            0.48,
        );
    }
};

// the south entrance projects past the long ribbon windows of the telephone exchange
export const buildTersusCentre = builder => {
    const {box, pose, metal, matte, level} = builder;
    const sill = 4.413;
    const dy = 3.267;
    const h = sill + 8 * dy;
    box(builder.cream, 0xe6_d6_ba, 0, h * 0.5 - 0.158, 0, 56.024, h + 1.277, 17.432);

    for (const s of [-1, 1]) {
        pose(0, 0, 8.764 * s, s === 1 ? 0 : PI, () => {
            buildShopBay(builder, 0, 0.018, 14, 0.179, 4.058, {
                n: 8,
                transom: 2.537,
                id: 7,
                door: 3,
                leaves: 2,
                frame: tin,
            });

            for (const side of [-1, 1]) {
                buildShopBay(builder, side * 17.508, 0.003, 20.87, -0.08, 4.348, {
                    n: 14,
                    transom: 2.013,
                    id: 3,
                    frame: tin,
                    sill: 0.572,
                });
            }

            buildGlassRibbon(
                builder,
                [
                    [-27.965, 0.051],
                    [27.965, 0.051],
                ],
                sill,
                h,
                {
                    rows: 8,
                    seed: s > 0 ? 0.752 : 0.221,
                    n: 43,
                    unit: 2,
                    recess: 0.794,
                    split: true,
                    tint: 0xbd_ba_b2,
                },
            );

            for (let j = 0; j <= 8; j++) {
                const y = sill + j * dy;

                box(
                    matte,
                    j === 1 || j === 5 ? 0xab_a9_a4 : 0xd9_d5_cc,
                    0,
                    y,
                    0.095,
                    56.081,
                    j === 8 ? 1.124 : 1.415,
                    0.14,
                );

                box(metal, lead, 0, y - 0.673, 0.174, 56.093, 0.079, 0.13);
                box(metal, tin, 0, y + 0.668, 0.16, 56.072, 0.075, 0.09);
            }

            level(258);

            for (let j = 0; j < 20; j++) {
                const x = (((j * 19 + 15) % 43) - 21) * 1.251;
                const y = sill + dy * ((j * 7 + 6) % 9);

                if (y > h - 0.5 || (y < sill + 1 && Math.abs(x) < 8)) {
                    continue;
                }

                box(matte, 0xe3_e0_d7, x, y, 0.433, 0.881, 0.663, 0.449);

                builder.pose(
                    x,
                    y,
                    0.681,
                    0,
                    () => builder.drum(metal, 0x71_72_71, 0, 0, 0, 0.227, 0.068, 0.216, 8),
                    1,
                    half,
                );

                box(metal, tin, x, y - 0.387, 0.332, 0.991, 0.066, 0.542);
            }

            for (let j = 1; j < 12; j++) {
                box(metal, 0x89_88_7f, -27.993 + j * 4.667, h * 0.5, 0.131, 0.034, h, 0.058);
            }

            level();
        });

        pose(s * 28.015, 0, 0, -s * half, () => {
            buildElevation(builder, {
                w: 17.682,
                z: 0.023,
                base: -0.418,
                h: (h + 0.975) / 9,
                rows: 9,
                n: 6,
                width: 0,
                color: s < 0 ? 0xe1_b3_65 : 0xd4_c0_9a,
                tile: wallFinish.stack,
                seed: 0.263,
            });

            box(metal, lead, 0, h + 0.492, 0.041, 17.699, 0.195, 0.181);
            box(builder.concrete, 0xa0_90_7c, 0, 0.202, 0.104, 17.713, 1.047, 0.195);
            level(310);

            for (let i = 0; i < 3; i++) {
                box(metal, tin, -8.029 + 8.063 * i, h * 0.5, 0.123, 0.119, h + 0.711, 0.126);
            }

            if (s < 0) {
                const sign = builder.graphic('phone-wall', 514, 311, ctx => {
                    ctx.fillStyle = '#b9a889';
                    ctx.fillRect(0, 0, 514, 311);
                    ctx.fillStyle = '#413c5c';
                    ctx.font = 'bold 69px Arial';
                    ctx.fillText('Ростелеком', 23, 152, 468);
                    ctx.fillStyle = '#8c4936';
                    ctx.fillRect(0, 220, 514, 68);
                    ctx.fillStyle = '#e3cfb9';
                    ctx.font = 'bold 36px Arial';
                    ctx.fillText('ИНТЕРНЕТ    ТВ    СВЯЗЬ', 35, 265, 448);
                });

                builder.panel(sign, 0xde_da_cc, 0.722, 16.076, 0.234, 11.873, 6.871);

                for (let i = 0; i < 6; i++) {
                    box(metal, 0x6a_65_61, -5.151 + 2.357 * i, 16.079, 0.242, 0.062, 7.838, 0.049);
                }
            }

            level();
        });
    }

    telecomPorch(builder);
    addAddressPlate(builder, '50-летия ВЛКСМ', '13А', -9.329, 2.974, 9.038);
    box(metal, 0x85_87_87, 0, h + 0.514, 0, 56.064, 0.156, 17.631);

    for (const u of [-21.714, 17.327]) {
        box(builder.cream, 0xb6_b0_a1, u, h + 1.619, 1.29, 8.42, 2.043, 5.718);
        box(metal, tin, u, h + 2.619, 1.291, 8.814, 0.218, 5.953);
        box(metal, iron, u, h + 1.847, 4.187, 2.941, 0.668, 0.125);

        for (let i = 0; i < 3; i++) {
            box(metal, lead, u - 1.393 + i * 1.416, h + 1.858, 4.272, 0.062, 0.784, 0.074);
        }
    }

    for (const [x, z, rise] of [
        [-25.381, 6.484, 4.232],
        [-16.288, -6.422, 3.178],
        [21.742, -1.391, 6.318],
        [24.123, 2.957, 5.666],
        [-7.824, 2.345, 2.655],
    ]) {
        builder.drum(metal, tin, x, h + rise * 0.5, z, 0.091, rise, 0.031, 7);

        for (let j = 0; j < 2; j++) {
            box(metal, lead, x, h + rise * 0.75 + 0.386 * j, z, 0.927, 0.046, 0.041, 0.45 * j);
        }
    }
};

const whiteCap = 0xf5_f3_ed;

// the low green building in the garden across the road
export const buildTermaCentre = builder => {
    const outline = [
        [11.85, 8.8],
        [-11.55, 8.8],
        [-11.95, 0.1],
        [-8.55, -3.6],
        [-8.65, -8.6],
        [6.15, -8.8],
        [6.25, -6.3],
        [11.95, -6.4],
    ];

    const {box, metal, matte} = builder;

    buildArcadeShell(builder, outline, 3.978, 0x60_b0_9b, (i, w) => {
        box(matte, whiteCap, 0, 3.54, 0.337, w + 0.638, 0.819, 0.741);
        box(metal, tin, 0, 3.958, 0.347, w + 0.683, 0.075, 0.791);

        if (i === 4 || i === 7) {
            const x = -w * 0.5 + 2.242;
            box(metal, whiteCap, x, 1.203, 0.048, 1.538, 2.61, 0.062);
            box(metal, 0x5d_92_85, x, 1.165, 0.129, 1.352, 2.51, 0.123);
            box(metal, lead, x + 0.411, 1.212, 0.213, 0.066, 0.254, 0.069);

            for (let j = 0; j < 3; j++) {
                const u = x + 2.356 + j * 2.569;
                box(metal, ivory, u, 2.546, 0.104, 1.408, 0.753, 0.147);
                box(builder.glass, 0x69_7b_7d, u, 2.546, 0.183, 1.219, 0.59, 0.071);
                box(metal, ivory, u, 2.546, 0.222, 0.047, 0.59, 0.058);
            }

            box(metal, ivory, x, 3.542, 1.065, 5.971, 0.81, 1.873);
            box(metal, tin, x, 3.963, 1.065, 6.08, 0.084, 1.94);
            box(builder.concrete, 0xb8_b4_ac, x, 0.031, 1.536, 4.588, 0.319, 3.316);

            for (const s of [-1, 1]) {
                builder.rod(
                    metal,
                    tin,
                    [x + 1.373 * s, 0.993, 0.317],
                    [x + 1.373 * s, 0.972, 3.016],
                    0.066,
                    0.066,
                    8,
                );
            }
        } else if (i === 0) {
            buildShopBay(builder, -0.322, 0.091, 6.222, 0.163, 2.864, {
                n: 5,
                door: 2,
                frame: ivory,
                id: 7,
            });

            buildChannelLetters(
                builder,
                'ТЕРМА',
                -0.322,
                3.536,
                0.749,
                3.763,
                0.459,
                0x21_74_67,
                0xd3_dd_d8,
                0.081,
                2.681,
                false,
            );
        }
    });

    for (const x of [-7.332, 7.001]) {
        box(metal, 0xb2_b8_b2, x, 4.361, 3.716, 3.475, 0.773, 2.319);
        box(metal, lead, x, 4.384, 4.882, 2.608, 0.386, 0.088);
    }
};
