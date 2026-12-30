import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {random} from '../../../../core/planar.js';

import {pionerSiteFence} from './pioner-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const lime = 0xb6_b8_82;
const gray = 0x5e_59_52;
const lead = 0x42_48_4a;
const plaster = 0xde_db_c3;
const cream = 0xe8_e5_de;
const oxide = 0x7d_4b_37;

const upperStorey = builder => {
    const high = builder.graphic('pioner-traces', 2048, 144, (ctx, w, h) => {
        const rng = random(261_923);
        ctx.fillStyle = '#b8b693';
        ctx.fillRect(0, 0, w, h);

        const patch = (x, y, rx, ry, col) => {
            ctx.fillStyle = col;
            ctx.beginPath();

            for (let j = 0; j < 68; j++) {
                const a = (j * PI) / 34,
                    r = 0.883 + rng() * 0.223;

                ctx.lineTo(x + r * Math.sin(a) * rx, y + r * Math.cos(a) * ry);
            }

            ctx.fill();
        };

        const haze = (x, y, r, k) => {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
            gradient.addColorStop(0, `rgba(24,22,22,${k})`);
            gradient.addColorStop(0.63, `rgba(37,34,32,${k * 0.39})`);
            gradient.addColorStop(1, 'rgba(54,48,38,0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
        };

        for (let i = 0; i < 540; i++) {
            const x = rng() * w;

            patch(
                x,
                rng() * h,
                4 + rng() * 41,
                rng() * 25,
                rng() > 0.57 ? '#48251609' : '#fff6b909',
            );
        }

        patch(41, 74, 122, 131, '#c29c77');
        patch(27, 30, 99, 102, '#416e63');

        for (let i = 0; i < 13; i++) {
            const x = ((i + 0.45) * w) / 13,
                y = 65 + rng() * 16;

            if (i < 3 || i === 6 || i > 9) {
                patch(x + 13, y + (rng() - 0.5) * 53, 24 + 55 * rng(), 33 + 71 * rng(), '#e8c095');
            }

            for (let j = 0; j < 23; j++) {
                const u = (rng() - 0.5) * 42;
                haze(x + u, y + rng() * 63 - 59, rng() * 35, 0.18);
                ctx.fillStyle = '#322e2f2c';
                ctx.fillRect(x + u, y, 1 + rng() * 2, rng() * 55);
            }

            haze(x, y, 33, 0.98);
            ctx.fillStyle = '#47362d';
            ctx.fillRect(x - 9, y - 7, 18, 14);
            ctx.fillStyle = i < 6 ? '#baad96' : '#835744';
            ctx.fillRect(x - 6, y - 4, 12, 8);
        }

        for (let i = 0; i < 4800; i++) {
            ctx.fillStyle = rng() > 0.5 ? '#2319091e' : '#ffce9019';
            ctx.fillRect(w * rng(), h * rng(), rng() * 9, rng() * 3);
        }

        for (const y of [0, 36, 81, 138]) {
            ctx.fillStyle = '#36373377';
            ctx.fillRect(0, y, w, 2);
            ctx.fillStyle = '#f6e5c240';
            ctx.fillRect(0, y + 2, w, 1);
        }
    });

    const {box, metal, matte} = builder;
    box(matte, 0x6f_58_42, 4.553, 11.874, 23.357, 57.878, 3.8, 0.56);
    builder.panel(high, 0xff_ff_ff, 4.553, 11.876, 23.671, 57.886, 3.799);
    box(metal, gray, 5.384, 13.775, 23.321, 56.307, 0.193, 0.77);
    box(metal, 0x6c_5a_51, 4.556, 9.997, 23.352, 57.89, 0.178, 0.723);

    for (let i = 0; i <= 13; i++) {
        const u = -24.25 + 4.41 * i;
        box(matte, i < 10 ? lime : 0xba_96_6e, u, 8.12, 23.313, 0.751, 3.789, 0.688);
        box(matte, 0xb1_84_61, u, 1.576, 23.313, 0.739, 4.338, 0.695);
        box(matte, 0x61_4d_43, u, 3.62, 23.377, 0.893, 0.311, 0.719);
    }

    // separate rooflets and returns over the row of boarded display windows
    box(matte, 0x28_24_21, 4.509, 1.768, 23.046, 57.713, 4.295, 0.351);
    box(matte, 0xc0_ad_8e, 4.515, 5.047, 23.314, 57.802, 2.573, 0.611);
    box(metal, gray, 4.584, 6.328, 23.337, 57.735, 0.181, 0.761);
    const green = 0x42_65_5b;

    for (let j = 0; j < 13; j++) {
        const x = -22.046 + j * 4.41;
        box(metal, 0x2e_33_32, x, 3.713, 24.079, 4.41, 0.138, 1.562);

        for (const s of [-1, 1]) {
            const a = [x, 5.303, 24.939],
                b = [x + 1.93 * s, 3.743, 24.939];

            builder.rod(metal, green, a, b, 0.149, 0.158);

            box(
                metal,
                0x73_91_85,
                x + 0.978 * s,
                4.492,
                24.083,
                2.461,
                0.093,
                1.711,
                0,
                0,
                -0.685 * s,
            );
        }

        builder.level(190);

        for (let q = 0; q < 5; q++) {
            box(metal, lead, x - 1.719 + 0.861 * q, 2.793, 23.412, 0.041, 1.612, 0.049);
        }

        for (let q = 0; q < 4; q++) {
            const h = 3.765 + (q + 0.5) * 0.381;
            box(matte, 0x63_91_7d, x, h, 24.855, 3.551 - 0.94 * q, 0.411, 0.052);
        }

        builder.level();
    }
};

const interior = builder => {
    const {box, matte, metal} = builder;
    const rng = random(28_494);
    box(builder.concrete, 0x68_5e_56, 9.395, 2.273, 9.962, 47.942, 5.815, 27.327);
    box(builder.concrete, 0x88_7b_71, 9.471, 5.22, 9.962, 47.921, 0.225, 26.776);

    for (const [x, z, height, w, d] of [
        [-13.613, 10.994, 10.611, 1.611, 24.101],
        [-8.336, 0, 6.84, 10.818, 0.742],
        [3.342, -2.962, 3.717, 8.311, 0.52],
        [29.987, 11.19, 2.06, 5.75, 0.71],
    ]) {
        box(builder.brick, z > 5 ? 0x80_56_45 : oxide, x, 4.87 + height * 0.5, z, w, height, d);
    }

    builder.pose(9.509, 0, -3.762, PI, () => {
        box(matte, 0x64_5f_52, 0, 2.284, 0.034, 47.891, 5.597, 0.136);
        box(matte, 0xa9_a5_82, 0, 3.834, 0.114, 47.894, 2.312, 0.098);

        for (let i = 0; i < 9; i++) {
            const x = -21.151 + i * 5.287;
            box(matte, i % 4 ? 0x36_30_2a : 0x24_25_26, x, 2.853, 0.215, 3.463, 3.194, 0.164);

            for (let j = 0; j < 3; j++) {
                box(metal, 0x59_4e_43, x - 1.64 + j * 1.632, 2.531, 0.321, 0.094, 3.856, 0.119);
            }

            box(metal, 0x52_49_38, x, 3.884, 0.366, 3.327, 0.071, 0.089);

            if (i === 2 || i === 5 || i === 8) {
                box(metal, 0x80_76_6b, x, 1.399, 0.462, 3.341, 3.679, 0.144);
            }
        }

        box(metal, gray, 0, 4.876, 0.252, 47.963, 0.164, 0.731);
    });

    for (const z of [-3.321, 21.014]) {
        box(matte, 0x7a_60_4e, 9.584, 6.153, z, 47.561, 1.937, 0.77);

        for (let i = 0; i < 8; i++) {
            const h = 1.874 + 2.227 * rng();
            box(matte, 0x50_3d_35, -11.647 + i * 6.129, 5.624 + h * 0.5, z, 0.515, h, 0.675);
        }
    }

    box(matte, 0xb2_ad_8d, 33.156, 7.972, 9.918, 0.665, 5.732, 27.167);

    builder.pose(33.477, 0, 10.222, -half, () => {
        for (let i = -2; i <= 2; i++) {
            const h = i === 1 ? 10.207 : 12.242;
            box(matte, 0x99_92_6c, 4.619 * i, h - 0.768, -0.316, 4.611, 2.762, 0.572);
            box(matte, 0x35_2e_26, 4.619 * i, 7.418, -0.018, 3.576, 2.214, 0.119);
        }

        box(metal, gray, 0.011, 4.477, 0.19, 26.663, 0.186, 0.75);

        for (let i = 0; i < 6; i++) {
            box(metal, 0x5b_57_51, -10.575 + i * 4.205, 2.425, 0.012, 3.91, 3.594, 0.061);
        }
    });

    builder.level(311);

    for (let j = 0; j < 145; j++) {
        const x = -12.712 + rng() * 43,
            z = -2.271 + rng() * 21.935;

        const l = 0.382 + 2.214 * rng();
        const h = 0.11 + 0.634 * rng();

        box(
            j % 4 ? matte : builder.concrete,
            [0x9b_62_4c, 0x38_2f_2a, 0x58_53_50, 0x7b_69_61, 0xc2_90_65][j % 5],
            x,
            5.353 + h * 0.27,
            z,
            l,
            h,
            0.268 + rng() * 0.671,
            rng() * PI,
            rng() * 0.083,
            (rng() - 0.5) * 0.527,
        );
    }

    for (let j = 0; j < 16; j++) {
        const x = -12.538 + rng() * 44;

        builder.rod(
            metal,
            0x48_3a_35,
            [x, 5.334, 6.923 + rng() * 6],
            [x + 2.108, 6.08 + 3 * rng(), 15.122 + rng() * 7],
            0.115,
            0.159,
        );
    }

    builder.level();
};

export const buildPionerCentre = builder => {
    const {box, metal, matte} = builder;
    box(matte, plaster, -23.976, 6.336, -3.093, 19.045, 14.265, 41.082);
    box(matte, plaster, -29.004, 6.332, 20.402, 8.992, 14.286, 6.407);
    box(metal, 0x69_69_5f, -23.983, 13.541, -3.097, 19.26, 0.205, 41.34);
    box(metal, 0x69_69_5f, -29.081, 13.549, 20.471, 9.012, 0.202, 6.499);

    for (const [x, z, turn, width] of [
        [-28.966, 23.611, 0, 8.961],
        [-33.518, 15.246, half, 16.804],
    ]) {
        builder.pose(x, 0, z, turn, () => {
            buildGlassRibbon(
                builder,
                [
                    [-width * 0.5, 0.02],
                    [width * 0.5, 0.02],
                ],
                0.471,
                10.402,
                {n: Math.round(width / 1.683), rows: 4, seed: 0.536, split: false, tint: lead},
            );

            box(metal, 0x98_95_7d, 0, 10.52, 0.083, width, 0.16, 0.29);
            box(builder.granite, 0x74_6e_63, 0, -0.078, 0.069, width, 1.101, 0.185);
        });
    }

    builder.pose(-33.539, 0, -8.403, half, () => {
        buildElevation(builder, {
            w: 30.497,
            base: 3.147,
            h: 4.617,
            rows: 2,
            n: 7,
            width: 2.33,
            height: 2.191,
            tile: wallFinish.stucco,
            color: 0xd9_d8_bd,
        });

        box(metal, 0x77_70_5e, 0, 3.956, 0.081, 30.683, 0.287, 0.473);
        box(matte, 0xa7_a6_94, 0, 1.713, 0.077, 30.562, 4.166, 0.167);

        for (const x of [-10.226, -2.17, 6.666]) {
            box(metal, 0x39_3e_3d, x, 1.578, 0.182, 2.811, 3.324, 0.08);
        }
    });

    builder.pose(-23.984, 0, -23.676, PI, () => {
        buildElevation(builder, {
            w: 19.008,
            base: -0.48,
            h: 4.511,
            rows: 3,
            n: 5,
            width: 1.482,
            height: 1.974,
            tile: wallFinish.stucco,
            color: plaster,
        });

        for (const x of [-8.611, 8.611]) {
            box(metal, gray, x, 6.426, 0.174, 0.159, 13.873, 0.186);
        }

        box(matte, 0x50_4b_3f, 1.329, 1.211, 0.113, 2.235, 2.72, 0.224);
    });

    upperStorey(builder);
    interior(builder);
    buildConstructionFence(builder, pionerSiteFence, {tint: 0x98_9b_99, high: 2.24});
    builder.level(188);

    const board = buildStoreStrips(builder, 'dz-closed', [
        ['ПРОХОД ЗАПРЕЩЁН', 'f2f4ee', 'ad341c', 'ОПАСНАЯ ЗОНА'],
    ]);

    board(0, -16.398, 1.677, 26.249, 0.979, 0.491, 0.014);
    builder.level();
};

export const buildPionerBackOffice = builder => {
    const {box, metal, matte} = builder;
    const plate = 0x73_76_77;
    box(matte, 0x5a_5d_60, 0, 2.224, 0, 18.922, 5.528, 8.87);

    for (const s of [-1, 1]) {
        for (const [x, z, turn, w, n] of [
            [0, s * 4.432, s > 0 ? 0 : PI, 18.943, 16],
            [s * 9.472, 0, -s * half, 8.89, 8],
        ]) {
            builder.pose(x, 0, z, turn, () => {
                for (let i = 0; i < n; i++) {
                    box(
                        metal,
                        plate,
                        ((i + 0.5) / n - 0.5) * w,
                        2.24,
                        0.014,
                        w / n - 0.018,
                        5.212,
                        0.076,
                    );
                }

                for (let j = 0; j < 4; j++) {
                    box(metal, lead, 0, 1.006 + j * 0.998, 0.057, w, 0.017, 0.021);
                }

                if (n === 8 && s === 1) {
                    box(matte, 0xba_b9_ae, 1.647, 3.61, 0.251, 0.98, 0.79, 0.445);

                    builder.pose(
                        1.523,
                        3.607,
                        0.482,
                        0,
                        () => builder.drum(metal, gray, 0, 0, 0, 0.291, 0.051, 0.281, 12),
                        1,
                        half,
                    );
                }

                if (s === -1) {
                    box(matte, lead, 0, 1.296, 0.07, 2.56, 2.92, 0.109);
                    box(metal, gray, 0, 2.773, 0.449, 2.814, 0.123, 0.941);
                }
            });
        }
    }

    box(metal, lead, 0, 4.918, 0, 19.073, 0.347, 9.132);
    box(metal, 0x8e_92_93, 0, 5.13, 0, 19.157, 0.112, 9.231);
};

// the postal and medical entrances share the east car park, the supermarket faces the street
export const buildGorkogo2A = builder => {
    const {box, metal, matte, light, lamp, level, pose} = builder;

    const signs = buildStoreStrips(builder, 'gorkogo-2a', [
        'post',
        'five',
        ['ДЕЛОМЕДИКА', '5b666c', 'aee4fa', 'МЕДИЦИНСКИЙ ЦЕНТР'],
        'berries',
        'ozon',
        ['141080', '0f4096', 'ffffff', 'ОТДЕЛЕНИЕ СВЯЗИ'],
        ['АНАЛИЗЫ • УЗИ', '535559', 'efefef', 'ПРИЁМ СПЕЦИАЛИСТОВ'],
    ]);

    const base = 0xe0_d4_bb;
    box(matte, base, 0, 3.54, 0, 40.664, 8.448, 19.455);

    for (const s of [-1, 1]) {
        for (const [x, z, a, w, n] of [
            [0, 9.749 * s, s === 1 ? 0 : PI, 40.809, 9],
            [20.373 * s, 0, -s * half, 19.532, 5],
        ]) {
            const storefront = s < 0 && n === 5;
            const back = s > 0;
            const medical = s < 0 && !storefront;

            pose(x, 0, z, a, () => {
                buildElevation(builder, {
                    w,
                    z: 0.042,
                    base: back ? -0.105 : 3.819,
                    h: 3.989,
                    rows: back ? 2 : 1,
                    n,
                    width: storefront ? 1.403 : 2.714,
                    height: 1.858,
                    tile: wallFinish.stack,
                    seed: 0.161 + s * 0.064,
                    color: base,
                });

                box(metal, 0xa5_9c_89, 0, 7.672, 0.062, w + 0.085, 0.208, 0.205);
                box(metal, lead, 0, 7.887, 0.089, w + 0.13, 0.126, 0.343);
                box(builder.granite, 0x86_79_68, 0, 0.043, 0.071, w + 0.07, 1.02, 0.198);

                for (let j = 0; j < n; j++) {
                    const u = ((j + 0.5) / n - 0.5) * w;
                    box(matte, 0xc0_ad_8e, u, 7.062, 0.137, (w / n) * 0.82, 0.148, 0.326);

                    if (!back) {
                        box(matte, 0xcb_b9_9a, u, 3.133, 0.128, (w / n) * 0.873, 0.136, 0.208);
                    }
                }

                if (storefront) {
                    box(matte, 0xaa_b0_a6, 0, 1.796, 0.112, w + 0.06, 3.299, 0.32);

                    for (let j = 0; j < 20; j++) {
                        box(
                            metal,
                            0xe5_e5_e0,
                            (j - 9.5) * 0.977,
                            1.726,
                            0.267,
                            0.959,
                            3.103,
                            0.092,
                        );
                    }

                    box(builder.granite, 0x7d_77_71, -2.268, 0.038, 1.023, 5.723, 0.562, 2.221);

                    buildShopBay(builder, -2.193, 0.356, 4.737, 0.295, 2.759, {
                        n: 4,
                        door: 1,
                        leaves: 2,
                        frame: lead,
                        id: 16,
                    });

                    box(metal, 0x0d_79_37, 0, 3.514, 0.221, w + 0.532, 1.159, 0.697);
                    box(metal, 0x09_59_32, 0, 2.951, 0.221, w + 0.532, 0.106, 0.76);
                    signs(1, 5.371, 3.511, 0.599, 6.037, 1.106, 0);

                    for (const u of [-8.39, -2.231]) {
                        const badge = builder.graphic(
                            'corner-five',
                            128,
                            128,
                            ctx => {
                                ctx.fillStyle = '#be231a';
                                ctx.strokeStyle = '#fffbec';
                                ctx.lineWidth = 7;
                                ctx.beginPath();
                                ctx.arc(64, 64, 59, 0, PI * 2);
                                ctx.fill();
                                ctx.stroke();
                                ctx.font = '900 italic 113px Arial';
                                ctx.fillStyle = '#fffbea';
                                ctx.fillText('5', 33, 101, 64);
                                ctx.fillStyle = '#9dc232';
                                ctx.fillRect(73, 13, 28, 8);
                            },
                            true,
                        );

                        builder.panel(badge, light(0xff_ff_ff), u, 3.501, 0.61, 0.914, 0.914);
                    }

                    for (let i = 0; i < 5; i++) {
                        const innerX = -7.946 + 3.983 * i;
                        box(metal, gray, innerX, 8.445, -0.653, 0.061, 1.671, 0.08);

                        builder.rod(
                            metal,
                            gray,
                            [innerX, 9.069, -0.686],
                            [innerX, 7.891, -1.839],
                            0.064,
                            0.061,
                        );
                    }

                    box(metal, lead, 0, 8.512, -0.656, 17.832, 0.085, 0.043);
                    const sea = 0x18_70_a7;

                    buildChannelLetters(
                        builder,
                        'ДЕЛОМЕДИКА',
                        -3.348,
                        8.61,
                        -0.559,
                        8.476,
                        0.798,
                        sea,
                        cream,
                        0.128,
                        1.571,
                    );

                    buildChannelLetters(
                        builder,
                        'МЕДИЦИНСКИЙ ЦЕНТР',
                        4.769,
                        8.582,
                        -0.553,
                        7.02,
                        0.409,
                        sea,
                        cream,
                        0.122,
                    );

                    box(metal, sea, -8.351, 8.636, -0.54, 1.156, 1.19, 0.176);

                    for (let i = 0; i < 2; i++) {
                        box(
                            lamp,
                            light(cream),
                            -8.351,
                            8.636,
                            -0.422,
                            i ? 0.205 : 0.714,
                            i ? 0.714 : 0.205,
                            0.063,
                        );
                    }

                    level(170);

                    for (const innerX of [-4.427, 0.053]) {
                        builder.line(
                            metal,
                            0xb9_c0_c1,
                            [
                                [innerX, 0.199, 1.767],
                                [innerX, 1.164, 1.767],
                                [innerX, 1.164, 0.415],
                            ],
                            0.047,
                            0.047,
                            8,
                        );
                    }

                    for (let i = 0; i < 2; i++) {
                        box(
                            builder.granite,
                            0x91_84_79,
                            -2.228,
                            0.091 - i * 0.118,
                            2.29 + i * 0.353,
                            4.54,
                            0.237,
                            0.389,
                        );
                    }

                    level();
                    addAddressPlate(builder, 'Горького', '2А', 8.755, 4.807, 0.271);
                } else if (medical) {
                    buildElevation(builder, {
                        w,
                        z: 0.051,
                        base: -0.23,
                        h: 4.025,
                        rows: 1,
                        n,
                        width: 0,
                        tile: wallFinish.stack,
                        color: base,
                    });

                    box(metal, 0x13_73_32, 18.059, 3.518, 0.195, 5.151, 1.163, 0.606);
                    box(matte, 0xe8_e8_e4, 18.063, 1.525, 0.134, 4.613, 2.803, 0.228);
                    signs(4, 16.414, 2.14, 0.28, 0.951, 0.345, 0);
                    box(metal, 0x17_58_bb, 16.409, 1.074, 0.503, 0.921, 1.718, 0.625);

                    for (let j = 0; j < 9; j++) {
                        box(
                            metal,
                            0x2a_38_75,
                            16.402,
                            0.483 + 0.153 * j,
                            0.83,
                            0.904,
                            0.019,
                            0.012,
                        );
                    }

                    for (const innerX of [5.027, 9.487, 13.921]) {
                        buildShopBay(builder, innerX, 0.081, 2.753, 0.22, 2.748, {
                            n: 3,
                            frame: cream,
                            sill: 0.924,
                            transom: 2.622,
                            id: 7,
                        });
                    }

                    box(builder.granite, 0x89_79_6f, -10.511, -0.043, 0.667, 18.622, 0.633, 1.728);

                    for (const [i, innerX] of [
                        [0, -17.151],
                        [3, -4.473],
                        [2, -0.663],
                    ]) {
                        buildShopBay(builder, innerX, 0.136, i ? 2.799 : 3.044, 0.264, 2.571, {
                            n: 3,
                            door: 1,
                            frame: i === 0 ? lead : cream,
                            transom: 2.116,
                            id: i === 2 ? 7 : 4,
                        });

                        if (i === 3) {
                            signs(i, innerX, 2.543, 0.342, 2.652, 0.418);
                        } else {
                            signs(
                                i === 0 ? 0 : 2,
                                innerX,
                                3.341,
                                0.53,
                                i === 0 ? 4.741 : 4.461,
                                0.648,
                                0.382,
                            );
                        }
                    }

                    signs(5, -14.643, 1.766, 0.164, 1.198, 0.596);
                    signs(6, -6.324, 3.336, 0.53, 6.846, 0.656, 0.363);

                    buildShopBay(builder, -10.933, 0.112, 2.637, 0.241, 2.573, {
                        n: 3,
                        frame: cream,
                        id: 7,
                        sill: 0.778,
                    });

                    for (let i = 0; i < 3; i++) {
                        box(
                            builder.granite,
                            0x91_83_79,
                            -10.55,
                            0.113 - i * 0.105,
                            1.554 + i * 0.303,
                            18.624,
                            0.168,
                            0.363,
                        );
                    }

                    for (const innerX of [-16.825, -1.234]) {
                        box(metal, 0x68_68_65, innerX, 3.701, 0.755, 6.816, 0.12, 1.55);
                    }

                    level(206);

                    for (const innerX of [-9.063, 7.327, 11.947]) {
                        box(matte, cream, innerX, 3.959, 0.336, 0.977, 0.737, 0.492);

                        pose(
                            innerX - 0.151,
                            3.966,
                            0.613,
                            0,
                            () => builder.drum(metal, lead, 0, 0, 0, 0.262, 0.064, 0.272, 10),
                            1,
                            half,
                        );
                    }

                    builder.line(
                        metal,
                        0xb1_b5_b2,
                        [
                            [3.448, 1.22, 0.96],
                            [3.448, 1.22, 2],
                            [9.248, 0.859, 2],
                            [9.248, 0.32, 2],
                        ],
                        0.052,
                        0.052,
                        6,
                    );

                    level();
                } else if (s === 1) {
                    box(metal, gray, 0, 1.422, 0.144, 3.106, 2.941, 0.226);
                    box(metal, lead, 0, 2.889, 0.529, 3.438, 0.159, 1.537);
                }

                level(248);

                for (const u of [-w * 0.5 + 0.381, w * 0.5 - 0.36]) {
                    box(metal, 0x95_8f_82, u, 4.132, 0.228, 0.176, 7.891, 0.182);
                }

                level();
            });
        }
    }

    box(metal, 0x79_78_70, 0, 7.872, 0, 40.815, 0.154, 19.616);

    for (const s of [-1, 0, 1]) {
        box(metal, 0x8b_8b_88, 11.933 * s, 8.242, -1.826, 1.328, 0.79, 2.417);
    }
};
