import {buildVanChassis} from '../../../../../traffic/vehicles/delivery-van.js';

const blue = 0x16_5d_9b;
const white = 0xe6_e9_e8;
const iron = 0x43_4c_4b;
const dark = 0x27_2a_2d;
const zinc = 0x9b_9e_9d;
const red = 0xad_27_20;

const buildRearLamps = ({box, metal, matte}, z) => {
    box(matte, dark, 0, 0.536, z, 1.965, 0.185, 0.098);
    box(matte, 0xca_cc_c8, 0, 0.558, z - 0.056, 0.504, 0.112, 0.021);

    for (const s of [-1, 1]) {
        box(metal, red, s * 0.806, 0.692, z, 0.326, 0.153, 0.085);
        box(metal, 0xf2_93_1d, s * 0.915, 0.713, z - 0.053, 0.083, 0.111, 0.023);
    }
};

export const buildBlueVan = builder => {
    const {box, metal, matte, glass, rod, level} = builder;
    buildVanChassis(builder, blue);
    box(metal, blue, 0, 1.492, -0.921, 1.909, 1.941, 3.966);
    box(metal, blue, 0, 2.489, -0.536, 1.851, 0.194, 4.658);
    box(metal, blue, 0, 2.376, 1.926, 1.899, 0.192, 0.616, 0, 0.442);
    buildRearLamps(builder, -2.919);

    for (const s of [-1, 1]) {
        box(metal, blue, s * 0.473, 1.535, -2.922, 0.927, 1.677, 0.072);
        box(matte, iron, s * 0.466, 1.836, -2.968, 0.841, 0.815, 0.035);
        box(metal, blue, s * 0.464, 1.838, -2.993, 0.805, 0.783, 0.019);
        box(matte, dark, s * 0.055, 1.331, -2.965, 0.083, 0.085, 0.055);
        box(matte, dark, s * 0.962, 1.088, -0.772, 0.024, 0.083, 3.927);
        box(matte, iron, s * 0.96, 1.815, -1.647, 0.039, 0.693, 1.947);
        box(metal, blue, s * 0.975, 1.809, -1.647, 0.038, 0.655, 1.912);
        box(glass, 0x24_3b_53, s * 0.967, 1.825, 0.208, 0.045, 0.754, 1.455);
        box(matte, dark, s * 0.984, 1.235, 0.803, 0.067, 0.053, 0.271);
        box(metal, zinc, s * 0.966, 2.221, -0.877, 0.035, 0.043, 3.962);
        level(153);

        for (let i = 0; i < 8; i++) {
            const arc = k => [
                s * 0.981,
                0.358 + 0.465 * Math.sin((k * Math.PI) / 8),
                -1.462 + 0.463 * Math.cos((k * Math.PI) / 8),
            ];

            rod(metal, blue, arc(i), arc(i + 1), 0.093, 0.068);
        }

        for (const y of [0.873, 1.432, 2.267]) {
            box(metal, iron, s * 0.874, y, -2.971, 0.149, 0.063, 0.071);
        }

        level();
    }

    // колесо под синим чехлом лежит у задней оси
    builder.drum(matte, dark, -1.239, 0.112, -1.376, 0.343, 0.193, 0.351, 16);
    builder.drum(matte, iron, -1.239, 0.216, -1.376, 0.192, 0.032, 0.209, 12);
    box(matte, 0x29_89_b4, -1.367, 0.139, -1.184, 0.471, 0.251, 0.347, 0.569, 0.172);
};

export const buildRecoveryTruck = builder => {
    const {box, metal, matte, rod, level, pose} = builder;

    // центр площадки смещён назад относительно кабины
    pose(0, 0, 0.546, 0, () => {
        buildVanChassis(builder, white, 1.092);
        box(matte, dark, 0, 1.279, 1.021, 1.826, 1.649, 0.125);
        box(metal, white, 0, 1.353, 0.977, 1.847, 1.796, 0.112);
        box(builder.glass, 0x3e_4a_56, 0, 1.777, 0.908, 1.344, 0.451, 0.023);
        box(metal, iron, 0, 0.723, -1.524, 2.134, 0.14, 4.965);
        box(metal, 0x66_72_64, 0, 0.83, -1.501, 2.08, 0.089, 4.84);
        box(metal, iron, 0, 1.271, 0.714, 2.21, 0.096, 0.142);
        buildRearLamps(builder, -3.941);

        for (const s of [-1, 1]) {
            box(metal, 0x56_5f_50, s * 1.052, 0.911, -1.549, 0.104, 0.235, 4.982);
            box(metal, iron, s * 1.026, 1.186, 0.702, 0.133, 0.857, 0.125);
            rod(metal, iron, [s * 1.026, 0.941, -0.087], [s * 1.026, 1.554, 0.717], 0.086);
            box(metal, iron, s * 0.907, 0.917, -3.619, 0.192, 0.125, 0.648, 0, -0.077);
            box(metal, zinc, s * 0.905, 0.982, -3.736, 0.143, 0.045, 0.371);
            box(metal, 0xcf_9d_47, s * 1.109, 0.913, -3.407, 0.015, 0.083, 0.169);
        }

        level(143);

        for (let i = 0; i < 19; i++) {
            const z = -3.749 + i * 0.235;

            for (const s of [-1, 1]) {
                box(metal, zinc, s * 0.712, 0.886, z, 0.546, 0.021, 0.048);
                box(matte, dark, s * 1.066, 1.032, z, 0.054, 0.014, 0.078);
            }
        }

        rod(metal, zinc, [-0.39, 1.029, 0.439], [0.346, 1.029, 0.439], 0.197, 0.197, 9);

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * 0.379;
            box(metal, dark, x, 2.289, 2.061, 0.124, 0.091, 0.143);
            box(metal, 0xf4_ec_ca, x, 2.294, 2.142, 0.092, 0.057, 0.022);
        }

        level();
    });
};

export const buildWaterBarrier = ({box, matte}) => {
    const paint = 0xe0_3e_33;
    box(matte, paint, 0, 0.098, 0, 1.294, 0.188, 0.514);
    box(matte, paint, 0, 0.422, 0, 1.193, 0.636, 0.232);

    for (const side of [-1, 1]) {
        box(matte, paint, 0, 0.357, 0.161 * side, 1.211, 0.494, 0.108, 0, 0.227 * side);

        for (let j = -1; j < 2; j++) {
            box(
                matte,
                0xba_32_26,
                0.378 * j,
                0.394,
                0.202 * side,
                0.083,
                0.288,
                0.021,
                0,
                0.227 * side,
            );
        }
    }

    box(matte, 0xb7_31_22, 0.467, 0.777, 0, 0.154, 0.073, 0.172);
};
