const concrete = 0xa7_9e_8e;
const white = 0xe1_e2_db;
const zinc = 0x9a_a6_a4;
const steel = 0x51_57_58;
const dark = 0x29_2f_32;
const red = 0xb9_28_25;

export const buildTicketHall = builder => {
    const {box, metal, matte, glass, rod, level, panel, letters, lamp, light} = builder;

    // the older ticket window and the waiting area share the flat projecting roof
    box(matte, concrete, 0, -1.647, 0, 15.804, 3.271, 4.264);
    box(matte, 0xca_cd_c6, 4.046, 1.674, 0, 7.752, 3.37, 4.318);
    box(matte, 0x83_8a_8a, 4.046, 0.587, 0, 7.795, 1.215, 4.395);
    box(matte, red, 4.045, 1.271, 0, 7.873, 0.137, 4.412);
    box(matte, white, -6.02, 1.668, 0, 3.689, 3.344, 4.318);
    box(matte, 0x8b_91_8c, -6.02, 0.52, 0, 3.762, 1.043, 4.403);
    box(matte, dark, -2.059, 1.549, -2.003, 4.294, 3.165, 0.227);
    box(matte, 0xc0_b3_99, 0, 3.496, 0.249, 18.126, 0.297, 6.939);
    box(metal, 0x71_6c_61, 0, 3.683, 0.249, 18.225, 0.087, 7.036);

    for (const z of [-2.197, 2.197]) {
        box(glass, 0x43_58_5f, -6.02, 2.035, z, 3.399, 2.023, 0.081);

        for (let i = 0; i < 5; i++) {
            box(metal, white, -7.728 + 0.85 * i, 2.122, z * 1.028, 0.069, 2.318, 0.067);
        }

        box(metal, white, -6.02, 2.679, z * 1.028, 3.463, 0.054, 0.072);
    }

    box(glass, 0x34_48_4f, -7.902, 2.035, 0, 0.086, 2.023, 4.025);

    for (let i = -2; i <= 2; i++) {
        box(metal, white, -7.982, 2.123, i * 0.913, 0.081, 2.304, 0.088);
    }

    level(228);
    box(metal, 0xe6_e3_d8, 2.195, 2.06, 2.223, 2.47, 1.633, 0.102);
    box(glass, 0x32_49_52, 2.195, 1.971, 2.292, 2.214, 1.407, 0.062);
    box(metal, zinc, 2.195, 1.231, 2.427, 2.69, 0.105, 0.555);
    box(metal, steel, 2.195, 2.006, 2.372, 0.073, 1.397, 0.076);
    box(matte, red, 2.195, 2.994, 2.252, 2.673, 0.514, 0.116);
    panel(letters('КАССА'), white, 2.195, 2.994, 2.322, 1.874, 0.338);

    for (const x of [4.67, 6.241]) {
        box(matte, white, x, 2.068, 2.21, 1.275, 1.534, 0.071);
        box(matte, red, x, 2.749, 2.253, 1.277, 0.174, 0.031);

        for (let i = 0; i < 11; i++) {
            box(matte, zinc, x, 2.483 - i * 0.104, 2.254, 1.047, 0.042, 0.024);
        }
    }

    for (const x of [-7, -2, 3, 7]) {
        rod(metal, dark, [x, 3.415, 3.269], [x, 3.167, 3.269], 0.037);
        box(metal, steel, x, 3.122, 3.269, 0.433, 0.11, 0.286);
        box(lamp, light(0xff_f6_d6), x, 3.038, 3.269, 0.381, 0.064, 0.243);
    }

    level();
};

// paired stairheads have short masonry parapets and an open diamond grille below the eaves
export const buildStairPavilion = (builder, length, onPlatform = false) => {
    const {matte, metal, box, rod, level} = builder;
    const radius = length * 0.5;
    const width = onPlatform ? 2.36 : 3.26;
    box(matte, concrete, 0, 2.94, 0, length + 0.481, 0.194, width + 0.362);
    box(metal, steel, 0, 3.069, 0, length + 0.556, 0.089, width + 0.412);
    box(matte, 0x6e_74_72, radius - 0.112, 0.344, 0, 0.221, 1.344, width);
    box(matte, dark, 0, onPlatform ? -1.137 : 0.032, 0, length, 0.117, width - 0.11);

    for (const side of [-1, 1]) {
        const v = width * 0.5 * side;
        box(matte, 0xc5_ca_c4, 0, 0.12, v, length, 1.601, 0.168);
        box(metal, 0x71_7b_79, 0, 0.952, v, length + 0.049, 0.077, 0.215);
        const n = Math.ceil(length / 1.316);

        for (let i = 0; i <= n; i++) {
            const l = -radius + (i * length) / n;
            box(metal, steel, l, 1.867, v, 0.078, 2.063, 0.078);
        }

        level(203);

        for (let i = 0; i < 4; i++) {
            box(matte, zinc, 0, 0.191 + i * 0.175, v + side * 0.086, length, 0.021, 0.022);
        }

        for (let i = 0; i < n; i++) {
            const left = -radius + (i * length) / n;

            for (const sign of [-1, 1]) {
                for (let j = 0; j < 2; j++) {
                    const y = 1.472 + j * 0.919;

                    rod(
                        metal,
                        steel,
                        [left, y + sign * 0.466, v],
                        [left + length / n, y - sign * 0.466, v],
                        0.038,
                    );
                }
            }
        }

        level();
    }

    if (onPlatform) {
        for (let i = 0; i < 7; i++) {
            box(
                matte,
                0x84_82_79,
                -radius + 0.172 + i * 0.341,
                -0.144 - i * 0.159,
                0,
                0.355,
                0.183,
                width - 0.179,
            );
        }

        box(matte, dark, -radius + 2.42, -0.668, 0, 0.063, 1.281, width - 0.142);
    }
};

export const buildEastOffice = builder => {
    const {matte, metal, glass, panel, letters, box, level} = builder;
    box(metal, 0xd1_d2_ce, 0, 0.875, 0, 9.847, 4.781, 5.133);
    box(matte, 0x83_80_79, 0, -0.096, 0, 9.921, 1.247, 5.23);
    box(metal, zinc, 0, 3.346, 0, 10.158, 0.213, 5.467);
    box(metal, red, 0, 3.045, 0, 9.9, 0.178, 5.182);
    level(234);

    for (let i = 0; i < 14; i++) {
        box(metal, 0xb4_b6_b4, 0, 0.563 + 0.179 * i, 2.583, 9.801, 0.021, 0.047);
    }

    for (const x of [-2.97, -0.626, 1.727]) {
        box(metal, white, x, 1.811, 2.644, 2.216, 1.486, 0.11);
        box(glass, 0x43_55_61, x, 1.811, 2.713, 2.011, 1.309, 0.047);
        box(metal, white, x, 1.811, 2.761, 0.073, 1.341, 0.058);
    }

    box(metal, steel, 3.947, 1.12, 2.644, 1.176, 2.237, 0.1);
    panel(letters('КАССА'), dark, -0.626, 2.826, 2.745, 1.726, 0.353);
    level();
};
