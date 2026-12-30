import * as T from 'three';

import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {createGeometryBuilder} from '../../../../engine/geometry/assembly.js';
import {
    house17PlayEquipment,
    house17ParkFence,
} from '../../streets/kaliningradskaya/house-17-courtyard.js';

const {PI} = Math,
    tau = PI * 2;

const cherry = 0xbd_24_24;
const blue = 0x20_38_69;
const yellow = 0xff_b9_15;
const green = 0x23_84_5a;
const violet = 0x8e_33_6c;

const iron = 0x55_58_58,
    rubber = 0x28_26_26;

const arch = (builder, x, z, y, w, h, tint) => {
    const n = 10;

    builder.line(
        builder.metal,
        tint,
        Array.from({length: n + 1}, (_, i) => {
            const a = (PI * i) / n;
            return [x + Math.cos(a) * w * 0.5, y + Math.sin(a) * h, z];
        }),
        0.05,
        0.05,
        6,
    );
};

const fence = (builder, x, z, u, v) => {
    const l = Math.hypot(u - x, v - z);
    const n = Math.max(1, Math.round(l / 2.371));
    const span = l / n;

    builder.pose(x, builder.ground(x, z), z, Math.atan2(v - z, u - x), () => {
        const dy = (builder.ground(u, v) - builder.ground(x, z)) / n;
        const {box, metal} = builder;

        for (let i = 0; i <= n; i++) {
            const a = i * span,
                b = dy * i;

            box(metal, blue, a, b + 0.624, 0, 0.082, 1.553, 0.082);
            box(metal, 0xf2_ba_12, a, b + 1.414, 0, 0.088, 0.103, 0.086);

            if (!i) {
                continue;
            }

            const c = a - span * 0.5,
                t = b - dy * 0.5;

            box(metal, yellow, c, t + 0.284, 0, span, 0.054, 0.047);
            box(metal, blue, c, t + 1.091, 0, span, 0.043, 0.042);
            builder.level(188);

            for (let j = 0; j < 3; j++) {
                const d = c + ((j - 1) * span) / 3;

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        yellow,
                        d + s * span * 0.068,
                        t + 0.737,
                        0.011,
                        0.036,
                        1.046,
                        0.032,
                        0,
                        0,
                        s * 0.392,
                    );
                }

                // three yellow hoops inside each blue frame
                const w = span * 0.259;
                const points = [];

                for (let k = 0; k <= 6; k++) {
                    const innerAngle = (PI * k) / 6;

                    points.push([
                        d + Math.cos(innerAngle) * w * 0.5,
                        t + 1.18 + Math.sin(innerAngle) * 0.222,
                        0,
                    ]);
                }

                builder.line(metal, yellow, points, 0.033, 0.031);
            }

            builder.level();
        }
    });
};

const tower = (builder, x, z, y, c, covered) => {
    builder.pose(x, 0, z, 0, () => {
        const {box, metal, matte} = builder;

        for (const s of [-1, 1]) {
            for (const a of [-1, 1]) {
                const h = y + 1.294 + (covered ? 0.257 : 0);

                builder.drum(
                    metal,
                    blue,
                    s * 0.782,
                    h * 0.5 - 0.047,
                    a * 0.784,
                    0.051,
                    h + 0.169,
                    0.051,
                    7,
                );

                builder.orb(matte, yellow, s * 0.782, h + 0.046, a * 0.784, 0.082, 0.086, 0.082, 6);
            }
        }

        box(matte, c, 0, y, 0, 1.634, 0.152, 1.657);

        if (covered) {
            for (let k = 0; k < 8; k++) {
                const a = k * PI * 0.125,
                    b = a + PI * 0.125;

                const row = t => [-0.93 * Math.cos(t), y + 1.319 + 0.594 * Math.sin(t)];

                const [x0, y0] = row(a),
                    [x1, y1] = row(b);

                builder.skin(matte, k % 2 ? c : violet, [
                    [
                        [x0, y0, -0.974],
                        [x0, y0, 0.974],
                    ],
                    [
                        [x1, y1, -0.974],
                        [x1, y1, 0.974],
                    ],
                ]);
            }
        }

        for (const a of [-1, 1]) {
            arch(builder, 0, a * 0.761, y + 0.827, 1.421, 0.348, c);
            box(matte, c, 0, y + 0.517, a * 0.756, 1.325, 0.76, 0.048);
            builder.level(153);
            box(metal, yellow, 0, y + 0.799, a * 0.781, 1.358, 0.085, 0.076);

            for (let i = 0; i < 4; i++) {
                box(metal, blue, (i - 1.5) * 0.291, y + 0.491, a * 0.762, 0.079, 0.367, 0.064);
            }

            builder.level();
        }
    });
};

// circular sections follow their tangent through the bends of a covered slide
const spiral = builder => {
    const curve = new T.CatmullRomCurve3(
        [
            [-2.661, 2.073, -0.571],
            [-1.035, 2.086, -0.527],
            [0.011, 1.859, -0.287],
            [1.116, 1.21, 0.183],
            [2.251, 0.741, 0.686],
            [2.996, 0.529, 0.713],
            [3.778, 0.452, 0.627],
        ].map(c => new T.Vector3(...c)),
    );

    const frame = curve.computeFrenetFrames(36, false);

    const ring = (i, lower = false, r = 0.622, y = 0) => {
        const c = curve.getPointAt(i / 36);
        const points = [];

        for (let n = 0; n <= 12; n++) {
            const a = (n * tau) / 12;

            const t = frame.normals[i]
                .clone()
                .multiplyScalar(r * Math.cos(a))
                .addScaledVector(frame.binormals[i], r * Math.sin(a));

            if (lower && t.y > 0.038) {
                t.y = 0.038;
            }

            const v = c.clone().add(t);
            points.push([v.x, v.y + y, v.z]);
        }

        return points;
    };

    for (let n = 0; n < 6; n++) {
        const rows = Array.from({length: 7}, (_, i) => ring(n * 6 + i, n === 5 && i !== 0));
        builder.skin(builder.matte, [yellow, cherry, green, 0xdf_72_2c, cherry, yellow][n], rows);

        if (n === 5) {
            continue;
        }

        for (const k of [0, 5]) {
            const a = n * 6 + k;

            builder.skin(builder.matte, 0xbf_42_25, [
                ring(a, false, 0.644),
                ring(a + 1, false, 0.644),
            ]);
        }
    }

    for (const [x, y, z] of [
        [-0.277, 1.879, -0.188],
        [1.184, 1.217, 0.23],
        [3.315, 0.438, 0.68],
    ]) {
        builder.drum(builder.metal, blue, x, y * 0.5 - 0.17, z, 0.081, y - 0.073, 0.079, 6);
    }

    tower(builder, -2.962, -0.599, 1.498, green, true);
};

const line = x => 1.144 + (x + 1.256) * 0.119 + 0.327 * Math.cos((x - 0.19) * 1.087);

const castle = builder => {
    const {box, metal, matte} = builder;
    tower(builder, -2.049, 0.011, 1.144, cherry, false);
    tower(builder, 2.408, 0.011, 1.512, violet, true);

    for (let i = 0; i < 15; i++) {
        const u = -1.24 + i * 0.201;
        const y = line(u);

        box(
            matte,
            yellow,
            u,
            y,
            0,
            0.196,
            0.106,
            1.194,
            0,
            0,
            Math.atan((line(u + 0.04) - y) / 0.04),
        );

        for (const s of [-1, 1]) {
            box(metal, blue, u, y + 0.417, s * 0.617, 0.03, 0.817, 0.032);

            builder.rod(
                metal,
                yellow,
                [u, y + 0.831, s * 0.617],
                [u + 0.201, line(u + 0.201) + 0.831, s * 0.617],
                0.051,
            );
        }
    }

    for (const s of [-1, 1]) {
        const x = s > 0 ? 3.194 : -2.854;
        const ys = s > 0 ? 1.497 : 1.168;

        const slope = Array.from({length: 19}, (_, i) => {
            const t = i / 18,
                u = x + s * t * 3.481;

            return [u, 0.149 + (ys - 0.149) * (0.5 + 0.5 * Math.cos(t * PI))];
        });

        for (const k of [-1, 1]) {
            builder.line(
                matte,
                s > 0 ? yellow : cherry,
                slope.map(([u, h]) => [u, h + 0.063, k * 0.495]),
                0.141,
                0.186,
                6,
            );
        }

        builder.skin(metal, 0xba_ba_ad, [
            slope.map(([pointX, y]) => [pointX, y, -0.492]),
            slope.map(([pointX, y]) => [pointX, y, 0.492]),
        ]);

        for (const i of [3, 9, 15]) {
            const [u, h] = slope[i];
            box(metal, blue, u, h * 0.5 - 0.061, 0, 0.061, h + 0.05, 0.083);
        }

        for (let k = 0; k < 5; k++) {
            box(
                matte,
                green,
                x * 0.701,
                (ys * (k + 0.5)) / 5,
                0.759 + 0.142 * (5 - k),
                0.756,
                0.084,
                0.173,
            );
        }
    }
};

const bars = builder => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        for (const z of [-1.953, 0, 1.941]) {
            box(metal, iron, s * 1.615, 1.439, z, 0.089, 3.151, 0.087);
            builder.drum(metal, blue, s * 1.615, 2.977, z, 0.072, 0.126, 0.074, 6);
        }

        for (let i = 0; i < 8; i++) {
            box(metal, cherry, s * 1.614, 0.372 + i * 0.331, s * 0.971, 0.048, 0.045, 1.961);
        }

        box(metal, blue, 0, s > 0 ? 2.387 : 2.748, s * 1.941, 3.278, 0.065, 0.067);
        box(metal, cherry, s * 1.608, 2.548, s * 0.952, 0.081, 0.082, 1.998);
        box(metal, iron, s * 0.779, 2.739, 0, 0.074, 0.071, 3.821);
    }

    for (let i = 0; i < 12; i++) {
        box(metal, yellow, 0, 2.743, -1.887 + i * 0.336, 1.54, 0.046, 0.048);
    }
};

const netAt = (k, j) => {
    const a = ((k + 0.467 * (j % 2)) * tau) / 12;
    const r = 2.942 - (j / 10) * 2.831;
    return [r * Math.cos(a), 0.045 + j * 0.347, r * Math.sin(a)];
};

const net = builder => {
    const {rod, metal, drum} = builder;
    drum(metal, blue, 0, 1.918, 0, 0.135, 4.421, 0.124, 8);

    for (let j = 0; j < 10; j++) {
        for (let i = 0; i < 12; i++) {
            const a = netAt(i, j);
            rod(metal, blue, a, netAt(i + 1, j), 0.041);

            for (const s of [0, j % 2 ? 1 : -1]) {
                rod(metal, j % 2 ? cherry : 0xdd_6b_21, a, netAt(i + s, j + 1), 0.027);
            }
        }
    }

    builder.orb(metal, yellow, 0, 4.184, 0, 0.183, 0.182, 0.172, 7);
};

const sand = builder => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        box(matte, yellow, 0, 0.184, s * 2.186, 6.21, 0.418, 0.239);
        box(matte, green, s * 3.142, 0.177, 0, 0.264, 0.436, 4.63);
        box(metal, blue, s * 2.939, 0.434, 0, 0.514, 0.118, 4.672);
    }

    box(builder.gravel, 0xd7_b0_72, 0, 0.087, 0, 6.122, 0.278, 4.259);
    builder.orb(builder.gravel, 0xd7_b8_96, 0.091, 0.279, 0.58, 1.322, 0.237, 0.86);
    builder.drum(metal, blue, -1.131, 1.243, -0.485, 0.064, 2.528, 0.06, 7);
    builder.drum(matte, cherry, -1.131, 2.557, -0.485, 1.368, 0.619, 0.026, 8);
};

const spring = builder => {
    builder.drum(builder.metal, rubber, 0, 0.29, 0, 0.147, 0.604, 0.151, 8);

    for (let i = 0; i < 5; i++) {
        builder.drum(builder.metal, iron, 0, 0.051 + i * 0.111, 0, 0.179, 0.048, 0.177, 7);
    }

    builder.box(builder.matte, blue, 0, 0.597, 0, 0.695, 0.101, 0.971);
    builder.box(builder.matte, cherry, 0, 0.761, 0.443, 0.071, 0.551, 0.758, 0, -0.456);
    builder.orb(builder.matte, yellow, 0, 0.983, 0.646, 0.069, 0.286, 0.319, 8);
    builder.box(builder.metal, blue, 0, 1.014, 0.553, 0.721, 0.052, 0.059);
};

// the empty seats turn about a common crossbar with different lengths and periods
const swing = (builder, x, z, y, a, tasks) => {
    const {metal, rod} = builder;
    const height = 2.694;

    for (const s of [-1, 1]) {
        for (const j of [-1, 1]) {
            rod(metal, blue, [s * 2.92, -0.038, j * 1.216], [s * 2.78, height, 0], 0.091, 0.091, 6);
        }

        rod(metal, cherry, [s * 2.887, 0.861, -0.859], [s * 2.887, 0.861, 0.859], 0.068);
        const obj = new T.Group();
        obj.rotation.y = -a;
        obj.position.set(x + s * 1.435 * Math.cos(a), y + height, z + s * 1.435 * Math.sin(a));
        builder.g.add(obj);
        const kit = createGeometryBuilder(obj);
        const l = s < 0 ? 2.241 : 2.167;
        kit.box(builder.matte, rubber, 0, -l, 0, 0.882, 0.119, 0.425);

        for (const k of [-1, 1]) {
            kit.rod(metal, iron, [k * 0.438, 0, 0], [k * 0.438, 0.482 - l, 0], 0.025, 0.025);

            for (const t of [-1, 1]) {
                kit.rod(metal, iron, [k * 0.438, 0.482 - l, 0], [k * 0.438, -l, 0.211 * t], 0.023);
            }
        }

        kit.finish();
        const phase = x * 0.515 + s * 3.58;

        tasks.push(t => {
            const wind = 0.028 + 0.019 * Math.cos(0.738 * t + phase);
            obj.rotation.x = wind * Math.sin(phase + t * Math.sqrt(9.81 / l));
        });
    }

    builder.box(metal, yellow, 0, height, 0, 5.874, 0.102, 0.127);
};

const carousel = builder => {
    const {metal, matte} = builder;
    builder.drum(metal, blue, 0, 0.253, 0, 1.536, 0.186, 1.536, 18);
    builder.drum(metal, yellow, 0, 0.839, 0, 0.127, 1.205, 0.108, 8);

    for (let i = 0; i < 5; i++) {
        builder.pose(0, 0, 0, (tau * i) / 5, () => {
            builder.box(matte, cherry, 0, 0.632, 1.103, 0.675, 0.123, 0.456);
            builder.box(metal, iron, 0, 0.484, 1.128, 0.128, 0.369, 0.115);

            builder.line(
                metal,
                yellow,
                [
                    [0, 0.643, 0.031],
                    [0, 1.021, 0.151],
                    [0, 1.115, 1.361],
                    [0, 0.352, 1.384],
                ],
                0.069,
                0.069,
                5,
            );
        });
    }
};

const props = {tube: spiral, castle, gym: bars, swing, rope: net, sand, carousel, spring};

export const buildPlaygroundSwings = p => {
    const tasks = [];
    swing(p, 0, 0, 0, 0, tasks);

    return t => {
        for (const tick of tasks) {
            tick(t + p.f.x * 0.731);
        }
    };
};

const helicalSlideAt = (t, w = 0) => {
    const a = 5.948 * t;
    const l = 0.947 + w;
    return [0.823 + l * Math.sin(a), 0.218 + 1.919 * (1 - t), 0.936 - l * Math.cos(a)];
};

const course = (w, h) =>
    Array.from({length: 44}, (_, i) => {
        const [x, y, z] = helicalSlideAt(i / 43, w);
        return [x, y + h, z];
    });

// a pitched cap above the climbing deck, with a red spiral descending around a steel post
export const buildHelicalSlide = (builder, azure = false) => {
    const {box, metal, matte} = builder;
    const y = 2.052;
    const tone = azure ? 0x19_6e_c0 : cherry;
    const support = 0x5c_63_5f;
    const roof = azure ? 0x26_68_96 : 0xb1_29_2c;
    builder.drum(matte, roof, 0, 4.117, 0, 1.462, 0.858, 0.074, 12);
    builder.orb(metal, yellow, 0, 4.559, 0, 0.097, 0.128, 0.097, 6);
    builder.drum(matte, yellow, 0, 3.682, 0, 1.419, 0.137, 1.413, 12);
    box(matte, 0x71_49_30, 0, y, 0, 1.806, 0.167, 1.807);

    for (const a of [-1, 1]) {
        for (const s of [-1, 1]) {
            box(metal, support, a * 0.812, 1.694, s * 0.809, 0.093, 4.009, 0.094);
            box(matte, tone, a * 0.812, 1.421, s * 0.809, 0.126, 0.284, 0.128);
        }
    }

    box(metal, tone, 0, 2.573, 0.799, 1.592, 0.903, 0.08);

    for (let i = 0; i < 5; i++) {
        box(metal, yellow, (i - 2) * 0.311, 2.813, 0.85, 0.084, 0.832, 0.079);
    }

    box(metal, green, 0, 3.196, 0.851, 1.514, 0.089, 0.086);

    for (const s of [-1, 1]) {
        box(metal, tone, s * 0.674, 2.573, -0.798, 0.235, 1.115, 0.069);
    }

    const tray = [
        [-0.414, 0.32],
        [-0.379, 0.092],
        [-0.319, 0.008],
        [0.298, 0.008],
        [0.371, 0.077],
        [0.408, 0.323],
    ];

    builder.skin(
        matte,
        tone,
        tray.map(([w, h]) => course(w, h)),
    );

    for (const s of [-1, 1]) {
        builder.line(
            matte,
            azure ? 0x44_98_bd : 0xef_3b_2a,
            course(s * 0.408, 0.309),
            0.069,
            0.068,
            5,
        );
    }

    for (const i of [5, 13, 23, 36]) {
        const [u, h, v] = helicalSlideAt(i / 43);
        builder.drum(metal, support, u, h * 0.5 - 0.087, v, 0.058, h + 0.128, 0.058, 7);
    }

    builder.drum(metal, support, 0.823, 1.275, 0.936, 0.072, 2.933, 0.079, 6);
    builder.orb(matte, yellow, 0.823, 2.727, 0.936, 0.118, 0.116, 0.116, 6);

    // straight stainless chute from the opposite opening
    const profile = Array.from({length: 21}, (_, i) => {
        const t = i / 20;
        return [-0.729 - t * 3.794, 1.143 + 0.976 * Math.cos(t * PI)];
    });

    builder.skin(
        metal,
        0xb7_b8_b2,
        [-1, 1].map(s => profile.map(([x, h]) => [x, h, s * 0.443])),
    );

    for (const s of [-1, 1]) {
        builder.line(
            matte,
            yellow,
            profile.map(([x, h]) => [x, h + 0.136, s * 0.474]),
            0.111,
            0.294,
            5,
        );

        box(metal, blue, -2.324, 0.596, s * 0.467, 0.078, 1.573, 0.085);

        builder.line(
            metal,
            tone,
            [
                [-1.53, 1.933, s * 0.541],
                [-1.036, 2.882, s * 0.541],
                [-0.768, 2.898, s * 0.541],
            ],
            0.076,
        );
    }

    for (let i = 0; i < 8; i++) {
        box(
            matte,
            i % 2 ? tone : yellow,
            0,
            0.226 + i * 0.257,
            -2.544 + i * 0.227,
            1.013,
            0.129,
            0.289,
        );
    }

    for (const s of [-1, 1]) {
        builder.rod(metal, blue, [s * 0.536, -0.094, -2.933], [s * 0.536, 2.026, -0.837], 0.143);
        builder.rod(metal, tone, [s * 0.536, 0.733, -2.698], [s * 0.536, 2.753, -0.803], 0.063);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                green,
                s * 0.539,
                0.478 + i * 0.322,
                -2.604 + 0.314 * i,
                0.042,
                0.784,
                0.046,
            );
        }
    }
};

export const buildClimbingFrame = (p, kind) => {
    if (kind === 0) {
        buildHelicalSlide(p, true);
    } else if (kind === 1) {
        net(p);
    } else if (kind === 2) {
        bars(p);
    } else {
        spiral(p);
    }
};

export const buildCourtyardPlayground = builder => {
    for (const row of house17ParkFence) {
        fence(builder, ...row);
    }

    const tasks = [];

    for (const {0: kind, 1: x, 2: z, 6: a} of house17PlayEquipment) {
        const y = builder.ground(x, z);
        builder.pose(x, y, z, a, () => props[kind](builder, x, z, y, a, tasks));
    }

    return t => {
        for (const tick of tasks) {
            tick(t);
        }
    };
};

export const buildBlueYardPlayground = builder => {
    const tasks = [];

    for (const [kind, x, z, a] of [
        ['tower', -0.21, 0.422, 0],
        ['swing', 8.286, -0.095, -PI * 0.5],
        ['spring', -7.725, -2.119, PI * 0.5],
        ['spring', -7.721, 1.614, -PI * 0.5],
    ]) {
        const y = builder.ground(x, z);

        builder.pose(x, y, z, a, () => {
            if (kind === 'tower') {
                buildHelicalSlide(builder);
            } else {
                props[kind](builder, x, z, y, a, tasks);
            }
        });
    }

    for (const s of [-1, 1]) {
        buildYardSeat(builder, s * 6.094, s * 5.669, s === 1 ? PI : 0, 1, 0x9d_48_27);

        for (let i = 0; i < 4; i++) {
            const x = -1.944 + 1.213 * i,
                z = s * 5.697;

            builder.pose(x, builder.ground(x, z), z, 0, () => {
                for (const j of [-1, 1]) {
                    builder.drum(builder.metal, green, j * 0.459, 0.258, 0, 0.036, 0.912, 0.038, 6);
                }

                builder.box(builder.metal, yellow, 0, 0.626, 0, 0.996, 0.074, 0.073);
                builder.box(builder.metal, cherry, 0, 0.31, 0, 0.954, 0.049, 0.043);
            });
        }

        for (let i = 0; i < 3; i++) {
            const x = s * 9.656,
                z = -3.764 + i * 3.304;

            builder.drum(
                builder.metal,
                cherry,
                x,
                builder.ground(x, z) + 0.198,
                z,
                0.062,
                0.784,
                0.063,
                6,
            );
        }
    }

    return t => {
        for (const tick of tasks) {
            tick(t);
        }
    };
};
