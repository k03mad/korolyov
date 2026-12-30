import {
    youthCourtPiers,
    youthPlaygroundPosition,
    youthCourtSheds,
    youthCourtSpringRiders,
} from './youth-court-plan.js';

const {PI} = Math;
const blue = 0x21_81_8c;
const yellow = 0xe6_bc_4b;
const red = 0xb7_3d_26;
const zinc = 0x93_94_8e;
const steel = 0x54_62_5e;
const snap = 0x62_71_70;

export const buildPlaygroundArbour = builder => {
    const {drum, rod, line, metal, matte, box} = builder;

    for (const s of [-1, 1]) {
        const center = 2.114 * s;
        box(matte, s > 0 ? yellow : red, center, 1.391, 0.018, 1.249, 0.137, 1.293);

        for (const k of [-1, 1]) {
            const x = center + k * 0.562;

            for (const d of [-1, 1]) {
                drum(metal, s === 1 ? blue : red, x, 1.427, 0.571 * d, 0.054, 3.015, 0.043, 7);
            }

            const curve = [];

            for (let j = 0; j <= 10; j++) {
                const a = (j * PI) / 10;
                curve.push([x, 2.873 + 0.541 * Math.sin(a), 0.576 * Math.cos(a)]);
            }

            line(metal, blue, curve, 0.063, 0.071, 6);
        }

        const edge = center + s * 0.563;
        box(metal, yellow, edge, 2.033, 0, 0.074, 1.131, 1.097);

        for (const d of [-1, 1]) {
            const x = center + d * 0.424;

            line(
                metal,
                red,
                [
                    [x, 1.437, 0.42 * s],
                    [x, 2.1, 0.42 * s],
                    [x, 2.08, 0.614 * s],
                    [x, 1.495, 0.943 * s],
                ],
                0.042,
                0.044,
                6,
            );
        }

        line(
            metal,
            s > 0 ? yellow : blue,
            [
                [center - 0.563, 2.868, -s * 0.574],
                [center + 0.563, 2.868, -s * 0.574],
            ],
            0.076,
            0.084,
            6,
        );

        for (let i = 0; i < 5; i++) {
            const u = center - 0.471 + i * 0.234;
            rod(metal, blue, [u, 1.479, -s * 0.55], [u, 2.295, -s * 0.55], 0.039, 0.044);
        }

        rod(
            metal,
            red,
            [center - 0.559, 2.273, -0.552 * s],
            [center + 0.559, 2.273, -0.552 * s],
            0.066,
        );
    }

    for (const s of [-1, 1]) {
        const y = s === -1 ? 1.428 : 2.141;
        const arc = [];

        for (let j = 0; j <= 12; j++) {
            const x = (j - 6) * 0.265;
            const wave = 0.237 * Math.cos(x * 1.019);
            arc.push([x, y + wave - 0.032, 0.353]);

            if (s > 0 && j > 0 && j < 12) {
                for (const z of [-0.353, 0.353]) {
                    box(metal, red, x, 1.771 + wave, z, 0.038, 0.729, 0.041);
                }

                box(matte, j % 2 ? blue : yellow, x, 1.392 + wave, 0, 0.253, 0.069, 0.817);
            }
        }

        line(metal, blue, arc, 0.076, 0.084, 6);

        line(
            metal,
            blue,
            arc.map(([x, pointY, z]) => [x, pointY, -z]),
            0.075,
            0.084,
            6,
        );
    }

    // the trough flattens at both ends
    const slopes = [
        [1.456, 0.479],
        [1.453, 0.675],
        [1.385, 0.962],
        [0.354, 2.668],
        [0.271, 2.914],
        [0.224, 3.403],
    ];

    const height = s => slopes.map(([y, z]) => [2.114 + 0.384 * s, y, z]);
    builder.skin(metal, 0xb7_bd_be, [height(1), height(-1)]);

    for (const s of [-1, 1]) {
        const q = height(s),
            top = q.map(([x, y, z]) => [x, y + 0.188, z]);

        builder.skin(matte, yellow, [q, top]);
        line(metal, yellow, top, 0.061, 0.058, 7);

        line(
            metal,
            blue,
            [
                [-2.114 + s * 0.431, 1.467, -0.585],
                [-2.114 + s * 0.431, 0.054, -2.671],
            ],
            0.071,
            0.074,
            7,
        );

        line(
            metal,
            red,
            [
                [-2.114 + s * 0.431, 2.226, -0.321],
                [-2.114 + s * 0.431, 2.188, -0.691],
                [-2.114 + s * 0.431, 1.024, -2.474],
                [-2.114 + s * 0.431, 0.225, -2.46],
            ],
            0.046,
            0.043,
            7,
        );

        for (let j = 1; j <= 6; j++) {
            if (s > 0) {
                box(
                    matte,
                    blue,
                    -2.114,
                    1.434 - 0.207 * j,
                    -0.575 - j * 0.307,
                    0.803,
                    0.086,
                    0.252,
                );
            }

            box(
                metal,
                red,
                -2.114 + s * 0.426,
                1.767 - 0.207 * j,
                -0.575 - j * 0.307,
                0.043,
                0.776,
                0.042,
            );
        }
    }

    // a half-buried climbing wheel
    for (const s of [-1, 1]) {
        const path = [];

        for (let j = 0; j <= 10; j++) {
            const a = j * 0.1 * PI;

            const x = -4.427 + 0.778 * Math.cos(a),
                y = 0.126 + 1.184 * Math.sin(a);

            path.push([x, y, 1.173 + s * 0.531]);

            if (s === 1) {
                rod(metal, j % 2 ? blue : red, [x, y, 0.641], [x, y, 1.704], 0.056, 0.059, 6);
            }
        }

        line(metal, yellow, path, 0.081, 0.082, 6);
    }
};

export const buildSpringRider = (builder, pitch, k) => {
    const {box, metal, matte, drum, line} = builder;

    for (const s of [-1, 1]) {
        drum(metal, steel, 0, 0.293, 0.165 * s, 0.076, 0.624, 0.071, 7);
        box(metal, snap, 1.194 * s, 0.113, 0, 0.281, 0.312, 0.264);
    }

    builder.pose(
        0,
        0.614,
        0,
        0,
        () => {
            box(metal, blue, 0, 0, 0, 2.741, 0.146, 0.119);

            for (const s of [-1, 1]) {
                box(matte, k ? red : yellow, 1.077 * s, 0.099, 0, 0.513, 0.107, 0.301);

                box(
                    matte,
                    k ? yellow : red,
                    1.29 * s,
                    0.244,
                    0,
                    0.106,
                    0.346,
                    0.334,
                    0,
                    0,
                    -s * 0.128,
                );

                const x = 0.771 * s;

                line(
                    metal,
                    steel,
                    [
                        [x, 0, -0.116],
                        [x, 0.363, -0.116],
                        [x, 0.363, 0.116],
                        [x, 0, 0.116],
                    ],
                    0.052,
                    0.055,
                    7,
                );
            }
        },
        1,
        0,
        pitch,
    );
};

const garage = (builder, k) => {
    const tint = [0x99_98_91, 0x86_72_61, 0x85_92_8f][k];
    const {box, metal} = builder;
    box(builder.corrugated, tint, 0, 1.042, 0, 3.163, 2.396, 5.495);
    box(metal, 0x48_3e_36, 0, 0.234, 0, 3.187, 0.101, 5.564);

    for (const s of [-1, 1]) {
        box(metal, zinc, 0.838 * s, 2.343, 0, 1.734, 0.118, 5.726, 0, 0, -s * 0.139);
        box(metal, tint, 0.756 * s, 1.143, -2.787, 1.486, 2.153, 0.094);
        box(metal, 0x6a_48_3d, 0.139 * s, 1.104, -2.883, 0.084, 0.269, 0.093);

        for (const x of [0.123, 1.471]) {
            box(metal, 0x54_4e_41, x * s, 1.102, -2.862, 0.033, 2.204, 0.055);
        }

        for (const y of [0.103, 1.233, 2.183]) {
            box(metal, 0x61_53_46, 0.781 * s, y, -2.864, 1.525, 0.06, 0.052);
        }
    }

    builder.skin(metal, tint, [
        [
            [-1.661, 2.198, -2.799],
            [1.661, 2.198, -2.799],
        ],
        [
            [0, 2.467, -2.799],
            [0, 2.467, -2.799],
        ],
    ]);
};

export const buildVlksmPlayground = builder => {
    const {ground, pose, metal, box, drum} = builder;
    const place = ([x, z, a], build) => pose(x, ground(x, z), z, a, build);
    builder.level(414);

    for (const [i, t] of youthCourtSheds.entries()) {
        place(t, () => garage(builder, i));
    }

    for (let i = 0; i < youthCourtPiers.length; i++) {
        const [x, z] = youthCourtPiers[i];

        place([x, z, i * 2.813], () => {
            drum(builder.concrete, 0xa5_9d_8e, 0, 3.201, 0, 0.144, 6.943, 0.076, 8);
            drum(builder.matte, 0xe6_df_d0, 0, 0.722, 0, 0.158, 1.589, 0.126, 8);

            builder.line(
                metal,
                0x46_49_4a,
                [
                    [0, 5.891, 0],
                    [0.619, 6.447, 0],
                    [1.059, 6.617, 0],
                ],
                0.069,
                0.074,
                6,
            );

            box(metal, snap, 1.173, 6.652, 0, 0.675, 0.198, 0.291, 0, 0, 0.237);

            box(
                builder.lamp,
                builder.light(0xff_e5_ad),
                1.179,
                6.552,
                0,
                0.578,
                0.093,
                0.239,
                0,
                0,
                0.237,
            );
        });
    }

    builder.level(221);
    place(youthPlaygroundPosition, () => buildPlaygroundArbour(builder));

    for (const [i, t] of youthCourtSpringRiders.entries()) {
        place(t, () => buildSpringRider(builder, i === 1 ? 0.147 : -0.22, i));
    }

    builder.level();
};
