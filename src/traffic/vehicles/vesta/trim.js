import {cap} from './body.js';

const ink = 0x14_18_20;
const black = 0x08_0a_0d;
const silver = 0xd4_d8_db;

const label = (builder, mat, x, y, z, w, h, top, bottom, sign = 1) => {
    const u = w * 0.5 * sign,
        v = h * 0.5;

    builder.skin(mat, 0xff_ff_ff, [
        [
            [x - u, y - v, z, 0, bottom],
            [x + u, y - v, z, 1, bottom],
        ],
        [
            [x - u, y + v, z, 0, top],
            [x + u, y + v, z, 1, top],
        ],
    ]);
};

const rubber = 0x11_15_1a;

// the lettering and plate share the printed door film
const front = (builder, materials) => {
    const {trim, chrome, lens: cover, marks, bulbs} = materials;

    // main swoops taper into the black centre section, above and below the plate
    const apron = [
        [0.322, 0.588],
        [0.393, 0.531],
        [0.522, 0.456],
        [0.573, 0.462],
        [0.656, 0.395],
        [0.784, 0.495],
    ];

    builder.skin(
        trim,
        black,
        apron.map(([y, w]) => [
            [-w, y, -2.217],
            [0, y, -2.226],
            [w, y, -2.217],
        ]),
    );

    for (let i = 0; i < 5; i++) {
        const y = 0.612 + i * 0.039;
        const x = 0.403 + i * 0.016;

        builder.line(
            trim,
            0x35_39_42,
            [
                [-x, y, -2.222],
                [0, y - 0.003, -2.233],
                [x, y, -2.222],
            ],
            0.011,
            0.016,
        );

        if (i === 2) {
            builder.line(
                chrome,
                silver,
                [
                    [-x, y + 0.01, -2.226],
                    [0, y + 0.004, -2.24],
                    [x, y + 0.01, -2.226],
                ],
                0.007,
                0.014,
            );
        }
    }

    for (const s of [-1, 1]) {
        const outline = [
            [0.466, 0.766, -2.218],
            [0.394, 0.618, -2.221],
            [0.53, 0.582, -2.216],
            [0.558, 0.55, -2.214],
            [0.492, 0.371, -2.231],
            [0.568, 0.34, -2.221],
            [0.699, 0.34, -2.19],
            [0.77, 0.34, -2.127],
        ];

        const coord = q => q.map(([x, y, z]) => [x * s, y, z]);
        builder.line(chrome, silver, coord(outline), 0.031, 0.02, 6);

        builder.skin(
            trim,
            ink,
            [
                [0.519, 0.356, 0.357, -2.229],
                [0.567, 0.356, 0.472, -2.22],
                [0.624, 0.356, 0.488, -2.211],
                [0.707, 0.356, 0.479, -2.18],
                [0.761, 0.356, 0.438, -2.131],
                [0.787, 0.361, 0.388, -2.096],
            ].map(([x, a, b, z]) => [
                [x * s, a, z],
                [x * s, b, z],
            ]),
        );

        builder.orb(
            chrome,
            0x8a_8e_97,
            s * 0.644,
            0.421,
            -2.209,
            0.047,
            0.05,
            0.019,
            10,
            -s * 0.226,
        );

        builder.orb(cover, 0x4c_55_63, s * 0.65, 0.421, -2.225, 0.04, 0.04, 0.012, 10, -s * 0.226);

        // lens coordinates follow the fender onto the upper grille
        const lens = [
            [0.397, 0.616, 0.617, -2.227],
            [0.456, 0.609, 0.77, -2.225],
            [0.597, 0.63, 0.784, -2.217],
            [0.733, 0.659, 0.831, -2.178],
            [0.804, 0.691, 0.852, -2.092],
            [0.833, 0.749, 0.878, -1.951],
            [0.836, 0.854, 0.86, -1.917],
        ];

        builder.skin(
            trim,
            ink,
            lens.map(([x, a, b, z]) => [
                [x * s, a, z],
                [x * s, b, z],
            ]),
        );

        builder.skin(
            chrome,
            0x76_7d_85,
            lens.slice(1, -1).map(([x, a, b, z]) => [
                [x * s, a + 0.01, z - 0.007],
                [x * s, b - 0.012, z - 0.008],
            ]),
        );

        builder.line(
            trim,
            rubber,
            lens.map(([x, , b, z]) => [x * s, b, z - 0.009]),
            0.016,
            0.016,
            5,
        );

        builder.line(
            chrome,
            silver,
            lens.map(([x, a, , z]) => [x * s, a, z - 0.01]),
            0.012,
            0.013,
            5,
        );

        builder.line(
            bulbs,
            0xff_ed_de,
            lens.slice(1, -1).map(([x, , b, z]) => [x * s, b - 0.028, z - 0.015]),
            0.011,
            0.019,
            4,
        );

        for (const [x, y, z, r] of [
            [0.556, 0.682, -2.23, 0.043],
            [0.677, 0.716, -2.216, 0.061],
        ]) {
            builder.orb(trim, black, x * s, y, z, r, r, 0.016, 14, 0.247 * s);

            builder.orb(
                chrome,
                silver,
                x * s,
                y,
                z - 0.007,
                r * 0.81,
                r * 0.809,
                0.017,
                14,
                0.247 * s,
            );

            builder.orb(
                bulbs,
                0xff_ef_da,
                x * s,
                y,
                z - 0.014,
                r * 0.419,
                r * 0.483,
                0.013,
                12,
                0.247 * s,
            );
        }

        builder.orb(chrome, 0xf2_99_36, 0.468 * s, 0.675, -2.235, 0.028, 0.012, 0.011, 10);

        builder.skin(
            cover,
            0x8d_99_a7,
            lens.map(([x, a, b, z]) => [
                [x * s, a, z - 0.007],
                [x * s, (a + b) * 0.5, z - 0.054],
                [x * s, b, z - 0.009],
            ]),
        );
    }

    builder.orb(chrome, 0xca_cd_d0, 0, 0.68, -2.241, 0.122, 0.053, 0.014);
    builder.orb(trim, black, 0, 0.68, -2.245, 0.114, 0.044, 0.014);

    builder.line(
        chrome,
        silver,
        [
            [-0.064, 0.665, -2.258],
            [0.029, 0.674, -2.261],
            [0.008, 0.721, -2.259],
            [-0.016, 0.701, -2.258],
            [0.015, 0.679, -2.261],
            [0.078, 0.678, -2.254],
        ],
        0.01,
        0.01,
        5,
    );

    builder.box(trim, ink, 0, 0.502, -2.237, 0.586, 0.172, 0.028);
    label(builder, marks, 0, 0.502, -2.252, 0.521, 0.112, 0.1875, 0, -1);

    for (const y of [0.349, 0.372, 0.398]) {
        builder.box(trim, 0x36_38_3c, 0, y, -2.233, 0.943, 0.009, 0.012);
    }

    const hood = Array.from({length: 11}, (_, i) => {
        const t = i / 10,
            z = -1.882 + t * 0.421;

        return Array.from({length: 17}, (_itemValue, j) => {
            const [x, y] = cap(z, 0.639 * (1 - j / 8));
            return [x, y + 0.005, z, 0.381 + (0.619 * j) / 16, 0.24 + 0.26 * t];
        });
    });

    builder.skin(marks, 0xff_ff_ff, hood);
};

const back = (builder, materials) => {
    const {trim, chrome, marks, red} = materials;
    builder.box(trim, rubber, 0, 0.359, 2.178, 1.313, 0.122, 0.118);
    builder.box(chrome, 0xb0_2b_2d, 0, 0.402, 2.244, 0.263, 0.028, 0.013);

    builder.line(
        trim,
        0x3c_40_47,
        [
            [-0.56, 0.86, 2.21],
            [-0.403, 0.626, 2.221],
            [0.403, 0.626, 2.221],
            [0.56, 0.86, 2.217],
        ],
        0.008,
        0.012,
        5,
    );

    label(builder, marks, 0, 0.891, 2.225, 0.568, 0.063, 0.713, 0.545);
    builder.box(trim, 0x2d_35_3d, 0, 0.735, 2.234, 0.538, 0.121, 0.011);
    label(builder, marks, 0, 0.737, 2.241, 0.522, 0.113, 0.1875, 0);

    for (const s of [-1, 1]) {
        const points = [
            [0.382, 0.922, 0.923, 2.226],
            [0.48, 0.776, 0.942, 2.222],
            [0.631, 0.778, 0.949, 2.207],
            [0.734, 0.774, 0.971, 2.179],
            [0.807, 0.778, 0.987, 2.129],
            [0.855, 0.807, 0.994, 2.057],
            [0.879, 0.892, 0.997, 1.959],
            [0.885, 0.952, 1, 1.826],
            [0.887, 0.986, 0.99, 1.812],
        ];

        builder.skin(
            trim,
            0x4e_0a_13,
            points.map(([x, a, b, z]) => [
                [s * x, a, z],
                [s * x, b, z],
            ]),
        );

        builder.skin(
            red,
            0xa8_0b_0d,
            points.slice(1, -1).map(([x, a, b, z]) => [
                [s * x, a + 0.016, z + 0.009],
                [s * x, b - 0.016, z + 0.009],
            ]),
        );

        builder.skin(
            chrome,
            0xbe_bf_c3,
            points.slice(1, -1).map(([x, a, b, z]) => [
                [s * x, 0.56 * a + 0.44 * b, z + 0.016],
                [s * x, 0.36 * a + 0.64 * b, z + 0.016],
            ]),
        );

        builder.line(
            red,
            0xf3_18_19,
            points.map(([x, , b, z]) => [s * x, b - 0.016, z + 0.016]),
            0.022,
            0.026,
            5,
        );

        builder.line(
            trim,
            rubber,
            [
                [s * 0.635, 0.956, 2.229],
                [s * 0.631, 0.773, 2.221],
                [s * 0.593, 0.655, 2.202],
            ],
            0.007,
            0.008,
            4,
        );

        builder.line(
            chrome,
            silver,
            [
                [s * 0.386, 0.357, 2.244],
                [s * 0.611, 0.357, 2.244],
                [s * 0.647, 0.371, 2.231],
            ],
            0.011,
            0.014,
            5,
        );
    }

    builder.rod(
        chrome,
        0x81_82_86,
        [-0.584, 0.254, 1.831],
        [-0.584, 0.254, 2.133],
        0.059,
        0.059,
        10,
    );
};

const lights = (builder, materials) => {
    for (const s of [-1, 1]) {
        builder.box(materials.trim, rubber, s * 0.443, 1.509, -0.031, 0.131, 0.083, 0.176);
        builder.box(materials.chrome, 0x72_75_81, s * 0.466, 1.547, -0.031, 0.186, 0.018, 0.148);
        const lamp = s > 0 ? materials.blue : materials.flash;
        builder.box(lamp, 0xff_ff_ff, s * 0.329, 1.598, -0.031, 0.544, 0.081, 0.148);
        builder.orb(lamp, 0xff_ff_ff, s * 0.595, 1.598, -0.031, 0.051, 0.041, 0.074, 10);

        for (let i = 0; i < 6; i++) {
            builder.box(
                materials.trim,
                s > 0 ? 0x16_29_57 : 0x55_16_12,
                s * (0.092 + 0.091 * i),
                1.598,
                -0.031,
                0.006,
                0.081,
                0.151,
            );
        }

        builder.box(materials.chrome, silver, s * 0.059, 1.598, -0.031, 0.009, 0.083, 0.153);
    }

    builder.box(materials.chrome, 0x47_49_50, 0, 1.599, -0.031, 0.12, 0.08, 0.143);
};

export const buildVestaTrim = (p, m) => {
    front(p, m);
    back(p, m);
    lights(p, m);
};
