import {setSquarePaths} from '../paths.js';

export const officersFountain = {x: -2089.1, z: -2637.3, a: 0};
export const officersStatue = [40.3, -34.2];

const square = [
    [35.7, -29.6],
    [35.7, -38.7],
    [44.9, -38.7],
    [44.9, -29.6],
    [35.7, -29.6],
];

export const officersLanes = [
    [
        null,
        2.24,
        [
            [35.41, -14.116],
            [40.3, -15.36],
            [40.3, -29.6],
        ],
    ],
    [null, 1.94, square],
    [
        null,
        2.46,
        [
            [31.24, -70.3],
            [68.2, -26.1],
            [82.4, -9.6],
            [93.5, 1.4],
            [101.8, 6.6],
        ],
    ],
    [
        null,
        1.68,
        [
            [-42.3, -11.72],
            [-49.2, -12.5],
            [-48.5, -47.7],
            [-48.2, -67.3],
        ],
    ],
    [
        null,
        1.61,
        [
            [-48.5, -47.7],
            [-26.7, -47.3],
        ],
    ],
    [
        null,
        1.54,
        [
            [-48.7, -39.4],
            [-40.2, -39.26],
        ],
    ],
    [
        null,
        2.33,
        [
            [-9.1, -15.87],
            [-9.1, 21.81],
        ],
    ],
    [
        null,
        2.33,
        [
            [9.1, -15.62],
            [9.1, 21.93],
        ],
    ],
    [
        null,
        1.87,
        [
            [-9.1, 13.71],
            [9.1, 13.71],
        ],
    ],
];

export const officersPots = [12.452, 13.975, 15.542, 17.101, 18.614];

export const prepareOfficersWalkways = sides =>
    setSquarePaths(sides, officersFountain, officersLanes);
