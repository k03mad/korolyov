import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {westCourtOrigin} from './west-courts-plan.js';

export const vehicleGate = [-34.382, 33.51];
export const gardenGate = [-2.204, 33.62];

export const preschoolSigns = [
    [-39.315, 39.362, -Math.PI * 0.5, 'noParkingTow'],
    [35.34, 39.786, -Math.PI * 0.5, 'noParkingTow'],
];

export const schoolDoors = [
    [4, -2.707],
    [10, 1.568],
    [7, -11.558],
    [7, 11.558],
];

export const playFrame = [-27.339, -31.718];
export const hoop = [23.015, 21.211];
const bars = 0x54_5d_60;

const prepareGardenGates = (cityData, {estate, block}, f) => {
    cityData.replacedFences.add(563);
    const {railing} = estate(f);
    const [x, z] = vehicleGate;
    const [u, v] = gardenGate;
    const gateRadius = 2.537;
    const wicketRadius = 0.779;

    for (const [a, b, c, d] of [
        [-42.096, 33.484, x - gateRadius, z],
        [x + gateRadius, z, u - wicketRadius, v],
        [u + wicketRadius, v, 36.252, 33.749],
        [36.252, 33.749, 36.611, -48.62],
        [36.611, -48.62, -41.73, -48.89],
        [-41.73, -48.89, -42.096, 33.484],
    ]) {
        railing(a, b, c, d, bars, 1.893, 13);
    }

    railing(x - gateRadius, z, x + gateRadius, z, bars, 1.987, 21);
    railing(u - wicketRadius, v, u + wicketRadius, v, 0x3c_64_54, 1.939, 13);

    for (const [px, pz] of preschoolSigns) {
        block(f, px, pz, 0.106, 0.106, 3.442, 'rail');
    }
};

const preparePreschoolDrive = (cityData, {block, glow, frame, apron, tiles, path}, f) => {
    const ground = (x, z, u, v) => apron(f, x, z, u, v, -0.027, cityData.plantingCover);
    const walk = (x, z, u, v, w = 1.526) => path(f, x, z, u, v, w, 'asphalt');
    const building = cityData.architecture[5707];

    for (const [i, x] of schoolDoors) {
        const front = getCourtyardEdgeFrame(frame, building, i);
        block(front, x, 1.139, 2.974, 2.359, 0.691);
        glow(front, x, 1.038, 3.21, 0xff_e8_b6);

        if (i === 7) {
            path(front, x, 2.457, x, 5.739, 2.177, 'asphalt');
        }
    }

    // проезд с улицы Строителей заканчивается у закрытых створок
    ground(-36.894, 5.217, -31.868, 37.275);
    ground(-37.386, -0.187, -25.231, 6.899);
    ground(-26.938, -14.921, -23.879, 7.912);
    ground(-26.044, -1.523, -18.427, 4.274);

    tiles(
        f,
        [
            [-37.121, 5.116],
            [-23.887, 4.03],
            [-33.381, 14.119],
            [-36.902, 14.07],
        ],
        'asphalt',
        -0.027,
        cityData.plantingCover,
    );

    walk(-24.883, -14.454, -23.255, -16.46, 2.713);
    walk(-23.256, -16.461, 22.386, -16.529, 2.923);
    walk(22.386, -16.529, 25.974, -13.568, 2.326);
    walk(25.974, -13.568, 26.154, 8.347, 2.643);
    walk(26.154, 8.347, 23.224, 14.787, 2.121);
    walk(23.224, 14.787, -22.623, 14.708, 2.206);
    walk(-22.623, 14.708, -25.291, 8.041, 2.152);
    walk(-25.293, 8.277, -25.412, 6.462, 2.255);
    walk(18.943, 3.018, 26.11, 3.061, 2.357);
    walk(-2.163, 14.753, -2.208, 33.434, 2.012);
    walk(-2.208, 33.769, -2.227, 35.577, 1.471);
    walk(-49.582, 35.523, 36.757, 35.811, 2.132);
    walk(36.757, 35.811, 37.607, 41.248, 1.815);
    walk(-31.874, 12.436, -22.737, 14.698);
    walk(-26.487, -13.177, -26.593, -20.221, 1.461);
    walk(-26.593, -20.221, -21.401, -24.829, 1.313);
    walk(-21.401, -24.829, -21.53, -35.227, 1.361);
    path(f, -26.583, -20.134, -36.612, -20.587, 1.119, 'dirt');
};

const preparePlayAreas = (cityData, {estate, tiles, block, path}, f) => {
    const {bench, plantedBed} = estate(f);

    const patch = (x, z, u, v) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            'earth',
            -0.026,
            cityData.plantingCover,
        );

    patch(18.27, 18.617, 27.744, 30.429);
    patch(-34.546, -37.666, -23.314, -24.118);
    block(f, ...hoop, 0.154, 0.157, 2.674, 'rail');
    block(f, ...playFrame, 3.087, 3.187, 2.272, 'rail');
    bench(-31.522, -25.408, Math.PI);
    bench(28.52, 25.711, Math.PI * 0.5);
    bench(-10.539, 16.677, Math.PI);
    bench(13.372, 12.903, 0);
    path(f, 20.321, 14.813, 20.399, 19.078, 1.329, 'dirt');

    // низкие кусты разделяют площадки в глубине участка
    for (let i = 0; i < 11; i++) {
        const x = -35.239 + 1.314 * i;
        plantedBed(x, -39.927, 1.324, 2);
        plantedBed(x, -22.484, 1.412, 2);
        plantedBed(-36.312, -37.951 + 1.358 * i, 1.353, 2);
        plantedBed(-19.388, -37.512 + 1.436 * i, 1.326, 2);
    }
};

const preparePreschoolGarden = ({estate}, f) => {
    const {tree, plantedBed} = estate(f);

    for (const [x, z, h, k] of [
        [-39.72, 28.024, 14.122],
        [-38.29, 16.353, 10.578],
        [-39.47, 6.513, 14.45],
        [-28.293, 19.693, 14.316],
        [-29.854, 29.442, 10.531],
        [-22.551, 25.241, 13.759],
        [-17.461, 30.758, 11.132, 2],
        [-12.397, 19.787, 12.493, 6],
        [-9.958, 31.223, 15.92],
        [5.845, 28.477, 12.219],
        [8.754, 18.028, 14.893],
        [10.23, 31.502, 15.711],
        [17.684, 29.216, 11.236],
        [29.514, 16.47, 16.373],
        [32.287, 24.117, 15.388],
        [33.148, 30.668, 13.239],
        [30.274, 5.082, 14.437],
        [30.172, -6.359, 11.167, 6],
        [31.018, -15.273, 13.541],
        [30.726, -30.444, 16.236],
        [23.316, -22.265, 13.432],
        [18.254, -36.442, 15.137],
        [15.229, -24.774, 12.874],
        [6.423, -30.242, 14.382],
        [1.223, -40.141, 13.084],
        [-10.817, -40.246, 15.432],
        [-16.327, -29.754, 13.184],
        [-38.842, -16.582, 13.041],
        [-35.754, -43.413, 15.748],
    ]) {
        tree(x, z, h, k ?? 0, true);
    }

    for (let j = 0; j < 7; j++) {
        plantedBed(-31.108 + 1.447 * j, 32.19, 1.114 + 0.262 * Math.sin(j), 2);
        plantedBed(4.971 + j * 1.383, 32.408, 1.247, 2);
        plantedBed(29.273 + Math.cos(j) * 0.196, 11.47 + j * 1.276, 1.582, 2);
        plantedBed(-13.518 + j * 1.281, 12.223, 1.452, 2);
        plantedBed(-31.315, 17.425 + 1.473 * j, 1.591, 2);
    }
};

export const prepareStroiteleyPreschool = (cityData, helpers) => {
    const f = helpers.frame(...westCourtOrigin);
    prepareGardenGates(cityData, helpers, f);
    preparePreschoolDrive(cityData, helpers, f);
    preparePlayAreas(cityData, helpers, f);
    preparePreschoolGarden(helpers, f);
};
