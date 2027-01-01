const ink = 0x31_32_36;
const wheel = 0x28_28_2b;

const serviceCar = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x33_38_3d, 0, 0.612, 0, 1.81, 0.618, 4.267);
    box(matte, 0x28_31_36, 0, 1.05, 0.153, 1.674, 0.751, 2.978);
    box(metal, 0x44_4b_4c, 0, 1.452, 0.153, 1.615, 0.067, 2.906);
    box(metal, 0x45_4c_4e, 0, 0.828, 1.881, 1.809, 0.172, 0.745);
    box(metal, 0x5e_67_69, 0, 1.137, 1.737, 1.497, 0.574, 0.071, 0, 0.376);
    box(metal, ink, 0, 0.398, 2.129, 1.804, 0.186, 0.174);
    box(matte, 0xca_cc_c7, 0, 0.553, 2.182, 0.531, 0.153, 0.03);

    for (const s of [-1, 1]) {
        box(metal, 0xa2_21_24, s * 0.682, 0.759, 2.145, 0.364, 0.183, 0.087);
        box(metal, 0x78_82_83, s * 0.842, 1.142, 0.163, 0.052, 0.419, 2.629);

        for (const z of [-1.374, 1.371]) {
            builder.pose(
                s * 0.831,
                0.327,
                z,
                0,
                () => {
                    builder.drum(matte, wheel, 0, 0, 0, 0.326, 0.192, 0.326, 12);
                },
                1,
                0,
                Math.PI * 0.5,
            );
        }
    }
};

export const buildServiceBay = (builder, contents) => {
    const {box, metal, matte, lamp, light} = builder;
    box(matte, 0x39_3d_3e, 0, 1.446, -6.91, 3.126, 3.63, 0.209);
    box(matte, 0x5a_5c_59, 0, 0.011, -3.434, 3.103, 0.074, 6.886);

    for (const s of [-1, 1]) {
        box(metal, 0x52_59_57, 1.459 * s, 1.365, -3.482, 0.053, 3.191, 6.849);
        box(metal, 0x4c_67_6c, 1.413 * s, 0.556, -3.486, 0.047, 0.965, 6.874);

        for (const z of [-5.287, -2.14]) {
            box(lamp, light(0xfc_ff_ed), s * 1.386, 2.146, z, 0.068, 0.084, 1.62);
        }

        box(metal, 0x3c_3c_3d, s * 0.506, 0.057, -3.416, 0.106, 0.027, 6.622);
    }

    if (contents === 'car') {
        builder.pose(0, 0.043, -3.566, 0, () => serviceCar(builder));
    } else if (contents === 'tools') {
        box(metal, 0x84_25_26, -0.97, 0.447, -3.721, 0.598, 0.861, 0.798);

        for (let i = 0; i < 4; i++) {
            const y = 0.132 + i * 0.255;
            builder.drum(matte, wheel, 0.925, y, -2.712, 0.362, 0.244, 0.347, 13);
            builder.drum(matte, 0x1d_1e_1f, 0.925, y + 0.12, -2.712, 0.197, 0.017, 0.196, 13);
        }
    }
};
