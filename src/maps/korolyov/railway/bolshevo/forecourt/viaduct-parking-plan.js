const axis = [-534.95, -1489.26, 0.2066];

// между зебрами дорожка проходит перед обоими устоями и сеткой под балками
export const alignViaductWalks = sides => {
    // огибаем красные скобы напротив входа и выходим к лестнице за террасой
    sides[2205][1].splice(
        2,
        6,
        -4872,
        -14_336,
        -4907,
        -14_434,
        -4975,
        -14_681,
        -4966,
        -14_762,
        -4934,
        -15_026,
    );

    sides[2213][1].splice(4, 2, -4966, -14_762);
    sides[2178][1].splice(42, 0, -5665, -14_853, -5681, -14_789, -5687, -14_718);
};

export const parkingBooth = [14.352, 13.756];

export const gatePivots = [
    [18.827, 14.669, 1],
    [18.425, 22.453, -1],
];

// с торца у въезда створки распахнуты в сторону ограды
export const parkingFence = [
    [26.063, 13.145],
    [20.487, 12.367],
    [11.578, 11.823],
    [-12.336, 11.911],
    [-14.856, 12.319],
    [-14.312, 25.864],
    [-14.443, 43.468],
    [-14.059, 60.154],
    [-13.208, 66.474],
    [-11.52, 72.174],
    [-8.505, 77.142],
    [-3.824, 81.322],
    [1.579, 83.347],
    [7.343, 83.423],
    [14.849, 82.498],
    [19.667, 81.185],
    [21.367, 79.193],
    [22.139, 75.753],
    [22.333, 64.634],
    [22.844, 49.827],
    [23.841, 35.647],
    [25.379, 22.682],
];

export const gateLeaves = [
    [...parkingFence[0], -1],
    [...parkingFence.at(-1), 1],
];

export const parkingKerb = [
    [26.628, 22.617],
    [25.472, 35.787],
    [25.012, 49.906],
    [24.36, 57.812],
    [23.537, 63.298],
    [23.42, 68.991],
    [23.644, 73.663],
    [23.277, 78.332],
    [22.693, 80.883],
    [21.181, 82.016],
    [16.474, 83.483],
    [7.458, 84.9],
    [1.318, 84.808],
    [-4.472, 82.745],
    [-9.058, 77.646],
    [-12.215, 72.497],
    [-13.814, 66.733],
    [-14.958, 58.609],
    [-16.111, 38.779],
    [-16.482, 29.549],
];

export const underpassRails = [
    [-18.283, 5.589, 26.936, 6.137],
    [26.936, 6.137, 26.814, 12.985],
    [-18.081, 2.899, -11.546, 2.988],
    [-11.546, 2.988, -11.676, -0.812],
    [11.637, 3.281, 26.858, 3.492],
    [11.637, 3.281, 11.543, -0.471],
];

export const forecourtSigns = [
    [26.566, 12.662, -2.146, 'park'],
    [26.224, 23.419, -3.008, 'roundabout'],
    [33.994, 26.63, -3.093, 'noStop'],
    [34.15, 48.465, -3.005, 'tow'],
    [43.605, 48.387, -0.374, 'tow'],
];

export const divider = [
    [34.067, 25.565],
    [33.762, 49.781],
    [43.953, 49.429],
    [34.551, 25.49],
];

export const visitDivider = post => {
    for (let i = 1; i < divider.length; i++) {
        const [x, z] = divider[i - 1];
        const [u, v] = divider[i];
        const count = Math.round(Math.hypot(u - x, v - z) / 1.492);

        for (let j = 0; j < count; j++) {
            if ((i === 1 && (j === 1 || j === count - 1)) || (i === 3 && j === 1)) {
                continue;
            }

            const t = j / count;
            post(x + (u - x) * t, z + (v - z) * t, i === 2, i === 3 && j === 7);
        }
    }
};

export const walkScreen = [
    [-11.509, 0.348],
    [-11.528, 2.92],
    [11.539, 3.183],
    [11.526, 0.426],
];

export const forEachSection = (points, visit) => {
    for (let i = 1; i < points.length; i++) {
        visit(...points[i - 1], ...points[i]);
    }
};

export const prepareViaductParking = (cityData, {frame, estate, block, entry, tiles, glow}) => {
    const f = frame(...axis);
    cityData.viaductParking = f;
    const {roads} = cityData.plan;
    const {tree, plantedBed} = estate(f);
    const cover = cityData.plantingCover;
    const asphalt = (points, y = -0.031) => tiles(f, points, 'asphalt', y, cover);
    // карман со стороны рынка, сквозной ряд под балками и открытая площадка перед охраной
    asphalt(parkingFence);

    asphalt(
        [
            [-10.842, 6.192],
            [10.911, 6.468],
            [11.238, 12.784],
            [-10.871, 12.863],
        ],
        -0.041,
    );

    asphalt(
        [
            [19.815, 13.153],
            [30.058, 12.541],
            [30.55, 22.298],
            [24.707, 23.142],
            [18.225, 22.716],
        ],
        -0.038,
    );

    asphalt(
        [
            [-18.728, 13.268],
            [-14.512, 12.537],
            [-14.076, 27.792],
            [-16.224, 29.88],
            [-18.437, 28.653],
        ],
        -0.037,
    );

    // левый край спуска просматривается до круглой клумбы, между полосами только гибкие столбики
    asphalt([
        [29.581, 11.816],
        [33.982, 12.371],
        [51.039, 56.728],
        [50.047, 60.009],
        [27.484, 60.847],
        [27.674, 24.194],
    ]);

    asphalt(
        [
            [27.463, 22.74],
            [30.458, 22.419],
            [31.625, 56.976],
            [27.043, 59.132],
            [23.97, 63.069],
            [24.63, 49.071],
            [25.452, 35.265],
        ],
        -0.037,
    );

    // съезд плавно расширяется у стоянки, с двух сторон полосы ограничивает окрашенный борт
    asphalt(
        [
            [24.793, 50.571],
            [29.282, 55.765],
            [26.783, 65.783],
            [24.178, 68.292],
            [23.316, 64.477],
        ],
        -0.042,
    );

    entry(2261, 1, 0, 48.724);
    entry(2261, -1, 0, 48.724);
    entry(2266, -1, 0, 48.478);
    // за мачтой у веранды красные скобы поворачивают к торговому ряду
    entry(2266, 1, 0, 23.574);

    asphalt(
        [
            [43.566, 32.848],
            [48.895, 33.273],
            [58.243, 46.122],
            [54.668, 48.72],
            [49.982, 51.439],
            [44.5, 38.489],
        ],
        -0.012,
    );

    const {railing} = estate(f);

    for (const [x, z, u, v] of [
        [44.411, 32.595, 46.429, 32.747],
        [47.097, 32.864, 48.851, 33.007],
        [49.514, 33.762, 50.494, 35.226],
    ]) {
        railing(x, z, u, v, 0xa8_23_1f, 0.591, 15);
    }

    railing(37.175, 10.926, 39.114, 10.587, 0x2a_5b_9e, 0.591, 15);
    entry(2268, -1, 304.657, 320.223);
    entry(2268, -1, 294.742, 298.048);
    entry(2267, -1, 4.745, 8.12);

    for (const id of [2261, 2266, 2267, 2268, 2269, 2297]) {
        const r = roads[id];
        r.vergeCover = cover;
        r.treeGaps = [{side: -1, from: 0, to: r.length}];

        if (id === 2261 || id === 2297 || id === 2269) {
            r.treeGaps.push({side: 1, from: 0, to: r.length});
        }
    }

    const rail = (x, z, u, v, h) => {
        const angle = Math.atan2(u - x, z - v);
        const length = Math.hypot(u - x, v - z);
        const n = Math.ceil(length / 4.825);

        for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n;
            block(f, x + (u - x) * t, z + (v - z) * t, 0.109, length / n + 0.016, h, 'rail', angle);
        }
    };

    forEachSection(parkingFence, (...p) => rail(...p, 1.837));

    for (const [x, z, sign] of gateLeaves) {
        rail(x, z, x, z + sign * 2.716, 1.825);
    }

    forEachSection(walkScreen, (...p) => rail(...p, 2.553));

    for (const p of underpassRails) {
        rail(...p, 0.776);
    }

    const [x, z] = parkingBooth;
    block(f, x, z, 5.118, 2.717, 3.257);
    block(f, x + 2.982, z + 0.19, 0.84, 1.382, 0.996, 'rail');
    block(f, x - 1.784, z + 1.904, 1.251, 1.126, 0.641);

    for (const offset of [-2.197, 1.867]) {
        block(f, x + offset, z + 2.181, 0.065, 0.065, 2.638, 'pole');
    }

    glow(f, x + 1.835, z + 1.698, 2.532);

    for (const [u, v] of gatePivots) {
        block(f, u, v, 0.421, 0.42, 1.169, 'pole');
    }

    for (const [u, v] of forecourtSigns) {
        block(f, u, v, 0.136, 0.136, 3.184, 'rail');
    }

    visitDivider((u, v) => block(f, u, v, 0.116, 0.116, 0.762, 'pole'));

    tree(22.567, 76.387, 6.727, 2);
    plantedBed(22.712, 77.989, 1.753, 0);
    plantedBed(22.896, 74.582, 1.243, 2);
};

// проезды идут по обе стороны от опор и соединяются у крайних рядов
const rows = [
    [-9.251, 15.061, 7, true, [2]],
    [18.964, 28.641, 9, false, [0, 1, 2, 4, 5, 6, 7]],
    [18.715, 55.413, 6, false, [0, 2, 3, 5]],
    [3.651, 27.786, 5, false, [0, 3]],
    [-3.697, 27.786, 5, false, [2]],
    [3.631, 48.313, 7, false, [0, 5]],
    [-3.692, 48.313, 7, false, [0, 4]],
];

export const placeViaductParkingCars = (cityData, park, borders) => {
    const f = cityData.viaductParking;

    for (const [x, z, count, cross, gaps] of rows) {
        const a = f.a + (cross ? 0 : Math.PI * 0.5);
        const step = 2.737;
        const at = i => f.at(x + (cross ? i * step : 0), z + (cross ? 0 : i * step));

        for (let i = 0; i <= count; i++) {
            const [u, v] = at(i - 0.5);
            borders.push({x: u, z: v, c: Math.cos(a), s: Math.sin(a), shop: true});

            if (i === count || gaps.includes(i)) {
                continue;
            }

            const yaw = a + (Math.sin(x + 4.712 * i) < 0.092 ? Math.PI : 0);
            park(...at(i), yaw + 0.023 * Math.sin(i + z), false, -0.012, true);
        }
    }

    for (const [x, z, a] of [
        [-16.317, 15.987, -0.064],
        [-15.901, 22.341, -0.064],
        [26.847, 33.812, 0.071],
        [26.733, 42.996, 0.026],
        [48.646, 38.509, 0.924],
        [50.317, 40.849, 0.949],
        [52.012, 43.217, -2.208],
    ]) {
        park(...f.at(x, z), f.a + a + Math.PI, false, -0.013, true);
    }
};
