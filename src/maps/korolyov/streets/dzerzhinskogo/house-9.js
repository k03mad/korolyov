import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {archedCap} from '../../../../city/architecture/post-office-entrance.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {masonryStairs, tracedWalls} from '../../buildings/facades/civic-facades.js';
import {westCourtOrigin} from '../stroiteley/west-courts-plan.js';

import {directionPost, entranceAxis} from './house-9-plan.js';

const plaster = 0xd2_b8_8f;
const stone = 0xe9_e6_d9;
const iron = 0x44_40_39;
const zinc = 0x99_9e_9d;
const clay = 0xa7_58_3f;
const buff = 0xcc_ba_9f;
const eaves = 15.936;

const buildWestEntrance = builder => {
    const {box, metal, matte, glass, concrete, rod, level} = builder;
    masonryStairs(builder, 0, 0.577, 0, 4, 3.376);
    box(concrete, 0xa4_95_7f, 0, 2.079, 0.066, 3.114, 3.418, 0.246);
    box(matte, 0x4c_42_36, 0, 1.912, 0.214, 2.463, 2.751, 0.094);

    for (const dir of [-1, 1]) {
        const x = dir * 0.565;
        box(metal, 0x59_4a_3f, x, 1.866, 0.273, 1.079, 2.477, 0.083);
        box(glass, 0x33_44_47, x, 2.121, 0.328, 0.856, 1.437, 0.038);
        box(metal, 0xbc_b6_a9, dir * 0.154, 1.548, 0.397, 0.046, 0.487, 0.074);
        box(matte, 0xc0_ab_8c, dir * 1.48, 2.197, 0.207, 0.261, 3.768, 0.296);
        box(metal, iron, dir * 1.486, 1.928, 1.584, 0.076, 2.746, 0.072);
        rod(metal, iron, [dir * 1.486, 2.533, 1.58], [dir * 1.486, 3.293, 0.899], 0.057);
        rod(metal, iron, [dir * 1.502, 1.487, 1.598], [dir * 1.502, 1.041, 2.564], 0.063);
        box(metal, iron, dir * 1.502, 0.614, 2.535, 0.06, 0.974, 0.061);
    }

    archedCap(builder, 0, 0.067, 3.57, 3.281, 2.121, 0x56_49_45, 0.39);

    for (const [w, y] of [
        [3.178, 3.879],
        [3.327, 4.117],
        [3.549, 4.316],
    ]) {
        box(matte, 0xb7_a2_83, 0, y, 0.178, w, 0.22, 0.313);
    }

    box(metal, 0x88_83_78, 0, 4.468, 0.223, 3.639, 0.092, 0.507);

    // в арочном окне над дверью переплёт занимает только нижнюю фрамугу
    const light = 0x40_50_52;
    const r = 1.367;
    box(glass, light, 0, 4.884, 0.092, r * 2, 0.761, 0.094);

    arch(builder, 0, 5.25, 0.264, r, 0.158, {
        rise: 1.591,
        fill: light,
        rim: 0xc9_b5_96,
        width: 0.129,
        top: 0,
        underside: 0x96_85_6d,
    });

    for (const x of [-r, -0.45, 0.45, r]) {
        box(metal, stone, x, 4.922, 0.184, 0.083, 0.762, 0.078);
    }

    for (const y of [4.579, 5.189]) {
        box(metal, stone, 0, y, 0.178, r * 2, 0.093, 0.098);
    }

    level(128);

    for (const dir of [-1, 1]) {
        box(matte, 0xc3_ae_8d, dir * 1.431, 4.859, 0.191, 0.121, 0.786, 0.165);
        box(metal, zinc, dir * 1.682, 3.048, 0.368, 0.195, 0.119, 0.302);
    }

    level();
};

const buildFront = (builder, w) => {
    const {box, matte, metal, level} = builder;
    const span = 4.186;
    const left = entranceAxis - span * 0.5;
    const right = entranceAxis + span * 0.5;

    const opening = (a, b, n, rows = 4, base = 0.557) => {
        buildElevation(builder, {
            x: (a + b) * 0.5,
            w: b - a,
            base,
            n,
            rows,
            h: 3.691,
            width: 1.638,
            height: 2.108,
            tile: wallFinish.stucco,
            kind: wallStyle.transom,
            color: plaster,
            seed: 0.828,
        });
    };

    opening(-w / 2, left, 12);
    opening(right, w / 2, 1);
    opening(left, right, 1, 2, 7.939);
    builder.pose(entranceAxis, 0, 0, 0, () => buildWestEntrance(builder));

    box(matte, 0x92_9e_9c, 0, 7.974, 0.031, w, 0.728, 0.136);

    for (const [h, y, d] of [
        [0.071, 4.128, 0.097],
        [0.107, 7.484, 0.207],
        [0.147, 7.618, 0.291],
        [0.132, 8.34, 0.202],
        [0.082, 8.456, 0.289],
    ]) {
        box(matte, y < 5 ? 0xb7_9e_7f : stone, 0, y, 0.038, w + 0.138, h, d);
    }

    level(271);

    for (const i of [1, 4, 7, 10]) {
        const x = -w / 2 + ((i + 0.5) * (left + w / 2)) / 12;

        for (const s of [-1, 1]) {
            box(matte, stone, x + s * 1.014, 9.338, 0.061, 0.322, 3.513, 0.213);
            box(matte, stone, x + s * 1.014, 7.482, 0.152, 0.526, 0.186, 0.323);
            box(matte, 0xcf_ca_b8, x + s * 1.014, 7.333, 0.1, 0.381, 0.125, 0.228);
        }

        box(matte, stone, x, 11.021, 0.116, 2.44, 0.3, 0.27);
        box(metal, zinc, x, 11.229, 0.153, 2.632, 0.126, 0.465);
        const point = [x, 11.981, 0.177];

        for (const s of [-1, 1]) {
            builder.rod(matte, stone, [x + s * 1.273, 11.315, 0.172], point, 0.181, 0.178);
        }
    }

    level();

    for (const x of [-w * 0.5 + 0.294, -12.086, 2.837, left - 0.058, w * 0.5 - 0.373]) {
        buildRainPipe(builder, x, 15.863, 0.279);
    }
};

const buildBrickSide = (builder, i, w) => {
    const {box, brick, metal, level} = builder;
    const n = [7, 4, 2, 1, 1, 3, 2, 7, 3, 4, 8][i];
    const end = i === 0 || i === 10;
    const width = i === 4 ? 0 : Math.min(1.562, w / n - 1.12);

    const facade = {
        w,
        n,
        width,
        h: 3.691,
        height: 2.039,
        kind: wallStyle.transom,
        seed: 0.381 + i * 0.037,
    };

    buildElevation(builder, {
        ...facade,
        base: 0.557,
        rows: 3,
        tile: wallFinish.silicate,
        color: buff,
    });

    buildElevation(builder, {
        ...facade,
        base: 11.63,
        height: 1.937,
        tile: wallFinish.brick,
        color: clay,
    });

    for (const y of [7.346, 8.077, 11.532, 14.995]) {
        box(brick, clay, 0, y, 0.029, w + 0.097, 0.112, 0.145);
        box(brick, 0x89_48_37, 0, y - 0.099, 0.057, w + 0.168, 0.084, 0.181);
    }

    level(155);

    const openings = width > 0 ? n : 0;

    for (let k = 0; k < openings; k++) {
        const x = ((k + 0.5) / n - 0.5) * w;

        for (let j = 0; j < 4; j++) {
            const y = j * 3.691;
            box(metal, zinc, x, 1.358 + y, 0.094, width + 0.152, 0.067, 0.244);

            box(
                brick,
                j === 3 ? 0xb7_7a_5b : 0xc5_b2_99,
                x,
                3.511 + y,
                0.036,
                width + 0.17,
                0.18,
                0.119,
            );
        }

        if (end && k % 2 === 0) {
            box(brick, clay, x, 11.263, 0.048, width + 0.377, 0.151, 0.18);
        }
    }

    level();

    if (w > 10) {
        buildRainPipe(builder, w * 0.5 - 0.315, 15.824, 0.221);
    }

    if (end) {
        buildRainPipe(builder, -w * 0.5 + (3 * w) / n, 15.882, 0.204);
    }
};

// общая линия конька и две вальмы над крыльями разной глубины
const buildRoof = builder => {
    const {box, metal, rod, skin, level} = builder;
    const north = [21.216, 17.584, -8.283];
    const shortWing = [20.337, 17.327, 4.403];
    const middle = [3.873, 17.584, -8.283];
    const south = [-20.888, 17.584, -8.283];
    const longWing = [-20.888, 17.534, 8.746];

    const rim = [
        [27.427, -15.095, north],
        [27.427, 10.149, shortWing],
        [11.643, 10.149, shortWing],
        [11.643, 1.294, shortWing],
        [18.166, 1.294, north],
        [18.166, -3.709, north],
        [8.606, -3.709, middle],
        [8.606, 4.022, middle],
        [-14.886, 4.022, south],
        [-14.886, 15.083, longWing],
        [-27.449, 15.083, longWing],
        [-27.449, -15.095, south],
    ];

    for (const [i, [x, z, peak]] of rim.entries()) {
        const [u, v, next] = rim[(i + 1) % rim.length];

        const from = [x, 16.046, z],
            to = [u, 16.046, v];

        skin(metal, i % 2 === 0 ? 0x89_91_97 : 0x93_9a_9e, [
            [to, from],
            [next, peak],
        ]);

        rod(metal, 0x55_59_5a, from, to, 0.154, 0.164);
        rod(metal, zinc, from, peak, 0.097, 0.108);
        level(251);
        const count = Math.floor(Math.hypot(u - x, v - z) / 1.238);

        for (let j = 1; j < count; j++) {
            const t = j / count;
            const beam = peak.map((c, k) => c + (next[k] - c) * t);
            beam[1] += 0.043;
            rod(metal, 0x79_82_87, [x + (u - x) * t, 16.075, z + (v - z) * t], beam, 0.029, 0.041);
        }

        level();
    }

    for (const [a, b] of [
        [north, shortWing],
        [north, south],
        [south, longWing],
    ]) {
        rod(metal, 0xaf_b4_b6, a, b, 0.179, 0.197);
    }

    for (const [x, z] of [
        [-20.57, 5.48],
        [-15.72, -9.327],
        [-8.37, -4.706],
        [-6.143, -4.706],
        [3.17, -10.329],
        [13.17, -10.622],
        [20.373, 1.887],
    ]) {
        box(builder.concrete, 0xa9_a6_9d, x, 17.342, z, 0.842, 1.628, 0.841);
        box(metal, iron, x, 18.188, z, 0.677, 0.28, 0.708);
        box(metal, zinc, x, 18.379, z, 1.045, 0.158, 1.017);
    }
};

const buildDzerzhinskogo9 = (builder, building) => {
    const {box, metal, concrete, matte} = builder;

    tracedWalls(
        builder,
        building,
        eaves,
        buff,
        (i, w, y) => {
            const front = i === 11;
            box(concrete, 0x86_7c_71, 0, (y + 0.086) * 0.5, 0.023, w + 0.056, 1.043 - y, 0.103);
            box(metal, zinc, 0, 0.632, 0.109, w + 0.129, 0.066, 0.284);

            if (front) {
                buildFront(builder, w);
            } else {
                buildBrickSide(builder, i, w);
            }

            for (const [h, depth, tint] of [
                [15.356, 0.166, front ? plaster : clay],
                [15.562, 0.357, front ? stone : 0x94_4a_33],
                [15.773, 0.527, front ? stone : 0xb8_6d_52],
                [15.916, 0.723, 0x69_68_61],
            ]) {
                box(matte, tint, 0, h, 0.027, w + depth, 0.229, depth);
            }
        },
        0x69_6d_71,
    );

    buildRoof(builder);
};

const buildBolshevoPointer = builder => {
    const {box, metal, matte, panel, letters, level, rod} = builder;

    for (const dir of [-1, 1]) {
        const x = dir * 0.786;
        rod(metal, 0xd4_d4_cc, [x, -0.196, 0.041], [x - 0.041, 3.535, 0], 0.083, 0.081);

        for (const y of [2.936, 3.302]) {
            box(metal, iron, x, y, -0.031, 0.159, 0.052, 0.058);
        }
    }

    box(metal, 0x92_94_93, 0, 3.131, 0.067, 2.185, 0.728, 0.081);
    box(matte, 0xf6_f5_ea, 0, 3.131, 0.117, 2.151, 0.696, 0.036);
    level(139);
    const ink = 0x22_27_2b;

    for (const dir of [-1, 1]) {
        box(matte, ink, dir * 1.028, 3.131, 0.138, 0.017, 0.602, 0.018);
        box(matte, ink, 0, 3.131 + dir * 0.301, 0.138, 2.064, 0.017, 0.018);
    }

    panel(letters('ст. БОЛШЕВО'), ink, 0.088, 3.249, 0.155, 1.228, 0.193);
    panel(letters('пр-т КОРОЛЕВА'), ink, 0.18, 3.021, 0.155, 1.407, 0.193);
    box(matte, ink, -0.726, 3.137, 0.157, 0.221, 0.106, 0.034);

    builder.skin(matte, ink, [
        [
            [-0.933, 3.137, 0.175],
            [-0.766, 2.968, 0.175],
        ],
        [
            [-0.933, 3.137, 0.175],
            [-0.766, 3.306, 0.175],
        ],
    ]);

    level();
};

export const registerDzerzhinskogoCorner = (block, site, frame) => {
    block(5609, buildDzerzhinskogo9, 0, 1458);
    const f = frame(...westCourtOrigin);
    site(frame(...f.at(...directionPost), f.a + 0.086), buildBolshevoPointer, 278, 2.7);
};
