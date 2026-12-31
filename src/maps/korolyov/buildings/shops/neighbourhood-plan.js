import {addBuildingVolumes} from '../../streets/prospekt-korolyova/arcades/arcade-plan.js';
import {createPromenadeLayout} from '../courtyard-layout.js';

const {PI} = Math,
    half = PI * 0.5;

export const neighbourhoodShopBuildings = [
    [9861, [5, 1, 6.432]],
    [9655, [5, 1, 5.566]],
    [9184, [5, 2, 8.678]],
    [9173, [5, 1, 3.911]],
    [1730, [4, 1, 4.892]],
    [1731, [3, 9, 28.093]],
    [1732, [5, 1, 4.935]],
    [1733, [3, 9, 28.28]],
    [8431, [5, 2, 8.882]],
    [8432, [5, 2, 8.682]],
    [8433, [5, 2, 7.898]],
    [669, [4, 1, 7.236]],
    [675, [5, 2, 8.043]],
    [3261, [5, 2, 10.177]],
    [2696, [5, 2, 9.392]],
];

// on the old plan the site of no. 19 is still an enclosure between two footpaths
const nesterenko = [-656.172787, -2116.590656, -1.72021204];

const nineteenth = [
    [-84.611, -14.876],
    [-64.807, -13.913],
    [-65.894, 7.364],
    [-85.704, 6.418],
];

export const addNesterenkoShopPlot = add => {
    add({
        origin: nesterenko,
        loop: nineteenth,
        kind: 5,
        levels: 2,
        height: 8.871,
        street: 'улица Нестеренко',
        number: '19',
        focus: [-74.773, -12.911],
    });
};

export const addNeighbourhoodShopPaths = sides => {
    sides[1129][1].splice(-2, 2, -23_134, -4141);
};

const burkovsky = (
    cityData,
    {estate, pave, apron, block, pad, tiles, glow, entry, path, hedge},
) => {
    const {f, tree, plantedBed, railing} = estate(9861);
    const walk = createPromenadeLayout(cityData, 321_779);
    cityData.replacedFences.add(659);
    pave(f, -28.257, -27.339, 29.683, 20.981, 6);
    apron(f, -26.831, -24.149, 23.111, -16.112);
    apron(f, -35.582, -20.215, -19.456, 16.498);
    apron(f, -28.471, -10.511, -19.968, 21.314);

    tiles(
        f,
        [
            [-25.49, -27.738],
            [25.66, -27.139],
            [23.416, -16.196],
            [-25.06, -16.196],
        ],
        1,
    );

    path(f, -25.289, -18.427, 20.847, -18.326, 1.614, 2);
    path(f, -21.649, -26.268, -21.661, -17.421, 1.71);
    pad(f, -9.821, -22.971, PI, [false, true, true, false, true, true, true], 2.837);
    pad(f, 11.986, -22.896, PI, [true, true, false, true, false, true], 2.851);
    entry(2521, 1, 5.321, 51.315);
    entry(2505, 1, 280.989, 295.614);
    glow(f, -7.952, -17.211, 3.774);
    glow(f, 11.626, -17.34, 4.194);
    glow(f, -19.772, -10.053, 3.324);

    for (const [x, z] of [
        [-25.826, -20.116],
        [22.347, -16.763],
        [26.447, 10.604],
        [32.543, -13.732],
        [-24.234, 15.502],
    ]) {
        tree(x, z, 7.445 + 0.118 * z, 0, true);
        plantedBed(x + 1.084, z, 0.873);
    }

    for (const [x, z, u, v] of [
        [-27.742, 14.971, -27.611, 20.662],
        [-27.611, 20.662, 53.354, 14.637],
        [53.354, 14.637, 52.763, -22.962],
        [52.763, -22.962, 30.083, -22.431],
    ]) {
        railing(x, z, u, v, 0x40_51_43, 1.752, 12);
    }

    block(f, -20.318, 4.271, 1.082, 7.417, 1.119);
    hedge(f, 21.928, -14.878, 21.984, 12.747, 1.002, 11);
    walk(f, -17.739, -18.514, 14.563, -18.314, 3);
};

const sovetskaya = (cityData, {estate, pave, apron, block, pad, tiles, glow, entry, path}) => {
    const {f, tree, plantedBed} = estate(9655, -half);
    const walk = createPromenadeLayout(cityData, 91_255);

    addBuildingVolumes(cityData.architecture[9655], f, [
        [-11.462, -9.873, 0.647, 9.881, 5.566],
        [0.647, -8.171, 8.277, 9.881, 5.566],
        [8.277, -8.171, 8.938, 7.83, 5.566],
    ]);

    block(f, -8.461, -0.081, 6.01, 19.732, 5.566);
    block(f, 6.936, 0.056, 3.146, 16.429, 5.566);
    block(f, 0, 9.029, 16.668, 1.716, 5.566);
    block(f, -1.844, -8.942, 7.531, 1.552, 5.566);
    pave(f, -12.877, -10.111, 10.818, 12.611, 6);
    apron(f, -13.779, 9.813, 11.284, 23.634);
    path(f, -13.124, 11.166, 10.713, 11.178, 1.72);
    path(f, -15.92, 20.046, 11.438, 20.011, 1.658);

    tiles(
        f,
        [
            [-12.013, 9.798],
            [10.37, 9.8],
            [10.411, 12.068],
            [-12.061, 12.038],
        ],
        2,
    );

    pad(f, -1.221, 15.148, -0.057, [true, true, false, true, true, true, false, true], 2.837);
    entry(2683, 1, 635.611, 661.336);

    for (const x of [-8.21, -4.146, -0.711, 2.969, 6.161]) {
        glow(f, x, 10.763, 3.349);
    }

    for (const x of [-15.374, 12.648]) {
        plantedBed(x, 6.676, 1.136);
        tree(x, 8.867, 10.983, 6, true);
    }

    walk(f, -11.17, 11.128, 9.663, 11.227, 2);

    const front = estate(9184);
    const g = front.f;
    apron(g, -14.959, 4.99, 15.782, 14.23);
    apron(g, -11.387, -14.946, 7.136, -7.263);

    tiles(
        g,
        [
            [-13.441, 6.239],
            [12.883, 6.463],
            [12.927, 12.774],
            [-14.024, 10.134],
        ],
        2,
    );

    path(g, -12.986, 8.963, -6.941, 10.866, 1.723);
    path(g, -6.941, 10.866, 11.394, 10.958, 1.631);
    path(g, 11.394, 10.958, 21.473, 14.344, 1.641);
    walk(g, -6.186, 11.087, 11.384, 11.145, 2);

    for (const x of [-4.558, 3.996]) {
        glow(g, x, 9.071, 4.436);
    }

    glow(g, 1.127, -10.943, 3.571);
    block(g, 1.201, -10.477, 5.297, 3.323, 1.15, 'wall', 0.166);
    block(g, -4.601, -10.756, 6.609, 1.478, 0.648, 'wall', 0.166);
    block(g, 9.651, -10.397, 6.021, 3.117, 3.373, 'wall', 0.35);
    apron(g, 4.358, -16.327, 13.269, -6.027);
    glow(g, 10.278, -12.293, 2.631);
    front.plantedBed(14.035, -9.263, 1.373);
    front.tree(16.068, -8.33, 9.328, 0, true);
    front.tree(16.011, 6.764, 10.918, 0, true);
    front.tree(18.119, 8.915, 8.621, 6, true);

    for (const x of [-11.312, 8.646, 14.317]) {
        front.plantedBed(x, 8.347, 1.293);
    }

    entry(2683, 1, 353.128, 389.816);
    const grill = estate(9173);
    apron(grill.f, -13.109, -6.286, 12.153, 8.737);

    for (const x of [-6.617, 1.836, 9.134]) {
        glow(grill.f, x, -4.036, 3.247);
    }
};

const nesterenkoRow = (cityData, {estate, block, pad, apron, path, tiles, glow, entry, hedge}) => {
    const row = estate(8431);
    const frame = row.f;
    cityData.replacedFences.add(605);
    const walk = createPromenadeLayout(cityData, 811_325);

    tiles(
        frame,
        [
            [-87.099, -15.627],
            [-63.917, -14.736],
            [-63.017, -21.969],
            [-88.61, -22.84],
        ],
        2,
    );

    apron(frame, -87.715, -22.622, -63.312, -14.738);
    apron(frame, -58.793, -20.911, -31.329, -12.574);
    apron(frame, -17.175, -20.142, 17.713, -7.053);
    apron(frame, 26.414, -19.373, 64.537, -6.529);
    path(frame, -58.361, -15.63, -32.193, -15.127, 1.698);
    path(frame, -17.656, -9.745, 18.091, -9.624, 1.815);
    pad(frame, -5.973, -16.514, PI + 0.023, [true, false, true, false, true], 2.853);
    pad(frame, 10.292, -16.22, PI + 0.023, [true, true, false, true], 2.783);
    pad(frame, 39.58, -15.252, PI + 0.03, [true, true, false, true, true, false], 2.784);
    entry(2230, 1, 246.924, 268.335);
    entry(2230, 1, 280.389, 300.191);
    entry(2230, 1, 314.177, 349.792);
    entry(2230, 1, 363.124, 394.822);

    for (const [x, z] of [
        [-72.371, -15.323],
        [-42.133, -13.643],
        [5.913, -7.85],
        [-11.814, -7.507],
        [51.14, -7.119],
    ]) {
        glow(frame, x, z, 3.542);
    }

    for (const [x, z] of [
        [-60.313, -10.542],
        [-31.087, -11.814],
        [-17.937, -13.377],
        [21.742, -13.521],
        [51.945, -13.212],
        [58.271, -13.416],
    ]) {
        row.tree(x, z, 10.736 + 0.552 * Math.cos(x), 0, true);
        row.plantedBed(x + 0.642, z + 1.685, 1.163);
    }

    row.railing(19.316, -6.561, 20.321, 3.832, 0xa3_56_45, 1.785, 17);
    row.railing(20.321, 3.832, 26.924, 4.039, 0xa3_56_45, 1.785, 17);

    const pair = [
        [-70.72, -17.083, 0.388],
        [-71.541, -17.269, 0.996],
        [-72.272, -16.736, -0.236],
        [-79.241, -16.765, 0.037],
    ].map(([u, v, a]) => [...frame.at(u, v), frame.a + PI + a]);

    const [x, z] = pair[0],
        stall = {x, z, a: frame.a + PI, k: 19, code: 'rental', seed: 0.932, pair};

    cityData.rentals.push(stall);
    cityData.registry.add('street', stall);
    block(frame, -75.729, -15.418, 3.821, 2.487, 0.856, 'wall', 0.047);

    const store = estate(8432, PI).f,
        veterans = estate(8433, PI).f;

    block(store, -9.155, 16.573, 4.713, 2.307, 2.738, 'wall', 0.018);

    for (const nesterenkoRowX of [-9.651, 15.175]) {
        block(store, nesterenkoRowX, 8.379, 3.911, 1.942, 0.708);
    }

    for (const nesterenkoRowX of [-7.128, 7.12]) {
        block(veterans, nesterenkoRowX, 7.348, 4.339, 1.426, 1.034);
    }

    block(veterans, -14.003, -0.426, 2.396, 1.967, 1.093);
    glow(store, -9.134, 17.861, 2.449);
    hedge(frame, -70.016, 8.435, -66.716, 8.619, 1.109, 11);
    walk(frame, -57.171, -16.967, -37.142, -16.181, 2);
    walk(frame, -14.142, -10.021, 14.826, -10.274, 3);
    walk(frame, 31.865, -9.926, 54.453, -9.161, 2);
};

const kirova = ({estate, apron, tiles, path, block, pad, glow, hedge}) => {
    const library = estate(1730),
        {f} = library;

    apron(f, -16.148, -9.285, -10.193, 10.837);

    tiles(
        f,
        [
            [-16.479, -12.549],
            [-10.301, -10.384],
            [-10.338, 8.925],
            [-15.336, 7.199],
        ],
        1,
    );

    tiles(
        f,
        [
            [-11.514, 9.061],
            [11.668, 9.058],
            [10.297, 13.512],
            [-11.461, 12.722],
        ],
        1,
    );

    path(f, -13.389, 6.723, -13.379, -10.72, 1.596, 1);
    path(f, -13.399, -10.542, -14.323, -12.854, 1.693, 1);
    path(f, -10.046, 10.969, 26.917, 10.988, 1.652, 1);
    path(f, -10.046, 10.969, -13.461, 7.437, 1.58, 1);
    glow(f, -11.311, -2.324, 3.464);
    glow(f, 8.569, 9.742, 3.371);
    library.bench(-15.053, -5.535, -half);

    for (const z of [-8.234, 0.252, 4.581, 7.438]) {
        library.plantedBed(-11.459, z, 0.843, 1);
    }

    for (const [x, z, h, k] of [
        [-16.169, 5.731, 9.144, 6],
        [-19.677, -2.773, 11.132, 0],
        [-13.65, 24.817, 10.318, 0],
        [5.232, 21.786, 9.963, 6],
        [24.743, 18.447, 7.625, 0],
        [39.784, -2.825, 10.169, 6],
    ]) {
        library.tree(x, z, h, k, true);
        library.plantedBed(x - 0.558, z + 0.362, 1.025);
    }

    hedge(f, -14.126, -14.706, 9.888, -29.534, 0.783, 11);
    const shops = estate(1732);
    const g = shops.f;

    tiles(
        g,
        [
            [-10.469, 9.238],
            [10.751, 9.29],
            [10.124, 13.234],
            [-11.474, 12.671],
        ],
        1,
    );

    apron(g, -16.759, -6.848, -10.406, 13.676);
    apron(g, -9.935, -13.342, 12.493, -9.236);
    path(g, -10.414, 11.249, 26.523, 11.173, 1.663, 2);
    path(g, -11.982, 11.323, -12.041, -8.591, 1.644, 2);
    glow(g, 7.195, 9.884, 3.152);
    glow(g, -6.216, 9.884, 3.152);

    for (const [x, z] of [
        [-18.141, -3.441],
        [-13.982, -7.589],
        [2.256, -17.382],
        [12.157, -21.767],
        [31.786, -20.221],
    ]) {
        shops.tree(x, z, 10.168 + 0.744 * Math.cos(x), 0, true);
        shops.plantedBed(x - 0.454, z + 1.079, 1.342);
    }

    pad(g, 19.564, -18.439, 0, [true, true, false, true, true, true], 2.837);

    for (const [id, x] of [
        [1731, 1.048],
        [1733, -0.817],
    ]) {
        const lobby = estate(id);
        const a = lobby.f;
        apron(a, -6.41, -11.258, 6.374, -8.577);
        glow(a, x, -9.431, 2.669);
        block(a, x, -9.278, 1.954, 0.441, 0.197);
    }
};

const komitetskaya = (
    data,
    {estate, apron, glow, pad, path, tiles, tileArea, block, entry, hedge},
) => {
    const shop = estate(3261),
        {f} = shop;

    const walk = createPromenadeLayout(data, 217_743);
    apron(f, -12.583, 12.703, 19.679, 23.971);

    tiles(
        f,
        [
            [-16.435, 9.731],
            [13.991, 10.104],
            [18.645, 17.031],
            [-17.084, 20.166],
        ],
        2,
    );

    path(f, -25.016, 17.675, 14.696, 14.714, 1.597, 1);
    path(f, -2.712, 15.294, -1.993, 17.075, 2.097, 1);
    path(f, -13.467, 14.381, -13.641, 2.275, 1.581, 2);
    path(f, -14.481, -9.491, -14.072, 2.416, 1.533);
    pad(f, 10.611, 20.39, -0.093, [true, false, true, true, false, true], 2.639);
    block(f, -2.464, 12.461, 4.631, 3.911, 1.124);
    entry(1269, 1, 29.363, 49.015);

    for (const x of [-10.33, -2.612, 4.988]) {
        glow(f, x, 11.601, 3.451);
    }

    for (const [x, z, h] of [
        [-18.983, 12.648, 11.633],
        [-23.121, 15.188, 8.938],
        [16.681, 6.138, 14.187],
        [21.612, 11.187, 12.244],
        [24.882, 4.34, 9.621],
        [20.161, -3.141, 13.775],
        [-13.581, -12.297, 13.229],
        [2.592, -13.146, 9.679],
        [6.939, -12.828, 15.683],
    ]) {
        shop.tree(x, z, h, h > 13 ? 5 : 0, true);
        shop.plantedBed(x - 0.541, z + 1.032, 1.192);
    }

    for (const [x, z] of [
        [14.534, 10.773],
        [8.712, 11.831],
        [1.332, 11.912],
        [-8.754, 11.644],
        [-12.483, 11.237],
    ]) {
        shop.plantedBed(x, z, 0.985);
    }

    hedge(f, 14.083, -5.382, 14.093, -3.259, 1.025, 2);
    hedge(f, 14.083, 3.281, 14.093, 9.946, 1.025, 5);
    tileArea(f, 13.191, -3.123, 16.912, 3.027);
    block(f, 14.064, 0.038, 1.66, 5.027, 0.985);
    block(f, 15.168, 0, 0.567, 1.928, 0.981);
    path(f, 15.942, 0.957, 17.549, 4.261, 1.579, 2);
    path(f, 17.549, 4.261, 18.729, 9.592, 1.579, 2);
    path(f, 18.729, 9.592, 16.072, 14.684, 1.579, 2);
    walk(f, -17.368, 17.847, 16.602, 14.747, 2);
};

export const guardhousePose = [-1057.55, 1154.7, -2.809];

const ordzhonikidze = (cityData, {estate, frame: makeFrame, path, tiles, block, glow, apron}) => {
    const guard = makeFrame(...guardhousePose);
    apron(guard, -9.798, -9.61, -4.909, 4.349);
    apron(guard, -4.989, 1.736, 4.222, 3.849);
    block(guard, 0, 0, 7.605, 3.723, 3.55);
    block(guard, 6.598, 1.725, 5.591, 0.149, 2.177);
    block(guard, -4.562, 1.553, 1.535, 0.162, 2.136, 'wall', 0.368);
    block(guard, -5.195, -0.263, 3.097, 0.162, 2.13, 'wall', -1.47);
    block(guard, -11.854, 0.518, 3.731, 0.162, 2.133, 'wall', 0.57);
    block(guard, 1.164, 3.396, 5.844, 0.405, 0.383);
    block(guard, -3.955, 3.396, 0.819, 0.405, 0.383);
    const store = estate(675);
    const frame = store.f;
    const walk = createPromenadeLayout(cityData, 113_875);

    tiles(
        frame,
        [
            [-17.75, 1.359],
            [5.776, 1.449],
            [6.501, 13.649],
            [-18.521, 4.338],
        ],
        1,
    );

    apron(frame, -25.94, -8.544, -14.321, 0.972);
    apron(frame, -24.018, -18.983, -15.21, -8.495);
    block(frame, -19.584, -21.154, 8.35, 5.396, 6.527, 'wall', 0.077);
    block(frame, -24.013, -12.201, 0.186, 13.262, 2.216, 'wall', -0.046);
    apron(frame, 17.254, -32.841, 26.391, 7.035);
    apron(frame, 12.611, -50.083, 24.374, -31.92);
    apron(frame, 17.903, 6.501, 23.211, 10.497);

    for (const [x, z, h] of [
        [-27.341, -11.421, 12.347],
        [-25.883, -17.756, 14.355],
        [-26.432, -23.659, 12.874],
        [-17.85, -28.602, 11.419],
        [-10.754, -29.413, 13.489],
        [-1.661, -28.812, 11.117],
        [9.447, -28.154, 15.218],
        [29.154, -16.162, 9.323],
        [30.215, 0.432, 12.653],
    ]) {
        store.tree(x, z, h, 0, true);
    }

    apron(frame, 4.973, 9.198, 16.247, 14.829);
    path(frame, -14.075, 4.511, -5.487, 7.281, 1.521);
    path(frame, -5.487, 7.281, 5.188, 11.672, 1.632);
    path(frame, 5.188, 11.672, 15.382, 17.129, 1.598);
    path(frame, 15.382, 17.129, 18.336, 20.574, 1.587);
    glow(frame, 0.119, 5.447, 3.561);
    glow(frame, 8.329, 9.863, 3.674);
    block(frame, -12.441, 1.812, 6.338, 0.208, 2.247);
    block(frame, -18.284, 0.637, 4.933, 0.226, 2.138, 'wall', 0.334);
    block(frame, -26.985, -2.381, 2.698, 0.227, 2.238, 'wall', 0.334);
    block(frame, -24.39, -3.96, 0.202, 4.551, 3.89, 'wall', 0.334);

    const pair = [
        [-3.753, 5.228, -0.222],
        [-4.659, 5.244, 0.143],
        [-5.393, 5.261, 0.218],
    ].map(([u, v, a]) => [...frame.at(u, v), frame.a + a]);

    const [x, z] = pair[0],
        stall = {x, z, a: frame.a, k: 11, code: 'rental', seed: 0.86, pair};

    cityData.rentals.push(stall);
    cityData.registry.add('street', stall);

    for (const [ordzhonikidzeX, ordzhonikidzeZ, h] of [
        [-15.164, -0.439, 8.943],
        [-24.92, -7.588, 11.323],
        [-30.261, -6.287, 10.772],
        [17.987, 5.073, 11.625],
    ]) {
        store.tree(ordzhonikidzeX, ordzhonikidzeZ, h, 0, true);
        store.plantedBed(ordzhonikidzeX + 0.117, ordzhonikidzeZ + 0.837, 1.158);
    }

    walk(frame, -13.337, 4.925, 4.364, 11.476, 2);
};

const octoberMarket = (data, {estate, glow, apron, path, tiles, block}) => {
    const square = estate(2696),
        {f} = square;

    const walk = createPromenadeLayout(data, 508_967);

    tiles(
        f,
        [
            [16.545, -16.555],
            [23.232, -16.937],
            [23.555, 19.241],
            [16.603, 18.039],
        ],
        1,
    );

    tiles(
        f,
        [
            [21.614, -7.976],
            [33.938, -6.571],
            [32.162, 6.117],
            [21.191, 5.317],
        ],
        1,
    );

    tiles(
        f,
        [
            [-15.905, 15.092],
            [21.645, 15.447],
            [22.664, 18.935],
            [-15.571, 19.131],
        ],
        1,
    );

    apron(f, -19.112, -20.359, -6.528, -15.268);
    apron(f, -20.978, -15.673, -16.061, 15.826);
    path(f, 20.619, -14.461, 20.777, 15.258, 1.837, 2);
    path(f, 20.777, 15.258, 20.734, 25.094, 1.559, 2);
    path(f, 20.734, 25.094, 20.146, 35.714, 1.559, 2);
    path(f, -15.437, 17.617, 19.731, 17.375, 1.637, 2);
    path(f, 20.777, 15.258, 32.816, 23.291, 2.076, 1);
    glow(f, 18.153, -3.252, 3.261);
    glow(f, 17.977, 8.415, 3.664);
    glow(f, 0.746, 16.372, 3.239);
    block(f, 17.646, -4.271, 1.782, 8.854, 0.552);
    square.bench(26.022, 5.498, PI);
    square.bench(29.973, 5.336, PI);

    for (const [x, z, h, k] of [
        [-27.276, 11.835, 11.634, 0],
        [-22.977, -9.378, 12.744, 5],
        [25.873, 10.662, 7.792, 6],
        [27.041, 9.31, 9.203, 6],
        [24.929, -10.714, 12.811, 0],
        [27.524, -14.099, 13.116, 0],
        [9.323, 34.935, 11.122, 0],
        [12.097, 36.853, 8.984, 0],
        [1.874, 37.868, 7.116, 6],
        [-9.991, 39.632, 8.432, 6],
    ]) {
        square.tree(x, z, h, k, true);
        square.plantedBed(x + 0.959, z + 0.757, 0.831);
    }

    walk(f, 20.849, -10.384, 20.719, 17.987, 2);
    walk(f, -14.774, 17.375, 15.492, 17.306, 3);
};

export const prepareNeighbourhoodShopCourts = (cityData, helpers) => {
    octoberMarket(cityData, helpers);
    ordzhonikidze(cityData, helpers);
    komitetskaya(cityData, helpers);
    kirova(helpers);
    burkovsky(cityData, helpers);
    sovetskaya(cityData, helpers);
    nesterenkoRow(cityData, helpers);
};
