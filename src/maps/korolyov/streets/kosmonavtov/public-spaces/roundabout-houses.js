import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    buildCondenser,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';

import {buildKosmonavtov1Arcade, buildKosmonavtovMedicalCorner} from './roundabout-arcade.js';
import {kosmonavtov1ArcadePosition} from './roundabout-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const oat = 0xd4_bd_a9;
const brick = 0xb1_7b_65;
const ivory = 0xe6_e1_d8;
const pearl = 0xf1_ef_e4;
const tan = 0xca_b7_9f;
const white = pearl;
const plum = 0x4b_32_30;
const smoke = 0x65_5f_57;
const tin = 0x8e_8d_8a;
const blue = 0x34_54_77;
const flint = 0x62_5e_60;
const lo = 4.261;
const h = 3.046;
const rows = 13;
const cap = lo + rows * h;

// bays measured in metres across a section, from the left corner to the next party wall
const tiled = (builder, x, w, z, seed, color, width, n = 1, stair = false) => {
    const high = cap + (z > 0.312 ? 0.796 : 0.295);

    if (z > 0.151) {
        builder.box(builder.matte, color, x, (lo + high) * 0.5, z * 0.436, w, high - lo, z * 1.089);
    }

    buildElevation(builder, {
        w,
        x,
        z,
        base: lo,
        h,
        rows,
        n,
        width,
        height: stair ? 2.54 : 1.647,
        kind: stair ? wallStyle.shaft : wallStyle.panel,
        tile: wallFinish.tile,
        color,
        seed,
    });

    if (width > 0 && !stair) {
        for (let i = 0; i < rows; i++) {
            const r = Math.sin(seed * 41.76 + i * 1.63);

            if (r < 0.85) {
                continue;
            }

            const u = x + Math.sin(i + seed) * (w * 0.5 - 0.537);
            buildCondenser(builder, u, lo + h * i + 0.545, z + 0.043, u > x ? 1 : -1);
        }
    }

    builder.box(
        builder.matte,
        color,
        x,
        cap + (high - cap) * 0.5,
        z - 0.054,
        w + 0.038,
        high - cap,
        0.179,
    );

    builder.box(builder.metal, smoke, x, high, z - 0.039, w + 0.125, 0.105, 0.281);
};

const tallGlass = (builder, x, w, z) => {
    buildElevation(builder, {
        w: w - 0.182,
        x,
        z: z + 0.053,
        base: lo,
        h,
        rows,
        n: 1,
        width: w - 0.337,
        height: 2.536,
        kind: wallStyle.shaft,
        tile: wallFinish.metal,
        color: 0xbb_bd_be,
        seed: x,
    });

    for (const s of sides) {
        builder.box(
            builder.metal,
            tin,
            x + s * (w * 0.5 - 0.113),
            (lo + cap) * 0.5,
            z + 0.091,
            0.084,
            cap - lo,
            0.139,
        );
    }
};

const paletteWall = (builder, w, parts, seed) => {
    const scale = w / parts.reduce((s, d) => s + d[0], 0);
    let x = -w * 0.5;

    for (const [j, [span, color, width, n = 1, d = 0.089]] of parts.entries()) {
        const l = span * scale,
            u = x + l * 0.5;

        if (width === -2) {
            buildBalconies(builder, {
                x: u,
                z: 0.058,
                w: l - 0.167,
                n,
                base: lo,
                h,
                rows,
                depth: d,
                seed: seed + 0.53 * j,
                band: 0x95_84_77,
                color,
                kind: wallStyle.balcony,
                tile: wallFinish.chip,
            });
        } else {
            tiled(
                builder,
                u,
                l + 0.015,
                d,
                seed + j * 0.31,
                color,
                Math.max(0, width),
                n,
                width === -1,
            );

            if (width === -1) {
                tallGlass(builder, u, l, d);
            }

            if (d > 0.231) {
                for (const s of sides) {
                    builder.box(
                        builder.matte,
                        0xd1_c4_b8,
                        u + l * 0.5 * s,
                        (lo + cap) * 0.5,
                        d * 0.45,
                        0.072,
                        cap - lo,
                        d + 0.04,
                    );
                }
            }
        }

        x += l;
    }
};

const roof = (builder, x, z, a, seed) => {
    const {box, metal, matte} = builder;

    builder.pose(x, cap + 0.367, z, a, () => {
        box(matte, 0x94_89_7c, 0.14, 0.746, 0.091, 6.82, 1.937, 4.173);
        box(metal, smoke, 0.14, 1.799, 0.091, 7.144, 0.188, 4.483);
        box(metal, 0x55_50_44, 2.14, 0.795, 2.189, 1.233, 1.623, 0.064);

        for (const s of sides) {
            const k = s * (6.639 + seed * 0.513);
            box(matte, oat, k, 0.51, -1.842, 1.831, 1.366, 1.218);
            box(metal, smoke, k, 1.216, -1.842, 1.75, 0.194, 1.14);
            box(metal, tin, k, 1.414, -1.842, 2.101, 0.206, 1.369);
        }

        builder.level(314);
        const x0 = seed - 1.994;
        box(metal, flint, x0, 3.713, 0.631, 0.072, 4.341, 0.073);

        builder.line(
            metal,
            flint,
            [
                [x0 - 2.639, 1.891, 0.051],
                [x0, 4.816, 0.691],
                [x0 + 2.873, 1.835, -0.043],
            ],
            0.025,
            0.027,
        );

        for (let j = 0; j < 5; j++) {
            box(metal, tin, x0 + 0.3, 5.593 - 0.218 * j, 0.631, 0.893 + j * 0.28, 0.027, 0.039);
        }

        builder.level();
    });
};

const floorOne = (builder, w, seed, blind = false, color = tan) => {
    const n = Math.max(1, Math.floor(w / 3.421));

    buildElevation(builder, {
        w,
        n,
        base: 0.438,
        h: lo - 0.433,
        z: 0.049,
        width: blind ? 0 : Math.min(1.813, w - 0.93),
        height: 1.927,
        kind: wallStyle.panel,
        color,
        tile: wallFinish.tile,
        seed,
    });

    builder.box(builder.concrete, smoke, 0, -0.013, 0.064, w + 0.124, 0.882, 0.248);
    builder.box(builder.metal, 0x9a_8b_7b, 0, lo - 0.064, 0.044, w + 0.122, 0.137, 0.199);

    if (w > 12) {
        for (let i = 0; i < n; i++) {
            const x = w * ((i + 0.5) / n - 0.5);
            builder.box(builder.metal, 0x48_3e_38, x, 0.247, 0.194, 0.873, 0.285, 0.047);
        }
    }
};

const tricolor = builder => {
    builder.rod(builder.metal, 0xb8_ab_96, [0, 3.761, 0.992], [0, 4.427, 2.628], 0.059, 0.063, 7);
    builder.orb(builder.matte, 0xd2_a7_68, 0, 4.447, 2.648, 0.066, 0.082, 0.061);

    for (const [i, tint] of [0xf8_f8_ee, 0x20_47_99, 0xce_38_32].entries()) {
        const y = 4.382 - i * 0.251;

        const bands = [-0.247, 0].map(v =>
            Array.from({length: 11}, (_, j) => [
                j * 0.125,
                y + v - j * 0.049 + 0.053 * Math.sin(j * 0.789),
                2.602 + 0.132 * Math.sin(j * 0.827),
            ]),
        );

        builder.skin(builder.matte, tint, bands);
        builder.skin(builder.matte, tint, bands.toReversed());
    }
};

const cosmetology = (builder, left) => {
    const {box, metal, matte} = builder;

    builder.pose(left, 0, 0, 0, () => {
        box(matte, 0xe3_c2_b0, 3.371, 2.013, 0.407, 6.719, 4.413, 0.809);

        buildShopBay(builder, 2.108, 0.831, 3.828, 0.989, 2.363, {
            n: 3,
            id: 7,
            frame: white,
            sill: 0.106,
            tint: 0xd9_e4_e6,
        });

        box(metal, 0x30_27_28, 5.661, 1.441, 0.867, 1.579, 2.753, 0.22);
        box(metal, 0x76_4c_3d, 5.629, 1.463, 0.997, 1.354, 2.493, 0.03);
        box(metal, tin, 6.113, 1.298, 1.032, 0.043, 0.461, 0.052);
        box(metal, 0x54_3b_32, 6.61, 1.557, 0.881, 0.134, 0.351, 0.059);
        buildStoop(builder, 5.649, 0.849, 2.244, 0.143, 1, 0.143, 0.658);

        for (let i = 0; i < 15; i++) {
            const x = 4.506 + i * 0.162;
            const col = i % 2 ? 0xa5_a0_c9 : pearl;
            box(matte, col, x, 3.223, 1.297, 0.166, 0.077, 1.147, 0, 0.313);
            box(matte, col, x, 2.944, 1.822, 0.166, 0.265, 0.074);
        }

        for (const x of [8.276, 11.233]) {
            buildShopBay(builder, x, 0.166, 1.684, 1.039, 1.781, {
                n: 2,
                id: 2,
                sill: 0.222,
                frame: ivory,
            });
        }

        addAddressPlate(builder, 'Космонавтов', '3', 14.231, 3.24, 0.317);
        builder.pose(0.336, 0, 0.088, 0, () => tricolor(builder));
    });
};

const salon = (builder, y) => {
    const {box, metal, matte} = builder;

    builder.pose(0, y, 0, 0, () => {
        const x = -8.451;

        buildShopBay(builder, -12.952, 0.227, 4.754, 0.84, 2.923, {
            n: 5,
            id: 25,
            frame: ivory,
            sill: 0.301,
            transom: 2.246,
            tint: 0x8b_a9_d5,
        });

        buildShopBay(builder, x, 0.212, 2.413, 0.863, 2.947, {
            n: 3,
            id: 7,
            frame: white,
            door: 1,
            sill: 0,
            transom: 2.193,
        });

        buildStoop(builder, x, 0.149, 2.898, 0.866, 6, 0.145, 0.816, false);

        for (const s of sides) {
            box(matte, 0xb9_b4_a8, x + s * 1.531, 1.976, 0.869, 0.248, 4.244, 1.676);

            builder.rod(
                matte,
                0xdf_d5_c7,
                [x + s * 1.467, 0.021, 1.627],
                [x + s * 2.347, 4.395, 1.627],
                0.445,
                0.313,
            );
        }

        box(matte, 0xca_c1_b1, x, 4.016, 1.651, 4.819, 1.332, 0.351);
        box(metal, tin, x, 4.719, 1.662, 5.07, 0.141, 0.428);
        box(matte, 0xb6_ab_99, x, 3.734, 0.81, 4.819, 0.211, 1.724);
        buildEntryLights(builder, x, 3.241, 1.311, 2.189, 2);
        box(metal, blue, -3.246, 3.321, 0.187, 1.648, 2.197, 0.113);
        box(matte, white, -3.246, 3.321, 0.264, 1.382, 1.987, 0.081);

        for (const [w, innerHeight] of [
            [0.552, 0.175],
            [0.175, 0.552],
        ]) {
            box(metal, 0xbc_31_39, -3.246, 3.582, 0.311, w, innerHeight, 0.036);
        }

        builder.rod(metal, 0x49_50_8b, [-3.79, 2.473, 0.342], [-2.751, 3.147, 0.342], 0.105, 0.043);

        for (let j = 0; j < 7; j++) {
            const innerX = -5.016 + j * 0.419;

            builder.line(
                metal,
                tin,
                [
                    [innerX, 0, 0.751],
                    [innerX, 0.793, 1.027],
                    [innerX + 0.184, 0.793, 1.027],
                    [innerX + 0.184, 0, 0.751],
                ],
                0.039,
                0.044,
            );
        }

        buildShopBay(builder, 2.246, 0.112, 2.2, 0.226, 2.763, {
            n: 2,
            id: 3,
            frame: smoke,
            door: 1,
            transom: 2.128,
            sill: 0.02,
        });

        buildShopBay(builder, 6.653, 0.173, 5.231, 0.768, 2.116, {
            n: 4,
            id: 4,
            frame: plum,
            sill: 0.013,
            transom: 1.847,
        });

        box(metal, tin, 2.205, 3.212, 0.968, 3.566, 0.346, 1.87);
        box(metal, 0x9d_31_64, 2.205, 3.446, 1.937, 3.696, 0.754, 0.125);
        builder.panel(builder.letters('НОГТИ ЛЮКС'), white, 2.205, 3.551, 2.012, 3.374, 0.358);
        builder.panel(builder.letters('СТУДИЯ МАНИКЮРА'), white, 2.205, 3.248, 2.012, 2.597, 0.123);
        box(metal, plum, 7.216, 3.174, 0.229, 5.758, 0.562, 0.173);

        builder.panel(
            builder.letters('ПАРИКМАХЕРСКАЯ'),
            0xe7_c1_66,
            7.216,
            3.214,
            0.325,
            5.469,
            0.339,
        );

        buildShopBay(builder, 11.351, 0.174, 1.613, 0.312, 2.737, {
            n: 2,
            id: 1,
            door: 0,
            frame: plum,
            sill: 0,
            transom: 2.19,
        });

        buildStoop(builder, 11.372, 0.122, 2.016, 0.303, 2);
        addAddressPlate(builder, 'Космонавтов', '3А', 14.173, 3.074, 0.243);
    });
};

const endFace = (builder, w, seed, rust) => {
    const col = rust ? brick : tan;

    paletteWall(
        builder,
        w,
        [
            [w * 0.43, col, 0],
            [1.834, ivory, -1],
            [w * 0.43, col, 0],
        ],
        seed,
    );

    builder.box(builder.metal, 0xa6_9b_8c, 0, 2.119, 0.126, 1.807, 4.036, 0.102);

    for (let i = 0; i < 2; i++) {
        buildShopBay(builder, 0, 0.184, 1.388, 0.529 + i * 1.861, 1.697, {
            id: 7,
            n: 1,
            sill: 0.062,
            frame: ivory,
        });
    }
};

export const buildKosmonavtov1 = (builder, building) => {
    const loop = corners(building, builder.f);
    const [a, c, d, e] = [4, 5, 6, 7].map(i => loop[i]);

    buildArcadeShell(builder, [a, c, d, e], cap + 0.324, oat, (i, w, y) => {
        const seed = building.seed * 111 + i;
        floorOne(builder, w, seed, i !== 0);

        if (i === 2) {
            paletteWall(
                builder,
                w,
                [
                    [6.8, oat, 1.917, 2, 0.156],
                    [7.5, brick, 0, 1, 0.136],
                    [7.25, oat, 1.977, 2, 0.667],
                    [3.52, tan, -2, 1, 0.579],
                    [5.083, oat, 2.316, 1, 0.711],
                    [2.745, tan, 1.749],
                    [2.132, ivory, -1],
                    [3.736, oat, 0],
                    [2.129, ivory, -1],
                    [6.774, oat, 1.921, 2, 0.448],
                ],
                seed,
            );

            buildKosmonavtovMedicalCorner(builder, w, y);
        } else if (i === 0) {
            const step = w / 2;

            for (const s of sides) {
                builder.pose(step * 0.5 * s, 0, 0, 0, () => {
                    paletteWall(
                        builder,
                        step,
                        [
                            [7.55, oat, 1.917, 2, 0.411],
                            [3.58, tan, 1.778],
                            [6.884, 0x9d_80_6f, -2, 2, 0.811],
                            [3.164, oat, 1.467],
                        ],
                        seed + s,
                    );
                });
            }

            buildEntrance(builder, -10.318, 0.134, y, {index: 1, color: tan, door: 0x68_42_3a});
        } else {
            endFace(builder, w, seed, i === 3);
        }

        if (w > 14) {
            for (const s of sides) {
                buildRainPipe(builder, s * (w * 0.5 - 0.447), cap, 0.235);
            }
        }
    });

    roof(builder, -11.28, -10.777, 0, 1);
    roof(builder, 10.972, -10.939, PI, 2);
    const [x, z, t] = kosmonavtov1ArcadePosition;

    builder.pose(x, 0, z, t, () => {
        builder.box(builder.matte, tan, 3.823, 23.917, -7.057, 8.388, 39.984, 13.101);
        builder.box(builder.matte, 0x95_65_57, 3.232, 1.793, -7.431, 8.521, 4.36, 11.948);
        builder.box(builder.matte, smoke, 3.823, 43.941, -7.057, 8.607, 0.186, 13.407);

        builder.pose(3.841, 0, -0.483, 0, () => {
            paletteWall(
                builder,
                8.311,
                [
                    [4.162, oat, 2.417],
                    [4.17, oat, 1.567],
                ],
                building.seed + 3.16,
            );
        });

        builder.pose(-0.384, 0, -7.046, PI * 0.5, () => {
            paletteWall(
                builder,
                13.097,
                [
                    [7.157, oat, 1.822, 2, 0.277],
                    [5.94, brick, 0],
                ],
                building.seed + 0.26,
            );
        });

        builder.pose(7.984, 0, -2.962, -PI * 0.5, () => {
            tiled(builder, 0, 5.212, 0.071, 7.16, brick, 0);
        });
    });

    buildKosmonavtov1Arcade(builder);
};

export const buildKosmonavtov3a = (builder, building) => {
    const pts = corners(building, builder.f);

    buildArcadeShell(builder, pts, cap + 0.33, oat, (i, w, y) => {
        const seed = building.seed * 143 + i;
        floorOne(builder, w, seed, i !== 11);

        if (i === 5) {
            paletteWall(
                builder,
                w,
                [
                    [2.723, 0xb2_85_74, -2, 1, 0.59],
                    [7.191, oat, 1.963, 2, 0.852],
                    [2.876, tan, 1.665],
                    [2.267, ivory, -1],
                    [3.274, oat, 0],
                    [2.278, ivory, -1],
                    [3.137, oat, 1.749],
                    [7.529, tan, 1.836, 2, 0.73],
                    [3.911, brick, 0],
                ],
                seed,
            );

            salon(builder, y);
        } else if (i === 11) {
            paletteWall(
                builder,
                w,
                [
                    [2.38, brick, 0],
                    [3.537, tan, 1.578],
                    [9.863, smoke, -2, 3, 0.911],
                    [5.554, tan, 2.111],
                    [7.832, oat, 1.718, 2, 0.481],
                    [5.349, oat, 1.999],
                ],
                seed,
            );

            buildEntrance(builder, 4.442, 0.104, y, {index: 1, color: oat, door: 0x67_47_39});
        } else if (i === 0 || i === 8) {
            endFace(builder, w, seed, true);
        } else if (i === 2 || i === 12 || i === 9 || i === 3) {
            paletteWall(
                builder,
                w,
                [
                    [4.226, tan, 1.716],
                    [3.294, oat, 1.417],
                    [3.443, oat, 1.532],
                ],
                seed,
            );

            if (i === 2) {
                buildShopBay(builder, 0, 0.112, 5.478, 0.757, 2.456, {
                    n: 4,
                    id: 4,
                    sill: 0.074,
                    frame: ivory,
                });
            }
        } else {
            tiled(builder, 0, w, 0.064, seed, i % 2 ? brick : oat, 0);
        }

        if (w > 10) {
            buildRainPipe(builder, 0.5 * w - 0.632, cap, 0.13);
        }
    });

    roof(builder, -12.421, 6.844, PI, 2);
    roof(builder, 10.168, 7.061, 0, 1);
};

// the three adjoining blocks share panel dimensions, but the balcony bands run around the corner
export const buildKosmonavtovLongBlock = (builder, building) => {
    const pts = corners(building, builder.f);
    const five = building.id === 5979;

    buildArcadeShell(builder, pts, cap + 0.347, ivory, (i, w, y) => {
        const seed = building.seed * 156 + i;
        const shop = !five && i === 3;
        floorOne(builder, w, seed, shop || w < 20, ivory);

        if (w < 20) {
            if (five) {
                tiled(builder, 0, w, 0.075, seed, ivory, 0);
            } else {
                endFace(builder, w, seed, false);
            }
        } else if (i === 1) {
            paletteWall(
                builder,
                w,
                [
                    [4.331, tan, 1.784],
                    [6.921, ivory, 1.635, 2],
                    [5.716, tan, -1],
                    [8.27, ivory, 1.717, 2, 0.465],
                    [5.537, 0x96_90_88, -2, 2, 0.659],
                    [6.19, oat, -1],
                    [8.371, ivory, 1.84, 2],
                ],
                seed,
            );

            for (const s of sides) {
                buildEntrance(builder, s * w * 0.237, 0.125, y, {
                    color: five ? 0xc6_b7_a5 : 0xbb_a3_88,
                    door: s < 0 ? 0x4c_49_46 : 0x72_59_4d,
                    index: s < 0 ? 2 : 1,
                    posts: false,
                });
            }
        } else {
            const tint = five ? 0xd2_ce_bf : oat;

            paletteWall(
                builder,
                w,
                [
                    [6.776, tint, 1.824, 2, 0.793],
                    [5.781, 0x7d_69_5b, -2, 2, 0.613],
                    [10.938, ivory, 1.673, 3],
                    [6.338, 0x9c_8b_7f, -2, 2, 0.977],
                    [6.079, tint, 1.736, 2],
                    [6.467, ivory, -2, 2, 0.752],
                    [5.211, ivory, 1.736],
                ],
                seed,
            );

            if (shop) {
                cosmetology(builder, -w * 0.5);

                for (let loopIndex = 0; loopIndex < 9; loopIndex++) {
                    const x = -8.831 + 3.625 * loopIndex;

                    buildShopBay(builder, x, 0.143, 1.958, 0.988, 1.895, {
                        n: 2,
                        id: 7,
                        sill: 0.061,
                        frame: ivory,
                        tint: 0xb2_b3_af,
                    });
                }
            } else {
                addAddressPlate(builder, 'Космонавтов', '5', -w * 0.5 + 2.116, 3.235, 0.163);
            }
        }

        if (w > 16) {
            for (const s of sides) {
                buildRainPipe(builder, s * (w * 0.5 - 1.028), cap, 0.154);
            }
        }
    });

    for (const s of sides) {
        roof(builder, s * 12.193, 0, s > 0 ? PI : 0, 1 + s);
    }
};

export const buildKosmonavtovSubstation = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.955, smoke, (i, w) => {
        buildElevation(builder, {
            w,
            h: 3.675,
            z: 0.041,
            width: 0,
            tile: wallFinish.painted,
            color: 0xbb_ad_97,
            seed: 3.43 + i,
        });

        box(metal, 0x62_5e_55, 0, 3.773, 0.067, w + 0.442, 0.217, 0.43);

        if (i === 1 || i === 3) {
            for (const s of sides) {
                const x = s * w * 0.221;
                box(metal, 0x56_4f_49, x, 1.619, 0.082, 3.633, 3.094, 0.171);

                for (const t of sides) {
                    const u = x + t * 0.875;
                    box(metal, 0x76_80_7c, u, 1.636, 0.187, 1.692, 2.981, 0.077);

                    for (let j = 0; j < 8; j++) {
                        box(metal, 0x4e_51_50, u, 2.361 + j * 0.06, 0.264, 1.143, 0.031, 0.067);
                    }
                }

                box(metal, 0xee_e7_d9, x + 0.574, 1.861, 0.254, 0.624, 0.413, 0.023);

                builder.panel(
                    builder.letters('ОПАСНО'),
                    0x8e_26_1d,
                    x + 0.574,
                    1.87,
                    0.278,
                    0.537,
                    0.132,
                );
            }
        }
    });
};
