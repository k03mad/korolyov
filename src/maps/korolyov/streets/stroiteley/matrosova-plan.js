import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {clinicOrigin} from '../dzerzhinskogo/clinic-plan.js';

import {westCourtOrigin} from './west-courts-plan.js';

const halfTurn = Math.PI * 0.5;

export const matrosovaSigns = [
    [34.621, 50.332, halfTurn, 'priority'],
    [49.327, 56.951, Math.PI, 'oneWay'],
];

// тротуар по восточной стороне проезда проходит за деревьями, а не по парковочным местам
export const alignMatrosovaPaths = sides => {
    sides[1923][1].splice(
        6,
        8,
        -3884,
        -4629,
        -3869,
        -4784,
        -3848,
        -4935,
        -3829,
        -5087,
        -3804,
        -5281,
        -3733,
        -5277,
        -3704,
        -5245,
        -3368,
        -5222,
        -3327,
        -5247,
    );

    // от торца дома 9 до перекрёстка с Дзержинского покрытия привязаны к входам
    sides[2189][1].splice(20, 6, -3927, -5454);
};

const prepareSchoolWalk = (cityData, helpers, f) => {
    const {path, estate, block, entry} = helpers;
    const {railing, tree, plantedBed} = estate(f);
    const {roads} = cityData.plan;
    const street = roads[2222];
    street.greenLeft = [16.426, 305.108];
    street.greenRight = [16.426, 305.895];
    roads[1831].greenLeft = [0.019, 59.648];
    roads[1831].greenRight = [0.019, 59.648];
    street.vergeCover = cityData.plantingCover;
    roads[3167].vergeCover = cityData.plantingCover;
    const walk = createPromenadeLayout(cityData, 829_427);

    path(f, -187.236, 32.561, -138.459, 36.03, 1.937, 'asphalt');
    path(f, 36.771, 35.811, 46.742, 37.268, 1.951, 'asphalt');
    path(f, 46.394, 37.185, 46.372, 42.263, 3.54, 'asphalt');
    path(f, 46.357, 48.833, 46.397, 53.617, 3.453, 'asphalt');
    path(f, -71.381, 51.639, -64.186, 51.974, 1.971, 'asphalt');
    path(f, 31.153, 53.69, 46.401, 53.616, 1.965, 'asphalt');
    path(f, 46.401, 53.615, 50.767, 53.617, 2.369, 'asphalt');
    path(f, 57.045, 53.607, 60.326, 53.622, 2.713, 'asphalt');
    entry(2222, 1, 244.647, 248.337);
    entry(2222, -1, 244.647, 248.337);
    entry(1831, 1, 6.253, 9.931);
    entry(1831, -1, 6.253, 9.931);

    walk(f, -106.261, 36.163, -52.667, 36.65, 3);
    const clinic = helpers.frame(...clinicOrigin);
    walk(clinic, 24.132, -38.145, 65.793, -34.469, 3);
    walk(f, -42.181, 35.564, 34.668, 35.804, 4);
    walk(f, 49.068, 37.328, 99.662, 38.796, 3);
    walk(f, 1.258, 53.552, 20.433, 53.489, 2);

    const zinc = 0xb9_c4_c5;
    const run = (x, z, u, v) => railing(x, z, u, v, zinc, 0.823, 20);
    // серебристое ограждение прерывается у въезда между домами 7 и 9
    run(1.284, 40.973, 33.653, 41.216);
    run(33.653, 41.216, 35.457, 40.825);
    run(35.457, 40.825, 36.113, 39.382);
    run(48.368, 39.324, 49.117, 40.817);
    run(49.117, 40.817, 50.794, 41.577);
    run(50.794, 41.577, 94.582, 41.278);
    run(94.582, 41.278, 97.903, 41.002);

    for (const [x, z] of matrosovaSigns) {
        block(f, x, z, 0.103, 0.103, 3.411, 'rail');
    }

    for (const [x, z, h] of [
        [-33.682, 38.643, 13.469],
        [-24.181, 39.136, 12.437],
        [-11.47, 38.656, 11.337],
        [-4.396, 38.197, 12.689],
        [6.215, 38.907, 14.197],
        [18.61, 38.666, 11.315],
        [28.944, 38.739, 12.576],
        [35.439, 55.937, 10.317],
        [39.549, 56.259, 11.173],
        [52.14, 34.774, 12.438],
        [58.317, 35.13, 11.653],
        [69.83, 35.14, 12.436],
        [78.137, 35.846, 14.616],
        [90.253, 35.064, 13.313],
    ]) {
        tree(x, z, h, h > 13.8 ? 6 : 0, true);
    }

    for (const [x, u, z] of [
        [-33.123, -5.671, 39.729],
        [2.001, 31.104, 39.619],
        [51.214, 96.629, 40.227],
    ]) {
        for (let px = x; px < u; px += 1.17) {
            plantedBed(px, z + 0.162 * Math.sin(px), 1.498 + 0.165 * Math.cos(px), 2);
        }
    }
};

export const mirrors = [
    [47.277, 102.599, -1.976],
    [47.364, 104.056, -1.196],
];

export const playTower = [72.568, 112.701];
export const swing = [62.315, 115.496];
export const playHut = [64.823, 109.486];
export const basementCovers = [-7.784, 3.456, 9.186];

const prepareParkingBays = (cityData, {entry, apron, estate, path, block}, f) => {
    const {railing, tree, plantedBed} = estate(f);
    const paving = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    // два кармана и зеркала на узком газоне напротив проезда во двор
    paving(42.647, 86.113, 49.586, 101.382);
    paving(42.791, 105.349, 49.324, 117.624);
    entry(1831, 1, 40.804, 56.026);
    entry(1831, 1, 59.648, 72.382);

    for (const [x, z] of mirrors) {
        block(f, x, z, 0.122, 0.122, 3.239, 'rail');
    }

    const route = [
        [46.362, 53.552],
        [45.081, 75.44],
        [41.553, 86.377],
        [41.433, 117.277],
        [45.657, 120.938],
        [47.804, 120.871],
    ];

    for (let i = 1; i < route.length; i++) {
        path(f, ...route[i - 1], ...route[i], 1.718, 'asphalt');
    }

    // смещённая к высотке дорожка проходит за рядом припаркованных машин
    entry(2222, 1, 269.202, 297.783);
    paving(69.235, 48.36, 97.624, 54.53);
    paving(61.867, 66.157, 90.793, 67.528);
    paving(68.652, 54.006, 97.218, 67.386);
    paving(61.957, 62.087, 69.177, 67.851);
    path(f, 59.803, 62.112, 67.988, 62.564, 1.832, 'asphalt');
    path(f, 60.123, 62.213, 59.076, 98.981, 1.551, 'asphalt');

    for (const [x, z, h] of [
        [47.919, 64.472, 11.629],
        [44.411, 82.362, 10.126],
        [42.598, 79.815, 10.188],
        [62.248, 56.424, 8.034],
        [66.388, 57.56, 6.311],
        [64.116, 60.428, 8.34],
        [98.691, 50.412, 9.359],
    ]) {
        tree(x, z, h, h < 9 ? 6 : 0, true);
    }

    for (let i = 0; i < 15; i++) {
        plantedBed(48.972 - 0.061 * i, 60.128 + i * 1.117, 2.447 + 0.231 * Math.cos(i), 2);
        plantedBed(57.417 - 0.029 * i, 62.129 + i * 2.351, 1.164 + 0.177 * Math.cos(i), 2);
    }

    const low = (x, z, u, v) => railing(x, z, u, v, 0x3a_7b_64, 0.687, 9);
    low(58.407, 52.124, 59.336, 50.393);
    low(59.336, 50.393, 61.344, 49.751);
    low(61.344, 49.751, 68.756, 49.684);
    low(68.756, 49.684, 68.62, 52.046);
    low(68.62, 52.046, 61.216, 52.11);
    low(61.261, 55.348, 67.843, 55.378);
    low(67.843, 55.378, 67.843, 60.103);
};

const prepareTowerDoors = (cityData, {estate, block, glow, path, apron}, f) => {
    const {f: house, railing} = estate(5105);
    const half = cityData.architecture[5105].l * 0.5;
    const left = -cityData.architecture[5105].w * 0.5;
    block(house, 0.562, -half - 0.913, 10.116, 1.924, 0.214);
    glow(house, 3.812, -half - 1.024, 3.137);
    block(house, -0.13, half + 1.399, 5.428, 2.812, 0.679);
    glow(house, -0.13, half + 1.517, 3.045);

    for (const z of basementCovers) {
        block(house, left - 0.784, z, 1.522, 4.163, 1.67);
    }

    path(f, 59.094, 99.178, 81.723, 98.746, 2.246, 'asphalt');
    path(f, 76.735, 96.593, 76.766, 101.571, 5.265, 'asphalt');
    apron(f, 82.182, 98.735, 104.968, 102.095, -0.024, cityData.plantingCover);
    apron(f, 88.422, 93.648, 110.782, 99.574, -0.024, cityData.plantingCover);

    for (const s of [-1, 1]) {
        const x = -0.13 + 3.156 * s;
        railing(x, half + 3.951, s * 11.973, half + 3.951, 0x64_b6_d9, 0.762, 13);
        railing(s * 11.973, half + 3.951, s * 11.973, half + 0.071, 0x64_b6_d9, 0.762, 13);
    }
};

const preparePlayArea = (cityData, {estate, tiles, path, apron, block}, f) => {
    const {bench, tree, railing} = estate(f);
    const iron = 0x40_73_63;
    const low = (x, z, u, v) => railing(x, z, u, v, iron, 0.634, 9);

    tiles(
        f,
        [
            [58.783, 107.974],
            [78.329, 108.067],
            [78.417, 118.817],
            [58.702, 118.647],
        ],
        'earth',
        -0.027,
        cityData.plantingCover,
    );

    low(58.736, 107.926, 68.22, 107.962);
    low(70.042, 107.967, 78.372, 108.012);
    low(78.372, 108.012, 78.347, 118.828);
    low(78.347, 118.828, 64.574, 118.75);
    low(62.751, 118.746, 58.791, 118.697);
    low(58.791, 118.697, 58.736, 107.926);

    for (const x of [59.823, 66.665, 70.971]) {
        bench(x, 119.579, Math.PI);
    }

    bench(75.396, 108.692);
    block(f, ...swing, 3.991, 1.732, 2.553, 'rail');
    block(f, ...playHut, 1.742, 1.462, 1.94, 'rail');
    block(f, playTower[0] - 1.073, playTower[1], 5.314, 1.427, 3.497, 'rail');
    block(f, playTower[0], playTower[1] + 1.466, 1.359, 4.239, 2.347, 'rail');
    block(f, playTower[0], playTower[1] - 1.577, 1.377, 2.051, 2.012, 'rail');
    path(f, 57.143, 121.326, 80.702, 121.338, 1.896, 'asphalt');
    path(f, 63.664, 118.682, 63.632, 121.385, 1.618, 'asphalt');
    apron(f, 79.788, 106.418, 109.393, 117.235, -0.024, cityData.plantingCover);
    path(f, 80.516, 121.337, 86.134, 116.681, 1.211, 'dirt');

    for (let i = 0; i < 7; i++) {
        tree(
            58.321 + i * 4.179,
            124.264 + 0.471 * Math.cos(i),
            10.254 + 1.729 * Math.sin(i),
            0,
            true,
        );
    }
};

export const prepareMatrosovaCorner = (cityData, helpers) => {
    const f = helpers.frame(...westCourtOrigin);
    prepareSchoolWalk(cityData, helpers, f);
    prepareParkingBays(cityData, helpers, f);
    prepareTowerDoors(cityData, helpers, f);
    preparePlayArea(cityData, helpers, f);
};

export const placeMatrosovaCars = (park, frame) => {
    const f = frame(...westCourtOrigin);

    for (const [x, z, a] of [
        [45.171, 88.087, 1.531],
        [45.127, 91.146, 1.634],
        [45.149, 94.041, -1.476],
        [45.125, 99.495, -1.512],
        [44.883, 107.797, -1.927],
        [44.706, 111.357, 1.236],
        [44.866, 115.228, -1.685],
        [71.818, 52.414, -0.31],
        [75.213, 52.49, 2.856],
        [78.788, 52.347, 2.83],
        [82.056, 52.297, -0.273],
        [88.365, 52.411, -0.316],
        [91.612, 52.473, 2.908],
        [94.774, 52.398, -0.291],
        [85.241, 99.818, 1.494],
        [91.448, 100.213, 1.598],
        [81.654, 113.631, -0.087],
        [84.492, 113.869, 0.017],
        [87.426, 113.659, 3.157],
        [93.716, 113.877, 0.015],
        [97.016, 113.993, 3.163],
        [100.192, 114.027, -0.048],
        [103.33, 114.15, -3.124],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.023, true);
    }
};
