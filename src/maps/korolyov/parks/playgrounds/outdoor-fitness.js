import {buildClimbingFrame} from './playground-equipment.js';

const sides = [-1, 1];
const blue = 0x37_67_86;
const steel = 0x73_77_7b;
const orange = 0xd6_64_2a;
const white = 0xe3_e6_e2;
const coal = 0x2d_35_39;

export const buildTableTennisTable = builder => {
    const {box, metal} = builder;

    for (const s of sides) {
        const z = 0.907 * s;
        box(metal, coal, 0, 0.143, z, 1.386, 0.282, 0.224);

        for (const k of sides) {
            box(metal, steel, k * 0.491, 0.419, z, 0.094, 0.711, 0.171);
        }

        box(metal, coal, 0.545 * s, 0.676, 0, 0.176, 0.09, 2.306);
    }

    box(metal, blue, 0, 0.738, 0, 1.526, 0.077, 2.741);

    for (const s of sides) {
        box(metal, white, s * 0.738, 0.781, 0, 0.038, 0.012, 2.721);
        box(metal, white, 0, 0.782, s * 1.351, 1.523, 0.012, 0.034);
        box(metal, coal, 0.842 * s, 0.84, 0, 0.052, 0.245, 0.053);
    }

    box(metal, white, 0, 0.782, 0, 0.027, 0.014, 2.721);
    box(metal, white, 0, 0.966, 0, 1.732, 0.023, 0.041);
    box(metal, coal, 0, 0.867, 0, 1.678, 0.14, 0.026);
};

export const buildGymnasticRingStation = builder => {
    const {metal, rod} = builder;

    for (const x of [-3.23, -0.637, 2.155, 3.34]) {
        builder.drum(metal, coal, x, 1.329, 0, 0.09, 3.099, 0.089, 8);

        for (const y of [0.088, 2.617, 2.87]) {
            builder.drum(metal, orange, x, y, 0, 0.117, 0.103, 0.119, 7);
        }
    }

    for (const y of [2.614, 2.794]) {
        rod(metal, steel, [-3.23, y, 0], [3.34, y, 0], 0.082, 0.071, 7);
    }

    builder.drum(builder.matte, 0x73_2f_28, -1.918, 1.283, 0, 0.344, 1.44, 0.334, 12);

    for (const h of [0.628, 1.848, 1.981]) {
        builder.drum(metal, coal, -1.918, h, 0, 0.358, 0.077, 0.356, 10);
    }

    for (const s of sides) {
        rod(metal, steel, [-1.918, 2.584, 0], [-1.918 + s * 0.286, 1.966, 0], 0.024);
        const x = 0.718 + s * 0.416;
        rod(metal, coal, [x, 2.567, 0], [x, 1.832, 0], 0.039);

        const hoop = Array.from({length: 15}, (_, j) => {
            const a = (j * Math.PI) / 7;
            return [x + 0.128 * Math.cos(a), 1.722 + 0.124 * Math.sin(a), 0];
        });

        builder.line(metal, orange, hoop, 0.03, 0.03, 6);
    }

    for (let i = 0; i < 8; i++) {
        rod(
            metal,
            steel,
            [2.155, 0.494 + i * 0.257, 0],
            [3.34, 0.494 + i * 0.257, 0],
            0.05,
            0.05,
            6,
        );
    }
};

export const buildOutdoorFitnessArea = builder => {
    for (const s of sides) {
        for (const x of [3.877, 11.337]) {
            builder.pose(x, builder.ground(x, s * 4.143), s * 4.143, 0, () =>
                buildTableTennisTable(builder),
            );
        }

        const x = 14.411 * s,
            z = -1.832 * s;

        builder.pose(x, builder.ground(x, z), z, -s * Math.PI * 0.5, () => {
            builder.drum(builder.metal, steel, 0, 2.884, 0, 0.085, 6.09, 0.073, 7);
            builder.box(builder.metal, coal, 0, 5.912, 0.114, 0.749, 0.311, 0.175, 0, 0.593);

            builder.box(
                builder.lamp,
                builder.light(0xd0_e6_ff),
                0,
                5.848,
                0.209,
                0.639,
                0.241,
                0.052,
                0,
                0.593,
            );
        });

        builder.pose(-9.434, builder.ground(-9.434, s * 4.239), s * 4.239, 0, () => {
            if (s > 0) {
                buildGymnasticRingStation(builder);
            } else {
                for (const innerX of [-1.992, 1.89]) {
                    builder.pose(innerX, 0, 0, 0, () => buildClimbingFrame(builder, 2), 0.966);
                }
            }
        });
    }
};
