import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const {PI} = Math;

export const yubileynyFirstQuarterBuildings = [
    [87, PI, 3, 18, 55.729],
    [4056, PI, 3, 18, 55.643],
    [4075, PI, 3, 18, 55.369],
    [4051, 0, 3, 12, 36.911],
    [4039, 0, 3, 9, 27.788],
    [4069, 0, 5, 1, 6.293],
];

// the shops fill a bowed plinth, while the top of the central portico is carried on thin round columns
export const yubileynyArcadeLayout = [
    [61.26, 18.742],
    [40.017, 18.741],
    [40.031, 13.993],
    [28.416, 8.581],
    [10.897, 5.405],
    [10.867, 2.265],
    [-12.937, 2.482],
    [-13.001, 4.899],
    [-28.917, 8.443],
    [-42.176, 13.806],
    [-42.193, 18.558],
    [-62.614, 18.481],
    [-66.455, 11.826],
    [-65.404, 8.244],
    [-66.914, 4.878],
    [-61.466, -2.991],
    [-51.573, -6.845],
    [-48.31, -6.348],
    [-43.029, -8.476],
    [-38.094, -12.984],
    [-30.851, -14.713],
    [-25.171, -14.151],
    [-19.106, -15.452],
    [-13.932, -18.204],
    [-8.185, -18.745],
    [-2.329, -17.346],
    [4.013, -16.481],
    [9.804, -18.633],
    [16.412, -17.525],
    [23.746, -13.879],
    [29.13, -13.362],
    [34.224, -13.597],
    [40.073, -11.492],
    [44.281, -9.232],
    [46.139, -6.825],
    [50.962, -5.281],
    [55.281, -4.42],
    [61.292, -1.38],
    [64.758, 3.093],
    [66.008, 5.509],
    [64.894, 8.171],
    [66.914, 11.514],
];

export const yubileynyGlazedCorner = [
    [37.865, 5.359],
    [27.286, 7.078],
    [24.137, 10.206],
    [6.781, 10.206],
    [1.623, 12.017],
    [-2.957, 11.494],
    [-8.33, 8.984],
    [-19.685, 7.908],
    [-26.892, 5.933],
    [-33.091, 1.881],
    [-37.865, -0.854],
    [-35.922, -7.031],
    [-32.307, -9.182],
    [-30.032, -12.017],
    [-23.17, -10.83],
    [-15.311, -8.581],
    [-13.317, -6.459],
    [-3.625, -5.329],
    [4.282, -4.916],
    [14.417, -4.919],
    [18.206, -5.801],
    [25.836, -6.485],
    [29.386, -6.577],
    [32.199, -6.411],
    [33.388, -3.721],
    [36.681, -3.385],
];

export const yubileynyArcadePosts = Array.from({length: 6}, (_, i) => {
    const a = -1.24 + i * 0.496;
    return [-0.841 + 8.783 * Math.sin(a), 0.592 + 7.962 * Math.cos(a)];
});

export const yubileynyGreenDoors = [-32.099, -20.622, -12.108, 1.134, 14.538, 28.573];

export const getYubileynyArcadeWalls = b =>
    yubileynyArcadeLayout.flatMap(([x, z]) => [
        10 * (b.x - x * b.c + z * b.s),
        10 * (b.z - x * b.s - z * b.c),
    ]);

export const getYubileynyFacadeSegment = (loop, k) => {
    const [x, z] = loop[k],
        [u, v] = loop[(k + 1) % loop.length];

    return [(x + u) * 0.5, (z + v) * 0.5, Math.atan2(z - v, x - u), Math.hypot(u - x, v - z)];
};

const parked = mask => Array.from(mask, s => s === '1');

export const prepareYubileynyFirstQuarterGardens = (
    cityData,
    {estate, apron, glow, tiles, path, block, pad, lot, hedge},
) => {
    const walk = createPromenadeLayout(cityData, 844_512);

    {
        const {f: frame, tree, bench, plantedBed, railing} = estate(87, PI);
        const b = cityData.architecture[87];
        b.volumes = [];

        for (const [x, z, a, w] of [
            [-48.429, 3.126, -0.403, 32.264],
            [-16.566, -5.626, -0.153, 34],
            [16.223, -5.706, 0.156, 34],
            [48.17, 3.208, 0.405, 32.783],
        ]) {
            const [u, v] = frame.at(x, z);
            b.volumes.push({x: u, z: v, a: frame.a + a, width: w, depth: 19.871, height: b.height});
        }

        const front = [
            [-67.738, 17.963, 28.079],
            [-42.462, 17.967, 27.407],
            [-41.841, 13.113, 25.39],
            [-26.785, 7.624, 20.176],
            [-12.664, 4.161, 17.384],
            [11.115, 4.288, 17.813],
            [27.998, 7.825, 20.436],
            [39.959, 13.245, 25.557],
            [40.486, 17.851, 28.036],
            [66.628, 17.875, 28.228],
        ];

        for (let i = 1; i < front.length; i++) {
            const [x, z, d] = front[i - 1],
                [u, v, e] = front[i];

            const a = i === 5 ? 1.64 : z,
                c = i === 5 ? 1.668 : v;

            const k = i === 5 ? 9.181 : (a + d) * 0.5 - 0.792,
                l = i === 5 ? 9.191 : (c + e) * 0.5 - 0.792;

            tiles(
                frame,
                [
                    [x, a],
                    [u, c],
                    [u, l],
                    [x, k],
                ],
                2,
            );

            tiles(
                frame,
                [
                    [x, k],
                    [u, l],
                    [u, e],
                    [x, d],
                ],
                'asphalt',
            );

            if (u - x > 4 && i !== 5) {
                path(frame, x, a + 1.972, u, c + 1.972, 2.314, 2);
                walk(frame, x + 1.237, a + 1.886, u - 1.128, c + 1.787, 2);
            }
        }

        tiles(
            frame,
            [
                [-67.866, -6.881],
                [-61.121, -6.875],
                [-61.132, 19.042],
                [-67.863, 19.047],
            ],
            2,
        );

        tiles(
            frame,
            [
                [61.122, -4.006],
                [68.367, -4.015],
                [68.314, 19.917],
                [61.138, 19.917],
            ],
            2,
        );

        // seating and planters along the recessed delivery doors
        for (const x of [-62.6, 64.653]) {
            for (const z of [1.223, 7.124]) {
                plantedBed(x, z, 0.994, 2, 1.672);
            }
        }

        for (const [u, v] of yubileynyArcadePosts) {
            block(frame, u, v, 0.236, 0.241, 3.7, 'rail');
        }

        for (const u of [-5.768, 4.742]) {
            glow(frame, u, 5.874, 3.542);
        }

        for (const k of [0, 2, 3, 7, 8, 10, 11, 15, 19, 23, 27, 31, 36]) {
            const [x, z, a] = getYubileynyFacadeSegment(yubileynyArcadeLayout, k);
            glow(frame, x - Math.sin(a) * 0.712, z + Math.cos(a) * 0.712, 3.69);
        }

        const y = [
            [-42.033, 16.279],
            [-40.441, 13.288],
            [39.919, 15.677],
        ];

        for (const [u, v] of y) {
            block(frame, u, v, 0.21, 0.21, 3.629, 'rail');
        }

        const strip = [
            [-60.323, 33.032],
            [-35.615, 32.484],
            [-15.762, 26.683],
            [18.198, 29.638],
            [41.637, 33.409],
            [62.788, 33.049],
        ];

        for (let i = 1; i < strip.length; i++) {
            const [x, z] = strip[i - 1],
                [u, v] = strip[i];

            path(frame, x, z, u, v, 1.893, 0);

            for (let j = 0; j < 7; j++) {
                const s = (j + 0.474) / 7;
                const k = x + (u - x) * s;
                const r = z + (v - z) * s;

                if (Math.abs(k) < 3.78 || Math.abs(k - 28.68) < 3.168) {
                    continue;
                }

                if (j % 2 === 0) {
                    tree(k, r + 2.123, 9.362 + 5.416 * Math.cos(k), j % 3 === 0 ? 5 : 2, true);
                }

                plantedBed(
                    k,
                    r + 1.989,
                    0.827 + Math.abs(Math.cos(k)) * 0.351,
                    j % 4 ? 2 : 1,
                    2.451,
                );
            }
        }

        for (const [x, z, a, mask] of [
            [-51.464, 29.634, PI, '1011110'],
            [-30.512, 26.729, PI - 0.287, '001110'],
            [-15.274, 20.372, PI - 0.174, '11101'],
            [10.389, 20.443, PI + 0.078, '1110011'],
            [31.213, 26.767, PI + 0.347, '110101'],
            [53.879, 29.055, PI, '0101101'],
        ]) {
            pad(frame, x, z, a, parked(mask), 2.638);
            lot(frame, x, z);
        }

        for (const k of [19, 23, 27, 31]) {
            const [x, z, a] = getYubileynyFacadeSegment(yubileynyArcadeLayout, k);
            const s = Math.sin(a);
            const c = Math.cos(a);
            block(frame, x - 1.461 * s, z + 1.461 * c, 4.738, 2.727, 1.059, 'wall', a);
            path(frame, x - 3.348 * s, z + 3.348 * c, x - 9.753 * s, z + 9.753 * c, 4.775, 2);
            bench(x + 3.696 * c - 5.77 * s, z + 3.696 * s + 5.77 * c, a);
        }

        for (let i = 0; i < 22; i++) {
            const x = -59.371 + 5.37 * i,
                z = -22.572 + 0.00437 * x * x;

            tree(x, z, 11.783 + 3.43 * Math.sin(x), i % 4 ? 5 : 6);
            plantedBed(x + 0.847, z, 0.992, 2, 2.617);
        }

        railing(-4.045, 25.117, 7.32, 25.119, 0x35_3c_3a, 0.642, 15);
    }

    {
        const {f, tree, plantedBed} = estate(4056, PI);

        tiles(
            f,
            [
                [-39.416, -1.747],
                [-2.167, 8.779],
                [-0.713, 19.194],
                [-41.822, 12.69],
            ],
            2,
        );

        tiles(
            f,
            [
                [-3.296, 7.216],
                [38.536, 4.968],
                [39.321, 16.337],
                [-3.101, 18.872],
            ],
            2,
        );

        tiles(
            f,
            [
                [-38.662, -15.967],
                [29.036, -11.796],
                [32.846, -3.118],
                [-38.062, -6.881],
            ],
            2,
        );

        for (const k of [0, 2, 6, 9, 13, 16, 18, 22]) {
            const [x, z, a] = getYubileynyFacadeSegment(yubileynyGlazedCorner, k);
            const s = Math.sin(a);
            const c = Math.cos(a);
            const l = k === 2 ? 5.074 : 3.743;
            block(f, x - 1.571 * s, z + 1.571 * c, l, 2.869, 0.782, 'wall', a);
            glow(f, x - 1.119 * s, z + 1.119 * c, 3.779);
            path(f, x - 3.414 * s, z + 3.414 * c, x - 8.393 * s, z + 8.393 * c, 4.167, 2);

            if (k !== 18 && k !== 16) {
                tree(x + 5.477 * c - 6.784 * s, z + 5.477 * s + 6.784 * c, 13.734, 5, true);
            }

            plantedBed(x + 5.477 * c - 6.784 * s, z + 5.477 * s + 6.784 * c, 1.124, 2, 2.633);
        }

        walk(f, -17.641, 14.149, 14.356, 15.868, 3);
        pad(f, -4.067, -13.751, PI, parked('11010010'), 2.68);
    }

    {
        const {f, tree, plantedBed} = estate(4075, PI);
        apron(f, -35.761, 6.503, 36.774, 11.96);

        tiles(
            f,
            [
                [-32.643, 11.837],
                [-12.483, 11.849],
                [-12.619, 23.772],
                [-32.536, 21.291],
            ],
            'asphalt',
        );

        pad(f, -21.559, 22.591, PI - 0.047, parked('1101101'), 2.735);

        tiles(
            f,
            [
                [-35.429, -13.522],
                [35.824, -15.216],
                [35.822, -6.487],
                [-35.416, -6.426],
            ],
            2,
        );

        path(f, -35.218, 10.035, 35.224, 10.05, 2.479, 2);
        walk(f, -32.647, 10.081, 32.762, 10.059, 4);

        for (const u of yubileynyGreenDoors) {
            block(f, u, 7.782, 3.262, 1.78, 0.723);
            glow(f, u, 7.247, 3.246);
            plantedBed(u + 2.176, 8.44, 0.776, 2, 2.419);
        }

        for (const u of [-19.331, 17.921]) {
            block(f, u, -8.275, 4.638, 2.667, 0.946);
            glow(f, u, -7.028, 3.564);
            path(f, u, -10.638, u, -15.212, 4.192, 2);
        }

        for (let i = 0; i < 19; i++) {
            const x = -33.421 + 3.722 * i,
                z = -11.793 - 0.871 * Math.cos(x);

            if (Math.abs(Math.abs(x) - 18.62) < 3.438) {
                continue;
            }

            if (i % 3 === 0 && Math.abs(x + 11.09) > 1.071) {
                tree(x, z, 13.49 + 4.62 * Math.sin(x), 5, true);
            }

            plantedBed(x + 0.58, z, 0.846, 2, 2.33);
        }

        for (const u of [-26.459, -16.993, 6.178, 20.567]) {
            tree(u, 8.741, 16.441, 5, true);
        }
    }

    {
        const {f, tree, plantedBed, bench} = estate(4039);
        apron(f, -32.621, 16.158, 45.371, 23.446);
        path(f, -46.735, -10.909, 46.733, -10.918, 2.327, 2);
        path(f, -42.539, 12.971, 44.321, 13.219, 2.22, 0);
        walk(f, -38.497, 12.965, 41.724, 13.217, 3);

        for (const x of [-35.705, -11.904, 11.904, 35.705]) {
            block(f, x, -9.184, 3.36, 2.436, 2.839);
            path(f, x, -10.916, x, -21.884, 2.841, 2);
            glow(f, x, -10.116, 2.539);
            bench(x + 5.563, -11.751, PI);
            pad(f, x + 5.834, -16.834, PI, parked('110'), 2.781);
        }

        for (let i = 0; i < 22; i++) {
            const x = -46.237 + i * 4.183;
            tree(x, 10.444, 11.731 + 4.767 * Math.sin(x), i % 3 ? 2 : 0, true);

            tree(
                x,
                27.186 + Math.sin(i * 3.13) * 2.831,
                14.127 + 3.612 * Math.sin(x * 2),
                i % 5 === 1 ? 5 : 2,
                true,
            );

            plantedBed(x, 27.046, 1.137, 2, 2.743);
        }

        for (let i = 0; i < 13; i++) {
            const x = -45.161 + 7.82 * i;
            tree(x, -14.389 + 1.112 * Math.sin(x), 13.846 + 2.473 * Math.cos(i), 6, true);
            plantedBed(x + 0.637, -13.952, 1.176, 2, 1.947);
        }

        hedge(f, -31.297, 28.398, -5.893, 27.134, 0.713, 11);
    }

    {
        const {f, tree, plantedBed} = estate(4051);
        block(f, -15.326, 0.379, 2.851, 6.173, 3.191);

        tiles(
            f,
            [
                [-22.672, -5.749],
                [-13.916, -5.752],
                [-13.91, 6.528],
                [-22.617, 6.311],
            ],
            2,
        );

        path(f, -17.397, 0.379, -21.316, 0.381, 3.344, 2);
        glow(f, -16.214, 0.532, 3.188);

        for (let i = 0; i < 6; i++) {
            tree(
                -14.538 + 5.681 * i,
                32.861 + 5.413 * Math.cos(i),
                13.182 + 3.263 * Math.sin(i),
                5,
                true,
            );
        }

        tree(-16.893, -4.132, 15.851, 6, true);
        tree(-18.128, 8.326, 13.37, 6, true);
        pad(f, -17.881, 10.724, PI * 0.5, parked('110'), 2.828);

        for (let i = 0; i < 22; i++) {
            const x = -17.164 + 1.692 * i,
                z = 18.011 + Math.sin(x) * 4.371;

            tree(x, z, 13.847 + 5.37 * Math.sin(x * 1.227), i % 3 === 2 ? 5 : 6, true);
            plantedBed(x + 0.838, z - 1.217, 0.844, 2, 2.975);
        }

        walk(f, -16.286, 14.279, 12.773, 12.991, 2);
    }

    {
        const {f, tree, plantedBed} = estate(4069);

        tiles(
            f,
            [
                [-16.334, -13.376],
                [16.829, -12.564],
                [16.786, 11.14],
                [-16.277, 11.223],
            ],
            2,
        );

        tiles(
            f,
            [
                [-17.237, -22.172],
                [14.318, -21.822],
                [14.417, -12.611],
                [-17.273, -12.708],
            ],
            'asphalt',
        );

        block(f, 10.885, -2.761, 3.795, 5.578, 1.476, 'wall', -0.46);
        block(f, -0.052, -10.621, 10.876, 2.981, 1.548, 'wall', -0.117);
        glow(f, 10.967, -2.972, 4.622);
        glow(f, -0.363, -10.176, 4.617);
        pad(f, -2.681, -16.749, 0, parked('111011'), 2.837);
        path(f, -16.362, -13.543, 13.092, -13.541, 2.116, 2);

        for (let i = 0; i < 7; i++) {
            if (i < 4) {
                tree(-17.613 - i * 0.416, 5.873 + i * 3.743, 11.761 + i * 1.286, 2, true);
            }

            tree(-15.114, -10.174 + i * 3.772, 11.985 + 2.356 * Math.sin(i), i % 2 ? 0 : 6, true);
            plantedBed(-14.073, -10.173 + i * 3.772, 1.974, 2, 2.162);
        }
    }
};
