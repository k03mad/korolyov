import {mix} from '../../../core/planar.js';

import {closedStripOutline} from './body.js';

const paint = 0x10_11_14;
const black = 0x17_18_1b;
const matte = 0x24_25_29;
const seal = 0x0a_0a_0d;
const silver = 0xda_dc_e0;
const tau = Math.PI * 2;

const crest = (builder, materials, y, z, w, forward) => {
    const n = 19;
    const side = forward ? -1 : 1;

    const oval = r =>
        Array.from({length: n + 1}, (_, i) => {
            const a = (i * tau) / n;
            return [Math.sin(a) * r * w * 0.5, y + Math.cos(a) * r * w * 0.189, z];
        });

    builder.orb(materials.trim, black, 0, y, z, w * 0.5, w * 0.187, 0.008, n);
    builder.line(materials.alloy, silver, oval(1), 0.008, 0.009, 5);

    const mark = [
        [-0.29, -0.081],
        [-0.137, -0.094],
        [0.06, -0.07],
        [0.1, -0.037],
        [-0.088, 0.076],
        [0.073, 0.148],
        [0.063, 0.058],
        [-0.109, -0.013],
        [-0.011, -0.023],
    ];

    builder.line(
        materials.alloy,
        silver,
        mark.map(([a, b]) => [a * w * side, y + b * w, z + 0.011 * side]),
        0.007,
        0.008,
        5,
    );

    builder.rod(
        materials.alloy,
        silver,
        [side * w * -0.292, y - w * 0.061, z + 0.01 * side],
        [side * w * 0.186, y - w * 0.061, z + 0.01 * side],
        0.005,
    );
};

const deck = (builder, mat, color, rows, back = false) => {
    builder.skin(
        mat,
        color,
        rows.map(([y, w, z, side, rise = 0]) => {
            const row = [];

            for (let i = -9; i <= 9; i++) {
                const u = i / 9;
                const d = Math.abs(u);

                row.push([
                    u * w,
                    y + rise * d ** 2,
                    z + (side - z) * (0.641 * d ** 2 + 0.359 * d ** 6),
                ]);
            }

            return row;
        }),
        !back,
    );
};

// dipped lens, reflector, diffuser ring and the amber corner bulb
const projector = (builder, materials, s, x, y, z, r, secondary = false) => {
    builder.pose(s * x, y, z, -s * 0.372, () => {
        builder.orb(materials.alloy, 0x64_66_6a, 0, 0, 0, r, r, 0.021, 12);
        builder.orb(materials.trim, black, 0, 0, -0.013, r * 0.861, r * 0.861, 0.017, 13);

        for (const d of [0.97, 0.8]) {
            const ring = Array.from({length: 17}, (_, j) => [
                d * r * Math.cos((tau * j) / 16),
                d * r * Math.sin((tau * j) / 16),
                -0.025,
            ]);

            builder.line(materials.alloy, d < 0.9 ? 0xa4_a4_a1 : silver, ring, 0.004, 0.004);
        }

        if (secondary) {
            for (let j = 0; j < 12; j++) {
                const a = (tau * j) / 12,
                    c = Math.cos(a),
                    q = Math.sin(a);

                builder.rod(
                    materials.alloy,
                    0xb7_bd_ca,
                    [c * r * 0.258, q * r * 0.258, -0.033],
                    [c * r * 0.827, q * r * 0.827, -0.021],
                    0.008,
                );
            }
        }

        builder.orb(
            secondary ? materials.alloy : materials.front,
            secondary ? 0xdd_dc_c8 : 0xff_f9_dd,
            0,
            0,
            -0.029,
            r * 0.468,
            r * 0.469,
            0.016,
            9,
        );
    });
};

const headlights = (builder, materials, s) => {
    const arc = [
        [0.431, 0.567, -2.131, 0.598, -2.127],
        [0.458, 0.578, -2.129, 0.657, -2.116],
        [0.494, 0.59, -2.121, 0.697, -2.101],
        [0.571, 0.597, -2.102, 0.743, -2.062],
        [0.662, 0.6, -2.097, 0.778, -2.019],
        [0.727, 0.601, -2.067, 0.783, -1.976],
        [0.777, 0.604, -2.034, 0.753, -1.935],
        [0.808, 0.61, -1.986, 0.717, -1.893],
        [0.819, 0.619, -1.911, 0.656, -1.883],
    ];

    const rows = arc.map(([x, lo, d, hi, z]) => [
        [x * s, lo, d],
        [x * s, (lo + hi) * 0.5, (d + z) * 0.5 - 0.007],
        [x * s, hi, z],
    ]);

    builder.skin(materials.alloy, 0x7d_84_8a, rows, s < 0);
    builder.line(materials.trim, seal, closedStripOutline(rows), 0.013, 0.014, 5);

    builder.line(
        materials.alloy,
        0x82_85_8b,
        rows.map(r => [r[0][0], r[0][1] + 0.015, r[0][2] - 0.008]),
        0.008,
        0.008,
        5,
    );

    projector(builder, materials, s, 0.552, 0.659, -2.108, 0.06);
    projector(builder, materials, s, 0.677, 0.675, -2.078, 0.066, true);
    builder.orb(materials.trim, 0xc5_78_26, s * 0.69, 0.738, -2.045, 0.026, 0.014, 0.017);

    for (let j = 0; j < 8; j++) {
        const [x, y, z] = rows[j][2],
            f = rows[j + 1][2];

        builder.rod(
            materials.alloy,
            0xce_d3_d7,
            [x, y - 0.007, z - 0.009],
            [f[0], f[1] - 0.007, f[2] - 0.009],
            0.006,
            0.005,
        );
    }

    builder.skin(
        materials.lens,
        0xb7_c4_c6,
        rows.map(([a, b, c]) => [a, [b[0] + s * 0.013, b[1], b[2] - 0.065], c]),
        s < 0,
    );
};

const front = (builder, materials) => {
    const {trim, alloy, bodywork} = materials;

    // open lower grille and a gently bowed upper surround
    deck(builder, bodywork, paint, [
        [0.192, 0.587, -2.079, -1.974, 0.012],
        [0.221, 0.727, -2.128, -2.022],
        [0.241, 0.771, -2.152, -2.032],
        [0.334, 0.79, -2.169, -2.028],
        [0.434, 0.798, -2.171, -2.018],
        [0.493, 0.789, -2.16, -2.025],
        [0.566, 0.779, -2.147, -2.018],
        [0.605, 0.774, -2.129, -2.027],
        [0.681, 0.724, -2.097, -2.019],
        [0.708, 0.593, -2.093, -2.011],
        [0.746, 0.481, -2.082, -2.007],
        [0.769, 0.306, -1.983, -1.954],
    ]);

    deck(builder, trim, seal, [
        [0.17, 0.73, -2.124, -1.687, 0.009],
        [0.199, 0.782, -2.136, -1.703],
        [0.228, 0.781, -2.142, -1.905],
    ]);

    deck(builder, trim, seal, [
        [0.509, 0.081, -2.178, -2.17],
        [0.536, 0.366, -2.17, -2.153],
        [0.618, 0.418, -2.157, -2.122],
        [0.697, 0.463, -2.14, -2.096],
    ]);

    for (let i = 0; i < 5; i++) {
        const y = 0.557 + 0.0265 * i;
        const w = 0.312 + 0.023 * i;

        builder.line(
            trim,
            matte,
            [
                [-w, y, -2.159 + 0.009 * i],
                [0, y, -2.176 + 0.005 * i],
                [w, y, -2.159 + 0.009 * i],
            ],
            0.008,
            0.009,
        );
    }

    builder.line(
        alloy,
        0xbc_c0_c8,
        [
            [-0.447, 0.687, -2.121],
            [-0.366, 0.552, -2.154],
            [0, 0.512, -2.178],
            [0.366, 0.552, -2.154],
            [0.447, 0.687, -2.121],
        ],
        0.012,
        0.013,
        6,
    );

    deck(builder, alloy, silver, [
        [0.674, 0.456, -2.16, -2.13, 0.004],
        [0.695, 0.465, -2.149, -2.112, 0.003],
        [0.712, 0.442, -2.113, -2.096],
    ]);

    crest(builder, materials, 0.614, -2.181, 0.153, true);
    builder.box(trim, black, 0, 0.431, -2.166, 0.558, 0.144, 0.036);
    builder.panel(materials.plate, 0xff_ff_ff, 0, 0.431, -2.188, 0.52, 0.112, Math.PI);

    deck(builder, trim, seal, [
        [0.249, 0.397, -2.18, -2.134],
        [0.267, 0.445, -2.182, -2.145],
        [0.379, 0.483, -2.188, -2.149],
    ]);

    for (let i = 0; i < 4; i++) {
        const y = 0.269 + 0.026 * i;

        builder.line(
            trim,
            0x22_23_26,
            [
                [-0.424 - 0.013 * i, y, -2.151],
                [-0.206, y, -2.188],
                [0, y, -2.194],
                [0.206, y, -2.188],
                [0.424 + 0.013 * i, y, -2.151],
            ],
            0.009,
            0.008,
        );
    }

    for (const s of [-1, 1]) {
        headlights(builder, materials, s);

        const lamp = [
            [s * 0.596, 0.277, -2.109],
            [s * 0.621, 0.389, -2.122],
            [s * 0.743, 0.394, -2.081],
            [s * 0.736, 0.322, -2.082],
            [s * 0.689, 0.299, -2.097],
        ];

        builder.skin(trim, seal, [
            [lamp[0], lamp[1]],
            [lamp[4], lamp[2]],
            [lamp[3], lamp[2]],
        ]);

        builder.line(trim, matte, [...lamp, lamp[0]], 0.008, 0.008, 5);
        builder.orb(alloy, 0x55_59_63, s * 0.663, 0.349, -2.112, 0.043, 0.039, 0.019);
        builder.orb(materials.fog, 0xfc_df_b5, s * 0.66, 0.35, -2.13, 0.027, 0.027, 0.015);

        builder.line(
            bodywork,
            0x28_28_2d,
            [
                [s * 0.56, 0.238, -2.076],
                [s * 0.486, 0.389, -2.142],
                [s * 0.509, 0.523, -2.124],
            ],
            0.012,
            0.011,
            5,
        );
    }

    builder.orb(trim, 0x19_1a_1d, 0.38, 0.448, -2.143, 0.029, 0.029, 0.008);
};

const rearLights = (builder, materials, s) => {
    const arc = [
        [0.549, 0.603, 2.14, 0.905, 2.114],
        [0.611, 0.608, 2.133, 0.895, 2.109],
        [0.683, 0.617, 2.12, 0.876, 2.098],
        [0.752, 0.622, 2.096, 0.849, 2.081],
        [0.786, 0.625, 2.074, 0.832, 2.065],
        [0.811, 0.629, 2.028, 0.815, 2.022],
        [0.824, 0.632, 1.955, 0.776, 1.955],
        [0.827, 0.63, 1.907, 0.733, 1.907],
        [0.829, 0.629, 1.842, 0.637, 1.838],
    ];

    const points = arc.map(([x, y, d, h, z]) => [
        [s * x, y, d],
        [s * x, Math.min(y + 0.082, h), mix(d, z, 0.224)],
        [s * x, Math.min(y + 0.182, h), mix(d, z, 0.531)],
        [s * x, h, z],
    ]);

    const band = i => points.map(a => [a[i], a[i + 1]]);
    builder.skin(materials.stop, 0x9c_0c_13, band(0), s > 0);
    builder.skin(materials.alloy, 0xbf_c4_c6, band(1), s > 0);
    builder.skin(materials.tail, 0x9a_09_12, band(2), s > 0);
    builder.line(materials.trim, black, closedStripOutline(points), 0.009, 0.011, 5);

    for (let i = 0; i < 2; i++) {
        const x = 0.604 + i * 0.102,
            y = 0.743 + i * 0.006,
            z = 2.131 - i * 0.033;

        builder.orb(materials.trim, 0x60_5f_5b, s * x, y, z, 0.041, 0.039, 0.016, 12);

        builder.orb(
            materials.alloy,
            i ? 0xf9_aa_31 : 0xe6_e1_d9,
            s * x,
            y,
            z + 0.013,
            0.033,
            0.031,
            0.011,
        );

        for (let j = 0; j < 4; j++) {
            builder.rod(
                materials.alloy,
                silver,
                [s * (x - 0.027), y - 0.019 + j * 0.013, z + 0.021],
                [s * (x + 0.029), y - 0.019 + j * 0.013, z + 0.018],
                0.004,
            );
        }
    }

    for (let i = 0; i < 3; i++) {
        const v = 0.017 + 0.024 * i;

        builder.line(
            materials.stop,
            0xf3_30_22,
            points
                .slice(0, 7)
                .map(([a, b]) => [a[0], a[1] + v, mix(a[2], b[2], v / 0.082) + 0.007]),
            0.007,
            0.008,
            4,
        );
    }
};

const tail = (builder, materials) => {
    const {trim, alloy, bodywork} = materials;

    deck(
        builder,
        bodywork,
        paint,
        [
            [0.273, 0.717, 2.091, 1.746, -0.008],
            [0.334, 0.765, 2.154, 2.036, -0.018],
            [0.384, 0.789, 2.158, 2.044],
            [0.523, 0.795, 2.167, 2.034],
            [0.592, 0.791, 2.16, 2.056],
            [0.612, 0.769, 2.131, 2.047],
            [0.716, 0.763, 2.116, 2.035],
            [0.847, 0.74, 2.091, 2.026],
            [0.942, 0.721, 2.075, 2.032],
            [0.978, 0.688, 2.092, 2.021],
            [1.019, 0.544, 2.098, 1.986, -0.023],
        ],
        true,
    );

    deck(
        builder,
        trim,
        black,
        [
            [0.226, 0.651, 1.922, 1.576, -0.018],
            [0.243, 0.723, 2.035, 1.71, -0.012],
            [0.274, 0.752, 2.138, 2.014, 0.018],
            [0.347, 0.523, 2.154, 2.104],
        ],
        true,
    );

    deck(
        builder,
        trim,
        0x10_11_15,
        [
            [0.593, 0.511, 2.153, 2.112],
            [0.624, 0.548, 2.138, 2.093],
        ],
        true,
    );

    deck(
        builder,
        bodywork,
        0x21_23_29,
        [
            [0.637, 0.33, 2.138, 2.125],
            [0.823, 0.393, 2.128, 2.113],
        ],
        true,
    );

    builder.box(trim, black, 0, 0.732, 2.131, 0.547, 0.13, 0.017);
    builder.panel(materials.plate, 0xff_ff_ff, 0, 0.733, 2.143, 0.52, 0.112);

    deck(
        builder,
        alloy,
        0xb8_ba_bf,
        [
            [0.811, 0.382, 2.16, 2.133],
            [0.841, 0.369, 2.146, 2.126],
            [0.852, 0.327, 2.114, 2.11],
        ],
        true,
    );

    crest(builder, materials, 0.902, 2.111, 0.148, false);

    for (const s of [-1, 1]) {
        rearLights(builder, materials, s);

        builder.line(
            trim,
            seal,
            [
                [s * 0.507, 0.606, 2.119],
                [s * 0.549, 0.62, 2.114],
                [s * 0.556, 0.931, 2.08],
                [s * 0.528, 0.989, 2.065],
            ],
            0.01,
            0.01,
        );

        builder.line(
            materials.tail,
            0x88_12_1a,
            [
                [s * 0.497, 0.308, 2.126],
                [s * 0.643, 0.303, 2.096],
                [s * 0.704, 0.282, 2.062],
            ],
            0.039,
            0.017,
            5,
        );

        builder.orb(trim, 0x41_40_44, s * 0.478, 0.46, 2.133, 0.013, 0.013, 0.009);

        builder.panel(
            materials.names[s < 0 ? 0 : 1],
            0xff_ff_ff,
            s * 0.427,
            0.869,
            2.104,
            0.167,
            0.031,
            -s * 0.126,
        );
    }

    // a lip around the single stainless tailpipe
    builder.rod(trim, seal, [-0.575, 0.179, 1.663], [-0.575, 0.177, 2.155], 0.133, 0.133, 16);
    builder.rod(alloy, 0x70_72_7a, [-0.575, 0.176, 1.98], [-0.575, 0.174, 2.173], 0.132, 0.132, 16);
    builder.rod(trim, black, [-0.575, 0.174, 2.17], [-0.575, 0.174, 2.176], 0.106, 0.106, 16);
};

export const buildPrioraLights = (p, m) => {
    front(p, m);
    tail(p, m);
};
