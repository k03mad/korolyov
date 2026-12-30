import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
    buildRainPipe,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {
    buildLowRiseHouse,
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {
    archedCap,
    lattice,
    buildPostOfficePorch,
} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildPharmacySign,
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5d_43_34,
    ink = 0x29_28_31,
    white = 0xe6_e5_de;

const zinc = 0x9b_9f_9e;
const ochre = 0xc4_a9_7c;
const brick = 0xda_ba_89;
const limestone = 0xce_c7_b7;
const facade = 0xd9_c2_98;
const blue = 0x13_65_97;
const plaster = 0xe4_95_70;

export const buildKirovaDiagonalHouse = (builder, building) => {
    const first = building.id === 1643;
    const color = first ? 0xe9_e5_d6 : 0xd9_c1_9a;

    const shutters = first
        ? [
              [0, 3, 1, 0],
              [1, 0, 2, 1],
              [1, 0, 0, 2],
              [0, 2, 1, 0],
          ]
        : undefined;

    buildLowRiseHouse(builder, building, {
        sections: first ? 5 : 4,
        panel: first,
        color,
        brick: wallFinish.silicate,
        h: 2.812,
        base: 0.756,
        backs: first ? [0, 5] : [1, 5],
        fronts: [1, 4],
        liner: first ? 0x8d_89_82 : 0x73_54_58,
        door: first ? 0x4c_5c_6e : 0x66_34_28,
        shutters,
        paintedRails: first
            ? [0x94_bc_d5, 0xde_db_c8, 0x82_95_81, 0xc0_c7_ca]
            : [0xad_90_83, 0x83_86_7c, 0x84_69_56],
        roof: {
            hip: 3.024,
            lift: first ? 0.458 : 0.825,
            guards: true,
            flues: 8,
            tint: first ? 0x73_70_5e : 0x82_73_6e,
            flue: brick,
        },
    });
};

export const buildLenina17 = (builder, building) => {
    const {box, metal} = builder;

    const base = 0.658,
        h = 2.911,
        row = base + 9 * h;

    buildArcadeShell(builder, corners(building, builder.f), building.height, facade, (k, w) => {
        const cold = k === 2;
        let n;

        if (cold) {
            n = 4;
        } else {
            n = k % 2 ? 6 : 5;
        }

        const seed = building.seed + 0.137 * k;

        buildElevation(builder, {
            w,
            h,
            base,
            rows: 9,
            n,
            width: cold ? 1.115 : 1.425,
            z: 0.061,
            color: facade,
            seed,
            tile: wallFinish.whiteBrick,
        });

        buildElevation(builder, {
            w,
            h: building.height - row,
            base: row,
            width: 0,
            z: 0.063,
            color: 0xcc_ad_7f,
            tile: wallFinish.silicate,
        });

        box(metal, 0x81_7e_78, 0, 0.081, 0.017, w, 0.936, 0.141);
        box(metal, zinc, 0, row + 0.116, 0.083, w + 0.042, 0.092, 0.166);

        if (!k || k === 1) {
            buildBalconies(builder, {
                x: 0,
                z: 0.132,
                w: 6.514,
                n: 3,
                base,
                h,
                rows: 9,
                depth: 0.923,
                seed,
                kind: wallStyle.retrofit,
                tile: wallFinish.slab,
                color: 0xcc_c6_b8,
            });

            for (const i of [1, 3, 5, 8]) {
                box(
                    metal,
                    i % 3 === 2 ? 0xa9_ac_91 : 0x97_85_7b,
                    0,
                    base + h * i + 0.511,
                    1.099,
                    6.418,
                    0.942,
                    0.064,
                );

                if (i !== 8) {
                    buildAirConditioner(builder, -4.951, base + h * i + 0.545, 0.106);
                }
            }
        } else if (!cold) {
            for (const x of [-w * 0.303, w * 0.301]) {
                buildBalconies(builder, {
                    x,
                    z: 0.118,
                    w: 3.569,
                    base: base + h,
                    h,
                    rows: 8,
                    seed: seed + x * 0.216,
                    color: 0xde_d4_c2,
                    tile: wallFinish.slab,
                });
            }

            buildEntrance(builder, 0.062, 0.16, 0.056, {
                color: 0xb8_a2_82,
                door: 0x54_4d_42,
                posts: false,
            });

            box(metal, 0x6a_52_46, 0.063, 3.027, 1.096, 4.876, 0.163, 2.117, 0, 0.077);
            addAddressPlate(builder, 'Ленина', '17', -2.783, 2.846, 0.245);
        }
    });

    buildTowerRoof(builder, building.w, building.l, building.height + 0.081, building.seed);
};

export const buildOktyabrskaya4Office = (builder, building) => {
    const {box, metal} = builder;

    const base = 0.619,
        h = 2.874,
        lo = base + h * 5,
        top = lo + 0.477;

    const sign = buildStoreStrips(builder, 'october-four', [['ЖИЛКОМПЛЕКС', '22508c', 'ffffff']]);

    buildArcadeShell(builder, corners(building, builder.f), top, plaster, (k, w) => {
        const n = k % 2 ? 7 : 3,
            seed = building.seed + 0.159 * k;

        buildElevation(builder, {
            w,
            z: 0.07,
            base,
            h,
            n,
            rows: 5,
            width: k % 2 ? 2.425 : 1.379,
            color: plaster,
            tile: wallFinish.stucco,
            seed,
        });

        buildElevation(builder, {
            w,
            z: 0.082,
            base: lo,
            h: 0.427,
            n: Math.round(w / 0.294),
            width: 0,
            color: 0xd9_83_65,
            tile: wallFinish.fluted,
        });

        box(metal, 0x91_60_54, 0, 0.076, 0.073, w, 0.983, 0.111);

        for (let i = 0; i < 5; i++) {
            const x = w * ((i + 0.5) / 5 - 0.5);
            buildAirConditioner(builder, x, base + (1 + ((i * 3 + k) % 4)) * h + 0.182, 0.14);
        }

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);

            if (k === 3 && j === 0) {
                continue;
            }

            lattice(builder, x, base + h * 0.508, 0.135, k % 2 ? 2.438 : 1.392, 1.583, white, true);
        }

        if (k === 3) {
            const x = -w * 0.431;
            box(builder.matte, plaster, x, 1.781, 0.14, 3.156, 3.341, 0.14);
            buildShutter(builder, x, 0.273, 1.644, 0.479, 2.223, 0x4a_2d_29);
            box(metal, blue, x, 2.965, 0.821, 3.178, 0.432, 1.686);
            sign(0, x, 2.964, 1.706, 2.724, 0.381);
            buildStoop(builder, x, 0.211, 2.722, 0.492, 4, 0.146, 0.847, true);
            buildEntryLights(builder, x, 2.689, 0.956, 2.231, 2);
            addAddressPlate(builder, 'Октябрьская', '4', x + 2.277, 3.158, 0.187);
        } else if (k === 1) {
            buildEntrance(builder, 0, 0.129, 0.033, {
                index: 1,
                color: 0xde_97_73,
                door: brown,
                posts: false,
            });
        }

        buildRainPipe(builder, w * 0.5 - 0.297, top, 0.14);
    });

    buildHippedRoof(builder, building.w, building.l, top, {
        flues: 4,
        hip: 5.293,
        lift: 1.319,
        flue: 0xdb_92_71,
        tint: 0x87_84_7a,
    });

    for (const x of [-6.323, 5.386]) {
        box(metal, 0x69_5f_50, x, top + 0.955, -2.974, 2.264, 1.241, 1.249);
        box(metal, 0x54_53_53, x, top + 1.601, -2.973, 2.543, 0.146, 1.365, 0, -0.061);
        box(metal, 0x30_2a_2b, x, top + 1.145, -3.603, 1.387, 0.723, 0.158);
    }
};

const counter = (builder, sign) => {
    const {box, metal} = builder;
    // общий карниз огибает угол на Гагарина, под ним несколько независимых входов
    buildCladding(builder, -35.415, 0.135, 10.197, 0.601, 3.618, white, 1.273, 0.434, 0xd3_cf_c6);
    buildShowcaseBay(builder, -32.641, 0.188, 2.537, 0.317, 2, 2, 0, 0x19_84_67, 2.453, 2);

    buildShopBay(builder, -35.976, 0.181, 2.258, 0.34, 2.46, {
        n: 2,
        id: 2,
        sill: 0.526,
        frame: white,
    });

    buildChannelLetters(
        builder,
        'ВАША АПТЕКА',
        -35.436,
        3.151,
        0.249,
        6.944,
        0.565,
        0x24_93_aa,
        0x24_67_78,
        0.094,
    );

    buildPharmacySign(builder, -39.927, 3.175, 0.238, 0.694, 0.643);
    buildStoop(builder, -32.636, 0.238, 3.297, 0.338, 3, 0.145, 1.217);
    box(metal, 0x30_75_62, -32.643, 2.861, 0.729, 2.992, 0.091, 1.135, 0, 0.143);
    const club = -26.588;
    box(builder.matte, 0xab_7c_73, club, 1.751, 0.163, 4.434, 3.596, 0.216);
    buildShutter(builder, club, 0.221, 1.739, 0.427, 2.304, 0x48_2d_27);
    archedCap(builder, club, 0.183, 3.412, 2.866, 1.714, 0x38_2b_29, 0.562);
    sign(2, club, 3.063, 1.914, 2.293, 0.437);
    buildStoop(builder, club, 0.282, 2.964, 0.417, 3, 0.157, 1.551, true);

    for (const x of [-23.793, -22.295]) {
        box(metal, 0x8e_26_20, x, 1.906, 0.184, 1.303, 1.655, 0.148);

        for (let j = 0; j < 7; j++) {
            box(metal, 0xce_ad_84, x, 1.577 + j * 0.133, 0.264, 0.931, 0.028, 0.028);
        }
    }

    buildPostOfficePorch(builder, -11.014, 0.166, 0.273, '141079', sign);
    buildAirConditioner(builder, -8.641, 2.995, 0.172);
    buildShowcaseBay(builder, -2.371, 0.17, 2.313, 0.417, 24, 2, 0, white, 2.416, 2);
    sign(1, -2.372, 3.145, 0.487, 2.969, 0.552);
    buildStoop(builder, -2.372, 0.185, 3.018, 0.417, 3, 0.173, 1.328, 'left');
    ramp(builder, -0.871, 0.967, 0.399, 4.19, 1);
    box(metal, zinc, -2.369, 2.965, 1.066, 3.249, 0.106, 1.884, 0, 0.088);
    buildCladding(builder, 7.133, 0.182, 5.233, 0.052, 3.646, 0x25_23_27, 1.294, 0.714, 0x4e_50_53);
    buildShowcaseBay(builder, 7.201, 0.237, 2.168, 0.352, 6, 2, 0, 0x2d_29_26, 2.471, 2);
    archedCap(builder, 7.202, 0.202, 3.627, 2.781, 1.344, ink, 0.338);
    buildStoop(builder, 7.201, 0.274, 2.746, 0.352, 3, 0.169, 1.119);
    addAddressPlate(builder, 'Гагарина', '11/19', 10.896, 2.712, 0.181);

    for (const [x, y] of [
        [-19.687, 3.278],
        [-6.775, 3.213],
        [1.462, 3.169],
    ]) {
        buildAirConditioner(builder, x, y, 0.164);
    }
};

export const buildGagarinaPostCorner = (builder, building) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, '141079', [
        'post',
        'ozon',
        ['КПРФ', '781721', 'fff7e2'],
    ]);

    const h = 2.849,
        level = 3.651,
        top = level + h * 4 + 0.544;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        top,
        brick,
        (k, w) => {
            const long = w > 54;
            const street = k === 5 || k === 4;
            const seed = building.seed + 0.15 * k;
            const n = Math.max(2, Math.round(w / (long ? 3.335 : 4.71)));

            const options = {
                w,
                n,
                h,
                base: level,
                color: facade,
                tile: wallFinish.silicate,
                width: 1.669,
                z: 0.061,
                seed,
            };

            buildElevation(builder, {...options, rows: 4});

            buildElevation(builder, {
                ...options,
                base: level + 4 * h,
                h: 0.544,
                width: 0,
                color: ochre,
            });

            box(metal, 0x89_79_71, 0, level + h * 4 + 0.436, 0.14, w + 0.16, 0.135, 0.172);

            box(
                metal,
                k === 4 || k === 3 ? 0x97_43_3f : 0x79_62_56,
                0,
                0.175,
                0.064,
                w,
                0.741,
                0.147,
            );

            if (long) {
                for (let j = 1; j < n - 1; j++) {
                    const x = w * ((j + 0.5) / n - 0.5);

                    if (k === 4 && j < 7) {
                        if (j === 2 || j === 5) {
                            buildBalconies(builder, {
                                x,
                                z: 0.113,
                                w: 8.589,
                                n: 4,
                                base: level,
                                h,
                                rows: 4,
                                seed: seed + j * 0.461,
                                color: 0xc2_b7_a5,
                                tile: wallFinish.slab,
                            });
                        }

                        continue;
                    }

                    if ((j + 2 * k) % 4 !== 2) {
                        continue;
                    }

                    for (let l = 0; l < 4; l++) {
                        const chance = Math.abs(Math.sin(seed * 86.34 + j * 14.37 + l * 0.875));

                        builder.pose(x, level + h * l, 0.141, 0, () => {
                            let selectedBalconyType;

                            if (chance < 0.388) {
                                selectedBalconyType = 3;
                            } else {
                                selectedBalconyType = chance < 0.861 ? 0 : 1;
                            }

                            return buildLowRiseBalcony(
                                builder,
                                2.667,
                                h,
                                selectedBalconyType,
                                chance,
                                false,
                            );
                        });
                    }
                }

                for (const j of [3, 8, 12, 16, 19, 23]) {
                    if (j >= n || j === 3 || (j === 8 && k === 4)) {
                        continue;
                    }

                    buildAirConditioner(
                        builder,
                        w * ((j + 0.5) / n - 0.5),
                        level + (j % 4) * h + 0.467,
                        0.11,
                    );
                }
            }

            const below = {
                ...options,
                h: 3.157,
                base: 0.489,
                width: 1.741,
                height: 1.914,
                z: 0.096,
            };

            if (k === 4) {
                const bay = w / 24;

                for (let j = 0; j < 24; j++) {
                    const x = (j - 11.5) * bay;

                    const hasDoor =
                        x < -24 || [-11.014, -2.371, 7.201].some(u => Math.abs(x - u) < 2.311);

                    buildElevation(builder, {
                        ...below,
                        x,
                        n: 1,
                        w: bay,
                        width: hasDoor ? 0 : 1.739,
                        color: x > 2 ? white : facade,
                        tile: x > 2 ? wallFinish.whitewash : wallFinish.silicate,
                    });

                    if (x > 9.7) {
                        lattice(builder, x, 2.068, 0.141, 1.751, 1.942, 0xb5_b3_a5, true);
                    }
                }

                counter(builder, sign);
            } else if (k === 5) {
                buildElevation(builder, {...below, color: facade});

                buildCladding(
                    builder,
                    w * 0.5 - 5.556,
                    0.16,
                    11.233,
                    0.546,
                    3.658,
                    white,
                    1.233,
                    0.435,
                    0xd0_ce_c5,
                );

                for (const x of [w * 0.5 - 3.675, w * 0.5 - 7.129]) {
                    buildShopBay(builder, x, 0.191, 1.822, 0.453, 2.373, {
                        n: 2,
                        id: 2,
                        frame: ink,
                        sill: 0.743,
                    });

                    lattice(builder, x, 2.039, 0.264, 1.806, 1.637, ink);
                    buildAirConditioner(builder, x + 1.596, 3.021, 0.202);
                }

                buildPharmacySign(builder, w * 0.5 - 0.937, 3.132, 0.262, 0.67, 0.67);
                addAddressPlate(builder, 'Ленина', '19', -w * 0.5 + 3.066, 2.888, 0.156);
            } else if (long) {
                const count = 4;

                for (let j = 0; j < count; j++) {
                    const x = ((j - 1.5) * w) / count;

                    buildElevation(builder, {
                        ...below,
                        w: w / count,
                        x,
                        n: 5,
                        seed: seed + j * 0.196,
                    });

                    buildEntrance(builder, x, 0.173, 0.027, {
                        color: 0xc6_aa_84,
                        door: j % 2 ? 0x4c_47_49 : 0x49_32_2b,
                        index: j + 1 + (k === 1 ? 4 : 0),
                    });

                    box(metal, brown, x, 3.124, 1.05, 4.358, 0.162, 2.166, 0, 0.082);
                }
            } else {
                buildElevation(builder, {...below, color: k === 3 ? white : facade});

                if (k === 3) {
                    for (let j = 0; j < n; j++) {
                        lattice(
                            builder,
                            w * ((j + 0.5) / n - 0.5),
                            2.059,
                            0.14,
                            1.751,
                            1.934,
                            white,
                            true,
                        );
                    }
                }
            }

            for (const s of [-1, 1]) {
                buildRainPipe(builder, s * (w * 0.5 - 0.356), top, 0.152);
            }

            if (street || k === 3) {
                box(metal, 0x8f_8e_89, 0, level - 0.052, 0.164, w + 0.314, 0.147, 0.482);
            }
        },
        0x74_74_70,
    );

    for (const [x, z, n, side] of [
        [-34, 6.3, 6, 0],
        [5.3, -33.5, 6, 1],
    ]) {
        for (let i = 0; i < n; i++) {
            const dx = (i - 2.5) * 11.76,
                u = x + side * dx,
                v = z + (1 - side) * dx;

            box(builder.brick, brick, u, top + 0.716, v, 1.168, 1.636, 0.861);
            box(metal, ink, u, top + 1.599, v, 1.524, 0.134, 1.287);
            box(metal, 0xb8_b1_a3, u, top + 1.703, v, 1.603, 0.095, 1.359);
        }
    }
};

export const buildGagarina15CornerHouse = (builder, building) => {
    const {box, metal} = builder;

    const base = 0.665,
        h = 2.963,
        top = base + h * 4 + 0.498;

    buildArcadeShell(builder, corners(building, builder.f), top, limestone, (k, w) => {
        const long = w > 44,
            seed = building.seed + 0.173 * k;

        let n;

        if (long) {
            n = Math.round(w / 3.948);
        } else {
            n = k === 5 ? 2 : 4;
        }

        buildElevation(builder, {
            w,
            n,
            base: base + h,
            h,
            rows: 3,
            z: 0.086,
            color: 0xb8_96_7f,
            seed,
            tile: wallFinish.silicate,
            width: 1.515,
        });

        buildElevation(builder, {
            w,
            n,
            base,
            h,
            z: 0.092,
            color: 0xda_a7_a2,
            seed,
            tile: wallFinish.stucco,
            width: 1.549,
        });

        buildElevation(builder, {
            w,
            n,
            base: top - 0.5,
            h: 0.481,
            z: 0.095,
            color: 0xd0_b1_99,
            tile: wallFinish.silicate,
            width: 0,
        });

        box(builder.matte, 0xe6_d6_c6, 0, 0.147, 0.07, w, 1.122, 0.151);
        box(builder.matte, 0x95_74_69, 0, base + h - 0.076, 0.109, w, 0.156, 0.284);

        for (let i = 0; i < n; i++) {
            lattice(builder, w * ((i + 0.5) / n - 0.5), 2.124, 0.142, 1.551, 1.584, brown, true);
        }

        if (k === 4) {
            for (const x of [-17, 0.789, 17.521]) {
                buildEntrance(builder, x, 0.147, 0.031, {
                    door: brown,
                    color: 0xcf_9d_91,
                    index: 2 + Math.round(x / 17),
                });
            }
        }

        if (k === 0) {
            const x = 3.147;
            buildShutter(builder, x, 0.234, 1.325, 0.432, 2.287, 0x34_25_24);
            buildStoop(builder, x, 0.243, 2.328, 0.425, 3, 0.173, 1.089, true);
            box(metal, 0xa9_34_32, x, 2.864, 0.812, 2.595, 0.178, 1.638, 0, 0.135);
        }

        if (k === 2) {
            addAddressPlate(builder, 'Гагарина', '15/9', w * 0.5 - 2.387, 2.891, 0.203);

            for (let i = 1; i < n; i += 4) {
                for (let j = 1; j < 4; j++) {
                    const x = w * ((i + 0.5) / n - 0.5);
                    const f = (i + 3 * j) % 7;

                    builder.pose(x, base + h * j, 0.149, 0, () => {
                        let balconyType;

                        if (f < 4) {
                            balconyType = 3;
                        } else {
                            balconyType = f > 5 ? 1 : 0;
                        }

                        return buildLowRiseBalcony(builder, 2.753, h, balconyType, f / 7, false);
                    });
                }
            }
        }

        buildRainPipe(builder, -w * 0.5 + 0.317, top, 0.152);
    });

    builder.pose(0, 0, -4.149, 0, () =>
        buildHippedRoof(builder, 67.92, 12.41, top, {
            hip: 5.988,
            lift: 1.769,
            tint: 0x77_7a_76,
            flues: 8,
        }),
    );

    builder.pose(-27.68, 0, 3.957, half, () =>
        buildHippedRoof(builder, 12.267, 12.342, top + 0.072, {
            hip: 5.361,
            lift: 1.566,
            tint: 0x75_77_70,
            flues: 2,
        }),
    );
};
