const {PI} = Math;
const tau = PI * 2;
const sides = [-1, 1];
const flame = 0xfb_71_1f;
const ivory = 0xff_f0_cc;
const leaf = 0x45_69_38;
const rope = 0x69_49_30;
const earth = 0x68_45_26;
const gold = 0xd6_ae_6e;

const tone = i => (i % 2 ? flame : ivory);

// orange and cream fabric gores are slightly fuller between the cables
const envelope = builder => {
    const count = 24;

    const bands = [
        [0.673, 2.573],
        [0.885, 2.746],
        [1.339, 3.027],
        [1.941, 3.561],
        [2.375, 4.102],
        [2.805, 4.862],
        [3.022, 5.566],
        [3.094, 6.17],
        [3.031, 6.791],
        [2.816, 7.416],
        [2.505, 7.939],
        [2.043, 8.454],
        [1.52, 8.858],
        [0.968, 9.122],
        [0.49, 9.258],
        [0.062, 9.319],
    ];

    const at = (t, j, extra = 0) => {
        const a = (tau * t) / count;
        const [r, h] = bands[j];
        const b = r * (1 + Math.abs(Math.sin(t * PI)) * 0.0174) + extra;
        return [b * Math.cos(a), h, b * Math.sin(a)];
    };

    const fabric = builder.matte;

    for (let i = 0; i < count; i++) {
        const rows = bands.map((_, j) => [at(i, j), at(i + 0.473, j), at(i + 1, j)]);
        builder.skin(fabric, tone(i), rows, true);

        builder.line(
            builder.matte,
            rope,
            rows.map(r => r[0]),
            0.017,
            0.018,
        );

        builder.level(152);

        if (i % 2 === 0) {
            builder.line(
                builder.matte,
                rope,
                [at(i, 1), at(i, 5, 0.06), at(i, 7, 0.093), at(i, 9, 0.096), at(i, 13, 0.126)],
                0.013,
            );
        }

        builder.level();
    }

    for (const k of [3, 5, 7, 9, 10, 12]) {
        const [r, h] = bands[k],
            pts = [];

        for (let i = 0; i <= count * 2; i++) {
            pts.push(at(i * 0.5, k, 0.023));
        }

        if (k === 7) {
            builder.drum(builder.matte, 0x96_64_3b, 0, h, 0, r + 0.069, 0.273, r + 0.058, 36);

            for (let j = 0; j < 12; j++) {
                builder.line(
                    builder.metal,
                    rope,
                    [at(j * 2, 8), at(j * 2, 7, 0.114), at(j * 2, 6)],
                    0.063,
                );
            }
        }

        builder.level(153);
        builder.line(builder.metal, 0x76_51_3f, pts, 0.019);
        builder.level();
    }

    builder.drum(builder.matte, rope, 0, 9.331, 0, 0.178, 0.073, 0.147, 12);
    builder.drum(builder.metal, earth, 0, 2.157, 0, 0.484, 0.949, 0.707, 16);
    builder.drum(builder.metal, gold, 0, 2.548, 0, 0.752, 0.089, 0.731, 16);
};

const hull = builder => {
    const {box, metal, matte} = builder;
    const green = leaf;

    const contour = [
        [-4.718, 2.295],
        [-4.356, 1.252],
        [-3.73, 0.637],
        [-2.562, 0.339],
        [1.967, 0.319],
        [3.442, 0.794],
        [4.148, 1.482],
        [4.786, 2.721],
    ];

    for (const s of sides) {
        const row = (dy, r) =>
            contour.map(([x, y]) => [x, y + dy, s * r * (1.106 - 0.0364 * x * x)]);

        builder.skin(matte, green, [row(0, 0.747), row(0.295, 1.196), row(0.813, 1.459)]);
        builder.line(builder.matte, earth, row(0.852, 1.427), 0.101, 0.102);
        builder.line(metal, rope, row(0.749, 1.442), 0.059);
        builder.level(191);

        for (let j = 0; j < 27; j++) {
            const x = -4.374 + (8.826 * j) / 26;
            const y = 0.469 + (Math.abs(x) / 4.842) ** 4 * 2.726;
            const z = 1.169 * (1.106 - 0.0364 * x * x) * s;
            builder.orb(matte, j % 2 ? green : 0x37_57_33, x, y + 0.281, z, 0.296, 0.341, 0.273, 6);
            builder.orb(matte, 0x55_7a_38, x, y + 0.599, z * 1.164, 0.331, 0.216, 0.247, 6);
        }

        builder.level();

        for (const x of [-3.351, -2.729, -2.071, 2.359, 3.116, 3.686]) {
            const z = s * (1.106 - 0.0364 * x * x);
            const u = x * 0.776;

            builder.line(
                metal,
                rope,
                [
                    [x, 0.947 + 0.122 * x * x, z],
                    [x, 2.68 + 0.086 * x * x, z * 1.19],
                    [u, 5.11, z * 1.742],
                    [u * 0.913, 6.146, z * 1.939],
                ],
                0.032,
            );
        }

        builder.pose(s === 1 ? 1.321 : -1.267, 1.359, s * 1.789, 0, () => {
            const rim = Array.from({length: 25}, (_, j) => [
                0.746 * Math.cos((j * PI) / 12),
                0.746 * Math.sin((j * PI) / 12),
                0,
            ]);

            builder.line(metal, earth, rim, 0.071, 0.061, 6);

            for (let j = 0; j < 12; j++) {
                const a = (tau * j) / 12;

                builder.rod(
                    metal,
                    gold,
                    [0, 0, 0],
                    [0.944 * Math.cos(a), 0.944 * Math.sin(a), 0.012],
                    0.035,
                    0.037,
                );

                box(
                    matte,
                    rope,
                    0.859 * Math.cos(a),
                    0.859 * Math.sin(a),
                    0.016,
                    0.226,
                    0.083,
                    0.086,
                    0,
                    0,
                    a,
                );
            }

            builder.rod(metal, earth, [0, 0, -0.353], [0, 0, 0.174], 0.28, 0.28, 10);
        });
    }

    box(matte, earth, 0, 0.707, 0, 5.76, 0.943, 2.153);
    box(matte, 0x9d_69_43, 0, 1.302, 0, 5.236, 0.284, 1.823);

    for (const x of [-4.117, 3.746]) {
        const y = x < 0 ? 2.131 : 2.556;
        builder.drum(metal, rope, x, y + 0.377, 0, 0.053, 2.818, 0.045, 7);

        builder.skin(matte, x < 0 ? flame : ivory, [
            [
                [x, y + 1.644, 0],
                [x - 0.744, y + 1.459, 0.137],
                [x - 1.397, y + 1.761, -0.14],
            ],
            [
                [x, y + 1.711, 0],
                [x - 0.744, y + 2.251, 0.14],
                [x - 1.397, y + 2.373, -0.144],
            ],
        ]);
    }

    builder.pose(-2.123, 2.378, 1.665, 0, () => {
        builder.drum(matte, 0xd1_93_55, 0, 0, 0, 0.356, 0.791, 0.387, 10);

        for (const s of sides) {
            builder.drum(metal, rope, 0, 0.26 * s, 0, 0.4, 0.048, 0.413, 10);
        }

        for (const s of sides) {
            builder.line(
                metal,
                rope,
                [
                    [s * 0.34, -0.383, 0],
                    [s * 0.288, 0.567, 0.198],
                    [s * 0.133, 1.792, 0.084],
                ],
                0.031,
            );
        }
    });
};

const base = (j, y = 0) => [4.963 * Math.cos((j * tau) / 16), y, 3.934 * Math.sin((j * tau) / 16)];

export const buildCentralParkBalloon = builder => {
    hull(builder);
    envelope(builder);
    const {matte, drum, rod} = builder;

    drum(builder.granite, 0xb3_a9_9b, 0, 0.003, 0, 5.123, 0.281, 5.115, 36, 0, 0.727);
    drum(builder.gravel, 0x67_54_3f, 0, 0.129, 0, 4.847, 0.081, 4.861, 36, 0, 0.727);

    for (let j = 0; j < 16; j++) {
        const [x, , z] = base(j);
        const [u, , v] = base(j + 1);
        rod(matte, earth, [x, 0.031, z], [x, 0.679, z], 0.081, 0.081, 6);
        builder.orb(builder.metal, gold, x, 0.713, z, 0.082, 0.069, 0.086, 6);

        builder.line(
            builder.metal,
            rope,
            [
                [x, 0.596, z],
                [(x + u) * 0.5, 0.371, (z + v) * 0.5],
                [u, 0.596, v],
            ],
            0.027,
        );
    }
};
