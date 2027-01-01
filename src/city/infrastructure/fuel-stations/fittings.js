import {deliveries} from '../../../traffic/simulation/fuel-routes.js';

// drive arrows are painted a few millimetres above the grade at each vertex
const {PI} = Math;

const steel = 0x9c_a1_a1,
    white = 0xe0_df_da;

const arrows = [
    [
        [-12.31, 13.479, 0],
        [0.5, 19.1, PI * 0.5],
    ],
    [
        [-5.31, 6.724, -PI * 0.5],
        [15.316, -0.019, -0.77],
    ],
    [
        [12.654, -9.434, PI * 0.5],
        [-16.747, -13.7, PI * 0.5],
    ],
    [
        [-4.41, 28.283, 0],
        [10.113, 27.737, 0],
        [-20.16, 4.4, -0.062],
        [27.73, -2.62, -0.143],
    ],
    [
        [-5.066, 7.815, 0],
        [5.385, 7.863, 0],
        [17.112, 6.618, 0],
    ],
    [
        [-3.031, 15.123, 0],
        [4.693, 15.38, 0],
    ],
    [
        [15.194, 9.79, -0.56],
        [-12.566, 13.556, -2.711],
    ],
    [
        [-3.882, -8.772, PI],
        [-11.153, -9.04, PI],
        [2.872, -9.23, PI],
        [-5.677, 15.487, PI],
    ],
    [
        [-0.834, 5.156, -PI * 0.5],
        [-0.965, -7.577, -PI * 0.5],
    ],
    [
        [-0.838, 11.021, 0],
        [-8.093, 11.31, 0],
        [-28.057, -1.69, PI],
    ],
    [
        [0.435, -8.2, -PI * 0.5],
        [-9.176, 6.427, PI * 0.5],
    ],
    [
        [-0.296, -7.75, PI],
        [-6.531, -7.87, PI],
    ],
];

const paint = (builder, x, z, a) => {
    const c = Math.cos(a),
        s = Math.sin(a);

    const point = ([u, v]) => {
        const i = x + c * u - v * s,
            j = z + s * u + v * c;

        return [i, builder.ground(i, j) + 0.042, j];
    };

    const tone = 0xbe_be_b1;

    const bands = [
        [-1.88, 0.007],
        [-0.091, 0.967],
        [-0.398, 0.239],
        [1.68, 0.243],
    ];

    for (let i = 1; i < bands.length; i++) {
        const run = [bands[i - 1], bands[i]];

        builder.skin(
            builder.matte,
            tone,
            run.map(([v, u]) => [point([-u, v]), point([u, v])]),
            i !== 2,
        );
    }
};

const forecourtLocker = (builder, s) => {
    if (!s.locker) {
        return;
    }

    const {matte, metal, box, pose, level} = builder;
    const [x, z, a] = s.locker;

    pose(x, builder.ground(x, z), z, a, () => {
        box(matte, 0xca_cb_c6, 0, 1.103, 0, 3.664, 2.426, 1.717);
        box(metal, 0xb0_b3_b0, 0, 2.335, 0, 3.853, 0.164, 1.966);
        box(metal, steel, 0, 0.227, 0, 3.726, 0.109, 1.795);
        level(122);

        for (let i = -1; i <= 1; i++) {
            const u = i * 1.173;
            box(metal, 0x67_69_6b, u, 1.195, 0.871, 1.138, 2.131, 0.064);
            box(matte, 0xd3_d2_c8, u, 1.192, 0.917, 1.091, 2.047, 0.062);

            for (let j = 0; j < 6; j++) {
                box(metal, steel, u, 1.721 + j * 0.039, 0.958, 0.93, 0.018, 0.024);
            }

            box(metal, 0x37_3a_3c, u + 0.364, 1.012, 0.968, 0.163, 0.076, 0.059);

            for (const m of [-1, 1]) {
                box(metal, steel, u - 0.539, 1.154 + m * 0.722, 0.963, 0.076, 0.109, 0.051);
            }
        }

        const red = 0x98_2e_1c;
        box(metal, red, -1.653, 0.637, 0.992, 0.447, 0.916, 0.276);
        box(matte, white, -1.653, 0.769, 1.131, 0.239, 0.149, 0.013);
        level();
    });
};

const arrowBox = (builder, art, x, z, a) => {
    const {metal, box, pose} = builder;

    pose(x, builder.ground(x, z), z, a, () => {
        box(metal, 0x21_29_33, 0, 0.079, 0, 0.824, 0.194, 0.462);
        box(metal, 0x14_29_73, 0, 0.827, 0, 0.684, 1.641, 0.273);
        box(metal, white, 0, 1.655, 0, 0.682, 0.049, 0.289);
        art.face([1026, 1282, 220, 252], 0, 0.878, 0.139, 0.651, 1.429);
    });
};

const marker = (builder, art, x, z, a, closed) => {
    const {metal, level, drum, pose} = builder;

    pose(x, builder.ground(x, z), z, a, () => {
        drum(metal, steel, 0, 1.239, 0, 0.044, 2.563, 0.044, 7);

        pose(
            0,
            2.23,
            0.055,
            0,
            () => drum(metal, steel, 0, 0, 0, 0.344, 0.079, 0.344, 20),
            1,
            PI * 0.5,
        );

        art.face([1250 + (closed ? 0 : 256), 1282, 252, 252], 0, 2.228, 0.103, 0.694, 0.694);
        level(98);

        for (const dy of [-1, 1]) {
            builder.box(metal, 0x79_7e_82, 0, 2.227 + dy * 0.166, 0.006, 0.498, 0.048, 0.045);
        }
    });
};

// the low hatch and coupling stand outside the swept path of the tanker
const dock = (builder, recipe) => {
    const [u, v] = recipe.stop,
        x = u + 4.23,
        z = v + recipe.side * 2.58;

    const {box, metal, matte, drum, level} = builder;
    const pavement = builder.ground(x, z);
    level(133);

    builder.pose(x, pavement, z, 0, () => {
        box(matte, 0x53_5b_5d, 0, 0.029, 0, 2.053, 0.052, 0.819);
        box(metal, 0x27_2b_2f, 0, 0.066, 0, 1.874, 0.049, 0.662);

        for (const i of [-1, 0, 1]) {
            const innerV = i * 0.591;
            drum(metal, 0x79_80_84, innerV, 0.089, 0, 0.259, 0.057, 0.259, 16);
            drum(metal, 0x3e_44_44, innerV, 0.126, 0, 0.191, 0.043, 0.19, 16);

            let drumColor;

            if (i === -1) {
                drumColor = 0x26_74_44;
            } else {
                drumColor = i === 1 ? 0xa8_2e_21 : 0xf0_af_32;
            }

            drum(metal, drumColor, innerV, 0.158, 0, 0.109, 0.037, 0.109, 13);

            if (i) {
                box(metal, steel, innerV, 0.196, 0, 0.176, 0.027, 0.039);
            }
        }

        for (const t of [-1, 1]) {
            box(matte, 0xe3_ad_43, 0, 0.064, 0.412 * t, 2.203, 0.017, 0.068);
            box(matte, 0xe3_ad_43, 1.069 * t, 0.064, 0, 0.072, 0.017, 0.791);
        }
    });

    for (const a of [-1, 1]) {
        for (const b of [-1, 1]) {
            const dx = u + a * 4.77,
                dz = v + b * 1.632;

            const y = builder.ground(dx, dz) + 0.046;
            box(matte, 0xd3_cb_a4, dx - a * 0.439, y, dz, 0.923, 0.011, 0.094);
            box(matte, 0xd3_cb_a4, dx, y, dz - b * 0.313, 0.094, 0.011, 0.704);
        }
    }
};

// the closed octagonal booth has an empty sign frame above a folded metal skirt
const refugeIsland = (builder, {hut, beams}) => {
    const {box, metal, matte, drum, rod, level, pose} = builder;
    const [x, z, a] = hut;

    pose(x, builder.ground(x, z), z, a, () => {
        const yellow = 0xda_b2_57;
        drum(matte, yellow, 0, 1.101, 0, 0.965, 2.526, 0.965, 8, PI / 8);
        drum(metal, white, 0, 2.365, 0, 1.201, 0.164, 1.201, 24);
        drum(metal, white, 0, 2.562, 0, 1.201, 0.308, 0.994, 24);
        level(154);
        box(metal, white, 0, 1.317, 0.906, 0.594, 1.033, 0.067);
        box(metal, 0xb6_b6_ba, 0, 1.317, 0.943, 0.514, 0.913, 0.018);

        for (let i = 0; i < 24; i++) {
            const angle = (PI * i) / 12;

            const c = Math.cos(angle),
                s = Math.sin(angle);

            rod(metal, steel, [1.012 * c, 2.701, 1.012 * s], [1.231 * c, 2.32, 1.231 * s], 0.034);
        }

        for (const u of [-0.806, 0.806]) {
            box(metal, 0x33_35_32, u, 3.051, 0, 0.027, 0.79, 0.026);
        }

        box(metal, 0x33_35_32, 0, 3.436, 0, 1.644, 0.033, 0.026);
        level();
    });

    for (const [x1, z1, x2, z2] of beams) {
        const len = Math.hypot(x2 - x1, z2 - z1);
        const angle = Math.atan2(z2 - z1, x2 - x1);
        const count = Math.ceil(len / 1.697);
        const step = len / count;

        for (let i = 0; i < count; i++) {
            const q = (i + 0.5) / count;

            const u = x1 + q * (x2 - x1),
                v = z1 + q * (z2 - z1);

            const c = i % 2 ? 0x2d_2b_2a : white;

            pose(u, builder.ground(u, v), v, angle, () => {
                box(metal, c, 0, 0.49, 0, step + 0.011, 0.264, 0.098);
                box(metal, c, 0, 0.437, 0.048, step + 0.011, 0.083, 0.061);
                box(metal, c, 0, 0.581, 0.049, step + 0.011, 0.07, 0.07);

                if (i % 2 === 0) {
                    box(metal, 0x3c_3c_3c, 0, 0.219, -0.064, 0.082, 0.611, 0.089);
                }
            });
        }
    }
};

export const buildFuelStationFittings = (builder, s, art) => {
    const table = arrows[s.index];
    const service = deliveries.find(v => v.site === s.index);

    if (service) {
        dock(builder, service);
    }

    const {box, metal, level, pose, drum} = builder;
    level(172);

    for (const arrow of table) {
        paint(builder, ...arrow);
    }

    level(293);
    forecourtLocker(builder, s);

    if (s.refuge) {
        refugeIsland(builder, s.refuge);
    }

    for (const [x, z, a, kind] of s.notices || []) {
        level(175);

        if (kind === 2) {
            arrowBox(builder, art, x, z, a);
        } else {
            marker(builder, art, x, z, a, kind === 1);
        }
    }

    level(271);

    if (s.index === 10) {
        for (const [x, z, u, v] of [
            [5.861, 10.741, -21.279, 10.743],
            [5.861, 10.741, 8.739, 13.094],
        ]) {
            const l = Math.hypot(u - x, v - z);

            pose(
                (x + u) * 0.5,
                builder.ground((x + u) * 0.5, (z + v) * 0.5),
                (z + v) * 0.5,
                Math.atan2(v - z, u - x),
                () => {
                    box(metal, 0x1e_41_8d, 0, 1.077, 0, l + 0.093, 3.126, 0.196);
                    box(metal, steel, 0, 2.698, 0, l + 0.179, 0.111, 0.285);

                    for (let i = 0; i < l / 0.243; i++) {
                        box(
                            metal,
                            0x15_39_82,
                            i * 0.243 - l * 0.5,
                            1.061,
                            0.014,
                            0.032,
                            3.156,
                            0.219,
                        );
                    }
                },
            );
        }

        pose(7.919, builder.ground(7.919, -5.671), -5.671, 0.132, () => {
            drum(metal, 0x78_72_6d, 0, 4.315, 0, 0.137, 8.892, 0.097, 8);
            builder.rod(metal, steel, [0, 8.138, 0], [1.822, 9.376, 0], 0.081, 0.081, 6);
            box(metal, 0x65_66_67, 2.054, 9.426, 0, 0.774, 0.116, 0.47);
            box(builder.lamp, builder.light(0xff_d6_86), 2.075, 9.347, 0, 0.75, 0.062, 0.395);
        });

        pose(6.792, builder.ground(6.792, -3.916), -3.916, 0.002, () => {
            box(builder.matte, 0x75_82_48, 0, -0.008, 0, 7.717, 0.208, 4.69);

            for (const dir of [-1, 1]) {
                box(builder.matte, steel, 3.821 * dir, 0.047, 0, 0.137, 0.188, 4.742);
            }

            for (const m of [-1, 1]) {
                for (let j = 0; j < 7; j++) {
                    const x = j * 1.116 - 3.487;

                    box(
                        builder.matte,
                        j % 2 ? 0xd4_d3_c5 : 0x45_45_47,
                        x,
                        0.02,
                        m * 2.338,
                        1.113,
                        0.251,
                        0.235,
                    );
                }
            }
        });
    }

    if (s.index === 11) {
        for (let i = 0; i < 3; i++) {
            const x = -12.92 + i * 3.47,
                z = -10.957;

            pose(x, builder.ground(x, z), z, PI, () => {
                drum(metal, steel, 0, 3.722, 0, 0.072, 7.58, 0.027, 7);
                box(metal, steel, -0.364, 7.467, 0, 0.936, 0.034, 0.031);

                for (let j = 0; j < 5; j++) {
                    const phi = 0.233 * Math.sin(j);

                    box(
                        builder.matte,
                        j === 3 ? art.tone : white,
                        -0.481,
                        7.14 - j * 0.597,
                        0.02,
                        0.846,
                        0.629,
                        0.041,
                        phi,
                    );
                }
            });
        }
    }

    level();
};
