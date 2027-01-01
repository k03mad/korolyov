import {fixture} from '../../../../city/furniture/fixtures.js';
import {rect} from '../../../../core/planar.js';

import {podlipkiStationAxis} from './concourse-plan.js';
import {prepareCrossingPavilion} from './market-plan.js';

const [X, Z] = podlipkiStationAxis;
const world = ([x, z]) => [X + x, Z + z];

const marketKerb = [
    [65.812, 103.41],
    [70.978, 91.222],
    [73.453, 86.449],
    [75.164, 83.699],
    [77.802, 81.252],
    [82.663, 78.354],
    [89.371, 74.353],
    [99.141, 68.539],
    [108.634, 62.869],
];

export const forecourtWorks = [
    [74.117, 59.948, 0.011, 20],
    [79.729, 62.037, 0.057, 20],
    [74.997, 69.684, 0.06, 40, 25],
];

export const prepareSouthForecourt = (cityData, f, helpers) => {
    const {entry, tiles, kerb, block} = helpers;

    // полосы на площади разделены краской, бордюры идут только вдоль места посадки
    for (const id of [639, 645, 648, 651, 657, 658, 659, 660, 661, 662, 663]) {
        const road = cityData.plan.roads[id];
        let end = road.length + 0.01;

        if (id === 651) {
            end = 10.372;
        } else if (id === 663) {
            end = 13.36;
        }

        for (const s of [-1, 1]) {
            entry(id, s, 0, end);
        }

        road.handPaint = d => d - end;

        if (id === 639 || id === 648 || id === 663) {
            road.vergeCover = cityData.plantingCover;
        }
    }

    // северный край идёт под навесом, затем огибает стоянку у зебры
    const bands = [
        [-1.452, 41.717, 54.118],
        [10.082, 41.284, 66.228],
        [42.713, 41.165, 91.636],
        [57.865, 41.102, 103.327],
        ...marketKerb.map(([x, z]) => [
            x,
            x > 99.141 ? 40.93 + (x - 99.141) * 0.329 : 41.071 - (x - 66) * 0.0042,
            z,
        ]),
        [113.731, 45.737, 61.459],
        [124.137, 49.781, 59.868],
    ];

    for (let i = 1; i < bands.length; i++) {
        const [x, north, south] = bands[i - 1];
        const [u, start, end] = bands[i];

        tiles(
            f,
            [
                [x, north],
                [u, start],
                [u, end],
                [x, south],
            ],
            'asphalt',
            -0.024,
            cityData.plantingCover,
        );
    }

    kerb(f, marketKerb, 1.211);
    prepareCrossingPavilion(cityData, f, helpers);

    kerb(
        f,
        [
            [99.141, 40.93],
            [113.731, 45.737],
        ],
        -1.189,
    );

    for (const [x, z] of forecourtWorks) {
        block(f, x, z, 0.316, 0.313, 2.822, 'rail');
    }
};

export const addSouthForecourtCrossing = (cityData, crossings) => {
    const {plan, add, registry, land} = cityData;
    const road = plan.roads[657];
    crossings.push({...road.at(1.022), road});

    for (const [u, v, side] of [
        [112.718, 43.428, 1],
        [110.626, 63.257, -1],
    ]) {
        const x = X + u,
            z = Z + v;

        const a = -1.396;
        const y = land(x, z);
        const b = rect(x, z, 0.154, 0.154, a);
        add(b, 3.8, 'rail');
        registry.add('zebra', {x, z, a, y, side, body: fixture(b, 'cross', y)});
    }
};

export const placeForecourtCars = ({podlipki}, park) => {
    for (const [x, z, a] of [
        [48.308, 62.835, -0.36],
        [51.105, 63.533, -0.331],
        [54.021, 64.495, -0.317],
    ]) {
        park(...podlipki.at(x, z), a, false, -0.014, true, true);
    }

    for (const [i, x] of [98.171, 100.817, 103.516, 106.253, 108.976].entries()) {
        park(
            ...podlipki.at(x, 43.954 + (x - 98.17) * 0.311),
            i === 2 ? -2.846 : 0.312,
            false,
            -0.014,
            true,
        );
    }
};

const paintBusLane = (line, x, z, a) => {
    const at = (u, v) => [
        x + Math.cos(a) * u - Math.sin(a) * v,
        z + Math.sin(a) * u + Math.cos(a) * v,
    ];

    line([at(-0.783, 1.617), at(0, -1.436), at(0.783, 1.617)], 0.219);
    line([at(-0.587, 0.818), at(0.587, 0.818)], 0.273);
};

export const drawSouthForecourtMarkings = ({stroke}) => {
    const line = (points, width = 0.139) =>
        stroke(
            points.map(p => world(p)),
            width,
        );

    const dashed = (points, mark = 1.157, rest = 1.223) => {
        let offset = 0;

        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1];
            const [u, v] = points[i];
            const span = Math.hypot(u - x, v - z);
            const at = t => [x + (t * (u - x)) / span, z + (t * (v - z)) / span];

            for (; offset < span; offset += mark + rest) {
                line([at(Math.max(offset, 0)), at(Math.min(offset + mark, span))]);
            }

            offset -= span;

            if (offset > rest) {
                offset -= mark + rest;
            }
        }
    };

    // пешеходный переход наклонён относительно края торгового ряда
    for (let i = 0; i < 16; i++) {
        const x = 113.904 - i * 0.17,
            z = 46.109 + i * 0.987;

        line(
            [
                [x - 1.837, z - 0.32],
                [x + 1.837, z + 0.32],
            ],
            0.456,
        );
    }

    const island = [
        [73.217, 58.933],
        [77.003, 58.933],
        [78.613, 59.282],
        [79.921, 60.09],
        [80.858, 61.351],
        [81.149, 62.697],
        [80.953, 64.008],
        [80.249, 65.365],
        [74.351, 72.328],
        [73.217, 58.933],
    ];

    line(island, 0.162);

    for (let i = 0; i < 3; i++) {
        line(
            [
                [73.327 + i * 0.119, 60.521 + i * 1.436],
                [74.745 + i * 1.391, 59.022 + (i === 2 ? 0.101 : 0)],
            ],
            0.438,
        );

        line(
            [
                [74.178 - i * 0.122, 70.744 - i * 1.433],
                [74.736 + i * 0.401, 71.135 - i * 1.131],
                [75.656 + i * 0.816, 70.679 - i * 0.961],
            ],
            0.391,
        );
    }

    // край парковки и два ряда полос расходятся у въезда с Калинина
    dashed(
        [
            [57.627, 100.533],
            [59.749, 87.316],
        ],
        1.472,
        0.761,
    );

    line([
        [59.749, 87.316],
        [60.572, 80.414],
        [60.632, 74.187],
        [60.03, 68.898],
        [58.818, 64.177],
        [57.635, 61.892],
        [55.847, 60.318],
        [53.602, 59.352],
        [50.193, 58.985],
        [38.152, 59.177],
        [32.178, 57.421],
        [25.711, 57.209],
    ]);

    dashed(
        [
            [68.738, 86.113],
            [69.196, 79.688],
            [69.01, 73.125],
            [68.063, 67.037],
            [66.158, 61.752],
            [63.513, 57.287],
            [60.379, 53.819],
            [57.032, 51.016],
            [54.144, 49.704],
        ],
        1.701,
        1.438,
    );

    dashed(
        [
            [68.738, 86.113],
            [72.286, 75.577],
            [74.351, 72.328],
        ],
        0.716,
        0.77,
    );

    dashed(
        [
            [80.252, 65.362],
            [87.213, 60.623],
            [93.018, 57.279],
            [97.291, 56.086],
            [103.509, 54.713],
            [109.821, 53.838],
        ],
        0.716,
        0.77,
    );

    dashed(
        [
            [73.217, 58.933],
            [69.163, 54.811],
            [64.427, 51.142],
            [61.236, 48.253],
        ],
        0.754,
        0.802,
    );

    dashed(
        [
            [86.463, 69.86],
            [85.028, 67.207],
            [84.399, 62.173],
            [83.038, 57.87],
            [79.958, 53.615],
            [74.699, 50.215],
            [69.803, 48.606],
        ],
        0.767,
        0.937,
    );

    dashed(
        [
            [98.681, 68.811],
            [94.619, 62.487],
            [92.591, 57.337],
            [90.048, 53.662],
            [85.393, 50.691],
            [79.854, 48.992],
        ],
        0.741,
        0.849,
    );

    dashed(
        [
            [109.971, 50.863],
            [97.421, 48.742],
            [83.228, 46.642],
            [63.421, 46.693],
            [54.817, 47.077],
            [50.984, 46.816],
            [46.392, 45.673],
        ],
        0.87,
        1.088,
    );

    dashed(
        [
            [43.758, 46.091],
            [40.633, 49.007],
            [37.115, 50.831],
            [30.394, 52.61],
            [24.163, 54.953],
        ],
        1.222,
        1.38,
    );

    for (const [x, z, a] of [
        [71.231, 67.46, -0.174],
        [81.883, 66.723, 0.687],
        [63.271, 53.607, -1.044],
    ]) {
        paintBusLane(line, x, z, a);
    }

    for (let i = 0; i <= 5; i++) {
        const x = 97.628 + 2.708 * i;
        const z = 41.224 + 0.313 * (x - 98.171);

        line(
            [
                [x, z],
                [x - 1.584, z + 4.984],
            ],
            0.105,
        );
    }

    stroke(
        Array.from({length: 9}, (_, i) =>
            world([78.649 + 1.612 * i - (i % 2) * 1.227, 80.212 - 0.973 * i - (i % 2) * 2.063]),
        ),
        0.154,
        0.039,
        [1.29, 0.784, 0.074],
    );
};
