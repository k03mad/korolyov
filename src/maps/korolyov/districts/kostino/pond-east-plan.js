import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {kraftEstateOrigin} from '../../parks/kraft/estate-plan.js';
import {addBuildingVolumes} from '../../streets/prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const dzerzhinskogoBuildingSpecs = [
    [5106, [3, 17, 52.46]],
    [5114, [3, 4, 13.708]],
    [5115, [3, 4, 13.708]],
    [4957, [3, 4, 13.69]],
    [4958, [3, 2, 7.672]],
    [5089, [3, 2, 7.453]],
    [4960, [7, 2, 9.521]],
    [4968, [1, 1, 3.319]],
];

const bakers = [
    [-28.929, 6.51, 43.64, 29.63, 9.403],
    [-31.81, 3.58, -20.71, 10.36, 9.414],
    [-43.649, -13.492, -20.737, 3.59, 9.389],
    [-38.65, -29, -20.738, -13.48, 9.395],
    [-18.739, 3.21, -0.104, 6.53, 7.233],
    [-11.301, 1.19, -0.114, 3.21, 7.237],
    [7.409, -13.49, 30.43, 6.509, 9.399],
    [-10.643, -29.605, 30.468, -13.482, 9.397],
];

export const dzerzhinskogoBrickHouses = [
    [5114, 0, 2],
    [5115, 0, 3],
    [4957, PI, 3],
];

const occupied = s => Array.from(s, d => d === '1');
export const kostinoCommunePosition = [86, 113, 0.043];

export const prepareKostinoPondEast = (
    cityData,
    {estate, tiles, path, apron, glow, pad, block, hedge},
) => {
    const walk = createPromenadeLayout(cityData, 390_371);
    const rnd = random(830_514);
    const {f, tree, plantedBed, railing} = estate(kraftEstateOrigin);

    for (const [id, turn, n] of dzerzhinskogoBrickHouses) {
        const b = cityData.architecture[id];

        const {
            f: F,
            porch,
            tree: estateTree,
            plantedBed: estatePlantedBed,
            bench,
        } = estate(id, turn);

        const l = b.l * 0.5;
        const dx = b.w / n;
        let m;

        if (id === 5114) {
            m = 19.363;
        } else {
            m = id === 5115 ? 19.336 : 19.584;
        }

        path(F, -b.w * 0.5, l + 3.466, b.w * 0.5, l + 3.466, 2.284);

        for (let i = 0; i < n; i++) {
            const u = dx * (i + 0.5 - n * 0.5);
            porch(u, l);
            path(F, u, l + 3.597, u, m, 2.333);
            estateTree(u - 3.98, l + 5.642, 4.427 + rnd() * 3, 0, true);
            bench(u + 4.519, l + 2, 0);

            for (let j = 0; j < 5; j++) {
                estatePlantedBed(u + 4.877 + j * 0.787, l + 0.716, 0.746 + rnd() * 0.154);
            }

            if (i) {
                pad(F, u - dx * 0.5, m - 5.295, 0, occupied(i === 1 ? '0111' : '1010'), 2.642);
            }
        }

        let distance;

        if (id === 5114) {
            distance = 9.002;
        } else {
            distance = id === 5115 ? 9.278 : 8.969;
        }

        for (let j = 0; j < n * 2; j++) {
            const x = dx * 0.5 * (j + 0.5 - n);

            estateTree(
                x,
                -distance + rnd() * 0.346,
                11.17 + rnd() * 2.833,
                id === 5115 && j === 1 ? 6 : 0,
                true,
            );

            for (let k = 0; k < 3; k++) {
                estatePlantedBed(x - 2.905 + k * 1.656, -l - 1.955, 0.786 + rnd() * 0.563, 2);
            }
        }
    }

    const T = estate(5106).f;
    path(T, -23.271, 15.856, 25.713, 16.91, 2.081);

    tiles(
        T,
        [
            [-13.544, 9.284],
            [8.614, 9.29],
            [8.644, 16.758],
            [-13.477, 16.462],
        ],
        'asphalt',
    );

    path(T, -22.875, 13.088, -22.757, -14.079, 1.939);
    apron(T, -24.017, -16.418, 24.361, -10.874);
    pad(T, -11.694, -13.637, PI, occupied('011001100'), 2.746);
    pad(T, 12.673, -13.737, PI, occupied('10101110'), 2.739);
    pad(T, -32.871, -3.681, -PI * 0.5, occupied('011001000'), 2.659);
    block(T, -0.218, 10.988, 7.33, 4.377, 1.34);
    block(T, -7.795, 10.341, 8.852, 1.379, 0.768);
    glow(T, 0, 9.486, 3.382);

    for (const u of [-12.472, 12.463]) {
        block(T, u, 9.621, 10.641, 1.62, 48.617);
    }

    walk(T, -21.831, 15.89, 21.447, 16.815, 2);

    for (const s of [-1, 1]) {
        for (let j = 0; j < 4; j++) {
            plantedBed(77 + s * (14.174 + j * 1.614), 49.783, 1.423, 2);
        }

        tree(77 + s * 16.531, 54.85, 10.985);
    }

    path(f, 93.731, 61.885, 58.471, 60.437, 1.822);
    path(f, 56.779, 67.131, 57.154, 94.146, 1.694);

    for (const id of [512, 513, 514, 519, 521, 373]) {
        cityData.replacedFences.add(id);
    }

    const fence = (ring, tint, h, k) => {
        for (let i = 1; i < ring.length; i++) {
            railing(...ring[i - 1], ...ring[i], tint, h, k);
        }
    };

    fence(
        [
            [72.515, 68.471],
            [71.013, 89.546],
            [59.041, 88.714],
            [60.13, 67.859],
            [72.515, 68.471],
        ],
        0x78_77_77,
        1.784,
        18,
    );

    path(f, 74.986, 77.731, 86.84, 78.175, 3.411);
    path(f, 86.84, 78.175, 93.24, 77.98, 3.63);

    for (const [x, z] of [
        [48.35, 72],
        [46.49, 83.165],
        [52.341, 88.081],
        [74.99, 85.237],
        [81.051, 81.712],
        [85.276, 89.057],
    ]) {
        tree(x, z, 11.74 + rnd() * 4.729);
    }

    // the public path ends at the green metal wall of the former construction office
    fence(
        [
            [46.48, 97.32],
            [99.73, 99.05],
            [126.99, 99.96],
            [124.01, 132.45],
            [118.97, 138.92],
            [44.59, 133.98],
            [46.48, 97.32],
        ],
        0x23_5b_43,
        2.137,
        17,
    );

    for (const [x, u] of [
        [-47.71, -32.62],
        [-27.662, -10.653],
        [-5.043, 10.875],
        [16.117, 34.579],
        [40.914, 44.589],
    ]) {
        railing(x, 130.23 + 0.084 * x, u, 130.23 + 0.084 * u, 0x35_34_34, 1.87, 19);
    }

    for (const [x, z, w, d] of [
        [85.932, 122.453, 64.152, 0.851],
        [77.621, 107.943, 10.344, 0.635],
        [110.216, 114.899, 0.654, 15.318],
        [58.032, 118.016, 0.724, 9.81],
    ]) {
        block(f, x, z, w, d, 4.812, 'wall', 0.043);
    }

    for (let i = 0; i < 14; i++) {
        const u = 49 + i * 5.458;
        tree(u, 99.953 + i * 0.181 + rnd() * 3.137, 12.142 + 6.315 * rnd(), i % 4 ? 0 : 6);
        tree(u, 127.651 + i * 0.341 + rnd() * 4.221, 11.562 + 6.772 * rnd(), i % 5 ? 0 : 6);
        plantedBed(u + 1.141, 132.383 + i * 0.358, 1.032 + rnd());
    }

    for (let j = 0; j < 6; j++) {
        tree(121.814 + rnd(), 102.971 + j * 4.912, 14.499 + rnd() * 3.227);
        tree(51.435 + rnd(), 102.412 + j * 5.152, 13.376 + rnd() * 4.532);
    }

    for (const [id, a] of [
        [5089, PI],
        [4958, 0],
    ]) {
        const b = cityData.architecture[id],
            q = estate(id, a);

        const W = b.w * 0.5;
        const L = b.l * 0.5;
        const F = q.f;
        apron(F, -W - 2.86, -L - 4.306, W + 2.486, -L - 0.235);

        for (const s of [-1, 1]) {
            const x = s * W * 0.473;
            block(F, x, -L - 0.926, 3.131, 1.873, 2.81);
            glow(F, x, -L - 0.854);
            q.tree(s * W * 0.722, -L - 7.578, 12.137);
            q.tree(s * W * 0.961, -L - 8.755, 13.677, 6);
        }

        for (let j = 0; j < 11; j++) {
            q.plantedBed(
                -W + 1.775 + (j * (b.w - 3.44)) / 10,
                L + 1.218,
                0.427 + rnd() * 0.182,
                j % 3 ? 2 : 1,
            );
        }

        if (id === 4958) {
            glow(F, -W + 1.916, L + 1.051, 3.526);

            tiles(
                F,
                [
                    [-W - 3.727, L + 0.464],
                    [-W + 3.249, L - 1.211],
                    [-W + 3.241, L + 3.436],
                    [-W - 4.448, L + 3.513],
                ],
                2,
            );
        }
    }

    for (const [u, v] of [
        [163.234, 23.889],
        [152.814, 23.421],
        [169.06, 22.633],
        [155.041, 35.42],
        [162.817, 34.141],
        [158.191, 79.171],
    ]) {
        tree(u, v, 11.231 + 4.764 * rnd());
    }

    hedge(f, 149.618, 20.541, 165.231, 21.377, 0.714, 11);
    const K = estate(4960).f;
    addBuildingVolumes(cityData.architecture[4960], K, bakers);

    tiles(
        K,
        [
            [-29.562, 29.529],
            [43.99, 29.538],
            [44.619, 36.73],
            [-29.586, 35.734],
        ],
        2,
    );

    tiles(
        K,
        [
            [43.508, 6.693],
            [50.178, 6.742],
            [50.247, 36.296],
            [43.577, 35.98],
        ],
        'asphalt',
    );

    path(K, -29.468, 9.761, -31.657, 31.351, 2.416);

    for (const x of [-19.854, 29.176, 40.13]) {
        glow(K, x, 31.039, 3.669);
    }

    walk(K, -24.88, 33.42, 42.538, 34.421, 3);
};
