import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const officeEdge = 1.4394808878;
export const NESTERENKO_OFFICE_DEPTH = 18.962;
export const NESTERENKO_OFFICE_WIDTH = 37.422;
const entrance = NESTERENKO_OFFICE_DEPTH * 0.5;
export const NESTERENKO_MAIN_GATE = 10.032;

const parkingLine = [
    19.626, 25.342, 31.477, 37.044, 43.334, 49.294, 77.337, 84.749, 90.746, 96.477,
];

export const getNesterenkoOfficeOutline = () => {
    const s = Math.sin(officeEdge);
    const c = Math.cos(officeEdge);

    return [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
    ].flatMap(([u, v]) => {
        const a = NESTERENKO_OFFICE_WIDTH * u * 0.5,
            b = 1.816 + v * entrance;

        return [(-612.05 + c * a - s * b) * 10, (-1748.25 + s * a + c * b) * 10];
    });
};

export const prepareNesterenkoOfficeYard = (
    cityData,
    {estate, tiles, path, entry, block, glow},
) => {
    const {f: frame, tree, plantedBed, railing} = estate(5751);
    const road = cityData.plan.roads[1206];

    const at = (d, k) => {
        const p = road.at(d, -k);
        return frame.local(p.x, p.z);
    };

    for (const [a, b] of [
        [15.1, 54.823],
        [70.27, 99.635],
    ]) {
        tiles(frame, [at(a, 6.886), at(b, 6.886), at(b, 3.911), at(a, 3.911)], 'asphalt', -0.042);
        entry(road.id, -1, a, b);
        path(frame, ...at(a, 7.976), ...at(b, 7.976), 1.983, 1);
    }

    const route = createPromenadeLayout(cityData, 575_125);
    route(frame, -24.18, 15.123, 19.512, 15.043, 5);
    route(frame, 20.56, 13.082, 20.362, -13.603, 3);

    for (const [x, z, r, d] of [
        [-21.431, 9.613, -21.409, 13.873],
        [-21.409, 13.873, -19.694, 14.279],
        [-19.694, 14.279, NESTERENKO_MAIN_GATE - 1.098, 14.219],
        [NESTERENKO_MAIN_GATE + 1.183, 14.219, 18.434, 14.132],
        [18.434, 14.132, 19.361, 12.737],
        [19.361, 12.737, 19.393, 9.245],
        [-19.732, 9.634, -19.753, -7.494],
    ]) {
        railing(x, z, r, d, 0x76_51_3b, 1.968, 10);
    }

    for (let i = 0; i < 36; i++) {
        const x = -19.568 + i * 1.081;

        if (Math.abs(x - NESTERENKO_MAIN_GATE) > 1.427) {
            plantedBed(x, 13.492, 0.367 + 0.221 * Math.cos(x * 1.674), i % 4 ? 1 : 2, 0.77);
        }
    }

    for (const [x, z, h, k] of [
        [-16.352, 11.858, 15.72, 0],
        [-13.993, 11.883, 6.464, 4],
        [-8.976, 11.173, 10.795, 4],
        [-5.673, 11.817, 11.49, 4],
        [-2.639, 11.163, 11.216, 4],
        [0.852, 11.217, 10.416, 4],
        [4.042, 11.741, 8.52, 4],
        [7.409, 11.621, 7.283, 4],
        [12.592, 11.573, 6.317, 4],
        [16.129, 11.264, 15.972, 0],
        [18.393, 10.048, 9.025, 2],
        [-29.075, 12.059, 13.363, 0],
        [-25.157, 10.384, 11.991, 1],
    ]) {
        tree(x, z, h, k, true);
    }

    block(frame, NESTERENKO_MAIN_GATE, 10.575, 3.498, 2.112, 0.694);
    glow(frame, NESTERENKO_MAIN_GATE, 10.178, 3.689);
    block(frame, 19.588, 1.376, 1.858, 10.716, 0.896);

    for (const z of [-3.519, 1.308, 6.271]) {
        block(frame, 20.317, z, 0.169, 0.164, 3.476, 'pole');
    }

    glow(frame, 19.267, 1.442, 3.509);

    tiles(
        frame,
        [
            [NESTERENKO_MAIN_GATE - 1.426, 9.218],
            [NESTERENKO_MAIN_GATE + 1.367, 9.217],
            [NESTERENKO_MAIN_GATE + 1.275, 15.269],
            [NESTERENKO_MAIN_GATE - 1.319, 15.261],
        ],
        2,
        -0.028,
    );

    tiles(
        frame,
        [
            [18.518, -10.141],
            [21.281, -10.144],
            [21.187, 15.627],
            [18.619, 15.564],
        ],
        1,
        -0.027,
    );

    // mature trees on both sides of the long enclosure along the Fryazino branch
    for (const [x, z, h] of [
        [13.281, -13.477, 16.897],
        [5.476, -15.983, 13.286],
        [31.726, -14.921, 12.827],
        [-24.746, -11.133, 18.994],
        [-30.136, -7.366, 15.131],
        [34.934, -9.984, 14.137],
    ]) {
        tree(x, z, h, h > 15 ? 0 : 2, true);
    }

    for (let i = 0; i < 26; i++) {
        const x = -112.538 + 8.321 * i,
            z = -17.33 + Math.sin(i * 2.293) * 1.129;

        if (x > -24.884 && x < 31.931) {
            continue;
        }

        tree(x, z, 12.991 + 2.986 * Math.sin(i * 5.61), i % 3 === 0 ? 2 : 0, true);
        tree(x + 4.933, z - 0.493, 11.97 + 2.417 * Math.cos(i), i % 5 === 3 ? 1 : 2, true);
    }
};

export const placeNesterenkoOfficeCars = (cityData, park) => {
    const road = cityData.plan.roads[1206];

    for (const [i, d] of parkingLine.entries()) {
        const p = road.at(d, -5.772 + 0.071 * Math.sin(i));
        park(p.x, p.z, p.a + (i % 4 ? Math.PI : 0) + 0.036 * Math.cos(i * 2), false, -0.041, true);
    }
};
