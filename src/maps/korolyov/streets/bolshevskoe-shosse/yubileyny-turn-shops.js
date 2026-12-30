import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildFramedGlazing,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';

import {turnServiceBackWall, turnServiceYardWalls} from './yubileyny-turn-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const navy = 0x1e_54_85;
const blue = 0x27_6b_b3;
const steel = 0x6a_71_75;
const smoke = 0x33_37_39;
const tin = 0x9c_a1_a1;
const paper = 0xe6_e1_d5;
const ivory = 0xdf_de_cf;
const inkBlue = 0x1c_1c_22;
const grape = 0x6b_39_30;
const leaf = 0x55_71_3e;
const cedar = 0x3e_56_37;
const tan = 0xb4_8b_5f;

// a folded metal dormer over the tyre shop and the two small vents on the dark red hip roof
const wedge = (builder, x, y, z, width, height, depth, paint, window) => {
    const {pose, box, metal, matte, skin, rod, level} = builder;
    const w = width * 0.5;

    pose(x, y, z, 0, () => {
        skin(matte, window, [
            [
                [-w, 0, 0],
                [w, 0, 0],
            ],
            [
                [-0.004, height, 0],
                [0.004, height, 0],
            ],
        ]);

        for (const s of sides) {
            const a = s * w;
            rod(metal, smoke, [a, 0, 0.033], [0, height, 0.033], 0.091, 0.084);
            const l = Math.hypot(w, height);

            box(
                metal,
                paint,
                a * 0.5,
                height * 0.5,
                -depth * 0.5,
                l + 0.115,
                0.129,
                depth + 0.045,
                0,
                0,
                -s * Math.atan2(height, w),
            );
        }

        level(155);
        box(metal, tin, 0, 0.016, 0.02, width + 0.119, 0.081, 0.198);
        box(metal, steel, 0, height * 0.455, 0.033, 0.055, height * 0.9, 0.066);
        level();
    });
};

const metalRoof = (builder, width, d, base, rise, inset) => {
    const {box, metal, level} = builder;
    const phi = Math.atan2(rise, inset);
    const len = Math.hypot(inset, rise);
    const tint = leaf;
    const rib = cedar;
    box(metal, rib, 0, base + rise, 0, width + 0.184, 0.168, d - 2 * inset + 0.141);

    for (const s of sides) {
        const v = s * (d - inset) * 0.5;
        box(metal, tint, 0, base + rise * 0.5, v, width, 0.179, len, 0, s * phi);
        box(metal, cedar, 0, base, s * d * 0.5, width + 0.113, 0.17, 0.138);
        level(167);
        const n = Math.ceil(width / 0.251);

        for (let i = 1; i < n; i++) {
            box(
                metal,
                rib,
                width * (i / n - 0.5),
                base + rise * 0.5 + 0.036,
                v + s * 0.081,
                0.046,
                0.069,
                len - 0.084,
                0,
                s * phi,
            );
        }

        for (let j = 1; j <= 9; j++) {
            box(
                metal,
                rib,
                0,
                base + (rise * j) / 10 + 0.018,
                s * (d * 0.5 - (inset * j) / 10 + 0.091),
                width,
                0.024,
                0.044,
                0,
                s * phi,
            );
        }

        level();
    }
};

export const buildBolshevskoeTyreShop = builder => {
    const {box, level, metal, matte, pose, light, lamp} = builder;
    const wall = 5.367;
    box(matte, tan, -8.179, 1.321, -1.951, 16.566, 4.421, 14.555);
    box(matte, grape, -8.179, 0.122, -1.952, 16.667, 0.64, 14.743);
    box(matte, 0xb8_89_5b, -8.179, 1.767, wall - 0.08, 16.524, 2.889, 0.177);
    level(155);

    for (let i = 0; i < 18; i++) {
        box(matte, 0x95_67_46, -14.134, 0.442 + i * 0.159, wall + 0.017, 4.457, 0.019, 0.019);
    }

    level();
    box(matte, 0xe4_dd_ca, -5.851, 1.752, wall + 0.045, 11.816, 2.889, 0.08);
    pose(-8.157, 0, -1.861, 0, () => metalRoof(builder, 17.114, 15.731, 3.319, 3.448, 1.236));
    box(matte, 0x94_86_6a, -8.153, 4.67, -1.893, 16.54, 3.891, 12.623);

    for (const s of sides) {
        pose(-8.113 + s * 8.367, 0, -1.929, -s * PI * 0.5, () => {
            box(matte, 0x89_69_4a, 0, 1.343, 0, 14.423, 4.12, 0.116);
            box(matte, inkBlue, -1.613, 3.464, 0.066, 7.777, 5.763, 0.137);
            buildFramedGlazing(builder, -1.613, 0.233, 7.777, 1.178, 6.487, 7, 3, steel);
            box(metal, tin, 0, 3.198, 0.099, 14.442, 0.159, 0.112);
        });
    }

    for (const u of [-12.894, -8.558, -3.269, -0.475]) {
        wedge(builder, u, 4.521, 6.131, u < -4 ? 2.283 : 1.961, 2.426, 2.426, leaf, 0x36_43_4a);
    }

    level(247);
    box(matte, inkBlue, -14.327, 1.672, wall + 0.076, 2.184, 1.555, 0.177);
    buildFramedGlazing(builder, -14.327, wall + 0.211, 2.125, 0.865, 2.458, 3, 0, smoke);
    buildRecessedEntry(builder, -5.748, 0.095, wall + 0.087, 1.819, 2.514, grape, 2);

    pose(-5.748, 0, 6.181, PI * 0.5, () =>
        buildGabledRoof(builder, 3.142, 3.097, 2.884, 5.225, leaf, cedar, false),
    );

    for (const s of sides) {
        box(metal, tin, -5.748 + 1.231 * s, 1.476, 7.196, 0.107, 2.917, 0.115);
    }

    box(metal, tin, -5.748, 0.021, 6.354, 2.818, 0.146, 2.081);
    box(lamp, light(0xff_e6_c6), -5.751, 2.536, wall + 0.33, 1.33, 0.096, 0.373);

    for (const [x, w] of [
        [-10.512, 5.237],
        [-2.493, 4.416],
    ]) {
        box(metal, grape, x, 2.177, wall + 0.154, w, 0.126, 0.112);

        for (const a of sides) {
            box(metal, grape, x, 1.512, wall + 0.152, w, 0.116, 0.112, 0, 0, a * 0.301);
        }
    }

    level();

    const signs = buildStoreStrips(builder, 'шины-на-повороте', [
        ['ХОРОШИЕ-ШИНЫ.РФ', '215b9a', 'ffb638'],
        ['BS-TYRES', '1f2437', 'eeeb59'],
        ['ШИНЫ  •  ДИСКИ', 'e6d6ad', '322a26'],
    ]);

    const loop = [
        [0.217, -9.187],
        [10.78, -9.241],
        [16.873, 0.326],
        [5.159, 9.247],
        [0.217, 5.291],
    ];

    buildArcadeShell(
        builder,
        loop,
        6.884,
        ivory,
        (j, w) => {
            box(metal, tin, 0, 0.239, 0.116, w, 0.698, 0.26);

            if (j === 2) {
                buildCladdingSheets(
                    builder,
                    0x26_65_a0,
                    0,
                    0.182,
                    w,
                    0.429,
                    2.831,
                    3.636,
                    1.489,
                    navy,
                );

                signs(0, 0, 2.123, 0.386, 11.316, 1.176);
                box(metal, smoke, 0, 1.518, 0.249, w - 0.541, 0.138, 0.136);

                for (let i = 0; i < 5; i++) {
                    box(metal, tin, (i - 2) * 2.575, 1.129, 0.264, 0.957, 0.446, 0.09);
                }
            } else if (j === 3 || j === 1) {
                buildCladdingSheets(builder, 0x26_2a_38, 0, 0.154, w, 0.016, 3.251, 1.533, 1.631);
                buildShutter(builder, 0, 0.217, 4.391, 0.012, 2.529, 0xb2_9a_64, true);
                signs(1, 0, 2.978, 0.396, 4.352, 0.611);

                if (j === 3) {
                    signs(2, 0, 1.818, 0.439, 3.855, 0.751);
                }

                box(lamp, light(0xff_eb_b2, 0.844), 0, 2.601, 0.583, 2.356, 0.067, 0.219);
            }

            const tone = leaf;
            const front = j === 3;
            box(metal, front ? paper : tone, 0, 5.142, 0.521, w + 1.102, 0.202, 4.427, 0, 1.319);
            box(metal, smoke, 0, 7.258, -0.038, w + 0.563, 0.18, 0.198);

            if (!front) {
                level(163);
                const n = Math.ceil(w / 0.241);

                for (let i = 0; i < n; i++) {
                    box(
                        metal,
                        cedar,
                        w * ((i + 0.5) / n - 0.5),
                        5.18,
                        0.622,
                        0.037,
                        0.041,
                        4.413,
                        0,
                        1.319,
                    );
                }

                level();
            }
        },
        steel,
    );
};

// open bays are built as shallow, unlit recesses, keeping the numbered roller tracks on the street face
const bay = (builder, x, w, no, roll = false) => {
    const {box, matte, metal, level, lamp, light} = builder;
    const left = x - w * 0.5;
    box(matte, inkBlue, x, 1.417, -0.892, w, 3.527, 0.155);
    box(matte, 0x55_50_51, x, -0.233, -0.433, w + 0.164, 0.221, 1.198);

    for (const s of sides) {
        box(metal, tin, x + s * w * 0.5, 1.463, -0.339, 0.212, 3.551, 1.259);
        box(metal, smoke, x + s * (w * 0.5 - 0.123), 1.533, 0.017, 0.089, 3.255, 0.119);
    }

    box(metal, steel, x, 3.231, 0.057, w + 0.282, 0.245, 0.324);

    if (roll) {
        buildShutter(builder, x, -0.125, w - 0.185, -0.275, 3.397, 0x97_9c_9c, true);
    } else {
        box(matte, 0x55_55_55, x, 2.969, -0.375, w, 0.227, 0.768);

        for (const s of sides) {
            box(matte, 0x72_69_5f, x + s * 0.758, -0.093, -0.378, 0.284, 0.064, 0.971);
        }

        level(153);

        for (let i = 0; i < 5; i++) {
            box(metal, 0x37_30_2e, x, 2.787 - 0.155 * i, -0.782, w - 0.213, 0.138, 0.068);
        }

        for (let i = 0; i < 3; i++) {
            box(metal, 0x79_70_64, left + 0.218, 0.414 + i * 0.427, -0.484, 0.196, 0.396, 0.211);
        }

        box(lamp, light(0xcb_eb_f1, 0.644), x, 2.986, -0.466, 2.282, 0.044, 0.213);
        level();
    }

    box(metal, blue, x, 3.592, 0.146, 0.748, 0.474, 0.101);
    builder.panel(builder.letters(String(no)), paper, x, 3.596, 0.21, 0.418, 0.289);
};

export const buildKaliningradskayaAutoService = builder => {
    const {box, metal, matte, level, pose} = builder;

    const sign = buildStoreStrips(builder, 'тихонравова-1', [
        ['КОРЕАНА  ×  КИТАЯНА', '232424', 'ffdf77'],
        ['ТЕХОСМОТР', '26252b', 'f7e99a'],
        ['АВТОМЕХАНИК', 'ba3d2c', 'fcf5e1'],
    ]);

    // two storeys on Tikhonravova, a low reinforced shed parallel to Kaliningradskaya
    box(matte, tin, -6.634, 4.035, -6.259, 23.068, 9.158, 13.115);
    box(matte, inkBlue, -6.634, 5.919, -13.251, 22.991, 5.12, 1.197);
    box(metal, steel, -6.634, 8.739, -6.865, 23.489, 0.254, 14.682);

    pose(-6.619, 0, -13.916, PI, () => {
        const w = 23.578;
        buildCladdingSheets(builder, 0xaa_b0_b3, 0, 0.08, w, 3.129, 4.682, 4.97, 0.241, tin);
        buildCladdingSheets(builder, blue, 0, 0.105, w, 7.783, 1.121, 3.13, 0.584, navy);
        box(metal, steel, 0, 8.928, 0.064, w + 0.076, 0.111, 0.251);

        for (const [x, span, no] of [
            [0.263, 4.098, 4],
            [5.598, 3.991, 5],
            [10.03, 3.027, 6],
        ]) {
            bay(builder, x, span, no, no === 6);
        }

        sign(0, 0.381, 4.248, 0.242, 4.904, 0.507);
        box(metal, blue, -7.012, 3.594, 0.146, 0.748, 0.474, 0.101);
        builder.panel(builder.letters('3'), paper, -7.012, 3.596, 0.21, 0.418, 0.289);

        for (const [x, width] of [
            [-11.52, 0.72],
            [-9.32, 1.577],
            [-6.94, 1.828],
            [-3.568, 3.314],
            [2.981, 1.31],
            [7.948, 0.762],
            [11.731, 0.731],
        ]) {
            box(metal, 0xb3_b4_b1, x, 1.462, -0.338, width, 3.694, 0.893);
            box(builder.concrete, steel, x, 0.04, 0.109, width, 0.617, 0.219);
        }

        box(matte, steel, -6.948, 1.411, -0.167, 9.194, 3.328, 0.236);

        for (const u of [-9.702, -6.494, -3.87]) {
            buildRecessedEntry(builder, u, -0.176, 0.126, 1.639, 2.361, ivory, 2);
        }

        for (const [x, n, innerWidth] of [
            [-6.953, 4, 5.418],
            [0.08, 3, 4.113],
            [5.39, 3, 3.668],
            [9.975, 3, 2.613],
        ]) {
            box(matte, smoke, x, 5.985, 0.106, innerWidth + 0.125, 1.883, 0.047);
            buildFramedGlazing(builder, x, 0.221, innerWidth, 5.28, 6.934, n, 0, ivory);
        }

        for (const u of [-11.758, -2.671, 3.004, 7.974, 11.852]) {
            box(metal, tin, u, 4.379, 0.19, 0.164, 9.048, 0.13);
        }

        for (const [x, str, color] of [
            [11.423, 'МОЙКА', navy],
            [-11.454, 'АВТОСЕРВИС', 0xb7_57_32],
        ]) {
            pose(x, 0, 0.251, x > 0 ? -0.029 : 0.04, () => {
                box(metal, color, 0, 4.858, 0.281, 1.078, 5.03, 0.446);

                for (let i = 0; i < str.length; i++) {
                    builder.panel(
                        builder.letters(str[i]),
                        0xff_db_56,
                        0,
                        6.943 - (i * 4.174) / (str.length - 1),
                        0.526,
                        0.998,
                        5.516 / str.length,
                    );
                }
            });
        }

        level(163);
        buildWallMountedAcUnit(builder, -4.333, 1.098, 0.298);
        box(metal, tin, 7.844, 0.231, 0.603, 1.05, 0.212, 1.122);
        buildWallMountedAcUnit(builder, 7.839, 0.77, 0.448);
        level();
    });

    pose(-18.308, 0, -6.91, PI * 0.5, () => {
        buildCladdingSheets(builder, tin, 0, 0, 14.212, -0.546, 8.303, 1.784, 0.251, steel);
        buildCladdingSheets(builder, blue, 0, 0.078, 14.32, 7.718, 1.207, 1.757, 0.528);
        sign(2, 0, 4.293, 0.174, 4.623, 0.779);
    });

    const rear = [
        turnServiceBackWall[1],
        turnServiceBackWall[2],
        turnServiceBackWall[3],
        [-3.527, 0.291],
        [4.827, 0.291],
        [4.827, -13.913],
    ];

    buildArcadeShell(
        builder,
        rear,
        5.154,
        tin,
        (i, w) => {
            const main = i === 5;

            buildCladdingSheets(
                builder,
                main ? 0x9a_81_75 : 0xb1_b1_a9,
                0,
                0.136,
                w,
                -0.445,
                5.461,
                4.822,
                1.3,
                0x89_8d_8e,
            );

            box(metal, steel, 0, 5.144, 0.128, w + 0.144, 0.212, 0.357);

            if (main) {
                buildShutter(builder, -4.412, 0.231, 3.167, -0.254, 3.63, steel, true);
                buildShutter(builder, -0.88, 0.222, 3.163, -0.307, 3.76, inkBlue, true);
                sign(2, 0, 4.237, 0.349, 8.618, 0.781);
                box(metal, 0x9f_4f_3e, 0.043, 3.688, 1.021, w + 0.736, 0.137, 2.235, 0, 0.325);
            } else if (i === 1) {
                for (const y of [0.311, 2.111, 4.413]) {
                    box(metal, steel, 0, y, 0.265, w + 0.143, 0.127, 0.208);
                }

                for (let j = 0; j <= 3; j++) {
                    box(metal, steel, w * (j / 3 - 0.5), 2.277, 0.296, 0.243, 5.344, 0.237);
                }

                sign(1, 8.113, 4.071, 0.411, 5.186, 0.622);
                level(129);

                for (let j = 0; j < 7; j++) {
                    const x = (j - 3) * 3.117;
                    box(metal, steel, x, 4.283, 0.355, 0.11, 0.11, 0.526);

                    box(
                        builder.lamp,
                        builder.light(0xff_eb_ce, 0.781),
                        x,
                        4.128,
                        0.598,
                        0.286,
                        0.192,
                        0.261,
                        0,
                        0.346,
                    );
                }

                level();
            }
        },
        steel,
    );
};

export const buildVehicleInspectionBooth = (builder, building) => {
    const {box, metal, pose, level} = builder;

    const sign = buildStoreStrips(builder, 'пицца-переход', [
        ['КОФЕ    ●    ПИЦЦА', '125e93', 'ffcf48'],
    ]);

    box(metal, 0xd4_d8_d1, 0, 1.345, 0, building.w, 3.938, building.l);

    for (const s of sides) {
        pose(0, 0, building.l * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildShopBay(builder, 0, 0.118, 5.623, -0.119, 2.844, {
                id: 5,
                n: 5,
                door: 1,
                depth: 1.04,
                sill: 0.647,
                frame: tin,
            });

            sign(0, 0, 3.169, 0.196, building.w - 0.023, 0.766);
        });
    }

    box(metal, navy, 0, 3.204, 0, building.w + 0.094, 0.841, building.l + 0.139);
    box(metal, 0xc0_ca_ca, 0, 3.591, 0, building.w + 0.228, 0.086, building.l + 0.27);
    level(128);
    buildWallMountedAcUnit(builder, -3.292, 2.218, building.l * 0.5 + 0.165);
    level();
};

export const buildTikhonravovaGroceryHub = builder => {
    const {box, metal, matte, pose, level} = builder;
    const w = 37.056;
    const d = 18.852;
    box(matte, ivory, 0, 3.079, 0, w, 8.121, d);

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.021,
                w,
                base: -0.424,
                rows: 2,
                h: 3.817,
                kind: wallStyle.flat,
                n: 11,
                width: 1.385,
                height: 1.771,
                sill: 1.092,
                color: 0xe9_e6_d9,
                tile: wallFinish.lime,
                seed: 0.138,
            });

            box(metal, steel, 0, 0.001, 0.076, w, 0.891, 0.067);

            if (s > 0) {
                return;
            }

            for (const u of [-8.551, 7.996, 11.221]) {
                buildShutter(builder, u, 0.099, 1.683, -0.326, 2.823, 0xab_55_41);
            }

            box(metal, steel, -5.141, 2.838, 1.664, 9.566, 0.139, 3.692, 0, 0.107);

            for (const x of [-9.745, -0.271]) {
                box(metal, tin, x, 1.062, 3.294, 0.099, 3.669, 0.102);
            }

            level(173);

            for (const x of [-12.411, -6.023, 4.744]) {
                buildWallMountedAcUnit(builder, x, 3.542, 0.137);
            }

            const sign = buildStoreStrips(builder, 'склад-тихонравова', ['vkus']);
            sign(0, -4.137, 2.448, 0.278, 3.388, 0.511);
            level();
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.019,
                w: d,
                base: -0.423,
                rows: 2,
                h: 3.81,
                kind: wallStyle.flat,
                n: 4,
                width: 1.381,
                height: 1.774,
                sill: 1.089,
                color: ivory,
                tile: wallFinish.lime,
                seed: 0.331,
            });
        });
    }

    buildSlateRoof(builder, w + 0.931, d + 0.925, 7.189, 2.999, grape, 1);

    for (const x of [-12.837, 0, 11.178]) {
        pose(x, 0, 0, PI, () =>
            wedge(builder, 0, 7.308, 9.861, 1.579, 0.85, 3.419, grape, inkBlue),
        );
    }

    for (const [x, z, u, v] of turnServiceYardWalls) {
        const len = Math.hypot(u - x, v - z);

        const n = Math.ceil(len / 3.728),
            seg = len / n;

        pose(
            (x + u) * 0.5,
            builder.ground((x + u) * 0.5, (z + v) * 0.5),
            (z + v) * 0.5,
            Math.atan2(v - z, u - x),
            () => {
                box(builder.brick, 0xbd_7e_49, 0, 0.965, 0, len, 2.886, 0.326);
                box(metal, grape, 0, 2.406, 0, len + 0.123, 0.08, 0.431);

                for (let j = 0; j <= n; j++) {
                    const a = (j - n * 0.5) * seg,
                        h = j === 0 || j === n ? 2.878 : 2.649;

                    box(
                        builder.brick,
                        0xae_66_3a,
                        a,
                        (h - 0.454) * 0.5,
                        0,
                        0.507,
                        h + 0.454,
                        0.483,
                    );

                    box(metal, grape, a, h, 0, 0.577, 0.088, 0.572);
                }
            },
        );
    }

    pose(5.818, 0, -25.68, PI - 0.389, () => {
        box(builder.brick, 0xb7_78_4d, 0, 1.104, 0, 3.291, 3.484, 3.731);

        pose(0, 0, 0, PI * 0.5, () =>
            buildSlateRoof(builder, 4.133, 3.766, 2.804, 1.093, grape, 0),
        );

        for (const a of [0, -PI * 0.5]) {
            pose(0, 0, 0, a, () => {
                const v = a ? 1.701 : 1.881;
                box(matte, smoke, 0, 1.19, v, 0.998, 1.468, 0.05);
                buildFramedGlazing(builder, 0, v + 0.056, 1.074, 0.523, 1.862, 3, 2, steel);
            });
        }

        box(metal, 0x52_47_32, 1.631, 1.083, 2.027, 0.073, 2.179, 0.567);
        box(metal, steel, -5.13, 1.078, 2.07, 0.073, 2.219, 0.576);
        box(metal, paper, -5.107, 2.368, 2.161, 0.639, 0.432, 0.083);
        builder.panel(builder.letters('11'), smoke, -5.107, 2.374, 2.22, 0.557, 0.265);
    });
};
