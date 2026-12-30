import {random} from '../../../../core/planar.js';

// local +z points down the short drive towards Oktyabrsky Boulevard
export const prepareVladimirChurchyard = (
    cityData,
    {estate, block, glow, pad, tiles, path, apron, kerb},
) => {
    const {PI} = Math;
    const {f, tree, plantedBed, railing} = estate(2684, PI * 0.5);
    const detail = {f, lights: [], benches: []};
    cityData.vladimir = detail;
    const wall = (x, z, u, v, h = 1.36) => railing(x, z, u, v, 0x4c_49_40, h, 12);
    // the gate and the pine trunks frame the mosaic on the west porch
    wall(-14.288, 26.975, -10.62, 26.975);
    wall(10.429, 26.975, 20.512, 26.975);
    wall(-14.288, 26.975, -14.288, 14.971);
    wall(-14.288, 13.153, -14.288, -20.47);
    wall(-14.288, -20.47, 20.512, -20.47);
    wall(20.512, -20.47, 20.512, 26.975);

    for (const [x, u] of [
        [-10.62, -0.772],
        [1.84, 10.43],
    ]) {
        block(f, 0.5 * (u + x), 26.975, u - x, 0.107, 1.389, 'rail');
    }

    block(f, 12.676, 16.909, 10.392, 6.832, 4.981);
    block(f, -7.047, 15.891, 4.747, 2.553, 3.966);
    block(f, 0.593, 15.992, 4.343, 2.667, 4.126);
    // parking on both sides of the short access road
    apron(f, -4.334, 26.714, 5.664, 49.364);

    tiles(
        f,
        [
            [-4.334, 48.566],
            [5.664, 48.566],
            [8.503, 53.285],
            [-8.212, 56.779],
        ],
        'asphalt',
        -0.027,
    );

    pad(f, 7.427, 38.218, PI * 0.5, [true, false, false, true, true, true], 2.847);
    pad(f, -6.385, 32.425, -PI * 0.5, [false, true, true], 2.82);

    const north = [
        [-9.521, 27.773],
        [-9.515, 37.103],
        [-6.526, 37.103],
        [-4.971, 37.635],
        [-4.481, 38.322],
        [-4.443, 46.847],
        [-5.069, 50.43],
        [-6.204, 51.753],
        [-7.666, 52.674],
    ];

    const south = [
        [10.585, 27.767],
        [10.578, 47.165],
        [7.38, 47.165],
        [6.341, 47.738],
        [6.155, 48.694],
        [7.279, 50.242],
    ];

    kerb(f, north, 0.182);
    kerb(f, south, -0.182);

    tiles(
        f,
        [
            [-10.378, 16.871],
            [10.608, 16.871],
            [10.608, 27.435],
            [-10.378, 27.435],
        ],
        3,
    );

    tiles(
        f,
        [
            [7.428, 20.032],
            [19.987, 20.032],
            [19.987, 26.868],
            [7.428, 26.868],
        ],
        3,
    );

    path(f, -13.331, 14.118, -8.84, 14.141, 2.117);
    path(f, -14.256, 14.052, -10.913, 72.823, 2.504);
    path(f, -13.472, 11.882, -13.396, -13.173, 2.223);

    const lantern = (u, v) => {
        const pole = block(f, u, v, 0.111, 0.111, 4.132, 'rail');

        if (!pole) {
            return;
        }

        glow(f, u, v, 3.963);
        detail.lights.push([u, v]);
    };

    for (const s of [-1, 1]) {
        lantern(0.416 + 6.531 * s, 25.921);
        lantern(s < 0 ? -10.64 : 11.869, 42.764);
        lantern(s * 12.361, -8.195);
        glow(f, 2.928 * s, 15.339, 3.151, 0xff_d5_a5);
    }

    for (const z of [29.684, 42.64, 55.293]) {
        lantern(-12.013, z);
        const b = block(f, -15.99, z - 1.752, 0.671, 2.17, 0.862, 'rail');

        if (b) {
            detail.benches.push([-15.99, z - 1.752, b]);
        }
    }

    const rng = random(6577);
    const sprig = (x, z, h, k = 1) => tree(x, z, h, k, true);

    for (const [x, z, h] of [
        [4.068, 19.614, 22.932],
        [-4.56, 20.267, 20.171],
        [-6.354, 23.777, 21.492],
        [16.491, 22.327, 23.56],
        [17.335, 20.17, 21.56],
        [18.209, 32.721, 22.962],
        [-11.733, 23.229, 21.445],
        [-16.246, 26.625, 20.957],
        [-17.66, 39.49, 22.451],
        [-11.338, 39.545, 20.83],
        [14.311, 40.459, 21.51],
        [20.269, 34.536, 23.521],
    ]) {
        sprig(x, z, h * 1.181, 5);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 8; i++) {
            const x = s * (16.721 + rng() * 6.725),
                z = -16.929 + 8.743 * i;

            sprig(x, z, 18.51 + 6.114 * rng(), i % 3 === 0 && z < 16 ? 6 : 5);
            plantedBed(s * (11.513 + 0.9 * rng()), 27.251 + i * 3.745, 1.05 + rng() * 0.636, 2);
        }
    }

    for (const [x, z] of [
        [-25.93, 32.142],
        [-19.11, 18.164],
        [-25.641, 42.117],
        [-22.505, 35.957],
        [-20.666, 36.961],
    ]) {
        sprig(x, z, 16.58 + rng() * 6.68, 6);
    }

    for (let i = 0; i < 7; i++) {
        plantedBed(-6.363 - rng(), 38.952 + i * 1.528, 0.833 + rng() * 0.888, i === 5 ? 1 : 0);
    }

    detail.lawn = (x, z) => {
        if (Math.abs(x - f.x) > 69 || Math.abs(z - f.z) > 68) {
            return false;
        }

        const u = f.c * (x - f.x) + f.s * (z - f.z),
            v = f.c * (z - f.z) - f.s * (x - f.x);

        return u > -32.52 && u < 20.714 && v > -22.496 && v < 54.613;
    };
};
