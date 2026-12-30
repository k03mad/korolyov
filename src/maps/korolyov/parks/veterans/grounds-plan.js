import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const veteransAxis = {x: -3541.585, z: -756.445, a: -0.94543194072};

export const veteransGardenFlowerRows = [
    [-56.48, -38.16],
    [-34.82, -17.29],
    [-14.012, 3.396],
    [6.792, 24.487],
    [28.116, 45.83],
];

export const veteransGardenLampOffsets = [-51.2, -28.3, -4.76, 18.418, 42.331, 54.713];

const rightBank = [
    [69.822, 18.614],
    [48.291, 32.561],
    [24.372, 48.301],
    [3.228, 62.01],
    [-27.963, 82.453],
];

// retain the measured diagonal to the court, taking both routes round the flower beds
export const prepareVeteransGardenWalkways = sides => {
    sides[708][1].splice(6, 0, -35_065, -7984, -35_727, -7067);
    sides[716][1].splice(-2, 2, -34_574, -6635);
};

export const prepareVeteransGardenGrounds = (data, {estate, tiles, path, block, glow, hedge}) => {
    const area = estate(veteransAxis);
    const {f, tree, bench, plantedBed, railing} = area;
    data.veterans = f;
    const {PI} = Math;
    const walk = createPromenadeLayout(data, 42_566);

    const pave = (x, z, u, v, tone = 2, y = -0.016) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            tone,
            y,
        );

    pave(-62.308, -5.684, 58.951, 5.685, 2);
    path(f, -59.561, -3.91, 56.681, -3.91, 3.133, 2);
    path(f, -60.841, 3.972, 57.782, 3.961, 3.134, 2);
    path(f, -60.226, -3.91, -64.75, 0, 2.822, 2);
    path(f, 56.131, -3.91, 61.592, 0, 2.823, 2);

    for (const u of [-59.862, -36.49, -15.65, 5.094, 26.301, 49.197]) {
        path(f, u, -4.064, u, 4.117, 2.038, 2);
    }

    for (const [x, u] of veteransGardenFlowerRows) {
        block(f, (x + u) * 0.5, 0, u - x, 4.562, 0.236, 'rail');
    }

    for (const s of [-1, 1]) {
        walk(f, -56.81, s * 3.914, 51.962, s * 3.914, 6, 0.018);

        for (const x of [-47.453, -29.838, -8.818, 12.363, 32.918, 48.446]) {
            bench(x, s * 6.124, s < 0 ? 0 : PI);
            pave(x - 1.773, s < 0 ? -6.878 : 5.597, x + 1.706, s < 0 ? -5.597 : 6.855);
        }
    }

    for (const [i, x] of veteransGardenLampOffsets.entries()) {
        const z = i % 2 ? 7.163 : -7.221;
        block(f, x, z, 0.183, 0.182, 5.476, 'rail');
        glow(f, x, z, 5.347, 0xff_eb_c6);
    }

    // a narrow cross alley and a low metal footbridge connect the parallel asphalt walk
    path(f, 5.119, 5.118, 24.291, 43.663, 2.327, 3);

    tiles(
        f,
        [
            [4.076, 5.638],
            [6.162, 4.598],
            [25.334, 43.143],
            [23.248, 44.183],
        ],
        'asphalt',
        -0.021,
    );

    for (const s of [-1, 1]) {
        block(f, 19.077 - 1.09 * s, 33.178 + 0.542 * s, 4.412, 0.104, 1.018, 'rail', 1.109);
    }

    path(f, 5.118, -5.061, 4.632, -31.814, 2.19, 2);
    walk(f, 6.167, 7.356, 23.684, 42.129, 3);
    walk(f, 5.089, -6.526, 4.709, -30.976, 2);
    path(f, -35.961, 4.934, -49.183, 29.247, 1.832);
    path(f, -49.143, 29.247, -28.882, 79.419, 1.564);
    path(f, -36.539, -4.577, -37.778, -37.729, 2.047);
    path(f, -37.267, -23.831, -30.734, -23.82, 1.966);

    for (const [i, [x, z]] of rightBank.entries()) {
        if (!i) {
            continue;
        }

        const [u, v] = rightBank[i - 1];

        if (i === 2) {
            railing(u, v, 27.13, 46.533, 0x35_31_2d, 1.372, 13);
            railing(22.313, 49.683, 5.459, 60.653, 0x35_31_2d, 1.372, 13);
        } else if (i !== 3) {
            railing(u, v, x, z, 0x35_31_2d, 1.372, 13);
        }
    }

    // playground on the Kominterna side and a white retaining wall around the old birches
    pave(-31.367, -28.038, 1.683, -8.346, 2, -0.019);

    for (const [x, z, u, v] of [
        [-31.318, -27.936, -31.318, -25.464],
        [-31.318, -22.466, -31.318, -8.419],
        [-31.318, -8.419, -18.342, -8.419],
        [-15.581, -8.419, 1.449, -8.419],
        [1.449, -8.419, 1.449, -16.9],
        [1.449, -19.374, 1.449, -27.942],
        [1.449, -27.942, -31.318, -27.942],
    ]) {
        railing(x, z, u, v, 0x84_92_8d, 0.794, 13);
    }

    path(f, -16.934, -4.61, -16.897, -10.751, 1.87, 2);
    path(f, 0.242, -18.321, 5.17, -18.297, 1.907);

    for (const [x, z, w, d, h] of [
        [-13.683, -18.198, 5.677, 4.716, 4.694],
        [-12.47, -14.79, 1.701, 3.719, 1.96],
        [-9.321, -12.792, 3.423, 1.316, 1.119],
        [-18.665, -17.384, 5.718, 1.691, 1.823],
        [-24.049, -18.616, 3.825, 2.55, 2.319],
        [-3.631, -18.26, 4.512, 1.392, 2.171],
        [-4.364, -11.699, 2.215, 2.218, 1.169],
        [12.818, -19.477, 12.628, 0.418, 0.819],
        [18.91, -16.476, 0.416, 6.441, 0.792],
        [10.938, -13.354, 3.764, 0.44, 0.73],
    ]) {
        block(f, x, z, w, d, h);
    }

    for (const x of [-26.2, -6.74]) {
        bench(x, -26.441);
    }

    hedge(f, 7.484, -27.1, 18.598, -26.441, 0.51, 11);
    hedge(f, 19.671, -26.428, 28.093, -25.871, 0.495, 11);
    hedge(f, 28.179, -25.887, 28.158, -20.785, 0.491, 11);

    for (const [x, z, h] of [
        [9.218, -16.571, 16.817],
        [15.244, -15.774, 15.863],
        [8.679, -22.394, 13.821],
        [20.534, -12.355, 11.337],
        [26.219, -14.643, 12.426],
        [31.991, -21.327, 14.745],
    ]) {
        tree(x, z, h, x < 19 ? 6 : 4, true, true);
    }

    for (let j = 0; j < 16; j++) {
        const u = -58.287 + j * 7.434;

        tree(
            u,
            8.874 + 1.473 * Math.cos(u),
            12.744 + 2.644 * Math.sin(j),
            j % 3 === 0 ? 6 : 0,
            true,
            true,
        );

        if (u < -32.881 || u > 5.947) {
            tree(
                u + 0.049,
                -9.244 + 1.144 * Math.cos(u),
                13.463 + 2.937 * Math.cos(j),
                j % 4 === 0 ? 4 : 0,
                true,
                true,
            );
        }

        if (j % 2 === 0) {
            plantedBed(u + 1.537, 10.233, 1.133);
        }

        if (u < -32.881 || u > 5.947) {
            plantedBed(u + 1.481, -9.863, 0.943);
        }
    }

    // whitewashed bases and the denser canopy along the drainage hollow
    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 13; j++) {
            const u = -67.317 + j * 9.996 + 2.794 * Math.cos(i + 1.375 * j);
            const v = 16.247 + i * 8.599 + 3.379 * Math.sin(i + 3.454 * j);

            if (v > 67.514 - u * 0.66 || v > 38.384 + (u + 72) * 1.524 || (u < -59 && v > 25)) {
                continue;
            }

            if (Math.abs(u - 5.213 - 0.498 * (v - 5.293)) < 3.356) {
                continue;
            }

            tree(u, v, 14.517 + 3.668 * Math.sin(1.134 * i + u), j % 3 === 1 ? 6 : 0, true, true);
        }
    }

    for (let i = 0; i < 8; i++) {
        const u = -26.211 + 5.293 * i;

        tree(
            u,
            14.861 + 8.432 * Math.sin(1.37 * i),
            14.136 + 3.287 * Math.cos(i),
            i % 4 === 0 ? 6 : 0,
            true,
            true,
        );

        tree(
            -57.277 + 3.073 * i,
            -13.737 - 5.31 * (i % 3),
            15.136 + 1.374 * Math.cos(i),
            0,
            true,
            true,
        );

        tree(-25.166 + 7.631 * i, -30.469 + 0.434 * i, 15.478 + 2.335 * Math.sin(i), 0, true, true);
    }

    // small tree island opposite the main path, between the two crossings
    for (const [u, v, h] of [
        [98.6, -17.382, 11.762],
        [118.544, -20.137, 12.186],
        [97.623, -7.552, 9.441],
        [108.563, -11.535, 11.473],
    ]) {
        tree(u, v, h, 0, true, true);
        plantedBed(u + 2.224, v + 0.772, 1.041);
    }
};
