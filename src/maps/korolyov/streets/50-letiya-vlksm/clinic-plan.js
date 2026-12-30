import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

// the three stair pairs face the service road, the lower medical wing opens onto the boulevard
export const vlksmEntrancePairs = [-50.163, -0.702, 48.759];
export const vlksmClinicDoors = [-50.735, -28.237];
export const vlksmClinicLights = [-77.11, -67.483, -56.407, -45.287, -35.343, -22.147];

export const vlksmClinicGates = [
    [-57.094, 36.64, -0.101],
    [-21.768, 35.889, 0.051],
];

const garageGrounds = (cityData, {estate, pave, pad, apron, block, glow}) => {
    const {f, tree, plantedBed} = estate(46, Math.PI);
    cityData.plan.roads[930].treeGaps = [{side: 1, from: 58.132, to: 130.437}];
    const align = estate(2827, Math.PI).f;
    const parking = cityData.architecture[2827];

    addBuildingVolumes(parking, align, [
        [-52.202, -5.644, 12.524, 5.644, 10.964],
        [12.52, -5.703, 52.212, 5.703, 6.918],
    ]);

    const door = estate(2846, -Math.PI * 0.5).f;
    block(door, 0, 0.011, 6.862, 10.447, 4.398);
    glow(door, 1.582, 5.531, 3.078, 0xff_d6_9a);
    apron(f, -60.28, 62.814, -52.637, 71.966);
    pave(f, -52.63, 62.155, -8.827, 70.998);
    // the green mesh divides the service parking from the boulevard
    apron(f, -125.689, 63.749, -60.561, 76.776);

    pad(
        f,
        -76.523,
        69.971,
        0.078,
        [true, true, false, true, true, true, false, true, false],
        2.837,
    );

    pad(
        f,
        -108.424,
        70.518,
        0.064,
        [true, true, false, false, true, false, true, false, true, true],
        2.937,
    );

    for (const [x, z, h, k] of [
        [-51.011, 55.716, 9.43, 6],
        [-46.391, 54.541, 10.926, 3],
        [-39.61, 56.817, 11.233, 0],
        [-34.846, 56.257, 8.559, 6],
        [-30.867, 57.542, 9.158, 6],
        [-25.511, 55.346, 13.447, 6],
        [-13.339, 53.819, 7.833, 6],
        [-10.156, 55.838, 11.448, 6],
        [-6.446, 54.991, 13.371, 3],
        [-3.134, 56.274, 7.114, 0],
        [0.626, 54.128, 11.224, 3],
        [8.131, 55.13, 13.644, 6],
        [12.637, 55.447, 10.364, 3],
        [14.44, 53.411, 7.349, 0],
        [19.842, 55.913, 8.952, 3],
        [31.426, 56.82, 7.865, 6],
        [35.738, 54.624, 12.558, 6],
        [47.872, 56.697, 9.173, 3],
        [55.67, 55.777, 7.375, 2],
    ]) {
        tree(x, z, h, k);
    }

    for (let i = 0; i < 24; i++) {
        const u = -14.941 + 2.787 * i;

        if (i === 3 || i % 4 === 0) {
            continue;
        }

        plantedBed(u, 56.443 + Math.sin(u), 1.766 + 0.928 * Math.sin(i), 2);

        if (i % 2 === 1) {
            plantedBed(u + 1.33, 55.631, 1.838 + 0.877 * Math.cos(i), 2);
        }
    }
};

export const prepareVlksmClinicGrounds = (
    cityData,
    {estate, pave, hedge, pad, apron, entry, lot, block, glow},
) => {
    const {PI} = Math;
    garageGrounds(cityData, {estate, pave, pad, apron, block, glow});
    const {f, tree, plantedBed, bench, railing} = estate(46, PI);

    for (const [i, x] of vlksmEntrancePairs.entries()) {
        for (const s of [-1, 1]) {
            const u = x + s * 5.986;
            block(f, u + s * 1.969, -7.973, 5.594, 2.426, 3.682);
            block(f, u, -9.644, 2.247, 1.008, 0.232);
            pave(f, u - 1.42, -14.762, u + 1.42, -7.198);
            glow(f, u, -8.836, 2.734);
            tree(x + s * 2.714, -8.981, 14.883 + 1.492 * i, i === 1 && s > 0 ? 3 : 6);
            tree(x + s * (i === 0 ? 3.773 : 4.378), -12.879, 16.237 + 1.937 * s, 3);
            tree(x + s * 15.163, -9.131, 13.644 - i * 0.618, 0);
            block(f, x + s * 9.559, -9.633, 2.859, 0.487, 0.854, 'rail');
            plantedBed(x + s * 0.638, -7.759, 0.873, 2);

            for (let j = 0; j < 7; j++) {
                plantedBed(
                    x + s * (13.348 + j * 0.782),
                    -7.965 - 0.334 * Math.sin(j),
                    0.876 + 0.206 * Math.cos(j),
                );
            }

            if (i !== 0 || s > 0) {
                tree(x + s * 19.68, -13.471, 11.331 + i * 1.961, 3);
            }
        }

        tree(x - 1.111, -9.463, 16.366 - 0.852 * i, 6);

        if (i === 2) {
            tree(x + 0.494, -14.152, 11.396, 2);
        }

        if (i === 0) {
            continue;
        }

        for (const s of [-1, 1]) {
            const u = x + (s < 0 ? 14.36 : 5.97) * s;
            tree(u, 14.078, 13.586 + i + s, 3);
            tree(u + s * 3.773, 11.234, 15.376 - i * s, 0);

            for (let j = 0; j < 9; j++) {
                plantedBed(
                    u + j * 0.856 * s,
                    9.857 + 0.843 * Math.sin(j),
                    0.928 + 0.27 * Math.cos(j),
                );
            }
        }

        railing(x - 15, 16.43, x + 4.416, 16.149, 0x46_7c_5f, 0.653);
        bench(x + 6.845, 16.53);
        tree(x - 18.238, 26.043, 14.576 - i, 0);
    }

    for (const x of [
        -65.291, -59.318, -45.711, -36.479, -22.798, -4.821, 13.66, 25.484, 39.14, 56.238, 64.876,
    ]) {
        const z = -28.26 + Math.cos(x) * 3.289;
        tree(x, z, 12.11 + 2.149 * Math.cos(0.32 * x), Math.sin(x) > 0.2 ? 6 : 3);
        tree(x + 4.27, z - 4.692, 10.867 + 3.377 * Math.cos(x), 0);
    }

    // reserve the original footprint of the car park. The two gates must both remain driveable
    lot(f, -51.346, 27.688, 1213);
    apron(f, -82.673, 22.819, -18.68, 29.757);
    apron(f, -60.44, 29.451, -54.019, 36.396, -0.051);
    apron(f, -54.126, 29.653, -48.242, 34.718, -0.04);
    apron(f, -60.829, 36.303, -54.806, 44.739, -0.019);
    apron(f, -24.486, 29.668, -18.542, 36.791, -0.042);
    apron(f, -24.264, 36.475, -18.398, 44.723, -0.016);
    entry(930, -1, 68.65, 74.753);
    entry(930, -1, 105.418, 111.314);
    pad(f, -71.176, 31.521, PI, [true, true, true, false, true, false, true], 3.042);
    pad(f, -36.553, 31.363, PI, [true, false, true, false, true, true, true, false], 2.828);

    for (const [x, z, a] of vlksmClinicGates) {
        for (const s of [-1, 1]) {
            const v = x + 2.342 * s;
            block(f, v, z, 0.444, 0.463, 1.134, 'rail', a);
            glow(f, v, z, 0.931, 0xd1_93_49);
        }
    }

    pave(f, -82.131, 17.392, -18.48, 22.985);

    for (const [i, x] of vlksmClinicDoors.entries()) {
        const width = i ? 2.36 : 4.012;
        block(f, x, 20.11, width * 2, 3.52, 0.849);
        glow(f, x, 20.741, 3.641, 0xff_de_9c);
    }

    for (const u of vlksmClinicLights) {
        block(f, u, 22.383, 0.15, 0.15, 3.657, 'rail');
        glow(f, u, 22.76, 3.739, 0xff_e6_ca);
    }

    for (const [a, b] of [
        [-79.296, -72.832],
        [-70.05, -56.238],
        [-44.914, -32.683],
        [-24.895, -21.482],
    ]) {
        hedge(f, a, 20.057, b, 20.057, 0.94, 11);

        for (let i = 0; i < Math.floor(b - a); i++) {
            plantedBed(a + 0.522 + i, 20.876, 0.961 + 0.183 * Math.sin(i), 2);
        }
    }

    for (const [x, z, h, k] of [
        [-70.793, 20.873, 6.53, 3],
        [-40.262, 20.18, 7.263, 0],
        [-23.291, 20.283, 8.665, 3],
        [-80.274, 37.071, 10.413, 0],
        [-71.324, 40.293, 15.847, 6],
        [-64.231, 39.223, 9.811, 2],
        [-49.082, 39.753, 11.569, 3],
        [-36.198, 39.529, 9.842, 0],
        [-30.16, 40.681, 12.19, 3],
        [-13.883, 40.526, 16.52, 3],
        [35.817, 32.66, 12.893, 0],
        [53.976, 39.893, 13.516, 0],
    ]) {
        tree(x, z, h, k);
    }
};
