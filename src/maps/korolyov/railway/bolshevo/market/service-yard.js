import {parkingCabins, yardScreen, yardTractor} from './parking-plan.js';

const iron = 0x44_46_43;
const steel = 0x79_7c_77;
const milk = 0xcd_cc_c0;
const blue = 0x33_68_91;
const rubber = 0x27_28_26;
const faded = 0xad_74_3d;

const buildTractor = builder => {
    const {box, pose, metal, matte, drum, rod, glass, level} = builder;
    const [x, z] = yardTractor;
    const a = yardTractor[4];

    pose(x, builder.ground(x, z), z, a, () => {
        box(metal, iron, 0, 0.697, 0.014, 0.89, 0.643, 3.319);
        box(metal, blue, 0, 1.193, 0.914, 0.973, 0.679, 1.657);
        box(metal, iron, 0, 1.09, 1.765, 0.814, 0.796, 0.063);
        box(matte, rubber, 0, 1.54, 0.901, 0.944, 0.057, 1.583);
        box(metal, blue, 0, 1.143, -0.893, 1.597, 0.508, 1.596);
        box(glass, 0x4e_5d_62, 0, 1.944, -0.871, 1.442, 1.181, 1.614);
        box(metal, iron, 0, 2.526, -0.867, 1.683, 0.099, 1.767);
        box(metal, milk, 0, 2.629, -0.867, 1.716, 0.121, 1.829);
        drum(metal, iron, 0.45, 1.929, 0.658, 0.071, 1.189, 0.068, 8);
        drum(metal, steel, 0.45, 2.494, 0.658, 0.089, 0.057, 0.089, 8);

        for (const sign of [-1, 1]) {
            for (const q of [-1.679, -0.844, -0.062]) {
                box(metal, iron, 0.72 * sign, 1.964, q, 0.068, 1.191, 0.069);
            }

            box(metal, blue, 0.829 * sign, 1.505, -0.866, 0.486, 0.119, 1.534);
            box(metal, iron, 0.604 * sign, 1.166, 1.563, 0.319, 0.241, 0.234);
            box(metal, milk, 0.604 * sign, 1.175, 1.686, 0.223, 0.172, 0.037);
            box(metal, 0xb8_33_23, 0.827 * sign, 1.481, -1.642, 0.174, 0.101, 0.059);

            for (const [u, v, r, w] of [
                [0.829, -0.916, 0.743, 0.395],
                [0.782, 1.178, 0.483, 0.303],
            ]) {
                pose(
                    u * sign,
                    r - 0.036,
                    v,
                    0,
                    () => {
                        drum(matte, rubber, 0, 0, 0, r, w, r, 18);
                        drum(metal, steel, 0, w * 0.5, 0, r * 0.576, 0.053, r * 0.531, 14);
                        drum(metal, blue, 0, w * 0.552, 0, r * 0.479, 0.048, r * 0.437, 13);
                        drum(metal, iron, 0, w * 0.61, 0, r * 0.218, 0.071, r * 0.211, 9);
                        level(166);

                        for (let i = 0; i < 16; i++) {
                            const t = i * Math.PI * 0.125;

                            box(
                                matte,
                                0x35_35_33,
                                r * Math.cos(t),
                                0,
                                r * Math.sin(t),
                                0.047,
                                w,
                                0.079,
                                t,
                                0.424 * sign,
                            );
                        }

                        level();
                    },
                    1,
                    0,
                    -sign * Math.PI * 0.5,
                );
            }

            rod(metal, faded, [sign * 0.355, 1.104, -1.551], [sign * 0.68, 0.419, -2.323], 0.095);
            rod(metal, iron, [sign * 0.268, 0.598, -1.478], [sign * 0.68, 0.419, -2.323], 0.063);
        }

        // сзади навешена цилиндрическая щётка
        box(metal, faded, 0, 0.552, -2.284, 2.165, 0.127, 0.516);

        pose(
            0,
            0.27,
            -2.283,
            0,
            () => {
                drum(matte, 0x63_62_47, 0, 0, 0, 0.274, 1.919, 0.274, 13);

                for (const y of [-0.968, 0.968]) {
                    drum(metal, faded, 0, y, 0, 0.236, 0.065, 0.222, 12);
                }
            },
            1,
            0,
            Math.PI * 0.5,
        );

        level(172);

        for (let i = -4; i <= 4; i++) {
            box(metal, steel, i * 0.079, 1.093, 1.807, 0.029, 0.568, 0.032);
        }

        for (const h of [0.391, 0.614]) {
            box(metal, steel, 0.692, h, 0.183, 0.47, 0.045, 0.276);
        }

        level();
    });
};

export const buildMaintenanceYard = builder => {
    const {box, ground, level, metal, pose, glass} = builder;
    const [[x, z], [u, v]] = yardScreen;
    const angle = Math.atan2(v - z, u - x);
    const step = Math.hypot(u - x, v - z) * 0.25;

    for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) * 0.25;

        const k = z + (v - z) * t,
            m = x + (u - x) * t;

        box(
            builder.corrugated,
            i % 2 ? 0xa9_ae_ac : 0xc2_c8_c6,
            m,
            ground(m, k) + 1.378,
            k,
            step - 0.04,
            2.813,
            0.137,
            angle,
        );

        const j = (i + 1) * 0.25;

        box(
            metal,
            steel,
            x + (u - x) * j,
            ground(m, k) + 1.321,
            z + (v - z) * j,
            0.092,
            2.971,
            0.179,
            angle,
        );
    }

    for (const [i, [cx, cz, w, l, a]] of parkingCabins.entries()) {
        pose(cx, ground(cx, cz), cz, a, () => {
            const front = l * 0.5;
            const color = i ? 0x83_8d_92 : 0x44_77_9c;
            box(builder.corrugated, color, 0, 1.312, 0, w, 2.792, l);
            box(metal, i ? steel : 0x64_50_47, 0, 2.752, 0, w + 0.089, 0.174, l + 0.107);
            box(metal, iron, 0, 0.054, front, w - 0.02, 0.13, 0.134);

            if (i) {
                box(metal, iron, 0.863, 1.198, front + 0.011, 1.177, 2.383, 0.091);
                box(metal, 0x97_9f_a2, 0.863, 1.175, front + 0.079, 1.023, 2.266, 0.097);
                box(metal, iron, 1.199, 1.23, front + 0.156, 0.124, 0.035, 0.126);
            } else {
                box(metal, milk, 0, 1.275, front + 0.039, w - 0.162, 2.438, 0.092);

                for (const sign of [-1, 1]) {
                    box(glass, 0x3c_4a_52, 0.726 * sign, 1.034, front + 0.092, 1.327, 0.731, 0.046);
                    box(metal, 0x8e_82_67, 0.726 * sign, 0.38, front + 0.092, 1.331, 0.399, 0.034);
                }

                box(metal, 0x50_42_3c, 0, 1.997, front + 0.17, w - 0.164, 1.296, 0.151);
                level(154);

                for (let j = 0; j < 12; j++) {
                    box(
                        metal,
                        0x69_58_4f,
                        0,
                        1.393 + 0.106 * j,
                        front + 0.256,
                        w - 0.181,
                        0.03,
                        0.021,
                    );
                }

                level();
            }

            for (const sign of [-1, 1]) {
                box(metal, iron, sign * (w * 0.5 - 0.005), 1.386, front, 0.086, 2.744, 0.078);
                box(metal, iron, sign * (w * 0.5 - 0.005), 1.386, -front, 0.086, 2.744, 0.078);
            }
        });
    }

    buildTractor(builder);
};
