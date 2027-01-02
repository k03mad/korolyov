import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {courtPaving} from './south-walks.js';

export const vergeRails = [
    [
        [-60.611, -90.478],
        [-63.707, -90.443],
        [-62.139, -44.919],
    ],
    [
        [-62.086, -43.403],
        [-60.91, -11.583],
        [-57.235, -11.662],
    ],
];

export const servicePoles = [
    [-67.523, -101.323],
    [-66.722, -73.925],
    [-65.781, -47.965],
    [-64.796, -17.396],
];

export const vergeSigns = [[62.469, -69.316, -0.032, 'priority40']];

// тротуар разделяет карманы улицы и проезда у пункта выдачи
export const eastWalk = [
    [47.3, -119.9],
    [45.8, -103.8],
    [45.8, -97.8],
    [46.1, -92.7],
    [50.5, -89.3],
    [50.8, -82.6],
    [46.5, -79.3],
    [47.4, -53.3],
    [48.3, -25.1],
    [48.4, -22.5],
    [49.4, -18.7],
];

export const paveVergeParking = (cityData, f, {apron, pave, tiles, path, kerb, block, entry}) => {
    const {roads} = cityData.plan;
    const cover = new Map();
    const {patch, square} = courtPaving(f, tiles, cover);
    const asphalt = (...bounds) => apron(f, ...bounds, -0.024, cover);
    roads[1231].greenLeft[0] = 516.884;
    roads[1231].treeGaps = [{side: -1, from: 547.914, to: 637.82}];
    roads[1272].greenLeft[1] = 202.817;
    roads[1272].treeGaps = [{side: 1, from: 128.17, to: 140.41}];
    roads[1280].greenRight = [0, roads[1280].length];

    for (const rail of vergeRails) {
        addFenceColliders(f, block, rail, 0.703);
    }

    for (const [x, z] of servicePoles) {
        block(f, x, z, 0.207, 0.207, 8.171, 'rail');
    }

    const [postX, postZ] = servicePoles[2];
    block(f, postX - 0.073, postZ - 1.833, 0.193, 0.892, 2.978, 'rail');

    for (const [x, z] of vergeSigns) {
        block(f, x, z, 0.104, 0.104, 4.197, 'rail');
    }

    // у служебного входа в доме 15 ограда разомкнута
    pave(f, -67.716, -102.194, -56.574, -11.076, 2, cover);

    patch(
        [
            [-72.734, -101.918],
            [-67.928, -101.927],
            [-65.073, -14.169],
            [-68.657, -14.14],
        ],
        'asphalt',
    );

    kerb(
        f,
        [
            [-67.185, -110.619],
            [-63.996, -10.217],
        ],
        -2.013,
    );

    path(f, -65.956, -109.051, -66.581, -132.863, 1.685, 1);
    path(f, -63.978, -44.166, -57.316, -44.036, 1.181, 2);
    entry(1231, -1, 548.314, 582.911);
    entry(1231, -1, 589.549, 634.143);

    // от входа в пристройку к проезду и через сквер к дому 24
    pave(f, -1.043, -138.782, 51.675, -122.615, 2, cover);

    patch(
        [
            [24.37, -127.723],
            [43.011, -128.628],
            [46.197, -126.253],
            [46.311, -121.566],
            [23.732, -120.962],
        ],
        'asphalt',
    );

    path(f, 10.578, -117.38, 20.441, -129.514, 1.182, 2);
    path(f, 20.441, -129.514, 41.146, -142.172, 1.182, 2);
    square(27.944, -112.877, 38.633, -104.847);
    path(f, 31.578, -110.159, 38.222, -110.16, 1.643, 1);
    asphalt(34.637, -104.16, 38.616, -93.158);
    asphalt(32.637, -92.453, 40.973, -76.813);
    square(33.215, -92.74, 38.141, -85.853);

    patch(
        [
            [34.015, -77.704],
            [40.021, -77.731],
            [43.288, -22.315],
            [36.235, -22.219],
        ],
        'asphalt',
    );

    patch([
        [33.527, -76.566],
        [35.387, -76.721],
        [37.423, -29.477],
        [35.285, -29.386],
    ]);

    path(f, 34.641, -76.711, 36.628, -30.579, 1.399, 1);
    entry(1287, 1, 7.226, 99.217);

    pave(f, 44.162, -117.602, 52.603, -19.774, 2, cover);

    for (const [top, bottom] of [
        [-111.719, -93.433],
        [-90.769, -81.712],
        [-79.56, -61.297],
        [-54.923, -34.806],
        [-31.69, -23.48],
    ]) {
        const u = 59.555 + top * 0.033,
            v = 59.555 + bottom * 0.033;

        const x = 45.903 + top * 0.049,
            z = 45.903 + bottom * 0.049;

        patch(
            [
                [x, top],
                [u - 3.78, top],
                [v - 3.78, bottom],
                [z, bottom],
            ],
            'asphalt',
        );

        entry(1272, -1, 65 - bottom, 65 - top);
        entry(1287, -1, 119.251 + top, 119.251 + bottom);
    }

    kerb(
        f,
        eastWalk.slice(1, -1).map(([x, z]) => [x + 0.832, z]),
        1.644,
    );

    // исходное покрытие для посадок и мест на соседних участках
    for (const map of [cityData.plantingCover, roads[1231].vergeCover]) {
        for (const [i, t] of cover) {
            if (!map.has(i)) {
                map.set(i, t);
            }
        }
    }

    roads[1272].vergeCover = cover;
};
