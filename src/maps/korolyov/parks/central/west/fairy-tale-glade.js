const {PI} = Math,
    sides = [-1, 1];

const honey = 0xc5_8a_44;
const wood = 0x87_51_2c;
const age = 0x53_33_20;
const green = 0x36_59_4f;
const cream = 0xed_d4_a1;
const brown = 0x78_3c_21;
const gold = 0xe5_a2_39;
const red = 0xb9_30_27;
const bark = 0x50_32_25;
const blue = 0x3f_65_94;
const slate = 0x4a_53_67;
const coal = 0x28_22_2c;

const hut = builder => {
    const {drum, rod, box, matte, metal} = builder;

    for (const s of sides) {
        const x = 0.317 * s;
        drum(matte, bark, x, 0.369, 0, 0.151, 0.958, 0.138, 9);

        for (let i = 0; i < 5; i++) {
            drum(matte, age, x, 0.168 + i * 0.117, 0, 0.169, 0.049, 0.169, 9);
        }

        for (let j = 0; j < 3; j++) {
            const dz = 0.346 + 0.112 * Math.sin(j);
            rod(matte, wood, [x, 0.157, 0], [x + 0.249 * (j - 1), 0.061, dz], 0.126, 0.119, 7);

            rod(
                matte,
                age,
                [x + 0.249 * (j - 1), 0.061, dz],
                [x + 0.297 * (j - 1), 0.031, dz + 0.15],
                0.063,
                0.043,
                6,
            );
        }

        for (let k = 0; k < 8; k++) {
            const h = 0.823 + k * 0.166,
                shade = k % 2 ? wood : 0xa8_64_27;

            rod(matte, shade, [0.635 * s, h, -0.898], [0.635 * s, h, 0.899], 0.194, 0.197, 9);
            rod(matte, honey, [0.635 * s, h, 0.882], [0.635 * s, h, 0.916], 0.154, 0.154, 9);

            rod(
                matte,
                shade,
                [-0.819, h + 0.031, 0.634 * s],
                [0.814, h + 0.031, 0.634 * s],
                0.187,
                0.189,
                9,
            );
        }

        for (let i = 0; i < 4; i++) {
            const width = 0.615 - i * 0.15;

            rod(
                matte,
                i % 2 ? wood : 0xa8_64_27,
                [-width, 2.127 + 0.143 * i, s * 0.649],
                [width, 2.127 + 0.143 * i, s * 0.649],
                0.178,
                0.179,
                8,
            );
        }

        box(matte, age, 0.516 * s, 2.293, 0, 1.343, 0.104, 2.076, 0, 0, -s * 0.633);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                i % 2 ? 0x70_46_2c : age,
                (0.135 + i * 0.164) * s,
                2.69 - i * 0.121,
                0,
                0.238,
                0.052,
                2.107,
                0,
                0,
                -s * 0.633,
            );
        }

        for (const z of [-1.063, 1.063]) {
            rod(matte, age, [s * 1.092, 1.942, z], [0, 2.795, z], 0.085, 0.102);
        }

        box(matte, wood, s * 0.363, 1.281, 0.821, 0.084, 1.128, 0.128);
    }

    for (let i = 0; i < 7; i++) {
        box(
            matte,
            [0x81_63_3a, green, 0x92_75_48][i % 3],
            (i - 3) * 0.094,
            1.279,
            0.778,
            0.091,
            1.061,
            0.117,
        );
    }

    box(matte, age, 0, 1.316, 0.864, 0.064, 1.092, 0.06, 0, 0, 0.49);
    box(matte, wood, 0, 1.842, 0.847, 0.845, 0.087, 0.134);
    box(metal, honey, 0, 0.767, 0.872, 0.823, 0.109, 0.183);
    builder.orb(metal, coal, 0.248, 1.298, 0.873, 0.047, 0.052, 0.04, 7);
    builder.orb(builder.lamp, builder.light(0xff_cc_75), 0, 1.941, 0.807, 0.041, 0.046, 0.039, 6);
};

const wolf = builder => {
    const {orb, matte, drum, rod, line} = builder;
    const buff = 0xbe_a5_8a;

    const leg = (x, z, sign) => {
        const pts = [
            [x, 0.772, z],
            [x + 0.091 * sign, 0.439, z - 0.122],
            [x + 0.149 * sign, 0.327, z + 0.144],
            [x + 0.18 * sign, 0.132, z + 0.156],
        ];

        line(matte, slate, pts, 0.117, 0.11, 8);
        orb(matte, slate, x + 0.177 * sign, 0.114, z + 0.226, 0.091, 0.083, 0.162, 9);
    };

    leg(-0.059, 0.028, -1);
    leg(0.061, -0.027, 1);
    orb(matte, slate, 0, 0.881, 0, 0.244, 0.496, 0.193, 10);
    orb(matte, buff, 0, 0.887, 0.111, 0.168, 0.364, 0.13, 9);
    rod(matte, slate, [0.046, 0.748, -0.142], [0.311, 0.502, -0.392], 0.139, 0.145, 7);
    rod(matte, slate, [0.311, 0.502, -0.392], [0.581, 0.422, -0.327], 0.196, 0.181, 8);
    orb(matte, cream, 0.588, 0.433, -0.304, 0.083, 0.073, 0.099, 7);

    for (const s of sides) {
        orb(matte, slate, s * 0.181, 1.204, 0.002, 0.148, 0.201, 0.137, 8);

        line(
            matte,
            slate,
            [
                [0.193 * s, 1.233, 0],
                [0.417 * s, 0.873, 0.126],
                [0.266 * s, 0.587, 0.225],
            ],
            0.108,
            0.104,
            8,
        );

        orb(matte, buff, 0.266 * s, 0.587, 0.225, 0.093, 0.091, 0.081, 8);
    }

    builder.pose(-0.056, 1.382, 0.033, -0.316, () => {
        orb(matte, slate, 0, 0, 0, 0.216, 0.247, 0.195, 11);
        orb(matte, buff, 0, -0.076, 0.234, 0.132, 0.089, 0.241, 10);
        orb(matte, coal, 0, -0.037, 0.444, 0.087, 0.064, 0.069, 8);
        orb(matte, slate, 0, -0.119, 0.184, 0.128, 0.081, 0.217, 9);
        orb(matte, red, 0, -0.136, 0.334, 0.059, 0.053, 0.106, 6);

        for (const s of sides) {
            drum(matte, slate, s * 0.151, 0.192, -0.032, 0.121, 0.254, 0.014, 7);
            orb(matte, brown, s * 0.148, 0.221, 0.039, 0.037, 0.081, 0.024, 7);
            orb(matte, gold, s * 0.082, 0.033, 0.183, 0.057, 0.043, 0.037, 8);
            orb(matte, coal, s * 0.083, 0.024, 0.216, 0.023, 0.032, 0.011, 7);

            rod(
                matte,
                slate,
                [s * 0.016, 0.093, 0.218],
                [s * 0.131, 0.127, 0.203],
                0.045,
                0.038,
                6,
            );
        }
    });
};

const girl = builder => {
    const {rod, orb, drum, matte} = builder;
    const peach = 0xf5_bd_90;

    for (const s of sides) {
        orb(matte, brown, s * 0.148, 0.133, 0.097, 0.097, 0.095, 0.193, 8);
    }

    drum(matte, cream, 0, 0.289, 0, 0.417, 0.141, 0.35, 18);
    drum(matte, red, 0, 0.473, 0, 0.408, 0.448, 0.174, 19);

    for (let i = 0; i < 19; i++) {
        const t = (i * PI * 2) / 19;

        rod(
            matte,
            i % 3 ? 0xc8_43_32 : red,
            [0.393 * Math.cos(t), 0.274, 0.393 * Math.sin(t)],
            [0.163 * Math.cos(t), 0.706, 0.163 * Math.sin(t)],
            0.086,
            0.072,
            7,
        );
    }

    orb(matte, blue, 0, 0.809, 0, 0.223, 0.261, 0.162, 11);
    orb(matte, red, 0, 0.848, -0.116, 0.268, 0.324, 0.154, 9);
    drum(matte, cream, 0, 0.636, 0, 0.24, 0.039, 0.225, 14);

    for (const s of sides) {
        const hand = s < 0 ? [-0.329, 0.669, 0.191] : [0.242, 1.278, 0.121];
        const elbow = [s * 0.408, s < 0 ? 0.781 : 0.869, 0.108];
        builder.line(matte, blue, [[s * 0.182, 0.944, 0], elbow, hand], 0.144, 0.149, 8);
        orb(matte, peach, ...hand, 0.074, 0.071, 0.071, 7);
        orb(matte, red, 0.062 * s, 0.933, 0.157, 0.081, 0.045, 0.086, 6);
    }

    builder.pose(0.012, 1.194, 0.108, -0.391, () => {
        orb(matte, red, 0, 0.042, -0.067, 0.226, 0.261, 0.221, 12);
        orb(matte, peach, 0, 0.006, 0.054, 0.165, 0.204, 0.167, 11);
        orb(matte, peach, 0, -0.009, 0.22, 0.022, 0.028, 0.026, 8);
        orb(matte, red, 0, -0.066, 0.209, 0.049, 0.012, 0.014, 7);

        for (const s of sides) {
            orb(matte, coal, 0.063 * s, 0.016, 0.202, 0.019, 0.023, 0.017, 7);

            for (let j = 0; j < 6; j++) {
                orb(
                    matte,
                    gold,
                    s * (0.168 + 0.026 * Math.sin(j * 2.554)),
                    0.096 - j * 0.051,
                    0.089,
                    0.054,
                    0.067,
                    0.057,
                    8,
                );
            }

            orb(matte, red, 0.166 * s, -0.202, 0.078, 0.068, 0.061, 0.071, 7);
        }

        for (let i = 0; i < 6; i++) {
            orb(
                matte,
                gold,
                0.045 * i - 0.126,
                0.141 + 0.026 * Math.sin(i),
                0.138,
                0.061,
                0.047,
                0.061,
                8,
            );
        }
    });

    builder.pose(-0.35, 0.416, 0.239, 0, () => {
        drum(matte, wood, 0, 0, 0, 0.103, 0.188, 0.169, 10);

        for (let j = 0; j < 4; j++) {
            drum(
                matte,
                honey,
                0,
                0.049 * j - 0.046,
                0,
                0.13 + 0.017 * j,
                0.018,
                0.137 + 0.017 * j,
                10,
            );
        }

        builder.line(
            matte,
            honey,
            Array.from({length: 13}, (_, j) => [
                0.144 * Math.cos((PI * j) / 12),
                0.05 + 0.197 * Math.sin((PI * j) / 12),
                0,
            ]),
            0.023,
            0.024,
            6,
        );

        for (const x of [-0.082, 0.041, 0.106]) {
            orb(matte, x < 0 ? gold : red, x, 0.108, x * 0.043, 0.051, 0.041, 0.046, 8);
        }
    });
};

export const buildCentralParkFairyTaleGlade = builder => {
    const base = (x, z, a, w, draw) => {
        const y = builder.ground(x, z);

        builder.pose(x, y + 0.046, z, a, () => {
            builder.drum(builder.matte, 0x36_69_51, 0, 0.014, 0, w, 0.126, w * 0.968, 13, 0, 0.675);
            draw(builder);
        });
    };

    base(-8.622, -4.817, -0.144, 1.152, hut);
    base(-6.393, -4.213, 0.21, 0.711, wolf);
    base(7.672, -4.216, 0.414, 0.731, girl);

    for (const [x, z] of [
        [-9.953, -3.987],
        [-8.607, -5.921],
        [8.713, -4.584],
        [-5.26, -4.183],
        [6.669, -3.511],
    ]) {
        const y = builder.ground(x, z);
        builder.drum(builder.matte, cream, x, y + 0.151, z, 0.091, 0.392, 0.074, 7);
        builder.orb(builder.matte, red, x, y + 0.376, z, 0.211, 0.116, 0.209, 8);

        for (let i = 0; i < 4; i++) {
            builder.orb(
                builder.matte,
                cream,
                x + 0.134 * Math.cos(i * 1.93),
                y + 0.448,
                z + 0.132 * Math.sin(i * 1.93),
                0.029,
                0.026,
                0.031,
                5,
            );
        }
    }
};
