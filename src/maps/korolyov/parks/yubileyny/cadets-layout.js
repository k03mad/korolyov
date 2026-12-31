import {setSquarePaths} from '../paths.js';

export const cadetsOrigin = {x: -2000, z: -2750, a: 0};
const avenue = [44.5, 35.6];
const museum = [44.5, -4.3];
const trofimova = [26.2, -162.6];
const south = [118.6, -131.4];
const west = [38.86, -181.08];
const north = [147.9, -292.7];
const east = [201.8, -251.8];
const gates = [119.9, -67.33];
const pondAlley = [44.65, -148.83];
const loop = [79.3, -127.6];
const split = [104.5, -109.4];
const flats = [148.3, -144.9];
const crossing = [44.5, 16.3];
const corner = [29.2, 113.8];
const court = [79.7, -47.5];
const birch = [9.7, 96.9];

export const cadetsCycle = [
    corner,
    [23.4, 109.8],
    [14.5, 104.1],
    birch,
    [10.76, 90.23],
    crossing,
    court,
    split,
    south,
    east,
];

export const museumTurn = [5.7, -6.32];

const plazaRing = Array.from({length: 13}, (_, i) => [
    flats[0] + 3.633 * Math.cos((Math.PI * i) / 6),
    flats[1] + 3.633 * Math.sin((Math.PI * i) / 6),
]);

export const cadetsLanes = [
    [
        1619,
        2.213,
        [
            avenue,
            [44.24, 93.43],
            [38.44, 99.14],
            [38.67, 110.02],
            corner,
            [24.6, 119.4],
            [-40.1, 118.6],
            [-52.4, 118.6],
        ],
    ],
    [
        1639,
        2.481,
        [avenue, crossing, museum, [44.5, -88.73], [44.5, -123.89], pondAlley, [52.16, -165.4]],
    ],
    [1648, 2.186, [museum, museumTurn]],
    [null, 2.111, [avenue, [50.42, 32.1]]],
    [
        null,
        1.857,
        [
            [44.33, 75.2],
            [51.53, 83.8],
        ],
    ],
    [null, 2.134, [court, [96.2, -51.33], gates]],
    [1650, 2.072, [gates, [118.1, -102.28], south]],
    [null, 1.92, [[96.2, -51.33], [118.1, -102.28], split]],
    [
        null,
        1.913,
        [
            [44.5, -88.73],
            [58.41, -88.6],
        ],
    ],
    [
        null,
        2.014,
        [
            [44.5, -119.27],
            [49.14, -111.5],
            [68.62, -106.06],
            [81.27, -101.73],
            [89.13, -116.92],
            loop,
            [60.57, -137.43],
            [52.16, -165.4],
        ],
    ],
    [null, 2.337, [[68.62, -106.06], [74.73, -112.86], [84.25, -117.37], [89.13, -116.92], split]],
    [
        null,
        1.92,
        [
            [57.7, -109.1],
            [70.88, -131.85],
        ],
    ],
    [
        1646,
        3.126,
        [
            south,
            [111.21, -132.07],
            [90.21, -143.89],
            [65.86, -157.71],
            [52.16, -165.4],
            trofimova,
            [18.3, -164.6],
        ],
    ],
    [null, 2.862, [west, [115.68, -283.42], north]],
    [null, 2.135, [north, [175.42, -281.49]]],
    [
        null,
        2.214,
        [
            [115.68, -283.42],
            [111.86, -286.49],
        ],
    ],
    [
        null,
        2.437,
        [
            [111.22, -277.4],
            [106.22, -280.9],
        ],
    ],
    [
        null,
        2.141,
        [
            [53.23, -200.29],
            [46.59, -205.31],
        ],
    ],
    [null, 2.519, [west, [33.92, -177.15], [27.52, -181.19]]],
    [null, 2.156, [south, plazaRing[6], [141.6, -101.6], [136.31, -79.177], gates]],
    [null, 2.36, plazaRing],
    [
        null,
        1.781,
        [
            [138.013, -123.03],
            [142.973, -121.697],
        ],
    ],
    [null, 1.961, [plazaRing[0], [190.222, -157.27], [204.53, -151.66]]],
    [null, 1.863, [plazaRing[9], [154.29, -175.74], [171.057, -208.638]]],
    [
        null,
        2.126,
        [
            [154.29, -175.74],
            [185.26, -172.2],
            [208.57, -177.184],
            [214.052, -172.793],
        ],
    ],
];

export const cadetsSigns = [
    [31.611, 109.873, -0.133],
    [113.173, -65.189, -1.89],
    [26.911, -166.92, 1.103],
];

export const museumPost = [41.617, -6.192, -1.49];
export const cadetsRopes = [53.38, -77.41, -0.032];
export const cadetsPlayground = [132.1, -124.48, 0.242];

export const cadetsTrees = [
    [53.73, -45.42, 6],
    [66.42, -36.64, 4],
    [12.68, 71.17, 6],
    [29.21, 21.13, 4],
    [28.93, 34.01, 4],
    [21.4, 46.84, 4],
    [11.68, 80.03, 4],
    [34.32, 54.32, 4],
    [23.74, 90.43, 4],
    [36.78, 90.01, 4],
    [53.59, -25.9, 6],
    [131.84, -98.38, 4],
    [144.61, -126.5, 6],
];

export const cadetsLamps = [
    [47.364, 94.11, 1.57],
    [41.81, 54.31, -1.57],
    [41.78, 2.535, -1.57],
    [41.63, -51.78, -1.57],
    [41.68, -113.46, -1.57],
    [47.17, -137.4, 1.57],
    [88.23, -46.627, 3.01],
    [122.135, -109.87, 1.57],
    [136.48, -142.78, 3.02],
    [161.47, -151.73, 0.09],
];

export const prepareCadetsWalkways = sides => {
    // only replace the stretch from Tikhonravova to the north end of the pond
    const cycle = sides[872][1];
    const start = cycle.findIndex((v, i) => v === -19_708 && cycle[i + 1] === -26_362);

    const tail = cadetsCycle.flatMap(([x, z]) => [
        Math.round(10 * (x + cadetsOrigin.x)),
        Math.round(10 * (z + cadetsOrigin.z)),
    ]);

    if (start !== -1) {
        cycle.splice(start, cycle.length - 12 - start, ...tail);
    }

    setSquarePaths(sides, cadetsOrigin, cadetsLanes);
};
