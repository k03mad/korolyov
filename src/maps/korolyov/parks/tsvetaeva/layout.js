// the two entrances lead to the museum gate and to the crossing on Uritskogo
export const tsvetaevaParkOrigin = {x: 422.31, z: -1103.82, a: 0};
export const tsvetaevaHearthPosition = [19.63, -19.58];

export const tsvetaevaFestivalSeats = [
    [
        [11.65, -17.77],
        [12.39, -15.95],
        [13.51, -14.33],
        [14.95, -12.98],
        [17.16, -11.76],
        [19.62, -11.2],
    ],
    [
        [27.36, -16.64],
        [27.96, -18.98],
        [27.95, -21.4],
        [27.33, -23.73],
        [25.9, -26.17],
        [23.8, -28.08],
        [21.24, -29.29],
    ],
];

export const tsvetaevaQuietBenches = [
    [-19.45, -14.96, -0.194],
    [-23.357, -13.131, -0.789],
    [-26.503, -10.016, -0.769],
    [5.43, -39.174, 0.058],
    [-5.353, -22.617, 1.421],
    [-32.449, 9.755, -1.444],
    [-20.87, 18.839, -2.163],
    [-28.742, 33.961, 0.783],
    [11.013, 37.137, -2.955],
    [17.738, 31.762, -2.164],
    [22.347, 25.094, -2.154],
    [27.202, 10.024, 1.497],
    [5.669, -0.737, 3.139],
];

export const tsvetaevaSpotlights = [
    [-15.299, -44.184],
    [-7.379, -36.634],
    [2.931, -29.485],
    [13.4, -12.81],
    [26.24, -10.881],
    [7.851, -35.233],
    [-5.368, -17.018],
    [-12.393, -8.631],
    [-24.104, -5.51],
    [-29.524, 7.138],
    [-23.148, 14.064],
    [-15.631, 1.514],
    [-26.496, 26.845],
    [-31.018, 36.211],
    [-5.296, 25.493],
    [9.965, 33.193],
    [20.331, 22.431],
    [23.731, 8.084],
    [11.453, -4.915],
];

export const tsvetaevaPoetryStones = [
    [-18.521, -10.101, 1.106, 1.322],
    [-12.292, -36.549, -1.676, 1.558],
    [14.635, -21.126, -1.904, 1.236],
    [3.261, -4.703, -0.102, 1.052],
    [-7.431, 27.529, 0.177, 1.19],
    [25.316, 20.064, 1.57, 1.002],
    [19.289, -35.111, 1.008, 1.125],
    [-24.125, 4.61, 0.571, 0.898],
];

export const omegaHouseEntrances = [
    [-171.96, 39.25, 1.625],
    [-172.55, 48.52, 1.602],
];

export const tsvetaevaYardBlocks = [
    [-156.521, -11.119],
    [-155.597, 44.368],
];

export const tsvetaevaMuseumGate = [-11.798, -57.313, 0.154];

const grid = ([x, z]) => [
    Math.round((tsvetaevaParkOrigin.x + x) * 10),
    Math.round((tsvetaevaParkOrigin.z + z) * 10),
];

export const prepareTsvetaevaWalkways = (sides, furniture, links) => {
    links[2367][2] = 61;
    links[2318][2] = 62;
    links[2319][2] = 62;
    links[2355][2] = 46;
    // stop navigation a full car length short of the roller doors at the underground car park
    links[2348][5].splice(2, 2, ...grid([-195.15, 110.636]));

    // the existing survey contains each branch separately, including the circle around the hearth
    for (const id of [2287, 2293, 2294, 2295, 2296, 2297, 2298, 2302, 2304, 2305]) {
        let scaleFactor;

        if (id >= 2304) {
            scaleFactor = 0.849;
        } else {
            scaleFactor = id === 2298 || id === 2302 ? 0.997 : 0.837;
        }

        sides[id][2] = scaleFactor;
    }

    furniture.push([2, ...grid([-12.653, -52.47])]);
    // access between the old garage rows and the vinyl workshop at 25
    const road = (p, width) => sides.push([2, p.flatMap(point => grid(point)), width * 0.5]);

    sides[2745] = [
        2,
        [
            [-177.58, 38.96],
            [-171.96, 39.25],
            [-126.09, 41.66],
            [-123.07, 1.33],
            [-128.61, -4.36],
            [-159.13, -4.69],
        ].flatMap(point => grid(point)),
        2.585,
    ];

    road(
        [
            [-178.2, 48.34],
            [-172.55, 48.52],
            [-123.24, 50.02],
        ],
        5.085,
    );

    road(
        [
            [-194.837, 110.642],
            [-198.73, 110.431],
        ],
        6.271,
    );

    road(
        [
            [-192.592, 133.617],
            [-223.44, 132.041],
        ],
        5.639,
    );

    road(
        [
            [153.71, -25.91],
            [155.4, -35.97],
            [159.74, -61.92],
        ],
        5.54,
    );

    road(
        [
            [130.53, -29.428],
            [132.08, -37.66],
            [137.09, -67.59],
            [214.19, -54.68],
        ],
        5.814,
    );

    road(
        [
            [130.411, -68.49],
            [129.11, -87],
            [215.03, -72.56],
        ],
        4.713,
    );
};
