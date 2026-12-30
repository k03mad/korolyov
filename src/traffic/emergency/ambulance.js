import * as T from 'three';

import {buildVanFront} from '../transit/minibus.js';
import {createPassengerBuilder} from '../transit/passengers.js';

const {PI} = Math;
const paint = 0xe6_e7_e5;
const black = 0x17_1c_22;
const rubber = 0x28_2b_30;
const glass = 0x19_25_2c;
const red = 0xc3_1c_1c;
const gray = 0xa9_ab_ae;
const steel = 0x61_66_68;

const flank = (builder, materials, label, s) => {
    const {body, trim, chrome, window} = materials;
    const {box, rod, skin, orb} = builder;

    const X = 1.032 * s,
        a = -s * PI * 0.5;

    const sheet = (mat, tint, top, bottom, dx = 0, u = dx) => {
        const row = (v, x) => v.map(([z, y]) => [X + s * x, y, z]);
        skin(mat, tint, [row(bottom, dx), row(top, u)], s > 0);
    };

    // arch mouldings, sill and the pressed waist of the sliding side door
    for (const [z, from, to, finish] of [
        [-2.139, -2.576, -1.621, -1.427],
        [1.417, 0.806, 2.77, 0.851],
    ]) {
        const chain = Array.from({length: 17}, (_, i) => [
            z - 0.435 * Math.cos((i * PI) / 16),
            0.339 + 0.435 * Math.sin((i * PI) / 16),
        ]);

        const lip = chain.map(([v, y]) => [z + (v - z) * 1.063, 0.339 + (y - 0.339) * 1.072]);
        const edge = [[from, 0.324], ...chain, [to, 0.324]];

        sheet(
            body,
            paint,
            edge.map(([v]) => [v, finish < 0 ? 0.872 : finish]),
            edge,
            -0.026,
            0,
        );

        sheet(trim, black, chain, chain, -0.231, -0.022);
        sheet(body, 0xd7_d8_d6, lip, chain, -0.014, 0.018);
        sheet(body, paint, lip, lip, -0.049, 0.017);

        builder.line(
            trim,
            rubber,
            chain.map(([v, y]) => [s * 1.013, y, v]),
            0.018,
        );

        box(trim, black, 0.883 * s, 0.262, z + 0.46, 0.279, 0.267, 0.026, 0, 0.151);
    }

    box(body, paint, X - s * 0.037, 0.591, -0.404, 0.075, 0.525, 2.465);
    box(body, paint, X - s * 0.03, 1.119, 0.309, 0.059, 0.552, 4.958);
    box(trim, black, X, 0.327, -0.37, 0.047, 0.044, 2.501);
    box(body, gray, X, 0.385, -0.378, 0.013, 0.024, 2.447);
    box(body, gray, X, 0.385, 2.358, 0.013, 0.024, 0.828);
    box(trim, steel, X, 0.463, -0.169, 0.016, 0.018, 1.437);
    // the glass sits in a rolled door frame and the sloped A-pillar joins the bonnet
    const side = (z, y, push = 0) => [s * (1.031 + push - Math.max(0, y - 1.328) * 0.062), y, z];

    const panel = (col, pts, depth = 0) => {
        const rim = pts.map(([z, y]) => side(z, y, depth));
        skin(body, col, [rim, rim.map(() => rim[0])], s < 0);
    };

    const sill = [
        [-2.219, 1.321],
        [-1.147, 1.366],
        [-1.109, 1.39],
        [-0.954, 1.385],
    ];

    const path = [
        [-2.207, 1.339],
        [-1.555, 1.896],
        [-1.435, 1.982],
        [-1.362, 2.008],
        [-1.131, 2.007],
        [-1.073, 1.983],
        [-1.052, 1.937],
        [-1.034, 1.437],
        [-1.058, 1.394],
        [-1.112, 1.371],
        [-2.207, 1.339],
    ];

    const outer = path.map(([v, y]) => side(v, y, 0.011));

    const inner = path.map(([v, y]) =>
        side(-1.489 + (v + 1.489) * 0.934, 1.689 + (y - 1.689) * 0.911, 0.015),
    );

    skin(trim, black, [outer, inner], s > 0);
    skin(materials.glass, 0x59_72_82, [inner, inner.map(() => side(-1.312, 1.612, 0.015))], s > 0);
    builder.line(body, 0xd3_d7_da, outer, 0.018, 0.02, 6);
    rod(trim, black, side(-1.817, 1.34, 0.017), side(-1.793, 1.69, 0.019), 0.038, 0.033);

    panel(
        black,
        [
            [-2.376, 1.283],
            [-2.342, 1.323],
            [-1.851, 1.669],
            [-1.793, 1.674],
            [-1.827, 1.318],
        ],
        0.022,
    );

    panel(paint, [
        [-2.389, 1.287],
        [-2.116, 1.419],
        [-1.326, 2.087],
        [-1.1, 2.087],
        [-1.131, 2.007],
        [-1.362, 2.008],
        [-1.435, 1.982],
        [-1.555, 1.896],
    ]);

    panel(paint, [
        [-1.164, 1.357],
        [-1.109, 1.39],
        [-1.037, 1.437],
        [-1.052, 1.937],
        [-1.131, 2.007],
        [-1.1, 2.088],
        [-0.824, 2.064],
        [-0.823, 1.351],
    ]);

    panel(paint, sill, 0.005);

    panel(
        paint,
        [
            [-2.457, 1.084],
            [-2.184, 1.119],
            [-2.185, 1.394],
            [-2.39, 1.275],
        ],
        0.003,
    );

    sheet(
        body,
        paint,
        [
            [-0.875, 2.061],
            [2.701, 2.061],
        ],
        [
            [-0.875, 1.351],
            [2.801, 1.351],
        ],
        0,
        -0.038,
    );

    sheet(
        body,
        paint,
        [
            [-0.654, 2.548],
            [2.636, 2.601],
        ],
        [
            [-1.407, 2.061],
            [2.701, 2.061],
        ],
        -0.038,
        -0.105,
    );

    sheet(
        body,
        paint,
        [
            [-0.674, 2.609],
            [2.581, 2.632],
        ],
        [
            [-0.654, 2.548],
            [2.636, 2.601],
        ],
        -0.105,
        -0.162,
    );

    for (const [h, depth, tint] of [
        [2.211, 0.008, gray],
        [2.224, 0.013, paint],
        [2.344, 0.017, 0xee_ee_ec],
    ]) {
        const x = (0.994 - 0.137 * (h - 2.057) + depth) * s;
        rod(body, tint, [x, h, -0.706], [x, h, 2.486], 0.021, 0.021);
    }

    for (const [z, y, x] of [
        [-0.835, 2.407, 0.963],
        [2.42, 2.439, 0.96],
    ]) {
        box(trim, steel, s * x, y, z, 0.048, 0.045, 0.147);
        box(body, paint, s * (x + 0.021), y + 0.033, z, 0.061, 0.084, 0.173);
    }

    box(body, red, 1.037 * s, 1.193, 0.213, 0.023, 0.163, 5.148);

    for (const h of [1.093, 1.293]) {
        box(body, red, 1.036 * s, h, 0.217, 0.022, 0.012, 5.126);
    }

    // curved join between the front quarter panel and the bumper
    const rows = [
        [0.376, 0.981, -2.496, -2.574, 0.432],
        [0.505, 1.011, -2.445, -2.542, 0.505],
        [0.775, 1.018, -2.332, -2.455, 0.626],
        [0.837, 1.011, -2.178, -2.364, 0.707],
    ].map(([y, r, v, l, t]) => [
        [s * r, y, v - 0.017],
        [1.025 * s, y, v + 0.064],
        [s * 1.028, t, l],
    ]);

    skin(body, 0x43_49_56, rows, s < 0);

    const wing = [
        [0.839, 1.007, -2.233, -2.361, 0.696],
        [1.051, 1.005, -2.337, -2.257, 0.807],
        [1.162, 0.989, -2.319, -2.177, 0.889],
        [1.397, 0.985, -2.099, -2.041, 1.353],
    ].map(([y, r, v, l, t]) => [
        [s * r, y, v],
        [s * 1.021, (y + t) * 0.5, v - 0.022],
        [s * 1.032, t, l],
    ]);

    skin(body, paint, wing, s > 0);
    box(trim, black, s * 1.042, 1.003, -2.266, 0.019, 0.058, 0.131);
    box(body, 0xd9_d8_d1, s * 1.059, 1.004, -2.266, 0.019, 0.04, 0.108);

    builder.line(
        body,
        0xd9_da_da,
        [
            side(-1.66, 0.814, 0.008),
            side(-1.579, 0.838, 0.008),
            side(-1.097, 0.838, 0.008),
            side(-1.281, 0.959, 0.008),
            side(-1.573, 1.011, 0.008),
        ],
        0.02,
    );

    for (const h of [0.445, 0.483]) {
        box(body, h < 0.48 ? gray : paint, s * 1.034, h, -0.371, 0.016, 0.024, 2.453);
    }

    for (const [z, top] of [
        [-2.364, 1.269],
        [-0.908, 2.083],
        [0.384, 2.554],
        [0.94, 2.557],
    ]) {
        if (s < 0 && z > 0) {
            continue;
        }

        let base;

        if (z > 0) {
            base = 0.354;
        } else {
            base = z < -1.8 ? 0.786 : 0.391;
        }

        rod(trim, steel, [s * 1.053, base, z], [s * 1.053, 1.391, z], 0.009, 0.008);

        rod(
            trim,
            steel,
            [s * 1.053, 1.391, z],
            [s * (1.053 - 0.046 * (top - 1.39)), top, z],
            0.008,
            0.009,
        );
    }

    for (const z of [-1.072, ...(s === 1 ? [-0.711] : [])]) {
        orb(trim, gray, s * 1.057, 1.203, z, 0.025, 0.079, 0.159, 9);
        orb(trim, black, s * 1.068, 1.203, z, 0.021, 0.061, 0.137, 8);
        box(trim, rubber, 1.09 * s, 1.215, z, 0.026, 0.041, 0.178);
    }

    for (const z of [0.188, 2.432]) {
        box(materials.glow, 0xcd_62_17, s * 1.036, 0.692, z, 0.021, 0.041, 0.097);
    }

    if (s > 0) {
        box(trim, rubber, s * 1.044, 1.298, 1.558, 0.039, 0.043, 2.24);
        box(chrome, gray, s * 1.076, 1.314, 1.568, 0.018, 0.02, 2.131);
        box(trim, black, s * 1.016, 1.661, -0.256, 0.039, 0.708, 1.171);
        box(window, glass, s * 1.039, 1.66, -0.251, 0.015, 0.643, 1.101);
        box(trim, black, s * 1.051, 1.66, -0.237, 0.027, 0.653, 0.03);
        label(builder, 'call', 1.064, 1.679, -0.264, 0.947, 0.332, a);
        box(chrome, steel, 1.027, 0.294, -0.223, 0.188, 0.053, 1.432);
    } else {
        box(body, 0xd9_dc_d8, -1.018, 1.719, 0.527, 0.029, 0.694, 2.134);
        box(body, paint, -1.034, 1.72, 0.529, 0.014, 0.619, 2.086);
        label(builder, 'call', -1.048, 1.696, 0.302, 1.041, 0.349, a);
        box(trim, steel, -1.033, 0.736, -0.518, 0.018, 0.213, 0.197);
        box(body, paint, -1.043, 0.731, -0.518, 0.012, 0.191, 0.177);
    }

    label(builder, 'medical', s * 1.057, 1.692, 1.306, 0.596, 0.596, a);
    label(builder, 'med0', s * 1.052, 1.192, 1.603, 0.725, 0.123, a);
    label(builder, 'med1', s * 1.052, 1.192, 0.048, 1.118, 0.119, a);
    label(builder, 'med2', s * 1.052, 1.192, -1.531, 0.673, 0.121, a);
};

const end = (y, r, z) => [
    [-r * 1.054, y, z - 0.171],
    [-r, y, z - 0.042],
    [-r * 0.9, y, z],
    [r * 0.9, y, z],
    [r, y, z - 0.042],
    [r * 1.054, y, z - 0.171],
];

const stern = (builder, materials, label) => {
    const {body, trim, window, chrome} = materials;
    const {box, rod, skin} = builder;

    skin(body, paint, [
        end(0.345, 0.975, 2.887),
        end(0.825, 0.981, 2.895),
        end(1.357, 0.98, 2.89),
        end(2.156, 0.931, 2.824),
        end(2.554, 0.889, 2.722),
        end(2.617, 0.844, 2.685),
    ]);

    box(trim, 0x34_3b_44, 0, 0.334, 2.851, 2.063, 0.167, 0.214);
    box(trim, steel, 0, 0.432, 2.893, 1.76, 0.033, 0.081);
    box(body, red, 0, 1.206, 2.895, 1.859, 0.186, 0.018);
    box(trim, black, 0, 0.885, 2.9, 0.015, 0.91, 0.018);
    rod(trim, black, [0, 1.286, 2.914], [0, 2.163, 2.829], 0.018);
    rod(trim, black, [0, 2.162, 2.837], [0, 2.551, 2.729], 0.014);

    for (const s of [-1, 1]) {
        const x = 0.452 * s;
        box(trim, black, x, 1.674, 2.871, 0.812, 0.699, 0.029, 0, -0.085);
        box(window, glass, x, 1.674, 2.889, 0.766, 0.638, 0.019, 0, -0.085);
        box(trim, black, 0.962 * s, 1.029, 2.876, 0.134, 0.646, 0.089, -s * 0.349);
        box(materials.rear, 0xff_16_16, 0.963 * s, 1.026, 2.924, 0.129, 0.603, 0.037, -s * 0.349);
        box(chrome, 0xca_cd_d4, 0.968 * s, 0.997, 2.946, 0.122, 0.113, 0.016, -s * 0.349);
        box(materials.glow, 0xb6_5a_12, 0.968 * s, 1.233, 2.946, 0.122, 0.073, 0.016, -s * 0.349);

        for (const y of [0.584, 1.864]) {
            box(trim, steel, 0.863 * s, y, y < 1 ? 2.905 : 2.853, 0.092, 0.128, 0.073);
        }

        label(
            builder,
            s > 0 ? 'call' : 'cross',
            x,
            1.679,
            2.924,
            s > 0 ? 0.658 : 0.437,
            s > 0 ? 0.271 : 0.437,
            0,
            -0.085,
        );

        label(builder, s > 0 ? 'med2' : 'med0', x, 1.198, 2.917, 0.665, 0.134);
        box(trim, black, s * 0.81, 0.38, 2.969, 0.151, 0.039, 0.02);
    }

    box(trim, rubber, -0.208, 1.039, 2.927, 0.27, 0.078, 0.049);
    box(trim, black, -0.436, 0.829, 2.923, 0.581, 0.155, 0.069);
    label(builder, 'plate0', -0.436, 0.829, 2.962, 0.521, 0.114);
    label(builder, 'red', 0, 2.279, 2.814, 1.117, 0.18, 0, -0.196);
    box(materials.rear, 0xff_22_17, 0, 2.535, 2.75, 0.338, 0.046, 0.039);
};

const band = (y, x, z) => [
    [-x, y, z + 0.089],
    [-x * 0.65, y, z + 0.022],
    [0, y, z],
    [x * 0.65, y, z + 0.022],
    [x, y, z + 0.089],
];

export const buildAmbulance = (builder, materials, label) => {
    const {body, trim, glass: materialsGlass} = materials;
    const {box, rod, skin} = builder;

    builder.pose(
        0,
        0,
        0.063,
        0,
        () =>
            buildVanFront(
                builder,
                materials,
                (key, x, y, z, w, h, a) => {
                    if (key === 'plate') {
                        label(builder, 'plate0', x, y, z, w, h, a);
                    }
                },
                true,
                true,
            ),
        0.957,
    );

    const low = band(1.386, 0.98, -2.219),
        mouth = band(1.455, 0.933, -2.154);

    const brow = band(2.013, 0.893, -1.47),
        peak = band(2.064, 0.944, -1.406);

    skin(trim, black, [low, mouth], true);
    skin(materialsGlass, 0x53_65_79, [mouth, band(1.781, 0.918, -1.778), brow], true);
    skin(trim, black, [brow, peak], true);

    skin(
        body,
        paint,
        [peak, band(2.37, 0.967, -1.012), band(2.551, 0.93, -0.713), band(2.648, 0.872, -0.452)],
        true,
    );

    for (const s of [-1, 1]) {
        flank(builder, materials, label, s);
        const j = s > 0 ? 4 : 0;

        const a = mouth[j],
            b = brow[j];

        const strip = (v, u) => [v[0] + s * u, v[1], v[2]];

        skin(
            trim,
            black,
            [
                [low[j], a, strip(a, 0.053)],
                [peak[j], b, strip(b, 0.05)],
            ],
            s > 0,
        );

        skin(
            body,
            paint,
            [
                [strip(a, 0.034), [s * 0.998, 1.421, -2.166], [s * 1.024, 1.403, -2.171]],
                [strip(b, 0.039), [s * 0.964, 2.05, -1.354], [s * 0.998, 2.06, -1.316]],
                [
                    [s * 0.91, 2.297, -1.07],
                    [s * 0.962, 2.302, -1.041],
                    [s * 0.965, 2.318, -1.036],
                ],
            ],
            s > 0,
        );

        rod(trim, rubber, [s * 0.494, 1.414, -2.225], [s * 0.33, 1.504, -2.111], 0.023);
        rod(trim, black, [s * 0.092, 1.472, -2.151], [s * 0.825, 1.528, -2.039], 0.017);
        rod(body, paint, [s * 0.999, 1.414, -2.136], [s * 0.966, 2.063, -1.363], 0.078, 0.081);
        box(trim, 0x3e_45_48, s * 0.543, 1.361, -1.119, 0.481, 0.711, 0.191);
        box(trim, 0x20_23_27, s * 0.543, 1.687, -1.105, 0.271, 0.236, 0.153);
    }

    label(builder, 'cross', 0, 1.324, -2.529, 0.317, 0.307, PI, -1.106);
    stern(builder, materials, label);
    box(body, paint, 0, 2.573, 1.089, 1.772, 0.136, 3.124);

    for (let i = -3; i <= 3; i++) {
        box(body, 0xd6_d7_d2, i * 0.204, 2.646, 1.054, 0.039, 0.028, 2.861);
    }

    box(body, 0xf2_f2_eb, 0, 2.718, 1.183, 0.753, 0.137, 0.855);
    box(trim, 0x38_3e_42, 0, 2.765, 1.179, 0.774, 0.025, 0.808);
    box(trim, black, 0, 0.398, 0.385, 1.62, 0.249, 4.463);
    box(trim, black, 0, 0.553, -2.094, 1.629, 0.34, 0.944);
    box(trim, 0x26_2b_30, 0, 1.281, -1.91, 1.85, 0.244, 0.421);

    builder.geometry(
        trim,
        black,
        new T.TorusGeometry(0.181, 0.018, 6, 16),
        -0.537,
        1.373,
        -1.713,
        1,
        1,
        1,
        0,
        -0.815,
    );

    box(trim, 0x2d_39_40, 0, 1.583, -0.894, 1.936, 1.047, 0.082);
    const sit = createPassengerBuilder(builder, trim, 'medical');
    sit(-0.535, -1.297, 1.024, 0x1e_4d_7a, true);
    sit(0.518, -1.309, 1.02, 0x30_5b_83);
};
