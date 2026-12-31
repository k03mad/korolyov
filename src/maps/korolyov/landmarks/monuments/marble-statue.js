const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe6_e5_e2;
const stone = 0xd4_d3_cf;
const cold = 0xbc_be_bd;
const dark = 0x8e_95_95;
const cut = 0x65_69_64;
const white = 0xf0_f0_ee;
const signed = (a, n) => Math.sign(a) * Math.abs(a) ** n;

// measured as horizontal sections of the fixed stone figure
export const buildMarbleLenin = (builder, isAtClub = false) => {
    const {matte: concrete, rod, line, orb, skin} = builder;

    const lobes = (rows, col = stone, m = 14, crease = 0) => {
        const surface = rows.map(([y, x, z, w, d, power = 0.793], i) =>
            Array.from({length: m + 1}, (_, j) => {
                const a = (PI * 2 * j) / m;
                const t = crease * Math.sin(5 * a - i * 0.324);

                return [
                    x + (w + t) * signed(Math.sin(a), power),
                    y,
                    z + (d + t) * signed(Math.cos(a), power),
                    j / m,
                    y,
                ];
            }),
        );

        skin(concrete, col, surface);
    };

    for (const s of sides) {
        const x = s * 0.133,
            z = s < 0 ? 0.093 : -0.089;

        builder.pose(x, 0, z, -s * 0.26, () => {
            lobes(
                [
                    [0.004, 0, 0.046, 0.069, 0.147, 0.633],
                    [0.042, 0, 0.048, 0.07, 0.143],
                    [0.068, 0, 0.021, 0.062, 0.105],
                    [0.113, 0, -0.013, 0.06, 0.076],
                ],
                cold,
            );

            builder.box(concrete, dark, 0, 0.009, 0.038, 0.127, 0.025, 0.286);
        });

        lobes(
            [
                [0.069, x, z - 0.01, 0.089, 0.092],
                [0.107, x - 0.016 * s, z, 0.087, 0.086],
                [0.129, x, z + 0.013, 0.102, 0.094],
                [0.153, x - 0.008 * s, z - 0.01, 0.084, 0.093],
                [0.352, x - 0.011 * s, z * 0.853, 0.088, 0.081],
                [0.408, x - 0.037 * s, z * 0.933, 0.081, 0.093],
                [0.466, x - 0.024 * s, z * 0.88, 0.076, 0.085],
                [0.523, x - 0.033 * s, z * 0.68, 0.096, 0.105],
                [0.814, x - 0.026 * s, z * 0.308, 0.104, 0.123],
                [0.917, x * 0.673, 0, 0.108, 0.13],
            ],
            stone,
            10,
            0.003,
        );

        line(
            concrete,
            cold,
            [
                [x, 0.122, z + 0.092],
                [x * 0.746, 0.414, z * 0.981 + 0.091],
                [x * 0.758, 0.611, z * 0.658 + 0.109],
                [x * 0.744, 0.799, 0.148],
            ],
            0.012,
            0.013,
            6,
        );

        for (let i = 0; i < 2; i++) {
            rod(
                concrete,
                cold,
                [x - s * 0.049, 0.101 + 0.036 * i, z + 0.069],
                [x + s * 0.061, 0.146 + 0.03 * i, z + 0.064],
                0.011,
            );
        }
    }

    lobes(
        [
            [0.764, 0, 0, 0.217, 0.138],
            [0.884, 0.003, 0.012, 0.22, 0.141],
            [0.974, 0.012, 0, 0.193, 0.144],
            [1.158, 0.013, 0.024, 0.211, 0.144],
            [1.341, 0.009, 0.029, 0.25, 0.147],
            [1.437, 0.009, 0.012, 0.256, 0.139],
            [1.486, 0.006, 0.02, 0.192, 0.117],
            [1.534, 0.005, 0.021, 0.111, 0.094],
        ],
        stone,
        20,
        0.003,
    );

    // separated tails leave a shadow between the flared cloth and the two legs
    for (const s of sides) {
        const outer = Array.from({length: 9}, (_, i) => {
            const t = i / 8;

            return Array.from({length: 10}, (_itemValue, k) => {
                const u = k / 9;
                const a = 0.582 + u * 2.67;
                const depth = 1 - t;
                const x = s * Math.sin(a) * (0.27 + 0.099 * depth) + depth ** 3 * 0.153;

                const z =
                    Math.cos(a) * (0.189 + 0.098 * depth) - depth * depth * (0.288 * u + 0.117);

                const y = 0.381 + 0.799 * t + 0.141 * u * depth + 0.036 * Math.cos(u * 11) * depth;
                return [x, y, z];
            });
        });

        skin(concrete, s > 0 ? stone : cold, outer, s < 0);
        const hem = outer[0];
        line(concrete, cold, hem, 0.026, 0.026, 6);

        for (const n of [0, 4, 8]) {
            line(
                concrete,
                n === 4 ? cold : pale,
                outer.map(q => q[n]),
                0.021,
                0.023,
                6,
            );
        }

        const a = outer.map(q => q[0]);

        skin(
            concrete,
            s > 0 ? stone : cold,
            [a, a.map(([x, y, z], i) => [x * 0.712, y, z + 0.124 - i * 0.007])],
            s > 0,
        );
    }

    for (const s of sides) {
        const x = s * 0.224;

        line(
            concrete,
            pale,
            [
                [x, 1.396, 0.101],
                [0.126 * s, 1.278, 0.171],
                [0.011, 1.059, 0.165],
                [0.029, 0.858, 0.169],
            ],
            0.039,
            0.031,
            7,
        );

        line(
            concrete,
            cold,
            [
                [0.096 * s, 1.503, 0.049],
                [0.17 * s, 1.417, 0.163],
                [0.123 * s, 1.386, 0.184],
                [0.173 * s, 1.356, 0.142],
                [0.009, 1.095, 0.167],
            ],
            0.034,
            0.029,
        );

        rod(concrete, pale, [0.122 * s, 1.465, 0.094], [0.012, 1.407, 0.169], 0.05, 0.043);
        rod(concrete, stone, [0.127 * s, 0.917, 0.177], [0.211 * s, 0.935, 0.146], 0.022, 0.027);
    }

    builder.box(concrete, dark, 0.009, 1.319, 0.182, 0.047, 0.236, 0.028);
    orb(concrete, dark, 0, 1.427, 0.173, 0.038, 0.049, 0.03, 8);

    for (let i = 0; i < 3; i++) {
        orb(concrete, pale, 0.023, 1.047 - 0.105 * i, 0.163, 0.016, 0.016, 0.018, 7);
    }

    const arm = (a, b, c, d, side) => {
        rod(concrete, stone, a, b, 0.186, 0.182, 11);
        orb(concrete, stone, ...a, 0.123, 0.116, 0.103, 11);
        orb(concrete, stone, ...b, 0.092, 0.102, 0.091, 10);
        rod(concrete, stone, b, c, 0.155, 0.163, 11);
        rod(concrete, pale, c, d, 0.132, 0.117, 10);
        const q = (t, k) => b[k] + (c[k] - b[k]) * t;

        for (const t of [0.112, 0.28, 0.951]) {
            rod(
                concrete,
                t > 0.9 ? cold : stone,
                [q(t, 0), q(t, 1), q(t, 2)],
                [q(t + 0.035, 0), q(t + 0.035, 1), q(t + 0.035, 2)],
                0.165,
                0.17,
                10,
            );
        }

        builder.line(
            concrete,
            cold,
            [
                b.map((v, i) => (i === 0 ? v + 0.073 * side : v)),
                c.map((v, i) => (i === 0 ? v + 0.06 * side : v)),
            ],
            0.011,
            0.012,
        );
    };

    if (isAtClub) {
        arm(
            [-0.215, 1.357, 0.012],
            [-0.348, 1.106, 0.136],
            [-0.226, 1.223, 0.241],
            [-0.204, 1.24, 0.242],
            -1,
        );

        arm(
            [0.237, 1.369, 0.036],
            [0.326, 1.102, 0.012],
            [0.295, 0.846, 0.078],
            [0.283, 0.82, 0.087],
            1,
        );

        orb(concrete, pale, -0.162, 1.26, 0.243, 0.079, 0.062, 0.048, 10);
        orb(concrete, stone, 0.291, 0.765, 0.083, 0.059, 0.092, 0.051, 10);

        for (let j = 0; j < 4; j++) {
            rod(
                concrete,
                pale,
                [-0.18, 1.224 + j * 0.021, 0.268],
                [-0.103, 1.241 + j * 0.021, 0.246],
                0.022,
                0.024,
                7,
            );
        }
    } else {
        arm(
            [-0.215, 1.357, 0.012],
            [-0.475, 1.437, 0.172],
            [-0.621, 1.589, 0.294],
            [-0.644, 1.612, 0.314],
            -1,
        );

        arm(
            [0.237, 1.369, 0.036],
            [0.348, 1.096, 0.076],
            [0.219, 1.162, 0.226],
            [0.195, 1.175, 0.242],
            1,
        );

        // hand resting on the lapel and the open palm above the circle
        orb(concrete, pale, 0.143, 1.199, 0.236, 0.078, 0.059, 0.042, 11);

        for (let j = 0; j < 4; j++) {
            rod(
                concrete,
                pale,
                [0.158, 1.155 + j * 0.021, 0.26],
                [0.076, 1.181 + j * 0.021, 0.236],
                0.023,
                0.024,
                7,
            );
        }

        orb(concrete, pale, -0.669, 1.643, 0.342, 0.061, 0.059, 0.054, 10);

        for (let j = 0; j < 4; j++) {
            const a = [-0.686 - 0.021 * j, 1.625 + 0.016 * j, 0.374 - j * 0.017];
            const b = [-0.736 - 0.018 * j, 1.657 + j * 0.019, 0.416 - j * 0.022];
            rod(concrete, pale, a, b, 0.025, 0.024, 7);
            rod(concrete, stone, b, [b[0] - 0.021, b[1] + 0.027, b[2] + 0.012], 0.02, 0.022, 6);
        }

        rod(concrete, pale, [-0.65, 1.661, 0.348], [-0.649, 1.727, 0.343], 0.033, 0.032, 8);
    }

    builder.drum(concrete, cold, -0.004, 1.513, 0.051, 0.081, 0.138, 0.074, 10);

    builder.pose(
        -0.016,
        1.501,
        0.027,
        0.298,
        () => {
            lobes(
                [
                    [0.006, 0, 0.103, 0.043, 0.058],
                    [0.034, 0, 0.092, 0.069, 0.086],
                    [0.076, 0, 0.063, 0.092, 0.105],
                    [0.108, 0, 0.051, 0.107, 0.116],
                    [0.173, 0, 0.043, 0.11, 0.117],
                    [0.209, 0, 0.027, 0.113, 0.108],
                    [0.249, 0, 0.028, 0.088, 0.084],
                    [0.269, 0, 0.024, 0.04, 0.043],
                    [0.274, 0, 0.024, 0.001, 0.001],
                ],
                pale,
                18,
            );

            builder.level(217);

            for (const s of sides) {
                orb(concrete, cold, s * 0.107, 0.119, 0.039, 0.021, 0.046, 0.025, 9);
                orb(concrete, cold, s * 0.088, 0.168, -0.007, 0.029, 0.066, 0.074, 9);
                orb(concrete, cut, s * 0.044, 0.134, 0.156, 0.023, 0.009, 0.009, 7);

                rod(
                    concrete,
                    stone,
                    [s * 0.011, 0.144, 0.17],
                    [s * 0.078, 0.151, 0.146],
                    0.014,
                    0.016,
                    7,
                );

                rod(concrete, dark, [0, 0.09, 0.198], [s * 0.061, 0.069, 0.171], 0.023, 0.021, 7);
            }

            rod(concrete, pale, [0, 0.157, 0.147], [0, 0.109, 0.197], 0.034, 0.042, 8);
            orb(concrete, cold, 0, 0.074, 0.164, 0.061, 0.021, 0.024, 9);
            orb(concrete, cold, 0, 0.026, 0.161, 0.044, 0.036, 0.034, 9);
            builder.level();
        },
        1.056,
        0.054,
        0.037,
    );
};

const ring = (w, d, y, b) => [
    [-w + b, y, d],
    [w - b, y, d],
    [w, y, d - b],
    [w, y, -d + b],
    [w - b, y, -d],
    [-w + b, y, -d],
    [-w, y, -d + b],
    [-w, y, d - b],
    [-w + b, y, d],
];

export const buildMarbleMonument = builder => {
    const {box, matte: granite, matte: concrete} = builder;
    const pi2 = PI / 2;
    box(granite, 0xb3_b4_b1, 0, 0.019, 0.907, 6.875, 0.408, 7.867);
    box(granite, 0x93_94_95, 0, 0.024, 5.073, 6.915, 0.209, 0.552);

    const pad = builder.graphic('avenue-memorial-stone', 512, 512, (ctx, w, h) => {
        ctx.fillStyle = '#484a4b';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 13; i++) {
            for (let j = 0; j < 12; j++) {
                ctx.fillStyle = (i + 2 * j) % 5 === 0 ? '#aaa8a3' : '#d6d5d4';

                ctx.fillRect(
                    (i * w) / 13 + 0.43,
                    (j * h) / 12 + 0.43,
                    w / 13 - 0.86,
                    h / 12 - 0.86,
                );
            }
        }
    });

    builder.panel(pad, white, 0, 0.226, 0.903, 6.817, 7.791, 0, -pi2);

    builder.skin(concrete, stone, [
        ring(1.412, 1.414, 0.138, 0.187),
        ring(1.298, 1.247, 1.042, 0.124),
        ring(0.966, 0.897, 4.633, 0.107),
        ring(0.928, 0.86, 4.714, 0.102),
    ]);

    box(concrete, stone, 0, 4.705, 0, 1.737, 0.121, 1.671);
    box(granite, cold, 0, 4.783, 0, 1.369, 0.079, 1.173);

    const rock = Array.from({length: 13}, (_, i) => {
        const a = (i * PI) / 6;
        return [1.721 * Math.sin(a), 0.219, 1.115 + 1.197 * Math.cos(a)];
    });

    const shoulder = rock.map(([x, , z], i) => [
        x * 0.791 - 0.276,
        0.731 + 0.198 * Math.sin(i * 2.3),
        z * 0.818 + 0.217,
    ]);

    builder.skin(granite, stone, [rock, shoulder, rock.map(() => [-0.311, 1.711, 1.304])]);
    builder.pose(0, 4.821, 0, -0.084, () => buildMarbleLenin(builder), 1.779);

    builder.panel(
        builder.letters('Л Е Н И Н'),
        0xc8_99_3b,
        0,
        3.396,
        1.055,
        1.472,
        0.308,
        0,
        -0.099,
    );

    builder.level(306);

    for (const s of sides) {
        box(granite, 0x94_94_91, s * 1.169, 0.335, 2.426, 0.078, 0.224, 0.741);
    }

    box(granite, 0xa7_a8_a2, 0, 0.337, 2.767, 2.396, 0.226, 0.11);
    box(builder.matte, 0x49_32_27, 0, 0.328, 2.479, 2.259, 0.146, 0.491);

    for (let k = 0; k < 21; k++) {
        const x = (k - 10) * 0.103,
            y = 0.481 + 0.037 * Math.sin(k * 47);

        builder.rod(builder.metal, 0x54_71_31, [x, 0.388, 2.37], [x, y, 2.521], 0.02);

        builder.orb(
            builder.matte,
            k % 4 ? 0xcd_30_26 : 0xf8_cb_93,
            x,
            y,
            2.529,
            0.078,
            0.06,
            0.068,
            7,
        );
    }

    builder.level();
};
