const ivory = 0xff_f6_e1;
const timber = 0x6a_3e_32;
const bronze = 0x79_4c_42;
const steel = 0x96_99_92;

export const buildYubileynyEntrance = builder => {
    const {box, metal, matte, rod, panel, letters, granite, level} = builder;

    box(granite, 0xb7_a1_90, 0, 0.323, 31.623, 20.43, 0.996, 2.486);
    box(matte, 0xe8_d4_ba, 0, 0.783, 31.711, 20.481, 0.115, 2.459);

    for (let i = 0; i < 5; i++) {
        const h = 0.706 - 0.139 * i;

        box(
            granite,
            i % 2 ? 0xb7_ac_99 : 0xc2_b8_a7,
            0,
            h * 0.5 - 0.062,
            33.079 + i * 0.306,
            20.284,
            h + 0.125,
            0.334,
        );
    }

    box(matte, ivory, 0, 4.089, 31.877, 24.363, 0.219, 2.765);
    box(metal, bronze, 0, 4.507, 31.895, 24.496, 0.892, 2.847);
    box(metal, 0x52_32_2b, 0, 4.971, 31.895, 24.537, 0.071, 2.881);
    panel(letters('ДК   ЮБИЛЕЙНЫЙ'), 0xff_be_6d, 0, 4.512, 33.36, 8.314, 0.693);

    for (const x of [-10.035, -4.75, 4.75, 10.035]) {
        builder.drum(metal, ivory, x, 2.391, 32.629, 0.138, 3.389, 0.143, 12);
    }

    box(matte, 0x4e_33_29, 0, 2.286, 30.872, 5.498, 2.944, 0.307);

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.886;
        box(matte, timber, x, 2.191, 31.056, 0.861, 2.658, 0.145);
        box(builder.glass, 0x36_44_42, x, 2.551, 31.134, 0.456, 1.067, 0.029);
        box(metal, steel, x + (i % 2 ? -0.319 : 0.319), 2.055, 31.189, 0.039, 0.394, 0.064);
    }

    const incline = Math.atan2(0.805, 8.481);
    box(granite, 0xb7_a1_90, -14.442, 0.285, 31.964, 8.569, 0.267, 1.739, 0, 0, incline);

    for (const z of [31.174, 32.759]) {
        for (const y of [0.459, 0.893]) {
            rod(metal, bronze, [-18.655, y + 0.024, z], [-10.209, y + 0.832, z], 0.058);
        }

        for (let i = 0; i < 7; i++) {
            box(metal, bronze, -18.655 + i * 1.407, 0.444 + i * 0.134, z, 0.049, 0.957, 0.053);
        }
    }

    level(156);

    for (const s of [-1, 1]) {
        for (let j = 0; j <= 17; j++) {
            box(metal, bronze, s * (3.092 + j * 0.397), 1.284, 32.548, 0.035, 0.914, 0.042);
        }

        for (const h of [1.01, 1.715]) {
            box(metal, bronze, s * 6.477, h, 32.549, 6.795, 0.043, 0.049);
        }

        box(matte, 0x92_30_27, s * 3.018, 2.459, 30.91, 0.518, 0.619, 0.087);

        for (let j = 0; j < 4; j++) {
            box(
                metal,
                0xe9_c2_87,
                s * 3.018,
                2.361 + j * 0.074,
                30.963,
                0.37 - j * 0.038,
                0.014,
                0.012,
            );
        }
    }

    for (let i = -6; i <= 6; i++) {
        box(matte, 0x9c_63_54, i * 1.481, 0.846, 31.773, 0.096, 0.015, 2.314);
    }

    for (let i = -5; i <= 5; i++) {
        box(metal, 0x4d_30_29, 0, 4.511 + i * 0.077, 33.327, 24.408, 0.013, 0.015);
    }

    level();
};
