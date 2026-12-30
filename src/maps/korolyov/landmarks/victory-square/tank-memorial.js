import {buildStoneCarving} from '../memorials/stone-carvings.js';

import {enamel, plinth, buildExhibitInsignia, hull} from './exhibit-parts.js';

const {PI} = Math;
const moss = 0x5d_63_3e;
const iron = 0x34_35_33;
const tyre = 0x1d_1c_1e;
const green = 0x58_63_48;

// the cast, perforated wheels and the continuous relief of the treads
const bogie = (builder, m, s) => {
    const {drum, matte} = builder;

    for (let i = 0; i < 7; i++) {
        const end = i === 0 || i === 6;
        const z = [-2.614, -1.955, -1.065, -0.127, 0.783, 1.748, 2.638][i];
        const y = end ? 0.845 : 0.465;
        const r = end ? 0.302 : 0.414;

        builder.pose(
            s * 1.193,
            y,
            z,
            0,
            () => {
                drum(matte, end ? iron : tyre, 0, 0, 0, r, 0.413, r, 24);
                drum(matte, 0xe9_e9_de, 0, s * 0.175, 0, r * 0.904, 0.092, r * 0.907, 24);
                drum(m, moss, 0, s * 0.213, 0, r * 0.872, 0.029, r * 0.862, 24);
                drum(matte, iron, 0, s * 0.229, 0, r * 0.801, 0.023, r * 0.802, 24);
                drum(m, green, 0, s * 0.25, 0, r * 0.681, 0.028, r * 0.701, 22);
                drum(m, moss, 0, s * 0.273, 0, r * 0.328, 0.067, r * 0.32, 18);
                drum(m, green, 0, s * 0.326, 0, r * 0.239, 0.07, r * 0.169, 13);
                builder.level(186);

                for (let j = 0; j < 10; j++) {
                    const a = PI * 0.2 * j,
                        rx = Math.sin(a),
                        rz = Math.cos(a);

                    if (j % 2 === 0) {
                        drum(
                            matte,
                            tyre,
                            r * 0.533 * rx,
                            s * 0.264,
                            r * 0.533 * rz,
                            r * 0.166,
                            0.013,
                            r * 0.166,
                            8,
                        );
                    } else {
                        builder.box(
                            m,
                            green,
                            r * 0.513 * rx,
                            s * 0.261,
                            r * 0.513 * rz,
                            r * 0.186,
                            0.029,
                            r * 0.608,
                            -a,
                        );

                        drum(
                            matte,
                            0x43_43_37,
                            r * 0.704 * rx,
                            s * 0.273,
                            r * 0.704 * rz,
                            r * 0.069,
                            0.013,
                            r * 0.073,
                            7,
                        );
                    }

                    drum(
                        matte,
                        0xb9_b4_97,
                        r * 0.282 * rx,
                        s * 0.319,
                        r * 0.282 * rz,
                        0.013,
                        0.016,
                        0.009,
                        5,
                    );
                }

                builder.level();
            },
            1,
            0,
            -PI * 0.5,
        );
    }

    const route = [
        [-1.956, 0.044],
        [1.82, 0.04],
        [2.12, 0.18],
        [2.817, 0.588],
        [2.967, 0.786],
        [2.944, 1.026],
        [2.774, 1.159],
        [2.451, 1.197],
        [0.12, 0.951],
        [-1.992, 1.051],
        [-2.649, 1.19],
        [-2.903, 1.077],
        [-2.974, 0.861],
        [-2.901, 0.641],
        [-2.392, 0.119],
        [-2.237, 0.051],
        [-1.956, 0.044],
    ];

    for (let j = 1; j < route.length; j++) {
        const [z, y] = route[j - 1],
            [u, v] = route[j];

        const a = -Math.atan2(v - y, u - z),
            d = Math.hypot(u - z, v - y);

        builder.box(
            matte,
            tyre,
            s * 1.199,
            (y + v) * 0.5,
            (z + u) * 0.5,
            0.503,
            0.072,
            d + 0.026,
            0,
            a,
        );

        builder.level(185);

        for (let i = 0, n = Math.ceil(d / 0.156); i < n; i++) {
            const k = (i + 0.5) / n;
            const x = s * 1.199;

            builder.pose(
                x,
                y + k * (v - y),
                z + k * (u - z),
                0,
                () => {
                    builder.box(matte, iron, 0, -0.013, 0, 0.531, 0.079, 0.062);
                    builder.box(matte, 0x37_36_35, 0.252 * s, 0.021, 0, 0.056, 0.084, 0.093);
                    builder.box(matte, iron, 0, 0.017, 0.041, 0.094, 0.111, 0.065);
                },
                1,
                a,
            );
        }

        builder.level();
    }
};

const turret = (builder, m) => {
    const {matte, metal} = builder;
    builder.drum(matte, 0x24_25_27, 0, 1.668, 0.371, 1.014, 0.297, 0.973, 26);

    // tapered overhang at the rear, with a flatter cheek for the brush-painted number
    buildStoneCarving(
        builder,
        m,
        green,
        [
            [1.761, 0.944, 1.481, -0.064],
            [1.836, 1.211, 1.596, -0.091],
            [1.957, 1.238, 1.693, -0.123],
            [2.309, 1.177, 1.579, -0.126],
            [2.501, 1.114, 1.465, -0.121],
            [2.556, 0.957, 1.338, -0.056],
            [2.568, 0.005, 0.014, -0.056],
        ],
        32,
        0.57,
        ([x, y, z]) => [x * (1 - 0.257 * Math.max(0, z - 0.73)), y, z],
    );

    builder.level(197);

    for (const s of [-1, 1]) {
        builder.panel(
            builder.letters('121'),
            0xff_fb_ef,
            1.199 * s,
            2.191,
            -0.262,
            0.798,
            0.389,
            -s * PI * 0.5,
            -0.137,
        );

        buildExhibitInsignia(builder, 1.203 * s, 2.151, 0.411, s, 0.214);

        for (const z of [-1.273, -0.842]) {
            builder.line(
                m,
                moss,
                [
                    [s * 1.033, 2.306, z - 0.183],
                    [s * 1.177, 2.312, z - 0.187],
                    [s * 1.212, 2.312, z + 0.179],
                    [s * 1.05, 2.312, z + 0.169],
                ],
                0.024,
                0.021,
                6,
            );
        }

        builder.rod(m, green, [0.84 * s, 2.386, -1.134], [0.416 * s, 2.368, -1.628], 0.086, 0.096);
        builder.orb(m, moss, s * 0.913, 2.228, 0.924, 0.121, 0.092, 0.173, 9);
        builder.box(m, iron, 0.522 * s, 2.628, -0.427, 0.197, 0.12, 0.176);
        builder.box(m, moss, 0.517 * s, 2.696, -0.427, 0.232, 0.057, 0.206);
        builder.drum(m, moss, 0.54 * s, 2.606, -0.597, 0.392, s > 0 ? 0.238 : 0.09, 0.377, 21);
        builder.drum(m, green, 0.54 * s, s > 0 ? 2.734 : 2.661, -0.597, 0.359, 0.04, 0.336, 20);
    }

    builder.drum(m, iron, -0.553, 2.574, 0.548, 0.209, 0.071, 0.177, 18);
    builder.orb(m, green, -0.55, 2.603, 0.553, 0.226, 0.083, 0.234, 13);
    builder.level();
    builder.orb(m, moss, 0, 2.172, 1.368, 0.667, 0.409, 0.364, 16);

    builder.pose(
        0,
        2.168,
        1.453,
        0,
        () => {
            builder.rod(m, moss, [0, 0, 0], [0, 0, 0.794], 0.388, 0.362, 16);
            builder.rod(m, iron, [0, 0, 0.776], [0, 0, 0.836], 0.269, 0.269, 14);
            builder.rod(m, green, [0, 0, 0.808], [0, 0, 3.994], 0.167, 0.167, 16);
            builder.rod(m, green, [0, 0, 3.879], [0, 0, 3.993], 0.192, 0.192, 18);

            builder.pose(
                0,
                0,
                3.999,
                0,
                () => {
                    builder.drum(matte, 0x18_18_18, 0, 0, 0, 0.077, 0.029, 0.077, 18);
                },
                1,
                PI * 0.5,
            );

            builder.rod(metal, 0x88_8a_7a, [0, 0, 0.663], [0, 0, 0.677], 0.404, 0.404, 14);
        },
        1,
        -0.149,
    );
};

const deck = (builder, m) => {
    const {matte, box} = builder;

    hull(builder, m, green, [
        [0.354, 0.938, 2.432, 0],
        [0.897, 0.974, 2.984, -0.014],
        [1.343, 1.49, 3.074, -0.021],
    ]);

    hull(builder, m, moss, [
        [1.323, 1.516, 3.075, -0.021],
        [1.687, 1.158, 2.331, -0.085],
    ]);

    for (const s of [-1, 1]) {
        box(matte, 0x22_25_22, s * 1.287, 1.205, 0, 0.449, 0.25, 5.98);
        box(m, moss, s * 1.302, 1.334, -0.08, 0.557, 0.076, 6.211);
        box(m, 0xaa_a1_8b, s * 1.577, 1.328, -0.067, 0.023, 0.052, 6.271);
        box(m, moss, s * 1.297, 1.221, 3.232, 0.572, 0.057, 0.473, 0, 0.473);
        box(m, green, s * 1.307, 1.236, -3.246, 0.561, 0.056, 0.301, 0, -0.481);
        builder.level(214);
        box(m, moss, s * 1.216, 1.603, -1.786, 0.358, 0.232, 1.226);
        box(m, green, s * 1.217, 1.737, -1.783, 0.369, 0.031, 1.23);

        for (const z of [-2.203, -1.41]) {
            box(m, iron, s * 1.217, 1.635, z, 0.399, 0.247, 0.028);
        }

        builder.line(
            m,
            green,
            [
                [s * 1.308, 1.541, -1.127],
                [s * 1.393, 1.697, -1.127],
                [s * 1.393, 1.697, 0.72],
                [s * 1.308, 1.563, 0.72],
            ],
            0.033,
            0.033,
            6,
        );

        for (let j = 0; j < 3; j++) {
            builder.rod(
                m,
                green,
                [s * 1.308, 1.54, j * 0.57 - 0.842],
                [s * 1.393, 1.697, j * 0.57 - 0.842],
                0.022,
                0.022,
                5,
            );
        }

        box(m, green, s * 0.481, 0.957, -2.978, 0.703, 0.511, 0.054, 0, 0.115);

        builder.rod(
            m,
            moss,
            [s * 0.379, 1.117, -2.814],
            [s * 0.392, 0.843, -3.071],
            0.134,
            0.124,
            12,
        );

        builder.orb(m, moss, s * 0.403, 1.093, -3.03, 0.256, 0.208, 0.16, 9);

        builder.line(
            m,
            iron,
            [
                [s * 0.576, 1.284, -3.094],
                [s * 0.568, 1.366, -3.192],
                [s * 0.934, 1.366, -3.182],
                [s * 0.934, 1.276, -3.094],
            ],
            0.031,
            0.031,
            5,
        );

        builder.rod(m, iron, [s * 1.244, 1.297, 1.63], [s * 1.594, 1.41, 1.696], 0.041, 0.051, 7);
        builder.rod(m, moss, [s * 0.929, 1.406, 2.834], [s * 0.945, 1.726, 2.743], 0.063, 0.061, 7);
        builder.orb(m, green, s * 0.946, 1.724, 2.741, 0.125, 0.133, 0.11, 11);
        builder.level();
    }

    builder.level(223);
    box(m, green, -0.431, 1.584, 2.521, 0.716, 0.089, 0.51, 0, 0.443);

    for (const x of [-0.637, -0.26]) {
        box(m, iron, x, 1.659, 2.404, 0.209, 0.081, 0.121, 0, 0.482);
    }

    for (let i = 0; i < 9; i++) {
        box(matte, iron, (i - 4) * 0.154, 1.374, 2.993, 0.132, 0.047, 0.438, 0, 0.41);
        box(matte, tyre, (i - 4) * 0.154, 1.417, 2.963, 0.094, 0.029, 0.178, 0, 0.41);
    }

    for (let j = 0; j < 16; j++) {
        const x = (j - 7.5) * 0.117;
        builder.orb(m, iron, x, 1.488, -2.804, 0.029, 0.041, 0.031, 6);
        builder.orb(m, iron, x, 0.692, -2.839, 0.029, 0.041, 0.031, 6);
    }

    for (let i = 0; i < 7; i++) {
        box(m, iron, 0, 1.69, -1.656 - 0.079 * i, 1.436, 0.071, 0.056, 0, 0.362);
    }

    builder.level();
};

export const buildTankMemorial = builder => {
    const m = enamel(builder);
    plinth(builder);

    builder.pose(
        0,
        0.919,
        0,
        0,
        () => {
            for (const s of [-1, 1]) {
                bogie(builder, m, s);
            }

            deck(builder, m);
            turret(builder, m);
        },
        1,
        -0.1066,
    );
};
