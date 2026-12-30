import {
    centralParkOrigin,
    createCentralParkFrame,
    centralParkVerandaPosition,
    centralParkPergolas,
    centralParkTableTennisPosition,
    centralParkChessPosition,
    centralParkBoxingPosition,
    centralParkSportsNets,
    centralParkBasketballHoop,
    centralParkFairyGladePosition,
} from '../layout.js';

const {PI} = Math,
    sides = [-1, 1];

export const centralParkWestLights = [
    [-175.026, -109.623, 0.082],
    [-155.113, -101.28, PI],
    [-129.785, -100.932, PI],
    [-104.705, -100.582, PI],
    [-154.252, -122.513, 0],
    [-127.688, -122.716, 0],
    [-104.578, -122.628, 0],
    [-83.293, -122.554, 0],
    [-162.061, -84.946, PI * 0.5],
    [-160.128, -67.262, PI * 0.5],
    [-161.024, -48.622, PI * 0.5],
    [-171.667, -34.083, PI * 0.5],
    [-173.356, -20.879, 0],
    [-151.341, -20.926, 0],
    [-129.793, -20.336, 0],
    [-102.195, -20.772, 0],
    [-82.61, -21.361, 0],
    [-60.813, -21.143, 0],
    [-38.112, -20.739, 0],
    [-95.243, -34.521, PI * 0.5],
    [-94.591, -62.412, PI * 0.5],
    [-97.645, -88.853, PI * 0.5],
    [-145.738, -85.15, PI],
    [-122.892, -79.704, PI],
    [-113.781, -75.89, 0],
    [-84.233, -53.946, 0],
    [-63.89, -49.159, 0],
    [-41.858, -66.428, PI * 0.5],
    [-43.325, -81.212, PI * 0.5],
    [-84.203, -137.663, 0],
    [-62.336, -146.81, 0],
    [-33.467, -149.63, 0],
    [-203.727, -18.512, PI],
    [-214.144, -85.328, 0.017],
    [-191.086, -74.913, 0.037],
    [-216.544, -45.383, 3.051],
    [-238.118, -39.096, 0.082],
];

const choirPlaza = ({estate, tiles, glow, block}, walk) => {
    const {f, tree, plantedBed} = estate(centralParkOrigin);

    const patch = (x, z, u, v, k = 6, h = -0.017) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    patch(-267.113, -124.413, -213.482, -102.819);
    patch(-267.14, -102.819, -239.474, -97.286);
    patch(-267.143, -97.297, -263.24, -82.63);

    for (let i = 0; i < 10; i++) {
        const x = -266.568 + 5.413 * i;
        patch(x, -123.977, x + 2.617, i <= 4 ? -97.301 : -102.895, 5, 0.008);
    }

    block(f, -232.031, -105.352, 15.48, 4.822, 0.932, 'rail');
    block(f, -244.922, -98.577, 16.545, 2.117, 0.931, 'rail');
    block(f, -252.441, -99.264, 5.649, 4.101, 0.936, 'rail');

    for (const x of [-237.843, -232.619, -227.15]) {
        glow(f, x, -105.353, 3.853, 0xff_d6_97);
    }

    glow(f, -252.736, -98.861, 3.636);

    for (const z of [-97.583, -92.672, -87.577, -82.594, -77.428]) {
        tree(-266.23, z, 16.361 + Math.cos(z) * 2.281, 7, true);
        plantedBed(-265.858, z - 2.441, 1.31, 2);
    }

    walk(f, -259.461, -107.118, -244.114, -106.916, 2);
    walk(f, -221.832, -120.623, -222.194, -106.588, 1);
    walk(f, -279.037, -115.234, -241.871, -115.081, 3);
};

const restaurantYard = ({estate, tiles, glow, block, path, hedge}, walk) => {
    const {f, tree, plantedBed} = estate(centralParkOrigin);
    const {f: cafe} = estate(2093, PI);

    const tile = (x, z, u, v, k = 2, h = -0.017) =>
        tiles(
            cafe,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    tile(-12.494, -10.751, 16.521, -8.818);
    tile(11.199, -8.818, 16.524, 5.167);
    tile(2.121, 5.167, 16.524, 13.726);
    tile(16.524, -8.832, 21.498, 9.108, 4);
    tile(20.972, -10.473, 22.228, 7.137, 3);
    block(cafe, 6.852, 8.981, 8.274, 7.517, 3.847);
    block(cafe, 11.548, 9.064, 1.199, 2.874, 0.433, 'rail');
    block(cafe, 12.899, 3.184, 3.067, 3.046, 0.586, 'rail');
    glow(cafe, 12.728, 3.361, 3.114, 0xff_cc_89);
    glow(cafe, 13.319, -5.284, 3.212);

    for (const x of [4.464, 9.372]) {
        glow(cafe, x, 9.069, 3.426, 0xff_da_ae);
    }

    for (let i = 0; i < 5; i++) {
        const z = -70.883 + i * 4.137;

        if (i === 4 || i === 3) {
            continue;
        }

        tree(-169.865 + 0.241 * Math.sin(z), z, 17.386 + 2.141 * Math.sin(i), i % 3 ? 7 : 0, true);
        plantedBed(-170.116, z + 1.336, 1.134, 2);
    }

    path(f, -163.438, -55.127, -169.926, -54.396, 2.733);
    path(f, -171.173, -47.991, -166.054, -46.917, 2.233);
    path(f, -163.187, -69.086, -211.264, -72.751, 2.414);
    path(f, -211.067, -102.538, -211.268, -72.867, 2.273);
    path(f, -211.261, -72.84, -211.638, -40.611, 2.244);
    path(f, -211.638, -40.611, -204.567, -39.522, 2.244);
    path(f, -204.567, -39.522, -204.315, -22.261, 2.17);
    path(f, -204.315, -22.261, -201.024, -18.393, 2.238);
    path(f, -211.451, -41.174, -176.813, -37.675, 1.946);
    path(f, -211.638, -40.611, -260.645, -40.459, 2.189);
    path(f, -248.108, 0.071, -260.536, 0.062, 1.707);
    path(f, -260.536, 0.062, -260.645, -40.459, 1.967);
    path(f, -260.645, -40.459, -249.41, -46.034, 2.242);
    path(f, -249.41, -46.034, -249.532, -70.18, 2.529);
    path(f, -249.422, -70.263, -263.142, -70.385, 2.517);
    path(f, -237.094, -44.678, -212.313, -43.004, 2.443);
    hedge(f, -202.921, -66.79, -203.38, -45.262, 0.762, 11);

    for (let i = 0; i < 5; i++) {
        tree(
            -200.369 + 0.331 * Math.sin(i),
            -67.523 + 5.226 * i,
            12.309 + 2.136 * Math.cos(i),
            i % 2 ? 7 : 6,
            true,
        );

        plantedBed(-199.69, -65.144 + 4.951 * i, 1.228);
    }

    walk(f, -189.122, -71.047, -168.496, -69.653, 2);
    walk(f, -211.222, -59.211, -211.408, -44.123, 1);
    const {f: house} = estate(2092, PI * 0.5);

    for (const s of sides) {
        hedge(house, 7.244 * s, -7.589, 7.223 * s, 7.596, 1.436, 11);
    }

    for (const x of [-201.895, -183.173]) {
        for (const z of [-14.632, -8.561, -3.961]) {
            tree(x, z, 14.618 + 2.061 * Math.cos(z), 0, true);
        }
    }
};

const ballGames = ({frame, estate, block, glow, tiles, path}, walk) => {
    const {f, tree, plantedBed, bench} = estate(centralParkOrigin);

    const patch = (g, x, z, u, v, k = 2, h = -0.017) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    const shed = createCentralParkFrame(frame, ...centralParkVerandaPosition);
    patch(shed, -14.225, 11.874, 14.446, 21.991);
    patch(shed, -3.115, 21.86, 3.198, 31.298);
    patch(f, -134.856, -93.691, -130.534, -86.831, 3);
    path(f, -132.367, -88.17, -131.417, -104.036, 2.587);
    path(f, -130.948, -77.719, -117.731, -77.667, 3.117);
    block(shed, 0, 16.188, 12.23, 2.806, 0.823);

    for (const x of [-5.072, 5.072]) {
        glow(shed, x, 14.598, 4.917, 0xc0_e1_ff);
        glow(shed, x, -9.327, 4.781, 0xff_c2_8e);
    }

    walk(f, -132.281, -95.639, -131.341, -76.441, 3);

    for (const item of centralParkPergolas) {
        const g = createCentralParkFrame(frame, ...item);
        patch(g, -3.699, -3.598, 3.699, 3.598, 4);
        glow(g, 0.164, 0.143, 2.297);
        block(g, 0, 0, 4.951, 4.994, 2.787, 'rail');
    }

    path(f, -141.973, -28.973, -142.17, -18.503, 2.261);
    path(f, -138.354, -32.417, -112.512, -31.894, 2.339);
    path(f, -105.767, -31.221, -98.333, -31.779, 2.188);
    const chess = createCentralParkFrame(frame, ...centralParkChessPosition);
    patch(chess, -5.417, -5.246, 5.395, 5.271, 4);
    block(chess, 0, 0, 4.617, 4.467, 0.646, 'rail');

    for (const s of sides) {
        for (const d of sides) {
            const x = -108.884 + s * 2.569;
            bench(x, -31.667 + d * 4.145, d > 0 ? PI : 0);
        }
    }

    for (const point of centralParkSportsNets) {
        const g = createCentralParkFrame(frame, ...point);
        const r = point[3];
        patch(g, -r - 0.859, -5.276, r + 0.859, 5.251, 'earth');
        block(g, 0, 0, 2 * r, 0.146, point[4], 'rail');
    }

    const hoop = createCentralParkFrame(frame, ...centralParkBasketballHoop);
    patch(hoop, -3.683, -0.979, 3.682, 7.445, 'earth');
    block(hoop, 0, 0, 0.222, 0.225, 3.518, 'rail');
    const tt = createCentralParkFrame(frame, ...centralParkTableTennisPosition);
    patch(tt, -4.943, -5.079, 4.64, 4.994, 3);
    patch(f, -155.487, -18.381, -152.713, -8.041, 2);
    block(tt, 0, 0, 1.557, 2.814, 0.791, 'rail');
    const box = createCentralParkFrame(frame, ...centralParkBoxingPosition);
    patch(box, -5.131, -3.714, 5.219, 3.596, 'earth');
    block(box, -0.017, 0, 6.774, 0.324, 3.161, 'rail');
    patch(f, -98.469, -18.064, -96.191, -6.871, 2);

    for (const [x, z] of [
        [-144.863, -79.967],
        [-151.842, -81.163],
        [-154.084, -72.963],
        [-109.471, -54.817],
        [-112.524, -50.187],
        [-108.66, -42.641],
        [-114.951, -42.868],
        [-142.449, -42.336],
        [-148.02, -43.467],
        [-154.592, -43.039],
        [-155.075, -27.085],
        [-136.173, -27.353],
        [-129.15, -28.874],
        [-114.563, -23.667],
        [-118.763, -35.403],
        [-151.031, -29.811],
        [-153.401, -82.193],
        [-111.39, -85.786],
        [-121.331, -88.987],
    ]) {
        tree(x, z, 18.729 + 2.162 * Math.cos(x), Math.abs(z) % 4 < 1 ? 6 : 1, true);
        plantedBed(x + 1.215, z + 0.44, 1.521);
    }
};

const privateLot = ({estate, pad, lot, apron, glow}) => {
    const {f, railing} = estate(centralParkOrigin);
    lot(f, -232.238, -19.831);
    apron(f, -257.57, -37.055, -206.989, -2.564, -0.031);

    const row = (x, z, a, str) =>
        pad(
            f,
            x,
            z,
            a,
            Array.from(str, c => c === '1'),
            2.86,
        );

    row(-232.269, -33.55, -0.003, '1011010001011011');
    row(-226.584, -22.458, PI - 0.003, '101010010101');
    row(-226.536, -16.441, -0.003, '011110100101');
    row(-226.442, -6.069, PI - 0.003, '110011101011');
    row(-254.284, -14.428, -PI * 0.5, '011101');

    for (const [x, z, u, v] of [
        [-257.61, -37, -257.49, -2.51],
        [-257.49, -2.51, -250.59, -2.537],
        [-245.589, -2.56, -206.89, -2.7],
        [-206.89, -2.7, -207.01, -37.2],
        [-207.01, -37.2, -257.61, -37],
    ]) {
        railing(x, z, u, v, 0x43_49_45, 1.641, 18);
    }

    for (const x of [-246.348, -220.812]) {
        glow(f, x, -3.17, 4.383);
    }
};

const fairyTale = ({frame, estate, block, path, tiles, hedge, glow}, walk) => {
    const g = createCentralParkFrame(frame, ...centralParkFairyGladePosition);
    const {f, tree, plantedBed, bench} = estate(g);

    const tile = (x, z, u, v) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            'earth',
        );

    tile(-11.97, -7.422, -3.36, 0.129);
    tile(4.745, -6.81, 10.899, 0.218);
    tile(-3.599, -4.556, 4.777, 0.43);
    path(f, -26.85, 3.126, -13.343, 0.384, 2.214);
    path(f, -13.343, 0.384, 13.493, 0.229, 2.235);
    path(f, 13.493, 0.229, 26.832, -2.613, 2.125);
    path(f, -0.461, 0.273, -1.842, 34.583, 2.278);
    walk(f, -13.341, 0.364, 16.474, -0.307, 2);
    block(g, -8.622, -4.817, 1.595, 1.327, 2.518, 'rail');
    block(g, -6.393, -4.213, 1.013, 0.699, 1.423, 'rail');
    block(g, 7.672, -4.216, 0.948, 0.761, 1.304, 'rail');
    glow(g, -8.602, -3.514, 2.153, 0xff_cb_70);

    for (const [x, z, u, v] of [
        [-13.731, -8.653, -3.652, -8.797],
        [-3.652, -8.797, 3.81, -7.476],
        [3.81, -7.476, 12.875, -7.823],
        [-15.139, 4.117, -3.988, 4.253],
        [3.25, 4.327, 13.061, 4.762],
    ]) {
        hedge(g, x, z, u, v, 0.857, 11);
    }

    for (const s of sides) {
        bench(s * 10.119, 2.987, PI);

        for (let i = 0; i < 5; i++) {
            const x = s * (4.226 + 3.683 * i),
                z = 5.91 + 1.151 * Math.sin(x);

            tree(x, z, 19.914 + 3.082 * Math.cos(x), i % 2 ? 7 : 0, true);
            plantedBed(x + 0.977, z + 0.372, 1.534);

            tree(
                x * 0.913,
                -11.943 + Math.cos(i) * 2.427,
                15.528 + 2.722 * Math.sin(x),
                i % 3 ? 0 : 6,
                true,
            );

            plantedBed(x * 0.93, -9.821 + 0.712 * Math.sin(x), 1.319);
        }
    }
};

export const prepareCentralParkWest = (parts, walk) => {
    const {estate, block, glow, hedge} = parts;
    const {f, tree, bench, plantedBed} = estate(centralParkOrigin);
    privateLot(parts);
    choirPlaza(parts, walk);
    restaurantYard(parts, walk);
    ballGames(parts, walk);
    fairyTale(parts, walk);

    for (const [x, z] of centralParkWestLights) {
        block(f, x, z, 0.217, 0.227, 4.887, 'rail');
        glow(f, x, z, 4.674);
    }

    for (const z of [-101.178, -122.047]) {
        for (let i = 0; i < 9; i++) {
            const x = -149.235 + i * 11.431;

            if (i === 0 && z > -103) {
                continue;
            }

            if (Math.abs(x + 102) < 4 || (Math.abs(x + 88) < 4 && z < -110)) {
                continue;
            }

            bench(x, z, z > -110 ? PI : 0);

            for (const s of sides) {
                const u = x + 3.066 * s,
                    v = z + (z < -110 ? -1 : 1) * 1.989;

                tree(u, v, 19.396 + 3.147 * Math.sin(x), i % 4 ? 7 : 0);
                plantedBed(u + 0.144, v, 1.282);
            }
        }
    }

    for (const x of [
        -158.424, -148.971, -138.226, -122.819, -113.228, -106.774, -89.066, -77.432, -66.321,
        -47.232,
    ]) {
        bench(x, -15.273, PI);
        tree(x - 2.913, -13.216, 15.263 + 3.461 * Math.cos(x), x % 2 < -1 ? 6 : 7);
        tree(x + 3.267, -23.114, 14.593 + 3.025 * Math.cos(x), 0);
    }

    for (const x of [
        -241.426, -222.726, -203.995, -178.133, -166.187, -128.537, -109.429, -89.141, -72.49,
        -59.176, -40.762,
    ]) {
        hedge(f, x, -0.319, x + 6.114, -0.303, 0.808, 11);

        for (let i = 0; i < 2; i++) {
            const u = x + i * 5.841;
            tree(u, -2.116, 16.992 + Math.sin(x) * 3.215, i ? 0 : 7);
        }
    }

    walk(f, -157.321, -18.119, -98.227, -18.108, 3);
    walk(f, -97.123, -18.072, -14.34, -17.949, 4);
    walk(f, -99.13, -59.233, -98.299, -23.121, 2);
    walk(f, -159.813, -104.513, -104.316, -103.587, 3);
    walk(f, -102.117, -119.208, -162.416, -118.845, 3);
    walk(f, -163.318, -51.706, -163.313, -83.582, 2);
    walk(f, -83.098, -138.716, -49.295, -142.923, 2);
};
