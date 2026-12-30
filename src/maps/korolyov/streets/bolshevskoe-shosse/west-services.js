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
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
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

const roundel = (builder, x, y, z) => {
    const {box, metal, level, drum, pose} = builder;

    pose(x, y, z, 0, () => {
        for (const [color, r, d] of [
            [gun, 1.051, 0],
            [zinc, 0.988, 0.084],
            [0x23_24_23, 0.893, 0.127],
            [0xe9_de_ba, 0.541, 0.148],
            [0x46_3c_36, 0.397, 0.183],
            [ivory, 0.136, 0.213],
        ]) {
            pose(0, 0, d, 0, () => drum(metal, color, 0, 0, 0, r, 0.152, r, 28), 1, PI * 0.5);
        }

        level(126);

        for (let i = 0; i < 22; i++) {
            const a = (i / 22) * PI * 2;

            box(
                metal,
                0x97_92_85,
                0.779 * Math.cos(a),
                0.779 * Math.sin(a),
                0.23,
                0.177,
                0.045,
                0.089,
                0,
                0,
                a + 0.35,
            );

            if (i % 2 === 0) {
                box(
                    metal,
                    0xb7_bd_be,
                    0.286 * Math.cos(a),
                    0.286 * Math.sin(a),
                    0.27,
                    0.361,
                    0.059,
                    0.067,
                    0,
                    0,
                    a,
                );
            }
        }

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
    buildShutter(builder, -3.383, front, 1.03, -0.103, 2.172, 0xa9_a8_9f);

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

    const sign = buildStoreStrips(builder, 'шины', [
        ['Ш И Н О М О Н Т А Ж', '192134', 'ffdf77'],
        ['24 ч', '0c427a', 'f1e8c9'],
        ['БЕСКОНТАКТНАЯ МОЙКА', 'efe8dc', '344359'],
    ]);

    sign(0, -4.257, 6.212, front + 0.271, 9.52, 1.323);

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

    roundel(builder, 2.189, 5.72, front + 0.54);
    level(267);
    sign(1, -2.324, 2.451, front + 0.106, 1.038, 0.711);
    sign(2, 5.464, 3.673, front + 0.134, 4.508, 0.599);
    buildShutter(builder, 5.383, front - 0.013, 4.942, -0.112, 3.116, 0x93_9f_a3, true);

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
            building.w + 1.262,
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

            for (let j = -1; j <= 1; j++) {
                casement(builder, j * 3.077, 0.069, 2.474, 3.884, 1.424, 2, 1, 0.256 + j);
            }

            box(metal, 0x7c_60_37, 0, 5.583, 0.088, 7.64, 0.886, 0.161);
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
    box(metal, gun, -3.736, 4.978, depth + 0.632, 11.247, 0.219, 3.953, 0, 0.38);

    for (const x of [-7.922, -6.446, 1.173]) {
        rod(metal, brown, [x, base, depth + 1.409], [x, 4.463, depth + 1.353], 0.136);
    }

    box(matte, gun, 3.939, 5.875, depth + 0.948, 6.354, 1.885, 0.208);

    const ad = buildStoreStrips(builder, 'шоссе-31', [
        ['БОЛШЕВСКОЕ ШОССЕ', '154278', 'fffdf3'],
        ['29', 'faf9ef', '0e1c2a'],
        ['АВТОСЕРВИС', '44372d', 'e7c256'],
    ]);

    ad(2, 3.968, 5.87, depth + 1.082, 6.241, 1.781);
    level(236);
    const u = 8.789;
    const v = 48.756;
    const h = builder.ground(u, v);
    box(matte, 0xbc_b2_a7, u, h + 0.249, v, 1.963, 0.593, 0.498);

    for (const x of [u - 1.026, u + 1.058]) {
        box(metal, gun, x, h + 0.546, v, 0.049, 1.247, 0.065);
    }

    ad(0, u, h + 0.958, v + 0.113, 2.502, 0.46);
    ad(1, u + 1.657, h + 1.381, v + 0.069, 0.753, 0.626);
    level();
};

export const buildWestApproachBillboard = (builder, h, k) => {
    const {box, metal, matte, level, light, lamp, pose} = builder;

    const area = source =>
        builder.graphic(`шоссе-афиша-${source}`, 1024, 504, (ctx, w, t) => {
            const palette = [
                ['#1973bf', '#55b8d7'],
                ['#364352', '#0d1728'],
                ['#215041', '#23785f'],
            ][source];

            const fill = ctx.createLinearGradient(0, 0, w, t);
            fill.addColorStop(0, palette[0]);
            fill.addColorStop(1, palette[1]);
            ctx.fillStyle = fill;
            ctx.fillRect(0, 0, w, t);
            ctx.textBaseline = 'middle';

            if (!source) {
                ctx.strokeStyle = '#e7e5cd';
                ctx.lineWidth = 7;
                ctx.beginPath();
                ctx.arc(61, 680, 526, 4, 6);
                ctx.stroke();
                ctx.save();
                ctx.translate(83, 96);
                ctx.fillStyle = '#fffcf4';

                for (let i = 0; i < 5; i++) {
                    ctx.fillRect(-6, -47, 12, 94);
                    ctx.rotate(Math.PI * 0.2);
                }

                ctx.restore();
                ctx.fillStyle = '#fffcf4';
                ctx.font = 'bold 59px Arial';
                ctx.fillText('КОРОЛЁВ', 146, 88);
                ctx.font = '500 47px Arial';
                ctx.fillText('МЫ СОГРЕВАЕМ ГОРОД', 162, 228, 768);
                ctx.font = '800 152px Arial';
                ctx.fillText('ДОБРОМ', 143, 373, 719);

                for (let i = 0; i < 4; i++) {
                    ctx.beginPath();
                    ctx.arc(997 - i * 29, 422, 92 + i * 31, 2, 5);
                    ctx.stroke();
                }
            } else if (source === 1) {
                ctx.fillStyle = '#d42927';
                ctx.fillRect(0, 141, 680, 237);
                ctx.fillStyle = '#ebede2';
                ctx.font = '900 62px Arial';
                ctx.fillText('ШИНЫ И ДИСКИ', 44, 81, 621);
                ctx.font = 'bold 146px Arial';
                ctx.fillText('СЕЗОН', 40, 268, 622);
                ctx.font = 'bold 57px Arial';
                ctx.fillText('УЖЕ НА ДОРОГЕ', 38, 432, 661);
                ctx.translate(903, 252);

                for (const [color, r] of [
                    ['#293440', 294],
                    ['#16191d', 274],
                    ['#c2cacd', 219],
                    ['#232429', 197],
                    ['#c9c4bd', 82],
                    ['#364251', 32],
                ]) {
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.arc(0, 0, r, 0, Math.PI * 2);
                    ctx.fill();
                }

                for (let j = 0; j < 12; j++) {
                    ctx.fillStyle = '#d8d1c5';
                    ctx.fillRect(-16, 77, 32, 124);
                    ctx.fillStyle = '#1b1b1c';
                    ctx.fillRect(-11, 255, 22, 44);
                    ctx.rotate(Math.PI / 6);
                }
            } else {
                ctx.fillStyle = '#0a362d';

                for (let i = 0; i < 23; i++) {
                    const x = i * 47 + 12,
                        y = 229 + Math.sin(i * 1.442) * 107;

                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x - 102, 515);
                    ctx.lineTo(x + 102, 515);
                    ctx.fill();
                }

                ctx.fillStyle = '#fefad7';
                ctx.font = '900 91px Arial';
                ctx.fillText('БЕРЕГИТЕ ЛЕС', 89, 106, 842);
                ctx.font = 'bold 53px Arial';
                ctx.fillText('ОТКРЫТЫЙ ОГОНЬ ОПАСЕН', 76, 413, 901);
            }
        });

    box(matte, 0x97_92_8a, 0, 0.079, 0, 1.289, 0.317, 1.012);
    box(metal, 0x74_7d_83, 0, h * 0.5 + 0.52, 0, 0.228, h + 1.348, 0.321);
    box(metal, 0x9c_9b_95, 0, h + 1.49, 0, 6.214, 3.126, 0.223);

    for (const s of sides) {
        pose(0, h + 1.49, 0, s > 0 ? 0 : PI, () => {
            builder.panel(area(s > 0 ? k : (k + 2) % 3), 0xff_ff_ff, 0, 0, 0.127, 6.046, 2.994);
            level(162);

            for (const x of [-1.992, 1.989]) {
                box(metal, gun, x, 1.621, 0.532, 0.055, 0.063, 1.072);
                box(metal, gun, x, 1.678, 0.982, 0.453, 0.104, 0.216, 0, -0.469);
                box(lamp, light(0xe4_eb_e2), x, 1.627, 0.931, 0.371, 0.038, 0.15, 0, -0.469);
            }

            level();
        });
    }
};
