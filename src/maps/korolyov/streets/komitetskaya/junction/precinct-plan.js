import {addFenceColliders, getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

import {prepareMigrationOffice} from './migration-office-plan.js';

export const frontDoor = -1.997;
export const sideDoor = -4.78;
export const latticeMast = [-12.077, 32.467];
export const carGate = [-11.221, 42.229, -0.146, 4.78];
export const sheetGate = [-2.428, 40.174, -0.046, 5.977];

export const entranceSigns = [
    [-14.443, 42.907, -0.052, 'noStopping40'],
    [-8.071, 42.052, -0.166, 'noStopping'],
    [-7.664, 41.571, -1.701, 'priority'],
];

const entranceCorner = [-8.855, 41.882];

export const barredRuns = [
    [
        [-6.746, -19.622],
        [-17.889, -19.622],
        [-17.367, -7.676],
    ],
    [
        [-17.213, -5.554],
        [-15.019, 37.74],
        [-14.793, 40.091],
        [-14.121, 42.195],
        [-13.586, 42.577],
    ],
];

export const footGate = [
    [-17.367, -7.676],
    [-17.213, -5.554],
];

export const yardDoor = [
    [35.177, 28.878],
    [37.866, 24.365],
];

export const panels = [
    [entranceCorner, [-8.838, 40.468], [-5.413, 40.311]],
    [[0.558, 40.037], [18.094, 39.222], [29.328, 38.69], yardDoor[0]],
    [yardDoor[1], [39.64, 21.384], [38.966, 19.042]],
    [
        [-8.014, -22.465],
        [23.762, -22.335],
        [23.762, -20.221],
    ],
    [
        [36.342, -9.41],
        [38.763, -13.804],
        [43.496, -8.311],
    ],
];

export const garagePosts = [-9.647, -6.525, -3.417, -0.296, 2.833, 5.957];
export const roofEdge = 4.681;

export const patrolLine = [
    [-8.752, 24.113, 3.126, 'utility'],
    [-5.967, 24.016, 0.024, 'utility'],
    [-2.672, 23.985, 3.21, 'utility'],
    [0.062, 24.229, 3.146, 'saloon'],
    [2.993, 23.783, 3.079, 'van'],
];

const plantPrecinct = ({plantedBed, tree}) => {
    for (const [x, z, h, k] of [
        [-15.043, -16.901, 13.114, 6],
        [-11.481, -16.96, 12.554, 6],
        [-9.958, -13.816, 10.881],
        [-11.252, -11.2, 12.785],
        [-15.284, -12.782, 12.786],
        [-15.446, 1.615, 10.978, 6],
        [-14.309, 5.916, 11.317, 6],
        [-10.174, 7.194, 11.981],
        [-10.129, 12.308, 11.782],
        [-14.125, 17.386, 12.894],
        [-12.028, 21.446, 12.589],
        [-12.618, 26.996, 11.714],
        [8.948, -11.19, 12.633, 6],
        [12.547, -5.448, 11.354, 6],
        [25.614, 35.448, 12.681, 6],
        [21.448, 41.29, 11.881, 6],
        [20.319, 37.695, 10.082, 6],
        [29.113, 34.758, 11.114, 6],
        [32.446, 30.544, 12.234],
        [34.908, 26.802, 11.161],
    ]) {
        tree(x, z, h, k, true, x < -8 && z < 21, true);
    }

    for (let j = 0; j < 13; j++) {
        const z = 4.641 + j * 1.845;
        tree(-12.195 + 0.814 * Math.sin(j), z, 6.945 + 0.83 * Math.cos(j), 2, true, true, true);
        plantedBed(-13.111, z, 1.73 + 0.225 * Math.sin(j), 2, 2.443);
    }

    for (let i = 0; i < 15; i++) {
        const x = 17.36 + i * 1.364;
        plantedBed(x, 40.67 - 0.418 * i, 1.972 + 0.51 * Math.sin(5.42 * i), 2, 2.873);
    }
};

const pavePrecinct = (cityData, f, {tiles, entry}) => {
    const road = cityData.plan.roads[1206];

    const edge = d => {
        const p = road.at(d, 4.006);
        return f.local(p.x, p.z);
    };

    const cover = road.vergeCover;
    const surface = (pts, kind = 'asphalt') => tiles(f, pts, kind, -0.027, cover);

    surface([
        [-6.621, -19.571],
        [-6.623, 20.265],
        [-10.764, 23.265],
        [-12.233, 8.175],
        [-16.493, 7.77],
        [-17.496, -13.098],
        [-12.524, -14.742],
        [-12.252, -19.62],
    ]);

    surface([
        [-6.76, -19.586],
        [-6.762, -22.407],
        [9.981, -22.408],
        [12.987, -12.638],
        [17.163, -4.763],
        [7.933, 6.874],
        [6.615, 18.212],
        [6.277, 17.773],
        [5.154, -16.037],
    ]);

    surface(
        [
            [-10.476, 19.751],
            [7.749, 19.558],
            [11.177, 15.77],
            [19.452, 19.72],
            [22.529, 32.738],
            [18.848, 37.439],
            [6.795, 39.71],
            [-5.176, 40.499],
            [-9.638, 38.452],
            [-10.615, 27.773],
        ],
        'earth',
    );

    entry(1206, 1, 553.728, 562.684);
    entry(1206, 1, 564.302, 569.247);
    surface([edge(553.598), edge(562.906), [-7.547, 40.261], [4.431, 39.667]]);

    surface([
        edge(564.294),
        edge(569.385),
        [-14.201, 41.804],
        [-13.842, 36.121],
        [-9.262, 25.252],
        [-6.285, 39.199],
        [-8.126, 40.412],
    ]);

    const p = cityData.plan.roads[1272];

    const outer = d => {
        const b = p.at(d, 4.018);
        return f.local(b.x, b.z);
    };

    surface([outer(51.651), outer(63.672), [-15.911, -12.844], [-15.525, 0.602]]);
    surface([outer(71.516), outer(74.212), [-6.252, -22.377], [-5.871, -19.594]]);

    for (const [i, t] of cover) {
        if (!cityData.plantingCover.has(i)) {
            cityData.plantingCover.set(i, t);
        }
    }
};

export const preparePrecinct = (cityData, helpers) => {
    const {estate, block, frame, glow} = helpers;
    const garage = getCourtyardEdgeFrame(frame, cityData.architecture[3287], 6);
    prepareMigrationOffice(cityData, helpers, garage);
    const garden = estate(3269, Math.PI * 0.5);
    const {f} = garden;

    for (let id = 400; id <= 404; id++) {
        cityData.replacedFences.add(id);
    }

    pavePrecinct(cityData, f, helpers);

    for (const run of barredRuns) {
        addFenceColliders(f, block, run, 1.456);
    }

    for (const run of [...panels, yardDoor]) {
        addFenceColliders(f, block, run, 2.21);
    }

    for (const [x, z, a, w] of [carGate, sheetGate]) {
        block(f, x, z, w, 0.16, 1.947, 'rail', a);
    }

    block(f, -11.597, 39.705, 4.119, 1.928, 0.668, 'rail', -0.146);
    block(f, -9.262, 40.65, 0.296, 0.301, 1.241, 'rail');

    for (const [x, z] of entranceSigns) {
        block(f, x, z, 0.097, 0.097, 3.286, 'rail');
    }

    block(f, ...latticeMast, 2.061, 2.035, 19.804, 'rail');
    block(f, -16.233, -8.659, 1.849, 0.176, 2.234, 'rail', 1.004);

    for (const [z, w] of [
        [-12.117, 11.858],
        [9.827, 16.912],
    ]) {
        block(f, -7.151, z, 0.877, w, 1.467, 'rail');
    }

    block(f, -8.975, frontDoor, 4.558, 5.468, 1.218);
    block(f, -9.562, frontDoor - 3.233, 5.662, 1.339, 1.147, 'rail');
    block(f, sideDoor, -20.77, 3.928, 2.131, 1.227);
    glow(f, -9.307, frontDoor, 4.082);
    glow(f, sideDoor, -20.81, 3.614);

    for (const x of garagePosts) {
        block(garage, x, roofEdge, 0.106, 0.106, 3.561, 'rail');
    }

    for (const [x, z, a, type] of patrolLine) {
        const van = type === 'van';
        block(f, x, z, van ? 2.092 : 1.923, van ? 5.946 : 4.632, van ? 2.748 : 1.899, 'car', a);
    }

    plantPrecinct(garden);
};
