import {buildCurvedFrontage} from '../../../../../city/architecture/shopfronts/curved-frontage.js';
import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

export const shipCentreFrontage = buildCurvedFrontage(
    [
        [37.52, 23.7],
        [30.93, 16.35],
        [23.05, 10.12],
        [15.68, 5.88],
        [9.78, 3.35],
        [1.36, 0.81],
        [-36.53, -23.7],
    ],
    [5],
);

export const shipCentreBuildings = [[5418, [5, 3, 13.858]]];

export const prepareShipCentrePlaza = (cityData, helpers) => {
    const {estate, glow, pad, block, apron, tiles, lot} = helpers;

    const square = estate(5418),
        {f: frame} = square;

    const walk = createPromenadeLayout(cityData, 4613);
    lot(frame, 12, -7.85);

    for (const [a, b] of [
        [0, 14],
        [14, 24],
        [24, 43.63],
        [43.63, 62],
        [62, 88.753],
    ]) {
        const point = (d, k) => shipCentreFrontage.at(d, k).slice(0, 2);
        tiles(frame, [point(a, -0.08), point(b, -0.08), point(b, 6.731), point(a, 6.731)], 2);
    }

    apron(frame, -37.554, 23.684, 36.891, 35.696);

    tiles(
        frame,
        [
            [-37.51, -24.122],
            [-36.411, 24.121],
            [-49.163, 28.61],
            [-48.441, -29.618],
        ],
        'asphalt',
    );

    const road = cityData.plan.roads[2065];

    const at = (d, k) => {
        const a = road.at(d, k);
        return frame.local(a.x, a.z);
    };

    for (const [a, b] of [
        [1.68, 36],
        [35.96, 64.4],
        [64.37, 92.982],
        [92.95, 121.251],
    ]) {
        tiles(
            frame,
            [at(a, -7.634), at(a, 17.886), at(b, 17.886), at(b, -7.634)],
            'asphalt',
            -0.019,
        );
    }

    for (const [d, bits] of [
        [14.83, '0010101'],
        [38.42, '11101011101'],
        [65.211, '1101010'],
        [86.38, '1101001'],
    ]) {
        pad(
            frame,
            ...at(d, 6.283),
            0.561,
            Array.from(bits, s => s === '1'),
            2.782,
        );
    }

    pad(
        frame,
        13.191,
        27.583,
        0.012,
        Array.from('1011110011010011', c => c === '1'),
        2.765,
    );

    pad(
        frame,
        ...at(34.918, -6.318),
        0.561 - Math.PI,
        [true, false, true, true, true, false, true],
        2.782,
    );

    for (const [d, z, w, dep, h] of [
        [4.627, 1.767, 2.788, 2.486, 0.826],
        [50.817, 1.389, 26.922, 2.634, 0.839],
        [66.14, 1.926, 2.046, 1.483, 2.721],
        [69.495, 2.299, 2.443, 2.196, 3.197],
        [78.795, 0.709, 9.331, 2.543, 0.736],
    ]) {
        const [x, v, a] = shipCentreFrontage.at(d, z);
        block(frame, x, v, w, dep, h, 'wall', a);
    }

    block(frame, -16.418, 24.638, 15.278, 1.968, 1.366);

    for (const d of [4.163, 14.61, 25.755, 35.12, 45.687, 51.271, 63.386, 71.321, 79.052]) {
        glow(frame, ...shipCentreFrontage.at(d, 1.29).slice(0, 2), 3.715, 0xff_dc_a8);
    }

    for (const x of [-21.35, -5.27, 12.76, 32.241]) {
        glow(frame, x, 24.327, 4.676, 0xe2_ed_ff);
    }

    walk(frame, 25.64, 8.012, 8.81, 0.374, 3);
    walk(frame, 6.354, -4.571, -10.851, -12.616, 3);
    walk(frame, -17.533, -14.362, -29.433, -23.261, 2);
    walk(frame, 33.354, 25.478, 17.128, 25.248, 2);

    for (const [x, z] of [
        [-47.627, 19.812],
        [-46.989, 26.996],
        [-47.671, 32.153],
    ]) {
        square.tree(x, z, 11.771, 1, true);

        for (let i = 0; i < 4; i++) {
            square.plantedBed(x - 0.718 + i * 0.563, z + 0.821, 0.987, 2);
        }
    }
};
