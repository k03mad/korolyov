import {FUEL_TRUCK} from '../simulation/fleet.js';

import {
    coat,
    RUBBER,
    INK,
    PLASTIC,
    STEEL,
    ZINC,
    RED,
    ORANGE,
    mirrors,
    interior,
} from './body-parts.js';

const {PI} = Math;
const tyreWall = 0x20_24_26;
const iron = 0x4a_4b_4e;
const matte = 0x20_23_28;
const band = 0xeb_ad_43;

// cab over the front axle, paired mirrors, foot wells and tandem rear suspension
const cab = g => {
    const {p: builder, box, rod, orb, pane, curve, near, spec, m, end: e, kind} = g;
    const nose = -e;
    const axle = -spec.front;
    const c = nose + 1.031;
    box(PLASTIC, 0, 1.102, c, 2.117, 0.274, 1.784);
    box(coat, 0, 1.634, c, 2.288, 0.88, 1.916);
    box(coat, 0, 2.414, nose + 1.902, 2.204, 0.932, 0.192);
    box(matte, 0, 1.029, nose + 0.168, 2.185, 0.151, 0.22);
    box(coat, 0, 0.686, nose + 0.212, 2.366, 0.53, 0.385);
    box(INK, 0, 0.703, nose + 0.014, 1.262, 0.197, 0.038);
    box(iron, 0, 0.492, nose + 0.012, 2.172, 0.043, 0.041);
    box(coat, 0, 2.927, c + 0.032, 2.208, 0.197, 1.807);
    box(coat, 0, 3.019, c + 0.046, 2.145, 0.056, 1.712);
    box(PLASTIC, 0, 2.806, nose + 0.121, 2.142, 0.177, 0.267, 0, 0.138);
    box(RUBBER, 0, 1.992, nose + 0.098, 2.079, 0.101, 0.092);
    const glassY = 2.033;

    pane([
        [
            [-1.034, glassY, nose + 0.137],
            [0, glassY, nose + 0.071],
            [1.034, glassY, nose + 0.137],
        ],
        [
            [-0.989, 2.815, nose + 0.248],
            [0, 2.815, nose + 0.195],
            [0.989, 2.815, nose + 0.248],
        ],
    ]);

    box(INK, 0, 1.526, nose + 0.067, 1.684, 0.357, 0.132);
    box(coat, 0, 1.534, nose - 0.006, 1.67, 0.077, 0.034);
    box(ZINC, 0, 1.703, nose + 0.003, 1.631, 0.025, 0.048);
    box(ZINC, 0, 1.368, nose + 0.003, 1.631, 0.023, 0.048);
    box(INK, 0, 1.213, nose + 0.013, 1.934, 0.071, 0.091);
    box(INK, 0, 0.515, nose - 0.003, 0.614, 0.171, 0.039);

    for (const s of [-1, 1]) {
        box(coat, s * 1.012, 1.631, nose + 0.086, 0.322, 0.643, 0.118, s * 0.082);
        box(STEEL, s * 0.935, 0.727, nose + 0.008, 0.461, 0.244, 0.061);
        box(0xe0_de_d2, s * 0.889, 0.732, nose - 0.011, 0.339, 0.192, 0.054);
        box(ORANGE, s * 1.11, 0.732, nose - 0.024, 0.09, 0.192, 0.049);
        box(0xeb_e0_c4, s * 0.896, 0.506, nose - 0.003, 0.194, 0.049, 0.043);
        box(INK, s * 1.072, 0.657, nose + 0.499, 0.251, 0.604, 0.426);
        box(coat, s * 1.173, 0.742, nose + 0.384, 0.072, 0.571, 0.081);
        box(coat, s * 1.057, 0.365, nose + 0.52, 0.312, 0.073, 0.521);
        box(iron, s * 1.065, 0.645, nose + 0.517, 0.322, 0.072, 0.33);
        box(coat, s * 1.133, 1.237, c + 0.117, 0.121, 0.348, 1.756);
        box(RUBBER, s * 0.992, 0.599, axle + 0.669, 0.48, 0.867, 0.056);
        curve(tyreWall, s * 1.222, axle, 0.62, 0.728, 0.351);
        curve(coat, s * 1.223, axle, 0.663, 0.794, 0.352);
        box(coat, s * 1.089, 2.448, nose + 1.727, 0.111, 0.876, 0.473);
        box(coat, s * 1.084, 2.457, nose + 0.236, 0.158, 0.813, 0.235, 0, 0.127);

        pane([
            [
                [s * 1.139, 2.03, nose + 0.317],
                [s * 1.14, 2.036, nose + 1.51],
            ],
            [
                [s * 1.121, 2.836, nose + 0.42],
                [s * 1.121, 2.836, nose + 1.51],
            ],
        ]);

        box(RUBBER, s * 1.148, 2.419, nose + 1.504, 0.04, 0.875, 0.062);
        box(RUBBER, s * 1.146, 2.002, nose + 0.901, 0.036, 0.055, 1.237);
        box(INK, s * 1.163, 1.893, nose + 1.299, 0.067, 0.077, 0.238);
        box(ORANGE, s * 1.174, 1.914, nose + 0.341, 0.067, 0.089, 0.147);

        if (!near) {
            continue;
        }

        for (const z of [0.693, 1.672]) {
            box(INK, s * 1.15, 1.7, nose + z, 0.016, 0.537, 0.013);
        }

        box(0xd0_d0_ce, s * 1.192, 1.901, nose + 1.299, 0.032, 0.024, 0.191);
        box(STEEL, s * 1.171, 0.514, nose + 0.51, 0.041, 0.046, 0.262);
        box(RUBBER, s * 1.167, 1.475, nose + 0.945, 0.052, 0.025, 1.052);

        for (let i = 0; i < 5; i++) {
            box(STEEL, s * 1.135, 0.391, nose + 0.373 + i * 0.082, 0.198, 0.039, 0.037);
        }

        box(0x95_96_94, s * 0.914, 0.734, nose - 0.043, 0.02, 0.194, 0.01);
        orb(ZINC, s * 0.841, 0.734, nose - 0.039, 0.062, 0.07, 0.023, 9);
        rod(RUBBER, [s * 0.652, 2, nose + 0.025], [s * 0.276, 2.141, nose + 0.045], 0.033);
        rod(RUBBER, [s * 0.771, 2.097, nose + 0.057], [s * 0.104, 2.166, nose + 0.056], 0.027);
        box(RUBBER, s * 1.146, 2.438, nose + 0.684, 0.037, 0.826, 0.027);
        box(RUBBER, s * 1.031, 2.943, nose + 0.201, 0.196, 0.091, 0.092);
        box(ORANGE, s * 1.032, 2.962, nose + 0.15, 0.174, 0.057, 0.024);
    }

    mirrors(g, 2, 2.437, nose + 0.16, 1.337);

    if (near) {
        for (let i = -1; i <= 1; i++) {
            box(ORANGE, i * 0.167, 3.047, c - 0.617, 0.094, 0.064, 0.089);
        }

        for (let i = 0; i < 4; i++) {
            box(iron, 0, 1.393 + 0.077 * i, nose - 0.004, 1.572, 0.019, 0.014);
        }

        orb(ZINC, 0, 1.539, nose - 0.042, 0.103, 0.071, 0.021, 9);
        box(iron, 0, 1.559, nose - 0.063, 0.061, 0.024, 0.014);
        interior(g, c + 0.232, 2.446, 1.247, c - 0.653, 2.003);
    }

    if (kind === FUEL_TRUCK) {
        for (const s of [-1, 1]) {
            const x = s * 0.86;
            builder.drum(m.solid, INK, x, 3.067, c - 0.385, 0.11, 0.08, 0.105);
            builder.drum(m.solid, ORANGE, x, 3.154, c - 0.385, 0.088, 0.149, 0.081);
        }
    }
};

const chassis = g => {
    const {box, curve, spec, near, end: e} = g;
    const {rear, tandem, front} = spec;

    const a = rear - tandem,
        b = rear + tandem;

    const tankZ = (a - front) * 0.5;
    const len = a + front - 1.752;
    box(iron, 0, 0.923, 0.226, 1.662, 0.279, e * 2 - 0.735);
    box(INK, 0, 0.611, e - 0.166, 2.302, 0.152, 0.172);
    box(matte, 0, 0.856, e - 0.149, 2.397, 0.292, 0.177);
    box(matte, 0, 0.838, e - 0.043, 0.581, 0.179, 0.088);

    for (const s of [-1, 1]) {
        box(STEEL, s * 0.954, 0.877, tankZ, 0.486, 0.761, len);
        box(0x62_65_68, s * 0.954, 1.212, tankZ, 0.429, 0.117, len - 0.058);

        for (const q of [-1, 1]) {
            box(iron, s * 0.954, 0.868, tankZ + len * 0.35 * q, 0.514, 0.773, 0.112);
            box(ZINC, s * 1.214, 0.894, tankZ + len * 0.35 * q, 0.037, 0.644, 0.064);
        }

        box(INK, s * 1.008, 0.796, b + 0.627, 0.451, 0.694, 0.081);
        box(tyreWall, s * 0.942, 1.195, rear, 0.583, 0.079, 1.87);

        for (const z of [a, b]) {
            curve(tyreWall, s * 1.24, z, 0.601, 0.669, 0.516);
        }

        box(RUBBER, s * 0.974, 0.397, b + 0.605, 0.511, 0.363, 0.047);
        box(RED, s * 1.022, 0.841, e - 0.041, 0.214, 0.149, 0.061);
        box(ORANGE, s * 1.169, 0.841, e - 0.041, 0.068, 0.134, 0.053);
        box(ZINC, s * 0.874, 0.84, e - 0.041, 0.072, 0.134, 0.053);

        if (near) {
            box(iron, s * 0.586, 0.624, e - 0.613, 0.146, 0.181, 0.892, 0, 0.11);
            box(STEEL, s * 0.743, 0.655, e - 0.052, 0.169, 0.049, 0.071);
            box(0xdf_b8_17, s * 1.192, 1.23, a - 0.168, 0.06, 0.06, 0.131);
            box(0xd4_bf_7b, s * 1.183, 0.794, tankZ - 0.223, 0.051, 0.059, 0.093);

            for (let j = 0; j < 3; j++) {
                box(STEEL, s * 0.522, 0.404 + j * 0.069, rear, 0.126, 0.055, 1.831 - j * 0.214);
            }
        }
    }
};

const tipper = g => {
    const {box, rod, near, skin, end: e} = g;
    const tail = e - 0.049;
    const front = -1.52;

    const bottom = 1.391,
        top = 2.771;

    box(iron, 0, 1.26, 0.934, 2.213, 0.152, 4.223);
    box(coat, 0, 1.381, 0.951, 2.395, 0.134, 4.039);
    box(0x95_50_32, 0, 1.452, 0.961, 2.215, 0.029, 3.936);
    const rough = 0x7d_56_3e;

    for (const s of [-1, 1]) {
        const x = s * 1.159;

        for (const q of [1, -1]) {
            const u = x + q * s * 0.042;

            skin(
                q > 0 ? coat : rough,
                [
                    [
                        [u, bottom, -1.073],
                        [u, bottom, 2.983],
                    ],
                    [
                        [u, top, front],
                        [u, top, tail],
                    ],
                ],
                s * q > 0,
            );
        }

        box(coat, x, top, 0.9, 0.154, 0.123, 4.868);
        box(coat, x, 1.387, 0.961, 0.147, 0.122, 4.176);
        rod(coat, [s * 1.205, bottom, -1.038], [s * 1.205, top + 0.128, front], 0.121, 0.181);
        rod(coat, [s * 1.205, bottom, 2.956], [s * 1.205, top + 0.107, tail], 0.129, 0.151);

        for (let j = 1; j <= 4; j++) {
            const u = front + j * 0.963;
            rod(coat, [s * 1.211, bottom, -1.076 + j * 0.813], [s * 1.211, top, u], 0.102, 0.098);

            if (near) {
                box(band, s * 1.201, 1.793, -1.629 + j * 0.873, 0.015, 0.066, 0.631);
            }
        }

        rod(
            coat,
            [s * 1.202, bottom + 0.042, -1.063],
            [s * 1.202, top + 0.116, front],
            0.122,
            0.185,
        );

        for (const z of [-1.144, 2.91]) {
            box(ORANGE, s * 1.214, 1.513, z, 0.089, 0.054, 0.126);
        }

        box(coat, s * 1.109, 2.798, tail - 0.036, 0.192, 0.297, 0.178);

        if (near) {
            box(INK, s * 1.125, 2.858, tail + 0.046, 0.11, 0.112, 0.046);
            box(ZINC, s * 1.125, 2.858, tail + 0.076, 0.071, 0.071, 0.017);
            box(RED, s * 0.846, 1.557, 3.044, 0.326, 0.075, 0.026, 0, 0.244);

            for (const q of [0.337, 0.935]) {
                rod(coat, [s * q, bottom, 3.042], [s * q, top, tail + 0.032], 0.119, 0.136);
            }

            rod(STEEL, [s * 0.681, 1.287, 3.054], [s * 0.681, 1.526, 3.101], 0.097);
            box(matte, s * 0.681, 1.269, 3.064, 0.198, 0.087, 0.168);
        }
    }

    box(coat, 0, 2.11, -1.31, 2.289, 1.486, 0.134, 0, -0.309);
    box(coat, 0, 2.063, 3.136, 2.293, 1.44, 0.115, 0, 0.228);
    box(coat, 0, top, tail, 2.363, 0.144, 0.158);
    box(coat, 0, 1.414, 3.011, 2.354, 0.151, 0.162);
    box(coat, 0, 2.972, -1.642, 2.376, 0.093, 0.534, 0, 0.233);
};

const cistern = g => {
    const {p: builder, m, box, rod, orb, near, end: e} = g;
    const enamel = 0xba_27_25;
    const cap = 0x9b_23_23;
    const y = 2.26;
    const u = -1.875;
    const v = 3.677;
    const z = (v + u) * 0.5;

    const drum = (col, at, r, d) =>
        builder.pose(
            0,
            y,
            at,
            0,
            () => {
                builder.drum(m.solid, col, 0, 0, 0, r, d, r, near ? 32 : 16, 0, 0.809);
            },
            1,
            PI * 0.5,
        );

    drum(enamel, z, 1.229, v - u);

    for (const k of [u, v]) {
        orb(enamel, 0, y, k, 1.229, 0.996, 0.165, near ? 24 : 12);
    }

    box(cap, 0, 1.259, z, 1.688, 0.225, v - u + 0.104);
    box(iron, 0, 3.232, z, 0.991, 0.062, v - u - 0.028);

    for (let i = -1; i <= 1; i++) {
        const at = z + i * 1.838;
        builder.drum(m.solid, cap, 0, 3.226, at, 0.366, 0.284, 0.366, 14);
        builder.drum(m.solid, enamel, 0, 3.383, at, 0.414, 0.068, 0.414, 14);

        if (near) {
            box(INK, 0, 3.445, at, 0.621, 0.041, 0.036);

            for (const s of [-1, 1]) {
                box(ZINC, s * 0.289, 3.421, at, 0.051, 0.122, 0.047);
            }
        }
    }

    for (const s of [-1, 1]) {
        box(INK, s * 0.51, 3.461, z, 0.039, 0.039, v - u - 0.127);

        for (let j = 0; j <= 4; j++) {
            box(iron, s * 0.51, 3.339, u + 0.092 + j * 1.341, 0.036, 0.256, 0.052);
        }

        box(0xf5_c1_55, s * 1.219, 2.046, z, 0.034, 0.064, v - u - 0.084);

        if (s === 1) {
            for (const at of [u + 0.061, z - 0.926, z + 0.926, v - 0.061]) {
                drum(cap, at, 1.233, 0.043);
            }
        }

        box(matte, s * 1.049, 1.273, z, 0.338, 0.181, v - u);
        box(STEEL, s * 1.059, 1.458, z, 0.307, 0.136, v - u - 0.031);
        box(ORANGE, s * 1.182, 1.45, v, 0.047, 0.067, 0.123);
        box(iron, s * 0.684, 2.327, v + 0.331, 0.051, 2.02, 0.054);

        if (near) {
            box(0xe4_c6_43, s * 1.222, 2.118, v - 0.091, 0.045, 0.995, 0.056);

            for (let j = 0; j < 4; j++) {
                box(iron, s * 1.199, 1.476, u + 0.31 + j * 1.574, 0.061, 0.231, 0.067);
            }

            box(RED, s * 0.351, 1.016, e - 0.641, 0.442, 0.344, 0.764);
            box(INK, s * 0.293, 0.994, e - 0.216, 0.131, 0.142, 0.182);
            box(ZINC, s * 0.303, 0.994, e - 0.119, 0.156, 0.162, 0.074);
            box(INK, s * 0.303, 0.994, e - 0.074, 0.116, 0.111, 0.024);
        }
    }

    for (const x of [0.426, 0.879]) {
        rod(INK, [x, 1.024, v + 0.464], [x, 3.51, v + 0.394], 0.049);
        rod(INK, [x, 3.51, v + 0.394], [x, 3.487, v - 0.013], 0.043);

        if (near) {
            for (const h of [1.459, 2.568]) {
                rod(iron, [x, h, v + 0.396], [x, h, v + 0.071], 0.038);
            }
        }
    }

    for (let j = 0; j < 9; j++) {
        box(iron, 0.652, 1.184 + 0.267 * j, v + 0.447 - j * 0.006, 0.468, 0.039, 0.053);
    }

    box(RED, -0.613, 1.809, v + 0.143, 0.198, 0.578, 0.232);
    box(RUBBER, -0.61, 1.812, v + 0.258, 0.403, 0.304, 0.023);
    box(cap, -0.313, 2.601, v + 0.11, 1.16, 0.19, 0.099);
};

export const buildLorry = g => {
    cab(g);
    chassis(g);

    if (g.kind === FUEL_TRUCK) {
        cistern(g);
    } else {
        tipper(g);
    }
};
