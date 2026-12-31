import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

// edge index, number of bays, depth of the roof sheets behind their lintels
export const garageRows = new Map([
    [
        2343,
        [
            [1, 29, 5.235],
            [2, 4, 5.683],
            [4, 2, 5.751],
            [5, 25, 5.227],
        ],
    ],
    [
        2344,
        [
            [1, 26, 6.227],
            [3, 12, 6.469],
        ],
    ],
    [
        2345,
        [
            [4, 25, 6.733],
            [5, 8, 7.284],
        ],
    ],
    [
        15_171,
        [
            [1, 4, 5.845],
            [3, 13, 6.163],
            [4, 15, 6.189],
        ],
    ],
    [
        15_172,
        [
            [3, 3, 7.159],
            [5, 1, 6.469],
            [7, 11, 7.383],
            [9, 3, 6.352],
            [11, 3, 7.264],
        ],
    ],
]);

export const doorWidth = step => Math.min(2.952, step - 0.544);

export const stairX = -10.067;
export const shedLeft = -5.938;
export const shedRight = 11.102;
export const shedDepth = 3.186;
export const gateX = -7.946;
export const gateZ = 5.619;

export const yardScreen = [
    [gateX, gateZ],
    [-2.967, gateZ],
    [shedRight, 3.713],
    [shedRight, shedDepth],
];

const addDoorSills = (cityData, frame, block) => {
    for (const [id, sides] of garageRows) {
        const building = cityData.architecture[id];
        const loop = building.loops[0];

        for (const [edge, count] of sides) {
            const f = getCourtyardEdgeFrame(frame, building, edge);
            const i = 2 * edge;
            const j = (i + 2) % loop.length;
            const step = Math.hypot(loop[i] - loop[j], loop[i + 1] - loop[j + 1]) / (10 * count);

            for (let k = 0; k < count; k++) {
                block(
                    f,
                    step * (k + 0.5 - count * 0.5),
                    0.069,
                    doorWidth(step) + 0.146,
                    0.191,
                    2.283,
                    'rail',
                );
            }
        }
    }

    const shop = getCourtyardEdgeFrame(frame, cityData.architecture[15_173], 0);

    for (const x of [-5.311, 0, 5.311]) {
        block(shop, x, 0.069, 3.615, 0.191, 2.601, 'rail');
    }
};

export const prepareOgonyok = (cityData, {estate, frame, block, apron, glow, path}) => {
    // the barrier belongs to the west aisle. The lane at the hotel is open
    const road = cityData.plan.roads[624];
    const gateDistance = road.length - 9.774;
    const gate = road.at(gateDistance);
    const {f, railing, tree, plantedBed} = estate(frame(gate.x, gate.z, gate.a + Math.PI));
    cityData.workshopGate = f;
    apron(f, -4.651, -14.262, 4.453, 6.491, -0.024, cityData.plantingCover);
    block(f, -3.129, 0.707, 0.477, 0.581, 1.103, 'rail');
    block(f, -4.143, 1.083, 1.117, 0.101, 2.447, 'rail');
    block(f, -3.69, 0.108, 0.103, 2.039, 2.454, 'rail');
    block(f, 3.425, 0.707, 0.149, 0.143, 1.079, 'rail');
    block(f, 3.897, 2.966, 0.102, 0.107, 3.218, 'rail');
    block(f, -5.431, 2.887, 0.102, 0.107, 3.217, 'rail');
    railing(3.425, 0.697, 5.04, 0.777, 0x41_49_48, 2.085, 12);
    railing(-3.166, 1.011, -3.166, 4.247, 0x48_52_46, 0.571);
    railing(-3.166, 4.247, -5.761, 5.599, 0x48_52_46, 0.571);
    glow(f, -3.129, 0.667, 1.239, 0xff_88_26);
    tree(6.182, 2.751, 16.426, 6);
    tree(9.133, 3.727, 15.847, 6);
    tree(11.637, 2.794, 13.151, 6);

    for (let i = 0; i < 8; i++) {
        plantedBed(4.791 + i * 1.229, 2.619 + 0.359 * Math.sin(i), 1.152 + 0.168 * Math.cos(i), 3);
    }

    // pave the gaps between facing rows right up to the thresholds
    for (const [x, z, u, v] of [
        [-4.671, -62.417, 5.041, -14.184],
        [-5.496, -101.449, 4.987, -62.344],
        [-7.519, -117.391, 4.379, -99.622],
        [-15.221, -128.177, 37.435, -115.698],
        [-17.461, -171.529, -9.984, -126.771],
        [9.667, -181.263, 18.761, -123.454],
        [10.953, -231.972, 17.842, -179.792],
        [27.772, -217.013, 38.67, -123.205],
        [38.146, -195.757, 41.688, -182.241],
        [38.066, -142.86, 42.048, -136.824],
        [7.616, -119.112, 15.791, -98.99],
        [10.699, -101.751, 16.983, -89.214],
        [15.243, -104.037, 41.121, -90.344],
    ]) {
        apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    }

    const workshop = getCourtyardEdgeFrame(frame, cityData.architecture[15_173], 5);
    block(workshop, stairX, 2.284, 1.343, 4.518, 3.019, 'rail');

    block(
        workshop,
        (shedLeft + shedRight) * 0.5,
        shedDepth * 0.5,
        shedRight - shedLeft,
        shedDepth,
        3.17,
    );

    block(workshop, gateX, gateZ * 0.5, 0.101, gateZ, 2.169, 'rail');

    for (let i = 1; i < yardScreen.length; i++) {
        const [x, z] = yardScreen[i - 1];
        const [u, v] = yardScreen[i];

        block(
            workshop,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z),
            0.116,
            2.13,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }

    addDoorSills(cityData, frame, block);
    glow(workshop, stairX, 0.224, 5.326);
    path(workshop, stairX, 4.629, stairX, 6.835, 1.219, 3);
    const yard = estate(workshop);
    yard.tree(-2.836, 4.234, 8.225, 0, true);
    yard.tree(2.413, 3.981, 7.387, 6, true);

    // access to the workshop in building 8
    path(f, 37.881, -151.685, 35.114, -151.685, 1.213, 3);
    glow(f, 37.933, -151.779, 2.643);

    // trees run right up to the rear of the eastern workshops along the Pavlova path
    for (let i = 0; i < 20; i++) {
        const z = -119.276 - i * 5.168;
        const x = 55.237 + 1.681 * Math.cos(i * 1.76);
        tree(x, z, 13.787 + 3.121 * Math.sin(i), i % 4 ? 0 : 6, true);

        tree(
            x + 6.142 + 1.22 * Math.cos(i),
            z - 1.784,
            15.724 + 4.431 * Math.cos(i),
            i % 3 ? 3 : 6,
            true,
        );

        plantedBed(x - 1.183, z - 0.972, 1.66 + 0.28 * Math.cos(i), i % 3 ? 3 : 2);
    }

    for (const [x, z, h] of [
        [-13.071, -3.491, 13.731],
        [-14.362, -8.836, 18.061],
        [-15.891, -16.116, 12.129],
        [-15.73, -25.112, 16.387],
        [-15.228, -32.432, 12.211],
        [-14.089, -39.246, 10.899],
        [36.462, -240.129, 13.219],
        [45.118, -237.469, 17.114],
        [25.277, -242.817, 11.774],
    ]) {
        tree(x, z, h, 0, true);
    }

    const office = estate(2347);
    const here = office.f;
    apron(here, -12.945, 11.376, 3.217, 17.373);
    block(here, -5.731, 11.82, 1.675, 0.612, 0.26);
    glow(here, -5.745, 11.679, 2.883);
    path(here, -5.731, 12.242, -5.731, 14.692, 1.159, 3);
    office.tree(-10.079, 13.757, 14.875, 6, true);
    office.tree(-9.618, 15.716, 12.753, 0, true);
    office.plantedBed(-9.398, 13.092, 1.019, 2);
    office.plantedBed(-9.977, 13.438, 0.863, 3);
};

export const placeTrudovayaRoadCars = (cityData, park) => {
    const frame = cityData.hotelLane;
    park(...frame.at(4.381, -13.464), frame.a + Math.PI - 0.042, false, -0.024, true, true);
    park(...frame.at(4.388, -21.874), frame.a + 0.011, false, -0.024, true);
};

export const placeOgonyokCars = (cityData, park) => {
    const f = cityData.workshopGate;

    for (const [x, z, turn, van] of [
        [-3.174, -5.627, 0],
        [-3.165, -14.217, 0, true],
        [-3.195, -35.219, 1],
        [3.286, -51.112, 0],
        [2.655, -74.732, 1],
        [-17.317, -142.62, 1],
        [15.924, -135.873, 1],
        [36.733, -163.279, 1],
        [36.393, -193.55, 0],
        [34.777, -210.439, 0],
    ]) {
        park(...f.at(x, z), f.a + turn * Math.PI + 0.034 * Math.cos(z), false, -0.026, true, van);
    }
};
