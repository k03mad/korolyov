const wine = 0x84_2b_34;
const gold = 0xd7_a1_29;
const grey = 0x6a_6a_68;
const white = 0xec_ed_e8;

const buildSteps = (builder, high) => {
    const {box, metal, concrete, rod, line} = builder;
    const h = high ? 0.469 : 0.159;
    const length = high ? 1.747 : 1.168;
    const count = high ? 3 : 1;

    for (let i = 0; i < count; i++) {
        const d = length - i * 0.306;
        const y = ((i + 1) * h) / count;
        box(concrete, 0xa9_a2_99, 0, y - 0.131, d * 0.5, 1.966, 0.262, d);
        box(metal, 0x83_4a_42, 0, y - 0.014, d, 1.972, 0.04, 0.033);
    }

    if (high) {
        const edge = -0.975;

        for (const [z, y] of [
            [0.682, 1.297],
            [1.167, 1.291],
            [1.766, 0.916],
        ]) {
            rod(metal, wine, [edge, 0.026, z], [edge, y, z], 0.032);
        }

        line(
            metal,
            wine,
            [
                [edge, 1.299, 0.02],
                [edge, 1.299, 1.166],
                [edge, 0.924, 1.77],
            ],
            0.043,
            0.043,
            7,
        );
    }

    return h;
};

const buildGasLine = (builder, h) => {
    const {metal, rod, line} = builder;

    for (const dir of [-1, 1]) {
        const x = 1.628 * dir;
        const points = [[x + dir * 0.184, h, 0.267]];

        for (let i = 0; i <= 8; i++) {
            const angle = (i * Math.PI) / 8;

            points.push([
                x + dir * 0.184 * Math.cos(angle),
                1.179 - 0.184 * Math.sin(angle),
                0.267,
            ]);
        }

        points.push([x - dir * 0.184, 2.833, 0.267], [x - dir * 0.184, 2.833, -0.028]);
        line(metal, gold, points, 0.049, 0.049, 7);
        rod(metal, grey, [x, 1.069, 0], [x, 1.069, 0.283], 0.043);
    }
};

export const buildYardPortal = (builder, x, y, i, high) => {
    const {metal, matte, box, panel, concrete} = builder;

    builder.pose(x, y, 0, 0, () => {
        const h = buildSteps(builder, high);
        box(concrete, high ? 0xa2_a3_a6 : 0xcb_c3_b5, 0, h + 1.092, 0.035, 2.331, 2.315, 0.089);
        box(metal, 0x47_38_36, 0, h + 1.046, 0.091, 1.459, 2.144, 0.102);
        box(metal, wine, 0, h + 1.035, 0.162, 1.381, 2.061, 0.051);
        box(metal, 0x55_59_5e, 0, h + 2.234, 0.586, 2.484, 0.127, 1.268, 0, 0.047);
        box(metal, 0x8a_8d_90, 0, h + 2.305, 0.59, 2.542, 0.049, 1.308, 0, 0.047);
        box(builder.lamp, builder.light(0xff_ed_c9), -0.931, h + 1.978, 0.188, 0.281, 0.112, 0.186);
        builder.level(174);
        buildGasLine(builder, 3.124 - y);
        box(metal, 0x42_40_39, -0.483, h + 1.462, 0.201, 0.097, 0.197, 0.058);
        box(metal, 0x56_1f_29, -0.393, h + 1.017, 0.213, 0.03, 0.183, 0.074);
        box(metal, 0x53_2c_2b, -0.341, h + 1.026, 0.189, 0.017, 2.054, 0.015);

        const signX = -0.943;
        box(matte, 0x29_43_6e, signX, h + 1.685, 0.103, 0.393, 0.173, 0.052);
        panel(builder.letters(`Подъезд №${i + 1}`), white, signX, h + 1.727, 0.135, 0.342, 0.059);

        panel(
            builder.letters(`кв. ${20 * i + 1} – ${20 * (i + 1)}`),
            white,
            signX,
            h + 1.65,
            0.135,
            0.336,
            0.055,
        );

        builder.level();
    });
};
