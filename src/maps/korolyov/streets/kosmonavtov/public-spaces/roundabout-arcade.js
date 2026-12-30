import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildCurvedFrontage} from '../../../../../city/architecture/shopfronts/curved-frontage.js';
import {
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../../city/architecture/shopfronts/fixtures.js';

import {kosmonavtov1ArcadePosition} from './roundabout-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const white = 0xee_e9_e4;
const plum = 0x4c_34_35;
const light = 0xe6_dd_c9;
const trim = 0x92_75_5e;
const clay = 0x9e_5e_48;
const black = 0x2d_25_26;
const steel = 0x8e_8d_8a;
const ink = 0x24_44_7d;

const beauty = (builder, w) => {
    const {box, metal, matte} = builder;
    box(matte, clay, 0, 1.614, -2.202, w, 4.611, 4.361);
    buildCladding(builder, 0, 0.089, w, -0.151, 3.55, 0xa1_59_42, 1.07, 0.812, 0x68_41_35);
    box(metal, light, 0, 3.539, 0.081, w + 0.249, 0.61, 0.434);
    box(metal, trim, 0, 3.911, 0.07, w + 0.313, 0.099, 0.568);
    box(metal, black, 0, 3.571, 0.331, w - 0.417, 0.594, 0.057);

    builder.panel(
        builder.letters('С А Л О Н  К Р А С О Т Ы    дана'),
        white,
        0,
        3.572,
        0.377,
        w - 0.813,
        0.379,
    );

    for (const s of sides) {
        buildShopBay(builder, s * w * 0.285, 0.129, w * 0.294, 1.062, 1.863, {
            n: 3,
            frame: light,
            id: 1,
            sill: 0.08,
            transom: 1.415,
        });
    }

    const sign = builder.graphic('shop | dana services', 352, 238, (ctx, canvasWidth, h) => {
        ctx.fillStyle = '#372a2d';
        ctx.fillRect(0, 0, canvasWidth, h);
        ctx.fillStyle = '#eee5de';
        ctx.textAlign = 'center';
        ctx.font = '600 25px Arial';

        const list = [
            'СТРИЖКИ МУЖСКИЕ,',
            'ЖЕНСКИЕ, ДЕТСКИЕ',
            'ОКРАШИВАНИЕ ВОЛОС',
            'МАНИКЮР   ПЕДИКЮР',
            'НАРАЩИВАНИЕ НОГТЕЙ',
            'КОСМЕТОЛОГИЯ',
            'МАССАЖ',
        ];

        list.forEach((v, i) => ctx.fillText(v, canvasWidth * 0.5, 32 + i * 31, canvasWidth - 28));
    });

    builder.panel(sign, white, 0, 1.994, 0.176, 2.073, 1.866);

    builder.pose(w * 0.497, 0, -1.286, -PI * 0.5, () => {
        buildCladding(builder, 0, 0.068, 2.623, 0, 3.39, clay, 0.963, 0.778);

        buildShopBay(builder, 0, 0.146, 1.926, 1.063, 1.854, {
            n: 2,
            id: 5,
            frame: white,
            sill: 0.07,
            transom: 1.44,
        });
    });
};

const arch = builder => {
    const {box, matte, metal} = builder;

    const gable = [
        [-4.383, 5.092],
        [-2.148, 6.115],
        [0.284, 5.094],
    ];

    box(matte, clay, -2.058, 2.398, 0.692, 4.746, 5.347, 2.316);

    for (const [x, y] of [gable[0], gable[2]]) {
        builder.rod(metal, plum, [x, y, 1.984], [-2.148, 6.115, 1.984], 0.167, 2.148);
    }

    builder.skin(matte, clay, [
        gable.map(([x]) => [x, 4.928, 1.878]),
        gable.map(([x, y]) => [x, y - 0.046, 1.878]),
    ]);

    buildShopBay(builder, -2.073, 1.922, 2.674, 0.721, 3.311, {
        n: 3,
        door: 1,
        leaves: 1,
        id: 2,
        sill: 0,
        frame: plum,
        transom: 2.271,
    });

    builder.skin(builder.glass, 0x52_62_72, [
        [
            [-3.428, 3.989, 1.956],
            [-2.076, 3.989, 1.956],
            [-0.724, 3.989, 1.956],
        ],
        [
            [-3.428, 4.074, 1.956],
            [-2.076, 4.849, 1.956],
            [-0.724, 4.074, 1.956],
        ],
    ]);

    for (const s of sides) {
        builder.rod(
            metal,
            plum,
            [-2.077, 4.891, 2.03],
            [-2.077 + s * 1.436, 4.022, 2.03],
            0.112,
            0.139,
        );
    }

    box(metal, plum, -2.077, 4.424, 2.021, 0.096, 0.89, 0.103);
    buildEntryLights(builder, -2.077, 4.083, 2.273, 2.561, 2);
};

// a convex mirror-glass bay stands on two open piers, with the door recessed below
const restaurant = builder => {
    const {box, metal, matte} = builder;

    const arc = buildCurvedFrontage([
        [-13.342, 0.799],
        [-12.744, 1.519],
        [-11.657, 2.391],
        [-10.122, 3.056],
        [-8.735, 3.236],
        [-7.379, 3.107],
        [-5.583, 2.484],
        [-4.371, 1.282],
    ]);

    const L = arc.length,
        pts = arc.curve(0, L, 0, 28);

    box(matte, clay, -6.61, 6.152, -6.057, 13.512, 13.843, 13.699, -0.063);
    box(matte, plum, -6.668, 13.087, -5.983, 13.729, 0.193, 13.873, -0.063);

    for (const [x, y, z, angle, w] of [
        [-13.629, 0, -5.758, PI * 0.5 - 0.076, 13.41],
        [-7.232, 0, -12.583, PI - 0.072, 13.648],
        [-0.141, 0, -6.277, -PI * 0.5 + 0.053, 13.322],
    ]) {
        builder.pose(x, y, z, angle, () => {
            buildCladding(
                builder,
                0,
                0.267,
                w,
                -0.261,
                13.044,
                0x99_56_41,
                1.782,
                1.09,
                0x67_41_39,
            );

            for (const u of [-4.18, -0.147, 3.983]) {
                box(matte, 0xe3_d2_c3, u, 7.823, 0.312, 0.798, 10.613, 0.303);
            }

            for (const v of [3.96, 8.243, 12.606]) {
                box(matte, light, 0, v, 0.416, w, 0.836, 0.337);
            }

            if (angle < 0) {
                return;
            }

            for (const v of [5.146, 9.151]) {
                for (const u of [-2.197, 1.991]) {
                    buildShopBay(builder, u, 0.388, 2.739, v, 2.544, {
                        n: 2,
                        frame: plum,
                        id: 10,
                        transom: 1.844,
                    });
                }
            }

            box(metal, plum, 0, 13.679, 0.532, w, 0.066, 0.059);

            for (let j = 0; j <= 7; j++) {
                box(metal, plum, w * (j / 7 - 0.5), 13.305, 0.531, 0.055, 0.767, 0.067);
            }
        });
    }

    for (const [bottom, top] of [
        [5.056, 8.558],
        [9.071, 12.263],
    ]) {
        buildGlassRibbon(builder, pts, bottom, top, {
            n: 8,
            rows: 2,
            pitch: (top - bottom) * 0.5,
            blue: true,
            unit: 2,
            tint: 0xd9_e4_f0,
        });
    }

    const cap = pts.toReversed();
    cap.push([-13.377, -0.141], [-4.322, -0.141]);
    buildGlassRoof(builder, cap, 13.068, 0.17, plum, 0x77_74_77);
    buildGlassRoof(builder, cap, 4.687, 0.192, plum, trim);

    for (let i = 1; i < pts.length; i++) {
        const [x, z] = pts[i - 1],
            [u, v] = pts[i];

        const w = Math.hypot(u - x, v - z);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            for (const [y, col] of [
                [4.766, 0xaf_97_86],
                [8.788, plum],
                [12.656, plum],
            ]) {
                box(matte, col, 0, y, 0, w + 0.089, 0.716, 0.25);
            }

            box(metal, plum, 0, 13.721, 0, w + 0.041, 0.055, 0.052);

            if ((i - 1) % 4 === 0) {
                box(metal, plum, -w * 0.5, 13.329, 0, 0.059, 0.822, 0.053);
            }
        });
    }

    const title = (line, d, y, w, h, tint) => {
        const rows = [y - 0.5 * h, y + 0.5 * h].map(level =>
            arc
                .curve(d - w * 0.5, d + w * 0.5, 0.162, 19)
                .map(([x, z], i) => [x, level, z, i / 19, level > y ? 1 : 0]),
        );

        builder.skin(builder.letters(line), tint, rows);
    };

    for (const [y, words] of [
        [12.691, ['СТУДИЯ', 'дана', 'МАНИКЮРА']],
        [8.811, ['ПИВНОЙ', 'ПивБар', 'РЕСТОРАН']],
        [4.771, ['КАФЕ', '✧', 'ПИЦЦЕРИЯ']],
    ]) {
        for (const [j, label] of words.entries()) {
            title(
                label,
                L * [0.2, 0.479, 0.77][j],
                y,
                [2.39, 1.973, 3.248][j],
                j === 1 ? 0.423 : 0.325,
                y > 6 ? white : 0x39_2c_28,
            );
        }
    }

    for (const d of [1.337, L - 1.071]) {
        arc.pose(builder, d, -0.313, () => {
            box(matte, clay, 0, 2.569, 0, 0.943, 3.926, 1.22);

            buildCladding(
                builder,
                0,
                0.651,
                0.975,
                0.682,
                4.488,
                0x99_4e_39,
                1.21,
                0.7,
                0x62_37_2c,
            );

            box(metal, plum, 0, 4.357, 0, 1.087, 0.202, 1.34);
        });
    }

    buildShopBay(builder, -8.836, 1.341, 6.281, 0.719, 3.693, {
        n: 5,
        id: 25,
        door: 1,
        leaves: 2,
        frame: plum,
        transom: 2.391,
        sill: 0.043,
    });

    builder.panel(
        builder.letters('САУНА'),
        white,
        -13.821,
        3.421,
        -0.937,
        1.649,
        0.329,
        PI * 0.5 - 0.076,
    );

    arch(builder);
    buildStoop(builder, -6.822, 0.735, 13.788, 0.735, 5, 0.147, 1.921);

    for (const y of [1.31, 1.725]) {
        builder.line(
            metal,
            steel,
            [
                [-13.374, y, 2.511],
                [-4.647, y, 2.511],
                [-4.647, y - 0.584, 3.973],
            ],
            0.047,
            0.048,
        );
    }

    for (let i = 0; i < 6; i++) {
        box(metal, steel, -13.379 + 1.745 * i, 1.192, 2.511, 0.056, 1.043, 0.056);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, steel, -12.363 + i * 2.176, 1.412, 2.517, 2.158, 0.048, 0.053);
    }

    // porcelain returns frame the red panels of the upper two floors
    box(matte, 0xca_ba_aa, -2.36, 9.684, 0.852, 4.751, 6.616, 0.198);

    for (const y of [7.921, 11.165]) {
        box(matte, 0x86_45_32, -2.328, y, 0.981, 2.877, 2.252, 0.119);
    }

    for (const y of [6.472, 9.253, 12.775]) {
        box(metal, 0xf5_eb_d9, -2.312, y, 1.012, 4.732, 0.143, 0.117);
    }

    builder.pose(4.323, 0, -0.021, -0.11, () => beauty(builder, 10.214));

    builder.pose(11.925, 0, -2.899, -0.702, () => {
        box(matte, clay, 0, 1.657, -2.087, 6.838, 4.342, 4.129);

        buildCladding(
            builder,
            0,
            0.041,
            6.877,
            -0.151,
            3.465,
            0xa1_59_42,
            1.126,
            0.801,
            0x68_41_35,
        );

        box(metal, light, 0, 3.544, 0.039, 6.942, 0.612, 0.346);

        buildShopBay(builder, 0.026, 0.172, 4.633, 1.062, 1.863, {
            n: 5,
            id: 1,
            sill: 0.078,
            frame: light,
            transom: 1.415,
        });
    });
};

export const buildKosmonavtov1Arcade = builder => {
    const [x, z, a] = kosmonavtov1ArcadePosition;
    builder.pose(x, 0, z, a, () => restaurant(builder));
};

const tooth = (builder, x, y, z) => {
    const curve = [
        [-0.169, 0.307],
        [-0.32, 0.374],
        [-0.412, 0.296],
        [-0.431, 0.134],
        [-0.35, 0.034],
        [-0.246, -0.027],
        [-0.127, -0.34],
        [-0.032, -0.384],
        [0.002, -0.214],
        [0.036, -0.104],
        [0.118, -0.131],
        [0.184, -0.376],
        [0.249, -0.314],
        [0.319, -0.026],
        [0.421, 0.176],
        [0.367, 0.343],
        [0.262, 0.366],
        [0.113, 0.29],
        [-0.169, 0.307],
    ];

    builder.line(
        builder.lamp,
        builder.light(0xdf_fe_ff, 1.466),
        curve.map(([u, v]) => [u * 0.658 + x, v * 0.658 + y, z]),
        0.048,
        0.05,
        7,
    );
};

const language = builder => {
    const {box, metal, matte} = builder;

    buildShopBay(builder, 0, 0.179, 2.218, 0.133, 3.286, {
        n: 2,
        id: 2,
        door: 0,
        leaves: 2,
        frame: white,
        transom: 2.207,
        sill: 0.012,
    });

    buildStoop(builder, 0, 0.174, 2.693, 0.157, 1, 0.153, 0.447);
    box(metal, ink, 0, 3.543, 0.913, 2.594, 0.793, 1.827);
    builder.panel(builder.letters('ЦЕНТР'), white, 0, 3.785, 1.843, 1.061, 0.137);
    builder.panel(builder.letters('ИНОСТРАННЫХ'), white, 0, 3.539, 1.843, 2.137, 0.203);
    builder.panel(builder.letters('Я З Ы К О В'), white, 0, 3.283, 1.843, 1.459, 0.188);
    box(matte, 0x20_2c_46, 0, 2.831, 0.373, 2.071, 0.732, 0.062);
    builder.panel(builder.letters('АП!'), white, 0.003, 2.865, 0.414, 1.003, 0.529);

    for (const s of sides) {
        builder.panel(builder.letters('!'), 0xff_6e_1d, 0.67 * s, 2.859, 0.419, 0.197, 0.47);
    }

    buildShopBay(builder, 3.184, 0.152, 3.655, 0.747, 2.491, {
        n: 4,
        frame: white,
        id: 7,
        sill: 0.034,
        transom: 2,
    });

    box(metal, ink, 3.184, 1.213, 0.338, 3.481, 0.579, 0.037);

    builder.panel(
        builder.letters('АНГЛИЙСКИЙ  •  ФРАНЦУЗСКИЙ  •  НЕМЕЦКИЙ'),
        white,
        3.184,
        1.259,
        0.373,
        3.241,
        0.137,
    );

    builder.level(167);

    for (let i = 0; i < 11; i++) {
        for (const d of sides) {
            const u = 1.613 + i * 0.31;

            builder.rod(
                metal,
                white,
                [u - d * 0.198, 1.626, 0.269],
                [u + d * 0.201, 3.249, 0.269],
                0.023,
                0.022,
            );
        }
    }

    builder.level();
};

export const buildKosmonavtovMedicalCorner = (builder, w, y) => {
    const {box, matte, metal} = builder;

    builder.pose(0, y, 0, 0, () => {
        for (let i = 0; i < 5; i++) {
            const x = -19.936 + i * 3.767;

            buildShopBay(builder, x, 0.161, 2.776, 1.058, 1.976, {
                n: 3,
                id: 1,
                frame: steel,
                sill: 0.132,
            });
        }

        const a = 6.121;
        box(matte, 0x63_3f_38, a, 1.921, 0.433, 8.387, 4.463, 0.946);

        buildElevation(builder, {
            w: 8.417,
            h: 4.333,
            base: -0.133,
            x: a,
            z: 0.93,
            width: 0,
            color: 0x71_3f_39,
            tile: wallFinish.clinker,
            seed: 1.233,
        });

        box(metal, 0x44_33_2f, 9.033, 3.715, 1.383, 2.795, 0.858, 1.665);
        box(metal, black, 9.023, 1.488, 0.998, 1.126, 2.342, 0.193);
        box(metal, 0x37_41_50, 9.027, 1.493, 1.114, 0.913, 2.223, 0.118);
        box(metal, steel, 8.715, 1.449, 1.192, 0.042, 0.503, 0.048);
        box(matte, clay, 9.017, 0.108, 1.371, 2.598, 0.384, 1.226);
        box(metal, black, 4.807, 3.603, 1.021, 5.33, 0.717, 0.126);
        builder.panel(builder.letters('СТОМАТОЛОГИЯ'), white, 4.81, 3.594, 1.106, 5.069, 0.361);
        builder.panel(builder.letters('Р-Дента'), white, 9.047, 3.772, 2.226, 2.488, 0.437);
        tooth(builder, 9.026, 2.985, 1.031);
        buildEntryLights(builder, 9.054, 3.255, 1.966, 2.198, 2);
        box(metal, black, -1.411, 1.286, 0.178, 1.277, 2.469, 0.119);
        box(metal, 0x59_31_26, -1.415, 2.709, 0.557, 1.883, 0.193, 1.101, 0, 0.241);
        box(metal, white, -1.091, 1.736, 0.242, 0.337, 0.446, 0.013);
        const door = 14.623;
        builder.pose(door, 0, 0, 0, () => language(builder));
        const dx = 11.876;
        box(metal, steel, dx, 0.393, 0.877, 2.323, 0.236, 1.579);
        box(metal, steel, 12.347, 0.261, 1.949, 3.557, 0.128, 0.87, 0, 0, -0.124);

        for (const z of [1.551, 2.347]) {
            builder.rod(metal, steel, [10.524, 1.403, z], [14.169, 0.956, z], 0.05, 0.052);

            for (let j = 0; j < 3; j++) {
                box(metal, steel, 10.613 + j * 1.692, 0.931 - j * 0.213, z, 0.059, 0.98, 0.061);
            }
        }

        addAddressPlate(builder, 'Космонавтов', '1', w * 0.5 - 2.329, 3.624, 0.173);
    });
};
