const rubber = 0x26_27_29;
const iron = 0x42_45_4a;
const tin = 0xb3_b6_b3;
const cream = 0xe6_e1_d7;
const {PI} = Math;

const wheel = (builder, x, z, twin) => {
    const {matte, metal} = builder;
    const side = Math.sign(x);

    // у колеса видны и боковины, и лицевая сторона диска
    const disc = (mat, color, r, d, w) =>
        builder.pose(
            x + side * (d + w * 0.5),
            0.366,
            z,
            0,
            () => {
                builder.drum(mat, color, 0, 0, 0, r, w, r, 16);
            },
            1,
            0,
            PI * 0.5,
        );

    disc(matte, rubber, 0.364, -0.095, 0.185);

    if (twin) {
        disc(matte, rubber, 0.365, -0.286, 0.177);
    }

    disc(matte, 0x14_15_19, 0.314, 0.072, 0.026);
    disc(metal, tin, 0.22, 0.07, 0.044);
    disc(metal, iron, 0.179, 0.104, 0.017);
    disc(metal, tin, 0.148, 0.118, 0.016);
    disc(metal, iron, 0.073, 0.131, 0.027);
    builder.level(95);

    for (let i = 0; i < 6; i++) {
        const a = (PI * i) / 3;
        const y = 0.366 + Math.cos(a) * 0.126;
        const v = z + Math.sin(a) * 0.126;

        builder.rod(
            matte,
            rubber,
            [x + 0.127 * side, y, v],
            [x + 0.142 * side, y, v],
            0.052,
            0.052,
            6,
        );
    }

    builder.level();
};

// кабина смотрит вдоль +Z, усиленная задняя ось сдвинута у длинной платформы
export const buildVanChassis = (builder, paint, extension = 0) => {
    const {box, metal, matte, glass, rod, level} = builder;
    const rear = -1.462 - extension * 0.668;

    builder.panel(
        builder.shadow,
        0x0d_0e_0e,
        0,
        0.021,
        -extension * 0.5,
        4.783,
        9.534 + extension,
        0,
        -PI * 0.5,
    );

    for (const z of [rear, 1.786]) {
        builder.panel(builder.shadow, 0x10_12_12, 0, 0.023, z, 3.719, 2.035, 0, -PI * 0.5);
    }

    box(matte, rubber, 0, 0.526, -extension * 0.5, 1.56, 0.228, 5.491 + extension);

    for (const s of [-1, 1]) {
        box(matte, rubber, 0.865 * s, 0.439, rear - 0.471, 0.356, 0.553, 0.063);
        wheel(builder, 0.889 * s, rear, true);
        wheel(builder, 0.846 * s, 1.786, false);
    }

    box(metal, paint, 0, 1.189, 1.689, 1.861, 0.643, 1.447);
    box(metal, paint, 0, 0.724, 1.199, 1.847, 0.374, 0.39);
    box(metal, paint, 0, 0.956, 2.484, 1.882, 0.582, 0.675);
    box(metal, paint, 0, 2.204, 1.623, 1.902, 0.163, 1.207);
    box(metal, paint, 0, 1.812, 1.135, 1.879, 0.682, 0.261);
    box(glass, 0x38_43_53, 0, 1.782, 1.716, 1.797, 0.741, 1.031);
    box(glass, 0x39_50_64, 0, 1.73, 2.298, 1.793, 1.134, 0.099, 0, -0.477);
    box(metal, paint, 0, 1.318, 2.551, 1.847, 0.149, 0.568, 0, 0.326);
    box(matte, rubber, 0, 0.987, 2.839, 1.152, 0.455, 0.079);
    box(matte, iron, 0, 0.603, 2.783, 1.938, 0.297, 0.357);
    box(matte, 0xf3_eb_d9, 0, 0.585, 2.967, 0.514, 0.116, 0.018);

    for (let j = 0; j < 4; j++) {
        box(metal, tin, 0, 0.843 + j * 0.086, 2.883, 1.096, 0.013, 0.028);
    }

    for (const s of [-1, 1]) {
        box(metal, paint, 0.896 * s, 1.733, 2.295, 0.111, 1.199, 0.116, 0, -0.49);
        box(metal, paint, 0.914 * s, 1.805, 1.164, 0.102, 0.727, 0.14);
        box(metal, paint, 0.915 * s, 1.87, 1.422, 0.089, 0.701, 0.039);
        box(matte, iron, 0.946 * s, 1.204, 1.393, 0.047, 0.068, 0.206);
        box(metal, iron, 0.904 * s, 1.927, 1.898, 0.022, 0.772, 0.049);
        box(metal, cream, 0.754 * s, 0.971, 2.85, 0.349, 0.221, 0.067);
        box(metal, 0xe2_9d_3f, 0.892 * s, 1.073, 2.884, 0.091, 0.114, 0.037);
        box(matte, rubber, 1.171 * s, 1.711, 2.054, 0.151, 0.323, 0.126);
        rod(matte, rubber, [0.851 * s, 1.437, 2.154], [1.176 * s, 1.544, 2.051], 0.053);
        level(162);

        for (let i = 0; i < 8; i++) {
            const point = k => [
                s * 0.954,
                0.369 + 0.478 * Math.sin((k * PI) / 8),
                1.786 + 0.456 * Math.cos((k * PI) / 8),
            ];

            rod(metal, paint, point(i), point(i + 1), 0.093, 0.131);
        }

        rod(matte, iron, [0.15 * s, 1.467, 2.513], [0.716 * s, 1.485, 2.485], 0.039);
        level();
    }

    builder.orb(builder.metal, tin, 0, 1.113, 2.927, 0.077, 0.081, 0.013, 6);
};

// a short-wheelbase delivery van. Its cab faces local +Z, the back shutter opens into the stall
export const buildBoxVan = (builder, paint = 0x17_84_5c) => {
    const {box, metal, matte, level} = builder;
    buildVanChassis(builder, paint);
    box(metal, iron, 0, 0.824, -0.923, 2.079, 0.115, 3.892);
    box(matte, 0xd1_d4_d2, 0, 1.914, -0.913, 2.125, 2.121, 3.866);
    box(metal, tin, 0, 2.984, -0.914, 2.176, 0.09, 3.916);
    box(metal, iron, 0, 0.622, -2.841, 1.983, 0.169, 0.192);
    box(matte, rubber, 0, 0.627, -2.94, 0.546, 0.156, 0.016);
    const seams = [-2.827, 1.016];

    for (const s of [-1, 1]) {
        for (const z of seams) {
            box(metal, tin, s * 1.044, 1.897, z, 0.082, 2.174, 0.066);
        }

        for (const y of [0.892, 2.912]) {
            box(metal, cream, s * 1.059, y, -0.913, 0.04, 0.034, 3.721);
        }

        box(metal, 0xf2_ee_e4, 0.502 * s, 1.932, -2.866, 0.967, 2.011, 0.052);
        box(metal, iron, 0.047 * s, 1.935, -2.919, 0.021, 1.984, 0.056);
        box(metal, tin, 0.33 * s, 1.914, -2.944, 0.038, 1.963, 0.067);

        for (const y of [1.035, 1.862, 2.678]) {
            box(metal, iron, 0.923 * s, y, -2.927, 0.25, 0.079, 0.077);
        }

        box(metal, 0xaf_1d_1c, 0.816 * s, 0.66, -2.963, 0.339, 0.172, 0.051);
        box(metal, 0xf8_9c_38, 0.942 * s, 0.661, -2.997, 0.097, 0.173, 0.027);
        level(162);

        for (const y of [1.014, 2.628]) {
            for (let j = 0; j < 11; j++) {
                box(metal, iron, s * 1.064, y, -2.661 + j * 0.356, 0.021, 0.022, 0.023);
            }
        }

        level();
    }

    builder.panel(builder.letters('А 612 СО 50'), rubber, 0, 0.588, 2.982, 0.473, 0.094);
};
