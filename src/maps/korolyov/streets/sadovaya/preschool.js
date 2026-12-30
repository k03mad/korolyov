import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

import {buildSadovayaPreschoolYard} from './preschool-yard.js';

const {PI} = Math;
const steel = 0x5b_63_69;
const edge = 0xdc_d9_d1;
const plinth = 0.404;
const h = 3.295;
const top = plinth + h * 2 + 0.347;

const lobby = builder => {
    const {box, metal, matte} = builder;

    for (let j = 0; j < 4; j++) {
        box(
            builder.concrete,
            0xd5_c8_b9,
            0,
            0.058 - j * 0.148,
            0.38 + j * 0.29,
            2.127,
            0.928,
            1.446,
        );
    }

    box(matte, 0xc0_b2_a1, 0, 1.754, 0.032, 1.705, 2.467, 0.187);
    box(metal, 0xf0_f0_ec, 0, 1.754, 0.142, 1.521, 2.368, 0.083);
    box(metal, 0x93_93_90, -0.361, 1.755, 0.199, 0.021, 2.357, 0.034);
    box(metal, steel, -0.485, 1.521, 0.207, 0.04, 0.187, 0.041);
    box(metal, 0x4f_53_55, -0.233, 1.553, 0.227, 0.221, 0.044, 0.061);
    box(metal, 0xf7_ee_d3, 0, 2.825, 0.202, 1.43, 0.17, 0.037);
    box(builder.lamp, builder.light(0xff_ed_cd), 0.667, 2.673, 0.303, 0.256, 0.078, 0.199);
    box(builder.matte, steel, 0, 3.019, 0.949, 2.496, 0.111, 2.179);

    for (const s of [-1, 1]) {
        box(metal, 0x57_59_5b, s * 0.666, 3.273, 0.913, 1.449, 0.081, 2.472, 0, 0, -0.34 * s);

        for (const z of [0.63, 1.382, 1.952]) {
            const short = z > 1.795;
            box(metal, steel, 1.031 * s, short ? 0.615 : 0.963, z, 0.042, 1.072, 0.048);
        }

        box(metal, steel, 1.031 * s, 1.448, 0.857, 0.053, 0.051, 1.202);
        box(metal, steel, 1.031 * s, 1.247, 1.71, 0.053, 0.048, 0.8, 0, 0.485);
        box(metal, 0x77_7e_84, 1.123 * s, 1.757, 1.996, 0.072, 2.64, 0.077);
    }
};

const fireEscape = builder => {
    const {metal, box, rod, level} = builder;
    const side = 0x58_61_65;
    box(metal, side, 7.828, 4.089, 1.014, 2.247, 0.171, 1.758);
    box(metal, side, 7.828, 4.742, 1.889, 2.222, 0.062, 0.062);

    for (const x of [6.82, 8.86]) {
        box(metal, steel, x, 2.021, 1.761, 0.072, 4.177, 0.075);
        box(metal, steel, x, 4.668, 1.761, 0.049, 1.221, 0.057);
    }

    for (const v of [0.263, 1.711]) {
        rod(metal, steel, [1.225, 0.097, v], [6.768, 4.02, v], 0.143, 0.107);
        rod(metal, steel, [1.225, 1.194, v], [6.768, 5.094, v], 0.063, 0.052);
    }

    box(metal, edge, 7.715, 5.306, 0.127, 1.446, 2.391, 0.235);
    box(builder.glass, 0x41_57_61, 7.75, 5.741, 0.256, 1.222, 0.908, 0.067);
    level(165);

    for (let i = 0; i < 20; i++) {
        const x = 1.331 + i * 0.273,
            y = 0.227 + i * 0.195;

        box(metal, 0x77_7e_83, x, y, 1.004, 0.325, 0.061, 1.465);

        if (i % 2 === 0) {
            for (const z of [0.25, 1.712]) {
                box(metal, steel, x, y + 0.51, z, 0.035, 1.143, 0.042);
            }
        }
    }

    for (let i = 0; i < 12; i++) {
        box(metal, steel, 6.874 + i * 0.178, 4.666, 1.791, 0.034, 1.236, 0.041);
    }

    level();
};

const glazing = (builder, w, zones, doors = [], exit = false) => {
    const {box, metal, level} = builder;
    const finishWall = wallFinish.painted;
    const color = 0xe6_e1_d7;
    box(builder.concrete, 0x97_87_74, 0, (plinth - 0.76) * 0.5, -0.094, w, plinth + 0.76, 0.225);

    buildElevation(builder, {
        w,
        base: top - 0.347,
        h: 0.347,
        width: 0,
        tile: finishWall,
        kind: wallStyle.porcelain,
        color,
    });

    let left = -w * 0.5;

    for (const [i, [right, width]] of zones.entries()) {
        const x = (left + right) * 0.5;
        const span = right - left;
        const light = exit && x > 2.669;
        const yellow = light && (i % 2 === 1 || x > 6);
        const door = doors.includes(i);

        for (let k = 0; k < 2; k++) {
            const base = plinth + k * h;
            const dim = door && !k ? 0 : width;
            const paint = yellow !== Boolean(k) && light ? 0xe6_cc_65 : color;

            buildElevation(builder, {
                base,
                w: span,
                x,
                width: dim,
                h,
                height: 1.817,
                color: paint,
                seed: i * 0.1437 + k * 0.24158 + w * 0.1961,
                kind: wallStyle.porcelain,
                tile: finishWall,
            });

            if (!dim) {
                continue;
            }

            level(153);
            box(metal, edge, x, base + 0.707, 0.091, width + 0.139, 0.096, 0.222, 0, 0.069);
            box(metal, 0xf1_ed_df, x, base + 2.081, 0.039, width - 0.085, 0.073, 0.047);
            level();
        }

        if (door) {
            builder.pose(x, 0, 0, 0, () => lobby(builder));
        }

        left = right;
    }

    for (const s of [-1, 1]) {
        buildRainPipe(builder, s * (w * 0.5 - 0.174), top, 0.141);
    }

    if (exit) {
        fireEscape(builder);
    }
};

const hip = (builder, x, z, w, d) => {
    builder.pose(x, 0, z, 0, () =>
        buildHippedRoof(builder, w, d, top, {
            hip: 3.88,
            lift: 1.154,
            guards: false,
            tint: 0xb1_b5_b3,
            flues: 1,
            flue: 0x91_8f_8a,
        }),
    );
};

export const buildSadovaya5APreschool = builder => {
    const x = 17.709;
    const d = 10.209;

    const span = (u, v, a, width, list, doors = [], stair = false) => {
        builder.pose(u, 0, v, a, () => glazing(builder, width, list, doors, stair));
    };

    span(
        -x,
        0,
        PI * 0.5,
        2 * d,
        [
            [-5.673, 2.982],
            [-3.083, 1.484],
            [-0.65, 1.381],
            [1.82, 1.387],
            [5.452, 0],
            [d, 0],
        ],
        [1],
        true,
    );

    span(
        x,
        0,
        -PI * 0.5,
        2 * d,
        [
            [-6.65, 2.719],
            [-4.873, 1.385],
            [-2.462, 1.463],
            [1.844, 2.928],
            [5.677, 2.689],
            [d, 2.749],
        ],
        [2],
    );

    const strip = [];

    for (let i = 0; i < 13; i++) {
        strip.push([
            x * ((2 * (i + 1)) / 13 - 1),
            i === 0 || i === 12 || i === 2 || i === 10 ? 2.176 : 1.461,
        ]);
    }

    span(0, -d, PI, 2 * x, strip, [2, 6, 10]);

    const flat = (flatX, z, a, w, n, width) =>
        span(
            flatX,
            z,
            a,
            w,
            Array.from({length: n}, (_, i) => [w * ((i + 1) / n - 0.5), width]),
        );

    flat(-11.838, d, 0, 11.742, 3, 2.523);
    flat(0.821, 1.72, 0, 13.575, 5, 1.476);
    flat(12.654, d, 0, 10.11, 3, 2.555);
    flat(-5.967, 5.964, -PI * 0.5, 8.489, 3, 1.582);
    flat(7.609, 5.964, PI * 0.5, 8.489, 3, 1.57);
    hip(builder, 0, -4.245, x * 2, 11.932);
    hip(builder, -11.838, 5.965, 11.742, 8.49);
    hip(builder, 12.654, 5.965, 10.11, 8.49);
    buildSadovayaPreschoolYard(builder);
};
