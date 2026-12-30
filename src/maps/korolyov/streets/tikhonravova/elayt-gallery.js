import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildWallMountedAcUnit} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShopRails,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildRoofLedge,
    buildTowerCurtainWall,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xe6_e1_d6,
    iron = 0x53_56_58,
    smoke = 0x28_2c_33,
    stone = 0xbe_b9_ac;

const silver = 0xab_ae_a9;
const zinc = 0x93_96_8f;
const green = 0x43_81_2c;
const bay = 0x18_5d_99;
const peach = 0xea_c5_ac;
const slate = 0x61_63_6a;
const pale = 0xd6_d2_c8;
const chrome = 0x9c_9f_a1;
const bark = 0x62_45_36;

// the apartment entrances face the courtyard. The shops are separate attached two-storey buildings
export const buildTikhonravovaPinkTower = (builder, building) => {
    const {box, metal, matte, level, pose} = builder;

    const {w} = building,
        d = building.l,
        x = w * 0.5,
        z = d * 0.5;

    const h = 2.923;
    const base = 0.784;
    const top = base + h * 12;

    const wall = (u, v, len, n, width, seed, alt = false) => {
        buildElevation(builder, {
            w: len,
            x: u,
            z: v,
            base,
            h,
            rows: 12,
            n,
            seed,
            color: alt ? 0xe7_d2_c4 : peach,
            tile: wallFinish.whitewash,
            kind: wallStyle.flat,
            width,
            height: 1.689,
        });

        box(matte, slate, u, -0.021, v - 0.072, len, 1.658, 0.241);
        box(metal, silver, u, base, v + 0.042, len, 0.08, 0.2);
    };

    box(matte, peach, 0, top * 0.5 - 0.483, 0, w - 0.033, top + 0.931, d - 0.032);

    for (const s of sides) {
        pose(0, 0, s * z, s > 0 ? 0 : PI, () => {
            const cw = s > 0 ? 6.471 : 7.934;
            const u = s > 0 ? -4.751 : 4.483;

            const left = u - cw * 0.5,
                right = u + cw * 0.5;

            wall(
                (-x + left) * 0.5,
                0.018,
                x + left,
                s > 0 ? 1 : 3,
                s > 0 ? 0 : 1.591,
                building.seed,
                true,
            );

            wall(
                (x + right) * 0.5,
                0.019,
                x - right,
                s > 0 ? 3 : 1,
                s > 0 ? 1.656 : 0,
                building.seed + 0.096,
            );

            box(matte, peach, u, top * 0.5, 0.373, cw, top, 0.913);

            buildTowerCurtainWall(builder, u, 1.12, cw, 0.999, base, h, 12, {
                n: 8,
                cut: 0.765,
                unit: 4,
                seed: building.seed + s * 0.45,
                tones: [[12, 0xdf_bd_b0]],
                rail: 0xb1_a8_9e,
            });

            for (const k of sides) {
                const t = u + k * (cw * 0.5 + 0.319);
                wall(t, 1.332, 0.68, 1, 0, building.seed, true);
                box(matte, pale, t, top * 0.5, 0.651, 0.663, top, 1.421);
            }

            if (s > 0) {
                box(matte, stone, 4.474, top * 0.5, 0.546, 4.39, top, 1.123);
                wall(4.474, 1.121, 4.398, 1, 1.993, building.seed + 0.341);

                buildTowerCurtainWall(builder, 8.209, 0.936, 2.426, 0.86, base + 2 * h, h, 10, {
                    n: 3,
                    unit: 3,
                    cut: 0.356,
                    seed: building.seed + 0.181,
                    tones: [[10, pale]],
                    rail: slate,
                });
            } else {
                level(218);
                buildRecessedEntry(builder, -2.636, 0.242, 0.077, 1.789, 2.396, 0x64_50_47, 2);
                box(builder.concrete, stone, -2.663, 2.977, 1.084, 3.116, 0.221, 2.186);

                for (let i = 0; i < 3; i++) {
                    box(
                        builder.concrete,
                        zinc,
                        -2.657,
                        0.181 - i * 0.142,
                        1.017 + i * 0.371,
                        3.528,
                        0.163,
                        1.633,
                    );
                }

                for (const y of [5.477, 11.148, 19.982, 31.942]) {
                    buildWallMountedAcUnit(builder, -4.267, y, 0.062);
                }

                box(matte, 0x9a_3e_31, -8.196, 0.397, 0.821, 3.033, 0.125, 1.667, 0, 0.487);
                level();
            }
        });

        pose(s * x, 0, 0, -s * PI * 0.5, () => {
            const span = (d - 7.262) * 0.5;

            for (const t of sides) {
                wall(
                    (z - span * 0.5) * t,
                    0.033,
                    span,
                    1,
                    t * s > 0 ? 1.67 : 0,
                    building.seed + t * 0.294,
                );

                box(matte, stone, 3.755 * t, top * 0.5, 0.298, 0.382, top, 0.682);
                wall(3.755 * t, 0.661, 0.38, 1, 0, building.seed, true);
            }

            wall(0, 0.031, 7.253, 2, 1.913, building.seed + s * 0.151, true);
            box(metal, 0x77_75_7a, -1.778, top * 0.5, 0.087, 0.089, top, 0.108);
        });
    }

    buildRoofLedge(builder, -x, x, -z, z, top, 0.839, pale, true);

    for (const s of sides) {
        box(matte, pale, -4.664, top + 0.236, z * s, 8.012, 0.849, 2.337);
        box(metal, silver, -4.664, top + 0.684, z * s, 8.183, 0.087, 2.421);
    }

    box(matte, 0xc3_b5_a0, 1.744, top + 0.906, -0.739, 6.41, 2.631, 6.818);
    box(metal, slate, 1.744, top + 2.271, -0.739, 6.636, 0.164, 7.066);

    for (const innerX of [-6.673, -1.271, 6.217]) {
        box(matte, stone, innerX, top + 0.669, 4.462, 1.419, 1.761, 0.814);
        box(metal, iron, innerX, top + 1.543, 4.462, 1.645, 0.199, 1.065);
    }
};

const galleryLamp = (builder, x, z) => {
    const y = builder.ground(x, z);
    const {drum, rod, metal, level} = builder;
    drum(metal, smoke, x, y + 1.701, z, 0.078, 3.611, 0.056, 8);
    drum(metal, iron, x, y + 0.226, z, 0.193, 0.69, 0.131, 9);
    level(172);

    for (const s of [-1, 0, 1]) {
        const u = x + s * 0.511;
        const h = y + 3.838 - Math.abs(s) * 0.393;
        rod(metal, smoke, [x, y + 2.843, z], [u, h - 0.284, z], 0.081, 0.081, 6);
        drum(metal, smoke, u, h - 0.192, z, 0.122, 0.098, 0.132, 8);

        builder.orb(
            builder.lamp,
            builder.light(0xff_e6_bc, 0.981),
            u,
            h,
            z,
            0.209,
            0.223,
            0.209,
            10,
        );
    }

    level();
};

const flagship = (builder, x, z, w, lo, hi, n, room) => {
    const {box, metal} = builder;

    buildShopBay(builder, x, z, w, lo, hi - lo, {
        n,
        id: room,
        sill: 0.567,
        frame: chalk,
        depth: 2.313,
        transom: 2.346,
    });

    box(metal, stone, x, lo + 0.474, z + 0.131, w + 0.055, 0.118, 0.296);
    box(metal, iron, x, hi - 0.062, z + 0.095, w + 0.116, 0.083, 0.176);
};

const arcDoors = (builder, x, z, index, sign, w = 5.644, bg = smoke) => {
    const {box, metal, lamp, light} = builder;
    box(metal, bg, x, 1.691, z + 0.152, w, 3.696, 0.337);
    buildRecessedEntry(builder, x, 0.172, z + 0.372, 2.698, 2.417, chalk, 2);
    box(metal, bg, x, 2.961, z + 0.517, w + 0.317, 0.749, 1.054);
    sign(index, x, 3.101, z + 1.104, w - 0.191, 0.962);
    box(lamp, light(0xff_eb_cc, 0.885), x, 2.567, z + 0.79, 2.716, 0.062, 0.117);
    box(builder.granite, stone, x, 0.059, z + 1.117, w + 0.147, 0.231, 1.532);
    box(builder.concrete, silver, x, -0.036, z + 2.008, w + 0.274, 0.136, 0.398);
};

// the two existing underpasses use the same soffit height as the raised vault
export const buildTikhonravovaVoentorg = (builder, building) => {
    const {box, matte, metal, pose, level} = builder;
    const hall = building.id === 3881;
    const post = building.id === 4009;
    const {w} = building;
    const d = 16.793;
    const h = 9.283;
    const z = post ? 10.341 : 0;

    const gate = post ? 35.667 : 29.653,
        left = gate - 3.117,
        right = gate + 3.124;

    const portions = hall
        ? [[-w * 0.5, w * 0.5]]
        : [
              [-w * 0.5, left],
              [right, w * 0.5],
          ];

    const sign = buildStoreStrips(builder, 'торговая-галерея', [
        'five',
        ['АПТЕКА «Военторг»', '297b2f', 'eff6ef'],
        ['Военторг', '306b28', 'ebdda5', 'ПРОДОВОЛЬСТВЕННЫЙ МАГАЗИН'],
        ['БАНК  ПСБ', 'e2e4de', '1a3871'],
        ['ТАШКЕНТ', '252928', '5edd9d'],
        ['Чайхана', '352e2c', 'f8e6d7', '', 'italic bold 96px Georgia'],
        ['Подмосковный', '417642', 'ffebd4'],
        ['СМЕШНЫЕ  ЦЕНЫ', 'eac546', 'a72828'],
        ['СЕМЕЙНОЕ КАФЕ', '76613e', 'fff1dd'],
        ['СУШИ ЗВЕЗДА', '312832', 'ffddd2'],
        ['ЦЕНТР ТВОРЧЕСТВА', 'ede9db', '866248'],
        'post',
        ['БИБЛИОТЕКА', 'e0d9c4', '353333'],
        ['ФОТОСТУДИЯ', '435c67', 'ebf2ff'],
    ]);

    pose(0, 0, z, 0, () => {
        box(matte, stone, 0, 6.647, 0, w, 4.693, d);
        box(metal, 0x85_85_88, 0, h - 0.269, 0, w + 0.074, 0.166, d + 0.037);

        for (const [a, t] of portions) {
            const u = (a + t) * 0.5,
                width = t - a;

            box(matte, pale, u, 1.659, 0, width, 5.317, d);

            pose(u, 0, -d * 0.5, PI, () => {
                buildCladdingSheets(
                    builder,
                    0xc5_c5_c2,
                    0,
                    0.069,
                    width,
                    -0.615,
                    8.411,
                    1.65,
                    7.985,
                    0x93_94_8e,
                );

                for (let j = 0; j < Math.ceil(width / 12.731); j++) {
                    const x = width * ((j + 0.5) / Math.ceil(width / 12.731) - 0.5);

                    if (width < 7.7) {
                        continue;
                    }

                    buildShutter(
                        builder,
                        x,
                        0.19,
                        2.812,
                        -0.115,
                        3.192,
                        j % 2 ? zinc : 0x6a_6d_6b,
                        true,
                    );

                    buildWallMountedAcUnit(builder, x + 2.157, 3.846, 0.176);
                }
            });

            const x0 = a + 0.446,
                x1 = t - 0.484;

            pose(0, 0, d * 0.5, 0, () => {
                box(builder.concrete, 0xa9_a7_99, u, 0.046, 0.023, width, 0.956, 0.139);

                if (post && a < 0) {
                    flagship(builder, -32.349, 0.121, 19.375, 0.036, 3.224, 15, 7);

                    for (let j = 0; j < 10; j++) {
                        buildShopBay(builder, -20.765 + j * 4.283, 0.09, 1.654, 0.067, 3.251, {
                            n: 2,
                            id: 4,
                            frame: silver,
                            sill: 0.772,
                        });
                    }

                    flagship(builder, 24.64, 0.126, 15.224, 0.035, 3.197, 11, 0);
                } else {
                    flagship(
                        builder,
                        u,
                        0.127,
                        x1 - x0,
                        0.065,
                        3.218,
                        Math.max(3, Math.round(width / 1.524)),
                        hall ? 3 : 12,
                    );
                }

                buildCladdingSheets(
                    builder,
                    hall ? 0xbc_bb_ad : 0xc2_b5_9b,
                    u,
                    0.224,
                    width,
                    3.214,
                    1.569,
                    1.24,
                    0.864,
                );
            });
        }

        for (const s of sides) {
            pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
                if (s > 0) {
                    buildShopBay(builder, 0, 0.104, w - 0.532, 4.812, 2.167, {
                        n: Math.round(w / 1.498),
                        id: 5,
                        frame: smoke,
                        sill: 0.074,
                    });

                    buildCladdingSheets(
                        builder,
                        post ? 0x9f_9e_94 : 0x7d_81_7e,
                        0,
                        0.287,
                        w + 0.274,
                        6.887,
                        2.319,
                        1.147,
                        2.353,
                        0x6c_70_71,
                    );
                } else {
                    buildCladdingSheets(
                        builder,
                        chrome,
                        0,
                        0.135,
                        w + 0.294,
                        7.696,
                        1.494,
                        1.499,
                        1.544,
                    );
                }

                box(metal, iron, 0, h - 0.042, 0.249, w + 0.392, 0.137, 0.247);
                box(metal, smoke, 0, 4.786, 0.198, w + 0.114, 0.104, 0.276);

                if (!hall) {
                    box(builder.concrete, slate, gate * s, 4.464, 0.093, 6.733, 0.322, 0.252);

                    for (const k of sides) {
                        box(
                            builder.concrete,
                            stone,
                            gate * s + 3.181 * k,
                            1.996,
                            0.088,
                            0.242,
                            4.595,
                            0.213,
                        );
                    }
                }
            });
        }

        if (!hall) {
            for (const s of sides) {
                box(matte, 0x8c_86_7c, gate + s * 3.017, 1.82, 0.031, 0.322, 5.011, d);
            }
        }

        pose(0, 0, d * 0.5, 0, () => {
            if (hall) {
                arcDoors(builder, -21.919, 0.244, 0, sign, 6.507, green);
                arcDoors(builder, -7.545, 0.235, 1, sign, 6.482, green);
                arcDoors(builder, 4.244, 0.228, 3, sign, 4.44, bay);

                buildCladdingSheets(
                    builder,
                    green,
                    -8.461,
                    0.349,
                    22.341,
                    3.445,
                    1.067,
                    2.632,
                    1.074,
                    0x2d_68_2c,
                );

                buildChannelLetters(
                    builder,
                    'АПТЕКА',
                    -7.251,
                    3.917,
                    0.456,
                    4.733,
                    0.657,
                    chalk,
                    green,
                    0.07,
                    1.782,
                );

                sign(2, 1.339, 3.971, 0.484, 6.494, 1.015);
                sign(0, -21.417, 4.113, 0.476, 7.443, 1.028);
                buildShopRails(builder, -9.769, -14.885, 0.203, -0.048, 1.466, iron, 4);
                buildShopRails(builder, -9.769, -14.885, 0.203, -0.048, 2.155, iron, 4);
            } else if (post) {
                arcDoors(builder, 25.351, 0.296, 7, sign, 5.471, smoke);
                arcDoors(builder, 12.227, 0.296, 4, sign, 5.491, 0x25_29_28);
                arcDoors(builder, -14.656, 0.296, 5, sign, 5.998, bark);
                arcDoors(builder, -32.591, 0.296, 9, sign, 5.837, smoke);
                sign(6, -1.893, 3.985, 0.322, 5.968, 0.911);

                buildChannelLetters(
                    builder,
                    'СМЕШНЫЕ ЦЕНЫ',
                    -35.611,
                    8.006,
                    0.418,
                    10.289,
                    0.748,
                    0x46_58_99,
                    iron,
                    0.108,
                    1.124,
                );
            } else {
                arcDoors(builder, -19.843, 0.272, 8, sign, 6.617, bark);
                arcDoors(builder, 11.361, 0.212, 13, sign, 4.588, iron);

                for (let i = 0; i < 3; i++) {
                    buildShowcase(
                        builder,
                        [12, 8, 14][i],
                        -15.297 + 1.453 * i,
                        1.809,
                        0.241,
                        1.346,
                        1.925,
                    );
                }
            }
        });

        if (!hall) {
            for (const v of [-5.672, -1.664, 2.33, 6.364]) {
                box(builder.concrete, 0x9d_9a_95, gate, 4.318, v, 6.168, 0.288, 0.212);
            }
        }

        if (post) {
            for (const u of [-34.097, -7.793, 16.897]) {
                galleryLamp(builder, u, 15.414);
            }
        } else {
            for (let j = 0; j < 3; j++) {
                const u = [-25.677, -2.588, 17.093][j];
                galleryLamp(builder, u, 15.477);
            }
        }

        level(172);

        for (let i = 0; i < Math.floor(w / 6.381); i++) {
            box(
                metal,
                zinc,
                (i + 0.5) * 6.381 - w * 0.5,
                3.768,
                d * 0.5 + 0.288,
                0.045,
                1.797,
                0.061,
            );
        }

        level();
    });

    if (post) {
        box(matte, stone, -35.92, 4.033, -8.394, 13.418, 9.743, 20.724);
        box(metal, 0x85_85_88, -35.933, h - 0.265, -8.428, 13.436, 0.179, 20.762);

        pose(-42.698, 0, 0, PI * 0.5, () => {
            for (const [y, col] of [
                [0.013, stone],
                [3.658, 0xc2_b5_9b],
                [8.043, 0x9f_9e_94],
            ]) {
                buildCladdingSheets(
                    builder,
                    col,
                    0,
                    0.237,
                    37.643,
                    y - 0.749,
                    y > 7 ? 1.97 : 1.896,
                    1.386,
                    0.927,
                );
            }

            for (const s of sides) {
                flagship(builder, 9.28 * s, 0.218, 18.483, 0.049, 3.229, 13, 4);

                buildShopBay(builder, 9.28 * s, 0.238, 18.55, 4.723, 2.215, {
                    n: 11,
                    id: 5,
                    frame: iron,
                    sill: 0.037,
                });
            }

            arcDoors(builder, -7.691, 0.245, 11, sign, 5.713, bay);
            arcDoors(builder, 3.733, 0.216, 12, sign, 5.43, smoke);
            sign(10, 11.337, 4.14, 0.323, 7.426, 1.018);
            box(metal, smoke, 0, 6.948, 0.207, 37.682, 0.239, 0.416);
        });
    }
};
