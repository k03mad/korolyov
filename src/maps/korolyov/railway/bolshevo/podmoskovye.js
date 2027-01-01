import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildCladdingSheets,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawPyaterochkaLogo} from '../../../../city/shops/retail-logos.js';
import {buildSeatedPedestrian} from '../../../../traffic/pedestrians/simulation.js';
import {createDriveThroughSigns} from '../../buildings/restaurants/drive-through.js';

import {buildMarketLoadingDock} from './forecourt/loading-dock.js';
import {buildSquareNumber, buildSquareLetters} from './forecourt/shop-fittings.js';
import {bolshevoTerraceTables, mallEntrances} from './forecourt/shop-rows-plan.js';

const {PI} = Math;
const milk = 0xe6_e1_d7;
const iron = 0x32_33_36;
const steel = 0xcb_d0_d1;
const tin = 0x91_9a_a1;
const white = 0xf5_f2_e7;
const bronze = 0x8c_63_3e;
const ferry = 0x29_4a_8d;
const red = 0xad_24_28;
const lead = 0x53_59_61;
const amber = 0xf1_ba_39;
const pine = 0x14_5e_43;
const grass = 0x20_88_41;

const names = [
    'chizh',
    ['Пятёрочка', '15853c', 'ffffff', '', 'bold 90px Arial', drawPyaterochkaLogo],
    ['ГОРПО', 'ebe8e3', 'c64e4a'],
    ['АПТЕКА', '15713c', 'ffffff'],
    [
        'LIBERTY PROJECT',
        'f6f1ed',
        '982f39',
        'ЗАПЧАСТИ АКСЕССУАРЫ ДЛЯ ЦИФРОВОЙ ТЕХНИКИ',
        '900 85px Arial',
    ],
    ['КОВРЫ', '41332e', 'ffd553', 'ДОРОЖКИ ОВЕРЛОК'],
    ['ОПТИКА', '19533c', 'ffffff'],
    ['ФОНБЕТ', 'cf1e2b', 'ffffff', 'СТАВКИ НА СПОРТ', 'italic 900 86px Arial'],
    ['ОНЛАЙНТРЕЙД.РУ', 'f8f6f1', '225a9d', 'Пункт выдачи интернет-магазина', '900 81px Arial'],
    ['Пятёрочка', 'd52e2b', 'ffffff', '', 'italic 900 95px Arial', drawPyaterochkaLogo],
];

const mountFiveLogo = (builder, x, y, z, w, blade = false) => {
    const brand = builder.graphic(
        'pickup5',
        160,
        150,
        ctx => {
            ctx.translate(-15, 0);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            drawPyaterochkaLogo(ctx);
        },
        true,
    );

    if (!blade) {
        builder.panel(brand, white, x, y, z, w, w * 0.9375);
        return;
    }

    builder.box(builder.metal, lead, x, y, z - 0.583, 0.081, 0.085, 1.278);
    builder.rod(builder.metal, red, [x - 0.1, y, z], [x + 0.1, y, z], w * 0.604, w * 0.604, 18);

    for (const s of [-1, 1]) {
        builder.panel(brand, white, x + 0.111 * s, y, z, w, w * 0.9375, -s * PI * 0.5);
    }
};

const buildDirectory = (builder, sign, mark, x) => {
    const {box, metal, matte} = builder;
    box(metal, iron, x, 8.678, 0.537, 4.513, 10.043, 0.964);
    sign(0, x, 4.327, 1.089, 4.411, 1.306);
    box(metal, pine, x, 5.668, 1.034, 4.414, 1.286, 0.145);

    for (const [w, h] of [
        [0.186, 0.759],
        [0.771, 0.196],
    ]) {
        box(metal, white, x - 1.583, 5.664, 1.162, w, h, 0.116);
    }

    buildSquareLetters(builder, 'НАРОДНАЯ', white, x + 0.111, 5.974, 1.128, 2.411, 0.31);
    buildSquareLetters(builder, 'АПТЕКА', white, x + 0.384, 5.437, 1.129, 3.019, 0.769);
    sign(5, x, 6.982, 1.117, 4.409, 1.232);
    sign(4, x, 8.307, 1.121, 4.409, 1.332);
    box(metal, 0x3c_34_64, x, 9.713, 1.058, 4.416, 1.374, 0.151);
    box(metal, white, x - 1.633, 9.709, 1.188, 0.864, 0.887, 0.082);
    box(matte, 0x45_3a_73, x - 1.633, 9.709, 1.239, 0.813, 0.823, 0.043);
    buildSquareLetters(builder, 'CASA', white, x - 1.633, 9.856, 1.262, 0.762, 0.342);
    buildSquareLetters(builder, "D'ORO", white, x - 1.633, 9.532, 1.262, 0.759, 0.345);
    buildSquareLetters(builder, 'ЮВЕЛИРНЫЙ', white, x + 0.443, 9.914, 1.184, 2.884, 0.514);
    buildSquareLetters(builder, 'САЛОН', white, x + 0.944, 9.443, 1.185, 1.913, 0.511);
    box(metal, red, x, 11.519, 1.11, 4.409, 2.163, 0.173);
    mark(x, 11.517, 1.236, 3.925, 1.122, 1);
    box(metal, steel, x, 13.191, 1.123, 4.556, 1.106, 0.201);
    box(metal, 0xba_53_43, x - 1.559, 13.159, 1.283, 0.591, 0.703, 0.109);
    box(metal, amber, x - 1.559, 13.466, 1.363, 0.601, 0.073, 0.087);
    buildSquareLetters(builder, 'КОРОЛЁВСКОЕ', tin, x + 0.342, 13.539, 1.266, 2.357, 0.249);
    sign(2, x + 0.342, 13.083, 1.269, 2.491, 0.757, 0);
};

const stair = (builder, x, y, z, width, h) => {
    const n = Math.max(2, Math.round(h / 0.15));

    for (let i = 0; i < n; i++) {
        const d = 0.543 + (n - i) * 0.32;
        const rise = ((i + 1) * h) / n;

        builder.box(
            builder.concrete,
            0xa3_9e_91,
            x,
            y + rise * 0.5 - 0.164,
            z + d * 0.5,
            width,
            rise + 0.341,
            d,
        );

        builder.box(builder.metal, lead, x, y + rise - 0.013, z + d, width, 0.042, 0.054);
    }

    for (const s of [-1, 1]) {
        builder.pose(x + s * (width * 0.5 - 0.113), y, z, PI * 0.5, () => {
            buildShopRails(builder, 0.259, 0.772 + 0.317 * n, h, 0, 0, tin, 2);
        });
    }
};

const storefront = (builder, sign, width, base) => {
    const {box, metal, lamp, light, rod, matte} = builder;
    const dx = width / 10;

    builder.pose(-width * 0.5, 0, 0, 0, () => {
        buildCladdingSheets(builder, steel, width * 0.5, 0.141, width, 0.065, 13.686, 1.204, 1.272);

        buildCladdingSheets(
            builder,
            ferry,
            width * 0.5,
            0.185,
            width,
            7.049,
            4.118,
            1.187,
            1.028,
            0x2a_42_6b,
        );

        buildCladdingSheets(
            builder,
            grass,
            width * 0.5,
            0.624,
            width,
            4.592,
            1.255,
            1.262,
            1.416,
            pine,
        );

        box(metal, pine, width * 0.5, 4.527, 0.477, width, 0.134, 0.661);

        for (let i = 0; i < 10; i++) {
            const left = i * dx,
                x = left + dx * 0.5;

            const outer = i === 0 || i === 9;
            const y = base + 0.016 - 0.481 * (i / 9 - 0.5);
            const n = outer ? 2 : 4;
            const cross = i === 5;

            if (i !== 3 && i !== 7 && !outer) {
                buildShopBay(builder, x, 0.207, dx - 0.654, y, 4.538 - y, {
                    id: 16,
                    n,
                    frame: tin,
                    transom: 3.573 - y,
                    sill: 0.881 - y,
                    tint: 0x7d_93_9a,
                    depth: 3.473,
                });

                if (cross) {
                    for (const d of [-1, 1]) {
                        rod(
                            metal,
                            0x66_76_7d,
                            [x - d * (dx * 0.5 - 0.337), 0.917, 0.28],
                            [x + d * (dx * 0.5 - 0.337), 4.426, 0.28],
                            0.127,
                            0.106,
                        );
                    }
                }
            } else {
                const green = i === 3;
                const color = green ? 0x40_a8_41 : 0xd9_d8_d1;

                buildCladdingSheets(
                    builder,
                    color,
                    x,
                    0.599,
                    dx - 0.059,
                    y,
                    4.541 - y,
                    0.944,
                    1.041,
                    green ? 0x30_88_39 : tin,
                );

                box(metal, color, x, 4.334, 0.655, dx + 0.188, 0.553, 1.157);
                box(lamp, light(0xff_ed_c4, 0.794), x, 4.028, 0.914, dx - 0.941, 0.041, 0.19);

                if (i === 0) {
                    box(matte, amber, x, 4.427, 1.197, dx + 0.177, 0.884, 0.154);
                    sign(0, x - dx * 0.235, 4.427, 1.324, dx * 0.528, 0.879, 0);

                    builder.panel(
                        builder.letters('продукты'),
                        0x26_27_21,
                        x + dx * 0.193,
                        4.587,
                        1.316,
                        dx * 0.297,
                        0.318,
                    );

                    builder.panel(
                        builder.letters('по улётным ценам'),
                        0x26_27_21,
                        x + dx * 0.221,
                        4.269,
                        1.316,
                        dx * 0.421,
                        0.326,
                    );

                    box(matte, amber, x + dx * 0.5, 4.457, 0.674, 0.239, 0.868, 1.164);
                }

                const {offset, h, w, depth} = mallEntrances.get(i);
                const entrance = x + offset;
                const lowWindow = i === 9;

                buildShopBay(builder, entrance, 0.678, 1.463, y + h, green ? 2.104 : 2.252, {
                    n: 2,
                    id: 16,
                    door: 0,
                    leaves: 2,
                    transom: 2.211,
                    doorFrame: i === 0 ? milk : lead,
                    frame: i === 0 ? milk : lead,
                    sill: 0.053,
                });

                if (depth) {
                    stair(builder, entrance, y, 0.876, w, h);
                } else {
                    box(builder.concrete, lead, entrance, y + h - 0.142, 1.066, w, 0.284, 0.966);
                }

                const u = x + (lowWindow ? -1.112 : 1.034);

                buildShopBay(builder, u, 0.665, 1.754, y, lowWindow ? 2.303 : 3.962, {
                    n: 2,
                    id: 16,
                    sill: lowWindow ? 1.095 : 2.048,
                    frame: milk,
                    transom: lowWindow ? 1.614 : 2.971,
                });

                if (outer) {
                    buildSquareNumber(builder, x + (i === 0 ? -2.429 : 2.424), 3.434, 0.643, '20');

                    mountFiveLogo(
                        builder,
                        x + (i === 0 ? -2.684 : 2.73),
                        6.021,
                        1.104,
                        1.423,
                        true,
                    );
                }

                if (i === 0) {
                    box(metal, amber, entrance + 1.062, y + 1.729, 0.723, 0.461, 0.59, 0.056);

                    builder.panel(
                        builder.letters('9–21'),
                        iron,
                        entrance + 1.062,
                        y + 1.702,
                        0.768,
                        0.414,
                        0.129,
                    );
                }

                if (!outer) {
                    for (let j = 0; j < 2; j++) {
                        buildCondenser(builder, x + 0.326, 4.993 + j * 0.723, 1.039, 1, 0.892);
                    }
                }

                if (green) {
                    mountFiveLogo(builder, x - 1.128, 3.061, 0.841, 1.656);
                }
            }

            const topWidth = i === 9 ? 2.374 : dx - 0.484;
            const start = left + 0.236;
            const end = start + topWidth;

            buildGlassRibbon(
                builder,
                [
                    [start, 0.304],
                    [end, 0.304],
                ],
                9.248,
                10.503,
                {n, silver: true, unit: 2, seed: 0.931 + i * 0.087, tint: 0x7e_81_81},
            );

            for (const r of [9.258, 10.511]) {
                box(metal, milk, (start + end) * 0.5, r, 0.349, topWidth + 0.132, 0.079, 0.139);
            }

            box(metal, milk, left, 8.874, 0.284, 0.433, 6.279, 0.246);

            if (!outer && i !== 3 && i !== 7) {
                box(metal, steel, left, 2.243, 0.411, 0.531, 4.642, 0.483);
                box(metal, tin, left, 0.212, 0.441, 0.552, 0.513, 0.543);
            }
        }

        const corner = width - 1.583;
        box(matte, 0xc0_ad_8e, corner, 9.966, 0.318, 3.172, 8.194, 0.266);

        for (const y of [7.921, 9.659, 11.488]) {
            builder.orb(metal, 0x71_7c_86, corner, y, 0.479, 0.764, 0.759, 0.093, 20);
            builder.orb(builder.glass, 0x40_50_75, corner, y, 0.562, 0.652, 0.646, 0.077, 20);
        }

        sign(1, dx * 5.511, 5.235, 0.71, 6.547, 1.229);

        buildChannelLetters(
            builder,
            'ТОРГОВЫЙ   ЦЕНТР',
            15.836,
            12.598,
            0.362,
            12.978,
            0.894,
            0xc3_3c_2c,
            iron,
            0.128,
            3.189,
        );

        buildChannelLetters(
            builder,
            'ПОДМОСКОВЬЕ',
            39.774,
            12.647,
            0.36,
            16.237,
            1.022,
            0xbe_34_24,
            iron,
            0.129,
            4.792,
        );

        box(metal, lead, width * 0.5, 13.913, 0.121, width + 0.176, 0.14, 0.419);

        const plaque = builder.graphic(
            'ТЦ Подмосковье',
            224,
            224,
            ctx => {
                ctx.fillStyle = '#efe6d2';
                ctx.beginPath();

                for (const [x, y] of [
                    [4, 112],
                    [112, 4],
                    [220, 112],
                    [112, 220],
                ]) {
                    ctx.lineTo(x, y);
                }

                ctx.fill();
                ctx.font = '900 83px Georgia';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#b42229';
                ctx.fillText('П', 102, 141);
                ctx.fillText('М', 136, 134);
            },
            true,
        );

        builder.panel(plaque, white, dx, 12.652, 0.473, 1.877, 1.848);
    });
};

const service = (builder, w, base, upper, shade = steel) => {
    const {box, metal} = builder;
    buildCladdingSheets(builder, shade, 0, 0.135, w, 0.087, upper - 0.177, 1.325, 1.148);

    const n = Math.round(w / 6.626),
        step = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) * 0.5) * step;

        if (i % 3 === 0) {
            buildShutter(builder, x, 0.216, step * 0.632, base + 0.113, 3.292, tin, true);
            box(metal, lead, x, base + 3.719, 0.793, step * 0.882, 0.187, 1.467, 0, 0.099);
        } else {
            buildShopBay(builder, x, 0.286, step * 0.656, base + 0.127, 3.324, {
                n: 5,
                id: 4,
                frame: tin,
                sill: 1.518,
                transom: 2.898,
            });

            buildCondenser(builder, x - step * 0.415, 2.475, 0.281);

            if (i % 2) {
                buildRainPipe(builder, x + step * 0.46, upper - 0.127, 0.272, base + 0.196);
            }
        }

        if (upper > 8.51) {
            buildGlassRibbon(
                builder,
                [
                    [x - step * 0.411, 0.264],
                    [x + step * 0.411, 0.264],
                ],
                upper - 4.611,
                upper - 3.171,
                {n: 5, silver: true, unit: 2, seed: 0.017 + i * 0.184},
            );
        }
    }
};

const mall = (builder, building, sign, mark) => {
    const {metal, box} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 2) {
                return storefront(builder, sign, w, base);
            }

            if (i === 1) {
                service(builder, w, base, 13.828, 0xbc_a7_83);
                const x = -w * 0.5 + 2.231;
                buildDirectory(builder, sign, mark, x);
                box(metal, grass, -w * 0.5 + 0.623, 5.228, 0.146, 1.23, 1.233, 0.491);
                builder.orb(metal, tin, -w * 0.5 + 0.776, 2.288, 0.237, 0.731, 0.749, 0.187, 16);

                builder.orb(
                    builder.glass,
                    ferry,
                    -w * 0.5 + 0.776,
                    2.288,
                    0.385,
                    0.611,
                    0.617,
                    0.13,
                    16,
                );
            } else if (i === 3) {
                buildCladdingSheets(builder, steel, 0, 0.136, w, 0.119, 13.772, 1.334, 1.219);
                buildCladdingSheets(builder, grass, 0, 0.312, w, 4.596, 1.261, 1.31, 1.339);

                for (const y of [7.033, 10.523]) {
                    buildCladdingSheets(
                        builder,
                        ferry,
                        0,
                        0.216,
                        w,
                        y,
                        2.191,
                        3.952,
                        0.31,
                        0x27_47_84,
                    );
                }

                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.5, 0.34],
                        [w * 0.5, 0.34],
                    ],
                    9.242,
                    10.51,
                    {n: 19, silver: true, unit: 2, seed: 0.821},
                );

                const u = w * 0.5 - 4.669;
                buildShutter(builder, w * 0.5 - 5.733, 0.19, 7.127, base + 0.073, 4.143, tin, true);

                for (const x of [-10.253, -4.583, 0.588]) {
                    buildShopBay(builder, x, 0.225, 4.802, base + 0.057, 4.482, {
                        id: 7,
                        n: 4,
                        sill: 3.446,
                        frame: milk,
                    });
                }

                sign(4, u, 7.721, 0.51, 7.619, 1.146);
                sign(8, u, 6.448, 0.508, 7.619, 1.107);
                buildRainPipe(builder, -w * 0.5 + 0.112, 13.619, 0.344, base + 0.177);
            } else {
                buildMarketLoadingDock(builder, w, base, sign);
            }
        },
        steel,
        lead,
    );

    for (const [u, v] of [
        [-4.728, -18.715],
        [-2.896, -10.299],
        [1.14, 12.914],
    ]) {
        box(metal, lead, u, 14.611, v, 3.18, 1.525, 5.729);
        box(metal, steel, u, 15.292, v, 3.33, 0.222, 5.82);

        for (const j of [-1, 1]) {
            builder.drum(metal, tin, u, 15.56, v + j * 1.429, 0.772, 0.649, 0.92, 12);
        }
    }
};

const terrace = (builder, building) => {
    const {w, box, metal, matte, drum, rod} = builder;

    const a = 1.46521,
        c = Math.cos(a),
        s = Math.sin(a);

    const base = builder.ground(-487.96 + 12 * c - building.x, -1471.22 + 12 * s - building.z);

    builder.pose(-487.96 - building.x, base, -1471.22 - building.z, a, () => {
        for (let i = 0; i < 5; i++) {
            const x = 8.31 + i * 2.166;
            box(metal, iron, x, 0.434, 5.138, 0.061, 0.939, 0.067);

            if (i % 4 === 0) {
                for (const z of [1.804, 3.461]) {
                    box(metal, iron, x, 0.44, z, 0.058, 0.911, 0.067);
                }

                for (const h of [0.172, 0.487, 0.884]) {
                    box(metal, iron, x, h, 3.47, 0.057, 0.047, 3.369);
                }
            }
        }

        for (const h of [0.172, 0.487, 0.884]) {
            box(metal, iron, 12.642, h, 5.138, 8.666, 0.055, 0.061);
        }
    });

    for (const u of bolshevoTerraceTables) {
        const x = -487.96 + c * u - 3.372 * s - building.x,
            z = -1471.22 + s * u + 3.372 * c - building.z;

        const y = builder.ground(x, z);

        builder.pose(x, y, z, a, () => {
            for (const d of [-1, 1]) {
                const v = d * 0.897;
                const guests = u > 12 ? d === 1 : d < 0;
                box(metal, iron, v, 0.357, 0, 0.137, 0.776, 0.145);
                box(matte, 0x95_67_46, v, 0.773, 0, 1.241, 0.1, 0.753);

                for (const e of [-1, 1]) {
                    const q = e * 0.746;

                    if (guests) {
                        const [px, pz] = builder.f.at(x + v * c - q * s, z + v * s + q * c);
                        const k = Math.round(u * 839) + e + 5 * d;

                        buildSeatedPedestrian(
                            w,
                            px,
                            pz,
                            builder.y + y + 0.541,
                            a + (e < 0 ? PI : 0),
                            k,
                        );

                        drum(
                            builder.matte,
                            red,
                            v + 0.233 * e,
                            0.944,
                            e * 0.16,
                            0.059,
                            0.243,
                            0.082,
                            8,
                        );

                        drum(
                            builder.matte,
                            milk,
                            v + 0.233 * e,
                            1.072,
                            e * 0.16,
                            0.083,
                            0.026,
                            0.084,
                            8,
                        );

                        box(
                            builder.matte,
                            milk,
                            v - 0.146 * e,
                            0.87,
                            e * 0.157,
                            0.247,
                            0.097,
                            0.192,
                        );

                        box(
                            builder.matte,
                            red,
                            v - 0.146 * e,
                            0.923,
                            e * 0.157,
                            0.252,
                            0.024,
                            0.195,
                        );
                    }

                    for (const j of [-0.283, -0.141, 0, 0.141, 0.283]) {
                        box(matte, bronze, v, 0.447, q + j * 0.654, 1.123, 0.059, 0.071);
                    }

                    for (const k of [-0.481, 0.481]) {
                        box(metal, iron, v + k, 0.234, q, 0.068, 0.454, 0.466);
                        box(metal, iron, v + k, 0.423, q + e * 0.234, 0.059, 0.914, 0.056);
                    }

                    for (const h of [0.643, 0.824]) {
                        box(matte, 0x96_63_47, v, h, q + e * 0.231, 1.13, 0.14, 0.042);
                    }
                }
            }

            drum(metal, tin, 0, 1.683, 0, 0.034, 3.466, 0.031, 7);
            drum(matte, 0x84_80_8d, 0, 2.316, 0, 0.432, 1.794, 0.064, 12);
            drum(matte, red, 0, 3.121, 0, 0.183, 0.523, 0.081, 12);
            drum(matte, red, 0, 1.519, 0, 0.457, 0.252, 0.425, 12);

            for (let k = 0; k < 8; k++) {
                const innerAngle = k * PI * 0.25;

                rod(
                    metal,
                    0x91_21_37,
                    [Math.cos(innerAngle) * 0.37, 1.535, Math.sin(innerAngle) * 0.37],
                    [Math.cos(innerAngle) * 0.054, 3.219, Math.sin(innerAngle) * 0.054],
                    0.035,
                );
            }

            for (const side of [-1, 1]) {
                builder.pose(0, 0, 0, side === 1 ? 0 : PI, () => {
                    builder.panel(
                        builder.letters('ROSTIC’S'),
                        white,
                        0,
                        1.533,
                        0.464,
                        0.673,
                        0.155,
                    );

                    builder.panel(builder.letters('R'), white, 0, 2.014, 0.358, 0.268, 0.297);
                });
            }

            drum(matte, red, 0, 3.248, 0, 0.113, 0.197, 0.096);
        });
    }
};

const buildSportsWindow = (builder, x, w, index) => {
    const poster = builder.graphic(`square-ball-${index}`, 128, 160, ctx => {
        const bg = ctx.createLinearGradient(0, 0, 128, 160);
        bg.addColorStop(0, '#1b3555');
        bg.addColorStop(0.7, '#762d3d');
        bg.addColorStop(1, '#213258');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 128, 160);
        ctx.beginPath();
        ctx.arc(64, 78, 43, 0, Math.PI * 2);
        ctx.fillStyle = index === 0 ? '#693643' : '#c4c6bc';
        ctx.fill();
        ctx.strokeStyle = '#514c55';
        ctx.lineWidth = 4;
        ctx.stroke();

        if (index === 0) {
            ctx.fillStyle = '#efe3d6';
            ctx.font = 'italic 900 39px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Ф', 64, 91);
        } else {
            for (let i = 0; i < 6; i++) {
                const angle = i * Math.PI * 0.4;
                const d = i === 5 ? 0 : 30;
                ctx.beginPath();

                for (let j = 0; j < 5; j++) {
                    const a = j * Math.PI * 0.4 + 0.147;

                    ctx.lineTo(
                        64 + d * Math.cos(angle) + 11 * Math.cos(a),
                        78 + d * Math.sin(angle) + 11 * Math.sin(a),
                    );
                }

                ctx.fillStyle = '#262538';
                ctx.fill();
            }
        }
    });

    builder.panel(poster, 0xb7_b9_be, x, 5.968, 0.235, w, 0.95 * w * 1.3);
};

const buildSportsLettering = (builder, x, w) => {
    buildSquareLetters(builder, 'ФОНБЕТ', 0xbd_36_3c, x, 8.468, 0.318, 4.114, 0.864);

    for (const s of [-1, 1]) {
        const v = x + w * 0.425 * s;
        buildSquareLetters(builder, '24', red, v, 8.613, 0.319, 1.219, 0.473);
        buildSquareLetters(builder, 'ЧАСА', red, v, 8.261, 0.318, 1.138, 0.284);

        buildSquareLetters(
            builder,
            s === -1 ? 'СТАВКИ' : 'НА СПОРТ',
            0xbd_5e_4d,
            x + s * w * 0.267,
            8.458,
            0.311,
            2.369,
            0.384,
        );
    }
};

const buildRestaurantRamp = (builder, x, y, h) => {
    const {box, metal, matte} = builder;
    box(matte, 0x93_8f_83, x, y + h * 0.5 - 0.084, 1.167, 3.257, h + 0.162, 1.628);
    const start = x - 1.583;
    const run = 4.127;

    box(
        matte,
        0x94_90_85,
        start - run * 0.5,
        y + h * 0.5 - 0.141,
        1.229,
        run + 0.059,
        0.269,
        1.319,
        0,
        0,
        Math.atan(h / run),
    );

    for (const z of [0.63, 1.832]) {
        buildShopRails(builder, start - run, start, y, y + h, z, tin, 3);
    }

    for (let i = 0; i < 3; i++) {
        const rise = (h * (3 - i)) / 3;

        box(
            matte,
            0xa9_9e_88,
            x + 1.776 + 0.313 * i,
            y + rise * 0.5 - 0.06,
            1.154,
            0.331,
            rise + 0.12,
            1.614,
        );
    }

    box(metal, 0x6a_4b_34, x + 1.364, y + h + 0.558, 1.345, 0.619, 1.114, 0.611);
    box(metal, iron, x + 1.364, y + h + 1.129, 1.345, 0.647, 0.215, 0.638);
};

const restaurant = (builder, building, sign, mark) => {
    const {box, metal, light, lamp} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 2) {
                builder.pose(-w * 0.5, 0, 0, 0, () => {
                    buildCladdingSheets(
                        builder,
                        steel,
                        w * 0.5,
                        0.123,
                        w,
                        0.117,
                        9.081,
                        1.311,
                        0.926,
                    );

                    box(metal, lead, w * 0.5, 9.226, 0.116, w + 0.085, 0.136, 0.346);
                    const clinic = 6.639;

                    buildShopBay(builder, clinic * 0.5, 0.217, 4.228, base + 0.194, 3.317, {
                        n: 5,
                        id: 2,
                        sill: 0.543,
                        frame: tin,
                        door: 2,
                        transom: 2.536,
                    });

                    for (const y of [4.354, 7.043]) {
                        buildShopBay(builder, clinic * 0.5, 0.213, 4.292, y, 1.478, {
                            n: 3,
                            id: 6,
                            frame: tin,
                            sill: 0.062,
                        });
                    }

                    box(metal, pine, clinic * 0.5, 3.692, 0.376, 5.602, 0.841, 0.412);
                    box(metal, pine, 3.329, 3.687, 0.899, 5.646, 0.831, 1.567);
                    box(metal, tin, 5.836, 1.582, 1.449, 0.103, 3.492, 0.143);

                    buildSquareLetters(
                        builder,
                        'НАРОДНАЯ',
                        milk,
                        1.979,
                        3.883,
                        1.709,
                        1.904,
                        0.223,
                    );

                    buildSquareLetters(builder, 'АПТЕКА', white, 2.024, 3.583, 1.708, 2.674, 0.453);
                    sign(6, 4.864, 3.687, 1.706, 2.237, 0.636, 0);

                    builder.pose(6.169, 0, 0.98, -PI * 0.5, () =>
                        sign(3, 0, 3.69, 0, 1.353, 0.618, 0),
                    );

                    for (const shift of [1.052, 2.521, 4.116, 5.341]) {
                        box(lamp, light(0xff_f2_cb), shift, 3.251, 1.274, 0.382, 0.047, 0.318);
                    }

                    buildSquareNumber(builder, 7.049, 2.827, 0.588, '21');
                    stair(builder, 3.27, base, 0.378, 4.961, 0.251);
                    const span = w - clinic;

                    const n = 7,
                        step = span / n;

                    const mid = clinic + span * 0.5;

                    buildCladdingSheets(
                        builder,
                        red,
                        mid,
                        0.631,
                        span,
                        3.113,
                        1.569,
                        0.981,
                        1.626,
                        0x84_25_25,
                    );

                    for (let loopIndex = 0; loopIndex < n; loopIndex++) {
                        const x = clinic + (loopIndex + 0.5) * step;
                        const door = loopIndex === 4 || loopIndex === 6;
                        const width = door ? 2.379 : step - 0.49;
                        const height = 0.548 - loopIndex * 0.023;

                        if (loopIndex === 5) {
                            buildShopBay(builder, x, 0.284, step - 0.464, base + 0.315, 2.798, {
                                n: 3,
                                id: 17,
                                sill: 0.979,
                                frame: tin,
                            });
                        } else {
                            buildShopBay(builder, x, 0.278, width, base + height, 2.833, {
                                n: door ? 2 : 3,
                                id: loopIndex === 6 ? 7 : 0,
                                sill: door ? 0.049 : 0.442,
                                door: door ? 0 : -1,
                                leaves: 2,
                                frame: lead,
                                doorFrame: milk,
                                transom: 2.257,
                            });

                            if (door) {
                                if (loopIndex === 4) {
                                    buildRestaurantRamp(builder, x, base, height);
                                } else {
                                    stair(builder, x, base, 0.405, 3.451, height);
                                }

                                box(
                                    metal,
                                    loopIndex === 6 ? red : tin,
                                    x,
                                    3.111,
                                    0.943,
                                    3.277,
                                    0.174,
                                    1.648,
                                );

                                box(lamp, light(0xff_e6_bf), x, 3.009, 1.521, 2.843, 0.037, 0.216);
                            }
                        }

                        if (loopIndex < 6) {
                            const u = x - step * 0.5;
                            box(builder.matte, bronze, u, 1.679, 0.267, 0.646, 3.021, 0.441);

                            for (let j = 0; j < 5; j++) {
                                box(
                                    metal,
                                    0x69_43_27,
                                    u + j * 0.115 - 0.234,
                                    1.657,
                                    0.495,
                                    0.033,
                                    2.994,
                                    0.069,
                                );
                            }
                        }

                        buildShopBay(builder, x, 0.183, step - 0.514, 4.818, 2.755, {
                            n: 3,
                            id: 7,
                            sill: 0.028,
                            frame: tin,
                            transom: 2.255,
                            tint: 0x89_86_91,
                        });

                        if (loopIndex < 3) {
                            buildSportsWindow(
                                builder,
                                x,
                                (step - 0.514) / 3 - 0.074,
                                loopIndex % 2,
                            );
                        }
                    }

                    box(metal, red, mid, 7.82, 0.226, span, 0.129, 0.229);
                    box(metal, red, mid, 9.029, 0.226, span, 0.124, 0.236);
                    buildSportsLettering(builder, mid, span);
                    mark(clinic + step * 2.174, 3.976, 0.731, 6.716, 1.522, 1);
                    mark(clinic + step * 4.5, 3.856, 0.737, 1.353, 1.319, 0);
                    const corner = w - step * 0.5;
                    box(metal, red, corner, 3.119, 1.032, 3.41, 0.671, 1.604);
                    sign(7, corner, 3.142, 1.852, 2.234, 0.674, 0);

                    for (const s of [-1, 1]) {
                        const u = corner + s * 1.426;
                        buildSquareLetters(builder, '24', white, u, 3.231, 1.879, 0.567, 0.26);
                        buildSquareLetters(builder, 'ЧАСА', white, u, 3.015, 1.877, 0.584, 0.197);

                        builder.pose(corner + s * 1.721, 0, 1.055, -s * PI * 0.5, () =>
                            sign(7, 0, 3.136, 0, 1.524, 0.608, 0),
                        );
                    }

                    buildSquareNumber(builder, w - 0.59, 2.807, 0.291, '21');
                });
            } else if (i === 1) {
                buildCladdingSheets(builder, steel, 0, 0.136, w, 0.114, 8.94);
                buildCladdingSheets(builder, red, 0, 0.234, w, 3.176, 1.496);

                box(metal, red, 0, 7.82, 0.226, w, 0.129, 0.229);
                buildSportsLettering(builder, 0, w);

                for (let j = 0; j < 6; j++) {
                    const x = ((j - 2.5) * w) / 6;

                    buildShopBay(builder, x, 0.185, 1.152, 4.87, 2.669, {
                        n: 1,
                        id: 7,
                        transom: 2.31,
                        frame: tin,
                        sill: 0.012,
                    });

                    if (j === 3) {
                        buildShutter(builder, x, 0.26, 2.261, base + 0.138, 2.734, red);
                    } else {
                        box(
                            builder.matte,
                            j < 3 ? 0xc1_8d_4d : steel,
                            x,
                            1.595,
                            0.261,
                            w / 6 - 0.012,
                            3.146,
                            0.375,
                        );
                    }
                }

                box(metal, steel, 1.189, 2.957, 0.844, 3.062, 0.279, 1.668);
                mark(-1.875, 3.941, 0.334, 7.044, 1.321, 1);
            } else {
                service(builder, w, base, 9.218, tin);
            }
        },
        steel,
        lead,
    );

    builder.pose(0, 0, 0, building.a, () =>
        buildHippedRoof(builder, building.w - 0.301, building.l - 0.38, 9.276, {
            hip: 6.314,
            lift: 1.596,
            flues: 0,
            guards: false,
            tint: 0x59_3d_39,
        }),
    );

    box(metal, 0x57_3e_36, -0.746, 10.664, -8.22, 0.714, 2.111, 0.808);
    box(metal, iron, -0.746, 11.741, -8.22, 1.114, 0.199, 1.112);
    box(metal, lead, -1.13, 10.527, 3.229, 1.248, 1.693, 0.851);
    box(metal, iron, -1.13, 11.39, 3.229, 1.665, 0.116, 1.146, 0, 0.141);

    builder.pose(-1.322, 11.053, 3.726, -0.387, () => {
        builder.orb(metal, steel, 0, 0, 0, 0.432, 0.433, 0.061, 12);
        builder.rod(metal, lead, [0, -0.344, 0.028], [0, -0.053, 0.377], 0.033);
        builder.orb(metal, tin, 0, -0.053, 0.377, 0.065, 0.058, 0.078, 8);
    });

    terrace(builder, building);
};

export const buildPodmoskovyeRetailComplex = (builder, building) => {
    const sign = buildStoreStrips(builder, 'station-mall', names);
    const mark = createDriveThroughSigns(builder);

    if (building.id === 5738) {
        mall(builder, building, sign, mark);
    } else {
        restaurant(builder, building, sign, mark);
    }
};
