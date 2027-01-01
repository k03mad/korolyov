import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

// оси вдоль Кооперативной от ворот гимназии, на юг — вглубь квартала
export const kooperativnayaOrigin = [-333.354, -840.247, 0.09745];
export const postalSteps = 6.587;
export const sideDoor = -23.577;

export const postalSheds = [
    [-13.758, 23.924, 11.284, 13.857, 3.588],
    [-78.47, 48.532, 10.719, 13.152, 3.761],
    [-63.728, 57.209, 10.212, 6.291, 3.378],
];

export const yardGates = [
    [-80.956, 16.169, 7.17],
    [-12.143, 16.401, 14.182],
];

export const binStore = [-89.226, 10.328];
export const gardenGate = 77.321;
export const gateWidth = 4.699;

export const gardenLights = [
    [69.553, 15.26],
    [62.66, 31.698],
    [41.992, 20.746],
    [52.627, 57.83],
    [40.349, 70.896],
    [72.16, 68.55],
];

export const kindergartenShelters = [
    [32.429, 76.247, 6.602, 5.124],
    [47.03, 76.68, 6.81, 7.302],
    [70.669, 77.064, 8.514, 6.338],
    [84.211, 76.38, 8.918, 6.19],
];

export const playLots = [
    [25.077, 57.863, 38.864, 71.637],
    [41.976, 59.173, 54.931, 71.488],
    [60.709, 58.948, 73.582, 71.553],
    [74.917, 57.747, 88.233, 71.831],
];

export const yardToys = [
    ['climber', 28.864, 62.773, 0.14, 2.439, 2.617, 2.339],
    ['sandbox', 35.36, 67.183, 0, 3.454, 3.184, 0.345],
    ['slide', 45.419, 64.337, 0.55, 3.372, 5.329, 3.468],
    ['seesaw', 51.235, 68.213, 0.04, 4.413, 1.176, 1.386],
    ['sandbox', 64.843, 64.615, 0, 3.454, 3.184, 0.345],
    ['arches', 69.143, 68.644, 0, 5.262, 2.166, 2.451],
    ['climber', 78.679, 63.992, -0.348, 2.439, 2.617, 2.339],
    ['slide', 84.357, 66.84, -0.271, 3.372, 5.329, 3.468],
];

const preparePostOffice = (cityData, {estate, block, glow, path, apron, kerb, entry}, f) => {
    const {f: post} = estate(5670, Math.PI);
    const {tree, plantedBed} = estate(f);
    const front = cityData.architecture[5670].l / 2;
    const drive = (x, z, u, v) => apron(f, x, z, u, v, -0.025, cityData.plantingCover);
    entry(2236, 1, 177.386, 248.38);
    drive(-92.412, 2.574, -22.961, 16.356);
    drive(-25.761, 5.21, -17.884, 17.713);
    drive(-83.836, 14.96, -74.775, 48.426);
    drive(-77.23, 26.855, -14.69, 57.234);
    drive(-72.682, 50.482, -24.719, 60.288);

    kerb(
        f,
        [
            [-94.746, 2.799],
            [-92.693, 4.453],
            [-92.53, 16.62],
            [-84.523, 16.641],
            [-84.48, 22.127],
        ],
        0.132,
    );

    kerb(
        f,
        [
            [-23.539, 2.692],
            [-21.872, 4.152],
            [-17.836, 5.243],
            [-17.718, 16.266],
        ],
        0.138,
    );

    path(f, -26.223, 4.726, -5.875, 4.585, 1.726, 'asphalt');
    path(f, -5.875, 4.585, -3.117, 6.45, 1.699, 'asphalt');

    block(post, 3.687, front + 1.228, 9.127, 2.463, 1.306);
    block(post, postalSteps, front + 3.281, 2.281, 1.694, 1.083);
    block(post, 4.554, front + 2.997, 0.348, 0.351, 0.743, 'rail');
    block(post, sideDoor, front + 1.244, 5.656, 2.527, 1.218);
    block(post, sideDoor + 3.543, front + 1.246, 1.603, 1.712, 1.083);
    block(post, sideDoor + 3.547, front + 3.994, 1.616, 3.863, 0.862, 'rail');
    glow(post, postalSteps, front + 1.084, 3.939, 0xff_e8_c4);
    glow(post, sideDoor, front + 1.113, 3.795, 0xff_e0_b8);

    for (const [x, z, w, l, h] of postalSheds) {
        block(f, x, z, w, l, h);
    }

    for (const [x, z, w] of yardGates) {
        block(f, x, z, w, 0.136, 2.327, 'rail');
    }

    block(f, ...binStore, 6.345, 3.017, 2.344);
    block(f, -80.946, 15.815, 0.077, 0.087, 3.396, 'rail');
    block(post, 30.047, 0.365, 2.118, 2.384, 1.129);

    for (const x of [-19.212, 24.983]) {
        block(post, x, -front - 1.686, 4.132, 3.451, 4.377);
    }

    for (const [x, z] of [
        [-94.93, 8.563],
        [-89.739, 18.181],
        [-71.22, 55.788],
        [-38.363, 58.806],
        [-26.18, 58.431],
        [-9.456, 58.634],
        [-8.017, 12.763],
        [-19.914, 7.788],
    ]) {
        tree(x, z, 10.935 + Math.sin(z) * 2.534, 0, true);

        for (const side of [-1, 1]) {
            plantedBed(x + side * 1.217, z + 0.557, 1.52);
        }
    }

    for (let i = 0; i < 8; i++) {
        plantedBed(-18.075 + i * 1.579, 7.112, 1.618 + 0.304 * Math.sin(i));
    }

    for (let i = 0; i < 12; i++) {
        plantedBed(-65.081 + i * 3.411, 60.418, 1.643);
    }
};

const prepareNursery = (cityData, {estate, frame, block, glow, path, apron, entry, tiles}, f) => {
    const {railing, tree, plantedBed, bench} = estate(f);
    const school = cityData.architecture[5676];
    const gateLeft = gardenGate - gateWidth / 2;
    const gateRight = gardenGate + gateWidth / 2;

    // западная и южная границы общие со школьным двором
    for (const [x, z, u, v] of [
        [22.42, 8.38, gateLeft, 8.38],
        [gateRight, 8.38, 88.43, 8.38],
        [88.43, 8.38, 88.8, 86.16],
    ]) {
        railing(x, z, u, v, 0x55_51_47, 1.764, 13);
    }

    block(f, gardenGate, 8.38, gateWidth, 0.084, 1.763, 'rail');

    const door = (i, x, w) => {
        const front = getCourtyardEdgeFrame(frame, school, i);
        block(front, x, 0.846, w, 1.746, 0.329);
        glow(front, x, 1.113, 2.489, 0xff_e8_b9);
    };

    door(5, -10.711, 3.349);
    door(5, 10.711, 3.349);
    door(11, -9.443, 3.911);
    const stairs = getCourtyardEdgeFrame(frame, school, 7);
    block(stairs, 3.021, 0.774, 1.951, 1.361, 4.413, 'rail');
    block(stairs, -0.23, 0.787, 4.653, 1.297, 2.32, 'rail');

    const ground = (x, z, u, v) => apron(f, x, z, u, v, -0.027, cityData.plantingCover);
    entry(2236, 1, 344.042, 350.213);
    ground(74.482, 2.399, 80.429, 15.218);

    tiles(
        f,
        [
            [74.482, 13.338],
            [80.429, 15.218],
            [65.704, 27.818],
            [61.015, 25.497],
        ],
        'asphalt',
        -0.027,
        cityData.plantingCover,
    );

    ground(44.833, 24.569, 65.466, 36.686);
    ground(42.019, 31.295, 67.961, 38.534);
    ground(68.119, 25.535, 78.588, 28.96);
    path(f, 59.374, 23.137, 73.712, 26.374, 1.469, 'asphalt');
    path(f, 81.79, 22.367, 81.713, 45.674, 1.845, 'asphalt');
    path(f, 76.431, 18.469, 81.79, 22.367, 1.796, 'asphalt');
    path(f, 81.713, 45.674, 79.171, 55.131, 1.693, 'asphalt');
    path(f, 79.171, 55.131, 30.734, 55.109, 2.184, 'asphalt');
    path(f, 30.734, 55.109, 26.38, 44.179, 1.794, 'asphalt');
    path(f, 26.38, 44.179, 26.464, 24.086, 1.701, 'asphalt');
    path(f, 26.464, 24.086, 44.237, 23.946, 1.814, 'asphalt');
    path(f, 44.237, 23.946, 45.191, 29.738, 1.71, 'asphalt');
    path(f, 45.191, 53.991, 45.246, 57.486, 2.324, 'asphalt');

    for (const [x, z] of gardenLights) {
        glow(f, x, z, 3.353, 0xff_e8_b6);
        block(f, x, z, 0.078, 0.077, 3.48, 'rail');
    }

    for (const [x, z, w, l] of kindergartenShelters) {
        block(f, x, z, w, l, 2.56);
        path(f, x, z - l / 2 - 0.152, x, 70.029, 1.521, 'dirt');
    }

    for (const [x, z, u, v] of playLots) {
        const middle = (x + u) / 2;

        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            'earth',
            -0.028,
            cityData.plantingCover,
        );

        path(f, middle, 54.887, middle, z + 0.625, 1.37, 'asphalt');
        bench(x + 2.35, v - 0.907, Math.PI);
        plantedBed(u - 0.914, z + 0.184, 1.241);
    }

    for (const [, x, z, a, w, l, h] of yardToys) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    for (const [x, z] of [
        [25.064, 12.363],
        [31.256, 12.412],
        [37.821, 13.645],
        [47.604, 12.552],
        [53.787, 11.613],
        [59.637, 16.477],
        [67.02, 12.116],
        [83.588, 11.981],
        [85.889, 20.511],
        [84.816, 29.612],
        [85.496, 39.596],
        [85.932, 51.124],
        [28.297, 20.014],
        [40.163, 21.773],
        [53.474, 21.067],
        [23.762, 29.427],
        [23.938, 43.235],
        [30.635, 47.772],
        [24.792, 52.21],
        [56.978, 60.122],
        [38.868, 56.757],
        [28.62, 74.719],
        [39.955, 76.743],
        [55.719, 77.211],
        [61.48, 76.745],
    ]) {
        tree(x, z, 11.337 + Math.cos(x + z) * 3.121, x < 46 ? 2 : 0, true);
        plantedBed(x + 0.816, z - 0.624, 1.506);
    }

    for (let i = 0; i < 13; i++) {
        const x = 24.142 + i * 4.866;
        tree(x, 83.362 + Math.sin(i), 9.419 + Math.sin(x) * 2.918, i % 4 === 0 ? 2 : 0, true);
        plantedBed(x + 2.383, 82.58, 1.762);
    }
};

const prepareRoadside = (cityData, {entry, apron, kerb, path, estate}, f) => {
    const {tree, plantedBed} = estate(f);
    const surface = (x, z, u, v) => apron(f, x, z, u, v, -0.025, cityData.plantingCover);

    // карманы на противоположной стороне не прерывают тротуар вдоль домов
    for (const [x, z, u, v] of [
        [-99.747, -9.084, -93.924, -3.563],
        [11.791, -13.311, 25.543, -4.621],
        [31.372, -12.889, 34.258, -4.495],
        [70.816, -13.371, 83.167, -4.719],
    ]) {
        surface(x, z, u, v);

        kerb(
            f,
            [
                [x, z],
                [x, v - 0.428],
                [x + 0.429, v],
                [u - 0.401, v],
                [u, v - 0.377],
                [u, z],
            ],
            -0.138,
        );
    }

    surface(-101.074, -16.747, -93.924, -9.084);
    surface(9.816, -19.385, 27.447, -13.311);
    surface(29.764, -21.283, 34.258, -12.889);
    surface(70.816, -18.462, 83.167, -13.371);
    surface(76.779, -4.719, 83.167, -1.092);
    entry(2236, -1, 346.245, 352.891);
    entry(2165, 1, 6.11, 18.424);
    entry(2208, 1, 5.169, 20.172);
    entry(2209, -1, 5.198, 20.172);
    entry(2209, 1, 5.155, 21.784);
    path(f, -64.832, -2.337, -65.347, -27.65, 1.617, 'asphalt');
    path(f, -15.939, -2.292, -16.102, -30.084, 1.617, 'asphalt');
    path(f, 91.486, -2.321, 78.782, -29.673, 1.574, 'asphalt');

    surface(89.422, 8.243, 96.691, 22.882);
    entry(2196, -1, 151.083, 166.886);

    kerb(
        f,
        [
            [94.854, 8.243],
            [89.916, 8.243],
            [89.422, 8.71],
            [89.422, 22.491],
            [89.88, 22.882],
            [94.983, 22.882],
        ],
        -0.168,
    );

    path(f, 2.197, 6.572, 5.664, 5.517, 1.673, 'asphalt');
    path(f, 5.664, 5.517, 73.513, 5.495, 1.656, 'asphalt');
    path(f, 80.896, 5.477, 95.607, 5.448, 1.636, 'asphalt');

    for (let i = 0; i < 11; i++) {
        const x = 6.063 + i * 1.632;
        plantedBed(x, 6.964, 1.648 + Math.sin(x) * 0.141);
        plantedBed(x, 4.104, 1.492 + Math.sin(x) * 0.21);
    }

    for (const x of [
        -96.756, -88.181, -80.694, -74.651, -67.814, -59.819, -55.261, -48.936, -42.678, -36.687,
        -28.271, -21.661, -13.901, -7.545, 0.738, 40.933, 46.116, 52.725, 58.429, 65.312, 85.545,
        94.358,
    ]) {
        const v = x < -80 ? -18.884 : -7.412;
        tree(x, v + Math.sin(x) * 1.45, 12.722 + Math.cos(x) * 3.817, x < -9 ? 2 : 0, true);

        if (x < -80 || x > 83) {
            continue;
        }

        tree(x + 1.384, -14.722 + Math.sin(x), 13.472 + 1.891 * Math.cos(x), 0, true);

        for (let i = -1; i < 2; i++) {
            plantedBed(x + i * 1.49, -4.638, 1.293 + Math.cos(x) * 0.27);
        }
    }

    for (const x of [25.833, 32.77, 42.589, 49.368, 55.252, 62.119, 67.17, 84.624]) {
        tree(x, 7.199, 10.641 + Math.sin(x) * 2.831, 0, true);
        plantedBed(x - 1.715, 7.172, 1.524);
        plantedBed(x + 0.713, 6.929, 1.493);
    }
};

export const prepareKooperativnaya = (cityData, helpers) => {
    const f = helpers.frame(...kooperativnayaOrigin);
    // сохраняем исходную последовательность деревьев и парковки за пределами квартала
    cityData.plan.roads[2236].vergeCover = cityData.plantingCover;
    preparePostOffice(cityData, helpers, f);
    prepareNursery(cityData, helpers, f);
    prepareRoadside(cityData, helpers, f);
};

export const placeKooperativnayaCars = (park, frame, roadId) => {
    const f = frame(...kooperativnayaOrigin);
    const add = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.024, true);

    if (roadId === 2209) {
        add(32.811, -8.111, 0.006);
        return;
    }

    if (roadId === 2236) {
        add(-67.892, 12.091, 0.052);
        return;
    }

    for (const [x, z, n] of [
        [-76.367, 12.239, 3],
        [-64.932, 12.042, 2],
        [-46.432, 11.601, 5],
        [-69.983, 48.414, 2],
        [-47.148, 52.678, 4],
        [-98.262, -6.425, 2],
        [13.547, -8.178, 4],
        [72.435, -9.484, 3],
    ]) {
        for (let i = 0; i < n; i++) {
            const angle = i % 3 === 1 ? Math.PI + 0.053 : 0.034;
            add(x + i * 2.821, z - 0.079 * i, angle + Math.sin(x + i) * 0.069);
        }
    }

    for (let i = 0; i < 4; i++) {
        add(92.799, 10.299 + i * 2.94, i % 3 ? 1.557 : -1.55);
    }

    add(-84.163, 11.685, 0.014);
    add(-68.245, 4.843, 1.475);
    add(-28.982, 4.336, -1.544);
    add(-38.124, 4.672, 1.606);
    add(-54.942, 51.064, 3.126);
};
