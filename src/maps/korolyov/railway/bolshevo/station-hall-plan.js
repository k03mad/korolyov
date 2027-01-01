import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const bolshevoShelters = [
    [-18.132, 7.248, 0, 4.387],
    [10.732, 7.425, 0, 4.418],
];

export const bolshevoHallBuildings = [
    [119, 6.667],
    [114, 8.641],
    [117, 4.293],
    [118, 5.674],
    [123, 5.216],
    [124, 5.466],
    [5816, 4.594],
    [5740, 4.131],
    [5870, 4.633],
    [5780, 4.658],
    [5781, 3.145],
];

export const bolshevoFruitShades = [
    [0.866, 3.582, 1.321, 0x24_4e_b9],
    [3.691, 3.64, 1.361, 0xc3_27_38],
];

export const bolshevoFruitTables = [
    [0.996, 3.102, 1.854, 0.872],
    [4.57, 3.318, 1.454, 1.017],
];

// the station forecourt is the layover for coaches heading to Moscow
export const placeBolshevoCoaches = (cityData, park) => {
    const b = cityData.architecture[119];

    for (const [x, z, a] of [
        [15.014, 10.741, 0.021],
        [9.483, 21.123, 0.042],
    ]) {
        park(
            b.x + b.c * x - b.s * z,
            b.z + b.s * x + b.c * z,
            b.a - Math.PI * 0.5 + a,
            false,
            -0.031,
            true,
            false,
            3,
            true,
        );
    }

    const exit = cityData.architecture[5740];

    for (const [x, z, a] of [
        [4.557, -6.824, 0.092],
        [7.386, -6.651, 0.144],
        [10.578, -10.387, -0.053],
        [16.27, -10.343, -0.178],
        [22.981, -2.337, 0.081],
        [26.944, 0.461, 0.057],
        [0.625, -14.556, 0.082],
        [-3.457, -15.376, -0.054],
    ]) {
        park(
            exit.x + exit.c * x - exit.s * z,
            exit.z + exit.s * x + exit.c * z,
            exit.a + a,
            false,
            -0.043,
            true,
        );
    }
};

// terraces on the end of Tsvetaevoy Street. Local positive x looks towards the market
export const bolshevoPassageLights = [
    [5.212, -17.949, -0.137],
    [12.784, -13.682, 0.082],
    [18.827, -13.362, 0.063],
    [-19.628, -13.357, -0.022],
    [-44.121, -13.326, 0.054],
    [29.147, -13.303, 0.086],
];

export const bolshevoStoreRoom = [2.868, -23.227, 6.178, 9.054, 0.089];

export const bolshevoLoadingFence = [
    [5.743, -18.475, 6.271, -23.265],
    [6.281, -23.329, 9.138, -23.118],
    [9.141, -23.119, 12.653, -22.813],
    [12.628, -22.806, 12.364, -18.163],
    [12.342, -18.163, 12.093, -14.294],
    [12.093, -14.294, 19.445, -13.578],
];

export const bolshevoAppleStall = [12.003, 2.967, 6.423, 1.306, -0.022];
export const bolshevoBerryStall = [17.732, 1.739, 3.588, 1.137, -0.287];

const accessSquare = (data, {estate, tiles, block, glow, entry}) => {
    const {f, railing} = estate(5740);
    const stroll = createPromenadeLayout(data, 7481);

    tiles(
        f,
        [
            [-43.887, -16.051],
            [-2.646, -15.255],
            [-1.171, 3.982],
            [-44.321, 4.087],
        ],
        'asphalt',
        -0.041,
    );

    tiles(
        f,
        [
            [-2.689, -19.732],
            [31.445, -15.369],
            [30.166, 0.427],
            [-2.706, 3.976],
        ],
        'asphalt',
        -0.035,
    );

    tiles(
        f,
        [
            [-11.011, -13.739],
            [3.327, -14.781],
            [1.871, -3.15],
            [-10.154, -1.942],
        ],
        'asphalt',
        -0.033,
    );

    tiles(
        f,
        [
            [25.436, -14.195],
            [29.928, -14.431],
            [28.051, 5.896],
            [23.323, 6.717],
        ],
        3,
        -0.025,
    );

    tiles(
        f,
        [
            [18.311, -16.767],
            [27.889, -16.423],
            [26.748, -7.286],
            [18.467, -9.443],
        ],
        2,
        -0.024,
    );

    tiles(
        f,
        [
            [-9.441, -3.828],
            [8.733, -3.865],
            [8.383, 3.517],
            [-9.226, 3.476],
        ],
        3,
        -0.026,
    );

    tiles(
        f,
        [
            [7.372, -3.477],
            [23.911, -5.362],
            [24.869, 5.621],
            [7.888, 5.636],
        ],
        1,
        -0.018,
    );

    for (const [a, b] of [
        [-36.884, -22.057],
        [-15.553, -1.719],
    ]) {
        entry(2234, 1, 650.314 + a, 650.314 + b);
    }

    for (const [v, h] of [
        [bolshevoStoreRoom, 5.262],
        [bolshevoAppleStall, 1.402],
        [bolshevoBerryStall, 1.283],
    ]) {
        const [x, z, w, d, a] = v;
        block(f, x, z, w, d, h, 'wall', a);
    }

    for (const [x, z, u, v] of bolshevoLoadingFence) {
        const angle = Math.atan2(v - z, u - x);

        block(
            f,
            0.5 * (u + x),
            0.5 * (v + z),
            Math.hypot(u - x, v - z),
            0.085,
            2.638,
            'rail',
            angle,
        );
    }

    for (const [x, z] of bolshevoPassageLights) {
        block(f, x, z, 0.276, 0.327, 8.562, 'pole');
        glow(f, x, z + 1.909, 7.53, 0xff_e6_c6);
    }

    for (const [x, z, u, v] of [
        [-44, 5.278, -9.781, 5.401],
        [-7.756, 4.488, 8.886, 4.558],
        [9.256, 5.798, 25.106, 5.865],
        [25.11, 5.862, 29.987, 5.67],
    ]) {
        railing(x, z, u, v, 0x9c_a6_a6, 1.638, 10);
    }

    stroll(f, 9.372, -0.143, 23.725, -5.884, 10);
    stroll(f, -6.384, -7.789, 24.079, -5.89, 6);
    stroll(f, 23.898, -5.304, 24.716, -14.604, 5);
    stroll(f, 10.994, 1.591, 16.948, 0.728, 3);
};

export const prepareBolshevoHallGrounds = (cityData, helpers) => {
    const {estate, tiles, block, glow} = helpers;
    accessSquare(cityData, helpers);
    const {f} = estate(119);
    const stroll = createPromenadeLayout(cityData, 11_934);
    const south = estate(5740).f;
    block(south, 0, 0, 16.048, 5.222, 3.682);
    glow(south, 6.796, 0, 2.91, 0xad_ff_9c);
    const tickets = estate(5870).f;
    glow(tickets, 4.551, 0.173, 2.919, 0xff_e6_ca);
    block(tickets, 6.692, 0, 1.426, 6.729, 0.391, 'rail');

    block(f, 2.143, 6.207, 8.282, 1.537, 0.448);
    block(f, -25.13, -5.528, 7.648, 0.104, 3.533, 'rail');
    const kiosk = estate(5781, Math.PI).f;

    for (const [x, z, r] of bolshevoFruitShades) {
        block(kiosk, x, z - r + 0.097, 0.536, 0.436, 2.891, 'pole');
    }

    for (const [x, z, w, l] of bolshevoFruitTables) {
        block(kiosk, x, z, w, l, 1.12);
    }

    block(kiosk, -4.279, -0.109, 0.922, 1.913, 0.951);
    glow(kiosk, -2.818, 2.165, 2.621, 0xff_da_b4);

    const stops = [
        [6.421, 7.037],
        [-2.115, 7.019],
    ];

    for (const [u, v] of stops) {
        block(f, u, v, 0.211, 0.242, 3.994, 'rail');
    }

    for (const [x, z, , w] of bolshevoShelters) {
        block(f, x, z - 0.482, w, 0.178, 2.597, 'rail');

        for (const s of [-1, 1]) {
            block(f, x + s * w * 0.5, z, 0.127, 1.34, 2.527, 'rail');
        }

        glow(f, x, z + 0.242, 2.212, 0xff_db_bb);
    }

    tiles(
        f,
        [
            [-24.113, 5.188],
            [24.688, 5.231],
            [24.736, 8.969],
            [-24.329, 8.829],
        ],
        2,
        -0.026,
    );

    tiles(
        f,
        [
            [-26.399, 8.856],
            [24.736, 8.969],
            [24.647, 11.86],
            [-26.629, 11.414],
        ],
        'asphalt',
        -0.041,
    );

    tiles(
        f,
        [
            [-8.697, 18.647],
            [23.861, 18.967],
            [24.015, 21.776],
            [-9.561, 21.336],
        ],
        'asphalt',
        -0.04,
    );

    tiles(
        f,
        [
            [-33.001, 4.137],
            [-21.242, 4.201],
            [-21.19, 10.122],
            [-32.958, 10.717],
        ],
        'asphalt',
        -0.03,
    );

    tiles(
        f,
        [
            [-28.523, -6.808],
            [-20.578, -6.647],
            [-21.257, 8.395],
            [-28.346, 8.601],
        ],
        2,
        -0.029,
    );

    glow(f, 2.143, 7.167, 4.116, 0xff_e6_c6);
    stroll(f, -21.521, 9.593, 7.341, 8.629, 7);
    stroll(f, -24.331, 0.228, -24.156, 10.723, 4);
    stroll(f, -13.873, 6.643, -2.788, 7.299, 3);
};
