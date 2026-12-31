import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {preparePlayground} from './playground-plan.js';

export const vent = [9.474, 19.329];
export const police = 0.317;
export const court = 16.749;
export const library = 2.891;
export const clinic = 2.925;

export const stairs = [
    {edge: 1, x: 1.923, n: 1, depth: 0.377},
    {edge: 7, x: 0, n: 2, depth: 1.304},
    {edge: 5, x: -1.375, n: 3, depth: 1.119},
];

export const grabinaStairs = [
    {edge: 3, x: 2.733, n: 1, depth: 0.862},
    {edge: 1, x: 0, n: 2, depth: 0.927},
    {edge: 7, x: -2.781, n: 3, depth: 0.772},
];

// the two blocks open north, but the road passes much closer to the wings of no. 2
const prepareDoors = ({architecture}, {frame, block, glow}, id, doors) => {
    for (const {edge, x, depth} of doors) {
        const f = getCourtyardEdgeFrame(frame, architecture[id], edge);
        block(f, x, depth * 0.5, 2.117, depth, 0.158);
        glow(f, x - 0.887, 0.318, 2.057);
    }
};

const prepareTrudovaya2 = (cityData, helpers) => {
    const {estate, block, apron, hedge, path, entry} = helpers;
    const {f, tree, plantedBed} = estate(2590);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    prepareDoors(cityData, helpers, 2590, stairs);

    pave(-22.819, -13.503, 21.518, -5.079);
    pave(-33.713, -13.553, -22.763, -9.616);
    pave(21.442, -11.987, 33.552, -9.693);
    entry(579, 1, 41.428, 86.61);
    path(f, -0.691, -6.788, -0.691, -11.467, 2.323, 1);
    block(f, ...vent, 1.256, 1.267, 1.559);

    for (const x of [-4.871, 3.376]) {
        plantedBed(x, -6.119, 0.37, 2, 2.922);
    }

    hedge(f, -31.103, 25.366, -20.214, 25.656, 0.764);
    path(f, -18.201, 24.299, -17.073, 26.79, 1.182, 1);
    hedge(f, -16.338, 25.744, 0.119, 26.091, 0.764);
    hedge(f, -31.103, 25.366, -31.835, 23.114, 0.757);
    path(f, -37.278, 22.174, -26.441, 19.936, 1.182, 1);
    path(f, -26.441, 19.936, -18.201, 24.299, 1.182, 1);

    for (const [x, z, h, k] of [
        [-13.341, 13.512, 15.592, 0],
        [-8.574, 11.925, 12.493, 2],
        [22.161, 12.795, 8.478, 0],
        [32.422, 16.015, 7.901, 2],
        [-29.363, 11.947, 5.627, 0],
    ]) {
        tree(x, z, h, k);
    }

    for (const [x, z, h] of [
        [1.141, 13.197, 2.134],
        [2.591, 13.989, 2.789],
        [8.013, 11.941, 3.31],
        [9.235, 13.378, 2.32],
        [27.499, 13.831, 2.133],
        [-24.211, 14.428, 1.896],
    ]) {
        plantedBed(x, z, h, 2);
    }
};

const prepareGrabina1 = (cityData, helpers) => {
    const {estate, frame, block, apron, path, glow, hedge, entry} = helpers;
    const {f, tree, plantedBed} = estate(2277);
    const house = cityData.architecture[2277];
    const edge = i => getCourtyardEdgeFrame(frame, house, i);
    prepareDoors(cityData, helpers, 2277, grabinaStairs);

    const north = edge(1);
    const east = edge(4);
    block(north, library, 1.537, 1.837, 3.074, 0.951);
    glow(north, library, 0.589, 3.057);
    block(edge(2), clinic, 0.967, 1.882, 1.945, 2.527);
    glow(edge(2), clinic, 1.426, 2.626);
    block(east, 2.315, 0.901, 4.099, 1.834, 1.299);
    const yard = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    yard(-21.853, -14.079, 21.843, -0.947);
    yard(-35.482, -14.83, -21.792, -8.301);
    yard(21.769, -14.132, 35.305, -9.867);
    yard(-12.642, -25.695, 9.016, -18.619);
    cityData.plan.roads[575].vergeCover = cityData.plantingCover;
    cityData.plan.roads[575].treeGaps = [{side: -1, from: 44.75, to: 99.36}];
    entry(575, 1, 0, 42.648);
    entry(575, -1, 8.171, 29.904);
    path(north, library, 3.209, library, 12.453, 2.039, 1);
    path(north, 0, 1.111, 0, 12.455, 1.607, 1);
    path(edge(2), clinic, 2.043, clinic, 6.111, 1.743, 1);

    const south = edge(5);

    for (const x of [police, court]) {
        block(south, x, 1.224, 3.454, 2.452, 2.91);
        glow(south, x, 1.061, 2.734);
        path(south, x, 2.525, x, x === court ? 6.746 : 6.408, 3.258, 1);
    }

    block(south, court - 2.214, 2.047, 0.911, 4.112, 0.797);
    path(south, court - 2.214, 4.193, court - 2.219, 6.61, 1.168, 1);

    for (const [x, u] of [
        [-35.84, -2.235],
        [2.776, 13.296],
        [19.782, 33.927],
    ]) {
        hedge(f, x, 14.416 + x * 0.018, u, 14.416 + u * 0.018, 1.261);
    }

    for (const [x, z, h, k] of [
        [-28.966, 12.638, 12.463, 0],
        [-21.669, 12.092, 10.36, 2],
        [-13.047, 13.693, 9.675, 0],
        [-4.236, 18.614, 12.884, 2],
        [5.993, 13.661, 10.79, 0],
        [11.552, 19.262, 13.617, 0],
        [21.411, 13.982, 11.434, 2],
        [32.477, 12.721, 10.498, 0],
        [40.381, 4.942, 13.919, 0],
    ]) {
        tree(x, z, h, k);
    }

    for (const x of [-30.78, -17.438, -10.07, -5.911, 4.247, 8.479, 12.468, 22.397, 30.366]) {
        plantedBed(x, 12.303 + Math.sin(x), 1.679 + 0.316 * Math.cos(x), 2);
    }
};

export const placeTrudovayaCars = ({architecture}, park, frame, replaceKerb = false) => {
    const row = (id, x, z, step, pattern, turn = 0) => {
        const b = architecture[id];
        const f = frame(b.x, b.z, b.a);

        for (let i = 0; i < pattern.length; i++) {
            if (pattern[i] === '0') {
                continue;
            }

            const u = x + i * step;
            const a = f.a + turn + Math.sin(u) * 0.065 + (i % 3 === 0 ? Math.PI : 0);
            park(...f.at(u, z + Math.cos(u) * 0.075), a, false, -0.023, true);
        }
    };

    if (replaceKerb) {
        row(2277, 12.437, -5.223, 2.787, '1');
        return;
    }

    row(2590, -20.264, -8.681, 2.848, '110111', 0.092);
    row(2590, 6.125, -8.282, 2.659, '111011', 0.037);
    row(2277, -19.589, -5.081, 2.696, '111011');
    row(2277, 4.076, -5.223, 2.787, '111');
    row(2277, -10.663, -22.118, 2.655, '11011101', -0.053);
    row(2277, -32.998, -11.36, 5.189, '1', Math.PI * 0.5);
};

export const prepareTrudovayaHouses = (cityData, helpers) => {
    preparePlayground(cityData, helpers);
    prepareTrudovaya2(cityData, helpers);
    prepareGrabina1(cityData, helpers);
};
