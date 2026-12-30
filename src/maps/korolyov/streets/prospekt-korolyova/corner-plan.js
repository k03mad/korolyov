import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const {PI} = Math;

const innerStreet = (cityData, {estate, apron, glow, path, block, pad, entry}) => {
    const b = cityData.architecture[2670];
    const {f, tree, plantedBed, bench, railing} = estate(b);
    const walk = createPromenadeLayout(cityData, 152_736);

    const d = b.l * 0.5,
        dx = b.w / 3;

    for (let i = -1; i <= 1; i++) {
        const u = i * dx;
        block(f, u, -d - 0.203, 10.48, 0.407, 4.14);
        block(f, u + 0.81, -d - 1.446, 4.653, 2.823, 1.193);
        block(f, u, -d - 3.553, 2.849, 1.584, 0.874);
        block(f, u - 4.418, -d - 0.249, 1.389, 0.498, 2.451);
        glow(f, u, -d - 1.828, 3.319, 0xff_db_ac);
        apron(f, u - 5.927, -18.635, u + 6.199, -d + 0.149);
        bench(u + 4.614, -13.328, PI);

        for (const s of [-1, 1]) {
            const x = u + 8.336 * s;

            for (let j = 0; j < 4; j++) {
                plantedBed(x + s * 0.846 * j, -11.378 + 0.315 * Math.cos(j), 0.922, 2);
            }

            if (s > 0 && i !== 1) {
                continue;
            }

            tree(x, -12.036, 5.043, 4);
            tree(x + s * 2.351, -12.72, 5.862, 4);
        }
    }

    path(f, -43.27, -14.53, 43.864, -14.528, 1.609);
    walk(f, -32, -14.529, 32, -14.528, 2);
    block(f, 0, d + 1.191, b.w - 3.353, 2.527, 1.45);

    for (const i of [3, 10, 15, 19]) {
        const x = ((i - 11.5) * b.w) / 24;
        block(f, x, d + 3.474, 2.996, 1.948, 0.888);
        glow(f, x, d + 1.495, 3.39, 0xff_e6_bd);
        apron(f, x - 2.167, d + 2.457, x + 2.141, 17.716);
    }

    path(f, -49.866, 13.859, 48.69, 13.859, 1.831);
    walk(f, -40.634, 13.858, 39.113, 13.858, 2);

    for (let i = -4; i <= 4; i++) {
        const x = i * 8.351 - 3.094;

        if ([3, 10, 15, 19].some(v => Math.abs(x - ((v - 11.5) * b.w) / 24) < 3.413)) {
            continue;
        }

        for (let j = -1; j < 2; j++) {
            plantedBed(x + j * 1.151, 12.068, 0.796, j === 1 ? 1 : 0);
        }
    }

    path(f, -47.671, -19.873, -47.672, 19.71, 1.882);
    path(f, 45.661, -19.847, 45.652, 19.713, 1.754);

    for (let i = 0; i < 5; i++) {
        const z = (i - 2) * 6.719;
        tree(-50.196, z, 9.544 + 3.331 * Math.sin(i), i % 2 ? 7 : 0);
        plantedBed(-49.507, z + 0.471, 0.849);
    }

    for (const [x, z, cars] of [
        [-25.722, 25.923, '101011'],
        [-2.694, 25.648, '10110110'],
        [22.268, 25.304, '011110'],
        [37.083, 25.091, '1011'],
    ]) {
        pad(
            f,
            x,
            z,
            PI - 0.0143,
            Array.from(cars, v => v === '1'),
        );
    }

    entry(854, 1, 164.31, 195.257);
    entry(854, 1, 216.491, 242.566);
    path(f, 9.917, 20.428, 10.22, 47.781, 2.104);
    path(f, -43.641, 21.322, -39.861, 52.286, 1.914);

    for (const x of [-35.29, -26.173, -18.715, -4.315, 3.535, 15.571, 26.236, 32.754, 40.298]) {
        const z = 35.172 + 3.379 * Math.sin(x * 3.455);
        let treeType;

        if (x < 0) {
            treeType = 6;
        } else {
            treeType = x > 30 ? 0 : 3;
        }

        tree(x, z, 10.537 + 2.736 * Math.cos(x), treeType);

        for (let i = 0; i < 4; i++) {
            plantedBed(x - 1.621 + i * 0.988, z - 2.214, 0.875 + i * 0.119, i % 3 === 0 ? 2 : 3);
        }

        if (x > 9 && x < 28) {
            tree(x + 0.913, z - 5.727, 6.118, 6);
        }
    }

    for (const x of [-14.905, 15.561]) {
        railing(x - 2.821, -13.053, x + 2.851, -13.053, 0x78_5f_51, 0.573);
        tree(x, -11.892, 8.514, 6);
    }
};

const businessCorner = ({estate, glow, pad, block, apron, entry}) => {
    const {f, tree, plantedBed, railing: rail} = estate(3110, -PI * 0.5);
    apron(f, -18.814, 13.416, 10.772, 19.584);
    apron(f, -17.438, -11.715, -13.02, 16.913);
    pad(f, -9.897, 16.535, 0, [true, true, false, true], 2.713);
    entry(1146, -1, 96.727, 124.124);
    block(f, 3.461, 15.148, 9.441, 3.144, 0.492);
    block(f, 3.461, 17.177, 8.631, 0.882, 0.34);

    for (const x of [-1.527, 8.409]) {
        block(f, x, 16.673, 0.164, 0.144, 3.363);
    }

    for (const x of [-3.187, 3.401]) {
        glow(f, 3.461 + x, 15.354, 3.084, 0xff_dd_b4);
    }

    rail(10.47, 15.821, 15.619, 15.824, 0x93_9d_a5, 1.396, 12);
    rail(15.619, 15.824, 15.612, -19.813, 0x93_9d_a5, 1.396, 12);
    rail(-20.628, 14.894, -20.636, -13.664, 0x93_9d_a5, 1.396, 12);

    for (let i = 0; i < 5; i++) {
        tree(-24.082, 14.173 - 6.019 * i, 12.749 + 2.457 * Math.sin(i), i % 2 ? 7 : 0);
        plantedBed(-22.119, 12.343 - 4.483 * i, 1.417, 2);
    }
};

const peachCourt = (data, {estate, glow, path, block, pad, apron, tiles, entry}) => {
    const {f, tree, plantedBed, bench, railing} = estate(2952);
    entry(1085, -1, 231.261, 241.719);
    apron(f, 28.573, -8.336, 47.76, -3.105);
    apron(f, 27.817, -29.761, 33.261, 3.772);

    tiles(
        f,
        [
            [25.05, 3.622],
            [33.243, 0.873],
            [32.115, 7.472],
            [16.971, 20.913],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [27.186, 3.213],
            [31.238, 6.972],
            [9.071, 26.171],
            [4.721, 22.621],
        ],
        'asphalt',
    );

    apron(f, -29.309, 22.873, 8.928, 28.084);
    apron(f, -30.639, 14.104, -26.134, 26.423);
    apron(f, -14.116, -10.51, 0.419, -4.238);
    apron(f, -3.691, -27.117, 1.301, -6.381);
    apron(f, -4.062, -28.271, 30.461, -22.48);

    tiles(
        f,
        [
            [0.073, -23.28],
            [7.667, -23.184],
            [2.065, -17.073],
            [0.057, -16.88],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [21.611, -23.189],
            [29.061, -23.293],
            [28.945, -16.051],
            [27.87, -16.162],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [31.831, -13.775],
            [33.024, -13.773],
            [36.455, -7.816],
            [31.845, -7.845],
        ],
        'asphalt',
    );

    path(f, -26.442, 21.942, 6.443, 21.935, 1.899);
    path(f, 5.889, 22.027, 24.934, 6.463, 1.914);
    path(f, -25.769, 21.96, -25.238, -2.154, 1.784);
    path(f, -25.224, -2.127, -17.117, -2.213, 1.776);
    path(f, -17.142, -2.213, -13.167, -6.135, 1.777);
    pad(f, 38.886, -11.672, 0, [true, true, false]);
    pad(f, -12.289, 31.724, PI, [false, true, true, true, false, true, false]);
    const walk = createPromenadeLayout(data, 434_511);
    walk(f, -22.539, 21.921, 3.537, 21.937, 1);

    for (const [x, z] of [
        [2.924, -9.245],
        [-18.088, -0.187],
    ]) {
        block(f, x, z, 2.526, 1.648, 0.33, 'wall', x > 0 ? PI * 0.5 : PI);
        glow(f, x, z, 2.857);
    }

    for (let i = 0; i < 5; i++) {
        const u = i * 5.326 + 4.164;
        tree(u - 12.324, 36.113, 10.027 + Math.sin(i), i % 2 ? 7 : 0);
        tree(u - 10.324, -32.431, 10.177 + Math.sin(i), i % 2 ? 6 : 0);
    }

    for (let j = 0; j < 5; j++) {
        const u = j * 6.124;
        tree(37.416, -1.384 + u, 11.603 + Math.sin(u), j % 2 ? 0 : 6);
        plantedBed(40.051, 0.146 + u, 0.872);
        tree(-21.149 + u * 0.591, -17.022, 8.349 + Math.sin(u) * 2.46, j % 2 ? 7 : 0);
    }

    for (let j = 0; j < 7; j++) {
        const x = -19.747 + j * 3.446;
        plantedBed(x, 33.15, 0.823, j % 3 === 0 ? 1 : 2);
    }

    railing(33.148, -2.223, 41.418, -2.231, 0x53_58_56, 0.702);
    bench(35.477, 1.214, PI * 0.5);
};

export const prepareKorolyovaCornerYards = (cityData, helpers) => {
    businessCorner(helpers);
    peachCourt(cityData, helpers);
    innerStreet(cityData, helpers);
    const {estate, glow, apron, block, pad, path, tiles, entry} = helpers;
    const walk = createPromenadeLayout(cityData, 153_716);
    // a narrow dogleg between the two five-storey blocks, ending at the garden fence
    const {f, tree, plantedBed, bench, railing} = estate(2976);
    entry(1146, 1, 86.49, 98.78);
    entry(1101, -1, 253.55, 264.67);
    apron(f, -51.872, -15.253, 42.167, -10.052);

    tiles(
        f,
        [
            [-55.148, -16.732],
            [-49.011, -15.248],
            [-48.59, -10.054],
            [-51.784, -8.156],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [34.974, -15.247],
            [38.645, -18.477],
            [43.027, -15.209],
            [43.234, -6.756],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [33.389, 12.434],
            [41.028, 9.369],
            [44.441, 14.792],
            [39.24, 17.221],
        ],
        'asphalt',
    );

    apron(f, -20.127, 12.359, 44.998, 17.227);
    apron(f, -19.283, 10.636, -10.55, 18.869);
    apron(f, -20.182, 16.744, -14.419, 26.761);
    pad(f, -9.843, 21.115, PI, [false, true, false]);

    for (const [x, z, k] of [
        [-16.72, 31.295, 4],
        [-14.09, 33.113, 4],
        [-9.439, 27.255, 7],
        [-13.439, -9.132, 6],
        [-18.243, -8.819, 0],
        [12.32, -8.021, 6],
        [24.39, -9.267, 6],
        [31.623, -25.314, 0],
        [32.271, -35.28, 7],
        [32.881, 5.183, 0],
        [28.41, -5.052, 7],
    ]) {
        tree(x, z, 10.711 + Math.sin(z) * 3.086, k);
    }

    path(f, 29.656, -11.367, 29.657, 14.738, 1.889);
    path(f, 24.357, 10.119, 29.663, 10.119, 1.846);
    path(f, 17.356, 18.346, 36.964, 18.363, 1.486);

    for (let i = 0; i < 9; i++) {
        plantedBed(-8.361 + i * 3.786, -8.907, 0.821 + 0.128 * Math.cos(i), 2);
        plantedBed(26.77 + i * 0.044, -24.043 - i * 4.744, 0.974, 2);
    }

    bench(6.581, 11.798, PI);
    bench(11.387, 11.768, PI);
    railing(30.294, -7.924, 30.294, 6.45, 0x6a_70_5e, 0.77);

    for (const id of [2939, 2976, 2940, 3111]) {
        const short = id === 2976;
        let n;

        if (short) {
            n = 3;
        } else {
            n = id === 3111 ? 4 : 5;
        }

        const b = cityData.architecture[id];

        const {
            f: estateFrame,
            tree: estateTree,
            plantedBed: estatePlantedBed,
            bench: estateBench,
            railing: estateRailing,
        } = estate(b, short || id === 3111 ? 0 : PI);

        const w = b.w * 0.5;
        const d = b.l * 0.5;
        let lane;

        if (short) {
            lane = 14.798;
        } else if (id === 2940) {
            lane = 14.4;
        } else {
            lane = id === 3111 ? 16.18 : 16.87;
        }

        let depth;

        if (short) {
            depth = 10.119;
        } else {
            depth = id === 3111 ? 11.374 : 10.537;
        }

        if (id === 2940) {
            apron(estateFrame, -54.719, 11.681, 45.449, 16.863);

            tiles(
                estateFrame,
                [
                    [-54.227, 9.431],
                    [-50.586, 11.681],
                    [-50.392, 16.859],
                    [-54.372, 19.442],
                ],
                'asphalt',
            );

            path(estateFrame, -43.27, depth, -52.579, depth, 1.761);
            pad(estateFrame, -8.061, 20.892, PI, [false, true, true, false, true, false]);
            pad(estateFrame, -31.814, 20.893, PI, [false, true, false, true, true, true]);
        }

        const start = short ? -20.195 : -w;
        path(estateFrame, start, depth, w, depth, 1.863);
        walk(estateFrame, start + 1.568, depth, w - 1.49, depth, 2);

        for (let i = 0; i < n; i++) {
            const u = ((i + 0.5 - n * 0.5) * b.w) / n;
            glow(estateFrame, u, d + 0.624, 2.87);
            block(estateFrame, u, d + 0.519, 2.107, 1.041, 0.234);
            path(estateFrame, u, d + 1.625, u, lane, 1.893);

            for (const s of [-1, 1]) {
                if (!i && short && s < 0) {
                    continue;
                }

                for (let j = 0; j < 5; j++) {
                    estatePlantedBed(
                        u + (2.354 + 1.436 * j) * s,
                        d + 1.462,
                        0.823 + 0.091 * j,
                        j === 0 ? 1 : 2,
                    );
                }

                estateTree(u + 6.487 * s, -d - 2.515, 9.562 + Math.cos(i + 2 * s), s === 1 ? 0 : 6);

                for (let j = 0; j < 5; j++) {
                    estatePlantedBed(
                        u + (1.189 + 1.347 * j) * s,
                        -d - 1.43,
                        0.79 + j * 0.119,
                        j === 2 ? 3 : 2,
                    );
                }

                estateTree(
                    u + 4.668 * s,
                    d + 1.593,
                    11.838 + 2.125 * Math.sin(i + s),
                    i % 2 ? 0 : 6,
                );
            }

            if (id === 2939) {
                if (i !== 3) {
                    estateBench(u + 4.211, 12.184, PI);
                }

                estateRailing(u - 7.151, d + 1.752, u - 2.371, d + 1.752, 0x84_45_36, 0.543);
                estateTree(u - 3.743, 12.854, 10.196, 0);
            }
        }
    }
};
