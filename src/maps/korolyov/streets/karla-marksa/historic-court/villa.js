import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';

import {buildDormer} from './dormers.js';
import {buildTimberVeranda} from './verandas.js';
import {verandaWidth} from './villa-plan.js';

const {PI} = Math;
const ivory = 0xef_e9_d9;
const iron = 0x43_33_2e;
const base = 0.464;
const sides = [-1, 1];

const buildVillaDoor = (builder, b) => {
    const {box, metal, matte, plaster, pose} = builder;
    const y = builder.ground(0, b.l * 0.5 + 0.529);

    pose(0, y, 0, 0, () => {
        box(builder.concrete, 0x89_7a_68, 0, -0.12, 0.286, 1.996, 0.45, 0.581);
        box(matte, iron, 0, 1.297, 0.071, 1.539, 2.411, 0.089);
        box(metal, 0x76_2f_25, 0, 1.228, 0.161, 1.473, 2.266, 0.135);
        box(metal, iron, -0.213, 1.202, 0.232, 0.021, 2.193, 0.018);
        box(metal, 0xad_97_7f, -0.104, 1.237, 0.266, 0.217, 0.045, 0.082);

        for (const s of sides) {
            box(plaster, ivory, s * 0.883, 1.552, 0.043, 0.249, 2.994, 0.257);
            box(plaster, ivory, s * 0.802, 1.475, 0.176, 0.09, 2.775, 0.102);
            box(matte, iron, s * 0.878, 0.203, 0.09, 0.297, 0.463, 0.283);
            box(plaster, ivory, s * 1.028, 3.319, 0.046, 0.054, 0.374, 0.119);
            builder.rod(metal, iron, [s * 1.07, 2.074, 0.12], [s * 1.18, 2.536, 1.087], 0.068);
        }

        for (let i = 0; i < 4; i++) {
            box(
                plaster,
                ivory,
                0,
                3.574 + i * 0.07,
                0.094 + i * 0.036,
                2.433 + i * 0.127,
                0.073,
                0.305 + i * 0.056,
            );
        }

        box(plaster, ivory, 0, 3.108, 0.039, 2.105, 0.056, 0.117);
        box(metal, iron, 0, 3.869, 0.144, 2.908, 0.046, 0.542);

        const shade = 0x74_3c_3a;

        const arc = [
            [0.013, 3.011],
            [0.343, 2.977],
            [0.687, 2.919],
            [1.028, 2.769],
            [1.32, 2.543],
        ];

        builder.skin(
            metal,
            shade,
            arc.map(([z, h]) => [
                [-1.28, h, z],
                [1.28, h, z],
            ]),
            true,
        );

        box(metal, iron, 0, 2.54, 1.319, 2.592, 0.067, 0.058);

        for (const s of sides) {
            builder.line(
                metal,
                iron,
                arc.map(([z, h]) => [s * 1.277, h, z]),
                0.048,
                0.052,
            );
        }

        box(metal, iron, 0, 2.549, 0.239, 0.552, 0.099, 0.149);
        box(builder.lamp, 0xff_dd_b5, 0, 2.511, 0.274, 0.456, 0.063, 0.149);
    });
};

const buildVillaWindow = (builder, x, y, isWhite, isBarred) => {
    const {box, metal, plaster} = builder;
    const tint = isWhite ? ivory : iron;
    box(plaster, 0xe9_dd_c9, x, y - 0.054, 0.055, 1.726, 0.118, 0.19);
    box(metal, tint, x, y + 0.015, 0.117, 1.797, 0.069, 0.175);
    box(metal, tint, x, y + 1.195, 0.078, 1.356, 0.077, 0.081);
    box(metal, tint, x, y + 0.623, 0.077, 0.061, 1.203, 0.082);

    for (const s of sides) {
        box(metal, tint, x + s * 0.667, y + 0.829, 0.034, 0.075, 1.711, 0.087);
    }

    box(metal, tint, x, y + 1.657, 0.043, 1.414, 0.078, 0.092);

    if (isBarred) {
        for (let i = -4; i <= 4; i++) {
            box(metal, iron, x + 0.139 * i, y + 0.833, 0.149, 0.025, 1.681, 0.029);
        }
    }
};

const buildVillaWall = (builder, b, wall, w, n, front = false, side = 0) => {
    const {box, concrete, metal, plaster} = builder;
    const {height: top} = b;
    const end = side !== 0;
    const step = w / n;
    const first = -0.5 * (w - step);

    box(concrete, 0x65_53_46, 0, base - 0.674, 0, w + 0.047, 1.348, 0.091);
    box(plaster, 0x6a_57_47, 0, base - 0.07, 0.031, w + 0.098, 0.111, 0.145);
    box(plaster, 0xea_d6_a6, 0, top - 0.226, 0.081, w + 0.315, 0.254, 0.296);
    box(metal, 0x7b_74_64, 0, top - 0.062, 0.117, w + 0.377, 0.067, 0.333);

    for (let i = 0; i < n; i++) {
        const x = first + i * step;
        const isDoor = front && i === 2;
        const onVeranda = end && (side < 0 ? i === n - 1 : i === 0);
        const width = 1.367;
        const part = {...wall, x, w: step, width};

        if (end && (side > 0 ? i === n - 1 : i === 0)) {
            buildElevation(builder, {...part, width: 0, rows: 2});
            continue;
        }

        if (isDoor || onVeranda) {
            buildElevation(builder, {...part, width: 0});
            buildElevation(builder, {...part, base: base + wall.h});
        } else {
            buildElevation(builder, {...part, rows: 2});
        }

        builder.level(215);

        for (let k = isDoor || onVeranda ? 1 : 0; k < 2; k++) {
            buildVillaWindow(
                builder,
                x,
                base + 0.779 + k * wall.h,
                front && i < 2 && !k,
                front && i >= 3 && !k,
            );
        }

        builder.level();
    }

    if (front) {
        buildVillaDoor(builder, b);

        for (const s of sides) {
            for (let i = 0; i < 7; i++) {
                box(
                    plaster,
                    ivory,
                    s * (w * 0.5 - 0.224),
                    base + 0.231 + i * 0.477,
                    0.011,
                    0.512,
                    0.464,
                    0.14,
                );
            }
        }

        builder.level(166);
        const x = -w * 0.5 + 1.074;
        box(plaster, ivory, x, 3.006, 0.052, 0.894, 0.382, 0.123);
        builder.panel(builder.letters(b.number), iron, x, 3.009, 0.127, 0.411, 0.254);
        builder.level();
    }

    if (end) {
        builder.pose(-side * (w - verandaWidth) * 0.5, 0, 0, 0, () =>
            buildTimberVeranda(builder, wall, top, side > 0),
        );

        buildRainPipe(builder, -side * (w * 0.5 - verandaWidth - 0.221), top, 0.155);
    } else if (!front) {
        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.339), top, 0.147);
        }
    }
};

export const buildMarksaVilla = (builder, b) => {
    const {w, l, height} = b;

    const wall = {
        base,
        h: (height - base) * 0.5,
        height: 1.689,
        color: 0xf4_df_ac,
        tile: wallFinish.stucco,
        kind: wallStyle.sash,
        seed: 0.451,
    };

    for (const s of sides) {
        builder.pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () =>
            buildVillaWall(builder, b, wall, w, s > 0 ? 5 : 6, s > 0),
        );

        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () =>
            buildVillaWall(builder, b, wall, l, 4, false, s),
        );

        buildDormer(builder, s * (w * 0.5 - 1.159), height + 0.421, 0, -s * PI * 0.5, 2.821);
        buildDormer(builder, 0, height + 0.558, s * (l * 0.5 - 1.55), s > 0 ? 0 : PI, 2.826);
    }

    buildHippedRoof(builder, w, l, height, {
        hip: 6.893,
        lift: 2.667,
        tint: 0x7d_81_79,
        flues: 4,
        flue: 0xea_da_ac,
        flueMaterial: builder.plaster,
    });
};
