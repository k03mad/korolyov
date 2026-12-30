import {random} from '../../../../../core/planar.js';

// parking lies between the old industrial siding and the northbound carriageway
export const sidingParkingBays = [
    [-142.162, -57.892, 46.533, 56.666, '011101010111010111101010011'],
    [-42.536, 47.947, 46.604, 57.011, '01001000110010001101011101110'],
];

export const sidingDisplays = [
    [102.311, 39.173, 1.355, 0.166, 0.681],
    [152.812, 71.806, 1.254, 2.658, -0.928],
];

export const sidingSigns = [
    [-23.873, 66.892, 1.591, 'tow'],
    [-139.452, 45.994, 0, 'park'],
    [-39.621, 46.057, 0, 'park'],
];

const edge = x => 34.15 - x * 0.008;

export const prepareSidingGardens = (cityData, {estate, lot, entry, block, apron, hedge}) => {
    const {f, tree, plantedBed, railing} = estate(3200, Math.PI);
    const rnd = random(61_483);
    const blue = 0x21_47_77;
    cityData.siding = f;

    for (const id of [1205, 1229]) {
        const r = cityData.plan.roads[id];
        r.treeGaps = [{side: -1, from: 6, to: 291}];

        if (id === 1205) {
            r.treeGaps.push({side: 1, from: 86, to: 213});
        }
    }

    for (const [x, u, z, v] of sidingParkingBays) {
        lot(f, u < 0 ? (x + u) * 0.5 : 6.195, 52.104);
        apron(f, x, z, u, v, -0.044);
        const gap = 7.283;
        railing(x, z, u, z, blue, 1.251, 13);

        for (const a of [x, u]) {
            railing(a, z, a, v, blue, 1.251, 13);
        }

        const fence = (a, b) => railing(a, v, b, v, blue, 1.218, 13);

        if (u < 0) {
            fence(x + gap, u - gap);
        } else {
            fence(x + gap, 12.681);
            fence(20.015, u - 1.833);
        }

        const drives =
            u < 0
                ? [
                      [x, x + gap],
                      [u - gap, u],
                  ]
                : [
                      [x, x + gap],
                      [12.681, 20.015],
                  ];

        for (const [a, b] of drives) {
            entry(1229, -1, a + 156.584, b + 156.584);
            apron(f, a, v - 0.235, b, u < 0 ? 57.681 : 59.142, -0.021);
        }

        for (let i = 0; i < 32; i++) {
            const d = (i + rnd() * 0.836) / 32;
            plantedBed(x + (u - x) * d, z - 1.084 - 0.179 * rnd(), 0.664 + 0.872 * rnd(), i % 3);
        }
    }

    // whitewashed Lombardy poplars follow the fence, leaving gaps at the paths
    for (let i = 0; i < 38; i++) {
        const u = -143.829 + i * 6.01 + 0.858 * rnd();

        if ((u > -65.163 && u < -57.921) || u > 69.011) {
            continue;
        }

        const z = 36.817 - u * 0.008;
        tree(u, z + 0.725 * rnd(), 23.021 + rnd() * 9.417, 10, true);

        if (i % 4 === 0) {
            tree(u + 0.467, 21.069, 9.339 + rnd() * 4.617, 6);
        }

        if (i % 5 !== 0) {
            tree(u - 2.013, z + 1.231, 4.173 + rnd() * 5.934, i % 4);
        }

        if (i % 7 !== 0) {
            plantedBed(u + 2.118, z + 1.88, 0.97 + rnd(), 2);
        }
    }

    for (const [a, b] of [
        [-144.48, -67.734],
        [-55.347, 56.482],
    ]) {
        railing(a, edge(a), b, edge(b), blue, 1.129, 13);
        hedge(f, a, edge(a) + 1.146, b, edge(b) + 1.146, 0.635, 11);
    }

    for (const [x, z, a] of sidingDisplays) {
        block(f, x, z, 0.939, 0.693, 7.235, 'rail', a);
    }

    for (const [x, z] of sidingSigns) {
        block(f, x, z, 0.099, 0.085, 3.271, 'rail');
    }
};

export const placeSidingCars = (cityData, park) => {
    const frame = cityData.siding;

    for (const [x, u, z, , line] of sidingParkingBays) {
        const step = (u - x - 3.871) / line.length;

        for (let i = 0; i < line.length; i++) {
            if (Number(line[i]) === 0) {
                continue;
            }

            const a =
                frame.a +
                (Math.cos(frame.a + i * 1.728) > -0.267 ? 0 : Math.PI) +
                Math.sin(i * 17.532) * 0.078;

            park(
                ...frame.at(x + 1.936 + (i + 0.5) * step, z + 3.46 + 0.266 * Math.cos(i * 13.142)),
                a,
                false,
                -0.031,
                true,
            );
        }
    }
};
