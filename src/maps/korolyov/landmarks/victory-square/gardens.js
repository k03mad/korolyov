import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {random} from '../../../../core/planar.js';

const {PI} = Math;
const red = 0xbd_1d_22;
const edge = 0xe2_35_2d;

const torches = builder => {
    const {drum, matte, metal} = builder;

    for (const [x, z] of builder.data.victory.lamps) {
        const y = builder.ground(x, z);
        const col = 0x5c_57_51;
        drum(metal, col, x, y + 2.355, z, 0.076, 4.983, 0.048, 8);
        drum(matte, 0x44_43_42, x, y + 0.31, z, 0.128, 0.902, 0.101, 8);
        drum(metal, 0x82_7a_69, x, y + 4.837, z, 0.096, 0.137, 0.232, 10);
        drum(matte, 0xf6_f1_df, x, y + 5.006, z, 0.216, 0.317, 0.32, 10);
        drum(metal, col, x, y + 5.216, z, 0.388, 0.163, 0.079, 10);
        builder.level(244);
        drum(matte, 0x37_35_34, x, y + 5.138, z, 0.391, 0.052, 0.39, 10);
        drum(metal, col, x, y + 5.317, z, 0.057, 0.091, 0.031, 7);

        for (let i = 0; i < 4; i++) {
            const a = i * PI * 0.5,
                r = Math.sin(a),
                s = Math.cos(a);

            builder.rod(
                metal,
                col,
                [x + r * 0.227, y + 4.892, z + s * 0.227],
                [x + r * 0.338, y + 5.123, z + s * 0.338],
                0.019,
            );
        }

        builder.level();
    }
};

const stars = builder => {
    for (const [x, z, r] of [
        [14.351, 94.94, 1.643],
        [14.479, 102.642, 0.91],
        [14.542, 87.411, 0.886],
    ]) {
        const points = Array.from({length: 11}, (_, i) => {
            const radius = i % 2 ? 0.387 : 1;
            return [radius * Math.sin(i * PI * 0.2), radius * Math.cos(i * PI * 0.2) + 0.835, 0];
        });

        builder.pose(
            x,
            builder.ground(x, z),
            z,
            -PI * 0.5,
            () => {
                builder.line(builder.matte, red, points, 0.057, 0.219);
                builder.level(207);

                builder.line(
                    builder.metal,
                    edge,
                    points.map(([pointX, y]) => [pointX, y, 0.105]),
                    0.063,
                    0.064,
                );

                for (const s of [-1, 1]) {
                    builder.box(builder.metal, red, s * 0.569, 0.026, 0, 0.367, 0.043, 0.388);
                }

                builder.level();
            },
            r,
        );
    }
};

const ribbon = builder => {
    const x = -13.458,
        z = 82.322;

    builder.pose(x, builder.ground(x, z), z, -PI * 0.5, () => {
        builder.line(
            builder.metal,
            red,
            Array.from({length: 51}, (_, j) => {
                const a = j * PI * 0.037 - 0.354;
                return [3.81 * Math.cos(a), 0.733 + 1.489 * Math.sin(a), -0.022];
            }),
            0.118,
            0.218,
        );

        const trace = (flat, width = 0.112, depth = 0) => {
            const points = [[flat[0], flat[1], depth]];

            for (let j = 2; j < flat.length; j += 6) {
                const [x0, y0] = points.at(-1);
                const [x1, y1, x2, y2, x3, y3] = flat.slice(j, j + 6);

                for (let i = 1; i <= 9; i++) {
                    const a = i / 9,
                        b = 1 - a;

                    points.push([
                        b * b * b * x0 + 3 * b * b * a * x1 + 3 * b * a * a * x2 + a * a * a * x3,
                        b * b * b * y0 + 3 * b * b * a * y1 + 3 * b * a * a * y2 + a * a * a * y3,
                        depth,
                    ]);
                }
            }

            builder.line(builder.matte, red, points, width, 0.226);
            builder.level(191);

            builder.line(
                builder.metal,
                edge,
                points.map(([pointX, y, pointZ]) => [pointX, y, pointZ + 0.124]),
                width * 0.864,
                0.04,
            );

            builder.level();
        };

        // one continuous hand-drawn inscription in the red openwork frame
        trace([-3.933, 0.23, -3.1, -0.027, -2.681, 0.994, -2.321, 1.547], 0.15);
        trace([-3.996, 1.165, -3.064, 1.672, -1.94, 1.616, -0.914, 1.655], 0.161);

        trace(
            [
                -1.377, 1.606, -1.643, 1.3, -1.737, 0.731, -2.084, 0.294, -1.706, 0.399, -1.44,
                0.698, -1.103, 0.93,
            ],
            0.155,
        );

        const oval = (ovalX, y, k = 1) =>
            trace(
                [
                    ovalX + 0.251 * k,
                    y + 0.593,
                    ovalX - 0.06 * k,
                    y + 0.941,
                    ovalX - 0.632 * k,
                    y - 0.144,
                    ovalX - 0.091 * k,
                    y + 0.015,
                    ovalX + 0.232 * k,
                    y + 0.09,
                    ovalX + 0.471 * k,
                    y + 0.742,
                    ovalX + 0.166 * k,
                    y + 0.659,
                ],
                0.128,
                0.014,
            );

        oval(-1.073, 0.407);

        trace(
            [
                -0.891, 0.895, -0.57, 0.93, -0.407, 1.061, -0.219, 1.359, -0.006, 1.702, 0.173,
                1.551, 0.459, 1.731,
            ],
            0.108,
        );

        oval(-0.263, 0.516);
        trace([-0.489, 0.641, -0.428, 0.894, -0.543, 1.071, -0.194, 1.4], 0.133, 0.001);

        trace(
            [
                0.096, 0.759, 0.649, 0.976, 0.886, 1.439, 0.546, 1.348, 0.178, 1.285, -0.058, 0.389,
                0.476, 0.659, 0.69, 0.723, 0.81, 0.874, 0.94, 1.04,
            ],
            0.119,
        );

        oval(1.194, 0.712, 0.925);

        trace(
            [
                0.952, 1.507, 1.782, 1.778, 1.816, 0.758, 1.216, 0.308, 0.707, -0.063, 0.545, 0.48,
                1.228, 0.539, 1.678, 0.564, 1.729, 0.906, 1.967, 1.004,
            ],
            0.122,
            0.016,
        );

        oval(2.155, 0.748);

        trace(
            [
                2.57, 1.461, 2.454, 1.24, 2.073, 0.393, 2.754, 0.901, 3.152, 1.15, 3.519, 1.338,
                3.986, 1.368,
            ],
            0.151,
        );

        trace([-3.069, 0.104, -0.282, 0.282, 2.01, 0.327, 3.793, 1.188], 0.069, -0.094);

        for (const s of [-1, 1]) {
            builder.box(builder.metal, red, 3.356 * s, 0.151, 0, 0.194, 0.341, 0.184);
        }
    });
};

const starsBorder = builder => {
    const rng = random(273_451),
        {matte, rod, box} = builder;

    for (const s of [-1, 1]) {
        const x = s > 0 ? 14.441 : -13.452,
            z = s > 0 ? 94.888 : 82.46;

        const base = builder.ground(x, z);

        const colors =
            s > 0
                ? [0xdd_dc_ca, 0x9a_25_25, 0xe2_9b_3a, 0x92_20_27, 0xe1_e0_cf]
                : [0xf8_ce_33, 0xe7_47_16, 0x9e_13_12, 0xe7_47_16, 0xf8_ce_33];

        const tilt = (builder.ground(x, z - 9.445) - builder.ground(x, z + 9.445)) / 18.89;

        builder.pose(
            x,
            base,
            z,
            0,
            () => {
                const length = s > 0 ? 18.421 : 14.667;
                box(matte, 0x5d_50_38, 0, -0.013, 0, 3.116, 0.123, length);

                for (const u of [-1.593, 1.593]) {
                    box(matte, 0x91_7d_69, u, 0.024, 0, 0.086, 0.173, length + 0.224);
                }

                builder.level(288);

                for (let i = 0; i < 5; i++) {
                    const a = i - 2;
                    box(matte, colors[i], a * 0.605, 0.136, 0, 0.604, 0.159, length - 0.085);
                    const n = Math.floor(length / 0.27);
                    const points = [];

                    for (let j = 0; j <= n; j++) {
                        const innerZ = (j / n - 0.5) * length;
                        const p0 = [];

                        for (let k = 0; k < 4; k++) {
                            const ripple = 0.081 * Math.sin(innerZ * 1.572);
                            const innerX = a * 0.605 + (k - 1.5) * 0.216 + ripple * 0.44;
                            p0.push([innerX, 0.189 + rng() * 0.186, innerZ]);
                        }

                        points.push(p0);

                        if (j % 2) {
                            rod(matte, colors[i], p0[1], p0[2], 0.109, 0.127, 5);
                        }
                    }

                    builder.skin(matte, colors[i], points);
                }

                builder.level();
            },
            1,
            tilt,
        );
    }
};

export const buildVictorySquareGardens = builder => {
    torches(builder);

    for (const [x, z, a, body] of builder.data.victory.benches) {
        streetPart(
            builder,
            x,
            z,
            'bench',
            () => buildYardSeat(builder, x, z, a, 0, 0x8e_50_31),
            builder.ground(x, z),
            body,
        );
    }

    stars(builder);
    ribbon(builder);
    starsBorder(builder);
};
