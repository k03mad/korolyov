import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const zodiacBuildingPose = [-544.944, -1161.704, -0.00621];

export const zodiacCornerWindows = Array.from({length: 7}, (_, i) => {
    const t = (i * Math.PI) / 12;
    return [7.937 * (1 - Math.cos(t)), -7.937 * (1 - Math.sin(t))];
});

const corner = zodiacCornerWindows.slice(0, 6);
corner.reverse();

export const zodiacFloorOutline = [
    [0.781, -22.113],
    [20.331, -22.113],
    [20.331, -13.962],
    [23.43, -13.962],
    [23.43, -0.151],
    [20.484, 0.166],
    [20.484, -0.089],
    [7.954, -0.089],
    ...corner,
    [0, -10.217],
    [0.781, -10.217],
];

const onMap = ([x, z, a], loop) => {
    const c = Math.cos(a),
        s = Math.sin(a);

    return loop.flatMap(([u, v]) => [(x + c * u - s * v) * 10, (z + s * u + c * v) * 10]);
};

// two low shopping rows, with a walk through the middle and a delivery gate in the west wall
export const isaevaPassagePose = [-566.13, -1184.56, 0.1101];

export const isaevaSquarePose = [-480, -1140, 0.1068872];

export const isaevaPassageShops = [
    [5635, 8.225, -32.62, 12.76, 3.376, 3.758],
    [5726, 7.867, -77.558, 12.761, -38.931, 3.891],
    [5794, 7.85, -84.849, 12.69, -79.01, 3.681],
    [5793, 7.29, -91.687, 11.38, -87.028, 3.845],
    [5792, 7.31, -97.59, 11.473, -92.652, 3.428],
    [5791, 6.016, -107.72, 10.43, -101.62, 3.636],
    [5790, 17.933, -109.766, 23.901, -105.546, 3.416],
    [5725, 17.63, -104.036, 23.018, -6.216, 3.694],
];

const passageOutlines = new Map(
    isaevaPassageShops.map(([id, x, z, u, v]) => [
        id,
        onMap(isaevaPassagePose, [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ]),
    ]),
);

// the underpass is in line with the central aisle. Keep the ends open for foot traffic
export const isaevaPlazaShops = [
    [-40.556, -22.146],
    [28.247, -22.146],
    [28.247, -13.351],
    [22.057, -13.351],
    [22.057, -13.811],
    [3.316, -13.811],
    [3.316, -14.221],
    [-17.781, -14.221],
    [-17.781, -13.531],
    [-39.481, -13.531],
    [-40.556, -15.473],
];

export const isaevaSouthLights = [
    [-554.479, -1254.992, 1.724],
    [-556.157, -1222.159, 1.625],
    [-558.911, -1189.429, 1.63],
    [-552.136, -1162.156, 0.721],
    [-529.928, -1145.917, 0.199],
    [-501.672, -1143.782, 0.144],
    [-472.187, -1140.834, 0.238],
    [-441.147, -1136.979, 0.087],
];

export const isaevaCanvasHall = [12.236, 6.105];

export const isaevaProduceTruck = [15.974, 15.788, -0.563];

export const isaevaTicketBooths = [
    [-14.728, -6.016, -3.427, -1.582, 4.259],
    [3.235, -5.413, 6.383, -2.131, 3.412],
];

export const getIsaevaSquareOutline = (i, xy) => {
    if (i === 5705) {
        return [-1334, -8892, -265, -8800, -276, -8671, -1345, -8764];
    }

    if (i === 5602) {
        return onMap(zodiacBuildingPose, zodiacFloorOutline);
    }

    if (i === 5636) {
        const [x, z, u, v] = isaevaTicketBooths[0];

        return onMap(isaevaSquarePose, [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ]);
    }

    if (i === 5603) {
        return onMap(isaevaSquarePose, isaevaPlazaShops);
    }

    return passageOutlines.get(i) ?? xy;
};

const strip = (f, tiles, x, z, u, v, level = -0.023, pattern = 1) => {
    tiles(
        f,
        [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ],
        pattern,
        level,
    );
};

export const getIsaevaApproachRail = cityData => {
    const front = cityData.plan.roads[2181],
        street = cityData.plan.roads[2244];

    const points = [];

    for (let i = 33; i >= 1; i--) {
        points.push(street.at(i * 1.918, 4.986));
    }

    for (let i = 0; i <= 28; i++) {
        points.push(front.at(i * 1.841, -4.986));
    }

    for (const [x, z] of [
        [-540.391, -1145.123],
        [-537.971, -1144.633],
        [-530.728, -1144.213],
        [-524.143, -1143.774],
        [-517.383, -1143.374],
    ]) {
        const step = points.at(-1);
        const n = Math.ceil(Math.hypot(step.x - x, step.z - z) / 2.421);

        for (let i = 1; i <= n; i++) {
            points.push({x: step.x + ((x - step.x) * i) / n, z: step.z + ((z - step.z) * i) / n});
        }
    }

    return points;
};

export const prepareIsaevaSquare = (cityData, {frame, glow, tiles, block, estate, path}) => {
    const world = frame(0, 0);
    const walk = frame(...isaevaPassagePose);
    const street = frame(...isaevaSquarePose);
    const {tree, plantedBed, railing} = estate(street);
    // paver fan turns into the deep setback between the upper station entrance and the road
    strip(walk, tiles, 5.697, -75.917, 8.296, -32.49, -0.045, 'asphalt');
    strip(walk, tiles, 7.995, -109.966, 24.391, 14.246, -0.027);

    tiles(
        walk,
        [
            [7.783, 2.1],
            [33.413, 1.17],
            [38.848, 24.491],
            [13.691, 23.456],
        ],
        1,
        -0.023,
    );

    tiles(
        walk,
        [
            [7.862, 1.751],
            [16.634, 2.32],
            [15.125, 24.517],
            [8.787, 17.373],
        ],
        1,
        -0.02,
    );

    tiles(
        walk,
        [
            [12.836, 20.72],
            [44.285, 18.3],
            [45.351, 36.211],
            [21.167, 33.762],
        ],
        1,
        -0.021,
    );

    tiles(
        walk,
        [
            [19.765, 29.514],
            [49.996, 28.294],
            [50.331, 35.776],
            [28.229, 35.849],
        ],
        1,
        -0.022,
    );

    strip(street, tiles, -58, -17.721, -20.221, -2.566, -0.021);
    strip(street, tiles, -29.215, -15.933, 16.961, -0.388);
    strip(street, tiles, 14.296, -19.671, 32.561, -8.728, -0.025);
    strip(street, tiles, -45.796, -32.28, -37.532, -9.484, -0.026);
    strip(street, tiles, -40.891, -27.624, 31.18, -19.193, -0.032, 'asphalt');

    tiles(
        street,
        [
            [28.882, -32.346],
            [36.885, -36.374],
            [39.261, -2.84],
            [28.852, -3.1],
        ],
        1,
        -0.028,
    );

    const grill = cityData.architecture[5723];
    const patio = frame(grill.x, grill.z, grill.a - Math.PI);
    strip(patio, tiles, -23.272, -5.831, -11.621, 16.274, -0.018);
    strip(patio, tiles, -13.195, 3.911, 14.618, 13.562, -0.021);

    tiles(
        street,
        [
            [31.918, -27.164],
            [52.777, -25.064],
            [51.331, -19.633],
            [32.361, -21.761],
        ],
        'asphalt',
        -0.019,
    );

    for (const x of [-10.161, -2.163, 9.757]) {
        glow(patio, x, 5.541, 3.126, 0xff_cb_97);
    }

    for (const [x, z, u, v] of isaevaTicketBooths.slice(1)) {
        block(street, (x + u) * 0.5, (z + v) * 0.5, u - x, v - z, 3.127);
    }

    block(walk, ...isaevaCanvasHall, 7.32, 5.183, 3.137);
    block(walk, 10.861, -35.724, 0.371, 0.367, 7.439, 'pole');
    const [x, z, a] = isaevaProduceTruck;
    block(walk, x, z, 2.153, 5.862, 2.953, 'wall', a);
    block(walk, 10.097, -35.878, 0.116, 6.476, 3.217, 'rail');

    for (const [isaevaSouthLightsX, isaevaSouthLightsZ] of isaevaSouthLights) {
        block(world, isaevaSouthLightsX, isaevaSouthLightsZ, 0.221, 0.231, 8.621, 'pole');
        glow(world, isaevaSouthLightsX, isaevaSouthLightsZ, 7.594, 0xff_f0_cf);
    }

    const rail = getIsaevaApproachRail(cityData);

    for (let i = 1; i < rail.length; i++) {
        const p = rail[i - 1];
        const q = rail[i];
        const dx = q.x - p.x;
        const dz = q.z - p.z;

        block(
            world,
            p.x + dx * 0.5,
            p.z + dz * 0.5,
            Math.hypot(dx, dz) + 0.037,
            0.203,
            0.857,
            'rail',
            Math.atan2(dz, dx),
        );
    }

    for (const innerZ of [-96.322, -84.536, -69.472, -54.113, -38.265, -18.68, -7.252]) {
        glow(walk, 15.127, innerZ, 3.287, 0xff_e6_c6);
    }

    for (const [innerX, innerZ] of [
        [17.233, 5.637],
        [22.921, 12.461],
        [36.211, 20.151],
        [44.939, 20.453],
    ]) {
        glow(walk, innerX, innerZ, 3.341, 0xff_df_b8);
    }

    for (const innerX of [-36.071, -28.681, -17.348, -7.561, 4.811, 13.396, 23.875]) {
        glow(street, innerX, -12.635, 3.132, 0xff_e0_b5);
    }

    for (const innerX of [-11.421, -0.655, 4.792]) {
        glow(street, innerX, -1.991, 3.081, 0xff_e8_c1);
    }

    for (const [u, v, h, k = 0] of [
        [-34.651, -6.283, 9.795],
        [-30.428, -5.922, 9.061],
        [-26.117, -7.776, 8.316, 2],
        [-20.339, -4.881, 9.706],
        [-17.246, -5.471, 9.675],
        [-9.451, -11.721, 11.643],
        [2.194, -6.116, 11.419],
        [11.849, -6.211, 10.522],
        [17.765, -5.733, 11.118],
        [20.704, -2.311, 10.51, 0],
        [26.742, -1.711, 8.186],
        [34.931, -6.097, 9.438],
        [38.873, -19.76, 8.75, 0],
        [44.231, -10.141, 11.78],
        [46.191, -3.876, 7.577],
        [65.417, -17.428, 9.879],
        [77.173, -16.216, 11.17, 0],
    ]) {
        tree(u, v, h, k, true);
    }

    for (const u of [18.144, 22.823, 25.067, 29.128]) {
        plantedBed(u, -4.14, 0.912, 2);
    }

    path(street, -42.965, -24.14, -42.965, -7.115, 1.344);
    path(street, -42.965, -9.816, 26.721, -9.816, 1.718);
    path(street, -1.091, -10.281, -1.091, 0.262, 1.535);
    path(walk, 15.116, -110.076, 15.116, 0.847, 1.675);

    for (const [innerX, innerZ, u, v] of [
        [-35.746, -7.438, -33.468, -5.207],
        [-31.64, -6.926, -29.673, -4.871],
        [-27.188, -8.86, -25.116, -6.695],
        [-21.439, -6.012, -19.147, -3.775],
        [9.727, -6.884, 13.382, -5.148],
        [15.296, -6.431, 18.447, -5.158],
    ]) {
        for (const [innerAngle, b, c, d] of [
            [innerX, innerZ, u, innerZ],
            [u, innerZ, u, v],
            [u, v, innerX, v],
            [innerX, v, innerX, innerZ],
        ]) {
            railing(innerAngle, b, c, d, 0x3b_41_41, 0.493, 15);
        }
    }

    const stroll = createPromenadeLayout(cityData, 58_704);
    stroll(walk, 15.153, -99.361, 15.161, 1.921, 9, -0.028);
    stroll(walk, 19.394, -4.571, 19.846, 18.75, 4, -0.024);
    stroll(walk, 22.415, 24.117, 47.664, 24.224, 4, -0.026);
    stroll(walk, 20.584, 28.429, 41.916, 29.313, 5, -0.025);
    stroll(street, -42.944, -25.438, -42.911, -5.052, 3, -0.022);
    stroll(street, -42.621, -9.927, 26.714, -9.733, 8, -0.028);
    stroll(street, -38.918, -3.887, -17.721, -4.331, 4, -0.029);
    stroll(street, -0.783, -10.841, -0.761, 0.046, 2, -0.028);
};
