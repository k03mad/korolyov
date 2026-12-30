const steel = 0x9c_98_87;
const iron = 0x87_2e_1f;
const paprika = 0xd9_49_20;
const milk = 0xe7_de_d2;
const sand = 0xdb_c3_9b;

// paired stools under a cantilevered canvas parasol
export const buildGardenTable = (
    builder,
    x,
    z,
    y,
    {tone = paprika, seat = milk, oval = false, at = 0} = {},
) => {
    const {pose, drum, rod, box, metal, matte} = builder;

    pose(x, y, z, at, () => {
        drum(metal, tone, 0, 0.026, 0, 0.274, 0.05, 0.22, 10);
        drum(metal, tone, 0, 0.38, 0, 0.067, 0.719, 0.06, 8);
        box(matte, seat, 0, 0.768, 0, 0.636, 0.066, oval ? 1.382 : 0.668);

        for (const s of [-1, 1]) {
            const u = s * 0.68;
            const d = oval ? 1.306 : 0.696;
            box(metal, tone, u, 0.426, 0, 0.438, 0.057, d + 0.067);
            box(matte, seat, u, 0.468, 0, 0.417, 0.05, d + 0.059);
            box(matte, seat, s * 0.919, 0.733, 0, 0.061, 0.215, d + 0.094, 0, 0, -s * 0.144);
            box(metal, tone, s * 0.948, 0.737, 0, 0.038, 0.253, d + 0.123, 0, 0, -s * 0.144);
            builder.level(96);

            for (const k of [-1, 1]) {
                const v = k * (d * 0.5 - 0.059);
                rod(metal, tone, [u - 0.203 * s, 0, v], [u - 0.113 * s, 0.427, v], 0.038, 0.036, 5);
                rod(metal, tone, [s * 0.928, 0, v], [s * 0.842, 0.421, v], 0.038, 0.036, 5);
                rod(metal, tone, [s * 0.842, 0.421, v], [s * 0.946, 0.831, v], 0.039, 0.039, 5);
                rod(metal, tone, [s * 0.877, 0.405, v], [s * 0.431, 0.415, v], 0.032);
            }

            builder.level();
        }
    });
};

export const buildParasol = (
    builder,
    x,
    z,
    y,
    {cover = sand, sign = 'ДОДО ПИЦЦА', edge = steel, r = 1.682, turn = 0} = {},
) => {
    const {pose, box, rod, metal, matte} = builder;

    pose(x, y, z, turn, () => {
        box(metal, 0x64_5d_54, 0, 0.068, -r + 0.097, 0.536, 0.133, 0.436);

        builder.line(
            metal,
            edge,
            [
                [0, 0.079, -r + 0.091],
                [0, 2.851, -r - 0.061],
                [0, 3.055, 0],
                [0, 2.924, 0],
            ],
            0.079,
            0.083,
        );

        for (let i = 0; i < 4; i++) {
            pose(0, 0, 0, Math.PI * 0.5 * i, () => {
                const hem = [
                    [-r, 2.349, r],
                    [0, 2.297, r],
                    [r, 2.349, r],
                ];

                const middle = [
                    [-0.58 * r, 2.524, r * 0.58],
                    [0, 2.488, r * 0.58],
                    [0.58 * r, 2.524, r * 0.58],
                ];

                const peak = [
                    [-0.014, 2.95, 0.016],
                    [0, 2.95, 0.016],
                    [0.014, 2.95, 0.016],
                ];

                builder.skin(matte, cover, [hem, middle, peak]);
                builder.skin(matte, cover, [hem.map(([u, v, w]) => [u, v - 0.157, w]), hem]);
                builder.level(115);
                rod(metal, edge, [-r, 2.329, r], [0, 2.921, 0], 0.022);
                rod(metal, edge, [-r, 2.339, r], [r, 2.338, r], 0.017);

                if (sign) {
                    builder.panel(
                        builder.letters(sign),
                        0x6e_51_37,
                        0,
                        2.219,
                        r + 0.013,
                        1.065,
                        0.128,
                    );
                }

                builder.level();
            });
        }

        builder.drum(metal, edge, 0, 2.971, 0, 0.1, 0.132, 0.096, 7);
    });
};

export const buildFlowerPot = (builder, x, z, y, at = 0, w = 1.207, paint = 0xb6_b9_af) => {
    const {box, metal, matte} = builder;

    builder.pose(x, y, z, at, () => {
        box(metal, paint, 0, 0.274, 0, w, 0.549, 0.439);
        box(matte, 0x55_49_37, 0, 0.549, 0, w - 0.048, 0.017, 0.399);
        builder.level(134);

        for (let i = 0; i < 7; i++) {
            const u = (w * (i - 3)) / 7.328;

            builder.orb(
                matte,
                i % 3 ? 0x75_82_48 : 0x9c_9b_57,
                u,
                0.572,
                Math.sin(i * 9.144) * 0.08,
                0.121,
                0.137 + 0.028 * Math.sin(i),
                0.123,
                5,
            );

            if (i % 2) {
                builder.orb(
                    matte,
                    i % 3 ? 0xf0_dc_bd : 0xdf_76_61,
                    u + 0.042,
                    0.696,
                    0.033,
                    0.062,
                    0.047,
                    0.046,
                    5,
                );
            }
        }

        builder.level();
    });
};

export const buildPizzaTerrace = builder => {
    const {box, metal} = builder;
    const y = builder.ground(-4.524, 12.473) + 0.197;
    box(metal, 0x67_56_4a, -4.55, y - 0.168, 12.364, 8.069, 0.328, 12.643);
    builder.obstacle(-4.55, 12.364, 7.833, 12.418, 1.138);
    builder.level(145);

    for (let i = 0; i < 60; i++) {
        box(
            builder.matte,
            i % 3 ? 0x85_71_5e : 0x8e_7c_68,
            -4.55,
            y - 0.014,
            6.162 + i * 0.21,
            8.011,
            0.032,
            0.196,
        );
    }

    builder.level();

    for (let i = 0; i < 3; i++) {
        const z = 8.451 + i * 4.116;

        for (const x of [-6.617, -2.881]) {
            buildParasol(builder, x, z - 0.175, y, {r: 1.817});

            for (const s of [-1, 1]) {
                buildGardenTable(builder, x + s * 0.923, z, y, {oval: true, at: 1.571});
            }
        }

        for (const x of [-8.294, -0.811]) {
            buildFlowerPot(builder, x, z - 1.08, y, 1.571, 1.376);
            buildFlowerPot(builder, x, z + 0.384, y, 1.571, 1.375);
        }
    }

    for (const x of [-7.766, -5.424, -3.124, -1.527]) {
        buildFlowerPot(builder, x, 18.384, y, 0, 1.228);
    }

    box(metal, iron, -8.267, y + 0.664, 6.991, 0.578, 1.302, 0.481);
    box(metal, 0xac_a6_91, -8.258, y + 0.663, 6.99, 0.613, 1.291, 0.454);
    box(metal, 0x30_27_22, -7.94, y + 1.141, 6.99, 0.03, 0.184, 0.383);
};
