import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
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
    'five',
    ['Пятёрочка', '15853c', 'ffffff', '', 'bold 90px Arial', drawPyaterochkaLogo],
    ['ЮВЕЛИРНЫЙ', 'e6b711', '362c21', 'ЛОМБАРДНЫЙ МАГАЗИН'],
    ['КОВРЫ', '29251e', 'fcd038'],
    ['НАШ ДОМ', 'faf7ed', 'ac2637'],
    ['КНИЖНЫЙ', '2d3474', 'ffffff', 'МАГАЗИН'],
    ['АПТЕКА', '107342', 'ffffff'],
    ['ОПТИКА', '19533c', 'ffffff'],
    ['ФОНБЕТ', 'd21c2c', 'ffffff'],
    ['FONBET', 'e2d9cb', 'ac3833', 'СПОРТИВНЫЙ КЛУБ'],
    ['ОНЛАЙН ТРЕЙД', '175b94', 'ffffff'],
    ['ОБУВЬ', '283540', 'f1d282'],
    'chizh',
    'berries',
];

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
                    sign(12, x - dx * 0.235, 4.427, 1.324, dx * 0.528, 0.879, 0);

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

                if (!outer || i === 9) {
                    let rowOffset;

                    if (i === 3) {
                        rowOffset = -1.178;
                    } else {
                        rowOffset = i === 9 ? 1.196 : -1.435;
                    }

                    const u = x + rowOffset;
                    let h;

                    if (i === 3) {
                        h = 0.167;
                    } else {
                        h = i === 9 ? 0.43 : 0.156;
                    }

                    buildShopBay(builder, u, 0.678, 1.463, y + h, green ? 2.104 : 2.252, {
                        n: 2,
                        id: 16,
                        door: 0,
                        leaves: 2,
                        transom: 2.211,
                        doorFrame: lead,
                        frame: lead,
                        sill: 0.053,
                    });

                    if (i === 9) {
                        stair(builder, u, y, 0.876, 3.763, h);
                    } else {
                        box(builder.concrete, lead, u, y + 0.011, 1.066, 2.284, 0.284, 0.966);
                    }
                }

                const u = x + (outer ? 0.732 * (i ? -1 : 1) : 0.955);

                buildShopBay(builder, u, 0.665, 1.754, y, outer ? 2.303 : 3.962, {
                    n: 2,
                    id: 16,
                    sill: outer ? 1.095 : 2.048,
                    frame: milk,
                    transom: outer ? 1.614 : 2.971,
                });

                if (!outer) {
                    for (let j = 0; j < 2; j++) {
                        buildCondenser(builder, x + 0.326, 4.993 + j * 0.723, 1.039, 1, 0.892);
                    }
                }

                if (green) {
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

                    builder.panel(brand, white, x - 1.128, 3.061, 0.841, 1.656, 1.548);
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
                box(metal, iron, x, 8.316, 0.537, 4.513, 9.784, 0.964);

                for (const [shopShellIndex, y, h] of [
                    [2, 4.377, 1.666],
                    [6, 5.956, 1.392],
                    [3, 7.415, 1.397],
                    [4, 8.892, 1.376],
                    [5, 10.241, 1.112],
                ]) {
                    sign(shopShellIndex, x, y, 1.081, 4.338, h);
                }

                box(metal, red, x, 12.006, 1.11, 4.346, 2.256, 0.173);
                mark(x, 12.007, 1.231, 3.985, 1.121, 1);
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
            } else {
                service(builder, w, base, 13.871);

                if (i === 0) {
                    sign(10, -w * 0.327, 4.728, 0.348, 5.718, 0.893);
                }

                if (i === 0) {
                    sign(13, w * 0.121, 4.791, 0.342, 5.421, 0.839);
                }

                if (i === 3) {
                    for (let k = 0; k < 4; k++) {
                        box(
                            metal,
                            ferry,
                            ((k - 1.5) * w) / 4,
                            8.316,
                            0.236,
                            w / 4 - 0.212,
                            4.718,
                            0.159,
                        );
                    }

                    const u = w * 0.5 - 5.676;
                    box(metal, grass, 0, 5.169, 0.259, w, 1.247, 0.287);
                    box(metal, milk, u, 6.854, 0.457, 9.295, 1.947, 0.218);

                    buildChannelLetters(
                        builder,
                        'ОДЕЖДА ОБУВЬ',
                        u,
                        7.199,
                        0.626,
                        7.933,
                        0.614,
                        red,
                        lead,
                        0.094,
                        1.861,
                        false,
                    );

                    sign(10, u, 6.254, 0.691, 7.131, 0.644);

                    buildShopBay(builder, w * 0.5 - 1.788, 0.337, 2.966, base + 0.061, 3.376, {
                        n: 3,
                        door: 0,
                        leaves: 2,
                        frame: tin,
                        id: 17,
                    });
                }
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

    for (const u of [10.516, 14.837]) {
        const x = -487.96 + c * u - 3.372 * s - building.x,
            z = -1471.22 + s * u + 3.372 * c - building.z;

        const y = builder.ground(x, z);
        builder.obstacle(x, z, 3.247, 2.677, 1.011, a);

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
            drum(matte, red, 0, 2.316, 0, 0.373, 1.794, 0.054, 12);
            drum(matte, white, 0, 1.478, 0, 0.368, 0.143, 0.371, 12);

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

            drum(matte, red, 0, 3.248, 0, 0.113, 0.197, 0.096);
        });
    }
};

const getId = loopIndex => {
    if (loopIndex === 6) {
        return 21;
    }

    return loopIndex % 2 ? 11 : 0;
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
                    sign(6, 2.139, 3.692, 0.642, 3.218, 0.714);
                    sign(7, 4.936, 3.692, 0.642, 2.255, 0.713);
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
                                id: getId(loopIndex),
                                sill: door ? 0.049 : 0.442,
                                door: door ? 0 : -1,
                                leaves: 2,
                                frame: lead,
                                doorFrame: milk,
                                transom: 2.257,
                            });

                            if (door) {
                                stair(builder, x, base, 0.405, 3.753, height);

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
                            id: 0,
                            sill: 0.028,
                            frame: tin,
                            transom: 2.255,
                            tint: 0x89_86_91,
                        });
                    }

                    box(metal, red, mid, 7.82, 0.226, span, 0.129, 0.229);
                    box(metal, red, mid, 9.029, 0.226, span, 0.124, 0.236);
                    sign(9, mid - 0.418, 8.398, 0.286, 8.434, 0.941);
                    mark(clinic + step * 2.174, 3.976, 0.731, 6.716, 1.522, 1);
                    mark(clinic + step * 4.5, 3.856, 0.737, 1.353, 1.319, 0);
                    sign(8, w - step * 0.5, 3.142, 1.841, 3.329, 0.674);
                });
            } else if (i === 1) {
                buildCladdingSheets(builder, steel, 0, 0.136, w, 0.114, 8.94);
                buildCladdingSheets(builder, red, 0, 0.234, w, 3.176, 1.496);

                for (let j = 0; j < 4; j++) {
                    const x = ((j - 1.5) * w) / 4;

                    buildShopBay(builder, x, 0.185, w / 4 - 0.622, 4.87, 2.669, {
                        n: 3,
                        id: 0,
                        transom: 2.31,
                        frame: tin,
                        sill: 0.012,
                    });

                    if (j > 2) {
                        buildShutter(builder, x, 0.26, 2.261, base + 0.138, 2.734, red);
                    } else {
                        box(builder.matte, bronze, x, 1.664, 0.261, w / 4 - 0.012, 2.831, 0.375);
                    }
                }

                mark(-1.322, 3.941, 0.334, 7.044, 1.321, 1);
            } else {
                service(builder, w, base, 9.218, tin);
            }
        },
        steel,
        lead,
    );

    box(metal, lead, -0.746, 9.931, -8.22, 0.714, 1.528, 0.808);
    box(metal, iron, -0.746, 10.718, -8.22, 1.114, 0.199, 1.112);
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
