import {prepareConstructionSite} from '../../../../city/infrastructure/construction/site-plan.js';
import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

// the triangular building site and the agency are on opposite sides of the slip road
export const gorkogoCorner = {
    origin: [70, -120, 0],
    replace: [557],
    fences: [
        {
            tint: 0xaa_b1_b4,
            high: 2.27,
            points: [
                [-19.58, 10.36],
                [-14.43, -45.14],
                [-10.6, -48.18],
                [30.8, -45.78],
                [38.28, -41.43],
                [37.22, -38.22],
                [17.75, -17.07],
                [7.28, -6.27],
                [-7.65, 10.24],
                [-14.37, 13.43],
                [-19.58, 10.36],
            ],
        },
        {
            tint: 0x5c_3c_33,
            high: 2.19,
            points: [
                [0.12, 29.47],
                [20.4, 16],
                [50, 62.7],
                [2.1, 92.3],
                [-5.1, 77.9],
            ],
        },
        {
            tint: 0x58_43_37,
            high: 2.12,
            points: [
                [-7.2, 34.3],
                [-1.5, 44],
            ],
        },
        {
            open: true,
            high: 1.55,
            points: [
                [-5.1, 77.9],
                [-11.2, 61.2],
                [-14.2, 52.1],
                [-8, 47.9],
            ],
        },
    ],
    soil: [
        [
            [-14.43, -45.14],
            [-10.6, -48.18],
            [30.8, -45.78],
            [38.28, -41.43],
        ],
        [
            [-14.43, -45.14],
            [38.28, -41.43],
            [17.75, -17.07],
            [-17.04, -17.07],
        ],
        [
            [-17.04, -17.07],
            [17.75, -17.07],
            [-7.65, 10.24],
            [-19.58, 10.36],
        ],
    ],
    cabins: [
        [23.2, -40.86, 0.06, 0x93_4d_39],
        [14.2, -41.17, 0.06],
        [9.48, -17.46, 2.32, 0x9c_9f_a2],
    ],
    machines: [[-4.5, -21.6, 0.26]],
    pipes: [
        [2.83, -23.4, -0.83, 7.2, 4],
        [-12.32, -8.02, 1.66, 9.3],
    ],
    heaps: [
        [-6.58, -36.57, 0.35, 14.61, 8.43, 2.7],
        [-6.7, -9.41, -0.9, 8.63, 5.72, 1.72, true],
    ],
    stocks: Array.from({length: 10}, (_, i) => [
        -10.21 + 1.68 * (i % 5),
        -28.78 + 1.38 * Math.floor(i / 5),
        0.041,
        2 + (i % 2),
    ]),
};

export const cornerDisplay = [-13.84, 5.1, 0.27];

export const prepareGorkogo64 = (cityData, helpers) => {
    const {frame, block, glow, tiles, entry, hedge, estate} = helpers;
    const f = prepareConstructionSite(cityData, helpers, gorkogoCorner);
    block(f, cornerDisplay[0], cornerDisplay[1], 0.93, 0.84, 7.33, 'pole', cornerDisplay[2]);

    const door = getCourtyardEdgeFrame(frame, cityData.architecture[5414], 3);
    block(door, 0, 1.18, 7.59, 2.37, 0.32);

    for (const x of [-3.49, -1.69, 1.69, 3.49]) {
        block(door, x, 2.32, 0.46, 0.47, 3.62);
    }

    glow(door, 0, 1.93, 3.2);
    // the open gate and the front court share one dropped kerb
    entry(2058, 1, 16.9, 30.26);

    tiles(
        f,
        [
            [-16.82, 23.71],
            [-6.16, 18.79],
            [0.12, 29.47],
            [-7.2, 34.3],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [-7.2, 34.3],
            [0.12, 29.47],
            [6.68, 41.35],
            [-1.5, 44],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [-23.2, 30.4],
            [-15.04, 26.06],
            [-1.5, 44],
            [-11.18, 49.85],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [-25.51, 30.79],
            [-16.82, 23.71],
            [-15.04, 26.06],
            [-23.2, 30.4],
        ],
        true,
    );

    hedge(f, 1.54, 26.65, 18.86, 15.23, 1.23);
    const {tree} = estate(f);

    for (const [x, z] of [
        [5.61, 29.59],
        [15.4, 22.94],
        [-6.11, 65.53],
        [15.2, 80.34],
    ]) {
        tree(x, z, 10.26, 3);
    }
};
