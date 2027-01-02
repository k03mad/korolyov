import * as T from 'three';

import {createShuttleSignBuilder} from './minibus-signs.js';
import {createPassengerBuilder} from './passengers.js';

const {PI} = Math;
const ivory = 0xe6_e7_e5;
const black = 0x14_18_19;
const seal = 0x25_28_2b;
const skirt = 0x42_48_55;
const steel = 0x92_97_9c;
const rubber = 0x17_17_19;
const ochre = 0xf4_9b_1d;
const handle = 0xf4_c3_31;
const glass = 0x23_31_41;
const front = -2.271;
const back = 1.474;

const left = -0.844,
    right = 0.441;

const warm = new T.Color(2.061, 1.617, 1.134);
const red = new T.Color(2.246, 0.037, 0.014);

const band = (y, u, z) => [
    [-u, y, z + 0.031],
    [0, y, z - 0.015],
    [u, y, z + 0.031],
];

const bars = (r, nudge) => [
    band(0.485, 0.421 + r, -3.049 - nudge),
    band(0.509, 0.456 + r, -3.055 - nudge),
    band(0.822, 0.518 + r, -3.037 - nudge),
    band(1.142, 0.594 + r, -2.947 - nudge),
    band(1.196, 0.595 + r, -2.919 - nudge),
    band(1.217, 0.559 + r, -2.914 - nudge),
];

const grille = (builder, m, fine) => {
    const {body} = m;
    const {skin, rod, box} = builder;

    skin(body, 0x44_48_4e, bars(0.034, 0.009), true);
    skin(body, black, bars(0.001, 0.018), true);

    for (const [y, z] of [
        [0.556, -3.081],
        [0.595, -3.083],
        [0.867, -3.061],
        [0.952, -3.043],
        [1.045, -3.014],
        [1.133, -2.989],
    ]) {
        const l = 0.446 + (y - 0.556) * 0.19;

        for (const s of [-1, 1]) {
            rod(body, 0x45_49_50, [0, y, z], [s * l, y, z + 0.044], 0.027, 0.023);

            if (y > 0.922) {
                rod(
                    body,
                    steel,
                    [0, y + 0.004, z - 0.014],
                    [s * l, y + 0.004, z + 0.03],
                    0.009,
                    0.008,
                );
            }
        }
    }

    if (fine) {
        for (let i = -6; i <= 6; i++) {
            const x = i * 0.076;
            const a = Math.abs(x);

            rod(
                body,
                seal,
                [x, 0.871, -3.053 + a * 0.08],
                [x, 1.163, -2.958 + a * 0.08],
                0.017,
                0.012,
            );
        }

        const sign = (tint, r, z) => {
            const corners = [
                [-1, 1.051],
                [-0.86, 1.114],
                [-0.578, 1.133],
                [0.578, 1.133],
                [0.86, 1.114],
                [1, 1.051],
                [0.71, 1.002],
                [0, 0.973],
                [-0.71, 1.002],
                [-1, 1.051],
            ];

            const pts = corners.map(([x, y]) => [
                x * 0.074 * r,
                1.054 + (y - 1.054) * r,
                z + (y - 1.054) * 0.161,
            ]);

            skin(body, tint, [pts, pts.map(() => [0, 1.054, z])]);
        };

        sign(0xb9_c0_c6, 1.134, -3.031);
        sign(0x17_1b_20, 0.964, -3.046);

        for (const s of [-1, 1]) {
            rod(body, 0xc0_c6_c6, [0, 1.052, -3.051], [s * 0.047, 1.06, -3.049], 0.006);
            rod(body, 0xc0_c6_c6, [0, 1.041, -3.051], [s * 0.026, 1.025, -3.052], 0.008);
        }
    }

    box(body, black, 0, 0.701, -3.081, 0.581, 0.16, 0.054);
};

// the moulding narrows below the windscreen, just above the headlamps
const hoop = (y, r, x, z, u, v) => [
    [-r, y, v],
    [-x, y, u],
    [-x * 0.81, y, z + 0.041],
    [0, y, z],
    [x * 0.81, y, z + 0.041],
    [x, y, u],
    [r, y, v],
];

export const buildVanFront = (builder, m, sticker, fine, medical = false) => {
    const {skin, rod, box, orb} = builder;
    const {body, glow} = m;

    const bumper = hoop(0.399, 1.019, 0.887, -2.974, -2.791, -2.637);
    const lip = hoop(0.526, 1.056, 0.908, -3.046, -2.846, -2.618);
    const shoulder = hoop(0.81, 1.064, 0.969, -3.028, -2.84, -2.503);
    const edge = hoop(0.875, 1.056, 0.938, -2.989, -2.787, -2.342);
    const line = hoop(1.117, 1.052, 0.954, -2.917, -2.738, -2.436);
    const rim = hoop(1.206, 1.037, 0.922, -2.887, -2.784, -2.447);
    const lower = hoop(1.465, 1.044, 0.923, -2.367, -2.312, -2.26);
    skin(body, skirt, [bumper, lip, shoulder, edge], true);
    skin(body, ivory, [edge, line, rim, lower], true);
    box(body, seal, 0, 0.427, -2.812, 1.685, 0.098, 0.335);
    grille(builder, m, fine);

    for (const s of [-1, 1]) {
        const x = s * 0.743;

        const lens = (y, l, k, d, t) => [
            [s * l, y, k],
            [s * d, y, t],
        ];

        const surround = [
            lens(0.845, 0.634, -2.991, 0.983, -2.789),
            lens(1.035, 0.59, -2.955, 0.981, -2.81),
            lens(1.146, 0.687, -2.923, 0.963, -2.797),
            lens(1.221, 0.855, -2.831, 0.949, -2.786),
        ];

        skin(body, seal, surround, s === 1);

        skin(
            body,
            0xb0_bc_c5,
            [
                lens(0.878, 0.659, -3.008, 0.965, -2.83),
                lens(1.031, 0.641, -2.965, 0.956, -2.826),
                lens(1.123, 0.733, -2.93, 0.941, -2.821),
                lens(1.19, 0.851, -2.838, 0.93, -2.808),
            ],
            s === 1,
        );

        orb(body, seal, s * 0.777, 1.008, -2.926, 0.119, 0.099, 0.057, 12);
        orb(glow, warm, s * 0.771, 1.003, -2.963, 0.084, 0.069, 0.043, 12);
        orb(glow, 0x9c_5e_1d, s * 0.913, 1.117, -2.836, 0.041, 0.028, 0.023, 6);

        if (fine) {
            rod(
                body,
                0x33_39_43,
                [s * 0.686, 1.11, -2.938],
                [s * 0.947, 1.084, -2.821],
                0.021,
                0.021,
            );

            rod(
                body,
                0xe3_e9_ee,
                [s * 0.695, 0.908, -2.996],
                [s * 0.953, 0.891, -2.852],
                0.026,
                0.018,
            );

            orb(body, black, x * 1.104, 0.616, -2.949, 0.101, 0.091, 0.043, 8);
            orb(body, 0x63_6e_76, x * 1.104, 0.613, -2.988, 0.056, 0.06, 0.021, 10);
            orb(body, 0xa0_ab_b2, x * 1.104, 0.614, -3.008, 0.038, 0.039, 0.012, 8);

            rod(
                body,
                0x56_5c_62,
                [x * 0.77, 0.53, -3.032],
                [x * 1.195, 0.556, -2.885],
                0.026,
                0.028,
            );

            rod(
                body,
                0x2d_30_34,
                [x * 0.809, 0.542, -3.027],
                [x * 1.227, 0.566, -2.867],
                0.014,
                0.016,
            );

            rod(
                body,
                0xb0_b1_b2,
                [s * 0.443, 1.223, -2.878],
                [s * 0.733, 1.469, -2.343],
                0.012,
                0.012,
            );

            box(body, black, s * 1.09, 0.967, front - 0.082, 0.027, 0.077, 0.152);
            box(glow, ochre, s * 1.112, 0.967, front - 0.082, 0.022, 0.047, 0.121);
        }

        const a = PI * 0.177;

        if (medical) {
            rod(body, black, [s * 1.042, 1.494, -2.14], [s * 1.171, 1.573, -2.169], 0.051);
            rod(body, seal, [s * 1.042, 1.436, -2.14], [s * 1.209, 1.528, -2.138], 0.032);

            builder.pose(s * 1.206, 1.662, -2.153, s * a * 0.53, () => {
                box(body, seal, 0, 0, 0, 0.204, 0.323, 0.126);

                for (const y of [-0.157, 0.159]) {
                    orb(body, seal, 0, y, 0, 0.103, 0.039, 0.063, 9);
                }

                box(body, black, 0, 0.008, 0.057, 0.179, 0.324, 0.031);
                box(body, 0x69_7b_87, 0, 0.058, 0.075, 0.159, 0.211, 0.014);
                box(body, 0x54_6a_76, 0, -0.099, 0.075, 0.158, 0.08, 0.014);
                box(body, black, 0, -0.061, 0, 0.208, 0.019, 0.132);
            });

            continue;
        }

        rod(body, seal, [s * 0.953, 1.43, -2.153], [s * 1.288, 1.532, -2.314], 0.059);
        box(body, seal, s * 1.293, 1.676, -2.269, 0.217, 0.392, 0.129, s * a * 0.53);
        orb(body, seal, s * 1.294, 1.867, -2.267, 0.101, 0.038, 0.061, 6);

        if (fine) {
            box(body, 0x74_93_9d, s * 1.29, 1.694, -2.205, 0.178, 0.294, 0.023, s * a * 0.53);
            box(body, 0x62_78_84, s * 1.29, 1.512, -2.205, 0.171, 0.071, 0.023, s * a * 0.53);
        }
    }

    sticker('plate', 0, 0.701, -3.116, 0.533, 0.121, PI);

    if (fine) {
        sticker('carrier', 0, 1.353, -2.623, 0.566, 0.074, PI, -1.157);
    }
};

// one curved windshield, white pillars and a deep rubber surround
const windshield = (y, x, z) => [
    [-x, y, z + 0.079],
    [-x * 0.557, y, z + 0.012],
    [0, y, z],
    [x * 0.557, y, z + 0.012],
    [x, y, z + 0.079],
];

const face = (builder, m, sticker, fine) => {
    buildVanFront(builder, m, sticker, fine);
    const {body} = m;
    const {skin, rod, box} = builder;
    const slope = -0.493;

    const base = windshield(1.442, 1.039, -2.361);
    const lowerTrim = windshield(1.496, 0.981, -2.343);
    const upperTrim = windshield(2.448, 0.933, -1.82);
    const brow = windshield(2.54, 0.954, -1.769);
    const roof = windshield(2.654, 0.965, -1.688);
    const glassMat = fine ? m.glass : m.window;
    skin(body, black, [base, lowerTrim], true);
    skin(glassMat, glass, [lowerTrim, upperTrim], true);
    skin(body, black, [upperTrim, brow], true);
    skin(body, ivory, [brow, roof, windshield(2.704, 0.976, -1.55)], true);

    for (const [s, j] of [
        [1, 4],
        [-1, 0],
    ]) {
        rod(body, black, lowerTrim[j], upperTrim[j], 0.109, 0.087);
        rod(body, ivory, [1.011 * s, 1.433, -2.254], [s * 0.976, 2.597, -1.657], 0.136, 0.119);
        rod(body, ivory, [s * 0.96, 2.583, -1.66], [s * 0.96, 2.655, -1.482], 0.146, 0.146);

        if (fine) {
            rod(body, seal, [s * 0.47, 1.451, -2.395], [s * 0.477 - 0.146, 1.665, -2.259], 0.027);

            rod(
                body,
                black,
                [s * 0.47 + 0.296, 1.558, -2.33],
                [s * 0.47 - 0.278, 1.631, -2.289],
                0.039,
                0.028,
            );
        }
    }

    sticker('number', 0.562, 2.102, -1.999, 0.427, 0.291, PI, slope);

    if (fine) {
        box(body, 0x24_28_2c, -0.086, 1.358, -2.094, 1.814, 0.229, 0.477, 0, -0.153);
        box(body, 0x36_39_3c, -0.587, 1.472, -1.953, 0.549, 0.236, 0.396);
        rod(body, seal, [-0.589, 1.276, -2.038], [-0.589, 1.536, -1.786], 0.087);

        builder.geometry(
            body,
            0x19_1b_21,
            new T.TorusGeometry(0.201, 0.018, 5, 16),
            -0.588,
            1.557,
            -1.787,
            1,
            1,
            1,
            0,
            -0.994,
        );
    }
};

const row = (v, u) => v.map(([y, z]) => [u, y, z]);

// the continuous wheel opening cuts the lower grey cladding. Grey stops where the sloping cab starts
const flank = (builder, m, sticker, s, fine) => {
    const {body} = m;
    const {box, skin, rod} = builder;
    const windows = fine ? m.glass : m.window;
    const x = s * 1.092;
    const door = s === 1;

    const sheet = (material, color, lo, hi, x0 = x, x1 = x) => {
        skin(material, color, [row(lo, x0), row(hi, x1)], s === 1);
    };

    const sector = (material, col, from, to, y, h, depth = 0) => {
        sheet(
            material,
            col,
            [
                [y, from],
                [y, to],
            ],
            [
                [h, from],
                [h, to],
            ],
            x + depth * s,
            x + depth * s,
        );
    };

    const cut = (z, first, last, base, r, cabin) => {
        const pts = [[base, first]];

        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * PI;
            pts.push([0.358 + Math.sin(a) * r, z - Math.cos(a) * r]);
        }

        pts.push([base, last]);
        const top = pts.map(([, pointZ]) => [cabin ? 0.874 : 0.816, pointZ]);

        sheet(
            body,
            cabin ? ivory : skirt,
            pts,
            top,
            x - (cabin ? 0.047 : 0.019) * s,
            x - 0.003 * s,
        );

        const edge = pts.slice(1, -1);

        sheet(
            body,
            rubber,
            edge.map(([, v]) => [0.35, v]),
            edge,
            x - 0.116 * s,
            x - 0.078 * s,
        );

        const chain = pts.slice(1, -1).map(([y, pointZ]) => [x - 0.021 * s, y, pointZ]);

        if (fine) {
            const offset = chain.map(([u, y, v]) => [
                u + 0.019 * s,
                y + (y - 0.358) * 0.098,
                z + (v - z) * 1.101,
            ]);

            skin(body, cabin ? 0xd4_d8_d8 : 0x39_3e_47, [chain, offset], s === 1);
            builder.line(body, seal, chain, 0.023, 0.024);

            skin(
                body,
                rubber,
                [chain, chain.map(([, k, pointZ]) => [x - 0.13 * s, k, pointZ])],
                s === -1,
            );

            box(body, rubber, x * 0.906, 0.252, z + r + 0.051, 0.272, 0.332, 0.032, 0, 0.048);
        }
    };

    cut(back, door ? right : -1.522, 2.795, 0.351, 0.429, false);
    cut(front, -2.698, -1.621, 0.328, 0.429, true);
    const rim = door ? right : -1.522;
    sector(body, ivory, rim, 2.86, 0.811, 1.467);
    sector(body, ochre, rim, 2.866, 1.147, 1.228, 0.009);
    sector(body, black, rim, 2.913, 1.429, 1.548, 0.012);
    sector(windows, glass, rim, 2.886, 1.54, 2.449, 0.015);
    sector(body, black, rim, 2.881, 2.445, 2.523, 0.012);

    for (const z of door
        ? [0.497, 1.017, 1.972, 2.82]
        : [-1.503, -0.644, 0.297, 1.196, 1.967, 2.813]) {
        box(body, black, x + s * 0.016, 1.985, z, 0.046, 1.012, 0.051);
    }

    if (fine) {
        for (const z of door ? [1.486] : [-1.087, 0.768, 1.484]) {
            const u = x + s * 0.037;
            box(body, black, u, 2.111, z, 0.023, 0.043, 0.958);
            box(body, seal, u, 2.289, z - 0.062, 0.024, 0.371, 0.038);
        }
    }

    const a = -s * PI * 0.5;
    const tag = door ? 1.652 : 0.593;
    sticker('carrier', x + s * 0.012, 1.024, tag, 1.061, 0.132, a);

    if (door) {
        sticker('access', x + 0.014, 1.325, 0.612, 0.174, 0.174, a);
        sticker('info', x + 0.014, 1.325, 0.816, 0.169, 0.169, a);
        sticker('route', x + 0.044, 1.791, 1.626, 0.978, 0.383, a);

        // держатель маршрутной таблички снимается вместе с ней
        builder.part(body, 'segment', 6, () =>
            box(body, ivory, 1.105, 1.791, 1.626, 0.026, 0.409, 1.037),
        );
    }

    // dark triangular corner window below the A-pillar
    const divider = door ? left : -1.511;
    sector(body, ivory, -1.657, divider, 0.324, 0.816);

    sheet(
        body,
        ivory,
        [
            [0.824, -2.428],
            [0.801, -1.621],
        ],
        [
            [1.441, -2.244],
            [0.826, -1.625],
        ],
        x - 0.008 * s,
        x - 0.038 * s,
    );

    const u = (v, y, z) => [v * s, y, z];

    const wing = [
        [u(1.083, 0.836, -2.657), u(1.088, 0.852, -2.134), u(1.089, 0.811, -1.621)],
        [u(0.965, 1.119, -2.763), u(1.078, 1.156, -2.321), u(1.065, 1.177, -1.998)],
        [u(0.931, 1.21, -2.796), u(1.038, 1.366, -2.449), u(1.045, 1.453, -2.263)],
    ];

    skin(body, ivory, wing, s === 1);

    skin(
        body,
        skirt,
        [
            [u(1.011, 0.362, -2.663), u(1.066, 0.347, -2.526)],
            [u(1.028, 0.596, -2.711), u(1.082, 0.599, -2.608)],
            [u(1.016, 0.87, -2.665), u(1.059, 0.831, -2.419)],
        ],
        s === 1,
    );

    skin(
        body,
        ivory,
        [
            [u(0.942, 1.231, -2.75), u(1.044, 1.447, -2.251)],
            [u(0.713, 1.215, -2.853), u(0.859, 1.44, -2.294)],
        ],
        s === 1,
    );

    sheet(
        windows,
        glass,
        [
            [1.413, -2.277],
            [0.796, -1.652],
            [0.796, divider],
        ],
        [
            [1.543, -2.195],
            [1.543, -1.682],
            [1.543, divider],
        ],
        x - 0.046 * s,
        x,
    );

    sheet(
        windows,
        glass,
        [
            [1.541, -2.195],
            [1.541, divider],
        ],
        [
            [2.483, -1.647],
            [2.483, divider],
        ],
        x,
        x - 0.065 * s,
    );

    rod(body, black, [x - 0.043 * s, 1.441, -2.298], [x, 0.823, -1.643], 0.062);
    rod(body, ivory, [x - 0.051 * s, 1.424, -2.263], [x - 0.092 * s, 2.544, -1.653], 0.118, 0.125);
    box(body, black, x, 1.463, -1.434, 0.072, 0.044, 1.314);
    box(body, black, x, 1.691, divider, 0.083, 1.693, 0.086);

    if (door) {
        box(body, black, x * 0.987, 1.618, -1.477, 0.092, 1.671, 0.08);
        box(body, black, x, 2.39, -1.258, 0.089, 0.224, 0.839);
        box(body, black, x, 0.817, -1.228, 0.055, 0.091, 0.807);
        box(body, black, x, 0.562, -0.934, 0.022, 0.132, 0.076);
        box(body, skirt, x, 0.388, -1.22, 0.04, 0.031, 0.725);
        box(m.glow, ochre, x + 0.023, 0.5, -1.137, 0.032, 0.053, 0.141);
    } else {
        // driver's door and step
        box(body, skirt, x, 0.394, -1.559, 0.051, 0.081, 0.732);
        box(body, seal, x - s * 0.014, 1.091, -1.323, 0.072, 0.079, 0.231);
        box(body, black, x + s * 0.014, 2.253, -1.017, 0.081, 0.061, 0.942);
    }

    sheet(
        body,
        ivory,
        [
            [2.466, -1.664],
            [2.475, 2.934],
        ],
        [
            [2.612, -1.596],
            [2.624, 2.894],
        ],
        x + 0.016 * s,
        x + 0.012 * s,
    );

    sheet(
        body,
        ivory,
        [
            [2.612, -1.596],
            [2.624, 2.894],
        ],
        [
            [2.708, -1.478],
            [2.711, 2.791],
        ],
        x + 0.012 * s,
        x - 0.079 * s,
    );

    box(body, steel, x, 0.793, 2.802, 0.022, 0.969, 0.018);
    box(m.glow, ochre, x + s * 0.016, 0.453, 2.281, 0.019, 0.053, 0.129);

    if (fine) {
        box(body, 0xd1_d4_d7, x, 0.966, 2.87, 0.083, 1.271, 0.061);
        box(body, seal, x, 1.437, 2.852, 0.049, 0.028, 0.164);
        box(body, steel, x, 0.341, (rim + 1.041) * 0.5, 0.034, 0.04, 1.036 - rim);
    }
};

const corner = (y, x, z) => [
    [-1.093, y, 2.783],
    [-1.071, y, z - 0.065],
    [-x, y, z],
    [x, y, z],
    [1.071, y, z - 0.065],
    [1.093, y, 2.783],
];

const tail = (builder, m, sticker, fine) => {
    const {box, skin, rod} = builder;
    const {body, glow} = m;

    skin(body, skirt, [corner(0.399, 0.968, 2.987), corner(0.693, 0.972, 2.97)]);
    skin(body, ivory, [corner(0.687, 0.972, 2.973), corner(1.639, 0.956, 2.966)]);

    skin(body, ivory, [
        corner(2.404, 0.951, 2.951),
        corner(2.592, 0.943, 2.953),
        corner(2.678, 0.914, 2.902),
    ]);

    for (const s of [-1, 1]) {
        box(body, ivory, s * 0.963, 2.061, 2.872, 0.224, 1.077, 0.159);
        box(body, black, s * 0.899, 1.153, 2.966, 0.109, 0.611, 0.047);
        box(body, 0x78_1d_22, s * 0.899, 1.152, 2.996, 0.088, 0.562, 0.029);
        box(glow, red, s * 0.899, 1.021, 3.019, 0.079, 0.15, 0.026);
        box(glow, 0x98_3f_1a, s * 0.899, 1.35, 3.013, 0.079, 0.086, 0.029);
        box(body, seal, s * 0.458, 1.542, 2.974, 0.012, 1.62, 0.017);
        box(body, 0x84_24_2a, s * 0.665, 0.529, 2.99, 0.16, 0.054, 0.03);

        if (fine) {
            box(body, steel, s * 0.451, 2.435, 2.956, 0.023, 0.226, 0.017);
            box(body, seal, s * 0.816, 2.013, 2.952, 0.061, 0.764, 0.07);
            box(glow, red, s * 0.793, 2.686, 2.883, 0.122, 0.042, 0.084);
            box(body, seal, s * 0.346, 2.02, 2.966, 0.029, 0.769, 0.051);
            box(body, seal, s * 0.594, 0.458, 2.989, 0.618, 0.035, 0.025);
            box(body, seal, s * 0.895, 1.135, 3.013, 0.093, 0.027, 0.02);
        }
    }

    box(body, seal, 0, 1.622, 2.957, 1.726, 0.079, 0.062);
    box(body, seal, 0, 2.371, 2.954, 1.651, 0.092, 0.063);

    skin(fine ? m.glass : m.window, glass, [
        [
            [-0.894, 1.637, 2.963],
            [0.894, 1.637, 2.963],
        ],
        [
            [-0.866, 2.376, 2.938],
            [0.866, 2.376, 2.938],
        ],
    ]);

    box(body, ivory, 0, 1.131, 2.973, 0.857, 0.832, 0.032);
    box(body, seal, -0.343, 1.246, 3.002, 0.049, 0.159, 0.039);
    box(body, seal, 0, 0.846, 2.992, 0.624, 0.211, 0.056);
    box(body, seal, 0, 0.428, 3.016, 1.161, 0.076, 0.166);
    box(body, steel, 0, 0.48, 3.063, 1.002, 0.048, 0.045);
    sticker('carrier', 0.02, 1.432, 2.993, 0.797, 0.117);
    sticker('plate', 0, 0.846, 3.024, 0.551, 0.123);
    sticker('number', 0.037, 2.038, 2.979, 0.424, 0.279);

    if (fine) {
        box(body, seal, 0, 0.964, 2.998, 0.532, 0.034, 0.067);
        rod(body, steel, [-0.08, 1.002, 3.037], [0.08, 1.002, 3.037], 0.055);
    }
};

// pairs of hinged leaves open into the saloon, with the jambs clear of the steps
const access = (builder, m, fine) => {
    const {body, glow} = m;
    const {box, part} = builder;
    const x = 1.106;
    const center = (left + right) * 0.5;
    const pane = fine ? m.glass : m.window;
    box(body, black, 1.008, 0.363, center, 0.229, 0.129, 1.253);
    box(body, handle, 1.101, 0.429, center, 0.044, 0.023, 1.197);
    box(body, black, x, 2.369, center, 0.09, 0.255, 1.304);

    for (const s of [-1, 1]) {
        const v = center + s * 0.302;
        box(body, black, x, 1.425, center + s * 0.63, 0.075, 2.129, 0.087);
        const section = s === 1 ? -2 : -3;

        part(body, 'segment', section, () => {
            box(body, skirt, x, 0.594, v, 0.041, 0.332, 0.591);
            box(body, black, x, 1.461, v, 0.049, 0.043, 0.601);
            box(body, black, x, 2.209, v, 0.042, 0.144, 0.601);
            box(body, black, x, 0.76, v, 0.046, 0.069, 0.609);

            for (const q of [-1, 1]) {
                box(body, black, x, 1.329, v + q * 0.272, 0.048, 1.842, 0.075);
            }

            if (fine) {
                box(body, steel, x + 0.025, 0.472, v, 0.021, 0.054, 0.521);
                box(body, handle, x - 0.045, 1.316, v + s * 0.193, 0.03, 0.915, 0.034);
                box(body, 0x29_64_2c, x + 0.021, 1.534, v, 0.027, 0.063, 0.071);
            }
        });

        part(pane, 'segment', section, () => box(pane, glass, x, 1.438, v, 0.023, 1.51, 0.531));
    }

    if (!fine) {
        return;
    }

    box(body, black, 0.826, 0.511, center, 0.329, 0.123, 1.161);
    box(body, black, 0.586, 0.635, center, 0.26, 0.157, 1.144);
    box(body, handle, 0.97, 0.584, center, 0.038, 0.023, 1.191);
    box(body, handle, 0.699, 0.711, center, 0.038, 0.023, 1.136);
    box(glow, warm, 0.444, 2.481, center, 0.058, 0.017, 1.176);

    for (const z of [-0.736, 0.325]) {
        box(body, handle, 0.631, 1.557, z, 0.035, 1.827, 0.035);
        box(body, seal, 0.634, 1.538, z, 0.051, 0.157, 0.056);
        box(body, handle, 0.463, 1.21, z, 0.383, 0.033, 0.031);
    }
};

const cabin = (builder, m) => {
    const {body, glow} = m;
    const {box, rod} = builder;
    const sitter = createPassengerBuilder(builder, body);
    const strip = 0xbc_c4_c4;
    box(body, 0x39_3e_41, -0.196, 0.661, 0.266, 1.277, 0.109, 5.008);
    box(body, 0x60_64_68, 0.664, 0.804, 1.721, 0.625, 0.077, 2.332);
    box(body, seal, 0, 0.953, 2.687, 2.11, 0.493, 0.438);
    box(body, 0x7d_80_7e, 0, 2.549, 0.598, 1.996, 0.078, 4.432);

    for (const s of [-1, 1]) {
        const u = s * 0.612;
        box(glow, strip, u, 2.507, 0.593, 0.128, 0.027, 3.519);
        box(body, handle, u * 0.732, 2.274, 1.109, 0.035, 0.034, 3.121);

        for (const z of [0.838, 2.23]) {
            box(body, handle, u * 0.732, 2.379, z, 0.035, 0.269, 0.035);
        }
    }

    const chair = (u, z, y, driver = false) => {
        const trim = driver ? 0x29_2c_33 : 0x34_52_7c;
        box(body, seal, u, (0.651 + y) * 0.5, z, 0.211, y - 0.647, 0.217);
        box(body, trim, u, y, z, 0.458, 0.128, 0.427);
        box(body, trim, u, y + 0.331, z + 0.246, 0.442, 0.706, 0.126, 0, 0.095);
        box(body, 0x59_74_8f, u, y + 0.657, z + 0.293, 0.44, 0.075, 0.122);
        box(body, seal, u, y + 0.72, z + 0.273, 0.253, 0.057, 0.091);
    };

    for (const [i, z] of [-0.633, 0.118, 0.886, 1.668, 2.474].entries()) {
        const y = z > 0.6 ? 1.197 : 1.101;

        for (const x of [-0.814, -0.329, 0.788]) {
            if (z < 0.8 && x > 0) {
                continue;
            }

            chair(x, z, y);

            if ((x < -0.65 && i % 2 === 0) || (x > 0 && i !== 3) || (i === 3 && x === -0.329)) {
                sitter(
                    x,
                    z,
                    y + 0.064,
                    [0x34_29_29, 0x51_37_35, 0x36_59_66, 0x8c_5c_38, 0x41_44_4b][i],
                );
            }
        }
    }

    chair(-0.574, -1.426, 1.111, true);
    sitter(-0.574, -1.407, 1.179, 0x36_44_59, true);
    rod(body, handle, [-0.139, 1.282, -0.966], [-0.124, 2.493, -0.966], 0.034, 0.036);
    box(body, seal, 0.138, 1.168, -1.094, 0.616, 0.578, 0.096);
    box(body, 0x63_8d_37, 0.45, 1.381, -1.093, 0.165, 0.247, 0.121);
    box(body, seal, 0.454, 1.436, -1.021, 0.142, 0.094, 0.035);
    box(body, 0x73_89_99, 0.455, 1.437, -0.997, 0.113, 0.063, 0.02);
};

const wheels = (builder, m, fine) => {
    const {box, orb, geometry, part} = builder;
    const tire = new T.CylinderGeometry(0.351, 0.351, 0.246, fine ? 18 : 10);
    const steelRim = new T.CylinderGeometry(0.224, 0.219, 0.062, fine ? 16 : 9);
    const {body} = m;

    for (const s of [-1, 1]) {
        for (const z of [front, back]) {
            const rear = z === back;
            const base = rear ? 0.924 : 0.902;
            const x = (base + 0.136) * s;

            if (fine) {
                orb(body, black, s * 0.912, 0.413, z, 0.107, 0.415, 0.421, 8);
            }

            geometry(body, rubber, tire, s * base, 0.351, z, 1, 1, 1, 0, 0, PI * 0.5);

            if (rear && fine) {
                geometry(body, rubber, tire, s * 0.646, 0.351, z, 1, 1, 1, 0, 0, PI * 0.5);
            }

            geometry(body, 0x62_65_68, steelRim, x, 0.351, z, 1, 1, 1, 0, 0, PI * 0.5);

            geometry(
                body,
                steel,
                steelRim,
                x + 0.012 * s,
                0.351,
                z,
                0.867,
                0.976,
                0.867,
                0,
                0,
                PI * 0.5,
            );

            orb(body, skirt, x + 0.027 * s, 0.351, z, 0.033, 0.111, 0.111, 7);

            if (!fine) {
                continue;
            }

            part(body, 'segment', 4, () => {
                for (let j = 0; j < 6; j++) {
                    const angle = (j * PI) / 3,
                        q = Math.cos(angle),
                        r = Math.sin(angle);

                    orb(
                        body,
                        0x41_43_49,
                        x + 0.043 * s,
                        0.351 + q * 0.158,
                        z + r * 0.158,
                        0.014,
                        0.026,
                        0.026,
                        5,
                    );

                    box(
                        body,
                        0x9a_9a_96,
                        x + 0.051 * s,
                        0.351 + q * 0.079,
                        z + r * 0.079,
                        0.026,
                        0.021,
                        0.021,
                    );
                }
            });

            orb(body, steel, x + 0.064 * s, 0.351, z, 0.031, 0.067, 0.067, 7);
        }
    }
};

// the same profile is shared by the low detail body and the close-up scene
export const buildMinibus = (builder, m, fine) => {
    const sticker = createShuttleSignBuilder(builder, m.labels);
    const {box} = builder;
    const {body} = m;
    face(builder, m, sticker, fine);

    for (const s of [-1, 1]) {
        flank(builder, m, sticker, s, fine);
    }

    tail(builder, m, sticker, fine);
    access(builder, m, fine);

    if (fine) {
        cabin(builder, m);
    }

    wheels(builder, m, fine);
    box(body, 0x1e_20_22, 0, 0.456, 0.016, 1.548, 0.261, 5.691);
    box(body, 0x1b_20_22, 0, 0.307, -0.171, 1.429, 0.074, 5.319);
    box(body, ivory, 0, 2.665, 0.671, 2.053, 0.088, 4.403);
    box(body, 0xca_c9_c4, 0, 2.754, 0.416, 1.106, 0.151, 1.297);
    box(body, ivory, 0, 2.835, 0.416, 1.051, 0.045, 1.217);
    box(body, steel, 0, 2.733, -0.927, 1.184, 0.067, 0.634);

    if (fine) {
        for (let i = 0; i < 6; i++) {
            box(body, seal, 0, 2.863, 0.168 + i * 0.122, 0.67, 0.011, 0.061);
        }

        for (let i = 0; i < 5; i++) {
            box(body, steel, 0, 2.756, 1.108 + i * 0.317, 1.623, 0.024, 0.021);
        }
    }

    builder.panel(m.shade, 0xef_e9_e6, 0, 0.041, 0, 3.291, 7.636, 0, -PI * 0.5);
};
