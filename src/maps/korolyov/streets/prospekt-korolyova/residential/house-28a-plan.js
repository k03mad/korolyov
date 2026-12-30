import {addBuildingVolumes} from '../arcades/arcade-plan.js';

export const radialTowerPosition = {x: 11.347, z: -5.101, a: 0.0147};
export const RADIAL_SLAB_TOP = 8.842;

export const RADIAL_FRONT = 17.937,
    RADIAL_LEFT_EDGE = -33.043,
    RADIAL_RIGHT_EDGE = 33.161;

export const RADIAL_BAY_SPACING = (RADIAL_RIGHT_EDGE - RADIAL_LEFT_EDGE) / 9;

export const radialCourtLamps = [
    [-3.4, 21.055],
    [8.982, 21.463],
    [15.882, 21.504],
];

export const radialCourtSigns = [
    [12.161, 21.926, -0.947, 'park'],
    [45.831, 26.649, -1.064, 'access'],
];

export const radialPodiumCover = [
    [35.336, RADIAL_FRONT],
    [-33.034, RADIAL_FRONT],
    [-38.314, 16.603],
    [-41.666, 8.751],
    [-39.189, -2.541],
    [-29.871, -1.637],
    [-29.475, -0.399],
    [-2.827, 0.685],
    [-2.723, -4.813],
    [-2.935, -13.929],
    [3.424, -19.323],
    [19.169, -19.006],
    [25.451, -12.826],
    [25.482, -6.213],
    [25.546, 0.759],
    [35.336, -0.185],
];

// the shopfront ends before the outer corner of the original combined outline
export const getRadialTowerOutline = b =>
    radialPodiumCover.flatMap(([x, z]) => [
        (b.x - x * b.c + z * b.s) * 10,
        (b.z - x * b.s - z * b.c) * 10,
    ]);

export const prepareRadialTowerCourt = (cityData, kit) => {
    const {estate, glow, pave, tiles, apron, block, pad, entry, path} = kit;
    const {PI} = Math;
    const b = cityData.architecture[5591];
    const {f, tree, plantedBed, railing} = estate(b.id, PI);

    addBuildingVolumes(b, f, [
        [-33.172, 0.471, 35.484, RADIAL_FRONT, RADIAL_SLAB_TOP],
        [-39.381, -1.873, -32.846, 15.46, RADIAL_SLAB_TOP],
        [-2.496, -13.604, 25.376, 3.012, 65.93],
        [3.173, -19.117, 19.563, 8.866, 68.472],
    ]);

    tiles(
        f,
        [
            [-37.71, 15.137],
            [38.084, 15.114],
            [38.757, 26.745],
            [-38.174, 24.015],
        ],
        true,
        -0.031,
    );

    tiles(
        f,
        [
            [-48.288, -3.633],
            [-31.411, -4.772],
            [-30.723, 21.67],
            [-46.462, 23.42],
        ],
        false,
        -0.035,
    );

    tiles(
        f,
        [
            [39.769, 20.52],
            [60.13, 18.733],
            [63.914, 26.856],
            [39.343, 28.324],
        ],
        false,
        -0.034,
    );

    tiles(
        f,
        [
            [-8.567, -1.403],
            [-5.976, -1.403],
            [-5.976, 20.731],
            [-8.567, 20.731],
        ],
        true,
        -0.026,
    );

    path(f, 35.61, 23.624, 54.832, 21.769, 2.207);
    path(f, -43.641, -2.812, -35.918, 19.465, 2.88);

    // fenced sliver in front of the bronze glazing, then an open approach to the side gate
    for (const [x, u] of [
        [-4.429, 12.225],
        [18.141, 26.632],
        [32.037, 44.47],
    ]) {
        railing(x, 20.166, u, 20.166, 0x44_45_47, 1.451, 13);
    }

    for (const [x, z] of radialCourtLamps) {
        block(f, x, z, 0.154, 0.152, 3.614, 'rail');
        glow(f, x, z, 3.453, 0xff_db_9c);
    }

    for (const [x, z] of radialCourtSigns) {
        block(f, x, z, 0.088, 0.088, 3.075, 'rail');
    }

    for (const [x, z, y] of [
        [-36.647, 17.114, 3.576],
        [-41.612, 12.656, 3.548],
        [-25.198, 18.316, 3.428],
        [-8.161, 16.958, 3.331],
        [13.783, 17.328, 3.323],
        [30.316, 17.23, 3.143],
        [35.491, -0.059, 3.187],
        [13.644, -19.765, 3.853],
        [-16.72, -0.458, 3.162],
    ]) {
        glow(f, x, z, y, 0xff_e6_c6);
    }

    block(f, -36.757, 17.679, 4.876, 2.948, 0.845, 'wall', 0.471);
    block(f, -41.41, 12.406, 3.463, 1.684, 0.46, 'wall', 1.125);
    block(f, 12.061, -19.423, 4.092, 2.834, 3.221);

    const row = (x, z, line) =>
        pad(
            f,
            x,
            z,
            PI,
            Array.from(line, c => c === '1'),
        );

    row(14.381, -34.334, '10110011');
    row(-22.319, -16.683, '101001');
    apron(f, -35.125, -23.275, 34.727, -3.647);
    apron(f, -5.197, -31.481, 38.823, -21.989);
    apron(f, -13.251, -26.807, -4.932, -22.664, -0.029);

    tiles(
        f,
        [
            [-31.133, -5.935],
            [-0.392, -5.935],
            [0.156, 1.228],
            [-29.922, 1.592],
        ],
        false,
        -0.02,
    );

    tiles(
        f,
        [
            [-5.305, -23.372],
            [24.211, -23.752],
            [22.161, -15.103],
            [-2.18, -15.193],
        ],
        false,
        -0.025,
    );

    // the south yard meets the drive to Dzerzhinskogo, with room to turn between the gates
    apron(f, 26.47, -20.218, 49.324, 11.115);

    tiles(
        f,
        [
            [26.083, -5.487],
            [28.946, -32.42],
            [38.883, -31.982],
            [43.603, -19.131],
        ],
        false,
        -0.039,
    );

    tiles(
        f,
        [
            [45.164, -19.941],
            [47.916, -20.083],
            [57.462, 5.313],
            [46.457, 6.738],
        ],
        false,
        -0.037,
    );

    entry(2162, -1, 30.117, 52.41);
    // a planted strip behind the front fence
    pave(f, 33.644, 17.989, 44.453, 20.05, 4);

    for (let i = 0; i < 5; i++) {
        plantedBed(36.991 + i * 1.443, 19.233, 0.891, i % 3);
    }

    const gates = [
        [35.263, 16.881, 44.221, 16.881],
        [44.221, 16.881, 42.232, 1.816],
        [42.232, -6.883, 39.172, -21.663],
        [39.172, -21.663, 30.517, -37.761],
    ];

    for (const s of gates) {
        railing(...s, 0x42_48_4a, 1.713, 13);
    }

    for (const z of [-6.953, 1.896]) {
        block(f, 42.198, z, 0.279, 0.296, 2.063);
        glow(f, 42.119, z, 2.089, 0xff_e7_b5);
    }

    block(f, 40.715, 6.167, 2.601, 2.838, 3.017);

    for (const [x, z, h, k] of [
        [-45.792, -2.721, 13.966, 1],
        [-28.854, -26.581, 13.884, 0],
        [-14.076, -22.981, 14.133, 1],
        [-4.413, -28.668, 13.168, 7],
        [30.328, -34.076, 10.312, 1],
        [49.996, 15.266, 12.841, 1],
        [46.227, 12.773, 10.197, 0],
        [53.319, 9.038, 13.735, 0],
        [39.512, 14.737, 13.632, 1],
    ]) {
        tree(x, z, h, k, true, true);
    }

    for (let i = 0; i < 5; i++) {
        plantedBed(42.672 + i * 0.757, 11.978, 1.042, i % 4);
    }

    for (let i = 0; i < 6; i++) {
        plantedBed(-30.778 + i * 1.356, -27.32, 0.985, i % 4);
    }

    pave(f, 34.372, 5.521, 52.572, 14.501, 6);
};
