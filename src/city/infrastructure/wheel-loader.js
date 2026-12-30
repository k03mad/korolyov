// short wheelbase construction loader. The bucket faces the local positive z axis
const steel = 0x5c_59_52;
const black = 0x25_27_25;
const rubber = 0x20_1e_1c;
const tyre = 0x43_3e_37;
const chrome = 0xb6_b8_b2;
const clay = 0x74_5a_45;
const amber = 0xeb_92_21;

const sides = [-1, 1],
    {PI} = Math;

const tread = (builder, x, y, z, tint) => {
    const {box, metal, matte, drum, level, pose} = builder;
    const side = Math.sign(x);

    pose(
        x,
        y,
        z,
        0,
        () => {
            drum(matte, rubber, 0, 0, 0, 0.572, 0.424, 0.572, 24, 0);
            drum(matte, 0x35_31_2d, 0, 0.221, 0, 0.522, 0.031, 0.509, 24);
            drum(metal, 0x2e_2f_2c, 0, 0.241, 0, 0.354, 0.058, 0.29, 18);
            drum(metal, steel, 0, 0.274, 0, 0.228, 0.027, 0.194, 16);
            drum(metal, tint, 0, 0.324, 0, 0.103, 0.119, 0.101, 10);
            level(134);

            for (let i = 0; i < 20; i++) {
                const a = i * PI * 0.1,
                    c = Math.cos(a),
                    s = Math.sin(a);

                box(matte, tyre, c * 0.572, 0.081, s * 0.572, 0.084, 0.269, 0.121, a, side * 0.463);

                box(
                    matte,
                    tyre,
                    c * 0.572,
                    -0.104,
                    s * 0.572,
                    0.084,
                    0.239,
                    0.121,
                    a,
                    -side * 0.463,
                );

                if (i % 2 === 0) {
                    box(metal, chrome, c * 0.156, 0.298, s * 0.156, 0.033, 0.039, 0.037);
                }
            }

            level();
        },
        1,
        0,
        -side * PI * 0.5,
    );
};

export const buildWheelLoader = (builder, x, z, a, paint = 0x96_70_22) => {
    const {box, matte, metal, glass, rod, pose, level, ground, lamp, light} = builder;

    pose(x, ground(x, z) - 0.023, z, a, () => {
        box(metal, black, 0, 0.677, -0.191, 1.764, 0.669, 3.713);
        box(metal, paint, 0, 1.033, -1.672, 1.95, 0.993, 1.358);
        box(metal, black, 0, 1.524, -1.643, 1.969, 0.162, 1.474);
        box(metal, steel, 0, 1.572, -1.823, 1.85, 0.137, 0.796);
        box(metal, black, 0, 1.111, -0.266, 1.843, 0.489, 1.828);
        box(glass, 0x47_5f_61, 0, 2.025, -0.297, 1.562, 1.483, 1.526);
        box(metal, steel, 0, 1.409, 0.485, 1.474, 0.214, 0.049);

        for (const s of sides) {
            rod(metal, black, [s * 0.484, 1.47, 0.473], [s * 0.071, 2.219, 0.494], 0.027, 0.023);
            rod(metal, black, [s * 0.581, 2.219, 0.5], [s * 0.05, 2.231, 0.497], 0.026, 0.03);
        }

        box(metal, black, 0, 2.814, -0.31, 1.789, 0.237, 1.857);
        box(metal, steel, 0, 2.968, -0.293, 1.812, 0.089, 1.891);
        box(metal, steel, 0, 1.648, -2.066, 0.136, 0.894, 0.148);
        box(metal, black, 0.641, 2.671, -1.148, 0.109, 0.723, 0.181);
        box(lamp, light(amber, 0.55), 0.641, 3.078, -1.13, 0.14, 0.181, 0.144);

        for (const s of sides) {
            for (const d of sides) {
                tread(builder, s * 0.945, 0.618, d * 1.249 - 0.084, paint);
                box(metal, steel, s * 0.955, 1.296, d * 1.247 - 0.084, 0.563, 0.149, 1.068);
                box(metal, black, s * 0.781, 2.039, d * 0.758 - 0.295, 0.097, 1.559, 0.116);
                box(metal, 0x49_45_3f, s * 0.439, 2.812, d * 0.954 - 0.299, 0.346, 0.199, 0.166);

                box(
                    matte,
                    d > 0 ? 0xcb_d6_cb : 0xbd_41_1e,
                    s * 0.44,
                    2.812,
                    d * 1.048 - 0.299,
                    0.31,
                    0.162,
                    0.051,
                );
            }

            box(metal, black, s * 0.778, 1.94, -0.295, 0.067, 0.053, 1.565);
            box(metal, black, s * 0.778, 2.041, -0.558, 0.077, 1.424, 0.062);
            rod(metal, paint, [s * 0.681, 1.261, 0.447], [s * 0.727, 0.615, 2.401], 0.215, 0.212);
            rod(metal, steel, [s * 0.677, 0.637, 0.624], [s * 0.677, 1.052, 1.161], 0.192, 0.191);
            rod(metal, chrome, [s * 0.68, 1.058, 1.138], [s * 0.68, 1.203, 1.386], 0.127, 0.128, 6);
            rod(metal, black, [s * 0.466, 1.376, 0.648], [s * 0.448, 1.06, 2.128], 0.102, 0.098);
            box(metal, steel, s * 1.109, 0.493, 2.855, 0.128, 0.974, 1.241, 0, -0.045);
            box(metal, 0x60_4e_36, s * 0.673, 0.493, 2.344, 0.154, 0.842, 0.142);
            level(137);

            for (let j = 0; j < 3; j++) {
                box(metal, steel, s * 0.918, 0.459 + 0.226 * j, -0.274, 0.272, 0.063, 0.804);
            }

            for (let j = 0; j < 7; j++) {
                box(metal, black, s * 0.987, 1.329 - j * 0.081, -1.783, 0.046, 0.039, 0.696);
            }

            builder.line(
                metal,
                black,
                [
                    [s * 0.768, 2.691, 0.397],
                    [s * 1.082, 2.754, 0.819],
                    [s * 1.115, 2.438, 0.897],
                ],
                0.051,
            );

            box(metal, black, s * 1.119, 2.56, 0.923, 0.168, 0.298, 0.092);
            level();
        }

        box(metal, clay, 0, 0.549, 2.369, 2.26, 1.021, 0.17, 0, -0.314);
        box(metal, 0x4f_42_35, 0, 0.081, 2.931, 2.31, 0.154, 1.282);
        box(metal, 0x82_73_62, 0, 0.039, 3.587, 2.349, 0.076, 0.25);

        for (let i = -4; i <= 4; i++) {
            box(metal, 0x57_49_39, i * 0.278, 0.032, 3.761, 0.112, 0.072, 0.191);
        }

        box(metal, steel, 0, 1.053, 2.213, 2.366, 0.102, 0.2);
        box(metal, 0x43_3d_33, 0, 0.83, -2.407, 1.88, 0.386, 0.143);
    });
};
