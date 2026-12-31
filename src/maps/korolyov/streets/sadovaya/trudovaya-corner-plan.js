import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {sadovayaSteps} from './brick-row-plan.js';

export const pickupEntrance = {x: 26.794, width: 2.536, run: 2.892, count: 6};
export const bayCentres = [-29.815, 0, 29.815];
export const middleDoors = [-14.548, 10.193];
export const cornerBins = [-3101.825, -1457.516, Math.PI];
export const playLawn = [-3192.6, -1542.12, 1.6835];

export const playItems = [
    ['tower', 0, 0, 6.039, 1.487, 3.546],
    ['sandbox', -1.228, -3.629, 2.38, 2.38, 0.398],
    ['seesaw', 4.655, -3.114, 3.292, 0.689, 0.919],
    ['roundabout', -5.821, 1.364, 2.014, 2.014, 1.071],
];

// the cut-outs in front of no. 4 follow the two bends in the driveway
const forEachRow = (cityData, frame, visit) => {
    const row = (id, x, z, a, step, used) => {
        const b = cityData.architecture[id];
        const f = frame(b.x, b.z, b.a + (id === 2572 ? Math.PI : 0));
        visit(frame(...f.at(x, z), f.a + a), step, used);
    };

    row(2586, 27.866, 19.619, 0.089, 2.657, '11011');
    row(2586, 13.859, 18.391, 0.089, 2.682, '1111');
    row(2586, 1.664, 17.356, 0.087, 2.635, '10110');
    row(2586, -18.751, 16.934, -0.046, 2.614, '11r011');
    row(2586, -29.045, 17.483, -0.047, 2.692, '111');

    row(2572, -22.831, 8.589, 0.005, 2.651, '11110');
    row(2572, -2.083, 8.997, 0.013, 2.721, '11011101');
    row(2572, 20.938, 9.538, -0.032, 2.669, '111011');
    row(2572, -38.548, 20.144, 0.016, 5.697, '111');
    row(2572, -9.443, 20.651, 0.017, 5.737, '11011');
};

// the reserved bay replaces a single parallel car on the drive, keeping the other roads in sequence
export const placeCornerCars = (cityData, park, frame, reservedOnly = false) => {
    forEachRow(cityData, frame, (f, step, used) => {
        const parallel = step > 5;

        for (let i = 0; i < used.length; i++) {
            if (used[i] === '0' || (used[i] === 'r') !== reservedOnly) {
                continue;
            }

            const x = (i + 0.5 - used.length * 0.5) * step;

            park(
                ...f.at(x, 0.109 * Math.sin(i)),
                f.a + (parallel ? Math.PI * 0.5 : 0) + (i % 3 ? 0 : Math.PI) + 0.053 * Math.cos(i),
                false,
                -0.026,
                true,
            );
        }
    });
};

const prepareEvenSide = (cityData, {estate, block, path, glow, apron}, stroll) => {
    const {f, tree, plantedBed} = estate(2586);
    const b = cityData.architecture[2586];
    const v = b.l * 0.5;
    const apronAt = (x, z, u, t) => apron(f, x, z, u, t, -0.024, cityData.plantingCover);

    for (const [i, [x, n, run]] of sadovayaSteps(b).entries()) {
        const end = [9.645, 9.035, 10.23, 11.704][i];
        block(f, x, v + run * 0.5, 2.272, run, n * 0.157);
        glow(f, x, v + 0.827, n * 0.157 + 2.32);
        apronAt(x - 1.185, v - 0.145, x + 1.185, end);
        path(f, x, v + run + 0.132, x, end, 2.36, 1);

        for (const s of [-1, 1]) {
            plantedBed(x + 3.285 * s, v + 0.983, 1.365, 2, 2.978);

            if (i !== 1) {
                tree(x + 4.468 * s, v + 1.583, 10.227 + 2.477 * Math.sin(x), s > 0 ? 0 : 2, true);
            }
        }
    }

    const {x, width, run, count} = pickupEntrance;
    block(f, -x, -v - run * 0.5, width, run, count * 0.163);
    glow(f, -x, -v - 0.839, count * 0.163 + 2.13);
    apronAt(-x - 1.369, -v - run - 0.443, -x + 1.369, -v + 0.139);
    path(f, -x, -v - run - 0.126, -x, -16.972, 2.701, 1);
    // the long paved path is already present in the street survey
    stroll(f, -52.226, -16.609, 42.842, -17.756, 4);
    path(f, -50.744, -16.653, -37.417, 9.148, 1.479, 0);

    for (let i = 0; i < 17; i++) {
        const t = (i - 8) * 4.046;

        if (Math.abs(t + x) > 2.884) {
            plantedBed(t, -12.149, 1.106, 2, 2.591);

            if (i % 3 !== 0) {
                tree(
                    t,
                    -10.751 - 1.645 * Math.sin(i),
                    12.653 + 2.981 * Math.cos(t),
                    i % 4 ? 0 : 2,
                    true,
                );
            }
        }

        if (i % 3 === 0) {
            tree(t, -21.042, 13.661 + 2.694 * Math.sin(t), i % 2 ? 2 : 0, true);
        }

        plantedBed(t - 0.93, -19.982, 0.978, 2, 2.473);
    }

    for (const [u, z] of [
        [-35.112, -9.225],
        [-41.591, -5.843],
        [-48.611, -13.826],
        [-48.026, 3.596],
        [-42.427, 26.856],
        [-38.226, 20.171],
        [-44.343, 11.447],
        [-32.658, 26.347],
        [-26.308, 23.947],
        [-20.171, 22.106],
        [-15.784, 24.315],
        [-3.592, 28.431],
        [4.132, 25.877],
        [22.931, 23.743],
        [31.759, 25.128],
        [-30.213, 21.721],
        [-4.852, 22.582],
        [10.038, 22.347],
        [36.099, 21.886],
        [43.027, -8.294],
    ]) {
        tree(u, z, 12.916 + Math.sin(z) * 2.538, u > 0 ? 0 : 2, true);
    }
};

const prepareRecess = (cityData, {estate, block, glow, apron, path}, stroll) => {
    const {f, tree, plantedBed} = estate(2572, Math.PI);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(-33.892, 4.282, 34.438, 14.74);

    for (const [x, z, s] of [
        [-33.68, 7.991, 1],
        [34.26, 8.018, -1],
    ]) {
        block(f, x + s * 0.624, z, 1.243, 2.176, 0.162);
        block(f, x + s * 2.186, z - 2.332, 4.372, 2.154, 1.254);
        glow(f, x + s * 0.661, z, 2.217);
        path(f, x + s * 2.273, z + 0.056, x + s * 2.273, 14.388, 1.792, 1);
    }

    for (const x of middleDoors) {
        block(f, x + 0.285, 5.134, 2.291, 1.345, 0.298);
        glow(f, x + 0.285, 4.972, 2.415);
        path(f, x + 0.285, 5.956, x + 0.285, 14.639, 2.28, 1);
    }

    for (const x of bayCentres) {
        block(f, x, -10.327, 4.401, 0.721, 15.954);
        block(f, x, -10.966, 2.851, 0.701, 15.954);
    }

    path(f, -55.296, -16.462, 56.119, -18.924, 2.715, 1);
    path(f, -55.292, -16.462, -54.727, -23.628, 2.404, 1);
    path(f, 55.731, -18.916, 55.919, -24.691, 2.487, 1);
    stroll(f, -50.524, -16.567, 53.113, -18.851, 5);

    for (let i = 0; i < 22; i++) {
        const x = (i - 10.5) * 4.141;

        if (i % 3 !== 2 && Math.abs(x) > 4 && Math.abs(Math.abs(x) - 29.815) > 2.17) {
            tree(x, -13.573, 12.632 + 1.852 * Math.sin(i), i % 3 ? 2 : 0, true);
        }

        if (i % 2 !== 0 && Math.abs(x - 1.284) > 4.8) {
            tree(x - 1.284, -21.288 - 0.012 * x, 12.663 + 3.215 * Math.cos(i), i % 3 ? 0 : 2, true);
        }

        plantedBed(x + 0.362, -12.712, 1.348, i % 4 ? 2 : 1, 2.727);

        if (i % 2 === 0) {
            plantedBed(x, -20.938 - 0.018 * x, 1.035, 2, 2.546);
        }
    }

    for (const [x, z] of [
        [-50.2, -4.022],
        [-49.011, 9.184],
        [51.566, 9.592],
        [45.636, -20.596],
        [5.252, 29.551],
        [6.349, 36.838],
        [-2.397, 26.546],
        [-8.203, 24.337],
        [-27.238, 23.593],
        [-31.913, 23.556],
        [-18.056, 26.889],
        [-42.436, 28.146],
        [-12.268, 28.992],
        [-36.41, 26.591],
        [-38.221, 35.836],
        [-12.107, 40.93],
        [10.714, 23.611],
        [14.812, 30.763],
        [35.96, 24.806],
    ]) {
        tree(x, z, 11.31 + 3.281 * Math.cos(z), x > 0 ? 0 : 2, true);
    }
};

export const prepareTrudovayaCorner = (cityData, helpers) => {
    const {frame, estate, block, apron} = helpers;
    const stroll = createPromenadeLayout(cityData, 1955);
    prepareEvenSide(cityData, helpers, stroll);
    prepareRecess(cityData, helpers, stroll);

    forEachRow(cityData, frame, (f, step, used) => {
        const half = step * used.length * 0.5 + 0.186;

        apron(
            f,
            -half,
            step > 5 ? -2.078 : -3.619,
            half,
            step > 5 ? 1.563 : 2.659,
            -0.026,
            cityData.plantingCover,
        );
    });

    const bins = frame(...cornerBins);
    block(bins, 0, 0, 6.674, 2.429, 2.674);
    apron(bins, -3.838, -4.219, 3.838, 1.617, -0.024, cityData.plantingCover);

    const [lawnX, lawnZ, a] = playLawn;
    const lawn = estate({x: lawnX, z: lawnZ, a});

    for (const [, u, v, w, l, h] of playItems) {
        block(lawn.f, u, v, w, l, h, h < 2 ? 'rail' : 'wall');
    }

    lawn.bench(-1.975, -5.933);
    lawn.bench(3.224, 4.221, Math.PI);
    lawn.tree(-7.61, -2.652, 12.081, 0, true);
    lawn.tree(8.574, 1.968, 13.525, 2, true);

    for (const [x, z] of [
        [-11.413, -4.573],
        [-9.648, 3.825],
        [-5.248, 6.419],
        [0.353, 7.452],
        [6.341, 9.512],
        [12.134, 4.817],
        [10.124, -5.941],
        [-12.189, 6.591],
        [-3.526, 13.835],
        [4.479, 16.417],
        [12.368, 14.319],
        [17.182, 11.862],
        [20.453, 3.583],
    ]) {
        lawn.tree(x, z, 11.423 + 2.142 * Math.sin(x), x > 0 ? 0 : 2, true);
        lawn.plantedBed(x - 0.1, z + 0.924, 1.005, 1, 1.487);
    }
};
