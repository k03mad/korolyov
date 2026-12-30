import * as T from 'three';

import {createPassengerBuilder} from '../transit/passengers.js';

const {PI} = Math;
const paint = 0xbf_21_1d;
const cream = 0xe6_e5_df;
const scarlet = 0xe3_27_1b;
const deep = 0x79_13_12;
const rubber = 0x17_17_19;
const silver = 0xa7_ad_b2;
const steel = 0x52_58_61;
const ink = 0x16_1b_23;
const black = 0x09_10_16;

const side = (builder, materials, label, s) => {
    const {box, rod, skin, orb} = builder,
        {body, trim, chrome, glass} = materials;

    const a = -s * PI * 0.5;
    const panel = (col, x, z, y, w, h, depth = 0.03) => box(body, col, x * s, y, z, depth, h, w);

    // raised wheel arch, double step and white cab door
    const chain = Array.from({length: 15}, (_, i) => [
        -2.561 - 0.639 * Math.cos((PI * i) / 14),
        0.512 + 0.662 * Math.sin((PI * i) / 14),
    ]);

    const inner = chain.map(([v, y]) => [s * 1.231, y, v]);

    const lip = chain.map(([v, y]) => [
        s * 1.259,
        0.501 + (y - 0.501) * 1.143,
        -2.561 + (v + 2.561) * 1.139,
    ]);

    skin(body, paint, [inner, lip], s === 1);
    skin(trim, black, [inner, chain.map(([v, y]) => [s * 0.739, y, v])], s === -1);
    builder.line(trim, ink, inner, 0.047);
    const ridge = lip.map(({2: z}) => [s * 1.187, 1.314, z]);
    skin(body, cream, [lip, ridge], s > 0);
    panel(cream, 1.177, -3.123, 1.657, 1.332, 0.794);
    panel(paint, 1.17, -2.131, 2.053, 0.692, 1.423);
    panel(cream, 1.177, -2.125, 1.344, 0.681, 0.079);
    panel(cream, 1.172, -3.108, 2.747, 1.201, 0.113);
    panel(cream, 1.168, -2.498, 2.347, 0.092, 0.962);

    const pane = (mat, col, x, z1, z2, f, y, u, h) => {
        skin(
            mat,
            col,
            [
                [
                    [x * s, y, z1],
                    [x * s, y, z2],
                ],
                [
                    [x * s, h, f],
                    [x * s, h, u],
                ],
            ],
            s > 0,
        );
    };

    pane(body, cream, 1.176, -3.871, -3.746, -3.654, 1.928, -3.558, 2.797);
    pane(glass, 0x42_56_6c, 1.192, -3.753, -2.539, -3.578, 2.071, -2.539, 2.701);

    const rail = [
        [-3.753, 2.063],
        [-3.578, 2.7],
        [-2.536, 2.7],
        [-2.536, 2.063],
        [-3.753, 2.063],
    ];

    builder.line(
        trim,
        ink,
        rail.map(([z, y]) => [s * 1.191, y, z]),
        0.047,
        0.049,
    );

    panel(cream, 1.199, -3.308, 2.386, 0.053, 0.692);
    panel(ink, 1.205, -3.338, 2.387, 0.019, 0.675);
    panel(deep, 1.191, -2.482, 2.064, 0.019, 1.398);
    panel(0xca_90_25, 1.193, -3.096, 1.377, 1.34, 0.023);
    panel(deep, 1.186, -2.079, 2.732, 0.45, 0.114);

    for (const h of [1.587, 1.877]) {
        panel(cream, 1.186, -3.747, h, 0.083, 0.051);
    }

    panel(ink, 1.183, -2.103, 2.812, 0.477, 0.094);

    for (let i = 0; i < 6; i++) {
        panel(steel, 1.201, -1.955 - i * 0.054, 2.812, 0.019, 0.071);
    }

    box(trim, black, s * 1.207, 1.837, -2.654, 0.045, 0.054, 0.21);
    label(builder, 'number', s * 1.213, 1.786, -3.122, 0.59, 0.409, a);
    label(builder, 'city', s * 1.214, 1.51, -3.125, 0.767, 0.125, a);
    panel(paint, 1.151, -3.582, 0.894, 0.611, 0.768, 0.089);

    for (const z of [-3.817, -3.313]) {
        box(trim, ink, s * 1.202, 0.934, z, 0.022, 0.613, 0.052);
    }

    box(trim, black, s * 1.191, 0.908, -3.571, 0.046, 0.528, 0.457);

    for (const y of [0.533, 0.858, 1.187]) {
        box(chrome, silver, s * 1.166, y, -3.571, 0.239, 0.052, 0.552);
    }

    box(materials.glow, 0xea_70_16, s * 1.24, 1.355, -2.055, 0.032, 0.069, 0.154);

    // folding mirrors and rain deflectors
    for (const y of [2.068, 2.753]) {
        rod(trim, ink, [s * 1.166, y, -3.658], [s * 1.414, y, -3.68], 0.038);
    }

    rod(trim, ink, [s * 1.41, 2.057, -3.67], [s * 1.41, 2.763, -3.67], 0.039);

    for (const [y, h] of [
        [2.122, 0.162],
        [2.43, 0.393],
    ]) {
        box(trim, black, s * 1.431, y, -3.696, 0.229, h, 0.132, s * 0.186);
        box(chrome, 0x7d_8b_8d, s * 1.422, y, -3.623, 0.201, h - 0.028, 0.019, s * 0.186);
    }

    panel(deep, 1.188, -1.805, 1.954, 0.042, 2.106);
    panel(scarlet, 1.186, -1.021, 1.941, 1.466, 2.049);
    panel(deep, 1.213, -1.144, 1.923, 1.109, 1.814);
    panel(paint, 1.235, -1.144, 1.917, 1.056, 1.79);
    panel(black, 1.257, -1.145, 2.402, 0.941, 0.757);
    box(materials.window, 0x28_36_41, s * 1.274, 2.398, -1.149, 0.013, 0.701, 0.883);
    panel(ink, 1.283, -1.111, 2.398, 0.037, 0.718);
    panel(0xf7_a8_32, 1.253, -1.137, 1.278, 1.025, 0.027);
    label(builder, 'logo', s * 1.263, 1.507, -1.18, 0.356, 0.356, a);
    box(chrome, silver, s * 1.271, 1.795, -0.783, 0.043, 0.039, 0.187);
    box(chrome, silver, s * 0.987, 0.704, -1.071, 0.432, 0.06, 1.16);
    box(trim, black, s * 0.81, 0.579, -1.077, 0.354, 0.301, 1.034);

    for (let i = 0; i < 5; i++) {
        box(trim, steel, s * 1.004, 0.564, -1.481 + i * 0.201, 0.029, 0.264, 0.021);
    }

    orb(body, paint, s * 1.103, 2.965, -1.024, 0.091, 0.062, 0.741, 8);
};

const tier = (y, z, h) => [
    [-h, y, z + 0.155],
    [-h * 0.97, y, z + 0.058],
    [-h * 0.882, y, z],
    [h * 0.882, y, z],
    [h * 0.97, y, z + 0.058],
    [h, y, z + 0.155],
];

const face = (builder, materials, label) => {
    const {box, rod, skin, orb} = builder,
        {body, trim, chrome, glass} = materials;

    skin(
        body,
        paint,
        [
            tier(0.983, -3.933, 1.154),
            tier(1.34, -3.946, 1.176),
            tier(1.89, -3.925, 1.181),
            tier(1.969, -3.911, 1.172),
        ],
        true,
    );

    box(trim, black, 0, 0.701, -3.819, 2.392, 0.637, 0.301);
    box(trim, 0x3e_44_4a, 0, 0.704, -3.982, 2.36, 0.569, 0.045);
    box(trim, black, 0, 0.724, -4.01, 1.221, 0.471, 0.018);

    for (const y of [0.535, 0.841, 0.914]) {
        box(trim, steel, 0, y, -4.031, 1.174, 0.026, 0.031);
    }

    label(builder, 'plate1', 0, 0.669, -4.041, 0.529, 0.116, PI);
    box(trim, ink, 0, 1.148, -3.961, 1.656, 0.209, 0.029);

    for (let i = 0; i < 3; i++) {
        box(trim, steel, 0, 1.078 + i * 0.058, -3.982, 1.55, 0.018, 0.019);
    }

    for (let i = 0; i < 5; i++) {
        box(
            body,
            i < 2 ? deep : 0xaf_20_1a,
            0,
            1.366 + i * 0.117,
            -3.949 + i * 0.004,
            1.963,
            0.029,
            0.029,
        );
    }

    for (const s of [-1, 1]) {
        box(body, cream, s * 0.155, 1.615, -3.971, 0.179, 0.587, 0.018, 0, -0.041);
        box(trim, 0x0d_15_23, s * 0.873, 0.762, -4.012, 0.476, 0.289, 0.027);
        box(chrome, 0x7c_86_8b, s * 0.876, 0.771, -4.032, 0.406, 0.202, 0.019);
        box(materials.glow, 0xd6_6a_20, s * 1.057, 0.772, -4.052, 0.068, 0.181, 0.019);

        for (const x of [0.754, 0.932]) {
            orb(chrome, silver, s * x, 0.768, -4.046, 0.083, 0.086, 0.029, 9);
            orb(materials.glow, 0xff_ed_d5, s * x, 0.768, -4.068, 0.064, 0.067, 0.017, 9);
        }

        orb(trim, ink, s * 0.604, 0.911, -4.039, 0.044, 0.036, 0.023, 7);
        box(trim, black, s * 0.805, 1.757, -3.948, 0.267, 0.076, 0.031);
        box(trim, ink, s * 0.481, 1.93, -3.922, 0.212, 0.049, 0.033);
    }

    box(trim, ink, 0, 1.41, -3.991, 0.649, 0.128, 0.022);
    label(builder, 'make', 0, 1.413, -4.016, 0.624, 0.103, PI);
    box(trim, 0x39_3e_40, 0, 1.279, -3.998, 0.331, 0.089, 0.025);
    orb(chrome, silver, 0, 1.275, -4.015, 0.057, 0.06, 0.02, 10);
    orb(trim, ink, 0, 1.275, -4.028, 0.04, 0.043, 0.012, 10);

    const base = tier(1.924, -3.921, 1.181),
        top = tier(2.777, -3.669, 1.151);

    const a = tier(1.971, -3.923, 1.142),
        b = tier(2.731, -3.683, 1.116);

    skin(trim, black, [base, a], true);
    skin(glass, 0x3e_51_64, [a, b], true);
    skin(trim, black, [b, top], true);

    for (const j of [0, 5]) {
        const s = j ? 1 : -1;

        skin(trim, black, [
            [base[j], a[j]],
            [top[j], b[j]],
        ]);

        rod(body, cream, [s * 1.175, 1.936, -3.811], [s * 1.155, 2.786, -3.557], 0.066);
        rod(trim, ink, a[j], b[j], 0.034);
    }

    box(trim, ink, 0, 2.749, -3.538, 2.151, 0.065, 0.132);
    box(trim, black, 0, 2.664, -3.544, 0.289, 0.088, 0.052);
    box(trim, 0x30_35_3b, -0.626, 1.992, -3.198, 0.61, 0.163, 0.467);
    box(trim, 0x42_41_43, 0.536, 1.977, -3.455, 0.683, 0.109, 0.493);

    for (const x of [-0.741, -0.09, 0.575]) {
        rod(trim, black, [x + 0.182, 1.948, -3.968], [x - 0.04, 2.059, -3.928], 0.029);
        rod(trim, black, [x - 0.292, 2.073, -3.928], [x + 0.26, 2.03, -3.951], 0.026);
    }

    skin(
        body,
        paint,
        [tier(2.769, -3.682, 1.13), tier(2.885, -3.653, 1.134), tier(2.974, -3.484, 1.058)],
        true,
    );

    box(body, paint, 0, 2.89, -1.917, 2.307, 0.188, 3.257);
    box(trim, black, 0, 1.865, -3.443, 2.179, 0.21, 0.558);
    box(body, paint, 0, 1.426, -2.514, 2.304, 0.473, 1.39);
    box(trim, 0x3b_41_47, 0, 1.972, -1.797, 2.314, 1.843, 0.117);
    box(body, paint, 0, 1.983, -1.08, 2.285, 1.95, 1.414);
    const sit = createPassengerBuilder(builder, trim, 'fire');

    for (const s of [-1, 1]) {
        box(trim, black, s * 0.641, 1.917, -2.079, 0.55, 0.872, 0.25);
        sit(s * 0.641, -2.513, 1.718, 0x36_40_48, s < 0);
    }

    builder.geometry(
        trim,
        black,
        new T.TorusGeometry(0.23, 0.021, 7, 18),
        -0.638,
        2.083,
        -2.92,
        1,
        1,
        1,
        0,
        -1.191,
    );
};

const rollDoor = (builder, materials, x, y, z, w, h, a = 0) => {
    builder.pose(x, y, z, a, () => {
        builder.box(materials.trim, black, 0, 0, 0, w, h, 0.051);
        builder.box(materials.chrome, 0xad_b3_b4, 0, 0, 0.033, w - 0.08, h - 0.104, 0.034);
        const n = Math.floor(h / 0.094);

        for (let i = 1; i < n; i++) {
            const v = -h * 0.5 + (i * h) / n;
            builder.box(materials.chrome, 0x64_6e_77, 0, v, 0.056, w - 0.067, 0.011, 0.014);
            builder.box(materials.chrome, 0xd4_d8_d6, 0, v - 0.017, 0.053, w - 0.067, 0.006, 0.014);
        }

        for (const s of [-1, 1]) {
            builder.box(materials.chrome, silver, s * (w * 0.5 - 0.021), 0, 0.052, 0.044, h, 0.027);

            builder.box(
                materials.trim,
                ink,
                s * w * 0.326,
                -h * 0.5 + 0.132,
                0.079,
                0.041,
                0.093,
                0.092,
            );
        }

        builder.box(materials.chrome, steel, 0, -h * 0.5 + 0.136, 0.132, w * 0.729, 0.033, 0.036);
    });
};

const tank = (builder, materials, label) => {
    const {box, rod, drum, orb} = builder,
        {body, trim, chrome} = materials;

    box(trim, ink, 0, 0.718, -0.227, 1.684, 0.336, 6.925);
    box(body, paint, 0, 2.104, 1.78, 2.376, 1.943, 4.027);
    box(trim, deep, 0, 1.277, 1.806, 2.399, 0.269, 3.994);
    box(body, paint, 0, 1.047, 0.339, 2.38, 0.592, 1.142);
    box(body, paint, 0, 1.043, 3.094, 2.384, 0.638, 1.391);
    box(chrome, 0xbc_c4_c5, 0, 3.083, 1.8, 2.373, 0.042, 3.972);

    for (const s of [-1, 1]) {
        const a = -s * PI * 0.5;
        rollDoor(builder, materials, s * 1.194, 1.916, 0.339, 1.013, 1.932, a);
        rollDoor(builder, materials, s * 1.194, 1.901, 3.132, 1.196, 1.961, a);
        box(body, cream, 1.204 * s, 1.972, 1.714, 0.041, 0.245, 1.731);

        for (let i = 0; i < 5; i++) {
            box(body, 0xa8_19_16, s * 1.197, 1.448 + i * 0.35, 1.685, 0.038, 0.03, 1.643);
        }

        label(builder, 'tank', 1.227 * s, 2.421, 1.694, 1.174, 0.241, a);
        label(builder, 'line', 1.232 * s, 1.988, 1.734, 1.523, 0.174, a);
        box(body, paint, s * 1.183, 1.176, 1.706, 0.244, 0.16, 1.415);
        box(trim, black, s * 1.064, 0.883, 0.985, 0.341, 0.602, 0.062);
        box(trim, rubber, s * 1.066, 0.714, 2.392, 0.357, 0.913, 0.055);

        for (const z of [0.324, 3.171]) {
            box(chrome, silver, s * 1.099, 0.803, z, 0.36, 0.076, z < 1 ? 1.189 : 1.442);
            box(materials.glow, 0xef_a0_20, s * 1.221, 0.912, z, 0.042, 0.065, 0.141);
        }

        for (const z of [0.156, 2.411, 3.47]) {
            box(trim, ink, s * 1.205, 2.977, z, 0.044, 0.059, 0.14);
        }

        box(chrome, steel, 1.225 * s, 3.062, 1.794, 0.054, 0.041, 4.053);
    }

    rollDoor(builder, materials, 0, 1.867, 3.826, 1.668, 1.78);
    box(body, paint, 0, 1.865, 3.811, 2.427, 2.35, 0.034);
    box(trim, black, 0, 0.563, 3.798, 2.461, 0.206, 0.253);
    box(chrome, steel, 0, 0.529, 3.945, 2.318, 0.032, 0.05);

    for (const s of [-1, 1]) {
        box(trim, ink, s * 1.066, 0.802, 3.839, 0.283, 0.184, 0.073);
        box(materials.rear, 0xff_10_10, s * 1.114, 0.811, 3.887, 0.115, 0.129, 0.036);
        box(materials.glow, 0xb5_5e_1f, s * 0.989, 0.811, 3.887, 0.124, 0.129, 0.036);
        box(materials.rear, 0xfb_25_25, s * 0.963, 2.942, 3.843, 0.139, 0.058, 0.048);
        box(body, cream, s * 1.081, 2.101, 3.843, 0.242, 0.556, 0.049);
        orb(chrome, silver, s * 0.514, 0.823, 3.884, 0.091, 0.092, 0.057, 8);
        orb(trim, ink, s * 0.514, 0.823, 3.937, 0.066, 0.062, 0.032, 8);
    }

    label(builder, 'service', 0, 2.926, 3.853, 1.59, 0.197);
    box(trim, ink, 0, 0.823, 3.857, 0.568, 0.161, 0.064);
    label(builder, 'plate1', 0, 0.823, 3.896, 0.519, 0.111);

    // folded roof ladder and the fixed ladder at the rear
    for (const x of [0.783, 1.166]) {
        rod(chrome, silver, [x, 0.579, 3.978], [x, 3.264, 3.978], 0.038);
        rod(chrome, silver, [x, 3.264, 3.978], [x, 3.268, 3.587], 0.038);
    }

    for (let i = 0; i < 10; i++) {
        box(chrome, steel, 0.975, 0.613 + 0.279 * i, 3.978, 0.381, 0.043, 0.039);
    }

    for (const x of [-0.863, -0.593, 0.875]) {
        for (const z of [0.238, 1.987, 3.207]) {
            box(trim, black, x, 3.173, z, 0.197, 0.193, 0.162);
        }

        builder.geometry(
            chrome,
            0xbe_c5_c8,
            new T.CylinderGeometry(0.119, 0.119, 3.709, 12),
            x,
            3.292,
            1.821,
            1,
            1,
            1,
            0,
            PI * 0.5,
        );

        for (const z of [-0.044, 3.661]) {
            box(trim, steel, x, 3.297, z, 0.181, 0.18, 0.023);
        }
    }

    for (const z of [-0.461, 0.611, 2.611, 3.576]) {
        box(trim, steel, 0, 3.177, z, 0.923, 0.063, 0.137);
    }

    for (let j = 0; j < 2; j++) {
        const y = 3.239 + j * 0.097;

        for (const s of [-1, 1]) {
            box(chrome, 0xa3_a8_a9, s * (0.291 - j * 0.037), y, 1.346, 0.046, 0.09, 4.737);
        }

        for (let i = 0; i < 14; i++) {
            box(chrome, 0x90_99_9c, 0, y, -0.883 + i * 0.34, 0.57, 0.031, 0.039);
        }
    }

    drum(body, scarlet, -0.711, 3.153, -0.614, 0.223, 0.126, 0.226, 16);
};

export const buildFireEngine = (p, m, label) => {
    face(p, m, label);

    for (const s of [-1, 1]) {
        side(p, m, label, s);
    }

    tank(p, m, label);
};
