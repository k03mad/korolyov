import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {podlipkiStationAxis} from './concourse-plan.js';

const [X, Z] = podlipkiStationAxis;
export const podlipkiMarketPosition = [X + 87.587, Z + 86.137, -Math.PI + 0.1249];

export const marketHall = [
    [-21.111, -20.71],
    [4.014, -20.71],
    [4.014, -10.193],
    [4.014, -4.862],
    [4.014, -0.911],
    [3.177, -0.911],
    [3.177, 0.103],
    [-2.965, 0.103],
    [-2.965, -0.861],
    [-6.59, -0.861],
    [-6.59, -1.301],
    [-21.111, -1.301],
];

// угловая пристройка выходит на Калинина и имеет собственную низкую кровлю
export const marketWing = [marketHall[1], [12.156, -20.71], [12.156, -10.193], marketHall[2]];
const hallOutline = [marketHall[0], ...marketWing.slice(1), ...marketHall.slice(3)];

export const marketStalls = [
    [-21.111, -1.301],
    [-6.59, -1.301],
    [-6.59, 2.06],
    [-10.731, 12.068],
    [-12.03, 16.734],
    [-21.111, 16.734],
];

export const marketYard = [[3.522, -24.691], [12.156, -24.691], marketWing[1], [3.522, -20.71]];

export const marketOutlines = new Map([
    [2442, hallOutline],
    [2443, marketStalls],
    [2445, marketYard],
]);

export const flowerShelves = [
    [-2.012, 6.108],
    [4.283, 1.732],
];

export const prepareStationMarket = (cityData, helpers) => {
    const {frame, block, glow, tiles} = helpers;
    const f = frame(...podlipkiMarketPosition);
    block(f, 0, 1.479, 7.621, 2.764, 0.667);

    for (const x of [1.357, 2.048]) {
        block(f, x, 2.896, 0.221, 0.51, 0.134, 'rail');
    }

    const florist = getCourtyardEdgeFrame(frame, cityData.architecture[2443], 2);

    for (const [x, w] of flowerShelves) {
        block(florist, x, 0.466, w, 0.593, 1.04, 'rail');
    }

    block(f, -6.073, 1.743, 1.095, 0.424, 1.43, 'rail');
    block(f, 12.827, -10.787, 1.187, 1.162, 2.54);
    block(f, 12.452, -17.213, 0.107, 5.837, 0.356, 'rail');
    glow(f, 0, 1.117, 3.519, 0xff_d5_a5);
    glow(f, -10.141, 13.314, 3.342, 0xff_eb_ce);
    glow(f, 12.746, -14.562, 2.54, 0xff_de_b7);
    glow(f, 8.636, -9.622, 2.694, 0xff_e8_bb);

    tiles(
        f,
        [
            [4.011, -10.88],
            [14.73, -10.88],
            [15.213, -4.95],
            [12.119, 1.42],
            [9.149, 4.538],
            [3.678, 4.365],
        ],
        false,
        -0.023,
        cityData.plantingCover,
    );

    tiles(
        f,
        [
            [12.217, -20.612],
            [20.193, -20.612],
            [17.249, -14.53],
            [14.688, -9.434],
            [12.217, -9.434],
        ],
        false,
        -0.023,
        cityData.plantingCover,
    );
};

// план по двум витринам киоска у зебры, на Стрекалова
export const crossingCorner = [X + 115.476, Z + 65.048, 0.136];

export const crossingPavilion = [
    [0, 0],
    [4.836, 0],
    [17.78, 0],
    [17.78, 4.729],
    [5.349, 4.729],
    [5.349, 12.277],
    [0, 12.277],
    [0, 4.707],
];

export const addCrossingPavilion = add =>
    add({
        origin: crossingCorner,
        loop: crossingPavilion,
        height: 3.817,
        street: 'улица Космонавта Стрекалова',
        number: '1А',
        entry: [651, 9.832],
        focus: [6.934, 2.497],
    });

export const crossingBins = [2.19, 2.784, 3.376];

export const prepareCrossingPavilion = (
    cityData,
    f,
    {frame, block, glow, entry, tiles, apron, kerb},
) => {
    const shop = frame(...crossingCorner);

    // краю проезжей части соответствует длинная сторона стояночного кармана
    entry(651, 1, 9.932, 27.773);
    apron(shop, 4.929, -8.998, 24.711, -2.682, -0.024, cityData.plantingCover);

    kerb(
        shop,
        [
            [4.966, -7.739],
            [4.938, -2.692],
            [24.712, -2.692],
            [24.712, -7.72],
        ],
        1.189,
    );

    tiles(
        shop,
        [
            [-4.873, -1.7],
            [17.82, -2.69],
            [17.831, 0.16],
            [-0.17, 0.169],
            [-0.27, 12.298],
            [-3.73, 15.641],
        ],
        false,
        -0.023,
        cityData.plantingCover,
    );

    tiles(
        f,
        [
            [97.919, 70.393],
            [108.512, 63.032],
            [121.196, 62.844],
            [119.378, 65.917],
            [114.973, 65.142],
            [113.257, 77.722],
            [115.113, 82.937],
            [109.219, 81.937],
            [108.061, 74.416],
            [97.781, 74.241],
        ],
        false,
        -0.023,
        cityData.plantingCover,
    );

    for (const z of crossingBins) {
        block(shop, -0.577, z, 0.565, 0.571, 0.936, 'rail');
    }

    block(shop, -0.277, 6.661, 0.574, 3.575, 0.221);
    block(shop, -0.261, 10.683, 0.534, 2.172, 0.153);
    glow(shop, -0.66, 1.311, 2.793, 0xff_e1_be);
    glow(shop, 1.758, -0.713, 2.811, 0xff_e1_be);
    glow(shop, 7.218, -0.551, 3.021, 0xed_fe_be);
    glow(shop, 13.053, -0.548, 2.896, 0xfb_d7_d8);
};

export const placeCrossingCars = (park, frame) => {
    const f = frame(...crossingCorner);

    for (const [j, x] of [6.572, 9.486, 12.387, 15.299, 21.515].entries()) {
        park(...f.at(x, -5.368), f.a + (j === 2 || j === 4 ? Math.PI : 0), false, -0.018, true);
    }
};

const toSurveyPoints = points =>
    points.flatMap(([x, z]) => [Math.round((X + x) * 10), Math.round((Z + z) * 10)]);

// извилистая дорожка в роще выходит к переходу между витринами
export const alignMarketWalks = sides => {
    const end = [111.752, 64.671];

    sides[775][1].splice(
        -4,
        4,
        ...toSurveyPoints([
            [70.948, 97.612],
            [71.512, 93.233],
            [74.077, 91.765],
            [76.681, 89.191],
            [80.118, 85.317],
            [81.881, 82.413],
            [84.3, 81.402],
            [86.61, 81.478],
            [91.03, 80.246],
            [94.251, 77.354],
            [98.295, 70.768],
            [105.11, 67.522],
            end,
        ]),
    );

    sides[794][1].splice(
        -10,
        10,
        ...toSurveyPoints([
            [152.52, 151.2],
            [154.7, 134.54],
            [148.917, 128.614],
            [138.639, 120.477],
            [132.644, 110.574],
            [126.511, 87.969],
            [124.148, 85.623],
            [113.86, 79.401],
            [111.647, 76.866],
            [111.987, 72.544],
            [112.062, 66.012],
            end,
        ]),
    );

    sides[795][1] = toSurveyPoints([end, [113.5, 53.9], [115.33, 44.636]]);

    sides[807][1].splice(
        -2,
        2,
        ...toSurveyPoints([
            [142.792, 67.816],
            [132.953, 66.005],
            [120.413, 64.279],
            [113.279, 63.312],
            end,
        ]),
    );
};
