const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xf5_c3_54;
const red = 0xb2_41_40;
const copper = 0xc7_82_3d;
const wine = 0x80_33_46;
const straw = 0xe9_c8_87;
const zinc = 0xac_a8_97;
const stone = 0xc9_c9_b9;
const cream = 0xec_e1_c3;
const dark = 0x76_66_58;

const ring = (t, r) => {
    const a = PI * 0.5 * t;
    const u = 1.933 + 2.886 * t + 0.657 * t * t;
    const y = 2.563 - 0.925 * (1 - Math.cos(PI * t));
    const z = 1.914 + 3.711 * t + 0.644 * Math.sin(a);

    const dx = 2.886 + 1.314 * t,
        dy = -0.925 * PI * Math.sin(PI * t),
        dz = 3.711 + 0.322 * PI * Math.cos(a);

    const length = Math.hypot(dx, dz);
    const l = Math.hypot(length, dy);

    const c = dz / length,
        s = dx / length;

    return Array.from({length: 15}, (_, j) => {
        const x = r * Math.cos((j * PI) / 7);
        const h = r * Math.sin((j * PI) / 7);

        return [u + c * x - (s * dy * h) / l, y + (h * length) / l, z - s * x - (c * dy * h) / l];
    });
};

// split the tube into moulded sections and follow the descent with the end flanges
const slideTube = builder => {
    for (let i = 0; i < 5; i++) {
        const t = i * 0.2;
        const layers = Array.from({length: 5}, (_, k) => ring(t + k * 0.05, 0.567));
        builder.skin(builder.matte, i % 2 ? stone : wine, layers);
        builder.skin(builder.matte, i % 2 ? 0xa2_98_83 : 0x5d_27_39, layers, true);
        builder.skin(builder.metal, 0x80_68_58, [ring(t, 0.602), ring(t + 0.017, 0.602)]);
    }

    builder.skin(builder.matte, red, [ring(1, 0.592), ring(1.026, 0.594)]);
    builder.line(builder.matte, wine, ring(1.026, 0.583), 0.084, 0.078, 6);

    for (const z of [3.753, 5.396]) {
        builder.drum(builder.metal, zinc, 0.844 * z, 0.56, z, 0.077, 1.429, 0.073, 7);
    }
};

const gable = (builder, x, z, h, r, cover) => {
    const {box, metal, matte} = builder;

    for (const s of sides) {
        box(matte, straw, x + s * r * 0.47, h - 0.107, z, r, 0.281, 2.117);

        box(
            matte,
            cover,
            x + s * r * 0.528,
            h + 0.463,
            z,
            1.626 * r,
            0.157,
            2.197,
            0,
            0,
            -s * 0.797,
        );

        for (const k of sides) {
            builder.rod(
                metal,
                cream,
                [x, h + 1.048, z + k * 1.085],
                [x + s * r * 1.099, h - 0.062, z + k * 1.085],
                0.128,
            );
        }
    }

    box(matte, red, x, h + 1.099, z, 0.243, 0.134, 2.268);
};

const fortress = builder => {
    const {matte, metal, box} = builder;

    for (const u of [-1.873, 1.862]) {
        for (const s of sides) {
            for (const d of sides) {
                const x = u + s * 0.91,
                    z = 1.253 * d;

                box(matte, copper, x, 1.849, z, 0.153, 4.291, 0.162);
                box(metal, zinc, x, 0.167, z, 0.213, 0.453, 0.211);
                box(matte, red, x, 3.349, z, 0.237, 0.269, 0.221);
            }
        }

        gable(builder, u, 0.386, 3.616, 1.196, red);

        for (const s of sides) {
            box(matte, straw, u, 1.274, 0.611 * s, 1.736, 0.694, 0.131);

            for (const d of sides) {
                box(matte, copper, u + d * 0.676, 0.631, 0.611 * s, 0.372, 1.319, 0.123);
            }
        }
    }

    box(matte, copper, 0, 1.893, 0, 5.714, 0.318, 3.097);
    box(matte, dark, 0, 2.075, 0, 5.719, 0.139, 3.114);

    for (const [x, w, z] of [
        [-0.422, 4.494, 1.475],
        [1.118, 3.481, -1.493],
    ]) {
        box(matte, yellow, x, 2.932, z, w, 0.114, 0.115);
        const n = Math.ceil(w / 0.241);

        for (let i = 0; i <= n; i++) {
            box(
                matte,
                i % 2 === 0 ? cream : straw,
                x - w * 0.5 + (w * i) / n,
                2.546,
                z,
                0.139,
                0.819,
                0.105,
            );
        }
    }

    box(matte, straw, 1.89, 2.652, 1.475, 1.557, 1.486, 0.126);
    builder.orb(matte, 0x3e_31_32, 1.978, 2.584, 1.569, 0.536, 0.532, 0.151, 11);
    slideTube(builder);

    for (let i = 0; i < 8; i++) {
        const y = 2.068 - 0.243 * i,
            z = -1.52 - i * 0.298;

        box(matte, i % 2 ? yellow : copper, -1.72, y, z, 1.427, 0.161, 0.334);

        for (const s of sides) {
            box(matte, straw, -1.72 + 0.691 * s, y + 0.372, z, 0.062, 0.756, 0.072);
        }
    }

    for (const s of sides) {
        builder.rod(
            metal,
            red,
            [-1.72 + s * 0.696, 2.922, -1.332],
            [-1.72 + s * 0.696, 0.968, -3.774],
            0.077,
            0.077,
            6,
        );
    }

    for (const s of [-1, 0, 1]) {
        const rows = Array.from({length: 19}, (_, j) => {
            const t = j / 18,
                x = -2.673 - 3.731 * t,
                y = 0.227 + 0.917 * (1 + Math.cos(t * PI));

            return s
                ? [
                      [x, y, 0.821 + s * 0.514],
                      [x, y + 0.312, 0.821 + s * 0.528],
                  ]
                : [
                      [x, y, 0.312],
                      [x, y, 1.335],
                  ];
        });

        builder.skin(matte, s ? 0xe1_7e_1c : yellow, rows);
        builder.skin(matte, s ? 0xf9_aa_27 : 0xd9_86_27, rows, true);
    }

    box(metal, zinc, -6.11, 0.056, 0.811, 0.82, 0.253, 0.181);
};

const archSwing = builder => {
    const {line, metal, matte, box} = builder;

    for (const s of sides) {
        const pts = Array.from({length: 17}, (_, j) => [
            1.848 * s,
            2.646 * Math.sin((j * PI) / 16),
            1.198 * Math.cos((j * PI) / 16),
        ]);

        line(metal, cream, pts, 0.106, 0.102, 6);
    }

    box(metal, yellow, 0, 2.646, 0, 3.934, 0.134, 0.139);

    for (const s of sides) {
        const u = 0.869 * s;
        box(matte, dark, u, 0.554, -0.175, 0.626, 0.124, 0.372);
        box(matte, red, u, 0.669, -0.173, 0.612, 0.086, 0.36);

        for (const d of sides) {
            builder.rod(
                metal,
                zinc,
                [u + d * 0.284, 0.621, -0.176],
                [u + d * 0.34, 2.61, 0],
                0.033,
                0.036,
            );
        }
    }
};

export const buildVeteransPlayground = builder => {
    const {box, metal, matte} = builder;

    for (const [x, z, w, d] of [
        [-13.764, -18.113, 10.544, 9.382],
        [-23.994, -18.658, 5.964, 3.634],
        [-3.661, -18.234, 5.83, 1.647],
        [-9.687, -13.168, 4.387, 2.967],
        [-18.422, -17.269, 4.646, 1.864],
    ]) {
        builder.panel(
            builder.shadow,
            0x42_3e_37,
            x,
            builder.ground(x, z) + 0.041,
            z,
            w,
            d,
            0,
            -PI * 0.5,
        );
    }

    builder.pose(-13.734, builder.ground(-13.734, -18.183), -18.183, 0, () => fortress(builder));

    builder.pose(-24.012, builder.ground(-24.012, -18.611), -18.611, -0.188, () =>
        archSwing(builder),
    );

    builder.pose(-3.623, builder.ground(-3.623, -18.221), -18.221, 0.133, () => {
        builder.drum(metal, zinc, 0, 0.371, 0, 0.102, 0.909, 0.101, 8);
        box(matte, yellow, 0, 0.629, 0, 4.096, 0.172, 0.258, 0, 0, 0.17);

        for (const s of sides) {
            box(matte, red, s * 1.766, 0.755 + s * 0.302, 0, 0.634, 0.128, 0.568, 0, 0, 0.17);

            builder.line(
                metal,
                cream,
                [
                    [s * 1.239, 0.643 + s * 0.201, 0],
                    [s * 1.239, 1.097 + s * 0.201, 0],
                    [s * 1.471, 1.106 + s * 0.223, 0],
                ],
                0.056,
                0.058,
                6,
            );
        }
    });

    builder.pose(-4.364, builder.ground(-4.364, -11.699), -11.699, 0.426, () => {
        builder.drum(metal, zinc, 0, 0.257, 0, 0.183, 0.736, 0.161, 7);
        builder.drum(matte, 0x77_9e_b1, 0, 0.538, 0, 1.156, 0.128, 1.14, 20);
        builder.drum(metal, 0xd1_8c_3a, 0, 0.931, 0, 0.072, 0.781, 0.069, 8);

        for (let i = 0; i < 4; i++) {
            builder.pose(0, 0, 0, i * PI * 0.5, () => {
                box(matte, red, 0, 0.707, 0.895, 0.692, 0.187, 0.271);

                builder.line(
                    metal,
                    yellow,
                    [
                        [0, 0.625, 1.067],
                        [0, 1.155, 0.967],
                        [0, 1.15, 0.011],
                    ],
                    0.047,
                    0.048,
                    6,
                );
            });
        }
    });

    for (const [x, z, u, v] of [
        [6.533, -19.477, 19.04, -19.477],
        [18.91, -19.557, 18.91, -13.351],
        [9.059, -13.351, 12.871, -13.351],
    ]) {
        const mid = (x + u) * 0.5;
        const depth = (z + v) * 0.5;
        const y = builder.ground(mid, depth);
        const w = Math.hypot(x - u, z - v);
        const a = Math.atan2(v - z, u - x);
        box(builder.concrete, stone, mid, y + 0.223, depth, w, 1.017, 0.399, a);
        box(matte, 0xf5_f2_ee, mid, y + 0.771, depth, w + 0.054, 0.105, 0.446, a);
    }
};
