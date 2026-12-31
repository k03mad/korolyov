import {setSquarePaths} from '../paths.js';

export const pionerskayaFountain = {x: -1472.05, z: -2425.1, a: 0.069};
const west = [-45.6, -54.4];
const east = [41.9, -54.6];
const northWest = [-5.39, -97.9];
const northEast = [5.39, -97.9];
const end = [-38.4, -129.7];
const alley = (side, z) => [side * 3.314, z];

export const pionerskayaLanes = [
    [1655, 2.733, [[-5.39, -124.31], northWest]],
    [1656, 1.899, [northWest, [-42.952, -119.27], [-44.654, -120.372]]],
    [1657, 1.944, [[41.7, -119.3], [38.47, -119.44], northEast]],
    [1658, 2.139, [west, [-4.438, -90.666]]],
    [1659, 2.016, [[-48.36, 94.439], alley(-1, 11.347)]],
    [1660, 2.765, [alley(-1, 9.28), alley(-1, 103.5)]],
    [1661, 2.08, [east, [38.552, -54.747], [37.802, -58.854], [4.681, -96.92]]],
    [1662, 2.856, [[5.39, -124.32], northEast, alley(1, -72.446), alley(1, -9.285)]],
    [1663, 2.475, [west, east]],
    [1664, 2.826, [northWest, alley(-1, -72.446), alley(-1, -9.285)]],
    [1666, 2.127, [alley(-1, 103.5), [-49.7, 103.7]]],
    [1667, 2.633, [alley(1, 103.5), alley(-1, 103.5)]],
    [1677, 1.935, [[-45, -97.8], northWest]],
    [
        1688,
        2.674,
        [
            end,
            [-29.18, -124.74],
            [-5.39, -124.31],
            [5.39, -124.32],
            [26.46, -124.73],
            [31.114, -127.59],
            [37.9, -128.9],
        ],
    ],
    [
        1710,
        2.319,
        [
            [7.12, -6.822],
            [41.8, -49.4],
        ],
    ],
    [1711, 2.106, [alley(1, 11.347), alley(-1, 11.347)]],
    [1712, 2.181, [northWest, northEast]],
    [1713, 1.88, [northEast, [42, -98.1]]],
    [1714, 2.227, [[41.72, 91.575], alley(1, 11.347)]],
    [1715, 2.446, [[-7.174, -6.686], west]],
    [null, 2.876, [alley(1, 9.28), alley(1, 103.5), [41.2, 103.4]]],
    [
        null,
        2.07,
        [
            [0, -124.3],
            [0, -121.35],
        ],
    ],
    [
        1696,
        2.514,
        [
            [-3.63, 115.08],
            [-3.402, 107.886],
            [-3.314, 103.5],
        ],
    ],
    ...[-74.185, -38.749, -23.842, -10.318, 37.689, 55.437].map(z => [
        null,
        1.971,
        [alley(-1, z), alley(1, z)],
    ]),
    [
        null,
        3.349,
        Array.from({length: 25}, (_, i) => [
            9.422 * Math.sin((i * Math.PI) / 12),
            9.422 * Math.cos((i * Math.PI) / 12),
        ]),
    ],
];

export const preparePionerskayaWalkways = sides =>
    setSquarePaths(sides, pionerskayaFountain, pionerskayaLanes);

export const tikhonravovBust = -119.654;
export const spaceStone = -101.279;
export const defendersColumn = 89.646;
export const flameOffset = 3.683;

export const getAlleyEdge = z => {
    if (z < -90) {
        return 5.267;
    }

    return z < -70 ? 4.7 : 3.314;
};

export const pionerskayaLamps = [];

for (const s of [-1, 1]) {
    for (const z of [-114.5, -84.566, -63.7, -40.523, -19.542, 23.789, 45.254, 66.024, 85.146]) {
        pionerskayaLamps.push([s * (getAlleyEdge(z) + 2.101), z, 0]);
    }

    for (const a of [-0.585, 0, 0.585]) {
        pionerskayaLamps.push([s * 11.54 * Math.cos(a), 11.54 * Math.sin(a), s > 0 ? a : a * -1]);
    }
}
