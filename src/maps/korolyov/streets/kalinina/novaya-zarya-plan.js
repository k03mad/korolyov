import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const home = [
    [-7.981, 7.089],
    [28.846, 6.014],
    [29.036, 20.134],
    [-15.204, 20.134],
    [-33.219, -6.639],
    [-21.952, -14.206],
];

export const service = [
    [16.11, -19.829],
    [33.144, -20.061],
    [33.176, -13.619],
    [16.257, -13.128],
];

export const shops = [
    [16.257, -15.474],
    [30.894, -15.437],
    [30.991, 19.991],
    [16.529, 19.732],
];

export const quarter = [
    [-11.46, 18.652],
    [15.903, 18.738],
    [15.878, 20.115],
    [15.889, 21.794],
    [15.91, 27.744],
    [-8.23, 27.743],
    [-11.446, 26.247],
];

export const arcade = [
    [30.555, -13.679],
    [33.106, -13.666],
    [33.068, 30.819],
    [15.604, 30.767],
    [15.598, 20.355],
    [30.529, 20.318],
];

export const edge = [
    [-19.818, 12.97],
    [-11.036, 17.549],
    [-11.091, 26.232],
    [-16.634, 26.119],
    [-19.254, 23.49],
];

// the centre of each door and its landing share the same row of mullions
export const arcadeShops = [
    {start: 0, n: 5, id: 6, door: 2, leaves: 1, steps: 2, rise: 0.123, w: 2.616},
    {start: 5, n: 6, id: 29, door: 2, leaves: 2, steps: 3, rise: 0.122, w: 2.985},
    {start: 11, n: 5, id: 15, door: -1},
    {start: 16, n: 5, id: 3, door: 0, leaves: 2, steps: 3, rise: 0.18, w: 3.027},
].map(bay => {
    const span = (quarter[4][0] - quarter[5][0]) / 21;
    const x = (bay.start + bay.n * 0.5 - 10.5) * span;
    const width = span * bay.n - 0.049;

    return {
        ...bay,
        x,
        width,
        entry: x + ((bay.door + ((bay.leaves ?? 1) - bay.n) * 0.5) * width) / bay.n,
    };
});

export const commissionDoor = -1.368;
export const entranceSteps = {x: 1.917, w: 4.381, run: 4.415};

export const courtEntries = [
    {side: 0, x: 4.387, y: 0.778},
    {side: 5, x: -1.271, y: 1.168},
];

// leave the central island and a single traffic lane between the porches and cellar doors
export const alignZaryaAccess = (links, sides) => {
    // leave a continuous pavement behind the parking row and the steps at the corner
    sides[774][1].splice(
        -2,
        0,
        -31_972,
        -11_099,
        -31_953,
        -11_344,
        -31_949,
        -11_370,
        -31_923,
        -11_391,
        -31_911,
        -11_420,
        -31_915,
        -11_476,
    );

    const road = links[672];
    road[2] = 41;

    road[5].splice(
        2,
        6,
        -32_469,
        -11_266,
        -32_345,
        -11_402,
        -32_317,
        -11_419,
        -32_287,
        -11_414,
        -32_212,
        -11_359,
        -32_197,
        -11_334,
        -32_208,
        -11_223,
    );

    road[6] = [0, 8];
};

const wallFrame = (f, frame, loop = home, i = 3) => {
    const [x, z] = loop[i];
    const [u, v] = loop[(i + 1) % loop.length];
    return frame(...f.at((x + u) * 0.5, (z + v) * 0.5), f.a + Math.atan2(z - v, x - u));
};

const prepareZaryaDoors = (f, cover, {frame, block, glow, apron, tileArea}) => {
    const wall = (loop, i) => wallFrame(f, frame, loop, i);
    const street = wall(home, 3);
    const shop = wall(quarter, 4);
    const main = wall(arcade, 2);
    const salon = wall(edge, 4);
    const loading = wall(service, 0);
    const back = wall(shops, 3);
    const delivery = wall(service, 3);
    const {x, w, run} = entranceSteps;
    block(main, x, 1.151, w, 2.284, 0.596);
    block(main, x + w * 0.5 + run * 0.5, 0.903, run, 1.381, 0.643);
    glow(main, x, 0.668, 3.012);

    for (const bay of arcadeShops) {
        if (bay.door < 0) {
            continue;
        }

        const depth = 1.297 + (bay.steps - 1) * 0.326;
        block(shop, bay.entry, depth * 0.5, bay.w, depth, bay.rise * bay.steps);
        glow(shop, bay.entry, 0.477, 2.716);
    }

    block(salon, 3.664, 0.654, 2.014, 1.264, 0.197);
    block(street, commissionDoor + 0.403, 1.585, 2.903, 3.151, 1.017);
    tileArea(street, commissionDoor - 3.913, 0.03, commissionDoor + 2.436, 5.193, 1);
    glow(street, commissionDoor, 0.946, 3.402);

    for (const {side, x: porch} of courtEntries) {
        const door = wall(home, side);
        block(door, porch, 1.279, 2.777, 2.526, 1.048);
        block(door, porch + 3.474, 0.903, 4.114, 1.786, 1.438);
        apron(door, porch - 6.854, 0.055, porch + 5.661, 4.36, -0.024, cover);
        glow(door, porch, 1.516, 3.125);
    }

    block(loading, 0.526, 0.745, 2.334, 1.465, 0.397);
    block(loading, 7.043, 0.437, 2.168, 0.853, 0.234);
    block(delivery, -1.067, 0.372, 1.891, 0.715, 0.204);
    block(back, 1.352, 0.931, 4.133, 1.844, 1.851);
    block(back, -2.047, 1.142, 1.888, 1.543, 1.761, 'rail');
    apron(back, -15.218, -0.039, 4.413, 4.951, -0.024, cover);
};

export const placeZaryaCars = (cityData, park, frame) => {
    const b = cityData.architecture[2449];
    const street = wallFrame(frame(b.x, b.z, b.a), frame);

    for (const [x, z, angle] of [
        [-8.279, 9.428, 0.047],
        [-5.296, 9.323, 3.126],
        [-2.386, 9.459, 0.074],
        [3.571, 9.012, 3.14],
        [6.584, 8.981, 0.038],
        [9.566, 8.887, 3.086],
    ]) {
        park(...street.at(x, z), street.a + angle, false, -0.014, true);
    }
};

const prepareStreetGarden = (f, cover, {frame, hedge, path, tiles, entry}) => {
    const street = wallFrame(f, frame);

    tiles(
        street,
        [
            [-18.728, 6.852],
            [13.615, 6.041],
            [13.633, 11.967],
            [-18.748, 12.78],
        ],
        'asphalt',
        -0.017,
        cover,
    );

    tiles(
        street,
        [
            [-10.145, 3.887],
            [8.013, 3.352],
            [13.822, 6.042],
            [-10.16, 6.619],
        ],
        1,
        -0.014,
        cover,
    );

    path(street, 13.622, 7.314, 18.61, 12.97, 2.104, 1);
    hedge(street, -15.35, 2.344, -5.631, 2.674, 1.071, 11);
    hedge(street, 1.146, 2.811, 8.61, 2.706, 0.997, 11);
    entry(643, -1, 323.875, 356.325);
};

const plantZaryaCourt = (f, {tree, plantedBed}, {path, kerb}) => {
    for (const [x, z, h, k] of [
        [-2.062, -3.253, 12.37, 0],
        [4.011, -4.271, 15.761, 2],
        [6.712, -9.613, 11.865, 0],
        [-4.855, -8.493, 10.597, 3],
        [1.804, -12.24, 14.56, 0],
        [-7.414, -13.737, 13.486, 2],
        [-4.533, -16.893, 8.323, 0],
        [4.206, -18.111, 15.72, 0],
        [6.503, -23.325, 10.981, 3],
    ]) {
        tree(x, z, h, k, true);
    }

    for (const [x, z] of [
        [5.038, -7.415],
        [-2.989, -5.321],
        [-4.763, -11.97],
        [5.661, -17.18],
        [-7.156, -14.634],
    ]) {
        plantedBed(x, z, 0.719, 2);
    }

    path(f, 0.454, -1.826, 0.335, -8.322, 0.923, 2);
    path(f, 0.335, -8.322, -1.683, -15.861, 0.817, 2);
    path(f, -1.683, -15.861, -1.53, -19.071, 0.831, 2);

    kerb(
        f,
        [
            [1.281, -2.409],
            [5.461, -2.431],
            [7.241, -3.581],
            [7.479, -11.562],
            [7.673, -21.677],
        ],
        0.377,
    );
};

const placeZaryaScooters = (cityData, f) => {
    const pair = Array.from({length: 6}, (_, i) => [
        ...f.at(3.683 + i * 0.764, 29.095 + 0.124 * Math.cos(i * 1.863)),
        f.a + 0.135 * Math.sin(i * 2.961),
    ]);

    const stand = {x: pair[0][0], z: pair[0][1], a: f.a, code: 'rental', k: 1, seed: 0.795, pair};
    cityData.rentals.push(stand);
    cityData.registry.add('street', stand);
};

export const prepareNovayaZarya = (cityData, helpers, walk) => {
    const {estate, tiles, path, apron, glow, block, pad, lot} = helpers;
    const garden = estate(2449);
    const {f, tree, plantedBed} = garden;

    addBuildingVolumes(cityData.architecture[2449], f, [
        [-11.093, 7.045, 28.993, 20.163, 28.255],
        [-23.337, -5.147, -10.872, 14.112, 28.255],
        [16.173, -13.503, 30.969, 6.42, 9.061],
        [16.189, -19.93, 33.155, -13.523, 10.971],
        [-18.99, 17.521, -11.06, 26.247, 4.248],
        [-11.46, 20.132, 15.675, 27.749, 4.467],
        [15.662, 20.134, 33.029, 30.816, 4.562],
        [30.99, -13.633, 33.165, 20.134, 4.562],
    ]);

    block(f, 24.345, 25.401, 17.455, 10.723, 4.563);
    block(f, 2.273, 23.901, 26.583, 7.699, 4.453);
    block(f, -13.916, 21.784, 5.57, 8.666, 4.244);
    block(f, -17.937, 20.215, 2.842, 6.691, 4.244, 'wall', -0.048);
    block(f, -15.733, 23.576, 6.933, 2.786, 4.244, 'wall', 0.785);

    tiles(
        f,
        [
            [-20.695, 22.731],
            [34.93, 22.384],
            [34.81, 35.163],
            [-18.535, 34.753],
        ],
        2,
    );

    tiles(
        f,
        [
            [32.418, -21.395],
            [38.366, -23.687],
            [38.624, 35.345],
            [32.205, 35.392],
        ],
        2,
    );

    tiles(
        f,
        [
            [-33.588, -7.244],
            [-14.114, 21.121],
            [-20.585, 27.151],
            [-37.548, -4.331],
        ],
        1,
    );

    apron(f, 15.834, -26.985, 34.562, -19.718);
    path(f, 35.951, -42.182, 35.852, 34.069, 2.384, 2);
    path(f, -25.683, 30.513, -10.79, 32.034, 3.207, 1);
    path(f, -10.782, 31.769, 14.034, 31.882, 2.98, 2);
    path(f, 14.139, 32.244, 18.272, 34.864, 2.688, 1);
    path(f, 18.218, 34.672, 37.348, 34.595, 2.934, 1);
    walk(f, -17.141, 31.229, 12.702, 31.324, 4);
    walk(f, 15.219, 34.117, 37.396, 34.506, 3);
    walk(f, 35.648, -19.214, 35.464, 32.571, 4);

    for (const [x, z] of [
        [-13.372, 26.489],
        [31.59, 31.277],
        [33.662, -3.774],
        [33.648, 11.035],
    ]) {
        glow(f, x, z, 3.149);
    }

    prepareZaryaDoors(f, cityData.plantingCover, helpers);
    placeZaryaScooters(cityData, f);

    // два сквозных проезда между рядами на трапециевидной площадке
    lot(f, 10.889, 54.976);

    tiles(
        f,
        [
            [-16.286, 34.415],
            [40.926, 34.663],
            [40.351, 39.808],
            [-13.455, 40.392],
        ],
        2,
    );

    tiles(
        f,
        [
            [-13.692, 38.159],
            [41.45, 38.167],
            [40.359, 53.113],
            [-8.248, 53.133],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [-8.411, 52.141],
            [40.541, 52.194],
            [24.523, 71.237],
            [7.347, 71.215],
        ],
        'asphalt',
    );

    for (const [x, z, a, mask] of [
        [12.418, 40.273, 0, '11101010111010111'],
        [16.049, 52.471, PI, '11110101101110'],
        [15.997, 58.894, 0, '10110111101'],
    ]) {
        pad(
            f,
            x,
            z,
            a,
            Array.from(mask, s => s === '1'),
            2.821,
        );
    }

    cityData.plan.roads[643].vergeCover = cityData.plantingCover;
    prepareStreetGarden(f, cityData.plantingCover, helpers);
    plantZaryaCourt(f, garden, helpers);

    for (const [x, z, h] of [
        [-30.879, -0.472, 10.539],
        [-26.527, 11.952, 10.12],
        [-24.113, 17.526, 9.53],
        [-20.445, 25.334, 6.483],
    ]) {
        tree(x, z, h, 0, true);
        plantedBed(x - 0.246, z + 1, 0.956);
    }

    for (let i = 0; i < 6; i++) {
        plantedBed(-34.917 + i * 0.971, -4.696 + i * 1.533, 0.761, i % 2);
    }
};
