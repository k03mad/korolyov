import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildLowRiseBalcony,
    buildHippedRoof,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerCurtainWall,
    buildRoofLedge,
    buildFireBalconies,
} from '../../../../city/architecture/tower-cladding.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildPyaterochkaLogo} from '../suvorova/pyaterochka.js';

const {PI} = Math;
const half = PI * 0.5;
const steel = 0xbb_bb_bd;
const white = 0xf5_f2_e7;
const cream = 0xe1_cf_ab;
const iron = 0x32_36_40;
const sky = 0x40_7b_bc;
const blue = 0x21_53_91;
const tango = 0xf0_98_15;
const red = 0xb7_41_28;
const plum = 0xae_2b_39;
const bronze = 0x70_41_32;

const podium = [
    [46.6, 11.8],
    [46.69, 17.54],
    [31.84, 17.46],
    [31.85, 15.34],
    [22.06, 15.37],
    [21.97, 11.75],
    [7.13, 11.77],
    [7.18, 5.51],
    [2.03, 5.51],
    [2.05, 7.12],
    [-5.61, 7.16],
    [-5.64, 9.19],
    [-11.79, 9.22],
    [-10.97, 15.17],
    [-41.71, 19.19],
    [-46.69, -19.19],
    [46.58, -19.19],
];

const duplex = [
    [4.25, 28.87],
    [4.3, 20.07],
    [-7.2, 20.04],
    [-7.22, 17.34],
    [-20.54, 13.21],
    [-20.48, 4.71],
    [-23.59, 4.72],
    [-23.55, -7.88],
    [-20.55, -7.79],
    [-20.51, -18.19],
    [-10.23, -22.25],
    [-10.24, -24.35],
    [-2.24, -24.29],
    [-2.17, -28.89],
    [16.23, -28.89],
    [19.03, -28.81],
    [19, -15.91],
    [19.2, -15.71],
    [21.53, -11.02],
    [23.06, -6.13],
    [23.59, -0.93],
    [23.21, 4.27],
    [21.94, 9.18],
    [19.77, 13.89],
    [18.87, 15.19],
    [18.95, 28.89],
];

// a long red and ivory slab stands on the blue trading arcade, offset to the west
const pioneerFifteen = (builder, building) => {
    const w = 86.851;
    const d = 19.391;
    const base = 10.247;
    const height = building.height - base - 0.733;
    const h = height / 23;

    builder.pose(0.499, 0, -7.928, 0, () => {
        for (const s of [-1, 1]) {
            const inward = s === 1;

            builder.pose(0, 0, s * d * 0.5, inward ? 0 : PI, () => {
                for (let i = 0; i < 13; i++) {
                    const step = w / 13;
                    const x = (i - 6) * step;
                    const seed = building.seed + i * 0.387 + s * 0.71;

                    if (i % 3 === 0) {
                        if (inward && (i === 3 || i === 9)) {
                            buildFireBalconies(
                                builder,
                                x,
                                0,
                                step,
                                1.492,
                                base,
                                h,
                                23,
                                red,
                                plum,
                                seed,
                            );

                            continue;
                        }

                        buildElevation(builder, {
                            w: step,
                            x,
                            base,
                            h,
                            rows: 23,
                            n: 2,
                            width: 1.291,
                            height: 1.476,
                            tile: wallFinish.render,
                            kind: wallStyle.porcelain,
                            color: plum,
                            seed,
                        });

                        for (let j = 0; j < 20; j += 5) {
                            buildAirConditioner(builder, x + 0.523, base + (j + 0.871) * h, 0.093);
                        }

                        continue;
                    }

                    buildElevation(builder, {
                        w: step,
                        x,
                        base,
                        h,
                        n: 2,
                        rows: 23,
                        width: 1.561,
                        height: 1.679,
                        tile: wallFinish.whitewash,
                        color: cream,
                        seed,
                    });

                    const bay = i % 3 === 1;

                    buildTowerCurtainWall(
                        builder,
                        x + (bay ? -0.44 : 1.638),
                        0.929,
                        bay ? 5.816 : 3.202,
                        0.934,
                        base,
                        h,
                        23,
                        {
                            n: bay ? 6 : 3,
                            cut: 0.537,
                            rail: bronze,
                            tones: [[23, 0x6b_39_30]],
                            unit: 3,
                            seed,
                        },
                    );
                }
            });

            builder.pose(s * w * 0.5, 0, 0, -half * s, () => {
                buildElevation(builder, {
                    w: d,
                    base,
                    h,
                    n: 5,
                    rows: 23,
                    width: 1.621,
                    height: 1.569,
                    tile: wallFinish.render,
                    kind: wallStyle.porcelain,
                    color: s === 1 ? cream : 0x50_70_9a,
                    seed: building.seed,
                });

                for (const t of [-1, 1]) {
                    buildTowerCurtainWall(builder, 6.661 * t, 0.856, 5.989, 0.866, base, h, 23, {
                        n: 6,
                        cut: 0.441,
                        rail: bronze,
                        tones: [[23, bronze]],
                        seed: s * 0.18 + t * 0.211,
                    });
                }
            });

            buildRoofLedge(
                builder,
                19 * s - 5.73,
                19 * s + 5.73,
                -5.538,
                4.816,
                building.height,
                2.411,
                plum,
            );
        }

        buildRoofLedge(
            builder,
            -w * 0.5,
            w * 0.5,
            -d * 0.5,
            d * 0.5,
            building.height - 0.837,
            0.767,
            0xc0_ad_95,
        );
    });
};

const oriel = (builder, x, z, w, lo, hi, colour, depth = 1.069) => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        box(
            metal,
            colour,
            x + s * (w * 0.5 - 0.433),
            (lo + hi) * 0.5,
            z + depth * 0.5,
            0.894,
            hi - lo,
            depth + 0.2,
        );

        box(
            metal,
            colour,
            x,
            s > 0 ? hi - 0.415 : lo + 0.415,
            z + depth * 0.5,
            w,
            0.834,
            depth + 0.232,
        );
    }

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5 + 0.899, z + depth - 0.079],
            [x + w * 0.5 - 0.899, z + depth - 0.079],
        ],
        lo + 0.803,
        hi - 0.803,
        {step: 1.672, rows: 2, unit: 3, tint: steel, blue: true},
    );
};

const pillarSign = (builder, x, y, z, size) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            for (const [u, v, w, h, c] of [
                [-0.533, 0.033, 0.443, 0.7, tango],
                [-0.215, 0.201, 0.643, 0.979, tango],
                [0.536, -0.202, 0.427, 0.82, red],
            ]) {
                builder.box(builder.metal, iron, u, v, 0, w + 0.074, h + 0.068, 0.083);
                builder.box(builder.lamp, builder.light(c), u, v, 0.067, w, h, 0.119);
            }

            builder.box(builder.lamp, builder.light(white), 0.145, 0, 0.079, 0.127, 1.013, 0.111);
        },
        size,
    );
};

const avenue = (builder, w, y) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.05, w, y, 10.38, sky, 1.462, 1.089, blue);

    buildShopBay(builder, -11.498, 0.159, 15.426, y + 0.277, 3.985, {
        n: 8,
        frame: steel,
        id: 8,
        sill: 0.396,
    });

    buildGlassRibbon(
        builder,
        [
            [-19.218, 0.183],
            [-4.079, 0.183],
        ],
        4.319,
        8.656,
        {step: 1.538, tint: steel, rows: 2, blue: true},
    );

    box(metal, red, 6.776, 1.716, 0.222, 22.706, 5.177, 0.369);
    oriel(builder, 7.491, 0.331, 22.559, 3.675, 10.811, sky, 0.871);

    buildShopBay(builder, 2.426, 0.459, 5.284, y + 0.624, 3.214, {
        n: 4,
        door: 1,
        leaves: 2,
        frame: iron,
        id: 16,
        sill: 0.115,
    });

    buildShopBay(builder, 10.827, 0.451, 5.38, y + 0.624, 3.334, {
        n: 4,
        door: 1,
        leaves: 2,
        frame: steel,
        id: 6,
        sill: 0.081,
    });

    buildShopBay(builder, -5.455, 0.291, 6.703, y + 0.624, 3.492, {n: 5, frame: steel, id: 14});

    buildChannelLetters(
        builder,
        'Пятёрочка',
        4.538,
        4.071,
        1.311,
        4.982,
        0.473,
        0xe3_36_23,
        white,
        0.049,
    );

    buildPyaterochkaLogo(builder, 1.503, 4.058, 1.373, 1.114);
    buildChannelLetters(builder, 'АГЕНТСТВО', 3.31, 10.467, 1.309, 6.222, 0.569, white);
    buildChannelLetters(builder, 'НЕДВИЖИМОСТИ', 12.042, 10.471, 1.309, 8.831, 0.569, white);

    buildChannelLetters(
        builder,
        'ТОРГОВО-РАЗВЛЕКАТЕЛЬНЫЙ',
        -3.579,
        11.161,
        0.233,
        21.529,
        0.816,
        white,
    );

    pillarSign(builder, -15.673, 11.414, 0.232, 1.239);

    for (let i = 0; i < 10; i++) {
        box(metal, iron, -15.753 + i * 2.502, 10.716, 0.124, 0.091, 1.643, 0.092);
    }

    const y1 = y + 0.624;
    buildStoop(builder, 6.593, 0.42, 15.346, y1, 4, 0.161, 1.392);
    const t = -7.125;
    box(builder.granite, steel, t, y1 - 0.548, 1.26, 12.284, 0.519, 1.562, 0, 0, 0.052);

    for (const v of [0.55, 1.948]) {
        buildShopRails(builder, -13.261, -0.986, y - 0.006, y1, v, steel, 9);
    }

    buildEntryLights(builder, 5.66, 3.609, 1.119, 18.085, 6);
    builder.panel(builder.letters('ОФИСЫ'), white, 10.96, 2.922, 0.661, 2.354, 0.311);
};

export const buildPionerskaya15Block1 = (builder, building) => {
    const sign = buildStoreStrips(builder, 'office-centre', [
        ['КОМИЛЬФО', '483d38', 'f0e2d4', 'САЛОН КРАСОТЫ'],
        ['ОФИСЫ', '394a5d', 'ffffff'],
        'ozon',
    ]);

    buildArcadeShell(builder, podium, 10.237, cream, (i, w, y) => {
        if (i === 14) {
            return avenue(builder, w, y);
        }

        if (i === 15) {
            buildCladding(builder, 0, 0.064, w, y + 0.144, 10.311, sky, 1.557, 1.061, blue);

            buildGlassRibbon(
                builder,
                [
                    [-w * 0.5, 0.217],
                    [w * 0.5, 0.217],
                ],
                0.371,
                8.431,
                {step: 1.722, tint: steel, rows: 3, blue: true},
            );

            for (const x of [-36.772, 11.931]) {
                builder.box(builder.metal, red, x, 1.612, 0.286, 10.799, 5.128, 0.33);
                oriel(builder, x, 0.413, 11.128, 3.302, 10.446, tango, 1.531);
                buildCargoDoor(builder, x, 0.459, 2.024, y + 0.169, 2.477, bronze, false);
            }

            buildChannelLetters(
                builder,
                'ОФИСНЫЙ ЦЕНТР',
                -8.379,
                9.287,
                0.367,
                21.213,
                1.14,
                0xf7_7a_28,
            );

            pillarSign(builder, -21.89, 9.201, 0.41, 1.773);

            buildShopBay(builder, -0.966, 0.326, 5.719, y + 0.308, 3.357, {
                n: 4,
                id: 7,
                door: 1,
                leaves: 2,
                frame: steel,
                sill: 0.227,
            });

            sign(0, -1.078, 3.876, 0.437, 6.686, 0.987);
            buildStoop(builder, -0.996, 0.421, 4.707, y + 0.313);
            return;
        }

        if (i === 13) {
            buildCladding(builder, 0, 0.031, w, -1, 10.465, red);
            oriel(builder, -4.515, 0.16, 12.013, 3.867, 10.211, sky, 0.559);
            return;
        }

        if (w > 6) {
            buildCladding(builder, 0, 0.021, w, -0.856, 10.34, 0xbd_a3_87);

            buildGlassRibbon(
                builder,
                [
                    [-w * 0.45, 0.129],
                    [w * 0.45, 0.129],
                ],
                6.28,
                8.439,
                {rows: 1, tint: bronze, step: 1.91},
            );

            buildShopBay(builder, 0.154, 0.172, 4.283, y + 0.271, 2.321, {
                n: 4,
                door: 0,
                id: 6,
                sill: 0.227,
            });

            buildStoop(builder, -0.739, 0.233, 2.922, y + 0.279);

            if (i === 5 || i === 1) {
                sign(i === 5 ? 2 : 1, 0, y + 3.217, 0.21, 4.31, 0.681);
            }
        }
    });

    pioneerFifteen(builder, building);
};

// the suspended blue connector is pierced on the two short faces of the drive
export const buildPionerskaya15Block2 = builder => {
    const {box, metal} = builder,
        top = 15.441;

    const rim = duplex;
    buildGlassRoof(builder, rim, top, 0.257, iron, 0x79_79_77);

    for (const [i, [x, z]] of rim.entries()) {
        const [u, v] = rim[(i + 1) % rim.length];
        const len = Math.hypot(u - x, v - z);
        const a = Math.atan2(z - v, x - u);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, a, () => {
            const y = builder.ground(0, 0);
            const gate = i === 0 || i === 24;
            const curved = i >= 17 && i <= 23;
            const lo = gate ? 4.296 : -0.97;

            box(
                builder.matte,
                curved ? red : cream,
                0,
                (top + lo) * 0.5,
                -0.136,
                len + 0.022,
                top - lo,
                0.253,
            );

            if (gate) {
                buildCladding(builder, 0, 0.026, len, 4.29, top, blue);

                if (i === 24) {
                    oriel(builder, 0, 0.231, len, 4.417, 11.115, tango, 1.067);

                    buildChannelLetters(
                        builder,
                        'АПТЕКА',
                        -3.418,
                        10.664,
                        1.414,
                        4.811,
                        0.694,
                        white,
                    );

                    buildChannelLetters(
                        builder,
                        'ГОРЗДРАВ',
                        3.366,
                        10.673,
                        1.414,
                        5.737,
                        0.69,
                        white,
                    );

                    box(
                        builder.lamp,
                        builder.light(0x39_84_4c),
                        -0.221,
                        10.609,
                        1.502,
                        0.969,
                        0.361,
                        0.186,
                    );

                    box(
                        builder.lamp,
                        builder.light(0x39_84_4c),
                        -0.221,
                        10.609,
                        1.502,
                        0.349,
                        0.969,
                        0.185,
                    );

                    buildShopBay(builder, -5.263, 0.227, 2.833, y + 0.197, 3.534, {
                        n: 3,
                        door: 1,
                        frame: steel,
                        sill: 0.169,
                        id: 4,
                    });

                    buildStoop(builder, -5.256, 0.251, 2.454, y + 0.197, 2, 0.128);

                    buildShopBay(builder, 4.198, 0.221, 4.806, y + 0.204, 3.786, {
                        n: 4,
                        frame: steel,
                        sill: 0.247,
                        id: 4,
                    });
                } else {
                    buildShopBay(builder, 0, 0.172, 3.546, 5.132, 8.666, {
                        frame: steel,
                        n: 3,
                        transom: 4.152,
                        id: 6,
                    });
                }

                const r = i === 0 ? 3.441 : 5.229;
                const l = i === 0 ? 0.025 : 3.138;

                for (const [s, w] of [
                    [-1, l],
                    [1, r],
                ]) {
                    box(
                        builder.matte,
                        red,
                        s * (len - w) * 0.5,
                        1.71,
                        0.077,
                        w + 0.027,
                        5.201,
                        0.246,
                    );
                }

                return;
            }

            if (curved) {
                const w = i === 20 ? len : len + 0.028;

                buildShopBay(builder, 0, 0.081, w - 0.169, y + 0.761, 3.864, {
                    n: 3,
                    door: i === 20 ? 1 : -1,
                    frame: iron,
                    id: 6,
                    tint: 0x82_9c_aa,
                });

                for (const s of [-1, 1]) {
                    box(metal, red, s * len * 0.481, 2.117, 0.18, 0.268, 4.965, 0.381);
                }

                if (i === 20) {
                    buildChannelLetters(builder, 'DUPLEX', 0, 4.108, 0.446, 4.619, 0.732, white);
                    buildStoop(builder, 0, 0.197, 5.449, y + 0.761, 5, 0.159, 1.541);
                    buildEntryLights(builder, 0, 4.644, 0.766, 5.076, 3);
                }

                return;
            }

            const back = i < 13;
            const tall = i === 15;

            let claddingColor;

            if (tall) {
                claddingColor = red;
            } else {
                claddingColor = back ? 0xb8_84_52 : blue;
            }

            buildCladding(builder, 0, 0.036, len, -0.849, top, claddingColor);

            if (tall) {
                oriel(builder, 0, 0.231, len, 4.315, 11.115, tango, 1.067);

                buildShopBay(builder, 1.234, 0.184, 5.392, y + 0.36, 3.677, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    frame: iron,
                    id: 5,
                });

                buildStoop(builder, 1.258, 0.296, 4.713, y + 0.369, 3);

                buildChannelLetters(
                    builder,
                    'WILDBERRIES',
                    0,
                    10.668,
                    1.414,
                    7.144,
                    0.675,
                    0xde_4a_81,
                    iron,
                    0.06,
                );

                builder.panel(
                    builder.letters('DUPLEX'),
                    builder.light(white),
                    1.265,
                    3.54,
                    0.497,
                    3.825,
                    0.54,
                );

                return;
            }

            if (len > 5.881 && i !== 25) {
                if (i === 13) {
                    for (let j = 0; j < 3; j++) {
                        buildGlassRibbon(
                            builder,
                            [
                                [-len * 0.44, 0.214],
                                [len * 0.44, 0.214],
                            ],
                            2.386 + j * 4.238,
                            4.378 + j * 4.238,
                            {rows: 1, n: 9, tint: steel},
                        );
                    }
                } else {
                    for (let j = 0; j < 2; j++) {
                        buildGlassRibbon(
                            builder,
                            [
                                [-len * 0.391, 0.206],
                                [len * 0.391, 0.206],
                            ],
                            6.04 + j * 4.141,
                            7.063 + j * 4.141,
                            {rows: 1, n: 4, tint: bronze},
                        );
                    }

                    if (i !== 1) {
                        buildCargoDoor(builder, 0, 0.132, 2.479, y + 0.068, 2.779, bronze, false);
                    }
                }
            }
        });
    }

    const front = rim.slice(17, 25).map(([x, z]) => [x + 1.031, z]);
    front.reverse();

    buildGlassRibbon(builder, front, 4.83, 12.882, {
        blue: true,
        step: 1.476,
        tint: 0x82_a1_c8,
        unit: 3,
        recess: 0.084,
        rows: 3,
    });

    for (let i = 1; i < front.length; i++) {
        const [x, z] = front[i - 1],
            [u, v] = front[i];

        box(
            metal,
            0x24_55_92,
            (x + u) * 0.5 - 0.43,
            14.086,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z) + 0.201,
            2.671,
            1.108,
            Math.atan2(v - z, u - x),
        );

        for (const y of [4.834, top - 0.079]) {
            box(
                metal,
                blue,
                (x + u) * 0.5 - 0.566,
                y,
                (z + v) * 0.5,
                Math.hypot(u - x, v - z) + 0.137,
                0.422,
                1.292,
                Math.atan2(v - z, u - x),
            );
        }
    }

    builder.pose(23.563, 0, 7.348, -1.16, () => {
        buildChannelLetters(builder, 'DUPLEX', 0, 14.272, 0.675, 9.583, 1.135, white);
    });

    buildRoofLedge(builder, -6.804, 5.563, -9.991, 12.41, top + 0.066, 2.178, 0x64_67_64);
};

// the small ochre building opposite the glass gym predates both towers
export const buildPionerskaya17 = (builder, building) => {
    const {w} = building;
    const d = building.l;
    const base = 0.672;
    const h = 3.045;
    const top = base + h * 3;
    const {box, metal} = builder;

    buildHippedRoof(builder, w, d, top + 0.276, {
        hip: 4.71,
        lift: 1.591,
        tint: 0x57_53_4a,
        flues: 5,
    });

    for (const s of [-1, 1]) {
        for (const end of [false, true]) {
            const len = end ? d : w;

            let rotation;

            if (end) {
                rotation = -s * half;
            } else {
                rotation = s === 1 ? 0 : PI;
            }

            builder.pose(end ? s * w * 0.5 : 0, 0, end ? 0 : s * d * 0.5, rotation, () => {
                buildElevation(builder, {
                    w: len,
                    base,
                    h,
                    rows: 3,
                    n: end ? 3 : 18,
                    width: 1.644,
                    height: 1.738,
                    color: 0xdf_a6_69,
                    tile: wallFinish.weathered,
                    kind: wallStyle.flat,
                    seed: building.seed + 0.181 * s,
                });

                box(builder.matte, 0x76_51_3d, 0, -0.076, 0, len + 0.024, 1.496, 0.259);
                box(builder.matte, 0x84_5d_43, 0, 0.672, 0.027, len + 0.084, 0.136, 0.284);

                box(builder.matte, 0xdd_a6_6e, 0, top + 0.061, 0.012, len + 0.073, 0.366, 0.269);

                for (const y of [base + h - 0.122, top - 0.172]) {
                    box(builder.matte, 0x96_74_46, 0, y, 0.034, len + 0.156, 0.118, 0.296);
                }

                if (end) {
                    return;
                }

                const step = w / 18;

                for (const x of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) {
                    for (let i = 1; i <= 2; i++) {
                        builder.pose(x * step, base + i * h, 0.117, 0, () => {
                            buildLowRiseBalcony(
                                builder,
                                2.788,
                                h,
                                Math.cos(x * 7.991 + i * 3.976 + s) > 0.646 ? 0 : 3,
                                0.38 + 0.351 * Math.sin(x * 11),
                                false,
                            );
                        });
                    }
                }

                for (const u of [-8, -3, 3, 8]) {
                    buildRainPipe(builder, u * step, top + 0.13);
                }

                if (s > 0) {
                    return;
                }

                for (const u of [-6.5, -0.5, 5.5]) {
                    const x = step * u,
                        y = builder.ground(x, 0.818) + 0.218;

                    box(builder.matte, 0xd8_b3_8a, x, 1.503, 0.139, 2.855, 3.376, 0.318);
                    box(metal, 0x73_24_22, x, y + 1.173, 0.336, 1.576, 2.346, 0.147);
                    box(metal, 0x91_29_2b, x - 0.312, y + 1.135, 0.425, 0.878, 2.249, 0.055);
                    box(metal, steel, x + 0.048, y + 1.071, 0.512, 0.041, 0.217, 0.138);

                    builder.panel(
                        builder.letters(`ПОДЪЕЗД ${1 + (u + 6.5) / 6}`),
                        cream,
                        x,
                        2.79,
                        0.335,
                        1.071,
                        0.167,
                    );

                    buildStoop(builder, x, 0.092, 2.262, y, 2, 0.122);

                    for (const v of [-1.144, 1.144]) {
                        box(builder.matte, cream, x + v, 1.478, 0.287, 0.282, 3.133, 0.66);
                    }

                    box(builder.matte, 0xe1_c4_8f, x, 3.079, 0.551, 3.154, 0.213, 1.426);
                    box(metal, 0x80_67_58, x, 3.241, 0.544, 3.31, 0.119, 1.523);
                    buildEntryLights(builder, x, 2.964, 0.751, 1.611, 1);
                }

                addAddressPlate(builder, 'Пионерская', '17', w * 0.5 - 2.332, 2.96, 0.237);
            });
        }
    }

    buildConstructionFence(
        builder,
        [
            [-27.711, 8.981],
            [-25.818, 10.392],
            [20.458, 10.281],
            [27.717, 8.867],
        ],
        {tint: 0x63_9f_88, high: 2.186},
    );
};
