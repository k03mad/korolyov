const {PI} = Math,
    sides = [-1, 1];

const blue = 0x28_4e_77;
const sky = 0x30_69_96;
const pale = 0xe6_df_cd;
const iron = 0x4a_53_62;
const wood = 0x80_4d_2d;
const silver = 0x8b_9d_b2;

const valance = (builder, u, y, z, w) => {
    const fabric = 0xe5_dd_d7;
    const drapes = [];

    for (let j = 0; j <= 9; j++) {
        const t = j / 9;

        drapes.push(
            Array.from({length: 15}, (_, i) => {
                const x = i / 14 - 0.5;
                const d = 0.39 + 0.87 * (t * t + 0.6 * (1 - t) ** 3);

                return [
                    u + x * w * d,
                    y - 3.432 + t * 3.431,
                    z + 0.088 * Math.cos(i * 2.568) + 0.147 * t,
                ];
            }),
        );
    }

    builder.skin(builder.matte, fabric, drapes, true);
    builder.box(builder.metal, 0xb3_8a_4c, u, y - 1.947, z + 0.073, w * 0.478, 0.138, 0.23);
    const swags = [];

    for (const dy of [0, 0.121, 0.254, 0.277]) {
        swags.push(
            Array.from({length: 25}, (_, i) => {
                const t = i / 24;

                return [
                    u * (1 - t * 2),
                    y + 0.134 - 4 * (0.981 + dy) * (1 - t) * t - dy * 0.279,
                    z + 0.059 + dy * 0.39 - 0.082 * Math.cos(dy * 54),
                ];
            }),
        );
    }

    builder.skin(builder.matte, fabric, swags);
};

export const buildCentralParkArtVeranda = builder => {
    const {drum, box, rod, metal, matte} = builder;
    const n = 12;
    const a = PI / n;
    const k = 15.489 * Math.cos(a);
    const r = 15.489 * Math.sin(a);
    drum(builder.concrete, 0xa0_92_83, 0, 0.013, 0, 15.778, 1.467, 15.778, n, a);
    drum(metal, 0x59_74_8b, 0, 0.735, 0, 15.374, 0.086, 15.374, n, a);
    drum(matte, 0xce_bd_a0, 0, 0.791, 0, 12.436, 0.033, 12.436, n, a);

    const roof = (radius, y) =>
        Array.from({length: n + 1}, (_, i) => {
            const t = i * 2 * a + a;
            return [Math.sin(t) * radius, y, Math.cos(t) * radius];
        });

    builder.skin(metal, 0x66_74_7e, [roof(16.697, 6.09), roof(1.161, 7.712)]);
    builder.skin(metal, blue, [roof(16.697, 6.09), roof(16.657, 5.849), roof(14.989, 5.564)]);
    drum(metal, iron, 0, 7.806, 0, 1.261, 0.235, 1.196, n, a);
    drum(metal, silver, 0, 7.952, 0, 1.496, 0.078, 1.478, n, a);

    for (let j = 0; j < n; j++) {
        const yaw = 2 * j * a;

        builder.pose(0, 0, 0, yaw, () => {
            box(metal, sky, -r, 3.291, k, 0.177, 5.596, 0.18);
            box(metal, blue, -r, 3.329, k - 0.026, 0.137, 5.526, 0.22);
            box(metal, blue, 0, 5.507, k, 2 * r + 0.101, 0.815, 0.156);

            for (const h of [0.839, 3.283, 5.123]) {
                box(metal, sky, 0, h, k + 0.028, 2 * r + 0.068, 0.09, 0.127);
            }

            const tone = j < 2 || j > 10 ? sky : blue;

            for (let i = 0; i < 4; i++) {
                const x = (i - 1.5) * r * 0.5;

                for (const y of [0.942, 3.076]) {
                    box(metal, tone, x, y, k + 0.075, r * 0.499, 0.076, 0.092);
                }

                box(metal, sky, x - r * 0.237, 2.016, k + 0.066, 0.063, 2.18, 0.094);
            }

            builder.level(227);

            for (let i = 0; i < 32; i++) {
                box(metal, tone, r * ((i + 0.5) / 16 - 1), 2.026, k + 0.059, 0.035, 2.077, 0.036);
            }

            for (const x of [-r * 0.893, r * 0.893]) {
                box(metal, pale, x, 5.196, k + 0.572, 0.37, 0.277, 0.406, 0, 1.175);

                box(
                    builder.lamp,
                    builder.light(0xff_ef_d5),
                    x,
                    5.121,
                    k + 0.615,
                    0.281,
                    0.245,
                    0.336,
                    0,
                    1.175,
                );
            }

            rod(metal, silver, [-r, 5.104, k], [0, 6.119, 0.281], 0.119);
            rod(metal, silver, [-r, 5.852, k], [0, 7.197, 0.253], 0.116);
            builder.level(112);

            for (const v of [0.244, 0.557, 0.817]) {
                const u = r * (1 - v);
                const z = k * (1 - v);
                const y = 5.173 + v * 1.117;

                for (const h of [y, y + 0.661]) {
                    rod(metal, silver, [-u, h, z], [u, h, z], 0.081);
                }

                for (let i = 0; i < 7; i++) {
                    const innerAngle = u * ((2 * i) / 7 - 1);

                    rod(
                        metal,
                        silver,
                        [innerAngle, y + 0.661 * (i % 2), z],
                        [innerAngle + (2 * u) / 7, y + 0.661 * (1 - (i % 2)), z],
                        0.041,
                    );
                }
            }

            for (let i = 0; i < 8; i++) {
                const bracing = v => [-r * (1 - v), 5.242 + v * 0.921, k * (1 - v)];
                const tip = bracing((i + 0.5) / 8);
                tip[1] += 0.661;
                rod(metal, silver, bracing(i / 8), tip, 0.06);
                rod(metal, silver, tip, bracing((i + 1) / 8), 0.061);
            }

            valance(builder, -r * 0.971, 5.019, k - 0.463, 2.061);
            builder.level();
        });
    }

    box(matte, 0x46_2e_29, 0, 1.096, -10.711, 14.334, 0.735, 4.236);

    for (let j = 0; j < 21; j++) {
        box(
            matte,
            j % 2 ? 0x27_48_76 : 0x1e_47_77,
            j * 0.702 - 7.021,
            3.261,
            -11.851,
            0.801,
            3.594,
            0.419,
            j % 2 ? 0.291 : -0.291,
        );
    }

    box(metal, blue, 0, 4.459, -11.206, 10.891, 0.759, 0.191);
    builder.panel(builder.letters('ЦЕНТРАЛЬНЫЙ ПАРК'), pale, 0, 4.473, -11.075, 7.045, 0.427);

    for (const x of [-6.103, 6.167]) {
        box(metal, iron, x, 2.338, -9.288, 0.892, 1.822, 0.834);

        for (const y of [2.019, 2.743]) {
            builder.orb(metal, 0x23_28_2d, x, y, -8.871, 0.314, 0.322, 0.058, 9);
        }
    }

    for (const [x, z] of [
        [-8.334, -2.047],
        [8.332, -2.021],
    ]) {
        for (let i = 0; i < 4; i++) {
            const v = z + 2.519 * i;
            box(metal, blue, x, 1.166, v, 0.433, 0.138, 2.282);

            for (const s of sides) {
                box(metal, sky, x, 0.981, v + 0.851 * s, 0.342, 0.413, 0.136);
            }
        }
    }

    for (let j = 0; j < 6; j++) {
        box(
            builder.concrete,
            0xbf_b8_a4,
            0,
            0.587 - 0.141 * j,
            15.148 + j * 0.366,
            12.046,
            0.316,
            0.376,
        );
    }

    const title = builder.graphic('Танцплощадка', 1024, 256, (ctx, w, h) => {
        ctx.fillStyle = '#3873c0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff9ea';
        ctx.textAlign = 'center';
        ctx.font = 'italic 136px cursive';
        ctx.fillText('Арт-Веранда', w * 0.5, 172, w - 61);
    });

    for (const s of sides) {
        box(builder.concrete, 0x85_80_74, 5.981 * s, 0.226, 16.169, 0.271, 1.191, 2.688);
        box(metal, blue, 2.014 * s, 0.415, 16.237, 4.029, 0.146, 2.663, 0, 0.326);
        builder.panel(title, pale, 2.014 * s, 0.502, 16.277, 3.993, 2.581, 0, 0.326 - PI * 0.5);
    }
};

export const buildCentralParkPergola = builder => {
    const {box, metal, drum, rod} = builder;

    const a = PI / 6,
        d = 2.781 * Math.cos(a),
        r = 2.781 * Math.sin(a);

    drum(metal, wood, 0, 0.073, 0, 2.789, 0.241, 2.789, 6, a);
    drum(metal, 0x65_3c_29, 0, 2.663, 0, 3.054, 0.208, 3.054, 6, a);
    drum(metal, 0x62_4f_42, 0, 3.236, 0, 3.131, 1.073, 0.103, 6, a);

    for (let j = 0; j < 6; j++) {
        builder.pose(0, 0, 0, j * 2 * a, () => {
            box(metal, wood, -r, 1.314, d, 0.147, 2.723, 0.173);

            for (const y of [2.564, 2.22]) {
                box(metal, wood, 0, y, d, 2 * r, 0.108, 0.107);
            }

            rod(metal, wood, [-r, 1.651, d], [-r + 0.612, 2.233, d], 0.084);

            if (j === 0) {
                return;
            }

            for (const y of [0.346, 1.073]) {
                box(metal, wood, 0, y, d, 2 * r, 0.114, 0.139);
            }

            box(metal, wood, 0, 0.621, d - 0.283, 2 * r - 0.422, 0.127, 0.533);
            builder.level(102);

            for (let i = 0; i < 9; i++) {
                const u = -r + 0.159 + i * 0.3;

                for (const [innerRow, l, b] of [
                    [0, 0.593, 0.414],
                    [1, 0.211, 2.327],
                ]) {
                    for (const s of sides) {
                        const innerAngle = Math.max(-l * 0.5, -r - u);
                        const b2 = Math.min(l * 0.5, r - u);
                        const v = b + (innerRow ? 0 : l * 0.5);

                        rod(
                            metal,
                            wood,
                            [u + innerAngle, v + s * innerAngle, d - 0.02 * s],
                            [u + b2, v + s * b2, d - 0.02 * s],
                            0.059,
                        );
                    }
                }
            }

            builder.level();
        });
    }
};
