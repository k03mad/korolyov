import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const gorkogoMarketBuildingSpecs = [
    [5365, [3, 14, 42.966]],
    [5366, [3, 14, 42.966]],
    [5408, [5, 1, 6.53]],
    [5407, [5, 1, 4.209]],
    [5411, [3, 17, 51.984]],
    [5415, [3, 17, 51.984]],
    [5416, [7, 3, 11.548]],
];

// the front face on Gorkogo stops behind the raised loading platform
export const gorkogoMarketEdge = [
    [-90.041, -10.427],
    [81.089, -10.427],
    [84.3, -10.397],
    [87.256, -7.296],
    [89.143, -3.3],
    [89.457, 0.494],
    [88.952, 3.181],
    [87.244, 5.375],
    [84.628, 6.517],
    [78.773, 6.527],
    [78.773, 7.321],
    [-90.041, 7.321],
];

export const getGorkogoMarketOutline = b =>
    gorkogoMarketEdge.flatMap(([x, z]) => [
        (b.x + x * b.c - z * b.s) * 10,
        (b.z + x * b.s + z * b.c) * 10,
    ]);

// the lane behind the bank bends away from the protruding stairwell before entering the arch
export const adjustGorkogoBankLane = links => {
    links[2072][5].splice(4, 2, 2233, 1085, 2251, 1122, 2319, 1129, 2478, 1148);
    links[2072][6] = [0, 3, 7, 10];
    links[2068][5].splice(0, 2, 2251, 1122);
};

const mark = x => 14.778 + 0.004 * x;

export const prepareGorkogoMarketGrounds = (cityData, helpers) => {
    const {estate, block, apron, glow, pad, path, tiles, entry} = helpers;

    const road = estate(5408),
        {f, tree, plantedBed, railing} = road;

    const walk = createPromenadeLayout(cityData, 391_043);

    tiles(
        f,
        [
            [-90.45, 7.23],
            [81.47, 7.23],
            [81.47, mark(81) - 3.393],
            [-90.45, mark(-90) - 3.393],
        ],
        1,
        -0.027,
    );

    apron(f, -95.243, -15.796, -89.859, 11.378);
    apron(f, 77.531, -19.391, 90.324, 11.481);
    apron(f, -89.962, -19.382, 82.362, -10.357);

    for (const [x, w, d] of [
        [-30.526, 19.961, 2.127],
        [15.186, 33.41, 1.773],
        [38.613, 9.738, 1.914],
        [44.036, 3.321, 3.342],
        [65.836, 3.367, 3.374],
    ]) {
        block(f, x, 7.353 + d * 0.5, w, d, 0.938);
    }

    for (const x of [-36.663, -29.184, -23.085, 6.714, 20.746, 32.27, 46.871, 65.797, 81.631]) {
        glow(f, x, 8.27, 4.564, 0xff_e6_c6);
    }

    walk(f, -86.117, 10.974, 75.163, 10.996, 14);
    walk(f, -88.54, -11.213, 72.267, -11.513, 7);
    const court = estate(5407);
    court.railing(-8.438, -5.612, 8.714, -5.585, 0x35_39_34, 0.473);
    court.railing(-9.374, -4.663, -9.41, 4.886, 0x35_39_34, 0.473);

    for (let i = 0; i < 15; i++) {
        court.plantedBed(-8.316 + 1.123 * i, -5.407, 0.83 + (i % 3) * 0.204, i % 2 ? 2 : 1);
    }

    for (const x of [-61.21, -74.7, -85.881]) {
        tree(x, 22.935, 7.379, 0, true);

        for (let i = 0; i < 4; i++) {
            plantedBed(x - 1.339 + i, 21.023, 1.046);
        }
    }

    for (let i = 0; i < 10; i++) {
        plantedBed(-39.278, 24.873 + i * 1.262, 1.294 + (i % 3) * 0.412, 2);
    }

    // the bank's glass wings look over two rows of perpendicular parking
    for (const [x, mask] of [
        [-8.151, '1010111'],
        [17.626, '1110011011'],
        [54.669, '11100011011'],
    ]) {
        const z = mark(x);
        const w = mask.length * 1.362 + 0.614;
        apron(f, x - w, z + 3.121, x + w, z + 11.169);

        pad(
            f,
            x,
            z + 7.343,
            PI,
            Array.from(mask, s => s === '1'),
            2.677,
        );

        entry(2081, -1, 93.17 - x - w, 93.17 - x + w);
    }

    for (const [x, z] of [
        [-21, 31],
        [-8, 27],
        [2, 28],
        [11, 28],
        [23, 28],
        [30, 31],
        [42, 32],
        [50, 32],
        [65, 31],
        [78, 27],
    ]) {
        tree(x, z, 6.111 + (Math.abs(x) % 4), 0);

        for (let i = 0; i < 5; i++) {
            plantedBed(x - 2.161 + i, z - 1.491, 1.363 + (i % 3) * 0.232, 2);
        }
    }

    for (const [x, u] of [
        [-20.137, 31.153],
        [39.9, 69.262],
    ]) {
        path(f, x, 32.524, u, 32.651, 2.431);
        railing(x, 29.638, u, 29.75, 0x42_63_3e, 0.469, 9);
    }

    for (const [id, x, z] of [
        [5411, -34, 73],
        [5415, 77, 77],
    ]) {
        const t = estate(id);

        if (id === 5411) {
            addBuildingVolumes(cityData.architecture[id], t.f, [
                [-39.15, 22.25, 19.91, 36.53, 51.984],
                [26.62, -36.53, 39.16, 11.32, 51.984],
                [19.1, 11.4, 33.46, 22.74, 51.984],
            ]);
        } else {
            addBuildingVolumes(cityData.architecture[id], t.f, [
                [-25.092, 10.752, 10.539, 24.35, 51.984],
                [9.863, -24.352, 25.067, 10.74, 51.984],
                [10.49, 10.735, 18.36, 19.011, 51.984],
            ]);
        }

        for (let j = 0; j < 5; j++) {
            plantedBed(x + j * 1.137, z + 0.51 * Math.sin(j), 1.122, 2);
        }
    }

    for (const [i, x] of [-79, -68, -60, -47, -35, -16, 3, 15, 27, 42, 52, 64].entries()) {
        const z = -25.071 - 0.017 * x;
        tree(x, z, 8.166 + (i % 4) * 1.642, i % 3 ? 0 : 6);

        for (let j = 0; j < 5; j++) {
            plantedBed(x - 2 + j, z - 1.573, 0.921 + (j % 3) * 0.226, 2);
        }
    }

    for (const x of [-68, -46, -22, 13, 35, 59]) {
        pad(
            f,
            x,
            x < 0 ? -13.796 : -15.348,
            PI,
            Array.from('1011', v => v === '1'),
            2.734,
        );
    }
};
