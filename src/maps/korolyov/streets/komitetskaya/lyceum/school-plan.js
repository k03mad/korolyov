import {preparePlayingFields} from './playing-fields-plan.js';

// начало координат на фасаде под флагштоками, X вдоль Комитетской к Нестеренко
export const schoolAxis = [-740.35, -1518, -0.836765];
export const lobby = -0.23;
export const ramp = {x: 1.574, start: 4.375, end: 6.019, width: 1.461};
export const entranceColumns = [-6.312, -2.473, 2.473, 6.312];

export const addSchoolStore = add => {
    add({
        origin: [-779.681, -1581.974, -0.109],
        loop: [
            [-3.261, -1.685],
            [3.261, -1.685],
            [3.261, 1.685],
            [-3.261, 1.685],
        ],
        kind: 1,
        levels: 1,
        height: 2.935,
    });
};

export const shoulders = [
    {edge: -41.046, outer: -48.891, door: -6.432, back: -9.698},
    {edge: 43.17, outer: 48.869, door: -6.151, back: -10.281},
];

// у торцов плита козырька выступает за стены, проёмы под ней остаются открытыми
export const schoolOutline = () => {
    const [westEnd, eastEnd] = shoulders;

    const [x, z, a] = schoolAxis,
        c = Math.cos(a),
        s = Math.sin(a);

    return [
        [-28.55, -45.14],
        [32.54, -45.14],
        [32.54, -30.31],
        [5.98, -30.31],
        [5.98, -17.671],
        [eastEnd.edge, -17.671],
        [eastEnd.edge, eastEnd.back],
        [eastEnd.outer, eastEnd.back],
        [eastEnd.outer, eastEnd.door],
        [eastEnd.edge, eastEnd.door],
        [eastEnd.edge, 0],
        [westEnd.edge, 0],
        [westEnd.edge, westEnd.door],
        [westEnd.outer, westEnd.door],
        [westEnd.outer, westEnd.back],
        [westEnd.edge, westEnd.back],
        [westEnd.edge, -17.671],
        [-5.788, -17.671],
        [-5.788, -30.31],
        [-28.55, -30.31],
    ].flatMap(([u, v]) => [(x + c * u - s * v) * 10, (z + s * u + c * v) * 10]);
};

export const forecourtGates = [
    [-51.856, 10.384, 0.0447, 3.892],
    [-0.12, 12.7, 0.0447, 3.884],
    [51.743, 15.011, 0.0447, 4.332],
    [34.36, -63.13, 0.729, 2.84],
];

export const bike = [3.796, 13.269];
export const cameraPole = [-4.338, 21.926];
export const binScreen = [-55.569, 8.538];

export const bedFront = dir => (dir < 0 ? 5.622 : 6.333);

const back = [-25.34, -116.47],
    east = [88.46, 16.69],
    west = [-128.55, 6.95];

const perimeter = [
    [west, ...forecourtGates.slice(0, 3), east],
    [east, [90.42, -13.09], [62.86, -37.66], forecourtGates[3], [5.082, -89.275]],
    [
        [2.722, -91.369],
        back,
        [-34.46, -114.03],
        [-40.94, -109.27],
        [-113.71, -37.96],
        [-131.58, -20.75],
        west,
    ],
];

const prepareRailing = (f, railing, block) => {
    for (const run of perimeter) {
        for (let i = 1; i < run.length; i++) {
            const [x, z, , w = 0] = run[i - 1],
                [u, v, , l = 0] = run[i];

            const length = Math.hypot(u - x, v - z);

            const c = ((u - x) * 0.5) / length,
                s = ((v - z) * 0.5) / length;

            railing(x + w * c, z + w * s, u - l * c, v - l * s, 0x30_32_39, 1.686, 13);
        }
    }

    for (const [x, z, a, w] of forecourtGates) {
        block(f, x, z, w, 0.118, 1.86, 'rail', a);
    }
};

const paveApproaches = (cityData, f, {tiles, entry}) => {
    const road = cityData.plan.roads[1206];

    const edge = d => {
        const p = road.at(d, 4.017);
        return f.local(p.x, p.z);
    };

    road.vergeCover ??= new Map();
    const cover = road.vergeCover;
    const surface = points => tiles(f, points, 'asphalt', -0.027, cover);
    entry(1206, 1, 264.758, 271.113);
    entry(1206, 1, 368.032, 374.357);

    surface([
        edge(264.684),
        edge(271.211),
        [49.038, 17.582],
        [48.261, 10.211],
        [43.109, 9.875],
        [43.11, -9.61],
        [55.266, -8.948],
        [54.35, 17.64],
    ]);

    surface([
        edge(368.061),
        edge(374.417),
        [-54.109, 15.29],
        [-54.117, 3.871],
        [-52.739, -9.915],
        [-41.016, -9.973],
        [-41.016, 6.29],
        [-48.811, 6.477],
        [-49.912, 14.861],
    ]);

    surface([
        [-8.336, -0.213],
        [8.014, -0.152],
        [7.859, 3.84],
        [6.816, 7.496],
        [5.973, 13.051],
        [-7.542, 12.39],
        [-7.76, 6.131],
    ]);

    surface([
        [-3.834, 11.548],
        [4.443, 11.958],
        [4.763, 19.441],
        [-3.873, 19.037],
    ]);

    surface([[-1.743, 18.33], [1.902, 18.786], edge(317.993), edge(321.403)]);

    for (const [index, before] of cover) {
        if (!cityData.plantingCover.has(index)) {
            cityData.plantingCover.set(index, before);
        }
    }
};

// группы берёз на клумбах, к воротам и границам участка зелень становится плотнее
const plantSchoolyard = (tree, bed) => {
    for (const [x, z, h, k] of [
        [-9.1, 3.766, 12.611, 6],
        [-10.859, 2.074, 13.553, 6],
        [-12.483, 4.629, 11.502, 6],
        [-15.281, 3.059, 13.104, 6],
        [9.149, 4.371, 12.772, 6],
        [12.839, 2.637, 13.443, 6],
        [15.997, 4.483, 12.237, 6],
        [22.073, 3.678, 13.245, 6],
        [31.43, 4.071, 13.527],
        [-31.691, 2.715, 12.855],
        [-36.138, 4.826, 11.476],
        [-41.171, 8.886, 11.562],
        [-47.093, 9.239, 8.292],
        [46.563, 11.617, 9.763],
        [57.354, 11.49, 11.445],
        [63.847, 6.949, 12.928, 6],
        [72.502, -0.704, 11.643],
        [73.593, -16.389, 9.338],
        [61.312, -25.684, 12.377],
        [50.637, -37.863, 10.899],
        [43.418, -43.952, 12.937],
        [49.94, -42.856, 10.879],
        [52.831, -33.112, 11.967, 6],
        [56.487, -28.837, 10.838],
        [54.317, -20.214, 11.078],
        [57.172, -15.166, 12.328],
        [59.137, -4.763, 12.428],
        [66.11, -19.05, 9.968],
        [62.368, -10.851, 10.157, 6],
        [49.569, -46.419, 12.557],
        [56.264, -40.12, 11.661, 6],
        [43.31, -52.111, 10.235],
        [36.47, -58.163, 12.016],
        [29.725, -61.005, 11.577],
        [21.878, -61.918, 12.621],
        [14.236, -63.133, 10.923],
        [12.291, -59.365, 10.844, 6],
        [1.804, -50.679, 9.936],
        [-13.909, -51.431, 12.815],
        [-22.098, -51.947, 11.611],
        [-27.722, -49.611, 12.871, 6],
        [39.848, -50.611, 11.869],
        [35.609, -38.398, 10.621],
        [27.58, -24.647, 8.937],
        [18.889, -25.933, 10.478, 6],
        [14.928, -20.449, 8.767, 6],
        [-19.099, -25.067, 10.223],
        [-28.543, -21.379, 12.733, 6],
        [-35.527, -23.222, 11.562],
        [-43.214, -19.955, 9.389],
        [-43.659, -28.876, 10.841],
        [-55.966, -16.769, 11.316],
        [-55.73, -5.368, 11.503],
        [-62.681, -5.135, 10.593],
        [28.928, -64.684, 9.891],
        [21.685, -69.367, 12.337],
        [13.897, -77.554, 14.056],
        [9.539, -82.571, 13.721],
        [10.647, -86.797, 12.563],
        [7.033, -89.875, 11.15, 6],
        [15.336, -81.198, 12.667],
        [26.177, -72.929, 12.151],
        [31.436, -68.601, 11.119, 6],
        [20.941, -75.971, 11.88],
        [-12.032, -93.124, 11.522],
        [-19.72, -98.011, 12.371],
        [-27.467, -108.916, 11.334],
        [-34.516, -99.739, 13.623],
    ]) {
        tree(x, z, h, k, true, false, true);
    }

    for (const [x, z, dx, dz, count] of [
        [-121.457, 5.451, 5.144, 0.207, 13],
        [-118.921, 9.063, 4.137, 0.24, 15],
        [-66.093, 14.795, 5.581, 0.346, 2],
        [-46.335, 12.998, 5.877, 0.267, 7],
        [11.021, 15.419, 5.272, 0.117, 7],
        [57.663, 15.803, 4.813, 0.193, 7],
        [-28.912, -105.962, -3.884, 3.87, 8],
        [-69.387, -2.631, -4.236, 1.614, 5],
        [-20.928, -88.975, 4.117, -2.131, 5],
        [-30.439, -60.451, 1.492, -4.853, 4],
        [-49.385, -39.539, -1.968, 4.578, 5],
    ]) {
        for (let i = 0; i < count; i++) {
            const t = i + x;

            tree(
                x + dx * i + 0.95 * Math.cos(t),
                z + dz * i + 0.823 * Math.sin(2.352 * t),
                11.329 + 2.331 * Math.cos(2.03 * t),
                i % 4 === 0 ? 6 : 0,
                true,
                false,
                true,
            );
        }
    }

    for (const [x, z, dz, n] of [
        [-114.723, 18.149, 0.041, 39],
        [-45.62, 21.03, 0.035, 28],
        [14.779, 22.891, -0.027, 19],
        [58.479, 21.53, -0.044, 21],
        [-115.599, 8.971, 0.057, 40],
        [-43.423, 12.386, 0.063, 22],
        [9.117, 14.294, 0.062, 24],
        [56.691, 14.901, 0.103, 19],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + 1.489 * i;

            if (Math.abs(u + 27.78) < 1.17 || Math.abs(u - 29.33) < 1.16) {
                continue;
            }

            bed(u, z + i * dz, 1.481 + 0.146 * Math.sin(i * 1.718), i % 5 === 1 ? 3 : 2, 2.169);
        }
    }
};

export const prepareLyceum = (cityData, helpers) => {
    const {estate, frame, block, glow} = helpers;
    const f = frame(...schoolAxis);
    const {railing, tree, plantedBed, bench} = estate(f);
    cityData.replacedFences.add(398);
    prepareRailing(f, railing, block);
    paveApproaches(cityData, f, helpers);
    preparePlayingFields(helpers);

    block(f, lobby, 2.083, 4.87, 4.216, 3.776);
    block(f, lobby, 4.631, 4.717, 1.121, 0.459);

    block(
        f,
        lobby + ramp.x,
        (ramp.start + ramp.end) * 0.5,
        ramp.width,
        ramp.end - ramp.start,
        0.46,
        'rail',
    );

    for (const x of entranceColumns) {
        block(f, lobby + x, 6.132, 0.231, 0.23, 3.814);
    }

    for (const dir of [-1, 1]) {
        block(f, lobby + dir * 4.456, 3.979, 4.085, 0.491, 3.594, 'rail');
        block(f, lobby + dir * 13.691, bedFront(dir), 12.681, 0.431, 0.468, 'rail');

        block(
            f,
            lobby + dir * 7.671,
            (bedFront(dir) + 0.561) * 0.5,
            0.442,
            bedFront(dir) - 0.56,
            0.461,
            'rail',
        );

        glow(f, lobby + dir * 4.116, 5.014, 3.526);
    }

    for (const {outer} of shoulders) {
        block(f, outer, -0.668, 0.312, 0.336, 3.721);
        glow(f, outer - Math.sign(outer) * 1.917, -3.172, 3.339);
    }

    block(f, ...bike, 1.711, 0.344, 1.027, 'rail', 0.046);
    block(f, ...cameraPole, 0.236, 0.236, 9.215, 'rail');
    block(f, ...binScreen, 2.467, 1.953, 1.711, 'rail');
    bench(6.692, 12.178, Math.PI + 0.045);
    bench(-5.614, 11.507, Math.PI + 0.045);
    plantSchoolyard(tree, plantedBed);
};

export const placeLyceumCars = (park, frame) => {
    const f = frame(...schoolAxis);

    for (const [x, z, a] of [
        [50.092, 20.631, -0.076],
        [53.316, 20.609, 0.03],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.032, true);
    }
};
