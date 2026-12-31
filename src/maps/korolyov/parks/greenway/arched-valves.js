import {arch} from '../../../../city/architecture/vaulted-porch.js';

import {
    buildAshlar,
    buildScrollCapital,
    buildValveBrickwork,
    buildRoofLadder,
    buildValveDoor,
    buildValveRoof,
    buildValveWalls,
    buildValveWindow,
} from './valve-details.js';

const chalk = 0xff_f8_ec;
const brick = 0xb2_54_40;
const joint = 0x9a_53_46;
const plinth = 0x90_45_37;

const buildCornerStone = (builder, w, s) => {
    const {box, matte, skin, level, rod} = builder;
    const edge = s * (w * 0.5 + 0.124);
    const x = edge - s * 0.792;

    for (let i = 0; i < 10; i++) {
        box(matte, chalk, x, 0.821 + (i + 0.5) * 0.873, 0.084, 1.584, 0.836, 0.193);
    }

    box(matte, chalk, x, 9.575, 0.127, 1.683, 0.174, 0.256);

    const course = (y, d, z) => [
        [edge + s * d, y, z],
        [edge - s * (1.584 + d), y, z],
    ];

    const lower = course(9.634, 0, 0.184);
    const upper = course(10.906, 0.195, 0.315);
    skin(matte, chalk, [lower, upper], s > 0);

    skin(
        matte,
        chalk,
        [
            [lower[1], [lower[1][0], 9.634, -0.01]],
            [upper[1], [upper[1][0], 10.906, -0.01]],
        ],
        s > 0,
    );

    level(222);

    for (const t of [-1, 1]) {
        for (const offset of [0.322, 0.491]) {
            const u = t === 1 ? edge - s * offset : edge - s * (1.584 - offset);
            rod(matte, joint, [u, 9.943, 0.226], [u + s * t * 0.148, 10.702, 0.305], 0.046, 0.028);
        }
    }

    level();
};

const buildDoubleArch = (builder, w) => {
    const {matte, box} = builder;
    const r = w * 0.149;
    const inner = w * 0.052;

    for (const [radius, width, y, z] of [
        [r, 0.391, 6.875, 0.203],
        [inner, 0.248, 6.823, 0.218],
    ]) {
        arch(builder, 0, y, z, radius, z - 0.02, {
            width,
            fill: false,
            top: false,
            rim: chalk,
            steps: 24,
        });

        for (const s of [-1, 1]) {
            box(
                matte,
                chalk,
                s * (radius + width * 0.5),
                (y + 0.76) * 0.5,
                z * 0.5,
                width,
                y - 0.76,
                z,
            );
        }
    }

    box(matte, chalk, 0, 0.843, 0.113, r * 2, 0.193, 0.225);

    for (const s of [-1, 1]) {
        const x = s * (r + inner + 0.248) * 0.5;
        buildValveWindow(builder, x, 5.076, r - inner - 0.313, 2.733, true);
    }
};

export const buildOuterValveHouse = (builder, b) => {
    const {w, l, height} = b;
    const {box, matte} = builder;
    box(matte, brick, 0, height * 0.5, 0, w, height - 0.24, l);
    const isInForest = b.id === 674;
    box(matte, isInForest ? chalk : plinth, 0, -0.418, 0, w + 0.247, 2.473, l + 0.247);

    if (isInForest) {
        box(matte, chalk, 0, 1.187, 0, w + 0.283, 0.841, l + 0.283);
    }

    box(matte, chalk, 0, 10.947, 0, w + 0.667, 0.176, l + 0.667);
    box(matte, 0xca_ac_96, 0, 11.064, 0, w + 0.769, 0.077, l + 0.769);
    buildValveRoof(builder, b, 0x56_37_2e, 0.113, 0.089);

    buildValveWalls(builder, b, (i, width) => {
        buildValveBrickwork(builder, width, 0.799, height - 0.136, brick);
        const border = width * 0.149 + 0.373;
        const span = width * 0.5 - border;

        for (const s of [-1, 1]) {
            const x = s * (border + span * 0.5);
            box(matte, 0xb8_61_52, x, 3.319, 0.029, span, 5.029, 0.025);

            buildAshlar(builder, {
                x,
                w: span,
                base: 0.813,
                h: 5.019,
                cols: 7,
                rows: 12,
                shade: 0xf1_d1_b6,
                thickness: 0.023,
            });

            box(matte, chalk, x, 5.918, 0.084, span, 0.177, 0.17);
            box(matte, chalk, x, 6.067, 0.069, span, 0.069, 0.154);
            buildCornerStone(builder, width, s);
        }

        buildDoubleArch(builder, width);

        if (isInForest) {
            if (i === 0) {
                buildValveDoor(builder, -width * 0.304, 0.116, 2.095, 2.542, 0x64_5d_58);
                box(builder.metal, 0xef_e1_c9, -width * 0.304, 3.015, 0.143, 0.327, 0.218, 0.193);
            }
        } else if (b.id === 2726 ? i === 1 : i === 3) {
            buildValveDoor(builder, 0, 0.174, 1.273, 2.478);
        }
    });
};

const buildPairedPilasters = (builder, width, s) => {
    const {box, matte} = builder;

    for (let j = 0; j < 2; j++) {
        const x = s * (width * 0.5 - 0.342 - j * 0.843);
        box(matte, chalk, x, 4.935, 0.105, 0.723, 8.137, 0.254);
        box(matte, chalk, x, 1.024, 0.117, 0.834, 0.53, 0.287);
        buildScrollCapital(builder, x, 8.868, 0.128, 0.817);
        box(matte, 0xe4_d6_c6, x, 9.127, 0.155, 0.827, 0.205, 0.384);
    }
};

export const buildMiddleValveHouse = (builder, b) => {
    const {w, l} = b;
    const {box, matte, metal, level} = builder;
    box(matte, 0xd7_8c_7d, 0, 4.869, 0, w, 9.337, l);
    box(matte, plinth, 0, -0.417, 0, w + 0.312, 2.491, l + 0.312);

    buildValveWalls(builder, b, (i, width) => {
        for (const s of [-1, 1]) {
            buildPairedPilasters(builder, width, s);
        }

        box(matte, chalk, 0, 5.384, 0.087, 3.155, 3.215, 0.17);

        for (const s of [-1, 1]) {
            builder.pose(s * 0.703, 0, 0.144, 0, () =>
                buildValveWindow(builder, 0, 5.349, 1.104, 2.713, true),
            );
        }

        if (i === 1) {
            buildValveDoor(builder, 0, 0.162, 1.624, 2.558, 0x78_3c_31);
        }

        const n = Math.round(width / 0.49);
        level(273);

        for (let j = 0; j <= n; j++) {
            box(matte, chalk, width * (j / n - 0.5), 10.005, 0.446, 0.238, 0.246, 0.396);
        }

        level();
    });

    box(matte, chalk, 0, 9.228, 0, w + 0.779, 0.212, l + 0.779);
    box(matte, 0xf5_eb_df, 0, 9.622, 0, w + 0.64, 0.587, l + 0.64);
    box(matte, chalk, 0, 9.896, 0, w + 0.987, 0.093, l + 0.987);
    box(matte, chalk, 0, 10.247, 0, w + 1.462, 0.292, l + 1.462);
    box(metal, 0xaf_a7_9b, 0, 10.407, 0, w + 1.594, 0.079, l + 1.594);
    buildValveRoof(builder, b, 0x44_48_4a, 1.747);
};

export const buildForestValveHouse = (builder, b) => {
    const {w, l, height} = b;
    const {matte, box} = builder;
    box(matte, 0xcf_8d_83, 0, 4.904, 0, w, 10.996, l);
    box(matte, chalk, 0, 0.379, 0, w + 0.161, 3.025, l + 0.161);
    box(matte, chalk, 0, 10.786, 0, w + 0.472, 1.358, l + 0.472);
    box(matte, chalk, 0, 10.175, 0, w + 0.67, 0.121, l + 0.67);
    box(matte, 0xd1_bb_ac, 0, 11.419, 0, w + 0.711, 0.137, l + 0.711);
    box(matte, chalk, 0, 11.568, 0, w + 0.929, 0.184, l + 0.929);
    buildValveRoof(builder, b, 0x61_5e_58, 1.108);

    buildValveWalls(builder, b, (i, width) => {
        buildAshlar(builder, {
            w: width,
            base: 1.824,
            h: 8.307,
            cols: 13,
            rows: 15,
            shade: 0xd9_a3_96,
            z: 0.004,
            thickness: 0.023,
        });

        for (const s of [-1, 1]) {
            const x = s * (width * 0.5 - 0.473);
            box(matte, chalk, x, 5.425, 0.095, 1.047, 8.88, 0.234);

            buildAshlar(builder, {
                w: 1.047,
                x,
                z: 0.213,
                base: 1.037,
                h: 8.642,
                rows: 10,
                cols: 1,
                shade: joint,
                thickness: 0.027,
            });

            buildScrollCapital(builder, x, 9.922, 0.159, 1.16);
        }

        if (i % 2 === 0) {
            buildDoubleArch(builder, width);

            if (i === 0) {
                buildRoofLadder(builder, -0.319 * width, height, 1.916, 0.752);
            }
        } else {
            box(matte, chalk, 0, 6.51, 0.081, 5.861, 0.143, 0.147);

            arch(builder, 0, 6.51, 0.155, 2.695, 0.144, {
                width: 0.248,
                fill: false,
                top: false,
                rim: chalk,
                steps: 24,
            });

            box(matte, 0x75_48_36, 0, 8.411, 0.033, 0.247, 0.397, 0.074);

            if (i === 1) {
                box(matte, chalk, 0, 1.794, 0.085, 3.267, 3.875, 0.153);
                buildValveDoor(builder, 0, 0.134, 2.553, 3.031, 0x8e_47_37);
            }
        }
    });
};
