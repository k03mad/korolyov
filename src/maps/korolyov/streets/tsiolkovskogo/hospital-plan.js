import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
export const HOSPITAL_LOBBY_X = 0.473;

export const hospitalWardWings = [
    // rear wards, stair tower and the two-storey outpatient wing
    [-85.09, -23.453, 26.421, -7.626, 27.15, 9],
    [26.421, -32.432, 85.054, -15.193, 27.15, 5],
    [26.422, -15.199, 37.563, -6.745, 27.15, 1],
    [-83.656, 14.803, 29.011, 32.398, 9.688, 7],
    [-76.342, -7.642, -68.314, 14.846, 9.646, 1],
    [-28.731, -7.642, -21.223, 14.846, 9.646, 1],
    [20.258, -7.642, 26.856, 14.846, 9.646, 2],
];

const mainEntrance = (cityData, {estate, glow, pad, block, tiles, path, apron, entry}, walk) => {
    const b = cityData.architecture[24];
    const {f, tree, plantedBed, bench, railing} = estate(b);
    addBuildingVolumes(b, f, hospitalWardWings);
    const x = HOSPITAL_LOBBY_X;

    tiles(
        f,
        [
            [x - 15.164, 32.279],
            [x + 15.427, 32.279],
            [x + 15.497, 45.876],
            [x - 15.106, 45.871],
        ],
        8,
    );

    for (const s of [-1, 1]) {
        glow(f, x + s * 4.179, 35.696, 4.492, 0xff_e6_c6);
        block(f, x + s * 7.547, 36.853, 0.674, 1.869, 4.691);
        block(f, x + s * 7.789, 38.561, 0.497, 0.518, 1.101, 'rail');
        path(f, x + s * 9.826, 34.019, x + s * 9.798, 47.891, 2.371);

        for (let i = 0; i < 5; i++) {
            const u = x + s * (17.228 + i * 3.014);

            if (s > 0 && i > 1) {
                continue;
            }

            if (i < 3) {
                tree(u + 0.345 * i, 40.715 + i * 0.517, 7.416 + 0.701 * Math.sin(i), 4);
            } else {
                tree(u, 37.215 + i * 0.639, 10.538 + 2.916 * Math.cos(i), 6);
            }

            plantedBed(u, 38.416, 0.643, i % 2 ? 2 : 1);
            plantedBed(u + 0.98, 38.737, 0.864, 0);
        }
    }

    block(f, x, 34.135, 17.941, 3.535, 0.887);
    block(f, x + 0.882, 36.978, 12.432, 2.144, 0.836);
    block(f, x - 6.213, 39.562, 1.754, 7.427, 0.849);
    entry(752, -1, 161.594, 193.697);
    path(f, x - 5.751, 44.573, x + 13.465, 44.587, 1.981);
    walk(f, x - 5.498, 44.571, x + 12.941, 44.581, 2);
    path(f, -81.357, 34.227, x - 9.837, 34.019, 1.744);
    path(f, x + 9.833, 34.018, 26.817, 34.164, 1.745);

    for (const [u, z] of [
        [-43.443, 36.161],
        [-54.842, 36.226],
        [-26.841, 36.087],
        [24.49, 36.197],
    ]) {
        bench(u, z, PI);

        for (let j = 0; j < 4; j++) {
            plantedBed(u + 1.695 * j, z + 1.171, 0.941, j === 1 ? 1 : 0);
        }
    }

    // vehicles approach the covered transfer point from the side
    const west = -23.816;

    for (const s of [-1, 1]) {
        block(f, 96.747, west + s * 5.652, 0.96, 0.985, 5.483);
        glow(f, 91.424, west + s * 4.471, 5.117, 0xff_ee_cb);
    }

    block(f, 85.412, west, 0.723, 10.962, 0.972);
    apron(f, 84.937, -33.892, 98.746, -14.639);
    path(f, 90.146, -34.553, 90.313, -30.057, 1.492);
    path(f, 89.948, -17.451, 89.686, -4.311, 1.613);
    path(f, 38.413, -12.531, 90.467, -12.619, 2.32);
    path(f, 44.016, -12.474, 44.091, -0.3, 1.938);
    walk(f, 45.512, -12.481, 82.569, -12.582, 1);
    pad(f, 51.431, -7.106, 0, [false, true, true, false]);
    pad(f, 73.612, -7.184, 0, [true, true, false, true, false, true]);

    for (let j = 0; j < 6; j++) {
        const u = 27.632 + 0.897 * Math.sin(j + 0.148),
            v = 9.291 - j * 3.734;

        plantedBed(u + 1.927, v, 0.728 + 0.198 * Math.sin(v));

        if (j !== 2 && j !== 3) {
            tree(u + 4.316, v, 8.314 + 3.173 * Math.cos(j), 6);
        }
    }

    railing(64.263, 4.257, 87.411, 4.154, 0x59_6d_65, 0.634);
};

// driveway links on the original survey stop on either side of the gates
export const adjustHospitalDriveways = links => {
    for (const [outside, inside] of [
        [711, 712],
        [513, 451],
    ]) {
        const row = links[outside][5];
        row.splice(-2, 2, ...links[inside][5].slice(0, 2));
    }

    // follow the curved approach to the hospital entrance between the two wings
    links[724][5].splice(
        4,
        10,
        -25_706,
        -5459,
        -25_739,
        -5349,
        -25_789,
        -5303,
        -25_845,
        -5302,
        -25_904,
        -5311,
    );

    links[725][5].splice(0, 6, -25_904, -5311, -25_978, -5362, -25_980, -5494);
    links[709][5].splice(0, 6, -25_980, -5494, -26_157, -5517, -26_271, -5520);
    links[451][5].splice(8, 2, -26_271, -5520);
    links[714][5].splice(0, 4, -25_706, -5459, -25_530, -5437);
};

export const hospitalFrontFence = [
    [-123.246, 62.369, 94.018, 62.597],
    [97.223, 62.606, 98.416, 62.593],
    [107.036, 62.607, 107.337, 62.607],
    [109.993, 62.616, 162.409, 63.021],
];

export const hospitalServiceVans = [
    [102.582, -29.481, -0.023],
    [78.137, -38.226, -PI * 0.498],
];

const boundary = (cityData, {estate, apron, tiles, path, block, glow, pad}, walk) => {
    const {f, railing, tree, plantedBed, bench} = estate(24);

    for (const i of [226, 231]) {
        cityData.replacedFences.add(i);
    }

    for (const line of hospitalFrontFence) {
        railing(...line, 0x44_49_4a, 1.891, 13);
    }

    const iron = 0x41_54_52;
    railing(162.408, 63.021, 201.811, 63.54, iron, 1.914, 10);
    railing(207.627, 63.637, 264.217, 64.389, iron, 1.914, 10);

    for (const [line, style] of [
        [
            [
                [264.217, 64.389],
                [265.859, -47.163],
            ],
            2,
        ],
        [
            [
                [265.859, -47.163],
                [267.668, -133.609],
                [207.762, -134.147],
            ],
            2,
        ],
        [
            [
                [202.51, -134.169],
                [109.521, -134.423],
            ],
            2,
        ],
        [
            [
                [100.74, -134.45],
                [57.462, -135.185],
            ],
            13,
        ],
        [
            [
                [53.164, -135.238],
                [-47.043, -137.204],
                [-72.672, -137.554],
            ],
            13,
        ],
        [
            [
                [-75.818, -137.602],
                [-132.515, -138.42],
                [-204.175, -139.282],
                [-224.534, -125.632],
                [-200.743, -82.146],
            ],
            2,
        ],
        [
            [
                [-195.824, -73.012],
                [-164.477, -15.733],
                [-144.673, 21.834],
            ],
            13,
        ],
        [
            [
                [-140.031, 30.655],
                [-123.246, 62.369],
            ],
            13,
        ],
    ]) {
        for (let i = 1; i < line.length; i++) {
            railing(
                ...line[i - 1],
                ...line[i],
                style === 2 ? 0xa9_a7_a5 : iron,
                style === 2 ? 2.116 : 1.877,
                style,
            );
        }
    }

    // a planted strip and a parallel walk separate the main entrance from the avenue
    tiles(
        f,
        [
            [-1.986, 49.552],
            [2.991, 49.517],
            [2.318, 56.891],
            [-1.391, 56.876],
        ],
        8,
    );

    path(f, HOSPITAL_LOBBY_X, 45.087, HOSPITAL_LOBBY_X, 55.936, 2.978);
    path(f, 33.715, 56.123, 56.334, 46.817, 1.976);

    for (const u of [
        -100.128, -84.261, -49.013, -38.474, -23.191, -14.633, -8.351, 11.419, 21.819, 37.654,
        62.811, 82.516,
    ]) {
        tree(u, 59.112 + Math.cos(u), 9.111 + 2.931 * Math.sin(1.727 * u), u < 0 ? 0 : 6);
    }

    path(f, -75.626, 55.936, -25.938, 55.989, 2.532);
    path(f, -25.223, 55.986, 33.715, 56.123, 2.532);
    walk(f, -73.119, 55.936, -33.219, 55.989, 2);
    walk(f, -19.481, 55.992, 32.633, 56.084, 1);

    for (const u of [-63.281, -45.243, -17.451, 13.418, 27.817]) {
        bench(u, 58.004, 0);

        for (let k = 0; k < 4; k++) {
            plantedBed(u + 4.152 - k * 1.28, 59.978, k % 2 ? 0.709 : 0.844, k % 2 ? 1 : 0);
        }
    }

    for (const [x, z, r, paint] of [
        [102.728, 62.518, 4.35, 0xff_f0_cc],
        [204.733, 63.571, 2.908, 0xff_e6_c6],
        [105.13, -134.347, 4.431, 0xff_e4_af],
    ]) {
        for (const s of [-1, 1]) {
            block(f, x + s * r, z, 0.387, 0.396, 2.628, 'rail');
            glow(f, x + s * r, z, 2.591, paint);
        }
    }

    for (const [x, z, u, v] of [
        [98.283, 58.627, 107.154, 69.882],
        [100.791, -140.11, 109.555, -128.345],
        [94.637, -34.281, 106.373, -23.292],
        [72.968, -41.097, 96.428, -36.004],
    ]) {
        apron(f, x, z, u, v);
    }

    for (const [x, z, a] of hospitalServiceVans) {
        block(f, x, z, 2.087, 6.1, 2.812, 'car', a);
    }

    for (const [s, z, a] of [
        [-48.328, -33.134, PI],
        [-12.838, -33.096, PI],
        [32.202, -49.621, 0],
    ]) {
        pad(f, s, z, a, [true, true, false, true, false, true, true, true], 2.855);
    }

    apron(f, -63.381, -42.647, 5.044, -35.128);
    apron(f, 20.211, -54.246, 44.113, -47.156);
    path(f, 19.071, -44.991, 18.962, -54.664, 1.979);

    for (const [u, z] of [
        [-47.211, -53.168],
        [-76.728, -40.041],
        [-18.696, -48.171],
        [14.927, -35.572],
        [37.691, -38.746],
        [106.104, 8.205],
        [125.042, -48.891],
        [-67.813, 59.571],
    ]) {
        for (let i = 0; i < 6; i++) {
            const x = u + Math.sin(i * 1.232) * 6.81;
            const v = z + 4.287 * Math.cos(i * 3.976);

            if (
                !cityData.houseAt(...f.at(x, v), 2.742) &&
                !cityData.foot(...f.at(x, v), 1.396) &&
                !cityData.street(...f.at(x, v), 1.683)
            ) {
                tree(x, v, 10.223 + Math.sin(7.238 * i + v) * 5.817, i === 0 ? 6 : i % 3);
            }
        }
    }
};

export const hospitalMainWings = [
    [-41.695, -4.192, -23.558, 44.452, 19.927, 4],
    [-23.558, -4.192, 21.446, 18.869, 19.927, 7],
    [21.446, -3.767, 41.714, 45.339, 19.927, 4],
    [-11.873, -27.562, 9.672, -4.192, 19.927, 2],
    [-39.344, -45.347, 40.242, -27.4, 19.927, 5],
];

export const hospitalWalkLights = [
    [-18.821, 33.489],
    [16.647, 33.481],
    [-3.231, 45.229],
    [1.119, 45.233],
    [-4.779, 64.513],
    [0.46, 64.547],
];

const mix = (l, r) => [l, r];

const polyclinicGrounds = (cityData, {estate, lot, tiles, apron, pad, path, glow, block}, walk) => {
    const b = cityData.architecture[2520];
    const {f, tree, plantedBed, bench} = estate(b, PI);
    addBuildingVolumes(b, f, hospitalMainWings);
    lot(f, -3.16, 46.48, 849);

    for (const [x, z, u, v] of [
        [-20.434, 25.729, 18.521, 52.517],
        [-48.521, 48.417, 43.017, 68.179],
        [-76.812, 44.526, -52.337, 50.89],
        [-58.021, 45.147, -46.728, 61.76],
        [-52.691, 53.79, -41.559, 60.138],
    ]) {
        apron(f, x, z, u, v);
    }

    for (const [x, z, a, slots] of [
        [-11.213, 29.872, 0, '10001'],
        [9.072, 29.872, 0, '00011'],
        [-11.213, 43.072, PI, '00111'],
        [9.072, 43.072, PI, '10010'],
        [-11.213, 49.228, 0, '00011'],
        [9.072, 49.228, 0, '10100'],
        [-32.643, 50.716, 0, '010110'],
        [32.581, 51.118, 0, '110001'],
        [21.204, 64.217, PI, '10110100101100'],
        [-25.034, 64.071, PI, '000010111000011'],
    ]) {
        pad(
            f,
            x,
            z,
            a,
            Array.from(slots, c => c === '1'),
            2.841,
        );
    }

    const plaza = (x, z, u, v, level = -0.014) =>
        tiles(f, [mix(x, z), mix(u, z), mix(u, v), mix(x, v)], 3, level);

    plaza(-23.594, 18.679, 21.438, 26.721);
    plaza(-23.561, 25.447, -20.443, 47.868);
    plaza(18.192, 25.341, 21.823, 47.879);
    plaza(-41.877, 44.389, -20.258, 47.931);
    plaza(18.355, 45.238, 41.797, 48.084);
    plaza(-3.207, 26.417, 1.127, 32.625);
    plaza(-3.208, 40.123, 1.126, 52.161);

    tiles(
        f,
        [
            [-3.201, 60.813],
            [1.092, 60.799],
            [-0.387, 78.866],
            [-6.424, 78.805],
        ],
        3,
        -0.015,
    );

    for (const [x, z, u, v, n] of [
        [-1.071, 20.129, -1.084, 59.339, 3],
        [-1.084, 59.342, -3.638, 84.668, 1],
        [-21.741, 23.521, 19.29, 23.523, 3],
        [-21.812, 46.389, -21.863, 23.413, 1],
        [19.722, 23.628, 19.859, 46.279, 1],
        [-37.616, 46.281, -21.831, 46.271, 1],
        [19.671, 46.19, 40.172, 46.241, 1],
    ]) {
        path(f, x, z, u, v, 2.067);
        walk(f, x, z, u, v, n);
    }

    for (const x of [-14.728, 12.518]) {
        bench(x, 25.647, PI);

        for (const s of [-1, 1]) {
            plantedBed(x + s * 2.081, 25.648, 0.736, 1);
        }
    }

    for (const [x, z] of hospitalWalkLights) {
        block(f, x, z, 0.187, 0.178, 6.557, 'rail');
        glow(f, x, z, 6.161, 0xff_e6_c6);
    }

    for (const x of [-7.244, -1.054, 5.251]) {
        glow(f, x, 21.224, 3.456, 0xff_f3_cf);
    }

    for (const x of [
        -64.349, -38.227, -28.271, -18.643, -10.318, 6.932, 16.445, 25.532, 39.923, 48.073,
    ]) {
        tree(x, 73.39 + Math.cos(x) * 0.637, 5.114 + 1.348 * Math.cos(x), 1);

        for (let i = 0; i < 5; i++) {
            plantedBed(x + 1.418 * i - 3.011, 72.691, 0.646 + i * 0.037, i === 1 ? 1 : 0);
        }
    }

    for (const [x, z] of [
        [-47.46, -34.723],
        [49.513, 34.804],
        [49.915, -33.198],
        [-50.473, -1.437],
    ]) {
        for (let i = 0; i < 3; i++) {
            tree(
                x + Math.sin(z + i),
                z + i * 4.771,
                9.423 + 3.379 * Math.sin(i + z),
                i % 2 ? 6 : 1,
            );
        }
    }

    for (const [x, z, u, v] of [
        [-44.118, 47.872, -41.623, -26.173],
        [-47.286, 46.613, -47.277, -24.273],
        [-55.33, -51.282, -41.236, -49.739],
        [-56.775, 45.313, -56.542, -50.848],
        [42.671, 51.872, 42.495, -41.002],
        [39.028, -49.822, 42.671, -41.005],
    ]) {
        path(f, x, z, u, v, 1.618);
    }
};

const oldWings = [
    [-21.452, -13.114, 20.979, 1.26, 13.512],
    [-21.452, 1.26, -6.356, 6.042, 13.512],
    [9.819, 1.251, 21.252, 13.092, 13.512],
];

export const hospitalPediatricWings = [
    [-36.844, -11.094, 36.839, 2.185, 11.882],
    [-36.844, 2.184, -25.006, 11.049, 11.882],
    [25.306, 2.184, 36.837, 11.055, 11.882],
];

const oldPolyclinic = (cityData, {estate, lot, tiles, apron, pad, path, glow, block}, walk) => {
    const b = cityData.architecture[2450];
    const {f, tree, plantedBed, bench, railing} = estate(b);
    addBuildingVolumes(b, f, oldWings);
    lot(f, -2.856, -31.34);
    apron(f, -32.843, -39.827, 26.974, -22.883);
    apron(f, 20.718, -48.285, 28.164, -32.209);

    pad(
        f,
        -3.596,
        -36.784,
        0,
        Array.from('1011110011010011', c => c === '1'),
    );

    pad(
        f,
        -4.271,
        -25.689,
        PI,
        Array.from('1100001101011011', c => c === '1'),
    );

    tiles(
        f,
        [
            [-29.321, -16.714],
            [-21.319, -16.717],
            [-21.116, 9.027],
            [-29.257, 8.915],
        ],
        3,
    );

    block(f, -23.32, -3.742, 3.719, 17.221, 0.912);
    block(f, -25.912, -3.742, 1.768, 4.166, 0.829);
    block(f, -25.964, -10.141, 1.497, 7.953, 0.92, 'rail');
    glow(f, -22.632, -3.757, 4.074, 0xff_db_9c);
    path(f, -27.287, -3.745, -51.83, -3.778, 2.293);
    path(f, -27.722, -22.956, -27.681, 17.174, 1.947);
    path(f, -27.691, 17.143, 23.108, 17.628, 1.661);
    path(f, 25.525, -44.12, 23.109, 17.618, 1.832);
    path(f, 23.206, 17.616, 26.783, 28.524, 1.631);

    for (const [x, z, u, v, count] of [
        [-27.118, -18.201, -27.681, 14.219, 1],
        [-27.711, 17.144, 22.996, 17.57, 2],
        [24.517, -16.113, 23.339, 15.138, 1],
    ]) {
        walk(f, x, z, u, v, count);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const u = -37.463 - i * 3.788;
            const z = -3.751 + s * (4.572 + i * 2.694);
            tree(u, z, 15.733 + 4.268 * Math.cos(i + z), i % 2 ? 0 : 6, false, true);
            plantedBed(u, z + s * 1.738, 1.341, 0);

            for (let j = 0; j < 3; j++) {
                plantedBed(u + 1.251 * j, -3.678 + s * 2.694, 0.721 + j * 0.093, 0);
            }
        }

        bench(-37.916, -3.758 + s * 2.236, s < 0 ? PI : 0);
    }

    for (let i = 0; i < 10; i++) {
        const u = -18.221 + 3.983 * i;

        tree(
            u,
            -18.263 + Math.sin(i) * 1.733,
            9.181 + 4.163 * Math.sin(i + 3),
            i % 3 === 0 ? 6 : 1,
        );

        if (i > 2 && i < 6) {
            tree(u, 11.371 + 0.889 * Math.sin(i), 14.819 + 3.14 * Math.sin(i), 6);
        }

        plantedBed(u, -20.264, 1.175, 0);
    }

    railing(-21.131, -21.253, 17.515, -21.148, 0x84_82_86, 0.634, 9);
};

const childGarden = (cityData, {estate, tiles, path, glow, block}, walk) => {
    const b = cityData.architecture[2451],
        {f, tree, plantedBed, bench} = estate(b, PI);

    addBuildingVolumes(b, f, hospitalPediatricWings);

    tiles(
        f,
        [
            [-10.881, 2.157],
            [8.216, 2.149],
            [8.316, 12.137],
            [-10.881, 12.318],
        ],
        3,
    );

    block(f, 0.887, 3.517, 6.382, 2.796, 1.034);
    block(f, 0.887, 5.721, 5.371, 1.666, 0.759);
    block(f, -5.773, 3.331, 7.132, 1.488, 0.815, 'rail');
    glow(f, 0.896, 4.115, 3.873);
    path(f, -21.393, 10.88, 21.742, 10.682, 1.821);
    path(f, 0.88, 7.043, 0.847, 13.883, 2.754);
    path(f, 21.705, 6.26, 21.781, 13.411, 1.761);
    walk(f, -20.073, 10.868, 20.482, 10.683, 2);

    for (const s of [-1, 1]) {
        bench(12.63 * s, 9.015, PI);

        for (let i = 0; i < 6; i++) {
            plantedBed(
                s * (12.128 + i * 1.351),
                5.628 + 0.267 * Math.cos(i),
                0.695 + i * 0.039,
                i % 2 ? 1 : 0,
            );
        }

        tree(17.454 * s, 7.961, 9.446, 6);
        tree(22.309 * s, 5.461, 8.967, 4);
    }
};

const birthBlocks = [
    [-48.978, -15.937, 48.985, -3.836, 15.557],
    [-35.676, -3.851, 35.975, -2.802, 15.557],
    [35.975, -3.836, 48.985, -2.511, 15.557],
    [-35.676, -2.815, -18.006, 15.036, 12.155],
    [17.768, -2.822, 35.975, 15.928, 12.155],
];

const maternity = (cityData, {estate, tiles, path, apron, glow, pad, block}, walk) => {
    const b = cityData.architecture[2064];
    const {f, tree, plantedBed, bench, railing} = estate(b, PI);
    addBuildingVolumes(b, f, birthBlocks);
    apron(f, -12.331, -2.776, 9.481, 8.967);

    tiles(
        f,
        [
            [-16.116, -2.815],
            [11.545, -2.869],
            [11.736, 3.376],
            [-16.927, 3.141],
        ],
        3,
    );

    block(f, 0.138, -1.292, 12.393, 2.978, 1.103);

    for (const s of [-1, 1]) {
        block(f, s * 4.183, 0.961, 2.458, 1.617, 0.932);
        glow(f, s * 3.926, -0.959, 3.637, 0xff_e6_c6);
        bench(5.917 * s, 11.735, 0);

        for (let i = 0; i < 6; i++) {
            plantedBed(s * (0.732 + i * 1.472), 13.913, 0.664 + 0.326 * Math.sin(i), i % 2 ? 0 : 1);
        }
    }

    block(f, -10.711, -1.431, 9.067, 1.546, 0.821, 'rail');
    path(f, -15.993, 1.931, -13.881, 8.716, 1.493);
    path(f, -8.178, 10.336, 7.357, 10.369, 1.726);
    walk(f, -7.574, 10.362, 7.352, 10.384, 1);

    for (const [x, z] of [
        [-27.174, 15.015],
        [27.574, 15.919],
    ]) {
        tiles(
            f,
            [
                [x - 9.079, z],
                [x + 8.461, z],
                [x + 8.453, z + 4.539],
                [x - 8.816, z + 4.671],
            ],
            3,
        );

        block(f, x, z + 0.966, 15.887, 1.873, 1.045);
        block(f, x, z + 2.617, 3.066, 1.561, 0.843);
        glow(f, x, z + 1.317, 3.284);
        path(f, x - 8.019, z + 4.169, x + 7.396, z + 4.192, 1.327);
        walk(f, x - 7.936, z + 4.192, x + 7.382, z + 4.149, 1);
    }

    for (const [x, z] of [
        [-10.611, 15.447],
        [10.873, 17.521],
        [6.121, 28.516],
        [-7.122, 27.571],
        [-42.121, 6.072],
        [-37.931, 9.276],
        [40.022, 7.041],
        [-44.193, 15.264],
    ]) {
        tree(x, z, 10.816 + 2.336 * Math.sin(x), x > 0 ? 6 : 1, false, true);
    }

    for (let i = 0; i < 11; i++) {
        const u = -44.911 + 8.462 * i;

        tree(
            u,
            -18.151 + 0.629 * Math.cos(4 * i),
            11.788 + 3.625 * Math.sin(i * 0.414),
            i % 3 === 0 ? 6 : 1,
        );

        if (i !== 5) {
            tree(
                u,
                -38.914 + 1.594 * Math.sin(2 * i),
                11.611 + 2.887 * Math.cos(i),
                6,
                false,
                true,
            );
        }

        plantedBed(u + 2.633, -38.111, 1.337, 0);
    }

    pad(f, 17.119, -24.182, PI, [false, true, false, true, true, true]);

    for (let i = 0; i < 8; i++) {
        plantedBed(-42.453 + i * 3.925, 28.224, 0.724 + Math.cos(i) * 0.146, i % 2 ? 1 : 0);
    }

    path(f, 0.579, -47.758, -0.619, -33.174, 1.641);
    path(f, -43.651, -20.636, 46.027, -20.608, 1.426);
    walk(f, -39.62, -20.625, 34.097, -20.611, 2);
    railing(-48.617, -34.755, -4.641, -34.751, 0x35_66_42, 0.794, 13);
    railing(2.777, -34.728, 43.616, -34.659, 0x35_66_42, 0.794, 13);
};

export const hospitalCareWings = [
    [-21.083, -28.911, 21.138, -19.711, 10.96],
    [0.387, -19.711, 15.955, 20.403, 10.96],
    [-3.124, 20.327, 19.631, 28.887, 10.96],
];

const infectiousCourt = ({estate, apron, tiles, glow, pad, path, block}, walk) => {
    const {f, tree, plantedBed, bench} = estate(2062, PI);
    apron(f, -26.118, 9.151, 30.619, 18.963);

    tiles(
        f,
        [
            [-16.307, 6.295],
            [30.443, 6.323],
            [30.733, 11.413],
            [-16.867, 11.359],
        ],
        3,
    );

    for (const [x, z] of [
        [-8.072, 6.44],
        [16.965, 6.382],
    ]) {
        block(f, x, z + 1.418, 6.077, 2.822, 0.918);
        block(f, x, z + 3.479, 5.364, 1.396, 0.869);
        block(f, x + 6.394, z + 1.346, 7.218, 1.441, 0.719, 'rail');
        glow(f, x, z + 1.819, 3.376, 0xff_dc_a2);
    }

    path(f, -26.323, 12.641, 31.046, 12.698, 1.769);
    path(f, -28.983, 12.628, -40.392, 12.607, 1.559);
    walk(f, -25.648, 12.677, 30.819, 12.712, 1);
    path(f, -0.147, -39.006, -0.381, -29.311, 1.61);
    path(f, -0.374, -22.623, -0.577, -11.743, 1.662);
    path(f, -33.617, -11.652, 34.817, -11.701, 1.629);
    path(f, -33.603, -11.563, -33.535, 13.269, 1.689);
    pad(f, 17.334, -18.478, PI, [false, true, true, false, true, false, true]);

    for (const x of [-25.619, -19.814, -11.271, -6.381, 5.61, 11.919, 18.581, 26.629]) {
        tree(x, -30.524 + 1.659 * Math.cos(x), 12.78 + 3.117 * Math.sin(x), 6, false, true);
        plantedBed(x, -32.691, 1.448, 0);

        if (x < -4) {
            tree(x, -17.598 + Math.sin(x), 11.691 + 3.183 * Math.cos(x), 1);
        }
    }

    for (const x of [-26.776, -23.128, -20.913]) {
        tree(x, 8.64 + Math.sin(x), 9.739 + Math.cos(x) * 3.544, 6);
        plantedBed(x, 9.627, 0.773, 1);
    }

    bench(-18.638, 10.655, PI);
};

const departmentYard = ({estate, apron, lot, pad, path, block, glow}) => {
    const {f, tree, plantedBed, bench} = estate(2691);
    lot(f, 2.223, 10.656);
    apron(f, -19.227, 6.681, 17.931, 20.243);
    apron(f, -21.036, -4.631, -12.129, 13.473);
    apron(f, 12.106, -5.682, 22.187, 12.739);
    pad(f, 2.219, 10.635, 0, [true, true, false, true], 2.642);

    for (const u of [-3.644, 8.218]) {
        for (const z of [8.013, 11.071, 13.671]) {
            block(f, u, z, 0.211, 0.207, 4.031, 'rail');
        }
    }

    for (const s of [-1, 1]) {
        const x = 12.994 * s,
            z = s < 0 ? 3.446 : -0.899;

        block(f, x, z, 1.619, 3.535, 0.529);
        glow(f, x, z, 2.996, 0xff_e6_c6);
        bench(16.184 * s, -6.907, PI);
    }

    path(f, -18.669, -6.747, -18.671, 8.371, 1.73);
    path(f, -17.188, -9.173, 16.372, -9.236, 1.589);

    for (let i = 0; i < 5; i++) {
        const u = -14.614 + i * 6.574;
        tree(u, -14.673 + 2.357 * Math.sin(u), 11.81 + 4.711 * Math.cos(u), i % 2 ? 0 : 6);
        plantedBed(u, -11.63, 0.917, 2);
    }
};

const logistics = (cityData, {estate, apron, pad, path, block, glow, tiles}, walk) => {
    const b = cityData.architecture[2904];
    const {f, tree, plantedBed, bench} = estate(b, PI);
    addBuildingVolumes(b, f, hospitalCareWings);
    apron(f, -25.744, -18.815, -2.681, 2.056);
    apron(f, -6.726, 1.782, -1.826, 18.949);
    apron(f, 5.575, 29.03, 20.427, 38.167);
    path(f, -1.024, -0.784, -0.931, -15.273, 1.647);
    path(f, 22.764, -30.744, 21.731, 17.822, 1.552);
    path(f, 21.73, 17.816, 33.164, 17.853, 1.631);
    path(f, 21.981, -32.071, -23.425, -32.029, 1.53);
    walk(f, 22.755, -29.713, 21.732, 16.661, 1);
    pad(f, -7.244, -14.002, 0, [false, true, true, true]);
    block(f, 12.442, 30.244, 4.981, 2.718, 0.962);
    glow(f, 12.444, 29.845, 3.241);
    block(f, -0.921, 3.346, 2.511, 5.031, 0.817);

    for (const x of [-17.19, -10.038, -7.648]) {
        for (let i = 0; i < 3; i++) {
            tree(
                x + Math.sin(i + x),
                6.726 + i * 5.619,
                10.583 + 3.496 * Math.cos(i + x),
                i === 2 ? 6 : 1,
            );
        }

        plantedBed(x, 21.295, 1.221, 0);
    }

    bench(-7.279, 27.744, PI);

    for (const z of [-29.301, -21.473, -5.543, 7.418, 14.387, 25.708]) {
        tree(25.211 + 1.37 * Math.cos(z), z, 12.67 + 2.921 * Math.sin(z), 6);
        plantedBed(23.667, z + 1.352, 1, 2);
    }

    const lab = estate(2063, -PI * 0.5).f;
    const side = cityData.architecture[2063];

    addBuildingVolumes(side, lab, [
        [-10.89, -11.566, 10.911, 15.327, 9.447],
        [-4.8, -15.318, 5.623, -11.561, 9.447],
    ]);

    apron(lab, -9.731, 15.115, 11.884, 30.339);
    apron(lab, 10.86, -4.312, 23.928, 14.355);
    pad(lab, 3.167, 28.792, 0, [true, true, false, false, true]);
    block(lab, 0.819, 16.909, 6.436, 3.284, 0.773);
    glow(lab, 0.825, 16.519, 3.681);
    const {f: guard} = estate(2169);

    tiles(
        guard,
        [
            [-3.449, -2.186],
            [3.69, -2.318],
            [3.907, 3.98],
            [-3.921, 3.704],
        ],
        3,
    );

    glow(guard, -2.377, -0.6, 2.649, 0xff_db_9c);

    for (const id of [2452, 2453, 2903, 2930]) {
        const logisticsB = cityData.architecture[id],
            {f: estateFrame} = estate(logisticsB);

        apron(
            estateFrame,
            -logisticsB.w * 0.5 - 0.337,
            logisticsB.l * 0.5 - 0.055,
            logisticsB.w * 0.5 + 0.317,
            logisticsB.l * 0.5 + 2.773,
        );
    }
};

export const prepareHospitalGrounds = (cityData, helpers) => {
    const walk = createPromenadeLayout(cityData, 3_286_963);
    boundary(cityData, helpers, walk);
    mainEntrance(cityData, helpers, walk);
    polyclinicGrounds(cityData, helpers, walk);
    oldPolyclinic(cityData, helpers, walk);
    childGarden(cityData, helpers, walk);
    maternity(cityData, helpers, walk);
    infectiousCourt(helpers, walk);
    departmentYard(helpers);
    logistics(cityData, helpers, walk);
};
