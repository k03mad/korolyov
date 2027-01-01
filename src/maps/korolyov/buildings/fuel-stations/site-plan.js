import {rect} from '../../../../core/planar.js';

import {stationSigns} from './signage.js';

const {PI} = Math,
    east = -PI * 0.5,
    west = PI * 0.5;

const shop = (id, x, z, w, d, a = 0, h = 4.26) => ({id, x, z, w, d, a, h});
const roof = (id, x, z, w, d, cap = 4.98, a = 0) => ({id, x, z, w, d, a, h: cap + 0.955, cap});
const islands = (xs, z = 0, a = 0) => xs.map(x => [x, z, a]);

// separate the operator's building from the open roof, even where they share one outline
const sites = [
    {
        name: 'Татнефть',
        street: 'Советская улица',
        number: '43А',
        origin: [137.06, -3155.17, 1.759],
        entry: [2683, 314.28],
        shop: shop(9176, 15.46, 10.204, 21.64, 12.5, west, 4.493),
        roof: roof(null, 0.533, 7.263, 20.42, 14.61, 4.66),
        pumps: [
            [1.71, 3.713, PI],
            [1.71, 10.813, 0],
            [-6.019, 3.713, PI],
            [-6.019, 10.813, 0],
        ],
        notices: [[8.857, 19.715, 0.038, 1]],
        sign: [33.538, 19.374, 0.13],
        paving: [
            [-21, -11.6, 20, 20.32],
            [-22, 19, 18, 26.8],
            [-18.4, 25.9, -8.4, 33],
        ],
        cuts: [
            [2683, 1, 312, 339],
            [2683, 1, 276.2, 285.973],
            [2718, -1, 35.6, 48.21],
        ],
        lot: [0.02, 0.01],
        cars: [
            [30.618, 12.941, 0.063],
            [-17.77, -4.13, 0.052],
        ],
    },
    {
        street: 'Болшевское шоссе',
        number: '39',
        origin: [-2525.9, -2181.1, -0.964],
        entry: [1354, 16.22],
        shop: shop(3483, -0.39, -13.51, 15.31, 8.94, 0.024),
        roof: roof(null, -0.69, 1.96, 29.03, 8.52),
        pumps: islands([-10.43, -0.65, 9.43], 1.96),
        sign: [1.893, 8.358, 0.334],
        paving: [
            [-19, -10.65, 18, 8.03],
            [-27.8, 2.1, -12, 12.39],
            [12, -1.7, 25.75, 11.67],
        ],
        cuts: [
            [1354, 0, 9, 65],
            [1369, -1, 45.21, 56.16],
            [1369, -1, 1.92, 12.34],
        ],
        cars: [[-15.72, -10.51, 0.018]],
    },
    {
        street: 'улица Тихонравова',
        number: '14',
        origin: [-2591.98, -2011.91, -0.8773],
        entry: [1355, 15.113],
        shop: shop(3482, -0.92, 1.377, 10.05, 8.57, PI),
        roof: roof(3572, -1.4, -10.26, 18.48, 12.94, 4.824),
        pumps: islands([-5.86, 3.32], -13.78, west),
        sign: [-12.31, -19.94, 0.34],
        paving: [
            [-26.92, -20.71, 20.27, -1.84],
            [-24.12, -6.12, 24.76, 6.12],
        ],
        cuts: [[1355, 0, 4.46, 55.32]],
        cars: [[10.76, -0.063, PI + 0.01]],
    },
    {
        street: 'Калининградская улица',
        number: '11',
        origin: [-1375.01, 65.87, 1.598],
        entry: [973, 32.71],
        shop: shop(2844, 0.3, -2.16, 23.93, 16.58, -0.044),
        roof: roof(2843, 6.7, 19.61, 39.82, 8.52),
        pumps: islands([-8.56, -0.92, 6.7, 14.32, 21.94], 19.61),
        sign: [-26.86, 29.68, west],
        notices: [
            [-24.82, 17.832, 1.438, 2],
            [-24.71, 28.143, 1.463, 0],
        ],
        paving: [
            [-24.74, -15.42, 24.46, 13.62],
            [-24.07, 8.61, 31.16, 33.85],
            [-14.34, 32, 14.24, 36.55],
            [-34.98, 17.74, -21.12, 26.58],
            [-34.02, 38.841, -22.11, 44.815],
            [-41.17, -58.455, -26.44, -52.038],
        ],
        cuts: [
            [973, 0, 23, 71],
            [974, 0, 1.82, 77.56],
            [984, 1, 53.42, 62.74],
            [984, 1, 32.06, 41.774],
            [983, 1, 43.746, 51.069],
        ],
        cars: [
            [-15.77, -4.42, east],
            [-15.62, 1.62, west],
            [15.42, 2.43, east],
            [-11.09, 9.52, PI - 0.014],
            [-13.43, -19.73, PI + 0.035],
            [-8.37, -19.95, 0.021],
            [22.379, -10.712, 1.615],
            [13.88, -27.726, 1.529],
        ],
    },
    {
        street: 'Пионерская улица',
        number: '49А',
        origin: [-2521.51, -34.11, -0.1554],
        entry: [507, 15.8],
        shop: shop(2144, -14.26, 0, 10.11, 8.97, east),
        roof: roof(null, 2.73, 0, 30.18, 10.17),
        pumps: islands([-0.5, 11.86]),
        sign: [25.12, 10.89, -0.12],
        notices: [
            [-13.009, 11.68, 0.19, 2],
            [-1.62, 9.883, -0.07, 1],
        ],
        paving: [
            [-17.13, -8.22, 17.82, 7.23],
            [-12.02, 6.31, 23.76, 14.97],
            [11.34, -10.42, 22.64, 7.62],
        ],
        cuts: [
            [507, 0, 6.73, 36.46],
            [523, -1, 21.98, 32.56],
            [523, -1, 0, 5.08],
            [516, -1, 7.99, 13.16],
        ],
        cars: [[21.1, -4.37, PI - 0.018]],
    },
    {
        street: 'улица Горького',
        number: '115',
        origin: [1305.73, -236.46, -0.9931],
        entry: [2437, 17.023],
        shop: shop(6819, 1.23, -23.9, 16.48, 13.34, 0.048),
        roof: roof(6818, 0.59, 6.6, 21.66, 7.71),
        pumps: islands([-6.87, 0.59, 8.03], 6.6),
        sign: [-8.68, 21.88, 0.18],
        notices: [[-12.431, -2.991, 1.689, 2]],
        paving: [
            [-12.56, -19.76, 14.74, 22.46],
            [-15.63, -13, -10, -3.3],
            [-16, 11.12, -11, 19.85],
            [0.63, 21.42, 12.74, 29.06],
            [13.62, 7.13, 21.76, 17.74],
        ],
        cuts: [
            [2437, 1, 14.55, 23.94],
            [2437, 1, 37.64, 47.73],
            [2426, -1, 18.82, 31.57],
            [2449, -1, 11.78, 22.38],
        ],
        lot: [0.72, -3.8],
        cars: [
            [-3.72, -13.27, PI + 0.02],
            [10.78, -12.84, 0.016],
        ],
    },
    {
        name: 'ОПТИ',
        street: 'Болшевское шоссе',
        number: '31А',
        origin: [-3244.92, -1919.82, -0.052],
        entry: [783, 34.65],
        shop: shop(2612, -7.9, -2.1, 9.1, 13.71, east + 0.008, 3.815),
        roof: roof(null, 5.78, -0.496, 14.73, 9.58, 4.673),
        pumps: islands([3.06, 9.47], -0.737),
        sign: [1.579, 24.068, 0],
        refuge: {
            hut: [-12.839, 21.789, 0.854],
            beams: [
                [-13.673, 27.188, 19.858, 26.895],
                [-23.153, 26.489, -16.957, 16.267],
                [21.288, 11.459, 34.298, 24.318],
            ],
        },
        paving: [
            [-15.81, -7.58, 18.11, 12.82],
            [-21.13, 3.21, -8.64, 19.27],
            [11.67, 5.37, 20.4, 14.49],
        ],
        cuts: [
            [783, 0, 32.11, 70.67],
            [795, -1, 0.926, 9.614],
            [795, -1, 59.894, 68.798],
        ],
        cars: [[-16.37, 5.77, 0.17]],
    },
    {
        name: 'Газпромнефть',
        street: 'Калининградская улица',
        number: '22',
        origin: [-1805.19, 40.32, 1.2206],
        entry: [893, 22.86],
        shop: shop(2743, 5.82, 18.22, 14.36, 8.89, PI + 0.024, 4.537),
        office: shop(2702, -23.3, 18.924, 23.77, 16.41, PI - 0.015, 6.722),
        roof: roof(2703, -4.4, 0.4, 23.38, 9.53, 5.21),
        pumps: islands([-14.36, -8.92, -0.12, 5.79], -0.24),
        sign: [12.396, -4.754, -1.11],
        paving: [
            [-31.85, -19.23, 12.47, 8.476],
            [-9.04, 7.9, 13.25, 24.33],
            [-39.34, -12.08, -30.9, 9.47],
            [-38.88, 6.68, -8.63, 10.77],
        ],
        cuts: [
            [893, 0, 11.6, 35.81],
            [894, 0, 0, 9.6],
            [895, 0, 0, 32.58],
            [900, -1, 0, 17.84],
            [850, 1, 200.21, 209.11],
            [844, 1, 0, 7.833],
            [899, 1, 71.67, 73.11],
        ],
        cars: [
            [-25.51, -5.22, 0.044],
            [-21.74, -5.13, PI],
            [9.54, 10.02, 0.06],
        ],
    },
    {
        name: 'NPS',
        street: 'Советская улица',
        number: '46',
        origin: [-25.67, -2861.53, -1.67],
        entry: [2686, 31.93],
        shop: shop(null, 10.47, 0.72, 18.22, 13.92, west, 4.564),
        roof: roof(null, -9.41, -3.35, 24.76, 10.62, 4.855, west),
        pumps: [-11.56, -3.77, 4.29].map(z => [-9.41, z, west]),
        sign: [9.42, 24.28, 0],
        paving: [
            [-20.57, -17.29, 6.19, 7.13],
            [-12.91, 6.27, 17.83, 13.64],
            [-2.63, 12.43, 7.13, 25.71],
        ],
        notices: [[2.945, 21.921, 0.037, 0]],
        cuts: [[2686, 0, 22.93, 53.76]],
        lot: [1.89, -2.61],
        cars: [[11.48, 12.73, -1.56]],
    },
    {
        name: 'Пентан-К',
        street: 'улица Академика Легостаева',
        number: '3',
        origin: [-146.88, 853.64, 0.188],
        entry: [1786, 65.3],
        shop: {
            ...shop(5020, 19.26, 2.52, 17.23, 9.94, 1.005, 4.72),
            // operator's desk, curved shopfront and the adjoining drive-through bays
            outline: [
                [-7.41, -2.61],
                [-1.11, -2.61],
                [0.69, -4.28],
                [2.98, -5.02],
                [6.91, -4.9],
                [9.09, -3.879],
                [10.45, -2.09],
                [18.84, -7.42],
                [28.07, 7.13],
                [19.68, 12.46],
                [12.69, 1.43],
                [3.3, 5.25],
                [-7.41, 4.77],
            ],
        },
        roof: {
            ...roof(null, -16.81, -1.784, 19.36, 12.04, 5.083, 0.171),
            outline: [
                [-27.63, 4.55],
                [-24.21, -10.51],
                [-7.46, -3.52],
                [-7.46, 4.63],
            ],
        },
        pumps: [
            [-19.68, -7.14, -1.351],
            [-20.95, -1.51, -1.351],
            [-22.21, 4.08, -1.351],
        ],
        sign: [-2.9, -50.64, -0.08],
        supports: [
            [-8.173, -2.08],
            [-8.173, 3.54],
        ],
        paving: [
            [-35.64, -12.94, 15.82, 16.31],
            [9.69, -10.63, 28.59, 15.16],
            [-41.28, -8.51, -34, 11.12],
        ],
        cuts: [
            [1785, 1, 44.86, 90.68],
            [1786, -1, 26.44, 93.72],
        ],
        cars: [
            [1.71, -7.496, 1.66],
            [-31.84, 3.64, PI],
        ],
    },
    {
        name: 'Пеллетекс',
        street: 'улица Ленина',
        number: '2Е',
        origin: [-3708.05, -996.81, 0.278],
        entry: [540, 214.151],
        shop: shop(2196, -32.51, -1.09, 15.5, 10, east, 4.022),
        roof: roof(2197, -13.72, -1.26, 16.13, 6.37, 4.581),
        pumps: islands([-19.57, -13.72, -7.87], -1.26, PI),
        sign: [5.165, -3.797, 0.067],
        notices: [
            [8.714, -7.274, -1.871, 0],
            [7.625, 6.496, -1.538, 1],
        ],
        paving: [
            [-29.41, -13.18, 7.99, 11.63],
            [-23.08, 4.34, 14.32, 10.47],
            [2.21, -14.47, 13.33, -6.167],
            [6.68, -1.47, 14.33, 9.12],
        ],
        cuts: [[573, 1, 2.4, 11.57]],
        cars: [
            [-6.334, -21.72, -1.433],
            [-1.776, -29.368, 1.431],
        ],
    },
    {
        name: 'UNKOIL',
        street: 'улица Орджоникидзе',
        number: '5',
        origin: [-1007.46, 912.1, -1.4877],
        entry: [73, 801.93],
        shop: shop(null, 9.73, 0.11, 7.53, 4.68, west, 3.28),
        roof: roof(2811, 0, 0, 24.11, 7.52, 4.344),
        pumps: islands([-9.47, -3.18, 3.46]),
        sign: [-14.79, -9.99, -0.358],
        notices: [[0.413, -12.731, 2.923, 1]],
        masts: [
            [-2.63, -10.957],
            [0.547, -10.957],
            [3.726, -10.957],
        ],
        paving: [
            [-20, -12.44, 18.23, 12.53],
            [-16.75, 10, 7.71, 18],
            [-13.47, -16.31, -4, -10.86],
            [8.49, -15.32, 17.07, -10.3],
        ],
        cuts: [
            [73, -1, 775.34, 784],
            [73, -1, 796.12, 806.54],
            [80, 1, 191.47, 209.16],
        ],
        cars: [
            [14.77, -4.83, PI],
            [4.45, 12.66, east],
        ],
    },
];

const pose = (x, z, a, u, v) => [
    x + Math.cos(a) * u - Math.sin(a) * v,
    z + Math.sin(a) * u + Math.cos(a) * v,
];

// keep survey ids stable for addresses, saved routes, and the rest of the city
export const prepareFuelStationPlots = original => {
    const structures = [...original];
    const records = new Map();

    const stations = sites.map((site, index) => {
        const station = {name: 'Teboil', ...site, index, signage: stationSigns[index]};

        const insert = (kind, part) => {
            const {x, z, w, d, h, a} = part;
            const id = part.id ?? structures.length;

            const xy = part.outline
                ? part.outline.flatMap(([u, v]) => pose(...site.origin, u, v).map(t => t * 10))
                : [
                      [-1, -1],
                      [1, -1],
                      [1, 1],
                      [-1, 1],
                  ].flatMap(([s, t]) =>
                      pose(...site.origin, ...pose(x, z, a, w * s * 0.5, d * t * 0.5)).map(
                          v => v * 10,
                      ),
                  );

            const owner = kind === 'shop';
            const canopy = kind === 'roof';

            structures[id] = [
                canopy ? 9 : 5,
                kind === 'office' ? 2 : 1,
                0,
                '',
                xy,
                null,
                1,
                h * 10,
            ];

            records.set(id, {station, owner});

            if (owner) {
                station.id = id;
            }
        };

        insert('shop', site.shop);
        insert('roof', site.roof);

        if (site.office) {
            insert('office', site.office);
        }

        return station;
    });

    return {structures, records, stations};
};

// verges and service entrances are laid out in the coordinates of the forecourt
const surrounds = (data, s, {estate, hedge, apron, block, entry, frame, tiles, kerb}) => {
    const {f, tree, plantedBed, railing} = estate(s.f);
    const lime = 0x9c_a5_a6;
    const blue = 0x38_75_b0;

    const screen = (x, z, u, v, count, h) => {
        for (let i = 0; i < count; i++) {
            const m = (i + 0.5) / count;
            const k = i * 4.53 + s.index;

            tree(
                x + m * (u - x) + Math.sin(k) * 1.138,
                z + m * (v - z) + Math.cos(k) * 1.053,
                h * (0.792 + 0.172 * Math.sin(k * 2)),
                i % 3 === 0 ? 2 : 6,
            );
        }
    };

    switch (s.index) {
        case 0: {
            apron(f, 20, -5.27, 29.683, 20.271, -0.063, data.plantingCover);
            // the price board stands on the grass island beyond the parking spaces
            apron(f, 27.221, 1.936, 36.711, 16.217, -0.052, data.plantingCover);

            tiles(
                f,
                [
                    [35.832, 0.741],
                    [44.012, 7.311],
                    [45.067, 29.194],
                    [36.381, 28.187],
                ],
                'asphalt',
                -0.037,
                data.plantingCover,
            );

            kerb(
                f,
                [
                    [36.154, 22.882],
                    [36.014, 17.091],
                    [35.144, 16.221],
                    [27.288, 16.221],
                ],
                0.174,
            );

            screen(-25.61, 18.1, -21.5, -19.86, 5, 11.44);
            screen(24.55, 23.12, 47.26, 22.07, 5, 10.98);
            break;
        }

        case 1: {
            screen(-22.15, -29, 33.17, -25.5, 13, 16.3);
            screen(-18.27, -21, 25.44, -17.9, 10, 12.6);
            screen(27.27, -26, 35.63, 9.3, 8, 11.25);
            break;
        }

        case 2: {
            hedge(f, -19.95, 6.418, -3, 6.418, 0.691, 11);
            screen(6.39, 7.19, 24.21, 6.79, 4, 8.32);
            break;
        }

        case 3: {
            tree(-27.588, -40.422, 6.382, 0, true);
            tree(-28.721, -47.739, 6.178, 6, true);
            // common service loop for the restaurant, the wash and the station
            apron(f, -25.64, -53.6, 18.48, -14.91, -0.0371);
            apron(f, 13.3, -43.27, 25.21, -12.68, -0.0299);
            apron(f, 28.22, -11.72, 44.41, 26.75, -0.0398);
            apron(f, 37.13, 11.4, 61.83, 24.87, -0.0328);
            entry(973, -1, 71, 122);
            entry(973, 1, 71, 122);
            entry(974, 1, 52.61, 92.89);
            entry(974, -1, 77.56, 168.3);

            for (const [x, z, h] of [
                [-27.56, -24.76, 8.35],
                [-26.31, -12.343, 7.52],
                [-25.93, 2.081, 6.77],
                [-24.682, 13.67, 8.775],
                [-23.68, 31.07, 8.884],
                [-23.44, 36.57, 6.926],
            ]) {
                tree(x, z, h, 6, true);
            }

            break;
        }

        case 4: {
            screen(-28.14, -8.414, -52, 3.8, 7, 10.12);
            screen(-40.71, -17.81, -18.48, -16.53, 5, 12.68);
            tree(-25.949, 4.963, 9.251, 0);
            tree(-22.886, -3.12, 8.413, 6);
            break;
        }

        case 5: {
            screen(-9.846, -33.5, 13.75, -34.17, 6, 12.4);
            tree(-10.344, -26.535, 13.53, 6);
            tree(-10.451, -30.33, 15.292, 2);
            break;
        }

        case 6: {
            screen(-26.564, -11.824, 22.356, -12.53, 11, 13.11);
            screen(23.61, -12, 24.54, 10.96, 5, 11.1);
            break;
        }

        case 7: {
            railing(12.545, -16.716, 18.313, 25.451, lime, 1.076, 13);
            railing(18.313, 25.451, 13.924, 29.24, lime, 1.076, 13);
            railing(13.924, 29.24, -0.786, 29.144, lime, 1.076, 13);
            hedge(f, 13.73, 3.967, 16.629, 24.689, 0.584, 11);
            hedge(f, 15.16, 25.52, 12.597, 27.133, 0.613, 11);
            hedge(f, 11.136, 27.14, 0.91, 27.14, 0.666, 11);

            for (let j = 0; j < 12; j++) {
                plantedBed(2.1 + j * 0.862, 26.08, 0.726, j % 3 === 1 ? 2 : 1);
            }

            break;
        }

        case 8: {
            screen(-12.72, -24.21, 17.832, -20.71, 6, 12.661);
            break;
        }

        case 9: {
            screen(-3.34, 25.82, 13.12, 26.704, 4, 8.416);
            hedge(f, 0.45, 23.32, 14.712, 23.811, 0.866, 11);
            railing(-46.53, 33.126, -14.168, 34.792, blue, 1.133, 13);
            break;
        }

        case 10: {
            // two separate drives turn either side of the price board
            data.petrolGate = frame(...f.at(5.769, -5.122), f.a - 0.151);
            apron(f, -14.351, -30.071, 10.362, -12.862, -0.0341);
            apron(f, -20.215, -35.104, 3.98, -21.296, -0.0282);
            apron(f, 9.218, -16.902, 15.733, -4.562, -0.0379);
            block(f, 7.919, -5.671, 0.221, 0.243, 8.966, 'rail');

            for (const [x, z, h] of [
                [8.788, -22.844, 9.61],
                [10.61, 12.451, 5.432],
            ]) {
                tree(x, z, h, 0, true);
            }

            for (const [x, z, u, v] of [
                [5.861, 10.741, -21.279, 10.743],
                [5.861, 10.741, 8.739, 13.094],
            ]) {
                const l = Math.hypot(u - x, v - z);

                block(
                    f,
                    (x + u) * 0.5,
                    (z + v) * 0.5,
                    l,
                    0.218,
                    2.669,
                    'wall',
                    Math.atan2(v - z, u - x),
                );
            }

            break;
        }

        case 11: {
            screen(-19.42, 20.44, 13.298, 20.59, 7, 8.5);
            tree(16.33, 17.318, 10.412, 6);
            tree(18.964, -7.448, 7.451, 6);
            break;
        }

        default: {
            break;
        }
    }

    // white storage container and a short run of fire cabinets
    const lockers = [
        [-16.91, 8.44, west],
        [15.11, -9.41, 0],
        [-12.56, 1.08, PI],
        [19.63, -0.173, west],
        [8.665, -9.41, 0],
        [12.697, -6.76, west],
        [-4.711, -8.458, PI],
        [-20.583, -18.52, 0],
        [12.15, -10.173, PI],
        null,
        [-3.73, 9.439, PI],
        [11.52, 9.283, west],
    ][s.index];

    if (!lockers) {
        return;
    }

    const [u, v, a] = lockers;

    if (block(f, u, v, 3.727, 1.869, 2.392, 'wall', a)) {
        s.locker = lockers;
    }
};

export const prepareFuelStationGrounds = (cityData, parts) => {
    const {frame, glow, apron, entry, lot} = parts;
    const {estate, block} = parts;
    cityData.diner = estate(2852, west).f;
    cityData.carWash = estate(2853, PI).f;
    cityData.shed = estate(2185).f;
    cityData.plant = estate(2188).f;

    for (const x of [-2.496, 2.616, 7.776]) {
        block(cityData.carWash, x, 12.862, 0.837, 0.669, 2.174);
    }

    block(cityData.diner, -8.029, -8.097, 4.264, 0.971, 6.872, 'wall', 2.271);

    for (const x of [-3.948, 1.333, 6.538, 9.731]) {
        block(cityData.diner, x, 14.16, 0.155, 0.171, 3.124, 'rail');
    }

    block(cityData.shed, 25.971, -7.565, 1.048, 6.282, 3.173);

    for (const s of cityData.stations) {
        const f = frame(...s.origin);
        s.f = f;
        const {x, z, a, w, d, cap} = s.roof;
        const basis = frame(...f.at(x, z), f.a + a);

        const g = {
            ...basis,
            cap: cityData.land(f.x, f.z) + cap,
            left: -w * 0.5,
            right: w * 0.5,
            half: d * 0.5,
            wide: true,
        };

        cityData.roofs.add(g, g.x, g.z, w + d + 7, w + d + 7);

        if (s.lot) {
            lot(f, ...s.lot);
        }

        surrounds(cityData, s, parts);

        s.paving.forEach(([itemX, itemZ, u, v], j) =>
            apron(f, itemX, itemZ, u, v, -0.045 - 0.0064 * j),
        );

        for (const [id, side, start, end] of s.cuts) {
            if (side <= 0) {
                entry(id, -1, start, end);
            }

            if (side >= 0) {
                entry(id, 1, start, end);
            }
        }

        const add = (addX, addZ, addAngle, addWidth, l, h, material) => {
            const b = rect(...f.at(addX, addZ), addWidth, l, f.a + addAngle);
            b.site = true;
            b.station = s;
            cityData.add(b, h, material);
        };

        for (const [u, v] of s.masts || []) {
            add(u, v, 0, 0.139, 0.139, 7.597, 'rail');
        }

        for (const [u, v] of s.supports || []) {
            add(u, v, 0, 0.691, 0.691, cap, 'rail');
        }

        for (const [pumpsX, pumpsZ, pumpsAngle] of s.pumps) {
            add(pumpsX, pumpsZ, pumpsAngle, 1.202, 4.696, cap, 'rail');
            glow(f, pumpsX, pumpsZ, cap - 0.193, 0xf2_f7_ff);
        }

        if (s.refuge) {
            add(...s.refuge.hut, 1.764, 1.764, 2.757, 'wall');

            for (const [x1, z1, x2, z2] of s.refuge.beams) {
                add(
                    (x1 + x2) / 2,
                    (z1 + z2) / 2,
                    Math.atan2(z2 - z1, x2 - x1),
                    Math.hypot(x2 - x1, z2 - z1),
                    0.172,
                    0.623,
                    'rail',
                );
            }
        }

        if (s.sign) {
            const [u, v, turn] = s.sign;
            add(u, v, turn, 0.612, 1.931, 7.583, 'rail');
            glow(f, u, v, 3.247, s.name === 'Teboil' ? 0xc1_dc_ff : 0x9e_c2_ff);
        }

        const e = s.shop;
        glow(f, ...pose(e.x, e.z, e.a, 0, e.d * 0.5 + 0.851), 3.037, 0xff_dd_b5);
    }
};

export const placeFuelStationVehicles = (cityData, park) => {
    for (const {f: frame, cars} of cityData.stations) {
        for (const [x, z, a] of cars) {
            park(...frame.at(x, z), frame.a + a, false, -0.045, true);
        }
    }
};
