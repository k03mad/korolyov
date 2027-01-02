import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {bolshevoWarehousePosition, placeWarehouseCars} from '../warehouse-plan.js';

import {prepareBusTerminal} from './bus-terminal-plan.js';
import {placeRailwayOfficeCars, prepareRailwayOffices} from './office-lane.js';
import {bolshevoWashBayPose} from './workshops-plan.js';

export const addBolshevoFruitStand = add => {
    add({
        origin: [-420.55, -1392.991, Math.PI - 0.031],
        loop: [
            [2.55, -2.503],
            [2.55, 2.503],
            [-2.55, 2.503],
            [-2.55, -2.503],
        ],
        height: 3.328,
        street: 'Станционная площадь',
    });
};

export const alignBolshevoEntrancePaths = sides => {
    // со стороны проката идём между самокатами и крыльцами, от зала и со Школьной — к низу лестницы
    const stairs = [-3547, -13_896];

    sides[2175][1] = [
        -4900,
        -13_817,
        -4840,
        -13_850,
        -4800,
        -13_869,
        -4784,
        -13_873,
        -4766,
        -13_886,
        -4741,
        -13_904,
        -4709,
        -13_886,
        -4674,
        -13_886,
        -4636,
        -13_906,
        -4614,
        -13_911,
        -4585,
        -13_908,
        -4481,
        -13_910,
        -4395,
        -13_875,
        -4152,
        -13_890,
        -4089,
        -13_890,
        -4011,
        -13_884,
        -3930,
        -13_890,
        ...stairs,
    ];

    sides[2258][1] = [-3182, -14_213, -3346, -14_004, -3455, -13_937, ...stairs];
    sides[2255][1] = [-4148, -13_698, -4150, -13_772, -4153, -13_852];
    sides[2256][1] = [-4152, -13_890, -4153, -13_852];
};

export const forecourtSigns = [
    [-422.893, -1396.262, 3.073, 'access'],
    [-417.481, -1395.876, 3.052, 'access'],
    [-403.653, -1399.846, 2.691, 'access'],
    [-361.131, -1406.281, 1.828, 'tow'],
];

export const forecourtRows = [
    [-432.312, -1396.283, -0.079, 2.78, [1, 0, 1, -1, -1, 1]],
    [-410.633, -1397.931, -0.092, 3.138, [0, -1, 1, 1]],
];

export const placeBolshevoForecourtCars = (park, frame) => {
    for (const [x, z, a, step, cars] of forecourtRows) {
        const row = frame(x, z, a);

        for (const [i, dir] of cars.entries()) {
            if (dir) {
                park(
                    ...row.at((i - (cars.length - 1) / 2) * step, 0),
                    a + (dir < 0 ? Math.PI : 0),
                    false,
                    -0.022,
                    true,
                );
            }
        }
    }

    const market = frame(-479.55, -1424.6, 1.13869643);

    for (const [i, dir] of [1, -1, 1, 0, -1, 1, 1, -1].entries()) {
        if (dir) {
            park(
                ...market.at(-10.271 + 2.874 * i, 8.035),
                market.a + (dir < 0 ? Math.PI : 0),
                false,
                -0.018,
                true,
            );
        }
    }

    const alley = frame(-421.15, -1420.9, -1.696792);

    park(...alley.at(-5.279, 2.739), alley.a + Math.PI * 0.5, false, -0.023, true);
    placeWarehouseCars(park, frame);
    const yard = frame(...bolshevoWashBayPose);

    for (const [x, z, a] of [
        [3.097, -9.244, 1.581],
        [20.139, -4.051, 0.673],
        [17.618, -6.258, 0.783],
    ]) {
        park(...yard.at(x, z), yard.a + a, false, -0.027, true);
    }

    const west = frame(-289.788, -1413.749, -0.005988);

    for (const [x, z, a] of [
        [-13.631, -1.685, 1.489],
        [-13.706, -4.332, -1.618],
    ]) {
        park(...west.at(x, z), west.a + a, false, -0.036, true);
    }

    placeRailwayOfficeCars(park);
};

const prepareEastGarden = (cityData, {estate, frame, block, pave, path, apron, tiles}) => {
    const origin = frame(0, 0);
    const {tree, plantedBed} = estate(origin);
    const lawn = frame(-376.38, -1395.12, -0.104);
    const cover = cityData.plantingCover;
    pave(lawn, -20.4, -7.146, 20.515, 7.248, 2, cover);
    pave(origin, -383.225, -1392.563, -357.804, -1381.298, 2, cover);
    const {f} = estate(5871);
    apron(f, -5.151, 1.17, 5.156, 5.616, -0.035, cover);
    block(f, 0, 2.504, 9.332, 1.41, 0.301);
    block(f, 1.811, 3.841, 5.521, 1.336, 0.986, 'rail');
    const booth = estate(5814).f;
    apron(booth, -5.704, -1.16, 4.839, 3.521, -0.031, cover);

    tiles(
        origin,
        [
            [-378.786, -1404.828],
            [-361.733, -1407.883],
            [-360.913, -1403.134],
            [-378.368, -1400.312],
        ],
        'asphalt',
        -0.032,
        cover,
    );

    tiles(
        origin,
        [
            [-395.945, -1403.174],
            [-377.735, -1405.492],
            [-377.516, -1402.79],
            [-396.071, -1400.635],
        ],
        'asphalt',
        -0.034,
        cover,
    );

    for (const [x, z, u, v, width] of [
        [-390.866, -1401.182, -391.752, -1396.613, 0.826],
        [-391.752, -1396.613, -394.973, -1388.441, 0.842],
        [-380.791, -1402.967, -376.328, -1397.886, 0.789],
        [-376.328, -1397.886, -374.102, -1388.589, 0.637],
        [-377.914, -1400.604, -381.576, -1395.383, 0.748],
        [-381.576, -1395.383, -390.099, -1389.297, 0.772],
    ]) {
        path(origin, x, z, u, v, width, 'dirt');
    }

    for (const [x, z, h] of [
        [-394.745, -1397.127, 13.418],
        [-389.612, -1394.696, 10.865],
        [-384.131, -1399.798, 15.422],
        [-381.383, -1391.771, 11.971],
        [-373.832, -1398.299, 14.064],
        [-367.294, -1399.838, 16.155],
        [-362.865, -1398.652, 12.524],
        [-359.591, -1394.936, 13.688],
        [-355.931, -1399.425, 15.382],
    ]) {
        tree(x, z, h);
    }

    for (const [x, z, h] of [
        [-386.56, -1399.783, 2.171],
        [-384.488, -1398.614, 2.351],
        [-383.284, -1400.535, 1.811],
        [-371.624, -1400.475, 2.385],
        [-369.587, -1400.215, 2.691],
        [-368.164, -1399.815, 1.875],
        [-363.413, -1400.846, 1.913],
    ]) {
        plantedBed(x, z, h);
    }
};

const addRentals = cityData => {
    for (const [k, start, count] of [
        [19, -438.246, 6],
        [20, -433.491, 4],
    ]) {
        const pair = Array.from({length: count}, (_, i) => [
            start + 0.69 * i,
            -1386.57 - 0.078 * i,
            1.44 + 0.1 * Math.sin(i + k),
        ]);

        const stand = {x: pair[0][0], z: pair[0][1], a: 0, code: 'rental', k, seed: 0.427, pair};
        cityData.rentals.push(stand);
        cityData.registry.add('street', stand);
    }
};

export const prepareBolshevoForecourt = (cityData, helpers) => {
    const {estate, frame, glow, block, entry, tiles, apron} = helpers;
    const origin = frame(0, 0);
    const {f} = estate(114, Math.PI);
    const {tree, plantedBed} = estate(origin);
    const cover = cityData.plantingCover;
    cityData.plan.roads[2253].vergeCover = cover;
    cityData.plan.roads[2302].vergeCover = cover;
    cityData.plan.roads[2313].vergeCover = cover;
    cityData.yardPaths.add(2255);
    cityData.yardPaths.add(2256);
    block(f, 0, 8.65, 12.62, 2.18, 0.48);

    for (const side of [-1, 1]) {
        block(f, side * 9.26, 8.421, 5.897, 1.51, 1.34, 'rail');
        block(f, side * 6.645, 9.722, 0.415, 0.441, 0.676);
        block(f, side * 6.31, 9.542, 0.071, 0.984, 1.053, 'rail');
    }

    glow(f, -1.667, 9.3, 4.139, 0xff_de_a7);
    glow(estate(5813).f, -0.801, 3.741, 3.162, 0xa7_ee_e5);
    block(estate(15_193).f, 2.346, -2.813, 1.096, 0.604, 1.084);

    for (const [x, z] of forecourtSigns) {
        block(origin, x, z, 0.096, 0.096, 3.235, 'pole');
    }

    tiles(
        origin,
        [
            [-440.986, -1398.453],
            [-404.223, -1401.811],
            [-403.528, -1394.544],
            [-440.045, -1391.725],
        ],
        'asphalt',
        -0.022,
        cover,
    );

    const parking = frame(...bolshevoWarehousePosition);
    apron(parking, -51.201, 11.528, 22.218, 14.048, -0.035, cover);

    tiles(
        parking,
        [
            [16.211, -53.159],
            [17.104, -53.159],
            [22.064, 12.126],
            [19.474, 12.126],
        ],
        'asphalt',
        -0.033,
        cover,
    );

    const yard = frame(...bolshevoWashBayPose);

    tiles(
        yard,
        [
            [4.933, -12.265],
            [34.141, -9.763],
            [15.024, 23.124],
            [3.137, 16.381],
        ],
        'asphalt',
        -0.032,
        cover,
    );

    tiles(
        yard,
        [
            [13.329, -11.568],
            [25.921, -16.664],
            [35.362, -8.132],
            [25.383, 0.574],
        ],
        'asphalt',
        -0.027,
        cover,
    );

    // кромка асфальта перед мойкой следует изгибу Школьной
    tiles(
        yard,
        [
            [-12.719, -13.636],
            [6.931, -14.527],
            [10.654, -14.52],
            [14.374, -14.009],
            [21.384, -12.284],
            [21.384, -6.518],
            [-12.719, -6.518],
        ],
        'asphalt',
        -0.025,
        cover,
    );

    entry(2312, -1, 44.238, 80.723);
    entry(2302, -1, 14.916, 43.447);
    entry(2302, -1, 45.727, 50.554);

    entry(2253, 1, 55.915, 92.327);
    apron(f, -19.391, 6.369, 24.363, 11.408, -0.016, cover);
    apron(origin, -418.245, -1395.241, -403.091, -1388.185, -0.028, cover);
    apron(origin, -403.366, -1402.378, -395.281, -1386.482, -0.037, cover);

    for (const [x, z, h] of [
        [-438.817, -1391.803, 16.245],
        [-430.91, -1391.775, 14.888],
        [-424.281, -1392.6, 14.322],
        [-419.016, -1397.231, 10.765],
        [-405.155, -1391.859, 12.853],
    ]) {
        tree(x, z, h, 0, true);
    }

    plantedBed(-423.611, -1391.64, 0.612);
    const stroll = createPromenadeLayout(cityData, 114_225);
    stroll(origin, -437.29, -1388.648, -404.113, -1388.925, 6);
    stroll(origin, -396.342, -1388.486, -361.423, -1388.454, 4);
    addRentals(cityData);
    prepareBusTerminal(cityData, helpers);
    prepareEastGarden(cityData, helpers);
    prepareRailwayOffices(cityData, helpers);
};
