import {addFenceColliders, getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const tables = [
    [38.746, -2.678],
    [38.78, -6.183],
];

export const screens = [
    [
        [-41.265, -5.585],
        [-41.223, -10.511],
        [-16.105, -10.365],
        [-9.787, -10.114],
        [-4.722, -4.07],
    ],
    [
        [8.197, -4.071],
        [11.273, -9.769],
        [21.752, -9.74],
    ],
    [
        [35.277, -9.651],
        [40.323, -9.584],
        [40.383, -7.935],
    ],
];

const gardens = ({railing, tree, plantedBed}) => {
    const rail = (x, z, u, v) => railing(x, z, u, v, 0xa9_41_30, 1.392, 13);
    rail(-41.265, -5.585, -41.381, 14.211);
    rail(-41.381, 14.211, -40.318, 14.222);
    rail(-37.811, 14.248, 0.569, 14.226);
    rail(3.127, 14.225, 40.729, 14.183);
    rail(40.729, 14.183, 40.532, 2.658);
    rail(40.502, 0.131, 40.383, -7.935);

    for (const [x, z, h, k] of [
        [-34.728, 12.827, 12.111, 0],
        [-26.794, 13.254, 10.996, 2],
        [-16.126, 12.955, 14.419, 0],
        [-9.731, 13.146, 9.852, 2],
        [9.671, 13.231, 10.713, 2],
        [16.392, 13.115, 13.078, 0],
        [24.568, 12.934, 11.347, 0],
        [32.476, 13.292, 9.691, 2],
        [37.426, 11.637, 5.673, 0],
        [-30.338, 20.279, 12.691, 2],
        [13.881, 20.359, 11.862, 0],
        [32.654, 20.621, 10.937, 0],
    ]) {
        tree(x, z, h, k);
    }

    for (const x of [
        -36.117, -31.894, -24.103, -21.145, -14.37, -11.879, -7.776, 6.374, 11.282, 13.347, 21.316,
        26.915, 30.591, 37.144,
    ]) {
        plantedBed(x, 13.063 + 0.311 * Math.sin(x), 1.376 + 0.339 * Math.cos(x), 2);
    }

    for (const z of [-7.336, -5.442, -3.092, -1.322, 4.137, 6.992, 8.348]) {
        plantedBed(41.152, z, z < 0 ? 2.185 : 1.291, 2);
    }
};

export const prepareUyut = (
    cityData,
    {estate, frame, block, glow, apron, tileArea, path, entry},
) => {
    const garden = estate(29, Math.PI);
    const {f} = garden;
    const edge = i => getCourtyardEdgeFrame(frame, cityData.architecture[29], i);
    const rear = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    rear(-21.86, -10.517, -5.159, -1.136);
    rear(8.539, -9.831, 21.769, -1.139);
    rear(-4.769, -12.531, -2.419, -5.002);
    tileArea(f, -6.152, 9.977, 5.931, 14.19, 1);
    tileArea(f, -40.196, -0.793, -35.235, 2.869, 2);
    tileArea(f, 35.244, -8.163, 40.429, 7.489, 1);
    path(f, 38.647, 1.553, 38.655, 5.489, 1.719, 1);
    block(f, 1.512, 10.379, 4.132, 0.762, 0.142);
    block(f, -36.248, 1.011, 1.957, 1.984, 1.367);
    block(f, 36.071, 5.513, 1.605, 2.449, 1.189);
    block(edge(13), -0.687, 0.239, 0.772, 0.498, 2.286);
    glow(f, 1.516, 10.617, 2.749);
    glow(f, -36.231, 0.958, 2.837);
    glow(f, 36.325, 5.412, 2.58);

    for (const [x, z] of tables) {
        block(f, x, z, 1.973, 1.328, 0.864);
        block(f, x, z - 1.583, 0.092, 0.147, 2.761, 'rail');
    }

    for (const i of [7, 8]) {
        const face = edge(i);

        for (const s of [-1, 1]) {
            block(face, s * 1.786, 0.567, 1.849, 1.129, 0.794);
        }
    }

    for (let i = 0; i < 18; i++) {
        if (i < 7 || i > 11) {
            block(edge(6), (i - 8.5) * 3.918, 0.567, 1.849, 1.129, 0.794);
        }
    }

    cityData.replacedFences.add(305);
    cityData.replacedFences.add(306);

    for (const points of screens) {
        addFenceColliders(f, block, points, 2.228);
    }

    gardens(garden);

    rear(-36.851, 22.778, 36.683, 25.376);
    cityData.plan.roads[574].vergeCover = cityData.plantingCover;
    cityData.plan.roads[574].treeGaps = [{side: 1, from: 485.8, to: 493.18}];
    entry(574, 1, 458.837, 532.378);
};

export const placeUyutCars = ({architecture}, park, frame) => {
    const b = architecture[29];
    const f = frame(b.x, b.z, b.a + Math.PI);

    for (const x of [-34.121, -28.31, -16.295, -6.892, 8.149, 14.348, 20.174, 25.996, 33.316]) {
        park(...f.at(x, 23.757), f.a + Math.PI * 0.5 + 0.013 * Math.sin(x), false, -0.024, true);
    }
};
