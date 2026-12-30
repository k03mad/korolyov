import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const used = slots => Array.from(slots, c => c === '1');
const rail = 0x46_58_4b;

const octoberCorner = (cityData, parts, id) => {
    const {estate, block, glow, pave, path, hedge, tiles} = parts;
    const {f: frame, tree, plantedBed, bench, railing} = estate(id);
    const left = id === 2417;

    const r = left ? 29.046 : 28.653,
        s = left ? -1 : 1;

    const z = left ? 16.989 : 16.361;
    const back = left ? -16.986 : -16.351;

    const mid = left ? 3.808 : 2.949,
        short = left ? -3.051 : -4.671;

    const u = left ? -15.013 : -15.336,
        v = left ? 14.513 : 13.961;

    addBuildingVolumes(cityData.architecture[id], frame, [
        [-r, left ? back : short, u, z, 17.607],
        [u, mid, v, z, 17.607],
        [v, left ? short : back, r, z, 17.607],
    ]);

    for (const [x, a, k] of [
        [left ? -13.313 : -4.983, z, 0],
        [left ? 13.313 : 14.95, z, 0],
        [s * r, (back + z) * 0.5 - (s * (z - back)) / 13, -s * PI * 0.5],
    ]) {
        const g = parts.frame(...frame.at(x, a), frame.a + k);
        block(g, 0, 1.329, 2.612, 2.47, 0.774);
        glow(g, 0, 1.027, 3.717);

        tiles(
            g,
            [
                [-1.88, 0.141],
                [1.889, 0.141],
                [1.891, k ? 8.146 : 4.973],
                [-1.834, k ? 8.146 : 4.973],
            ],
            4,
        );
    }

    path(frame, -26.173, z + 3.517, 26.542, z + 3.516, 1.781);
    path(frame, s * (r + 4.021), back + 1.317, s * (r + 4.067), z + 3.235, 1.791);
    const stairs = left ? -4.674 : 3.774;
    block(frame, stairs, mid - 1.026, 2.622, 2.178, 0.55);
    glow(frame, stairs, mid - 0.774, 3.041);
    path(frame, stairs, mid - 2.468, stairs, -6.692, 2.661, 1);
    const split = left ? u : v;
    const at = (back + mid) * 0.5 - s * (mid - back) * 0.25;
    block(frame, split - s * 1.226, at, 2.248, 2.696, 0.483);
    glow(frame, split - s * 0.995, at, 3.089);
    path(frame, split - s * 2.734, at, split - s * 5.149, at, 2.932);
    path(frame, split - s * 5.149, at, split - s * 5.186, -17.953, 2.221);

    const bays = left
        ? [
              [-31, -15.41],
              [-10.945, 10.473],
              [15.48, 30.618],
          ]
        : [
              [-30.729, -7.321],
              [-2.72, 12.266],
              [17.314, 31.456],
          ];

    for (const [lo, hi] of bays) {
        const y = z + (left ? 2.611 : 3.848);
        hedge(frame, lo, y, hi, y, 0.851, 11);
        const n = Math.max(2, Math.round((hi - lo) / 5.974));

        for (let i = 0; i < n; i++) {
            const x = lo + ((hi - lo) * (i + 0.5)) / n;
            plantedBed(x + 0.793, y - 0.957, 0.938, i % 3 ? 2 : 1);

            if (i % 3 !== 1) {
                tree(x, y - 0.477, 11.256 + 2.641 * Math.cos(i + lo), i % 4 ? 7 : 0, true);
            }
        }
    }

    for (const [a, b] of [
        [back - 1.173, -6.377],
        [0.844, z + 2.17],
    ]) {
        const x = s * (r + 5.312);
        railing(x, a, x, b, rail, 0.661);
        hedge(frame, x - 0.367 * s, a, x - 0.367 * s, b, 0.711, 11);

        for (let y = a + 2.781; y < b; y += 5.92) {
            tree(x - s * 2.531, y, 10.44 + 2.137 * Math.sin(y), y < 0 ? 6 : 1, true);
        }
    }

    bench(s * (r + 2.306), 8.198, -s * PI * 0.5);

    for (const x of [-12.18, -9.41, 8.767, 12.245]) {
        if (x * s > 0) {
            continue;
        }

        tree(x, -2.433, 9.662 + 0.31 * Math.cos(x), Math.abs(x) > 11 ? 6 : 0, true);

        for (let i = 0; i < 3; i++) {
            plantedBed(x - 0.8 + i, 0.45, 0.79, i === 1 ? 0 : 1);
        }
    }

    pave(frame, -6.728, -3.982, 6.422, mid - 0.166, 7);
};

const classicYard = (cityData, parts, id, walk) => {
    const {estate, block, glow, path, hedge, tiles} = parts;
    const {f, tree, plantedBed, bench, railing} = estate(id);
    const k = id === 2418;
    const west = k ? -12.983 : -12.791;
    const east = k ? -12.631 : west;
    const target = k ? -6.607 : west;
    const outline = k ? 13.895 : 17.626;
    const h = 17.626;

    addBuildingVolumes(cityData.architecture[id], f, [
        [-53.04, west, -40.291, 10.794, outline],
        [-40.291, west, -16.893, 1.774, h],
        [-16.893, west, -12.918, 7.416, h],
        [-12.918, target, 15.731, 7.416, h],
        [15.731, east, 17.149, 7.416, h],
        [17.149, east, 39.727, 3.416, h],
        [39.727, east, 53.01, 12.876, outline],
    ]);

    const street = k ? -21.083 : -16.747;
    const inside = k ? 13.616 : 15.677;
    const entries = k ? [-5.74, 8.49] : [-9.158, 9.158];

    for (const x of entries) {
        const width = k ? 2.457 : 2.879;
        block(f, x, target - 0.898, width, k ? 1.582 : 2.186, 0.541);
        glow(f, x, target - 1.179, k ? 2.81 : 3.071);
        path(f, x, target - (k ? 2.081 : 2.523), x + (k ? -0.077 : 0.024), street, 2.586, 1);
    }

    if (k) {
        tiles(
            f,
            [
                [-12.114, -10.719],
                [14.958, -10.712],
                [14.973, -6.573],
                [-12.111, -6.597],
            ],
            4,
        );

        for (const seed of [-10.034, -1.876, 2.731, 12.092]) {
            plantedBed(seed, -12.976, 0.896, seed > 0 ? 0 : 1);
            plantedBed(seed - 1.115, -13.328, 1.056, 2);

            if (seed > 10 || seed < -9) {
                tree(seed, -15.372, 12.886, 6, true, true);
            }
        }

        bench(2.871, -11.177, PI);

        for (const [x, u] of [
            [-50.71, -16.472],
            [-11.313, -7.621],
            [-4.076, 6.43],
            [10.244, 15.133],
            [17.977, 49.94],
        ]) {
            const z = x < 0 ? -18.985 : -18.345;
            railing(x, z, u, z + 0.072, rail, 0.653);
            hedge(f, x, z + 0.533, u, z + 0.607, 0.695, 11);
        }
    }

    for (const s of sides) {
        const x = 53.014 * s;
        const q = s < 0 ? (10.793 + west) * 0.5 : (12.876 + east) * 0.5;
        block(f, x + s * 1.047, q, 2.242, 2.914, 0.626);
        glow(f, x + s * 1.021, q, 3.211);
        path(f, x + s * 2.564, q, x + s * 6.448, q, 2.538);
        block(f, x - s * 6.505, s < 0 ? 11.27 : 13.387, 4.049, 1.578, outline);
        const end = s < 0 ? -28.572 : 28.438;
        const corner = s < 0 ? 1.757 : 3.39;

        for (const [classicYardX, z] of [
            [end, corner],
            [s * 9.284 + 0.137, 7.418],
        ]) {
            block(f, classicYardX, z + 1.019, 2.666, 2.239, 0.516);
            glow(f, classicYardX, z + 1.111, 3.145);
            path(f, classicYardX, z + 2.519, classicYardX + 0.128, inside + 0.333, 2.461);
        }

        for (const [start, stop] of [
            [18.332, 25.721],
            [30.592, 38.311],
        ]) {
            const y = s === 1 ? 6.346 : 4.816;
            hedge(f, start * s, y, stop * s, y, 0.622, 11);

            for (let j = 0; j < 3; j++) {
                plantedBed((start + 1.159 + j * 2.097) * s, y - 0.913, 0.712, j % 2 ? 2 : 1);
            }

            bench(0.5 * (start + stop) * s, y + 1.237);
            const u = (start + 1.234) * s;
            tree(u, y + 4.735, 8.876 + 2.424 * Math.cos(u), start > 25 ? 0 : 6, true);
        }

        for (let i = 0; i < 5; i++) {
            const u = (16.647 + i * 7.327) * s;

            if (k) {
                tree(
                    u,
                    -16.131 + Math.cos(i) * 0.858,
                    14.847 + 2.668 * Math.sin(i),
                    i % 3 ? 7 : 0,
                    true,
                    true,
                );
            }

            plantedBed(u + 0.543, -14.126, 1.17, i % 3 ? 0 : 2);
            plantedBed(u - 0.632, -14.144, 0.932, i % 3 ? 1 : 0);
        }

        for (let j = 0; j < 4; j++) {
            plantedBed(s * (1.275 + j * 1.683), 10.193, 0.728, j % 2);
        }
    }

    path(f, -39.488, inside, 38.611, inside + 0.386, 1.81);
    walk(f, -38.189, inside, 37.79, inside + 0.374, 4, -0.038);
    walk(f, -7.616, 10.346, 8.29, 10.36, 1);

    if (k) {
        walk(f, 14.346, -8.174, -10.739, -8.435, 2, -0.024);
    }
};

export const prepareOktyabrskayaFoundersQuarter = (data, parts) => {
    const {estate, pad, lot, path, hedge, glow} = parts;
    const walk = createPromenadeLayout(data, 391_725);

    for (const id of [2417, 2072]) {
        octoberCorner(data, parts, id);
    }

    for (const id of [2418, 2455]) {
        classicYard(data, parts, id, walk);
    }

    const {f, tree, plantedBed, bench} = estate(2416);

    // head-in parking only on the school side of the loop, away from the three raised bays
    for (const [x, z, row] of [
        [-61.806, -30.848, '1001011'],
        [-61.712, -68.37, '011101011'],
        [-61.4, -103.345, '10111011'],
        [66.856, -31.207, '1011001'],
        [66.723, -65.427, '111010101'],
        [66.534, -99.571, '1101101'],
    ]) {
        lot(f, x, z);
        pad(f, x, z, x < 0 ? PI * 0.5 - 0.006 : -PI * 0.5 + 0.003, used(row), 2.749);
    }

    for (const s of sides) {
        const x = s < 0 ? -55.724 : 59.983;
        path(f, x, -14.62, x + s * 0.327, -124.782, 2.151);
        walk(f, x, -16.029, x + s * 0.311, -123.864, 5);
        hedge(f, x + s * 1.68, -20.777, x + s * 1.743, -118.821, 0.682, 11);

        for (let i = 0; i < 15; i++) {
            const u = s * (50.612 + 2.6 * Math.sin(i * 1.377)),
                z = -16.337 - i * 7.756;

            tree(u, z, 12.718 + 4.624 * Math.sin(i * 0.619), i % 3 ? 0 : 6, true);

            if (i % 3) {
                plantedBed(u + s * 1.674, z + 1.118, 1.353, i % 3 === 1 ? 2 : 0);
                tree(x + 3.198 * s, z + 1.729, 9.728 + 2.467 * Math.sin(i * 3), i % 4 ? 7 : 3);
            }

            if (i % 5 === 1) {
                bench(x - 1.391 * s, z, -s * PI * 0.5);
            }

            if (i % 4 === 0) {
                glow(f, x, z, 4.412);
            }
        }

        for (let i = 0; i < 5; i++) {
            tree(s * (48.179 + i * 3.794), -2.346, 10.173 + 2.647 * Math.cos(i), 6, true);
        }
    }
};
