import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const stationYardGate = [-425.984, -1454.25, -0.329729];
export const gateHalfWidth = 3.123;
export const railway4Doors = [-7.131, 6.51];

// ближайшие секции примыкают к разным стенам дома
export const shopFences = [
    [
        [-gateHalfWidth, 1.777],
        [-gateHalfWidth, 3.883],
    ],
    [
        [-2.828, 4.675],
        [-2.842, 5.836],
        [-3.591, 11.114],
        [-4.018, 21.214],
        [-4.699, 25.721],
    ],
];

export const warehouseFence = [
    [9.305, 0],
    [gateHalfWidth, 0],
    [3.484, 7.629],
    [4.03, 17.87],
];

export const timberFence = [
    [-26.432, -6.603],
    [-25.083, -0.166],
    [-22.273, 12.554],
];

export const tyreStacks = [
    [-24.573, 5.627, 6],
    [-24.413, 6.374, 7],
    [-24.246, 7.123, 6],
    [-24.069, 7.859, 5],
    [-23.909, 8.588, 7],
];

export const binShelter = [-27.484, -25.448, -1.32];

// у деревянного дома проезд за магазинами заканчивается решётчатыми воротами
export const splitStationYardLane = links => {
    const lane = links[2247];
    const end = lane[5].splice(-2, 2, -4275, -14_587);
    return links.push([0, 0, 47, 1, 0, [-4245, -14_500, ...end], [0, 1]]) - 1;
};

const prepareTimberHouse = (cityData, {estate, frame, block, apron, tiles, path, glow}) => {
    const gate = frame(...stationYardGate);
    const {f, tree, plantedBed} = estate(5711);
    const cover = cityData.plantingCover;
    const north = -cityData.architecture[5711].l * 0.5;
    block(f, 0, north - 1.071, 2.391, 2.206, 2.787);
    glow(f, 0, north - 1.622, 2.579, 0xff_de_a3);
    block(gate, 0, 0, gateHalfWidth * 2 + 0.108, 0.146, 1.773, 'rail');

    for (const fence of shopFences) {
        addFenceColliders(gate, block, fence, 1.889);
    }

    addFenceColliders(gate, block, warehouseFence, 2.157);
    apron(gate, -2.564, -5.412, 2.564, 5.366, -0.026, cover);

    // в обход ворот остаётся пеший проход к крыльцу с северной стороны дома
    path(gate, -1.392, 1.067, -4.269, 0.884, 1.293, 'dirt');
    path(gate, -4.269, 0.884, -6.976, -1.281, 1.307, 'dirt');
    path(f, 5.284, -10.65, 0, -10.652, 1.621, 'dirt');
    path(f, 0, -10.652, 0, north - 2.248, 1.686);
    path(f, 0, -10.652, -3.438, -17.719, 1.423, 'dirt');
    path(f, -3.438, -17.719, -7.984, -23.32, 1.443, 'dirt');

    tiles(
        f,
        [
            [2.993, -11.665],
            [8.627, -20.765],
            [10.106, -16.405],
            [6.296, -9.794],
        ],
        'asphalt',
        -0.035,
        cover,
    );

    apron(f, -1.017, -11.665, 6.296, -9.794, -0.029, cover);

    for (const [x, z, h, k] of [
        [-10.977, -8.554, 12.622, 2],
        [-8.756, -13.513, 9.428, 2],
        [-5.583, -12.407, 8.816, 0],
        [0.994, -17.112, 10.768, 2],
        [-13.313, -17.283, 10.303, 4],
        [-11.398, 3.519, 12.524, 2],
        [-6.695, 9.792, 13.194, 0],
        [-1.063, 10.372, 8.318, 2],
        [5.649, 9.987, 11.592, 0],
        [10.93, 6.481, 10.773, 2],
        [11.547, 9.913, 11.345, 0],
    ]) {
        tree(x, z, h, k, true);
    }

    for (const [x, z, h] of [
        [-8.834, -8.652, 1.587],
        [1.617, -14.392, 1.198],
        [-11.536, -4.331, 1.542],
        [5.495, 8.458, 1.616],
        [-4.657, 8.988, 1.779],
    ]) {
        plantedBed(x, z, h, 2);
    }

    const verge = estate(gate);

    for (const z of [1.451, 3.826, 7.642, 9.414, 12.616, 14.213, 16.462]) {
        verge.plantedBed(2.719 + z * 0.033, z, 1.284 + 0.228 * Math.sin(z), 2);
    }

    for (const z of [5.936, 7.022, 10.418, 12.151, 13.813, 17.183, 20.214]) {
        verge.plantedBed(-2.8 - z * 0.039, z, 1.602 + 0.269 * Math.sin(z), 2);
    }
};

const prepareBrickHouse = (cityData, {estate, frame, block, apron, tiles, path, glow}) => {
    const {f, tree, plantedBed} = estate(5801);
    const cover = cityData.plantingCover;
    const north = -cityData.architecture[5801].l * 0.5;
    const [bx, bz, turn] = binShelter;
    const bins = frame(...f.at(bx, bz), f.a + turn);
    apron(bins, -5.326, -2.131, 2.964, 1.717, -0.031, cover);
    block(bins, 0, 0, 5.301, 2.016, 2.397);
    block(bins, -3.913, -0.179, 2.128, 3.124, 1.294);
    addFenceColliders(f, block, timberFence, 1.532);

    for (const [x, z, n] of tyreStacks) {
        block(f, x, z, 0.699, 0.693, n * 0.221, 'wall');
    }

    // к обоим подъездам ведёт узкий проезд, к Школьной дальше идёт тропа
    tiles(
        f,
        [
            [-37.114, -15.966],
            [18.438, -14.979],
            [18.243, -11.474],
            [-35.864, -11.935],
        ],
        'asphalt',
        -0.026,
        cover,
    );

    for (const door of railway4Doors) {
        const x = -door;
        block(f, x, north - 1.03, 2.783, 2.063, 2.685);
        glow(f, x, north - 1.496, 2.482, 0xff_dd_a5);
        path(f, x, north - 2.139, x, -11.919, 2.314, 'asphalt');
    }

    path(f, 17.796, -13.216, 36.373, -13.437, 1.732, 'dirt');
    path(f, 36.373, -13.437, 52.099, -13.235, 1.53, 'dirt');
    path(f, 52.099, -13.235, 61.644, -15.994, 1.411, 'dirt');

    tiles(
        f,
        [
            [-33.508, -6.843],
            [-28.339, -7.411],
            [-23.792, 11.851],
            [-29.504, 12.673],
        ],
        'asphalt',
        -0.045,
        cover,
    );

    apron(f, 9.966, -11.869, 16.201, -8.664, -0.033, cover);

    for (const [x, z, h, k] of [
        [-27.182, -16.882, 12.977, 0],
        [-21.279, -16.379, 14.243, 2],
        [-16.314, -22.157, 11.714, 0],
        [-9.971, -17.711, 13.512, 0],
        [0.841, -17.117, 10.718, 2],
        [9.681, -19.299, 11.813, 0],
        [14.338, -16.731, 13.492, 4],
        [22.993, -18.669, 9.719, 2],
        [27.498, -16.789, 11.039, 0],
        [32.638, -16.893, 13.346, 0],
        [38.117, -17.033, 10.916, 2],
        [42.479, -19.165, 11.407, 2],
        [47.464, -16.771, 12.757, 0],
        [52.401, -18.292, 16.021, 2],
        [57.107, -19.141, 12.713, 0],
        [21.594, -8.706, 11.546, 2],
        [28.887, -9.173, 11.612, 2],
        [37.839, -6.571, 13.572, 0],
        [44.218, -9.673, 9.846, 0],
        [53.217, -9.893, 12.467, 2],
        [22.142, 3.678, 13.596, 1],
        [11.047, 9.176, 12.156, 0],
        [6.888, 13.648, 11.782, 0],
        [-0.367, 9.346, 9.555, 2],
        [-7.126, 12.399, 10.151, 4],
        [-19.732, 7.943, 13.047, 2],
        [-20.655, -5.984, 11.242, 0],
        [-25.469, -8.726, 10.305, 0],
        [-13.317, -8.711, 9.513, 2],
        [-1.527, -8.928, 10.724, 0],
    ]) {
        tree(x, z, h, k, true);
    }

    for (const [x, z, h] of [
        [-28.913, -18.981, 1.478],
        [-24.737, -21.493, 1.918],
        [-31.823, -18.076, 1.836],
        [-25.447, -8.812, 1.841],
        [-22.719, -6.548, 1.977],
        [-20.583, -3.543, 1.816],
        [15.747, -7.453, 1.412],
        [22.817, -9.168, 1.518],
        [29.113, -17.477, 1.683],
    ]) {
        plantedBed(x, z, h, 2);
    }

    for (let i = 0; i < 17; i++) {
        plantedBed(
            18.941 + i * 2.365 + 0.616 * Math.sin(i),
            -10.196 + 1.496 * Math.sin(i * 3.813),
            1.724 + 0.395 * Math.sin(i),
            2,
        );

        if (i !== 4 && i !== 13) {
            plantedBed(
                19.153 + i * 2.286 + 0.584 * Math.cos(i),
                -16.927 + 1.285 * Math.cos(i * 1.73),
                1.829 + 0.418 * Math.cos(i),
                2,
            );
        }
    }

    for (let i = 0; i < 12; i++) {
        plantedBed(
            -18.637 + i * 3.417,
            10.733 + Math.sin(i * 3.169),
            1.488 + 0.225 * Math.cos(i),
            2,
        );
    }
};

export const prepareRailwayHouseYards = (cityData, layout) => {
    prepareTimberHouse(cityData, layout);
    prepareBrickHouse(cityData, layout);
};

export const placeRailway4Cars = (cityData, park, frame) => {
    const b = cityData.architecture[5801];
    const f = frame(b.x, b.z, b.a);

    for (const [x, z, a, van] of [
        [-29.921, -4.126, -0.229, false],
        [-28.663, 1.245, -0.199, false],
        [-27.263, 7.59, 2.907, true],
        [13.197, -9.936, 1.606, false],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.026, true, van);
    }
};
