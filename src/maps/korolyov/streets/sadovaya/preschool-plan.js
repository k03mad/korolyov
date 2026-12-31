import {random} from '../../../../core/planar.js';

// on the nursery side the line of precast panels follows the bend of Pavlova
export const sadovayaPreschoolWalls = [
    [-32.21, -59.36, -4.06, -59.923],
    // the service building forms the northern wall beside the parking bay
    [1.613, -60.034, 2.934, -57.558],
    [26.628, -57.187, 34.56, -57.078],
    [34.56, -57.078, 41.917, 16.08],
    [41.917, 16.08, -26.445, 17.503],
    [-26.445, 17.503, -32.21, -59.36],
];

export const sadovayaPreschoolShelters = [
    [-20.994, -42.625, 0.008, 0xe3_9c_4d],
    [-8.37, -54.39, 0.017, 0x53_78_99],
    [25.92, -43.629, 0.061, 0x4c_82_75],
    [26.24, -22.453, 0.002, 0xb0_47_3a],
];

export const sadovayaPreschoolToys = [
    [-14.115, -34.628, 0.522],
    [-11.217, -40.488, 0.821],
    [-23.765, -28.635, 0.631],
    [12.49, -41.761, 2.346],
    [25.815, -33.114, 0.442],
    [19.332, -26.863, 0.182],
];

export const prepareSadovayaPreschoolGarden = ({estate, block, path, glow, pave, hedge}) => {
    const {f, tree, plantedBed, bench, railing} = estate(2591);

    for (const [x, z, u, v] of sadovayaPreschoolWalls) {
        const length = Math.hypot(u - x, v - z);
        const n = Math.ceil(length / 5.114);

        for (let i = 0; i < n; i++) {
            const m = (i + 0.5) / n;

            block(
                f,
                x + (u - x) * m,
                z + (v - z) * m,
                0.168,
                length / n + 0.032,
                1.971,
                'rail',
                Math.atan2(u - x, z - v),
            );
        }
    }

    railing(-4.06, -59.923, 1.613, -60.034, 0x69_75_68, 1.917, 13);

    for (const [x, z, w, d] of [
        [-18.65, -4.383, 2.316, 2.757],
        [18.612, 3.664, 2.305, 2.686],
        [0, -11.208, 2.747, 2.134],
        [-10.898, -11.164, 2.824, 2.146],
        [10.898, -11.164, 2.824, 2.146],
    ]) {
        const h = w > 2.6 ? 0.569 : 2.777;
        block(f, x, z, w, d, h);
        glow(f, x, z, 2.914, 0xff_d7_98);
    }

    block(f, -18.669, 4.323, 1.943, 6.826, 4.326);
    path(f, -1.207, -59.377, -0.071, -19.648, 3.317);
    path(f, -22.485, -4.383, -19.96, -4.383, 1.895);
    path(f, 20.075, 3.664, 23.518, 3.664, 1.862);

    for (const x of [-10.898, 0, 10.898]) {
        path(f, x, -12.446, x, -18.733, 1.871);
    }

    pave(f, -2.477, -64.7, 1.074, -58.553);

    for (const s of [-1, 1]) {
        hedge(f, -0.76 + s * 2.489, -45.706, s * 2.542, -22.109, 0.738, 11);
        hedge(f, s * 3.202, -13.926, s * 7.837, -13.92, 0.881, 11);
        bench(5.43 * s, -15.527, Math.PI);
        bench(9.419 * s, -22.376, 0);
    }

    for (const [x, z, a] of sadovayaPreschoolShelters) {
        block(f, x, z, 7.159, 4.061, 2.72, 'wall', a);
        pave(f, x - 4, z - 2.533, x + 4, z + 2.736);
    }

    for (const [i, [x, z, a]] of sadovayaPreschoolToys.entries()) {
        if (i === 0 || i === 3) {
            block(f, x, z, 6.02, 3.313, 2.98, 'wall', a);
        } else {
            block(f, x, z, 2.876, 0.831, 1.011, 'rail', a);
        }
    }

    const rnd = random(5366);

    for (const [x, z, h, k] of [
        [-32.371, 4.958, 17.627, 6],
        [-29.174, 7.227, 14.754, 0],
        [-27.675, -0.762, 16.263, 3],
        [-26.665, -12.892, 14.626, 0],
        [-25.641, -15.196, 13.421, 0],
        [-33.27, -20.398, 17.993, 6],
        [-36.749, -35.787, 14.719, 3],
        [-23.44, 8.161, 16.787, 2],
        [-15.068, -15.767, 15.567, 6],
        [4.707, -14.346, 12.737, 6],
        [-12.117, 15.127, 9.733, 2],
    ]) {
        tree(x, z, h, k);
    }

    plantedBed(-25.093, -1.296, 1.719, 2);

    for (let i = 0; i < 41; i++) {
        const x = -26 + rnd() * 61,
            z = -55 + rnd() * 34;

        if (Math.abs(x) < 4.4 || (x > 2 && z < -47 && x < 28)) {
            continue;
        }

        tree(x, z, 9.171 + rnd() * 9.92, i % 2 ? 6 : 3);

        if (i % 3 === 0) {
            plantedBed(x - 0.051, z + 0.781, 1.341, i % 4);
        }
    }

    for (let j = 0; j < 20; j++) {
        const x = -23.587 + j * 3.218,
            z = 14.912 + rnd() * 0.746;

        if (j % 2) {
            tree(x, z, 10.123 + rnd() * 7.977, j % 3 === 0 ? 0 : 6);
        }

        if (j % 3) {
            plantedBed(x, z, 0.94 + rnd() * 0.45, 1);
        }
    }
};
