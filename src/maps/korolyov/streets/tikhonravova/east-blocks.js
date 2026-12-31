import {
    buildBalconies,
    buildEntrance,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopRails, buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildRaisedShopSteps} from '../../districts/yubileyny/shops.js';

const {PI} = Math,
    sides = [-1, 1];

const concrete = 0xa7_a2_9c;
const milk = 0xe6_e1_d8;
const white = 0xec_e7_df;
const iron = 0x5e_59_54;
const alloy = 0x93_95_97;
const clay = 0x97_47_37;
const turquoise = 0x42_8e_83;
const copper = 0xaf_59_39;
const zinc = 0x8e_8f_91;
const bark = 0x72_55_42;
const ruby = 0xae_28_27;
const warm = 0xea_d8_c7;
const charcoal = 0x3c_39_37;

export const buildTikhonravova40 = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const {w} = building;
    const d = building.l;
    const base = 0.874;
    const h = 2.927;
    const top = base + h * 12;
    const tint = 0xc3_b5_a3;
    box(matte, tint, 0, top * 0.5 - 0.554, 0, w, top + 1.073, d);
    box(matte, clay, 0, -0.074, 0, w + 0.124, 1.97, d + 0.122);
    buildTowerRoof(builder, w + 0.121, d + 0.098, top, building.seed);

    for (const s of sides) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                x: 0,
                z: 0.021,
                base,
                h,
                n: 9,
                rows: 12,
                width: 1.602,
                height: 1.626,
                kind: wallStyle.flat,
                color: tint,
                tile: wallFinish.whiteBrick,
                seed: building.seed + s * 0.31,
            });

            for (const k of sides) {
                buildBalconies(builder, {
                    x: 7.715 * k,
                    z: 0.065,
                    w: 6.008,
                    n: 2,
                    rows: 12,
                    base,
                    h,
                    depth: 1.269,
                    color: 0xcf_bf_a8,
                    tile: wallFinish.whitewash,
                    seed: building.seed + k * 0.039 + s * 0.282,
                    sides: false,
                });

                buildRainPipe(builder, k * (0.5 * w - 0.678), top, 0.156);
            }

            for (const u of [-12.047, 2.084, 11.704]) {
                buildCondenser(builder, u, 3.737 + Math.abs(Math.sin(u)) * 0.273, 0.064);
            }

            if (s > 0) {
                addAddressPlate(builder, 'М. К. Тихонравова', '40', w * 0.5 - 2.034, 3.702);
            }
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                x: 0,
                z: 0.027,
                base,
                h,
                n: 8,
                rows: 12,
                width: 0,
                color: 0xd9_d3_c3,
                tile: wallFinish.whitewash,
            });

            buildElevation(builder, {
                w: 3.027,
                x: -2.116,
                z: 0.045,
                base,
                h,
                n: 1,
                rows: 12,
                width: 1.579,
                height: 1.674,
                color: 0xd8_d1_c4,
                tile: wallFinish.whitewash,
            });

            for (const u of [-11.719, -4.371, 7.387, 11.558]) {
                box(matte, 0x94_89_77, u, top * 0.5, 0.046, 0.048, top, 0.048);
            }

            if (s > 0) {
                buildBalconies(builder, {
                    x: 1.458,
                    z: 0.047,
                    w: 6.342,
                    n: 2,
                    rows: 12,
                    base,
                    h,
                    depth: 1.167,
                    color: 0xcc_ba_a5,
                    tile: wallFinish.whiteBrick,
                    seed: building.seed + 0.224,
                    sides: false,
                    band: 0x95_8a_79,
                });

                return;
            }

            for (const k of sides) {
                box(
                    matte,
                    concrete,
                    2.534 + k * 2.822,
                    (base + top) * 0.5,
                    0.643,
                    0.263,
                    top - base,
                    1.392,
                );
            }

            for (let j = 1; j <= 12; j++) {
                const y = base + h * j;
                box(matte, 0x5b_52_4a, 2.531, y - 1.383, 0.115, 5.537, 2.718, 0.121);
                box(matte, 0x92_84_78, 2.536, y, 0.697, 5.859, 0.156, 1.458);

                if (j < 12) {
                    box(matte, 0xb6_aa_a0, 2.525, y + 0.579, 1.345, 5.752, 1.081, 0.169);
                    box(metal, zinc, 2.525, y + 1.117, 1.36, 5.757, 0.07, 0.217);
                }
            }

            box(matte, concrete, 1.997, 3.515, 1.294, 6.573, 0.991, 2.797);
            const y = buildRaisedShopSteps(builder, 1.947, 0.495, 3.17, 6);
            buildShutter(builder, 2.049, 0.536, 1.249, y, 2.161, 0x84_72_67);
            box(matte, 0x81_77_72, 1.656, 0.297, 0.488, 5.811, 1.121, 0.844);
            buildShopRails(builder, -0.953, -7.12, y, -0.041, 2.16, copper, 7);
            buildShopRails(builder, -0.951, -7.122, y, -0.041, 3.045, copper, 7);

            box(
                builder.concrete,
                concrete,
                -3.96,
                y * 0.461,
                2.597,
                6.397,
                0.208,
                1.132,
                0,
                0,
                0.151,
            );

            addAddressPlate(builder, 'М. К. Тихонравова', '40', -10.771, 3.185);
            box(metal, 0xbc_bf_c0, -7.242, 0.837, 0.314, 1.164, 1.992, 0.646);
            box(metal, 0x86_89_88, -7.242, 0.839, 0.646, 0.028, 1.941, 0.026);
        });
    }
};

// a four-entrance slab with pairs of recessed loggias and patched turquoise entrance surrounds
export const buildTikhonravova42 = (builder, building) => {
    const {box, matte, metal, pose} = builder;
    const {w} = building;
    const d = building.l;
    const base = 0.826;
    const h = 2.834;
    const top = base + 9 * h;
    const tint = 0xce_cd_c6;
    box(builder.concrete, alloy, 0, top * 0.5 - 0.312, 0, w, top + 1.173, d);
    box(matte, 0x78_76_75, 0, -0.046, 0, w + 0.126, 1.803, d + 0.136);
    buildTowerRoof(builder, w + 0.157, d + 0.11, top + 0.513, building.seed, false);

    for (const s of sides) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.031,
                w: d,
                base,
                h,
                rows: 9,
                n: 5,
                width: 0,
                tile: wallFinish.slab,
                kind: wallStyle.panel,
                color: tint,
            });

            for (let i = 0; i < 5; i++) {
                const u = (i - 2) * d * 0.2;
                box(matte, 0x96_94_8f, u, top * 0.5, 0.056, 0.064, top, 0.043);

                for (let j = 1; j < 9; j += 3) {
                    box(metal, zinc, u, base + h * j, 0.16, 0.135, 0.285, 0.216);
                }
            }

            for (let i = 0; i <= 9; i++) {
                box(matte, 0xa9_a7_a5, 0, base + i * h, 0.071, d, 0.066, 0.059);
            }

            addAddressPlate(builder, 'М. К. Тихонравова', '42', -4.061, 4.841);
        });

        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const span = w * 0.25;

            for (let i = 0; i < 4; i++) {
                const x = (i - 1.5) * span;
                const reach = span / 7;
                const seed = building.seed + i * 0.163 + s * 0.197;

                for (let j = 0; j < 7; j++) {
                    const u = x + reach * (j - 3);
                    const stair = j === 3 && s < 0;

                    const wall = {
                        x: u,
                        w: reach,
                        z: 0.032,
                        base,
                        h,
                        n: 1,
                        rows: 9,
                        seed: seed + j * 0.162,
                        color: tint,
                        kind: wallStyle.panel,
                        width: j % 3 === 0 ? 2.176 : 1.544,
                        height: 1.621,
                        tile: wallFinish.slab,
                    };

                    if (stair) {
                        buildElevation(builder, {
                            ...wall,
                            kind: wallStyle.stairs,
                            width: 1.387,
                            base: h + base,
                            rows: 8,
                        });

                        buildEntrance(builder, u, 0.039, builder.ground(u, -d * 0.5), {
                            index: 4 - i,
                            color: turquoise,
                            door: bark,
                        });

                        box(matte, turquoise, u, 2.13, 0.208, 4.163, 3.871, 0.224);
                        buildRecessedEntry(builder, u, 0.392, 0.382, 1.239, 2.233, bark, 1);
                    } else {
                        buildElevation(builder, wall);
                    }
                }

                for (const z of sides) {
                    const u = x + z * reach * (s > 0 ? 1.786 : 1.232);
                    const width = s > 0 ? 6.421 : 4.473;

                    buildBalconies(builder, {
                        x: u,
                        z: 0.067,
                        w: width,
                        n: 2,
                        rows: 9,
                        base,
                        h,
                        depth: 1.142,
                        seed: seed + z * 0.124,
                        tile: wallFinish.rib,
                        color: s > 0 ? 0xd4_cf_c5 : 0xb8_c3_c4,
                        sides: false,
                        band: 0x92_90_8b,
                    });

                    if (s < 0) {
                        box(
                            metal,
                            i % 2 ? turquoise : 0xd7_9c_3a,
                            u,
                            1.471,
                            1.255,
                            width - 0.117,
                            0.992,
                            0.123,
                        );
                    }
                }

                buildRainPipe(builder, x + span * 0.463, top, 0.123);
                buildCondenser(builder, x - 7.871, base + (3.23 + i) * h, 0.083);
                buildCondenser(builder, x + 8.071, base + (7.315 - i) * h, 0.077);

                if (!i) {
                    addAddressPlate(builder, 'М. К. Тихонравова', '42', x - 8.314, 3.912);
                }

                if (s < 0) {
                    box(matte, alloy, x, top + 0.957, -1.7, 4.618, 2.114, 4.296);
                }
            }
        });
    }
};

const rotary = (builder, x, z) => {
    const {box, metal, lamp, light} = builder;

    const ring = Array.from({length: 25}, (_, i) => {
        const a = PI * (i / 24 - 0.5) * 0.823;
        return [x + 3.377 * Math.sin(a), z + 3.949 * Math.cos(a)];
    });

    buildGlassRoof(builder, ring, 6.504, 1.43, 0x36_77_9c, iron);

    const ink = builder.graphic(
        'Торговый Дом 44',
        1024,
        176,
        ctx => {
            ctx.fillStyle = '#135677';
            ctx.fillRect(0, 0, 1024, 176);
            ctx.font = '900 148px Georgia';
            ctx.fillStyle = '#f9cd84';
            ctx.textAlign = 'center';
            ctx.fillText('Торговый Дом', 510, 141, 976);
        },
        true,
    );

    const row = (y, t) =>
        ring.map(([u, v], i) => [x + (u - x) * 1.038, y, z + (v - z) * 1.042, i / 24, t]);

    builder.skin(ink, 0xff_ff_ff, [row(5.152, 0), row(6.428, 1)]);

    builder.line(
        metal,
        alloy,
        ring.map(([u, v]) => [u, 5.036, v]),
        0.127,
    );

    box(lamp, light(0xff_df_b8), x, 4.91, z + 2.903, 1.613, 0.039, 0.096);
};

const stone = 0x8f_8e_87;

export const buildTikhonravova44RetailCentre = builder => {
    const {box, metal, pose, matte} = builder;

    const sign = buildStoreStrips(builder, 'торговый-дом-44', [
        'ozon',
        'berries',
        ['СУШИ WOK', '8c272c', 'ffcb47'],
        ['ЧЕБУРЕЧНАЯ', 'efcf52', '522b19'],
        ['Красное&Белое', 'af2026', 'fff9ef', '', 'bold 91px Georgia'],
        ['ПАРИКМАХЕРСКАЯ', '638345', 'fffef6'],
        ['ОБУВЬ  •  РЕМОНТ', '573c2b', 'eee6ba'],
        ['САЛОН КРАСОТЫ', '6a4678', 'fff7f9'],
        ['РЕМОНТ ОДЕЖДЫ', '2d3242', 'efeee1'],
    ]);

    const loop = [
        [-12.02, 8.116],
        [-12.28, -4.841],
        [-2.928, -7.595],
        [3.065, -8.12],
        [7.903, -7.332],
        [7.376, -3.362],
        [12.28, 4.25],
        [10.654, 8.12],
    ];

    buildArcadeShell(
        builder,
        loop,
        5.404,
        white,
        (i, w) => {
            box(matte, warm, 0, 5.212, 0.481, w + 0.411, 0.901, 1.317);
            box(metal, iron, 0, 4.801, 0.765, w + 0.427, 0.156, 0.969);
            box(metal, zinc, 0, 5.707, 0.417, w + 0.493, 0.131, 1.51);
            box(builder.granite, iron, 0, 0.274, 0.087, w + 0.16, 1.944, 0.282);

            for (const s of sides) {
                box(matte, 0xca_cc_cd, s * (w * 0.5 - 0.133), 2.749, 0.177, 0.267, 4.778, 0.328);
            }

            if (i === 2 || i === 3) {
                if (i === 3) {
                    sign(0, -w * 0.105, 5.17, 1.22, w * 0.63, 0.667);
                    sign(1, w * 0.351, 5.17, 1.22, w * 0.235, 0.667);
                }

                return;
            }

            if (i === 1 || i === 5) {
                const o = i === 1 ? 0 : -0.656;

                buildShopBay(builder, o, 0.109, 2.754, 2.156, 1.911, {
                    n: 3,
                    id: 5,
                    frame: milk,
                    sill: 0.114,
                });

                buildShopBay(builder, o, 0.249, 2.595, 0.423, 0.614, {
                    n: 3,
                    id: 5,
                    frame: alloy,
                    sill: 0.026,
                });

                if (i === 1) {
                    sign(2, o, 5.189, 1.164, 4.601, 0.77);
                    sign(5, o + 3.278, 5.191, 1.164, 2.111, 0.773);
                }

                for (const s of sides) {
                    builder.drum(metal, milk, o + s * 2.89, 2.618, 0.399, 0.169, 4.567, 0.159, 10);
                }
            } else if (i === 4 || i === 6) {
                const y = buildRaisedShopSteps(builder, 0, 0.144, w - 0.89, 8, 0.169);
                buildRecessedEntry(builder, 0, y, 0.145, 1.582, 2.337, iron);
                sign(i === 4 ? 0 : 6, 0, 4.126, 0.223, w - 0.381, 0.677);
            } else {
                const n = i === 7 ? 4 : 2;

                for (let j = 0; j < n; j++) {
                    const x = w * ((j + 0.5) / n - 0.5);
                    buildShopBay(builder, x, 0.129, 2.419, 2.031, 1.79, {n: 3, id: 4, frame: milk});
                    box(metal, 0xd4_d3_cc, x, 0.836, 0.19, 1.934, 0.442, 0.059);
                }

                if (!i) {
                    sign(5, 0, 5.193, 1.165, 7.18, 0.656);
                }
            }
        },
        iron,
    );

    pose(0.023, 0, -7.851, PI - 0.082, () => {
        rotary(builder, 0, 0);
        const y = 1.414;
        box(matte, concrete, 0, 1.323, 1.436, 3.161, 0.207, 2.726);
        box(matte, iron, 0, 1.104, 0.201, 3.303, 2.377, 0.271);
        box(metal, ruby, 0, 1.231, 2.798, 3.117, 0.344, 0.113);
        sign(4, 0, 1.239, 2.877, 2.943, 0.296);
        buildShutter(builder, 0, 0.347, 1.458, -0.843, 2.161, charcoal);

        for (const s of sides) {
            const x = s * 2.39;

            for (let i = 0; i < 9; i++) {
                const u = (1.714 + i * 0.35) * s;
                box(builder.granite, stone, u, y - 0.083 - i * 0.166, 1.446, 0.399, 0.179, 2.646);
            }

            buildShopRails(builder, 1.562 * s, 4.597 * s, y, 0.018, 2.737, iron, 6);
            buildShopRails(builder, 0.927 * s, 1.598 * s, y, y, 2.738, iron, 2);
            box(metal, iron, x, 2.637, 0.377, 0.078, 4.412, 0.076);
        }

        buildShopBay(builder, 0, 0.345, 2.164, y, 2.763, {
            n: 2,
            door: 0,
            leaves: 2,
            frame: alloy,
            id: 16,
            sill: 0.094,
        });

        box(matte, ruby, -4.744, 0.722, 3.349, 1.069, 1.428, 0.236, 0, -0.045);
        sign(4, -4.746, 1.199, 3.489, 1.027, 0.357);
        sign(7, -3.12, 3.632, 0.514, 3.169, 0.482);
        sign(3, -3.12, 3.041, 0.51, 3.169, 0.509);
        sign(8, -3.12, 2.471, 0.521, 3.169, 0.511);

        for (const x of [-5.347, 5.129]) {
            builder.drum(metal, iron, x, 1.557, 3.217, 0.041, 3.382, 0.045, 8);

            for (const s of sides) {
                builder.orb(
                    builder.lamp,
                    builder.light(0xff_c6_72, 1.083),
                    x + 0.292 * s,
                    3.43,
                    3.207,
                    0.163,
                    0.248,
                    0.163,
                    7,
                );
            }
        }
    });
};
