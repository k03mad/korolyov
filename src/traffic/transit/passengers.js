const ink = 0x25_1d_1d;

const crew = (builder, mat, u, z, top, color, driver, kind) => {
    const {orb, box, rod} = builder;
    const fire = kind === 'fire';
    const y = top + 0.657;
    const b = driver ? 0x88_59_40 : 0xaf_74_59;
    const brow = driver ? 0x38_2a_23 : 0x49_34_2e;
    const hair = driver ? 0x24_1e_1c : 0x41_2c_21;
    const dark = driver ? 0x71_47_34 : 0x8a_52_3e;
    const t = fire ? 0xd4_e4_97 : 0xc2_cb_cf;
    // a neck and jaw carry through to the collar instead of an oval on top of a box
    orb(mat, dark, u, y - 0.143, z - 0.012, 0.067, 0.111, 0.066, 8);
    orb(mat, b, u, y + 0.017, z - 0.032, 0.108, 0.127, 0.102, 10);
    orb(mat, b, u, y - 0.027, z - 0.069, 0.093, 0.119, 0.084, 10);
    orb(mat, dark, u, y - 0.081, z - 0.064, 0.089, 0.059, 0.079, 9);
    orb(mat, hair, u, y + 0.094, z - 0.014, 0.113, 0.083, 0.117, 10);
    orb(mat, hair, u, y + 0.028, z + 0.023, 0.113, 0.103, 0.08, 9);
    orb(mat, b, u, y - 0.022, z - 0.154, 0.018, 0.034, 0.019, 7);
    rod(mat, dark, [u - 0.028, y - 0.062, z - 0.151], [u + 0.028, y - 0.062, z - 0.151], 0.005);

    for (const s of [-1, 1]) {
        orb(mat, b, u + s * 0.105, y - 0.012, z - 0.026, 0.019, 0.036, 0.023, 7);
        orb(mat, hair, u + s * 0.087, y + 0.039, z - 0.004, 0.026, 0.067, 0.073, 7);

        rod(
            mat,
            brow,
            [u + s * 0.017, y + 0.038, z - 0.143],
            [u + s * 0.065, y + 0.046, z - 0.129],
            0.011,
        );

        orb(mat, ink, u + s * 0.043, y + 0.014, z - 0.143, 0.015, 0.007, 0.005, 6);
        orb(mat, color, u + s * 0.137, y - 0.202, z, 0.104, 0.079, 0.114, 8);
        box(mat, t, u + s * 0.107, y - 0.278, z - 0.126, 0.153, 0.025, 0.009);

        box(
            mat,
            fire ? 0x40_40_40 : 0x15_47_75,
            u + s * 0.084,
            y - 0.165,
            z - 0.06,
            0.063,
            0.071,
            0.104,
            0,
            0,
            -s * 0.44,
        );
    }

    // reflective stripe, shoulder radio and diagonal seat belt
    const sign = driver ? -1 : 1;
    box(mat, 0x35_39_42, u + sign * 0.146, y - 0.223, z - 0.104, 0.046, 0.069, 0.056);

    rod(
        mat,
        ink,
        [u + sign * 0.189, y - 0.121, z - 0.036],
        [u + sign * 0.151, y - 0.191, z - 0.147],
        0.045,
        0.016,
    );

    rod(
        mat,
        ink,
        [u + sign * 0.151, y - 0.191, z - 0.147],
        [u - sign * 0.172, y - 0.591, z - 0.145],
        0.047,
        0.015,
    );
};

// the same seat height controls the passenger's feet, shoulders and eyeline
export const createPassengerBuilder = (builder, body, uniform) => {
    const {box, orb, rod} = builder;

    return function (u, z, top, color, driver = false) {
        let face;

        if (z > 1) {
            face = 0xab_74_59;
        } else {
            face = z < -1 ? 0xb9_84_66 : 0xc3_91_78;
        }

        box(body, color, u, top + 0.282, z, 0.355, 0.472, 0.232, 0, -0.077);

        if (uniform) {
            crew(builder, body, u, z, top, color, driver, uniform);
        } else {
            let hair;

            if (z > 2) {
                hair = 0x67_52_46;
            } else {
                hair = z < -1.7 ? 0x21_1c_1b : 0x49_37_33;
            }

            orb(body, face, u, top + 0.654, z - 0.042, 0.118, 0.159, 0.124, 7);
            orb(body, hair, u, top + 0.729, z - 0.021, 0.129, 0.104, 0.136, 7);
            orb(body, face, u, top + 0.635, z - 0.156, 0.024, 0.043, 0.031, 5);
        }

        for (const k of [-1, 1]) {
            rod(
                body,
                color,
                [u + k * 0.18, top + 0.437, z],
                [u + k * 0.195, top + 0.212, z - 0.096],
                0.123,
                0.111,
                5,
            );

            rod(
                body,
                color,
                [u + k * 0.195, top + 0.212, z - 0.096],
                [u + k * 0.137, top + (driver ? 0.352 : 0.152), z - (driver ? 0.46 : 0.303)],
                0.095,
                0.092,
                5,
            );

            orb(
                body,
                face,
                u + k * 0.137,
                top + (driver ? 0.355 : 0.152),
                z - (driver ? 0.472 : 0.315),
                0.044,
                0.039,
                0.079,
                5,
            );

            box(body, 0x22_26_34, u + k * 0.099, top + 0.063, z - 0.202, 0.169, 0.147, 0.454);

            rod(
                body,
                0x22_26_34,
                [u + k * 0.099, top + 0.073, z - 0.37],
                [u + k * 0.103, top - 0.436, z - 0.384],
                0.149,
                0.148,
                6,
            );

            box(body, 0x15_19_1e, u + k * 0.103, top - 0.448, z - 0.459, 0.16, 0.118, 0.261);
        }
    };
};
