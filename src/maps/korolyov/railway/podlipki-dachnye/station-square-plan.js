import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {prepareKanyonEntrances} from '../../streets/grabina/kanyon-plan.js';
import {
    addFrameLanePaths,
    prepareFrameLane,
} from '../../streets/grabina/station-lane/frame-plan.js';
import {
    addGrabina8APaths,
    grabina8AOutline,
} from '../../streets/grabina/station-lane/house-8a-plan.js';
import {prepareMasterCourt} from '../../streets/grabina/station-lane/master-plan.js';
import {preparePairedHouses} from '../../streets/grabina/station-lane/paired-houses-plan.js';
import {prepareStoreCourts} from '../../streets/grabina/station-lane/store-courts-plan.js';

import {addPlatformCarParkPaths, preparePlatformParking, shedHeight} from './east-parking-plan.js';
import {prepareNorthForecourt} from './north-forecourt-plan.js';
import {
    addPlatformLanePaths,
    platformLaneOutline,
    pavePlatformLane,
    platformModuleHeight,
    preparePlatformLane,
} from './platform-lane-plan.js';
import {prepareStationUnderpass, southStairOutline, southShopOutline} from './underpass-plan.js';

const {PI} = Math;

const X = -3244.4,
    Z = -1261;

// the pairs have different cladding and street-facing stairwells
export const grabinaHouseIds = [2549, 2550, 2551, 2552, 2554, 2555, 2557, 2559, 2561, 2562];

// the angled counter follows the bend from the bus stop to the station canopy
const cornerHeight = 3.714;

export const addPodlipkiPavilion = add => {
    add({
        origin: [-3130, -1305],
        loop: [
            [-5.021, 2.127],
            [-0.61, -2.116],
            [1.343, -2.911],
            [8.413, -3.124],
            [8.507, 0.831],
            [2.666, 1.142],
            [-2.093, 4.663],
            [-5.008, 4.722],
        ],
        height: cornerHeight,
    });
};

export const podlipkiArcadeBuildings = [
    [2563, 4.812],
    [30, 4.512],
    [31, 5.487],
    [32, 3.481],
    [2602, 4.464],
    [2603, 2.517],
    [2604, 4.501],
    [2605, 3.271],
    [2608, 3.396],
    [2609, 2.834],
    [2611, 3.986],
    [15_174, cornerHeight],
    [15_175, platformModuleHeight],
    [15_176, shedHeight],
];

export const grabinaStoreIds = [2556, 2558, 2530];
export const kanyonPosition = [X + 328.821, Z - 70.291, PI - 0.036];

export const kanyonWallOutline = [
    [-17.183, -25.589],
    [17.654, -25.589],
    [17.654, -11.682],
    [16.112, -11.682],
    [16.112, -5.015],
    [9.592, -5.015],
    [9.592, 0],
    [-3.158, 0],
    [-3.158, -4.817],
    [-13.064, -4.817],
    [-13.064, -5.204],
    [-17.183, -5.204],
];

export const kanyonColumnPositions = [
    [-16.871, -0.341],
    [-12.713, -0.341],
    [-7.706, -0.341],
    [-3.508, -0.341],
    [10.082, -0.341],
    [13.581, -0.341],
    [17.277, -0.341],
];

export const grabinaPolePositions = [
    [115.692, -62.966, -3.14],
    [171.719, -63.022, 3.103],
    [194.225, -64.196, 3.11],
    [219.681, -64.177, 3.091],
    [259.952, -66.154, 3.085],
    [283.4, -67.831, 3.1],
    [317.117, -70.766, 3.106],
    [347.392, -71.705, 3.109],
    [375.799, -71.45, 3.103],
];

export const podlipkiHotelFace = [39.981, -38.925, -PI * 0.5 - 0.021];

export const podlipkiHotelTrees = Array.from({length: 7}, (_, i) => [
    10.427 + 0.157 * Math.cos(i * 3.14),
    -12.952 - i * 0.848,
    3.318 + 2.553 * Math.abs(Math.sin(i * 1.471)),
]);

export const podlipkiHotelSteps = {
    x: 0.815,
    width: 9.716,
    depth: 2.352,
    rise: 0.137,
    count: 4,
};

export const podlipkiVestaWalls = [
    [58.935, -86.885],
    [75.417, -86.885],
    [75.416, -68.341],
    [68.811, -62.218],
    [35.371, -61.831],
    [35.345, -64.127],
    [4.298, -63.764],
    [4.044, -85.11],
    [44.278, -86.026],
    [44.418, -79.997],
    [58.945, -80.231],
];

// offsets from the middle of the station, corner and bus stop facades respectively
export const podlipkiVestaTables = [-14.447, -12.316];
export const podlipkiVestaTubs = [-13.857, -12.342];
export const podlipkiVillaTubs = [-2.349, -1.768, -1.187, 1.187, 1.768, 2.349];
export const podlipkiVestaCanopy = {left: -0.927, right: 8.319, depth: 3.053};

const line = (x, z, u, v, n) =>
    Array.from({length: n + 1}, (_, i) => [x + ((u - x) * i) / n, z + ((v - z) * i) / n]);

export const podlipkiVestaPosts = [
    line(41.672, -58.753, 47.875, -58.821, 3),
    line(51.041, -58.798, 61.347, -58.912, 5),
    line(63.799, -59.068, 69.836, -59.168, 3),
    line(70.584, -59.549, 72.823, -61.621, 2),
    line(74.91, -63.762, 77.628, -66.37, 2),
    line(78.682, -68.471, 78.716, -77.579, 5),
    line(78.719, -79.631, 78.765, -86.386, 4),
];

export const podlipkiMarketPosition = [X + 87.587, Z + 86.137, -PI + 0.1249];

export const podlipkiMarketWalls = [
    [-21.111, -20.71],
    [7.012, -20.71],
    [7.012, -5.921],
    [4.014, -5.921],
    [4.014, -0.911],
    [3.177, -0.911],
    [3.177, 0.103],
    [-2.965, 0.103],
    [-2.965, -0.861],
    [-6.59, -0.861],
    [-6.59, -1.301],
    [-21.111, -1.301],
];

export const podlipkiMarketStalls = [
    [-21.111, -1.301],
    [-6.59, -1.301],
    [-6.59, 2.06],
    [-10.731, 12.068],
    [-12.03, 16.734],
    [-21.111, 16.734],
];

export const addPodlipkiStationApproaches = (links, sides) => {
    // углы у чайханы и длинного дворового фасада «Зари» не совпадают с осями проездов
    links[596][5].splice(4, 4, -33_279, -10_535, -33_193, -10_415);
    links[563][5].splice(0, 2, -33_279, -10_535);
    links[671][5].splice(6, 2, -32_590, -11_220);
    const rear = links[672];

    rear[5].splice(
        0,
        8,
        -32_590,
        -11_220,
        -32_512,
        -11_244,
        -32_346,
        -11_434,
        -32_304,
        -11_447,
        -32_190,
        -11_361,
        -32_182,
        -11_330,
    );

    rear[6] = [0, 6];
    // the service road runs between the two rows of tall shop fronts on Grabina
    const road = links[743];
    // the short courtyard spur on Grabina ends against a brick wall
    const spur = links[789][5];
    spur[spur.length - 2] = -32_522;

    for (const id of [743, 787]) {
        links[id][5][1] = -13_275;
    }

    links[786][5][3] = -13_275;

    for (const [j, z] of [
        [3, -13_276],
        [5, -13_279],
        [7, -13_281],
        [9, -13_288],
        [11, -13_289],
        [13, -13_289],
        [15, -13_292],
        [17, -13_297],
        [19, -13_297],
        [21, -13_297],
    ]) {
        road[5][j] = z;
    }

    links[765][5][11] = road[5][15];

    for (const [j, z] of [
        [19, -69.375],
        [21, -70.624],
        [23, -71.96],
        [25, -72.972],
        [27, -73.104],
        [29, -74.209],
        [31, -76.175],
        [33, -76.814],
    ]) {
        road[5][j] = -12_610 + Math.round(z * 10);
    }

    links[766][5][1] = road[5][23];

    for (const [id, j, k] of [
        [901, 11, 29],
        [935, 3, 27],
        [936, 5, 31],
        [937, 7, 21],
        [902, 1, 19],
        [903, 1, 19],
    ]) {
        sides[id][1][j] = road[5][k];
    }

    links[763][5].splice(2, 6, -31_620, -13_121, -31_766, -13_117, -31_937, -13_116);
    links[787][2] = 51;

    addPlatformLanePaths(sides, {x: X, z: Z});
    addPlatformCarParkPaths(sides, {x: X, z: Z});
    addGrabina8APaths(sides, {x: X, z: Z});
    addFrameLanePaths(sides, {x: X, z: Z});

    // connect to the bakery side of the covered boarding platform
    sides[780][1].splice(
        8,
        8,
        -31_700,
        -12_213,
        -31_771,
        -12_212,
        -31_984,
        -12_211,
        -32_233,
        -12_189,
    );
};

export const podlipkiStationRow = [
    [100.43, 30.208],
    [130.316, 29.469],
    [130.316, 35.812],
    [127.18, 36.73],
    [100.791, 37.018],
];

const arc = (x, z, r, a, n) =>
    Array.from({length: n + 1}, (_, i) => {
        const t = a + (PI * 0.5 * i) / n;
        return [x + r * Math.cos(t), z + r * Math.sin(t)];
    });

const leftEnd = arc(134.589, 35.491, 4.273, PI * 0.5, 9);

const rightEnd = arc(175.799, 35.137, 4.627, 0, 10);

export const podlipkiGalleryLayout = [
    [130.316, 29.469],
    [165.93, 29.681],
    [165.93, 39.764],
    ...leftEnd,
];

export const podlipkiStationCorner = [
    [165.93, 29.681],
    [180.426, 29.625],
    ...rightEnd,
    [165.93, 39.764],
];

const outline = points => points.flatMap(([x, z]) => [(X + x) * 10, (Z + z) * 10]);

export const getPodlipkiEntranceOutline = (i, xy) => {
    // торцы павильонов совпадают со стыками плит на внешнем краю платформ
    if (i === 26) {
        return outline([
            [47.025, -4.667],
            [95.775, -5.974],
            [95.9, -2.2],
            [90, -2.1],
            [90.1, 4],
            [84.6, 4.1],
            [84.7, 6.9],
            [62.4, 7.3],
            [62.3, 3.9],
            [60.2, 4.4],
            [60.1, -2.7],
            [47.1, -2.4],
        ]);
    }

    if (i === 27) {
        return outline([
            [126.122, -10.57],
            [150.517, -11.164],
            [150.661, -5.107],
            [126.267, -4.513],
        ]);
    }

    if (i === 28) {
        return outline([
            [162.434, -24.528],
            [119.747, -23.663],
            [119.553, -34.86],
            [107.7, -34.6],
            [109.8, -39],
            [161.6, -40.3],
        ]);
    }

    // the north lane is bounded by the door lines of the shops, including their corner bays
    if (i === 2530) {
        return outline([
            [354, -98.3],
            [360.6, -98.5],
            [361.086, -83.193],
            [331.778, -81.708],
            [331.2, -97.5],
            [339.2, -97.7],
            [339.3, -91.2],
            [354.1, -91.5],
        ]);
    }

    if (i === 2558) {
        return outline([
            [243.7, -96.1],
            [252.9, -96.2],
            [253.3, -78.637],
            [221.1, -77.754],
            [220.8, -95.2],
            [229, -95.4],
            [229.1, -88.9],
            [243.8, -89.2],
        ]);
    }

    if (i === 2602) {
        return outline([
            [187.237, -50.821],
            [187.469, -40.85],
            [128.3, -39.5],
            [128.1, -49.5],
        ]);
    }

    if (i === 2611) {
        return outline([
            [162.019, -40.269],
            [184.381, -40.78],
            [184.503, -35.413],
            [162.161, -35.097],
        ]);
    }

    if (i === 32) {
        return outline([
            [166.015, -61.883],
            [170.571, -62.023],
            [170.724, -56.636],
            [166.265, -56.482],
        ]);
    }

    // the service court behind Bristol is open except for a small metal store
    if (i === 2603) {
        return outline([
            [168.347, -56.211],
            [171.945, -56.293],
            [172.004, -52.906],
            [168.421, -52.81],
        ]);
    }

    if (i === 2604) {
        return outline([
            [189.139, -63.611],
            [190.961, -62.741],
            [191.012, -56.699],
            [176.31, -56.32],
            [175.079, -57.74],
            [175.022, -61.593],
            [176.97, -63.345],
        ]);
    }

    if (i === 2605) {
        return outline(platformLaneOutline);
    }

    if (i === 2609) {
        // a glazed counter faces the hotel's side windows across the platform footpath
        return outline([
            [40.861, -26.718],
            [40.914, -24.194],
            [37.658, -24.127],
            [37.61, -26.657],
        ]);
    }

    if (i === 2563) {
        return outline([
            [126.4, -61.5],
            [126.4, -51.6],
            [115.6, -51.1],
            ...arc(117.279, -59.35, 1.996, PI, 7),
        ]);
    }

    if (i === 2564) {
        return outline(podlipkiVestaWalls);
    }

    if (i === 2439) {
        return outline(southStairOutline);
    }

    if (i === 2440) {
        return outline(southShopOutline);
    }

    if (i === 2441) {
        return outline(podlipkiStationRow);
    }

    if (i === 2444) {
        return outline([podlipkiGalleryLayout[0], ...podlipkiStationCorner, ...leftEnd]);
    }

    if (i === 2560) {
        return grabina8AOutline;
    }

    if (i === 2610) {
        return outline([
            [295.975, -67.349],
            [304.548, -67.441],
            [304.1, -43.4],
            [296.4, -43.4],
        ]);
    }

    if (i === 2442 || i === 2443 || i === 2600) {
        const [x, z, a] = i === 2600 ? kanyonPosition : podlipkiMarketPosition,
            c = Math.cos(a),
            s = Math.sin(a);

        let selectedOutline;

        if (i === 2600) {
            selectedOutline = kanyonWallOutline;
        } else {
            selectedOutline = i === 2442 ? podlipkiMarketWalls : podlipkiMarketStalls;
        }

        return selectedOutline.flatMap(([u, v]) => [
            (x + c * u - s * v) * 10,
            (z + s * u + c * v) * 10,
        ]);
    }

    return xy;
};

export const podlipkiStationPoles = [
    [98.63, 41.875, 0],
    [136.08, 46.224, 0.117],
    [171.727, 48.762, 0.069],
    [203.817, 48.28, 0.116],
];

export const podlipkiStationSigns = [
    [140.015, 46.31, 0.327, 'park'],
    [174.716, 52.692, -0.271, 'park'],
];

export const preparePodlipkiStationPaving = (cityData, {frame, pave, block, glow}) => {
    const f = frame(...podlipkiMarketPosition);
    const south = frame(X, Z);
    const mall = frame(...kanyonPosition);

    const wall = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);

    // the old diagonal sheet partition occupied the footprint of the kiosk
    cityData.replacedFences.add(312);
    prepareStationUnderpass(cityData, {frame, block, glow});
    preparePlatformLane({wall, block, glow});

    for (const [id, i, x, depth, width, height] of [
        [15_174, 0, 0.146, 1.083, 1.412, 0.48],
        [15_174, 0, -1.02, 0.842, 0.537, 1.092],
        [15_174, 0, -2.302, 0.793, 0.572, 0.832],
        [15_174, 1, 0, 1.064, 1.514, 0.48],
        [15_174, 2, 0.183, 1.064, 1.525, 0.48],
        [15_174, 7, 0.29, 1.186, 3.476, 0.957],
        [2563, 10, -2.993, 1.427, 2.971, 0.426],
        [2563, 1, -4.263, 1.136, 1.868, 0.395],
        [2563, 1, -1.145, 0.735, 2.771, 0.997],
        [30, 3, -0.976, 2.089, 2.227, 0.609],
        [30, 3, -2.931, 1.546, 1.622, 3.027],
        [30, 3, 5.336, 0.711, 2.139, 1.26],
        [31, 0, 9.021, 1.521, 2.629, 0.642],
        [31, 0, 9.012, 2.399, 1.721, 0.642],
        [31, 0, 1.03, 1.571, 13.377, 0.642],
        [31, 0, -7.653, 1.617, 3.951, 0.642],
        [31, 0, -10.249, 1.584, 1.252, 0.642],
        [32, 0, 0.36, 1.538, 2.182, 0.421],
        [2604, 5, 0, 1.786, 2.046, 0.738],
        [2608, 1, 0, 1.274, 1.541, 0.159],
        [2608, 1, -0.997, 0.958, 0.356, 0.721],
        [2602, 0, 0, 0.893, 2.123, 0.134],
        [2602, 2, 0.452, 0.996, 3.575, 0.123],
        [2611, 1, 0, 2.916, 5.313, 1.018],
        [2611, 1, -3.444, 7.151, 1.442, 1.018],
        [2611, 1, -6.289, 2.914, 4.126, 1.018],
        [2611, 2, 0.053, 8.257, 22.823, 1.084],
    ]) {
        block(wall(id, i), x, depth * 0.5, width, depth, height);
    }

    const towerEntry = wall(2551, 3);
    block(towerEntry, 0, 0.928, 4.32, 1.879, 0.413);
    block(towerEntry, 0, 2.243, 2.975, 0.89, 0.291);

    block(wall(2564, 0), 6.675, 0.848, 3.126, 1.699, 3.241);
    const terrace = wall(2564, 3);

    for (const x of podlipkiVestaTables) {
        block(terrace, x, 0.846, 1.971, 0.801, 0.865);
    }

    for (const x of podlipkiVestaTubs) {
        block(terrace, x, 2.735, 1.466, 0.441, 0.559);
    }

    const villa = wall(2564, 2);
    block(villa, 0, 0.511, 3.975, 1.036, 0.267);

    for (const x of podlipkiVillaTubs) {
        block(villa, x, 2.361, 0.569, 0.559, 1.931);
    }

    const bakery = wall(2564, 1);
    const {left, right, depth} = podlipkiVestaCanopy;

    for (const x of [left, right]) {
        block(bakery, x, depth, 0.087, 0.088, 2.51, 'rail');
    }

    block(bakery, 3.112, 0.997, 11.949, 2.006, 0.369);

    const [hx, hz, turn] = podlipkiHotelFace;
    const hotel = frame(...south.at(hx, hz), turn);
    const stairs = podlipkiHotelSteps;

    block(
        hotel,
        stairs.x,
        stairs.depth * 0.5,
        stairs.width,
        stairs.depth,
        stairs.rise * stairs.count,
    );

    block(hotel, 3.963, 0.256, 9.672, 0.515, 3.319);
    block(hotel, -0.451, 1.327, 0.113, 0.113, 3.44, 'rail');
    block(hotel, -7.521, 0.208, 1.56, 0.428, 0.21);

    // only the vent and stone plinth reach the ground below the emergency stair
    block(hotel, -3.478, -19.019, 1.732, 1.317, 3.713);
    block(hotel, -6.947, -18.919, 3.097, 1.113, 0.342);

    block(hotel, 5.669, -20.465, 5.289, 4.337, 4.054);
    block(hotel, 0.952, -19.496, 4.009, 2.451, 3.349);

    for (const [x, z, height] of podlipkiHotelTrees) {
        block(hotel, x, z, 0.207, 0.206, height, 'wood');
    }

    // summer scooter racks between the stop on Sadovaya and the fruit stand
    for (const [k, x, z, n, seed] of [
        [5, 117.561, -74.229, 4, 0.843],
        [6, 119.182, -75.692, 7, 0.23],
        [7, 120.938, -76.11, 4, 0.917],
    ]) {
        const pair = Array.from({length: n}, (_, i) => [
            ...south.at(x + 0.125 * Math.sin(i * 1.89), z - i * 0.677),
            1.473 + 0.167 * Math.cos(k + i),
        ]);

        const stand = {x: pair[0][0], z: pair[0][1], a: 0, code: 'rental', k, seed, pair};
        cityData.rentals.push(stand);
        cityData.registry.add('street', stand);
    }

    for (const [x, z] of [
        [111.142, -44.711],
        [115.257, -47.595],
        [115.517, -56.64],
        [120.323, -50.578],
        [136.833, -62.669],
        [145.813, -62.293],
        [163.491, -62.596],
        [175.116, -61.774],
        [129.77, -73.162],
    ]) {
        glow(south, x, z, 3.273, 0xff_dc_b8);
    }

    for (const [x, z] of kanyonColumnPositions) {
        block(mall, x, z, 0.521, 0.547, 4.14, 'wall');
    }

    prepareKanyonEntrances(mall, wall, block, glow);

    glow(mall, 4.399, 0.511, 4.331, 0xff_e6_c6);

    for (const [x, z] of grabinaPolePositions) {
        block(south, x, z, 0.259, 0.26, 8.48, 'rail');
        glow(south, x, z - 1.833, 7.648, 0xff_f3_c9);
    }

    pave(south, 43, 36, 113, 80);
    pave(south, 70.4, 71, 112, 92);
    pave(south, 89.3, 46, 182, 70);
    pave(south, 40, -62, 142, -33);
    pave(south, 75, -89, 108, -48);
    pave(south, 10, -61, 47, -46);
    pave(south, 6, -64.241, 42, -60.897, 6, cityData.plantingCover);

    for (const row of podlipkiVestaPosts) {
        for (const [x, z] of row) {
            block(south, x, z, 0.108, 0.108, 1.121, 'rail');
        }
    }

    for (const [x, z] of [
        [48.6, -61.134],
        [58.27, -61.12],
        [72.18, -64.059],
        [76.724, -82.061],
        [40.436, -38.421],
    ]) {
        glow(south, x, z, 3.291, 0xff_db_a8);
    }

    pave(south, 298, -77, 365, -68);
    pave(south, 327, -84, 369, -74);
    pave(south, 292, -70, 355, -41);
    pave(south, 305, -72, 355, -55);
    pave(south, 354, -102, 366, -75, 6);

    for (const [x, z] of [
        [140.153, -76.013],
        [150.588, -61.761],
        [236.285, -77.39],
        [252.943, -92.63],
        [334.08, -80.227],
        [346.32, -80.541],
        [360.692, -80.434],
    ]) {
        glow(south, x, z, 3.456, 0xff_e6_be);
    }

    // the pharmacy steps and glazed entrance project beyond the rounded corner
    block(south, 133.41, 39.252, 5.662, 1.473, 3.559);
    block(south, 133.41, 40.346, 4.117, 0.996, 0.193);

    for (const x of [
        104.242, 109.316, 114.768, 119.276, 124.231, 141.304, 163.842, 168.479, 172.915,
    ]) {
        glow(south, x, x < 128 ? 37.304 : 40.212, 2.807, 0xff_e8_c2);
    }

    block(f, 0, 1.479, 7.621, 2.764, 0.667, 'wall');
    block(f, -8.416, 7.313, 7.993, 0.558, 0.819, 'wall', -1.189);

    for (const [x, z] of podlipkiStationPoles) {
        block(south, x, z, 0.287, 0.287, 8.48, 'rail');
        glow(south, x, z + 2, 7.764, 0xff_ef_d7);
    }

    for (const [x, z] of podlipkiStationSigns) {
        block(south, x, z, 0.109, 0.111, 3.257, 'rail');
    }

    glow(f, 0, 1.117, 3.519, 0xff_d5_a5);
    glow(f, -10.141, 13.314, 3.342, 0xff_eb_ce);
    glow(f, 4.846, -7.521, 2.54, 0xff_de_b7);
};

export const preparePodlipkiStationGarden = (cityData, helpers) => {
    const {estate, pad, pave, apron, path} = helpers;
    const attributes = estate({x: X, z: Z, a: 0});
    const {f, tree, plantedBed, railing} = attributes;

    prepareNorthForecourt(f, helpers);
    pavePlatformLane(cityData, f, helpers);
    preparePlatformParking(cityData, attributes, helpers);
    prepareFrameLane(cityData, attributes, helpers);

    pad(
        f,
        55.437,
        -55.752,
        -0.011,
        Array.from('110101010', v => v === '1'),
        2.841,
    );

    pad(
        f,
        154.84,
        52.61,
        0.1435,
        Array.from('11101101111001111', t => t === '1'),
        2.784,
    );

    // a staggered front garden separates the homes from the shops and the main carriageway
    const homes = [
        [-17.461, -91.02, 4.27, -118.19],
        [51.55, -94.04, 74.29, -119.34],
        [155.51, -99.64, 136.42, -121.35],
        [236.2, -102.39, 218.661, -122],
        [346.46, -104.5, 328.34, -126.29],
        [456.43, -103.7, 433.7, -130.67],
        [539.17, -108.93, 518.57, -131.65],
    ];

    for (const [i, [x, z, u, v]] of homes.entries()) {
        const s = u < x ? -1 : 1;

        for (let k = 0; k < 8; k++) {
            const a = i * 13.487 + k * 11.374;

            if (i !== 0 || k === 1 || k === 4 || k === 7) {
                tree(
                    u - 11.81 + (k % 4) * 7.59 + Math.cos(a),
                    v - 17.26 - 4.033 * Math.floor(k / 4) + 0.428 * Math.sin(a),
                    12.653 + 4.527 * Math.cos(k * 11.63 + i),
                    k % 2 ? 2 : 0,
                    false,
                );
            }

            if (i !== 3 || k < 5) {
                tree(
                    u + 12.761 * s + 0.92 * Math.sin(a),
                    v - 14.79 + k * 3.976,
                    11.081 + 6.01 * Math.sin(k * 1.73 + i),
                    (i + k) % 3,
                    false,
                );
            }

            if (i !== 4 && i !== 3 && (i !== 2 || k < 2 || k > 4)) {
                tree(
                    x + s * (13.011 + 0.93 * Math.cos(a)),
                    z + 12.911 - k * 3.567,
                    10.741 + 4.939 * Math.sin(i + k),
                    k % 3,
                    false,
                );
            }

            if (k % 2 === 0) {
                plantedBed(u + 11.122 * s, v - 11.34 + k * 3.412, 2.519, 2);
            }
        }

        pave(f, u + 8.083 * s, v - 2.591, u + 11.546 * s, v + 2.357);
    }

    // the footpath behind the counter wraps around the tower to the entrance on its west side
    path(f, 77.926, -86.956, 77.878, -89.389, 1.688);
    path(f, 78.014, -89.389, 60.574, -89.827, 1.668);
    // join the existing diagonal between buildings 10 and 8 on both sides of the fork
    path(f, 60.971, -89.487, 61.8, -103.2, 2.07);
    path(f, 61.017, -109.799, 40.067, -109.602, 1.956);
    path(f, 40.343, -110.022, 40.514, -93.84, 1.993);
    path(f, 40.381, -93.898, 41.516, -93.91, 2.829);

    apron(f, 226.18, -130.373, 231.47, -110.379);
    apron(f, 244.075, -112.321, 252.114, -97.42);
    apron(f, 329.391, -116.294, 339.098, -96.726);
    apron(f, 354.083, -118.286, 358.479, -97.974);
    prepareMasterCourt(cityData, f, helpers);
    prepareStoreCourts(cityData, f, helpers);
    preparePairedHouses(cityData, helpers);
    path(f, 227.92, -112.832, 227.871, -96.65, 1.99);
    path(f, 330.177, -104.036, 328.875, -80.512, 1.73);
    path(f, 229.43, -125.141, 244.291, -120.223, 2.411);

    pad(
        f,
        -17.678,
        -139.328,
        Math.PI - 0.014,
        Array.from('1011110', v => v === '1'),
        2.752,
    );

    pad(
        f,
        49.15,
        -138.393,
        Math.PI - 0.015,
        Array.from('1101011', v => v === '1'),
        2.74,
    );

    pad(
        f,
        198.518,
        -140.817,
        Math.PI - 0.022,
        Array.from('0100110111', v => v === '1'),
        2.821,
    );

    for (const x of [367.536, 385.184]) {
        path(f, x, -65.154, x - 0.088, -73.89, 2.184);

        for (const d of [-1, 1]) {
            const u = x + 2.139 * d;
            railing(u, -65.426, u, -71.892, 0xcf_79_26, 0.574, 9);
            railing(u, -71.892, u + 3.777 * d, -71.892, 0xb5_6b_26, 0.574, 9);
        }
    }

    for (const x of [
        359.718, 360.89, 363.456, 370.18, 372.83, 374.072, 377.122, 379.541, 381.132, 389.549,
        391.124, 394.365,
    ]) {
        tree(x, -69.189 + 1.192 * Math.cos(x), 8.447 + 3.655 * Math.sin(x), x > 379 ? 2 : 0, true);

        for (let i = 0; i < 4; i++) {
            plantedBed(x - 0.316, -66.295 - i * 1.436, 2.106 + 0.387 * Math.sin(i + x), 2);
        }
    }

    const grove = [
        [-30.3, -140.48, 12.7, 1],
        [-29.58, -137.832, 13.43, 2],
        [-25.56, -134.9, 11.279, 0],
        [-12.64, -130.371, 16.661, 0],
        [-13.328, -122.71, 12.629, 2],
        [-16.582, -130.407, 14.479, 2],
        [-23.14, -125.34, 16.281, 0],
        [-22.644, -121.969, 13.62, 2],
        [-23.624, -116.91, 8.432, 2],
        [6.067, -88.398, 17.598, 2],
        [9.751, -96.399, 13.888, 0],
        [11.279, -92.99, 14.31, 1],
        [20.723, -111.35, 13.323, 0],
        [18.422, -118.8, 14.92, 1],
        [18.415, -127.123, 17.561, 2],
        [90.23, -125.423, 12, 2],
        [90.798, -113.64, 17.2, 0],
        [81.244, -101.886, 16.453, 2],
        [118.286, -87.56, 14.536, 2],
        [121.336, -92.068, 14.77, 0],
        [125.621, -82.913, 9.743, 0],
        [129.574, -83.66, 10.468, 2],
        [133.96, -99.77, 14.897, 2],
        [131.276, -91.99, 13.156, 2],
        [131.524, -96.517, 9.163, 0],
        [130.298, -100.861, 11.603, 1],
        [217.529, -94.561, 16.891, 2],
        [199.161, -80.793, 16.118, 1],
        [202.348, -86.148, 13.849, 0],
        [202.456, -81.749, 17.118, 0],
        [215.141, -77.84, 16.921, 2],
        [214.09, -91.337, 9.196, 0],
        [200.78, -104.184, 14.286, 0],
        [203.8, -115.042, 8.925, 2],
        [203.591, -100.142, 14.097, 1],
        [240.233, -110.337, 9.661, 0],
        [315.09, -96.348, 14.621, 2],
        [310.081, -92.263, 9.736, 0],
        [322.777, -91.203, 14.918, 0],
        [315.872, -101.926, 8.616, 0],
        [321.274, -96.913, 9.87, 2],
        [320.103, -81.89, 11.538, 2],
        [326.483, -86.921, 12.628, 0],
        [326.317, -78.661, 10.431, 2],
        [271.885, -77.118, 15.173, 2],
        [276.836, -81.498, 14.89, 1],
        [271.251, -90.832, 11.183, 2],
        [289.859, -82.448, 15.122, 2],
        [281.29, -77.232, 17.15, 0],
        [280.93, -95.264, 17.766, 2],
        [297.39, -87.883, 13.72, 2],
        [305.257, -89.147, 15.53, 2],
        [314.639, -88.037, 16.692, 2],
        [320.039, -82.781, 13.658, 2],
        [323.755, -88.196, 16.09, 2],
        [324.51, -92.254, 12.708, 2],
        [357.161, -67.003, 14.33, 2],
        [362.435, -66.536, 11.203, 2],
        [78.11, -91.116, 16.58, 2],
        [84.653, -89.919, 18.652, 0],
        [81.023, -96.171, 14.479, 2],
        [96.115, -86.595, 13.954, 2],
        [97.149, -93.914, 14.688, 1],
        [101.667, -108.875, 14.631, 2],
        [70.421, -92.11, 18.732, 1],
        [60.191, -108.679, 16.372, 0],
        [37.897, -91.196, 16.281, 2],
        [33.053, -90.646, 17.332, 2],
        [24.424, -87.839, 15.77, 0],
        [15.335, -89.734, 17.946, 1],
        [111.681, 76.66, 17.89, 0],
        [114.618, 81.346, 17.293, 2],
        [117.129, 73.64, 15.742, 0],
        [120.454, 78.468, 9.24, 2],
        [117.197, 87.406, 17.881, 0],
        [112.216, 87.617, 12.664, 1],
        [110.205, 94.776, 15.218, 2],
        [110.523, 99.288, 12.453, 2],
        [81.276, 89.986, 6.463, 0],
        [79.426, 95.436, 3.588, 0],
        [82.661, 95.381, 7.712, 0],
        [77.213, 107.815, 14.116, 2],
        [77.924, 102.231, 5.61, 0],
        [96.355, 110.146, 15.316, 0],
        [103.896, 111.671, 13.149, 1],
        [187.184, 38.67, 14.741, 2],
        [184.226, 34.328, 12.728, 0],
        [190.155, 39.442, 14.526, 0],
        [193.553, 36.104, 9.749, 0],
        [195.281, 43.659, 15.582, 0],
        [201.634, 35.629, 13.632, 0],
        [183.879, 39.881, 8.471, 0],
        [200.624, 42.66, 14.377, 2],
        [106.223, 28.112, 13.287, 0],
        [114.333, 28.393, 10.515, 2],
        [123.865, 27.218, 12.643, 0],
        [72.233, 58.625, 6.827, 0],
        [79.841, 60.65, 7.573, 0],
        [70.194, 62.433, 5.723, 0],
    ];

    for (const [x, z, h, k] of grove) {
        tree(x, z, h, k, true);
    }

    for (const [x, z, l] of [
        [199.107, -79.812, 4.711],
        [300.372, -88.23, 8.332],
        [321.394, -88.23, 5.484],
        [321.248, -82.437, 6.629],
    ]) {
        for (let i = 0; i < l; i += 1.373) {
            plantedBed(
                x + i,
                z + 1.6 * Math.sin(i * 0.742),
                1.547 + 0.624 * Math.sin(i * 1.352 + x),
                2,
            );
        }
    }

    for (const [x, z] of [
        [81.81, 90.415],
        [92.633, 87.011],
        [111.122, 82.915],
        [108.713, 87.38],
        [78.137, 98.91],
        [80.83, 91.063],
    ]) {
        plantedBed(x, z, 1.411, 2);

        for (let i = 0; i < 4; i++) {
            plantedBed(x - 0.69 + i * 0.42, z - 0.614, 0.682, 1);
        }
    }

    for (let i = 0; i < 12; i++) {
        plantedBed(72.342 + 0.673 * i, 60.445 + 0.241 * Math.sin(i), 1.221, 0);
        plantedBed(72.342 + 0.673 * i, 61.365, 0.627, 1);
    }
};
