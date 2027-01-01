import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildGabledPortico,
    buildFramedGlazing,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x18_70_ba;
const azure = 0x23_7c_c1;
const red = 0xe5_34_28;
const ivory = 0xe7_e5_d7;
const gun = 0x42_47_4b;
const zinc = 0x98_9d_9a;
const coal = 0x28_27_2a;
const tile = 0x76_32_30;
const brown = 0x55_40_3a;
const green = 0x30_44_3b;

// recessed channels behind the raised door, two sets of tracks and a hanging wash lance
const wetBay = (builder, x, z, i) => {
    const {box, metal, matte, light, lamp, rod, level} = builder;
    const w = 3.526;
    const back = z - 1.189;
    box(matte, 0x15_18_20, x, 1.617, back, w + 0.134, 3.636, 0.124);
    box(matte, 0x51_4f_4c, x, -0.069, z - 0.48, w + 0.137, 0.134, 1.794);
    box(metal, gun, x, 3.428, z - 0.13, w + 0.213, 0.32, 0.294);

    for (const s of sides) {
        box(metal, ivory, x + s * (w * 0.5 + 0.057), 1.622, z - 0.577, 0.258, 3.753, 1.269);
        box(metal, zinc, x + s * (w * 0.5 - 0.087), 1.677, z - 0.016, 0.077, 3.415, 0.094);
    }

    level(216);

    for (let j = 0; j < 7; j++) {
        box(
            matte,
            j % 2 ? 0x2a_2a_2b : 0x20_23_25,
            x,
            3.132 - j * 0.355,
            back + 0.063,
            w - 0.074,
            0.348,
            0.09,
        );

        box(matte, 0x70_6b_54, x, 2.994 - j * 0.355, back + 0.131, w - 0.163, 0.019, 0.016);
    }

    for (const s of sides) {
        box(metal, zinc, x + s * 1.526, 1.696, z - 1.023, 0.073, 3.568, 0.083);
        box(metal, 0x25_28_2b, x + s * 0.788, -0.009, z - 0.434, 0.246, 0.035, 1.687);

        for (let j = 0; j < 9; j++) {
            box(metal, zinc, x + s * 0.788, 0.007, z + 0.31 - j * 0.172, 0.224, 0.029, 0.035);
        }
    }

    box(metal, 0xc0_b6_96, x, 2.331, back + 0.154, 3.329, 0.082, 0.041);
    box(lamp, light(0xe9_ed_cc, 0.827), x, 3.244, z - 0.647, 2.344, 0.042, 0.105);
    box(metal, gun, x, 3.563, z + 0.055, w + 0.098, 0.241, 0.124);
    box(lamp, light(0x9f_e5_c6, 0.693), x - 1.769, 3.577, z + 0.129, 0.091, 0.113, 0.039);
    level(91);
    const u = x + (i ? 1.373 : -1.341);

    builder.line(
        matte,
        0x1e_1b_19,
        [
            [u, 3.352, z - 0.409],
            [u - 0.196, 2.537, z - 0.454],
            [u - 0.26, 1.221, z - 0.336],
            [u - 0.218, 0.795, z - 0.318],
            [u + 0.015, 0.686, z - 0.306],
            [u + 0.132, 1.067, z - 0.362],
            [u + 0.127, 1.724, z - 0.437],
        ],
        0.027,
        0.023,
        6,
    );

    rod(metal, zinc, [u + 0.203, 0.863, z - 0.223], [u + 0.127, 1.724, z - 0.437], 0.033);
    box(matte, 0xd2_60_26, u + 0.136, 1.641, z - 0.389, 0.072, 0.326, 0.128);
    level();
};

const washBadge = (builder, x, y, z) => {
    const {metal, pose, drum} = builder;

    pose(x, y, z, 0, () => {
        for (const [d, r, color] of [
            [0, 0.864, zinc],
            [0.051, 0.81, ivory],
            [0.095, 0.647, 0x68_ac_d2],
            [0.127, 0.52, ivory],
        ]) {
            pose(0, 0, d, 0, () => drum(metal, color, 0, 0, 0, r, 0.143, r, 24), 1, PI * 0.5);
        }

        builder.panel(builder.letters('24'), red, 0, 0, 0.214, 0.94, 0.699);
    });
};

// the blue barrel awning shelters the waiting room next to the two wash bays
const awningPoint = i => [
    3.61 - 0.887 * (1 - Math.cos((i * PI) / 16)),
    0.112 + 1.614 * Math.sin((i * PI) / 16),
];

const washEntrance = (builder, front) => {
    const {box, metal, glass, pose} = builder;

    pose(5.472, 0, front + 0.12, 0, () => {
        box(metal, ivory, 0, 1.376, 0.11, 5.58, 3.319, 0.173);

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * 1.09;
            const door = i === 1;

            box(
                glass,
                0x39_4c_51,
                x,
                door ? 1.202 : 1.829,
                0.205,
                0.966,
                door ? 2.283 : 1.105,
                0.036,
            );

            box(metal, ivory, x, 2.619, 0.194, 1.08, 0.087, 0.113);

            if (door) {
                box(metal, zinc, -1.412, 1.052, 0.282, 0.065, 0.351, 0.102);
            }
        }

        for (const x of [-2.856, 0, 2.856]) {
            builder.line(
                metal,
                ivory,
                Array.from({length: 9}, (_, i) => [x, ...awningPoint(i)]),
                0.065,
                0.061,
            );
        }

        builder.skin(
            metal,
            blue,
            Array.from({length: 9}, (_, i) => [
                [-2.814, ...awningPoint(i)],
                [2.814, ...awningPoint(i)],
            ]),
        );

        box(metal, azure, 0, 2.622, 1.727, 5.822, 0.176, 0.083);
    });
};

const tyreWorkshop = builder => {
    const {box, metal, matte, glass, level, pose, drum} = builder;
    const cream = 0xdd_d4_ba;
    const front = 3.785;

    pose(10.221, builder.ground(10.221, 7.51), 3.724, 0, () => {
        box(matte, cream, 0, 1.193, 0, 3.291, 2.99, 7.573);
        box(metal, 0xbf_ba_a7, 0, 2.668, 0, 3.621, 0.109, 7.932);
        box(metal, ivory, 0, 2.724, 0, 3.697, 0.047, 8.018);
        box(matte, 0xa9_9e_88, 0, 0.097, 0, 3.32, 0.282, 7.615);
        level(207);

        for (const z of [-2.341, 0.34, 2.577]) {
            const door = z === 0.34;
            const y = door ? 1.147 : 1.591;
            const h = door ? 2.283 : 1.038;
            box(metal, ivory, -1.649, y, z, 0.076, h + 0.137, 0.972);
            box(glass, 0x43_4d_49, -1.692, y, z, 0.043, h, 0.823);
            box(metal, ivory, -1.727, y, z, 0.049, h, 0.042);
        }

        pose(0.548, 1.594, front + 0.102, 0, () => {
            for (const [z, r, color] of [
                [0, 0.941, 0x9d_82_50],
                [0.06, 0.857, ivory],
            ]) {
                pose(0, 0, z, 0, () => drum(metal, color, 0, 0, 0, r, 0.134, r, 24), 1, PI * 0.5);
            }

            box(metal, ivory, 0, 0, 0.17, 3.194, 0.438, 0.088);
            builder.panel(builder.letters('ШИНОМОНТАЖ'), 0x84_6b_47, 0, 0, 0.223, 3.042, 0.351);
        });

        level();
    });
};

export const buildWestApproachCarWash = builder => {
    const {box, matte, metal, light, lamp, pose, level} = builder;
    const front = 8.072;
    box(matte, 0xdb_dc_d7, -0.82, 2.397, -0.266, 16.392, 5.84, 13.553);
    box(metal, 0x74_7c_80, -0.866, 5.401, 0.048, 16.591, 0.164, 14.382);

    for (const s of sides) {
        pose(s > 0 ? 7.411 : -9.053, 0, 0.063, -s * PI * 0.5, () => {
            buildCladdingSheets(
                builder,
                ivory,
                0,
                0.121,
                14.829,
                -0.369,
                5.092,
                2.514,
                0.996,
                0xbb_bb_b7,
            );

            buildCladdingSheets(builder, blue, 0, 0.174, 14.889, 3.956, 1.521, 2.518, 1.592);

            buildElevation(builder, {
                w: 8.88,
                x: 0.202,
                z: 0.148,
                base: 2.396,
                rows: 1,
                h: 0.819,
                kind: wallStyle.return,
                color: ivory,
                tile: wallFinish.painted,
                n: 4,
                width: 1.946,
                seed: 0.477,
            });

            box(matte, 0x51_52_54, 0, 0.012, 0.185, 14.902, 0.358, 0.159);
        });
    }

    pose(-0.846, 0, -7.283, PI, () => {
        buildCladdingSheets(builder, ivory, 0, 0, 16.371, -0.385, 5.757, 2.752, 1.152);
        box(metal, blue, 0, 4.729, 0.082, 16.535, 1.426, 0.152);
        buildShutter(builder, 4.16, 0.061, 1.113, -0.066, 2.297, gun);
        buildWallMountedAcUnit(builder, -4.034, 2.981, 0.152);
    });

    box(metal, ivory, -3.163, 3.739, 7.44, 12.137, 0.726, 1.198);
    box(metal, ivory, -3.134, 5.191, 7.307, 12.116, 1.618, 1.412);

    for (const s of sides) {
        box(metal, ivory, -3.118 + s * 5.961, 1.612, 7.398, 0.362, 3.769, 1.37);
    }

    wetBay(builder, -6.574, front, 0);
    wetBay(builder, -0.258, front, 1);
    box(matte, 0xdd_da_ce, -3.593, 1.633, 7.46, 2.575, 3.693, 1.237);

    for (const x of [-4.086, -2.812, 1.916]) {
        box(metal, ivory, x, 1.769, front + 0.029, 0.864, 3.713, 0.155);
        box(metal, zinc, x, 2.426, front + 0.116, 0.782, 1.979, 0.063);
        box(builder.glass, 0x39_47_4b, x, 2.428, front + 0.158, 0.681, 1.87, 0.043);
        box(metal, ivory, x, 1.418, front + 0.188, 0.805, 0.067, 0.219);
    }

    buildCladdingSheets(
        builder,
        0xe6_e1_d3,
        5.539,
        front - 0.05,
        5.835,
        -0.385,
        5.213,
        1.427,
        1.185,
    );

    box(metal, zinc, 5.553, 2.033, 7.394, 5.67, 4.223, 1.066);
    box(metal, blue, -0.426, 4.872, front + 0.129, 18.237, 1.425, 0.354);

    buildCladdingSheets(
        builder,
        azure,
        -0.413,
        front + 0.324,
        18.194,
        4.179,
        1.422,
        1.969,
        1.548,
        0x24_5d_88,
    );

    box(metal, ivory, -0.394, 5.616, front + 0.115, 18.393, 0.115, 0.484);

    box(metal, 0xf1_cf_47, -3.548, 6.141, front + 0.29, 9.743, 0.948, 0.213);

    builder.panel(
        builder.letters('Ш И Н О М О Н Т А Ж'),
        coal,
        -3.999,
        6.263,
        front + 0.406,
        7.914,
        0.542,
    );

    builder.panel(
        builder.letters('к о л ё с а   м о е м   б е с п л а т н о'),
        coal,
        -3.986,
        5.936,
        front + 0.406,
        6.818,
        0.195,
    );

    builder.orb(metal, coal, 0.438, 6.156, front + 0.407, 0.381, 0.361, 0.088, 16);
    builder.panel(builder.letters('24'), red, 0.438, 6.151, front + 0.503, 0.582, 0.418);

    buildChannelLetters(
        builder,
        'МОЙКА',
        -3.483,
        4.869,
        front + 0.453,
        7.665,
        1.062,
        red,
        ivory,
        0.095,
        1.58,
    );

    washBadge(builder, 2.189, 5.72, front + 0.54);
    washEntrance(builder, front);
    tyreWorkshop(builder);
    level(267);
    builder.panel(builder.letters('ШИНОМОНТАЖ'), red, -6.591, 3.713, front + 0.429, 3.721, 0.317);
    box(metal, azure, -8.836, 1.235, front + 0.237, 0.633, 2.533, 0.181);

    for (const [i, title] of [...'ШИНЫ'].entries()) {
        builder.panel(
            builder.letters(title),
            ivory,
            -8.836,
            2.194 - i * 0.571,
            front + 0.343,
            0.477,
            0.426,
        );
    }

    for (const x of [-8.698, -4.312, -2.333, 1.866, 3.331, 7.812]) {
        box(metal, gun, x, 4.084, front + 0.44, 0.134, 0.139, 0.393);
        box(lamp, light(0xe2_ed_ff), x, 4.021, front + 0.573, 0.233, 0.056, 0.158);
    }

    level();
};

const casement = (builder, x, z, w, y, h, n, rows, seed, colors = ivory) => {
    const {box, metal, level} = builder;

    buildElevation(builder, {
        w,
        x,
        z,
        base: y,
        rows,
        h,
        kind: wallStyle.return,
        color: colors,
        tile: wallFinish.painted,
        n,
        width: w / n - 0.077,
        seed,
    });

    level(168);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);
        box(metal, colors, u, y + h * rows * 0.5, z + 0.053, 0.039, h * rows - 0.072, 0.097);
    }

    for (let j = 0; j <= rows; j++) {
        box(metal, colors, x, y + h * j, z + 0.059, w + 0.046, 0.059, 0.112);
    }

    level();
};

export const buildMalinki = (builder, building) => {
    const {box, metal, matte, brick, level, pose, rod} = builder;
    const side = building.l * 0.5;
    const len = building.w;
    const d = len * 0.5;
    box(brick, tile, 0, 4.367, 0, len, 9.556, building.l);
    box(matte, brown, 0, 0.127, 0, len + 0.194, 0.713, building.l + 0.25);
    box(matte, ivory, 0, 0.533, 0, len + 0.195, 0.137, building.l + 0.254);

    for (const s of sides) {
        pose(0, 0, side * s, s < 0 ? PI : 0, () => {
            box(metal, ivory, 0, 8.885, 0.008, len, 0.686, 0.093);
            box(metal, ivory, 0, 7.99, 0.006, len, 0.228, 0.076);
            box(metal, gun, 0, 9.233, 0.312, len + 0.723, 0.149, 0.689);
            const wing = s > 0 ? 1 : -1;

            for (let i = 0; i < 9; i++) {
                const u = (-19.681 + 3.511 * i) * wing;
                casement(builder, u, 0.033, 1.876, 1.211, 1.749, 2, 1, 0.46 + i);
                casement(builder, u, 0.033, 1.839, 4.415, 1.793, 2, 1, 0.36 - i);
                casement(builder, u, 0.052, 1.783, 7.468, 1.055, 2, 1, 0.74 + i);
            }

            const l = 14.494,
                t = 8.146;

            box(metal, green, -5.793 * wing, 6.936, 0.557, l * 2, 0.115, 1.442, 0, 0.613);
            box(metal, ivory, -5.793 * wing, 6.513, 1.113, l * 2, 0.166, 0.133);

            for (let i = 0; i < 4; i++) {
                const u = (10.016 + i * 3.211) * wing;
                casement(builder, u, 0.057, 2.088, 1.276, 1.384, 2, 1, i + 0.265);
                box(metal, ivory, u, 3.319, 0.118, 3.312, 0.137, 0.264);
                const y = i === 0 ? 4.196 : 4.064;
                casement(builder, u, 0.087, 2.138, y, (t - y) / 3, 2, 3, i + 0.86);
                level(258);
                box(metal, ivory, u, 3.296, 0.534, 3.325, 0.104, 1.063, 0, 0.086);

                if (i) {
                    rod(metal, ivory, [u + 1.227, 2.969, 0.143], [u + 1.227, 3.213, 0.976], 0.064);
                }

                level();
            }

            level(176);

            for (let i = 0; i < 44; i++) {
                box(
                    metal,
                    green,
                    (-20.22 + i * 0.663) * wing,
                    6.978,
                    0.571,
                    0.043,
                    0.144,
                    1.496,
                    0,
                    0.613,
                );
            }

            for (let i = 0; i < 12; i++) {
                const u = (i * 2.479 - 19.882) * wing;
                rod(metal, green, [u, 6.852, 0.044], [u, 6.886, 0.707], 0.042);
                rod(metal, green, [u, 6.441, 0.062], [u, 6.698, 0.599], 0.056);
            }

            for (const k of [-21.796, -14.549, 5.717, 21.622]) {
                box(metal, ivory, k * wing, 4.819, 0.109, 0.106, 9.309, 0.149);
            }

            level();
        });
    }

    for (const s of sides) {
        pose(d * s, 0, 0, -s * PI * 0.5, () => {
            box(metal, ivory, 0, 8.739, 0.027, building.l, 0.736, 0.126);
            box(metal, ivory, 0, 7.947, 0.017, building.l, 0.216, 0.12);
            box(metal, ivory, 0, 3.091, 0.028, building.l, 0.217, 0.151);
            box(metal, gun, 0, 2.962, 0.121, building.l + 0.28, 0.069, 0.401);

            for (let i = -1; i <= 1; i++) {
                const u = i * 2.848;
                casement(builder, u, 0.115, 2.106, 3.787, 1.574, 2, 3, i + 0.445);

                if (s > 0) {
                    casement(builder, u, 0.081, 2.282, 1.042, 1.549, 2, 1, i + 0.735);
                }
            }

            if (s < 0) {
                buildShutter(builder, 0, 0.096, 2.409, 0.038, 2.745, 0x68_44_39);
            }

            level(278);

            for (let i = 0; i < 10; i++) {
                box(metal, ivory, -4.249 + i * 0.942, 9.208, 0.103, 0.057, 0.978, 0.042);
            }

            level();
        });
    }

    buildGabledRoof(builder, len + 0.896, building.l + 1.285, 9.264, 10.599, green, 0x46_3d_3a);
    const x = -3.396;

    pose(x, 0, side, 0, () => {
        box(matte, coal, 0, 1.492, 0.162, 3.717, 2.872, 0.296);
        box(matte, 0x96_79_64, 0, 0.139, 1.303, 4.348, 0.321, 2.618);
        box(matte, 0x85_7a_65, 0, 0.033, 2.733, 3.533, 0.202, 0.337);
        buildFramedGlazing(builder, 0, 2.458, 3.972, 0.353, 2.861, 6, 2, ivory);

        for (const s of sides) {
            pose(s * 1.953, 0, 1.417, -s * PI * 0.5, () =>
                buildFramedGlazing(builder, 0, 0, 2.182, 0.341, 2.856, 4, 2, ivory),
            );
        }

        buildRecessedEntry(builder, 0, 0.29, 2.552, 1.635, 2.463, ivory, 2);

        buildGabledPortico(
            builder,
            0,
            -0.021,
            2.891,
            4.529,
            3.15,
            3.916,
            green,
            ivory,
            [-1.956, 1.956],
        );
    });

    level(146);
    buildWallMountedAcUnit(builder, -19.552, 3.67, side + 0.093);
    buildWallMountedAcUnit(builder, 8.112, 6.912, side + 0.091);
    level();
};

export const buildWestApproachWorkshop = (builder, building) => {
    const {box, matte, metal, level, pose, rod} = builder;
    const half = building.l * 0.5;
    const depth = building.w * 0.5;
    const base = builder.ground(0.027, depth);
    box(matte, 0x7d_68_51, 0, 2.586, 0, building.l, 6.217, building.w);
    box(matte, 0x80_77_68, 0, 0.28, 0, building.l + 0.081, 1.327, building.w + 0.157);

    pose(0, 0, 0, PI * 0.5, () =>
        buildGabledRoof(
            builder,
            building.w + 0.178,
            building.l + 1.257,
            5.336,
            7.911,
            0x55_50_52,
            0xc0_ad_8e,
            false,
        ),
    );

    for (const s of sides) {
        pose(0, 0, depth * s, s < 0 ? PI : 0, () => {
            builder.skin(builder.brick, brown, [
                [
                    [-half, 5.524, 0.043],
                    [half, 5.524, 0.043],
                ],
                [
                    [-0.014, 7.971, 0.042],
                    [0.014, 7.971, 0.042],
                ],
            ]);

            if (s > 0) {
                return;
            }

            for (let j = -1; j <= 1; j++) {
                casement(builder, j * 3.077, 0.069, 2.474, 3.884, 1.424, 2, 1, 0.256 + j);
            }
        });

        pose(s * half, 0, 0, -s * PI * 0.5, () => {
            for (let j = -3; j <= 3; j++) {
                casement(builder, 4.314 * j, 0.038, 2.688, 1.628, 1.582, 3, 2, 0.271 * j + 0.421);
            }
        });
    }

    box(metal, brown, -2.564, 1.477, depth + 0.441, 8.109, 3.434, 0.887);
    buildShutter(builder, -3.072, depth + 0.915, 4.558, base, 3.353, 0x43_3e_37, true);
    buildShutter(builder, 0.162, depth + 0.918, 1.132, base, 2.177, 0x67_43_38);
    // corrugated lean-to on the left bay and a stepped yellow end wall on the right
    box(metal, gun, -4.048, 4.319, depth + 0.532, 9.266, 0.269, 3.578, 0, 0, 0.409);
    box(metal, zinc, -4.048, 4.418, depth + 2.317, 9.271, 0.204, 0.145, 0, 0, 0.409);

    for (const x of [-8.016, -4.42, -0.128]) {
        const summit = 6.01 + 0.431 * x;
        rod(metal, brown, [x, base, depth + 1.846], [x, summit, depth + 1.846], 0.102);
    }

    const yellow = 0xb3_90_2d;
    box(metal, yellow, 3.19, 2.841, depth + 0.521, 6.464, 6.037, 1.093);
    box(metal, 0x9b_9a_93, 3.08, 6.952, depth + 1.127, 6.827, 0.228, 3.113, 0, 0.819);
    box(metal, gun, 3.083, 5.807, depth + 2.189, 6.878, 0.16, 0.135);
    box(metal, brown, 3.126, 6.263, depth + 0.544, 6.584, 1.097, 1.033);
    box(metal, gun, 3.126, 5.723, depth + 1.569, 6.617, 0.199, 1.236);

    for (const dir of [-1, 1]) {
        const u = 3.08 + dir * 3.371;

        builder.skin(
            metal,
            0x87_86_82,
            [
                [
                    [u, 5.732, depth - 0.017],
                    [u, 5.732, depth + 2.227],
                ],
                [
                    [u, 8.118, depth + 0.045],
                    [u, 8.118, depth + 0.079],
                ],
            ],
            true,
        );
    }

    level(195);

    for (let i = 0; i < 34; i++) {
        box(
            metal,
            0x81_81_7b,
            -0.201 + 0.2 * i,
            7.043,
            depth + 1.219,
            0.018,
            0.062,
            3.083,
            0,
            0.819,
        );
    }

    for (let i = 0; i < 20; i++) {
        box(metal, 0x88_68_27, 0.043 + i * 0.33, 2.922, depth + 1.081, 0.031, 5.661, 0.024);
    }

    for (const y of [1.507, 3.037, 4.55]) {
        box(metal, brown, 3.189, y, depth + 1.096, 6.553, 0.074, 0.113);
    }

    for (const x of [-0.045, 6.321]) {
        box(metal, brown, x, 2.841, depth + 1.117, 0.12, 6.045, 0.109);
    }

    box(metal, gun, 3.466, 3.074, depth + 1.328, 0.381, 0.36, 0.359);
    builder.orb(metal, ivory, 3.466, 3.079, depth + 1.561, 0.143, 0.143, 0.092, 10);
    level();

    const u = 8.789;
    const v = 48.756;
    const h = builder.ground(u, v);

    pose(u, h, v, 0, () => {
        for (const x of [-1.184, 1.184]) {
            box(metal, 0x84_52_3e, x, 0.637, 0, 0.044, 1.357, 0.049);
        }

        builder.orb(matte, 0xe3_bd_52, -1.184, 0, 0, 0.244, 0.157, 0.211, 8);
        box(metal, ivory, 0, 1.381, 0, 2.473, 0.747, 0.085);
        box(metal, ivory, 1.571, 1.766, 0, 0.697, 0.546, 0.079);

        builder.skin(
            metal,
            ivory,
            [
                [
                    [1.222, 2.036, 0.039],
                    [1.92, 2.036, 0.039],
                ],
                [
                    [1.569, 2.198, 0.039],
                    [1.573, 2.198, 0.039],
                ],
            ],
            true,
        );

        level(214);
        box(metal, gun, 0, 1.764, 0, 2.482, 0.032, 0.119);

        for (const s of sides) {
            box(metal, zinc, 1.571 + 0.17 * s, 2.133, 0, 0.414, 0.047, 0.116, 0, 0, -s * 0.437);
        }

        box(metal, 0x24_3d_69, 0, 1.379, 0.05, 1.856, 0.268, 0.026);
        builder.panel(builder.letters('Болшевское шоссе'), ivory, 0, 1.38, 0.067, 1.708, 0.19);
        builder.panel(builder.letters('29'), coal, 1.571, 1.815, 0.047, 0.487, 0.518);
        level();
    });
};
