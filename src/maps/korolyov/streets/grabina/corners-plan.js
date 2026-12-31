import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {prepareGrabinaKerbs} from './crossings.js';

export const opticianDoor = 6.94;
export const residentialSign = [16.046, 4.527];

export const grabinaCorners = [
    {
        id: 2628,
        hatches: [
            [1, -3.475],
            [1, 15.984],
            [2, 5.136],
        ],
        cars: [
            [-4.892, -24.237, -1.59],
            [0.946, -23.997, 1.602],
            [6.342, -23.773, 1.522],
        ],
        front: 5,
        side: 4,
        end: 6,
        bays: [-21.773, -3.967, 13.835, 31.642],
        returns: [-13.43, -0.785, 11.86],
        doors: [
            [2, -0.866],
            [1, -18.483],
            [1, -8.747],
            [1, 10.188],
            [0, 0],
        ],
        clearances: [4.973, 4.522, 4.446, 4.645, 6.419],
    },
    {
        id: 2535,
        hatches: [16.927, 3.26, -3.512, -11.583, -16.894].map(x => [2, x]),
        cars: [
            [-10.216, -27.082, 3.14],
            [-7.504, -27.162, 3.176],
            [-4.623, -27.016, -0.072],
            [0.42, -27.11, 3.101],
            [3.22, -27.153, 3.143],
            [6.027, -27.148, 0.091],
        ],
        front: 6,
        side: 7,
        end: 5,
        bays: [-31.653, -13.737, 4.179, 22.095],
        returns: [-14.359, 0, 14.359],
        doors: [
            [3, 0.049],
            [2, -9.455],
            [2, 6.938],
            [2, 19.363],
            [1, 2.964],
        ],
        clearances: [5.513, 9.247, 9.53, 7.948, 8.578],
    },
];

const prepareHouse = (cityData, helpers, plan) => {
    const {estate, frame, path, apron, glow, block} = helpers;
    const {id, bays, returns, doors, front, side, end} = plan;

    const wall = i => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
    const edge = wall(front);
    const wing = wall(side);
    const {tree, plantedBed} = estate(edge);
    const pave = (f, x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);

    for (const [f, xs] of [
        [edge, bays],
        [wing, returns],
    ]) {
        for (const x of xs) {
            block(f, x, 0.651, 2.665, 1.304, 9.952);

            for (const sign of [-1, 1]) {
                block(f, x + sign * 1.665, 0.591, 1.605, 0.241, 9.948, 'wall', -sign * 0.956);
                block(f, x + sign * 1.516, 0.324, 0.433, 0.736, 9.949);
                block(f, x + sign * 1.796, 0.145, 0.246, 0.301, 9.949);
            }
        }
    }

    for (const [k, [i, x]] of doors.entries()) {
        const f = wall(i);
        const length = plan.clearances[k];
        pave(f, x - 1.026, -0.075, x + 1.026, length);
        block(f, x, 0.268, 2.182, 0.565, 2.475);
        glow(f, x, 0.658, 2.431);
    }

    path(edge, -39.969, 2.618, 40.021, 2.483, 1.952);
    const isEast = id === 2628;

    if (isEast) {
        path(wing, -19.954, 2.478, 17.262, 2.51, 1.913);
        path(edge, 39.849, 2.482, 44.632, 5.336, 1.796);
        path(edge, -48.638, 2.633, -39.697, 2.613, 1.973);
        const shop = wall(end);
        pave(shop, -0.998, -0.092, 9.507, 2.347);
        pave(shop, 5.353, 1.689, 8.584, 4.396);
        block(shop, opticianDoor, 1.427, 2.946, 2.854, 0.711);
        block(shop, opticianDoor - 4.334, 1.064, 5.858, 1.394, 0.587);
        glow(shop, opticianDoor, 1.135, 3.164);
        path(shop, 7.211, 4.023, -9.272, 2.894, 1.55);
        path(shop, -9.272, 2.894, -11.428, 1.783, 1.646);
        pave(edge, -13.368, -25.427, 9.918, -20.347);
        pave(edge, -22.875, -19.924, -13.443, -15.052);
        pave(edge, -16.258, -16.649, 20.584, -14.654);
        pave(edge, 17.795, -33.925, 21.196, -16.076);
        path(edge, -14.751, -22.734, 0.879, -45.003, 1.079);
        path(edge, -6.341, -34.723, 14.883, -41.143, 1.183);
    } else {
        path(wing, -19.708, 2.494, 22.126, 2.522, 1.528);
        path(edge, -40.06, 2.591, -43.719, 7.297, 1.574);
        path(edge, 39.837, 2.485, 45.21, 2.413, 1.867);
        path(edge, 39.937, 2.494, 39.942, -19.362, 1.627);
        path(edge, 32.671, 2.529, 32.794, 6.318, 1.484);
        path(edge, -7.086, 2.552, -7.141, 7.317, 1.269);
        path(edge, -20.806, -16.083, -15.642, -21.278, 1.374);
        pave(edge, 20.959, -20.939, 24.211, -12.56);
        pave(edge, -23.234, -18.248, -19.367, -12.704);

        block(wing, ...residentialSign, 0.149, 0.149, 3.152, 'rail');
        pave(edge, -11.986, -29.883, 7.618, -23.586);
    }

    for (const [i, x] of plan.hatches) {
        block(wall(i), x, 0.51, 1.318, 0.936, 0.554);
    }

    const plants = isEast
        ? [
              [-31.237, 4.521],
              [-24.62, 4.417],
              [-14.241, 4.784],
              [2.43, 4.083],
              [11.643, 4.488],
              [32.17, 4.317],
              [42.24, -6.238],
              [43.318, -15.559],
              [42.413, -28.681],
              [-14.229, -26.571],
              [-4.192, -26.719],
              [3.163, -26.776],
              [9.411, -29.741],
              [-3.144, -32.566],
              [7.619, -37.586],
          ]
        : [
              [-35.837, 5.133],
              [-27.674, 4.588],
              [-20.578, 5.105],
              [-12.411, 4.728],
              [3.145, 4.096],
              [12.973, 4.632],
              [24.678, 4.168],
              [36.987, 4.437],
              [-41.388, -9.79],
              [-41.298, -20.416],
              [-41.581, -35.658],
              [-20.239, -26.781],
              [-20.687, -32.232],
              [-15.31, -16.35],
              [1.435, -16.843],
              [13.897, -16.576],
          ];

    for (const [x, z] of plants) {
        tree(
            x,
            z,
            10.397 + 2.918 * Math.cos(x) + 2.05 * Math.sin(z * 1.425),
            Math.cos(x * 1.59) > 0.375 ? 6 : 0,
        );
    }

    for (let i = 0; i < 36; i++) {
        const x = -35.67 + i * 2.045;

        if (!isEast && (Math.abs(x + 7.13) < 1.86 || x > 30.862)) {
            continue;
        }

        plantedBed(x, 4.403 + 0.247 * Math.sin(x), 1.288 + 0.338 * Math.sin(x * 0.422), 2, 2.174);
    }

    const garden = estate(wing);

    for (let i = -6; i <= 6; i++) {
        garden.plantedBed(
            i * 2.272,
            3.991 + 0.273 * Math.sin(i),
            1.649 + 0.343 * Math.sin(2 * i),
            2,
            2.387,
        );
    }
};

export const prepareGrabinaCorners = (cityData, helpers) => {
    prepareGrabinaKerbs(cityData, helpers);

    for (const plan of grabinaCorners) {
        prepareHouse(cityData, helpers, plan);
    }
};

export const placeGrabinaCornerCars = (cityData, park, frame) => {
    for (const {id, front, cars} of grabinaCorners) {
        const edge = getCourtyardEdgeFrame(frame, cityData.architecture[id], front);

        for (const [x, z, a] of cars) {
            park(...edge.at(x, z), edge.a + a, false, -0.024, true);
        }
    }
};
