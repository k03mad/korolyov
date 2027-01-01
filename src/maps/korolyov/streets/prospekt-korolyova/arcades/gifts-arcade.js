import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../../city/shops/interior-glass.js';
import {buildMarriageRegistryOffice} from '../registry-office.js';

import {cornerMarketFront, marketChain} from './arcade-plan.js';
import {buildHerbShop} from './herb-shop.js';

const {PI} = Math;
const wine = 0x76_29_39;
const brass = 0xc6_b2_8a;
const grey = 0xb9_bd_bd;
const light = 0xe6_e5_df;
const red = 0x9f_41_4d;
const metallic = 0x5b_57_51;
const sand = 0xec_d2_a8;
const graphite = 0x45_49_47;

const drawBalloons = ctx => {
    ctx.translate(-61, 0);
    const colors = ctx.createLinearGradient(-109, 0, 109, 0);

    for (const [position, color] of [
        [0, '#264996'],
        [0.285, '#264996'],
        [0.287, '#3a9d48'],
        [0.535, '#3a9d48'],
        [0.537, '#d954a4'],
        [0.734, '#d954a4'],
        [0.736, '#e99f22'],
        [0.992, '#e99f22'],
        [1, '#be4d44'],
    ]) {
        colors.addColorStop(position, color);
    }

    ctx.fillStyle = colors;
};

const drawBeeline = ctx => {
    ctx.save();
    ctx.fillStyle = '#ffcf00';
    ctx.beginPath();
    ctx.arc(89, 68, 56, 0, PI * 2);
    ctx.fill();
    ctx.clip();
    ctx.translate(89, 68);
    ctx.rotate(-0.497);
    ctx.fillStyle = '#282325';
    ctx.beginPath();
    ctx.ellipse(6, -41, 43, 21, 0, 0, PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#282325';
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.ellipse(4, -11, 53, 33, 0, 0, PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(6, 54, 45, 11, 0, 0, PI * 2);
    ctx.fill();
    ctx.restore();
};

const signs = [
    ['ЛЭТУАЛЬ', 'e7e7e9', '282459', '', '600 73px Arial'],
    ['МАГАЗИН ТРАВ', 'f3e8b6', '215633', '', '900 85px Georgia'],
    ['МОБИЛКА', 'eeeded', '253665', 'РЕМОНТ   АКСЕССУАРЫ'],
    ['ЧАСЫ', 'ebeae8', '342e30', '', '900 73px Georgia'],
    ['ШАРЫ', 'e7e6e5', 'ce4b5c', 'ВСЁ ДЛЯ ПРАЗДНИКА', '900 71px Arial', drawBalloons],
    ['СУМКИ', 'e7e6e5', '282627', '', '900 69px Arial'],
    ['СТИЛЬНАЯ ПОСУДА', 'ececeb', '912f2c', 'СУВЕНИРЫ   ПРЕДМЕТЫ ИНТЕРЬЕРА'],
    ['ХРУСТАЛЬ', 'e7e6e5', '575450', '', '700 64px Georgia'],
    ['ЧАЙ·КОФЕ·СЛАДОСТИ', 'e7e6e5', '494442', 'ШОКОЛАДНЫЙ МИР', 'bold 66px Arial'],
    ['ОПТИКА', 'e7e6e5', '187048', '', '900 77px Arial'],
    ['Карат  ◇  ЮВЕЛИРНЫЙ', 'e8e4de', 'bd9d53', '', 'italic bold 73px Georgia'],
    ['VISAVIS', '302a2b', 'f8eee3', 'ОДЕЖДА И БЕЛЬЁ', 'bold 83px Arial'],
    ['ЛАВИНА', 'd7d2ca', '572735', '', '900 86px Georgia'],
    ['MILAVITSA', 'aa222c', 'fcf5e5', 'ЖЕНСКОЕ БЕЛЬЁ', 'bold 89px Georgia'],
    ['билайн', '242225', 'eeeef2', '', 'bold 94px Arial', drawBeeline],
    ['WILDBERRIES', 'eeeef2', '84255c', '', 'bold 68px Arial'],
    ['Coral travel      Турагентство', '19588a', 'edecec', '', 'bold 68px Arial'],
    ['ТЕКСТИЛЬ', 'e7e6e5', 'b64934', 'УЮТ ВАШЕГО ДОМА', 'bold 76px Arial'],
    ['КУЛИНАРИЯ', '483630', 'f5f2eb', '', '900 70px Arial'],
    ['LETU.RU', 'e7e7e9', '282459', '', 'bold 46px Arial'],
    ['Ломбард', '624032', 'ffdc2f', '', 'bold 106px Arial'],
];

const buildWestFascia = (builder, sign) => {
    // стыки облицовки не совпадают со стойками остекления
    for (const [x, u, i] of [
        [-34.136, -29.651, 2],
        [-29.651, -25.879, 3],
        [-25.879, -22.069, 4],
        [-22.069, -18.132, 5],
        [-18.132, -11.907, 6],
        [-11.907, -7.75, 7],
        [-7.75, -1.89, 8],
        [-1.89, 2.074, 9],
        [2.074, 6.621, 17],
        [6.621, 10.547, 19],
        [10.547, 17.742, 0],
        [17.742, 21.681, 19],
    ]) {
        builder.pose((x + u) * 0.5, 0.062, -12.297, PI, () => {
            sign(i, 0, 5.193, 1.487, u - x - 0.007, 1.198, 0.052);
        });
    }
};

const service = (builder, x, u, seed) => {
    const {box, metal, matte} = builder;
    const w = u - x;

    builder.pose((u + x) * 0.5, 0, 1.685, 0, () => {
        const n = Math.max(2, Math.round(w / 5.84)),
            step = w / n;

        buildElevation(builder, {
            w,
            n,
            base: -0.792,
            z: 0.082,
            h: 6.217,
            tile: wallFinish.whiteBrick,
            color: 0xe1_b8_8f,
            width: 0,
        });

        box(matte, 0x73_70_6a, 0, 0.146, 0.119, w, 0.885, 0.129);
        box(metal, 0x50_3f_3b, 0, 5.51, 0.02, w + 0.106, 0.209, 0.346);

        for (let i = 0; i < n; i++) {
            const a = step * (i + 0.5 - 0.5 * n),
                k = i + seed;

            if (k % 3 === 0) {
                box(matte, 0x43_3d_33, a, 1.342, 0.169, 2.411, 2.918, 0.159);

                for (let j = 0; j < 2; j++) {
                    box(
                        metal,
                        k % 2 ? 0x6a_6d_68 : 0x70_53_49,
                        a + 0.547 * (j * 2 - 1),
                        1.324,
                        0.232,
                        1.053,
                        2.547,
                        0.123,
                    );
                }

                box(matte, 0x6b_66_60, a, -0.013, 0.594, 3.376, 0.393, 1.541);
                box(metal, 0x8c_82_78, a, 2.904, 0.719, 3.391, 0.158, 1.349, 0, 0.121);

                box(
                    builder.lamp,
                    builder.light(0xff_e6_bc),
                    a + 0.783,
                    2.716,
                    0.327,
                    0.696,
                    0.119,
                    0.084,
                );
            } else {
                const y = k % 2 ? 2.798 : 3.164;
                box(matte, 0x4c_49_46, a, y, 0.131, 3.052, 1.252, 0.176);

                buildShopInterior(
                    builder,
                    k % 2 ? 29 : 27,
                    a,
                    y,
                    0.233,
                    2.889,
                    1.089,
                    0,
                    0,
                    1.748,
                    0x93_8f_86,
                );

                for (let j = -1; j < 2; j++) {
                    box(metal, 0x74_6e_64, a + j * 0.704, y, 0.275, 0.064, 1.179, 0.092);
                }

                if (k % 4 === 1) {
                    buildCondenser(builder, a + 1.79, 4.114, 0.176);
                }
            }

            if (i % 2 === 0) {
                builder.drum(
                    metal,
                    0x81_7e_73,
                    a - step * 0.44,
                    2.693,
                    0.211,
                    0.106,
                    5.618,
                    0.123,
                    7,
                );
            }
        }
    });
};

const roof = (builder, x, u) => {
    const {box, matte, metal} = builder;
    const width = u - x;
    const mid = (x + u) * 0.5;
    const material = builder.gravel;
    const inset = u > 119 ? 1.894 : 0;
    box(matte, 0x5f_56_4c, mid - inset * 0.5, 2.311, -5.27, width - inset, 5.979, 13.933);

    if (inset) {
        box(matte, 0x5f_56_4c, u - inset * 0.5, 2.311, -4.302, inset, 5.979, 12.001);
    }

    box(material, 0x7d_77_73, mid, 5.343, -5.263, width, 0.239, 14.116);

    for (const s of [-1, 1]) {
        box(metal, metallic, mid + width * 0.5 * s, 5.449, -5.29, 0.214, 0.169, 14.26);
    }

    for (let i = 0; i < Math.floor(width / 12.373); i++) {
        const a = x + 5.681 + 12.373 * i;
        box(metal, 0x8a_88_86, a, 5.748, -7.649, 1.647, 0.597, 1.15);
        builder.drum(metal, 0x71_6f_6b, a, 6.573, -7.649, 0.381, 1.056, 0.368, 8);
        builder.drum(metal, 0x56_51_4c, a, 6.977, -7.649, 0.467, 0.36, 0.594, 9);
        box(metal, 0x58_53_50, a + 3.717, 5.718, -2.445, 1.478, 0.546, 1.044);
        box(matte, 0x34_37_37, a + 3.741, 5.792, -1.899, 0.887, 0.319, 0.126);
    }

    service(builder, x, u, Math.abs(Math.round(x)) % 5);
};

const wrap = (builder, x, z, w, d, height = 5.455) => {
    const {box, matte, metal} = builder;

    builder.pose(x, 0, z, 0, () => {
        box(matte, 0xc3_a1_7c, 0, (height - 0.75) * 0.5, 0, w, height + 0.75, d);

        for (const s of [-1, 1]) {
            builder.pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
                buildElevation(builder, {
                    w,
                    n: 6,
                    base: -0.814,
                    h: height + 0.814,
                    z: 0.012,
                    tile: wallFinish.tile,
                    color: sand,
                    width: 0,
                });

                box(matte, 0xa9_7b_59, 0, 0.144, 0.048, w, 0.987, 0.09);
            });

            builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: d,
                    n: 4,
                    base: -0.812,
                    h: height + 0.812,
                    z: 0.011,
                    tile: wallFinish.tile,
                    color: sand,
                    width: 0,
                });
            });
        }

        box(metal, 0x6d_61_59, 0, height - 0.032, 0, w + 0.142, 0.153, d + 0.139);
    });
};

const displayLine = (builder, sign, left, right, y, z, paint, sections, curtain = false) => {
    const {box, matte, metal, level} = builder;
    const w = right - left;
    const frame = curtain ? 0x9a_9d_9c : wine;

    builder.pose((left + right) * 0.5, y, z, PI, () => {
        box(matte, paint, 0, 4.967, 0.526, w, 1.779, 1.794);
        box(metal, 0x75_56_55, 0, 5.892, 0.538, w + 0.038, 0.139, 1.867);
        box(metal, grey, 0, 4.05, 0.51, w, 0.113, 1.957);
        box(metal, frame, 0, 0.078, 0.1, w, 1.009, 0.279);
        box(metal, frame, 0, 3.283, 0.122, w, 0.114, 0.216);
        box(matte, 0x4a_4b_4d, 0, 2.071, -0.059, w, 4.231, 0.12);
        box(metal, frame, 0, 0.531, 0.164, w, 0.118, 0.185);

        for (const [i, [start, end, id, door]] of sections.entries()) {
            const a = (right + left - start - end) * 0.5,
                width = end - start;

            if (!curtain) {
                sign(11 + i, a, 5.051, 1.487, width - 0.012, 1.566, 0.052);
            }

            const n = Math.max(2, Math.round(width / (curtain ? 1.574 : 1.757))),
                step = width / n;

            let k;

            if (door === undefined) {
                k = -1;
            } else if (door > 0) {
                k = n - 1;
            } else {
                k = door < 0 ? 0 : Math.floor(n / 2);
            }

            const count = Math.ceil(width / 6.414);

            for (let j = 0; j < count; j++) {
                const d = width / count;

                let curtainColor;

                if (curtain) {
                    curtainColor = i % 2 ? 0xaf_a7_9d : 0xc2_bd_b6;
                } else {
                    curtainColor = 0xd8_d2_ce;
                }

                buildShopInterior(
                    builder,
                    id,
                    a + (j + 0.5 - 0.5 * count) * d,
                    2.038,
                    0.052,
                    d + 0.006,
                    3.942,
                    0,
                    0,
                    curtain ? 1.87 : 1.687,
                    curtainColor,
                );
            }

            for (let j = 0; j <= n; j++) {
                const x = a + (j - n * 0.5) * step;
                box(metal, frame, x, 2.11, 0.132, 0.069, 3.951, 0.177);

                if (j === n) {
                    continue;
                }

                const pane = x + step * 0.5;

                if (k === j) {
                    box(matte, frame, pane, 1.31, 0.221, step, 2.634, 0.074);

                    buildShopInterior(
                        builder,
                        id,
                        pane,
                        1.364,
                        0.277,
                        step - 0.138,
                        2.357,
                        0,
                        0,
                        2.146,
                    );

                    buildRecessedEntry(
                        builder,
                        pane,
                        0.151,
                        0.353,
                        step - 0.14,
                        2.407,
                        frame,
                        step < 1.416 ? 1 : 2,
                    );

                    box(matte, 0x9a_91_88, pane, -0.047, 0.424, step + 0.145, 0.391, 0.821);
                } else if (!curtain && i === 4 && j < k) {
                    box(metal, 0xad_be_be, pane, 1.864, 0.117, step - 0.076, 2.595, 0.037);
                } else if (curtain) {
                    level(196);

                    for (let b = 0; b < 8; b++) {
                        const l = pane + ((b - 3.5) * step) / 8;

                        box(
                            matte,
                            (j + b + i) % 7 === 3 ? 0x9f_9c_9a : 0xb9_b4_b1,
                            l,
                            1.86,
                            0.111,
                            step * 0.123,
                            2.612,
                            0.023,
                            0.162,
                        );
                    }

                    level();
                }

                if ((i + j) % 2 === 0) {
                    box(
                        builder.lamp,
                        builder.light(0xff_ee_d9),
                        pane,
                        3.989,
                        1.006,
                        0.572,
                        0.043,
                        0.144,
                    );
                }
            }
        }
    });
};

const westShops = (builder, sign) => {
    const {box, metal, matte} = builder;
    roof(builder, -39.178, 22.298);

    displayLine(
        builder,
        sign,
        -39.178,
        22.298,
        0.062,
        -12.297,
        0x9b_48_3b,
        [
            [-39.178, -32.412, 29],
            [-32.412, -25.72, 28],
            [-25.72, -19.633, 29],
            [-19.633, -12.783, 15, 0],
            [-12.783, -6.788, 12],
            [-6.788, 1.517, 11, 0],
            [1.517, 9.81, 30],
            [9.81, 16.688, 15, 1],
            [16.688, 22.298, 10],
        ],
        true,
    );

    buildWestFascia(builder, sign);
    box(metal, 0x68_66_66, -33.276, 1.52, -12.583, 1.688, 3.148, 0.091);
    box(metal, 0x91_8c_83, -33.276, 3.112, -12.623, 1.704, 0.181, 0.22);
    builder.level(168);

    for (let i = 1; i < 37; i++) {
        box(metal, 0x4e_4d_51, -33.276, i * 0.083, -12.631, 1.678, 0.014, 0.017);
    }

    builder.level();

    builder.pose(-4.81, 0, -13.761, PI, () => {
        buildChannelLetters(
            builder,
            'ПОДАРКИ',
            0,
            6.729,
            0.052,
            8.207,
            1.021,
            red,
            wine,
            0.169,
            1.396,
            false,
        );

        for (let i = -1; i <= 1; i++) {
            box(metal, grey, i * 3.491, 6.477, -0.052, 0.081, 1.054, 0.102);
            builder.rod(metal, grey, [i * 3.491, 6.929, -0.057], [i * 3.491, 5.982, -1.407], 0.067);
        }
    });

    buildHerbShop(builder, sign);
    wrap(builder, -36.694, -14.024, 5.112, 3.484, 7.605);

    builder.pose(-36.694, 0.068, -15.796, PI, () => {
        sign(10, 0, 5.153, 0.109, 4.686, 0.957);
        box(metal, 0xd1_d1_c5, 2.214, 3.126, 0.074, 0.424, 0.362, 0.093);
        builder.panel(builder.letters('14'), 0x23_3f_59, 2.214, 3.126, 0.134, 0.359, 0.297);

        builder.line(
            metal,
            0x43_3b_3b,
            [
                [-0.287, 4.677, 0.085],
                [-0.054, 4.068, 0.084],
                [0.162, 4.676, 0.092],
            ],
            0.026,
        );

        box(matte, 0xc6_88_53, 0, 1.348, 0.016, 5.103, 2.314, 0.038);
        box(matte, 0x64_4d_42, 0, 0.054, 0.072, 5.157, 0.266, 0.137);
        box(matte, sand, 0, 1.196, 0.061, 5.121, 2.149, 0.051);
        builder.level(159);

        const tag = builder.graphic(
            'old-paint',
            621,
            122,
            ctx => {
                ctx.lineJoin = 'round';
                ctx.lineWidth = 7;
                ctx.strokeStyle = '#352634';
                ctx.beginPath();

                for (let i = 0; i < 19; i++) {
                    ctx.moveTo(15 + 29 * i, 46 + 18 * Math.sin(i));

                    ctx.quadraticCurveTo(
                        67 + 29 * i,
                        137 - 28 * Math.cos(i),
                        18 + 29 * i,
                        15 + 23 * Math.sin(i * 1.138),
                    );
                }

                ctx.stroke();
            },
            true,
        );

        builder.panel(tag, 0x53_46_3f, 0.762, 1.228, 0.097, 2.97, 0.552);
        builder.level();
    });

    builder.pose(-39.239, 0, -1.479, PI * 0.5, () => {
        buildElevation(builder, {
            w: 6.448,
            h: 5.886,
            base: -0.276,
            n: 4,
            z: 0.036,
            tile: wallFinish.whiteBrick,
            color: 0xee_ce_9c,
            width: 0,
        });

        box(matte, 0x7f_6c_60, 0, 0.194, 0.083, 6.489, 0.618, 0.13);
    });
};

const passage = (builder, sign) => {
    const {box, metal, matte} = builder;

    // a 5.94 m clear span is shared by the road and the two masonry jambs
    builder.pose(82.093, -0.306, -12.293, PI, () => {
        box(matte, 0x88_5d_4d, 0, 2.127, 0.059, 4.141, 4.672, 0.274);
        box(metal, 0x20_56_7d, 0, 4.958, 0.583, 4.281, 1.818, 1.687);
        sign(16, 0, 4.976, 1.493, 4.198, 0.993);

        const face = (x, z, a, w, door) => {
            builder.pose(x, 0, z, a, () => {
                buildElevation(builder, {
                    w,
                    n: 2,
                    base: -0.367,
                    h: 4.472,
                    tile: wallFinish.tile,
                    color: 0xdf_c9_b3,
                    width: 0,
                });

                const y = door ? 1.416 : 1.482;
                const height = door ? 2.425 : 2.144;
                box(metal, 0xe6_de_d4, 0, y, 0.069, w - 0.112, height + 0.174, 0.105);
                buildShopInterior(builder, 12, 0, y, 0.125, w - 0.237, height, 0, 0, 1.216);

                if (door) {
                    buildRecessedEntry(builder, 0, 0.196, 0.183, w - 0.259, 2.443, light);
                    sign(20, 0, 3.126, 0.149, w - 0.109, 0.466);
                    box(builder.granite, 0xb7_af_a5, 0, 0.051, 0.391, w + 0.115, 0.281, 0.95);
                } else {
                    box(matte, 0x31_6c_4b, 0, 0.873, 0.143, w - 0.241, 0.832, 0.04);
                    box(metal, light, 0, 2.127, 0.158, w - 0.169, 0.063, 0.078);

                    for (let j = 0; j < 3; j++) {
                        box(
                            matte,
                            0xd7_d0_bc,
                            0,
                            1.079 - 0.104 * j,
                            0.168,
                            (w - 0.638) * 0.82,
                            0.044,
                            0.023,
                        );
                    }
                }

                box(matte, 0x6d_62_5a, 0, 0.001, 0.04, w, 0.291, 0.124);
            });
        };

        face(-0.626, 1.041, 0, 2.783, true);
        face(1.397, 0.648, -PI * 0.178, 1.486, false);
        face(2.027, -0.426, -PI * 0.5, 1.407, false);
    });

    builder.pose(77.016, -0.3, -5.358, -0.0125, () => {
        box(matte, 0xc3_b7_a3, 0, 5.104, 0, 6.135, 1.552, 14.033);
        box(metal, 0x12_69_47, 0, 5.171, -7.283, 6.254, 1.629, 1.162);
        box(metal, 0x24_88_40, 0, 4.912, -7.878, 6.246, 0.454, 0.042);
        box(metal, 0x76_bd_9f, 0, 4.53, -7.882, 6.245, 0.333, 0.054);
        box(metal, 0x90_9c_a6, 0, 5.762, 0, 6.251, 0.139, 14.397);

        for (const s of [-1, 1]) {
            const x = 2.979 * s;

            builder.pose(x, 0, 0, s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: 14.028,
                    base: -0.531,
                    h: 4.973,
                    n: 5,
                    z: 0.013,
                    tile: wallFinish.whiteBrick,
                    color: 0xdf_a6_75,
                    width: 0,
                });

                buildElevation(builder, {
                    w: 14.028,
                    base: -0.479,
                    h: 2.536,
                    n: 5,
                    z: 0.036,
                    tile: wallFinish.concrete,
                    color: 0x9c_a5_ae,
                    width: 0,
                });

                box(matte, graphite, -1.682, 1.155, 0.054, 1.628, 2.533, 0.112);
                box(metal, 0x77_6b_64, -1.682, 1.19, 0.137, 1.466, 2.324, 0.104);
                box(metal, 0x99_8e_7e, -1.233, 1.248, 0.197, 0.082, 0.304, 0.085);
                buildCondenser(builder, 3.717, 3.427, 0.024);
            });

            for (const z of [-6.432, 6.441]) {
                box(metal, 0x5d_5c_59, x, 2.178, z, 0.237, 4.582, 0.327);
                box(matte, 0xc7_b6_8e, x, 4.021, z, 0.369, 0.69, 0.512);
            }

            for (let j = 0; j < 4; j++) {
                const z = 4.31 * j - 6.46;
                box(metal, metallic, s * 1.126, 4.299, z, 0.213, 0.069, 1.649);

                box(
                    builder.lamp,
                    builder.light(0xff_ef_d7),
                    s * 1.126,
                    4.246,
                    z,
                    0.176,
                    0.059,
                    1.442,
                );
            }
        }

        builder.pose(0, 0, -7.89, PI, () => {
            box(metal, 0x25_83_68, 0, 5.215, 0, 6.301, 1.439, 0.172);

            for (let j = 0; j < 3; j++) {
                const l = -3.131;
                const u = 3.131;
                const h = 4.539 + j * 0.224;

                builder.skin(matte, [0xa4_dd_d0, 0x5e_bd_89, 0x07_9a_60][j], [
                    [
                        [l, h, 0.112],
                        [0, h - 0.039, 0.112],
                        [u, h + 0.108, 0.112],
                    ],
                    [
                        [l, h + 0.237, 0.112],
                        [0, h + 0.197, 0.112],
                        [u, h + 0.343, 0.112],
                    ],
                ]);
            }
        });
    });
};

const bakery = (builder, sign) => {
    const {box, metal, matte} = builder;

    builder.pose(93.114, -0.34, -12.328, PI, () => {
        const w = 17.838;
        box(matte, 0x48_36_30, 0, 5.05, 0.435, w, 1.68, 1.139);
        box(metal, 0x41_2b_27, 0, 5.886, 0.519, w + 0.074, 0.16, 1.242);
        sign(18, 0, 5.049, 1.112, 9.689, 1.197);

        for (const x of [-7.963, 5.373]) {
            builder.orb(metal, light, x, 5.076, 1.135, 0.272, 0.272, 0.068, 15);
            box(metal, 0x65_41_39, x, 5.071, 1.211, 0.245, 0.068, 0.028);
        }

        buildElevation(builder, {
            w,
            base: -0.624,
            h: 4.913,
            n: 7,
            z: 0.089,
            tile: wallFinish.brick,
            color: 0xe6_bf_a3,
            width: 0,
        });

        box(matte, 0x64_43_37, 0, 0.088, 0.117, w, 0.659, 0.213);

        for (const [x, width, id] of [
            [7.546, 2.179, 4],
            [3.826, 4.142, 4],
            [-1.004, 4.071, 4],
            [-4.987, 3.134, 19],
            [-7.717, 1.518, 19],
        ]) {
            const door = width < 3;
            const y = door ? 1.325 : 1.946;
            const h = door ? 2.447 : 1.542;
            box(matte, 0x49_33_2b, x, y, 0.164, width + 0.237, h + 0.218, 0.152);
            buildShopInterior(builder, id, x, y, 0.264, width, h);

            if (door) {
                buildRecessedEntry(builder, x, y - h * 0.5, 0.414, width, h);
                box(matte, 0xa6_98_8e, x, 0.068, 0.603, width + 0.432, 0.173, 1.19);
            } else {
                box(metal, brass, x, 1.128, 0.301, width + 0.172, 0.141, 0.233);

                for (let i = -1; i <= 1; i++) {
                    box(metal, 0x68_44_33, x + i * width * 0.256, 1.94, 0.274, 0.056, 1.523, 0.084);
                }
            }
        }

        for (const [x, width] of [
            [-5.858, 6.033],
            [1.84, 9.23],
            [7.821, 2.654],
        ]) {
            box(matte, 0x55_2d_23, x, 3.636, 0.974, width, 0.173, 2.147, 0, 0.467);
            box(metal, 0x47_2e_27, x, 3.102, 1.953, width, 0.138, 0.176);

            box(
                builder.lamp,
                builder.light(0xff_c7_7d),
                x,
                3.317,
                1.142,
                width * 0.796,
                0.041,
                0.093,
            );

            builder.level(177);
            const n = Math.floor(width / 0.203);

            for (let i = 0; i < n; i++) {
                const l = x + width * ((i + 0.5) / n - 0.5);

                box(
                    metal,
                    (i + 2) % 5 ? 0x8c_49_40 : 0xb1_64_50,
                    l,
                    3.719,
                    0.979,
                    width / n - 0.007,
                    0.083,
                    2.134,
                    0,
                    0.467,
                );
            }

            builder.level();
        }
    });
};

const market = builder => {
    const {box, metal, matte, lamp, panel, pose, level} = builder;
    const violet = 0x77_5b_99;
    const apricot = 0xe4_77_3c;
    const steel = 0x89_92_9d;

    const drawLogo = ctx => {
        ctx.fillStyle = '#cd3828';
        ctx.beginPath();
        ctx.arc(76, 76, 71, 0, 2 * PI);
        ctx.fill();
        ctx.fillStyle = '#91b431';
        ctx.beginPath();
        ctx.moveTo(20, 114);
        ctx.quadraticCurveTo(76, 142, 132, 114);
        ctx.quadraticCurveTo(76, 183, 20, 114);
        ctx.fill();
        ctx.fillStyle = '#fefefe';
        ctx.font = '900 121px Arial';
        ctx.fillText('Д', 37, 107, 79);
    };

    const logo = builder.graphic('corner-store-disc', 152, 152, drawLogo, true);

    const sign = builder.graphic(
        'corner-store',
        642,
        152,
        (ctx, w) => {
            drawLogo(ctx);
            ctx.font = '900 114px Arial';
            ctx.fillText('дикси', 164, 107, w - 173);
        },
        true,
    );

    const wall = (w, front) => {
        const start = front ? 1 : -1;
        const n = front ? 11 : 8;
        box(matte, 0x43_4a_4d, 0, 1.773, 0, w, 4.676, 0.16);
        box(builder.rubble, 0xc7_99_78, 0, 0.305, 0.132, w, 0.924, 0.157);
        box(metal, 0x56_46_47, 0, 0.821, 0.148, w + 0.082, 0.106, 0.227);
        box(metal, 0x84_82_86, 0, 0.016, 0.176, w + 0.046, 0.16, 0.246);

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < 4; j++) {
                const x = w * ((i + 0.5) / n - 0.5);

                box(
                    metal,
                    (i + 2 * j) % 5 ? 0xa9_b1_ba : 0xae_b0_b6,
                    x,
                    1.354 + j * 0.972,
                    0.116,
                    w / n - 0.018,
                    0.954,
                    0.136,
                );
            }
        }

        const display = (x, width) => {
            box(matte, 0x47_49_50, x, 2.184, 0.193, width + 0.277, 2.529, 0.103);
            buildShopInterior(builder, 16, x, 2.164, 0.266, width, 2.379, 0, 0, 1.46, 0xdc_dd_dd);

            for (const s of [-1, 1]) {
                box(metal, light, x + s * width * 0.5, 2.169, 0.303, 0.065, 2.461, 0.151);
                box(metal, light, x, 2.178 + s * 1.182, 0.297, width + 0.068, 0.083, 0.162);
            }

            const displayCount = Math.max(2, Math.round(width / 1.316));

            for (let i = 1; i < displayCount; i++) {
                box(
                    metal,
                    light,
                    x + width * (i / displayCount - 0.5),
                    2.174,
                    0.292,
                    0.047,
                    2.338,
                    0.098,
                );
            }

            box(metal, light, x, 2.998, 0.311, width, 0.055, 0.111);
            box(metal, light, x, 3.481, 0.444, width + 0.459, 0.137, 0.743);
        };

        if (front) {
            display(-4.391, 2.61);
            display(0.691, 2.426);
            display(5.815, 2.736);
            box(matte, apricot, -4.879, 2.074, 0.368, 0.717, 1.102, 0.038);
            panel(logo, 0xff_ff_ff, -4.879, 2.231, 0.394, 0.406, 0.406);
            panel(builder.letters('ДИКСИ'), light, -4.879, 1.947, 0.394, 0.596, 0.116);
            box(matte, 0xca_b8_54, 0.127, 2.067, 0.368, 0.784, 1.173, 0.037);
            box(matte, 0x7d_bd_24, 5.267, 2.087, 0.368, 0.889, 1.312, 0.037);
            level(166);

            for (const [x, y, tint] of [
                [0.055, 1.885, 0xc3_6f_36],
                [0.189, 1.702, 0x83_54_7c],
                [5.309, 2.012, 0x8c_c2_39],
            ]) {
                builder.orb(matte, tint, x, y, 0.411, 0.208, 0.278, 0.021, 9);
            }

            level();
        } else {
            // utility side towards 50-letiya VLKSM
            for (const x of [3.376, 4.589]) {
                builder.level(347);
                buildCondenser(builder, x, 2.589, 0.173, x < 4 ? -1 : 1, 1.141);
                builder.level();
                box(metal, 0x6e_6e_75, x, 2.128, 0.387, 1.297, 0.143, 0.827);
                box(metal, 0x4e_50_53, x, 1.386, 0.284, 0.62, 0.637, 0.185);
            }

            builder.line(
                metal,
                0x77_77_7c,
                [
                    [2.448, 2.988, 0.211],
                    [2.448, 1.682, 0.211],
                    [4.945, 1.682, 0.211],
                    [4.945, 0.768, 0.211],
                ],
                0.063,
            );
        }

        const length = w + 3.031;
        const u = -start * 1.515;
        box(metal, violet, u, 3.988, 0.639, length, 0.307, 1.391);
        box(metal, apricot, u, 4.937, 0.639, length, 1.768, 1.388);
        box(metal, 0x84_7b_76, u, 5.888, 0.614, length + 0.039, 0.122, 1.491);
        const nt = Math.round(length / 1.53);

        for (let i = 1; i < nt; i++) {
            box(metal, 0xb8_5c_30, u + length * (i / nt - 0.5), 4.932, 1.339, 0.013, 1.775, 0.021);
        }

        const x = -start * (w * 0.5 - 1.024);
        panel(sign, 0xff_fa_f3, x, 4.986, 1.411, 4.94, 1.177);

        if (front) {
            for (const s of [-1, 1]) {
                box(metal, 0x84_65_54, 7.127, 4.994 + s * 0.106, 1.584, 0.063, 0.044, 0.537);

                pose(7.127 + s * 0.042, 5.015, 2.023, -s * PI * 0.5, () =>
                    panel(logo, 0xff_ff_ff, 0, 0, 0, 0.661, 0.661),
                );
            }

            builder.orb(metal, 0xbc_37_29, 7.127, 5.015, 2.023, 0.043, 0.292, 0.292, 12);

            const {start: from, end, spans} = marketChain;
            const postZ = cornerMarketFront.z - marketChain.z;
            const spacing = (end - from) / spans;

            for (let i = 0; i <= spans; i++) {
                const wallX = cornerMarketFront.x - end + spacing * i;
                builder.drum(metal, 0x2d_30_30, wallX, 0.205, postZ, 0.066, 0.495, 0.07, 8);
                builder.drum(metal, graphite, wallX, 0.033, postZ, 0.115, 0.086, 0.093, 8);
                builder.orb(metal, 0x28_2e_2e, wallX, 0.496, postZ, 0.089, 0.093, 0.092, 8);

                if (i === spans) {
                    continue;
                }

                const knots = [];

                for (let j = 0; j <= 8; j++) {
                    knots.push([
                        wallX + (j * spacing) / 8,
                        0.427 - 0.186 * Math.sin((PI * j) / 8),
                        postZ,
                    ]);
                }

                builder.line(metal, 0x26_29_25, knots, 0.02);
            }
        }
    };

    pose(cornerMarketFront.x, -0.374, cornerMarketFront.z, PI, () => wall(16.25, true));
    pose(120.022, -0.374, -4.433, -PI * 0.5, () => wall(12.333, false));

    pose(119.154, -0.389, -11.504, -PI * 0.75, () => {
        box(matte, violet, 0, 2.135, 0, 2.532, 4.438, 0.294);
        box(matte, 0x43_37_45, 0, 1.575, 0.133, 1.927, 2.538, 0.173);
        buildShopInterior(builder, 17, 0, 1.605, 0.244, 1.854, 2.528, 0, 0, 1.637);
        buildRecessedEntry(builder, 0, 0.334, 0.296, 1.867, 2.589, 0x64_64_76);

        for (let i = 0; i < 2; i++) {
            box(
                builder.concrete,
                steel,
                0,
                0.045 + i * 0.149,
                1.049 - i * 0.347,
                2.989,
                0.278,
                1.646 - i * 0.099,
            );
        }

        for (let i = 0; i < 4; i++) {
            box(matte, 0xf1_ed_dd, -0.556 + 0.371 * i, 1.668, 0.341, 0.313, 0.479, 0.054);
        }

        box(metal, 0xb0_a6_9e, 0, 3.109, 0.317, 1.723, 0.129, 0.309);
        box(lamp, 0xff_ec_ba, 0, 3.042, 0.424, 1.615, 0.049, 0.097);
        level(174);

        for (let i = 0; i < 3; i++) {
            box(metal, 0x73_6e_68, 0, 0.352, 0.884 + 0.113 * i, 1.775, 0.017, 0.041);
        }

        level();
    });
};

const eastShops = (builder, sign) => {
    roof(builder, 39.129, 73.989);
    roof(builder, 80.059, 120.029);

    displayLine(builder, sign, 39.129, 73.989, -0.211, -12.29, 0x81_2d_41, [
        [39.129, 46.94, 15, 0],
        [46.94, 53.35, 15, 1],
        [53.35, 60.87, 15, 0],
        [60.87, 67.362, 29, 0],
        [67.362, 73.989, 24, 0],
    ]);

    builder.pose(70.745, 2.214, -12.646, PI, () => {
        builder.box(builder.metal, 0x93_1a_68, 0, 0, 0, 0.487, 0.412, 0.157);
        builder.panel(builder.letters('WB'), light, 0, 0, 0.096, 0.441, 0.246);
    });

    bakery(builder, sign);
    passage(builder, sign);
    market(builder);
};

export const buildKorolyova14GiftsArcade = builder => {
    buildMarriageRegistryOffice(builder);
    const sign = buildStoreStrips(builder, 'arcade', signs);
    westShops(builder, sign);
    eastShops(builder, sign);
};
