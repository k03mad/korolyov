import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

export const suvorovaGardenLights = [
    [-11.348, 12.746],
    [-6.477, 25.395],
    [-6.273, 41.279],
    [-25.685, 25.534],
];

const socialGarden = (cityData, {estate, apron, glow, pad, block, tiles, path, hedge}) => {
    const {f, tree, plantedBed, bench, railing} = estate(2821);
    const walk = createPromenadeLayout(cityData, 152_718);

    addBuildingVolumes(cityData.architecture[2821], f, [
        [-26.555, -27.233, -0.303, 1.688, 9.21],
        [-0.303, -14.203, 14.2, 1.574, 9.21],
        [-2.709, 1.574, 26.555, 27.28, 9.21],
        [-12.411, -12.826, 1.591, -4.94, 10.583],
    ]);

    block(f, -6.19, -0.805, 15.011, 5.975, 1.227);
    block(f, -8.899, 3.399, 7.651, 2.393, 0.79);
    block(f, -19.901, 2.128, 11.687, 0.721, 1.773);
    block(f, -4.061, 10.038, 1.867, 15.102, 1.523);
    block(f, -3.872, 21.786, 2.241, 3.261, 1.918);
    glow(f, -6.641, -1.34, 4.418, 0xff_dd_94);
    glow(f, 0.567, -0.525, 3.441, 0xff_e6_ba);

    for (const [x, z] of suvorovaGardenLights) {
        block(f, x, z, 0.306, 0.306, 3.67, 'rail');
        glow(f, x, z, 3.615, 0xff_e6_c6);
    }

    apron(f, -17.345, -0.4, -12.816, 14.857);

    tiles(
        f,
        [
            [-14.681, 2.236],
            [-4.853, 2.236],
            [-4.853, 8.981],
            [-14.682, 10.15],
        ],
        2,
    );

    path(f, -8.874, 7.251, -8.862, 51.223, 2.469);
    path(f, -9.213, 18.866, -3.156, 18.903, 1.854);
    path(f, -9.211, 29.925, 28.131, 30.533, 1.703);
    path(f, -13.283, 3.53, -26.052, 3.583, 1.966);
    path(f, -26.026, 3.857, -26.32, 11.916, 1.769);
    walk(f, -8.86, 6.986, -8.872, 46.533, 3);
    walk(f, -6.373, 30.058, 23.408, 30.579, 2);

    for (let i = 0; i < 5; i++) {
        const u = -34.416 + i * 4.426;
        tree(u, 7.221, 7.579 + i * 0.587, i % 2 ? 7 : 0);
        plantedBed(u + 0.86, 8.09, 0.86, 0);
    }

    for (const [x, z, h, k] of [
        [-5.936, 22.335, 13.53, 7],
        [-2.973, 34.91, 10.762, 0],
        [6.017, 32.771, 14.421, 7],
        [16.287, 39.161, 12.402, 0],
        [-12.293, 29.276, 8.791, 0],
        [23.595, 44.475, 11.056, 6],
        [-21.74, 16.58, 9.651, 6],
        [-33.7, 31.751, 11.879, 7],
        [-24.105, 37.364, 10.278, 0],
        [5.16, 42.829, 9.513, 0],
        [-4.414, 45.643, 7.813, 0],
        [24.581, -16.199, 9.78, 7],
        [20.418, -5.226, 9.102, 6],
        [-30.764, 46.183, 8.014, 7],
    ]) {
        tree(x, z, h, k);
    }

    for (let i = 0; i < 22; i++) {
        const t = i * 0.62;

        plantedBed(
            -25.731 + 4.945 * Math.cos(t),
            24.764 + 5.372 * Math.sin(t),
            0.95 + 0.449 * Math.cos(i),
            i % 4 ? 0 : 1,
        );
    }

    hedge(f, -6.683, 10.762, -6.718, 17.598, 0.727, 11);
    hedge(f, -11.927, 34.369, -12.007, 44.831, 0.782, 11);

    for (let i = 0; i < 9; i++) {
        plantedBed(-0.876 + 2.963 * i, 45.17, 0.862 + 0.238 * Math.sin(i), i % 3 ? 2 : 1);
    }

    railing(-3.115, 48.211, 24.739, 48.681, 0x53_5f_4c, 0.653, 15);
    railing(-38.143, 47.129, -20.655, 47.418, 0x53_5f_4c, 0.653, 15);
    bench(-11.15, 21.057, -Math.PI * 0.5);
    bench(10.47, 32.743, Math.PI);
    bench(-29.31, 5.162);
    pad(f, -33.766, -7.315, Math.PI * 0.5, [true, false, true, true, false, true, true]);
    apron(f, -46.656, -31.466, -39.927, 30.058);
    apron(f, 29.338, -21.199, 41.524, 34.779);
    apron(f, 21.661, -30.233, 40.878, -20.218);
    apron(f, 28.131, -24.959, 34.718, 22.633);

    for (const [x, z] of [
        [-45.782, 8.059],
        [-45.386, -23.991],
        [40.136, 28.081],
        [40.136, -18.201],
    ]) {
        glow(f, x, z, 2.89, 0xff_d7_89);
    }

    apron(f, -40.656, -27.275, -27.842, 1.918);
    apron(f, -26.929, -38.5, -2.493, -27.165);
};

const radiusYard = ({estate, apron, glow, block, path, tiles}) => {
    const {f, tree, plantedBed, bench} = estate(2854, Math.PI * 0.5);
    apron(f, -12.587, -24.227, 12.531, -12.755);
    apron(f, 11.925, -24.098, 18.436, 14.953);

    tiles(
        f,
        [
            [-14.872, 12.59],
            [18.722, 12.587],
            [18.722, 18.878],
            [-14.872, 19.422],
        ],
        0,
    );

    apron(f, -17.213, 18.769, 17.607, 24.312);
    path(f, -25.419, -23.831, -13.812, -13.341, 1.805);
    path(f, -13.817, -14.141, -13.887, 16.522, 2.035);
    block(f, -6.914, 14.091, 9.726, 2.392, 1.549);
    block(f, -0.603, 14.209, 2.772, 2.672, 0.823);
    block(f, -9.736, -15.08, 3.911, 4.323, 1.568);
    block(f, -6.245, -16.416, 3.016, 2.124, 0.962);
    block(f, 2.155, -13.794, 3.677, 1.754, 3.411);

    for (const x of [-7.726, -0.961, 6.753]) {
        glow(f, x, 13.21, 4.63, 0xff_ee_e0);
    }

    glow(f, -9.674, -15.101, 3.879, 0xff_df_af);
    glow(f, -2.636, 13.924, 5.496, 0xff_91_76);

    for (let i = 0; i < 5; i++) {
        const u = -17.511 + 0.769 * Math.sin(i * 1.999);
        tree(u, -14.657 + i * 6.777, 12.158 + 3.066 * Math.cos(i), i % 2 ? 7 : 0);
        plantedBed(u + 0.83, -12.019 + i * 6.776, 1.442, 2);
    }

    tree(-23.795, 8.491, 14.347, 0);
    tree(-21.213, 14.473, 10.117, 7);
    tree(17.721, 12.284, 10.729, 0);
    bench(-19.217, 13.224);
};

export const SUVOROVA_TOWER_BASE = 0.979,
    SUVOROVA_TOWER_FLOOR_HEIGHT = 2.932;

export const getSuvorovaTowerOutline = low =>
    low
        ? [
              [-23.306, -0.893],
              [11.705, -0.893],
              [11.705, -12.302],
              [23.309, -12.302],
              [23.309, -1.785],
              [19.967, -1.785],
              [19.967, 6.311],
              [11.961, 6.311],
              [11.961, 12.301],
              [-23.306, 12.301],
          ]
        : [
              [-23.741, 0.021],
              [9.389, 0.021],
              [9.389, -12.528],
              [23.751, -12.528],
              [23.751, -0.75],
              [17.582, -0.75],
              [17.582, 7.503],
              [9.89, 7.503],
              [9.89, 12.535],
              [-23.741, 12.535],
          ];

export const suvorovaBrickPorches = Array.from({length: 6}, (_, i) => (i - 2.5) * 16.117);

const twinYards = (cityData, {estate, apron, glow, pad, block, path, tiles}) => {
    const walk = createPromenadeLayout(cityData, 69_711);

    for (const id of [3169, 3170, 3159]) {
        const low = id === 3159;
        const {f, tree, plantedBed, bench, porch} = estate(id);

        const v = getSuvorovaTowerOutline(low),
            x1 = (v[0][0] + v[1][0]) * 0.5,
            x2 = (v[2][0] + v[3][0]) * 0.5 - (low ? 1.785 : 0);

        const top = cityData.architecture[id].height;

        addBuildingVolumes(cityData.architecture[id], f, [
            [v[0][0], v[0][1], v[8][0], v[8][1], top],
            [v[1][0], v[2][1], v[3][0], v[4][1], top],
            [v[1][0], v[4][1], v[6][0], v[6][1], top],
        ]);

        porch(x1, v[0][1] - 0.183, Math.PI);
        porch(x2, v[2][1] - 0.183, Math.PI);
        path(f, x1, v[0][1] - 3.427, x1, low ? -8.177 : -9.348, 2.351);
        path(f, x2, v[2][1] - 3.473, x2, low ? -22.331 : -20.949, 2.251);
        path(f, -26.049, 14.412, 13.418, 14.495, 1.836);
        walk(f, -20.218, 14.477, 8.938, 14.501, 1);

        if (low) {
            path(f, -25.498, 14.457, -25.488, 22.764, 2.182);
            path(f, 20.36, 14.559, 34.298, 14.442, 1.765);
            path(f, 13.412, 14.489, 20.362, 14.558, 1.772);
            block(f, 21.124, -13.473, 4.106, 2.182, 2.641);
            block(f, 23.635, -13.354, 0.81, 1.433, 0.247);
            glow(f, 23.744, -13.586, 2.874, 0x93_ba_df);

            tiles(
                f,
                [
                    [23.092, -15.082],
                    [35.316, -15.413],
                    [35.637, -12.417],
                    [23.252, -12.245],
                ],
                0,
            );

            for (let j = 0; j < 6; j++) {
                plantedBed(24.26, -6.397 - j * 1.044, 1.462, 2);
            }

            tree(24.271, -17.755, 10.447, 6);
            tree(28.291, -19.185, 9.296, 7);
            apron(f, -21.544, -6.534, 9.155, -0.842);
        } else {
            path(f, -19.184, -9.348, 1.818, -9.397, 1.95);
            path(f, 1.788, -9.385, 10.188, -22.189, 2.138);
            path(f, 10.164, -22.194, x2, -20.956, 2.149);
            path(f, 13.381, 14.464, 24.009, 19.781, 2.123);

            if (id === 3169) {
                path(f, -25.971, 14.502, -32.062, 22.02, 2.278);
                pad(f, -10.851, 19.293, -0.134, [true, false, true, true, false, true, true]);
            } else {
                path(f, -25.941, 14.428, -25.873, 27.478, 1.742);

                pad(f, -7.318, 20.443, -0.061, [
                    true,
                    true,
                    false,
                    true,
                    false,
                    true,
                    true,
                    true,
                    false,
                    true,
                ]);
            }

            bench(2.718, -5.535, Math.PI);
            bench(-13.111, -6.938, Math.PI);
            walk(f, -20.659, -9.308, 1.542, -9.377, 2);
            bench(-23.483, 15.863, Math.PI);
            apron(f, 20.637, 13.032, 24.611, 18.792);
        }

        for (const [x, z, h, k] of [
            [-21.072, 17.521, 9.632, 0],
            [-13.711, 16.125, 7.621, 6],
            [8.729, 16.337, 7.367, 0],
            [-18.639, -4.868, 10.762, 0],
            [4.961, -5.341, 9.847, 6],
            [-26.692, 2.191, 11.144, 7],
            [-26.949, 11.071, 12.659, 7],
        ]) {
            tree(x, z, h + 1.516 * Math.sin(x * id), k);
        }

        for (let i = 0; i < 18; i++) {
            const u = -22.792 + 1.807 * i;
            plantedBed(u, 13.374, 0.834 + 0.261 * Math.sin(u), i % 4 ? 2 : 1);

            if (Math.abs(x1 - u) > 3.141) {
                plantedBed(u, -2.712 + 0.633 * Math.sin(u), 1.006 + 0.418 * Math.sin(0.63 * u), 2);
            }
        }
    }
};

const seventeenB = (data, {estate, glow, path, block}) => {
    const {f, tree, bench, plantedBed} = estate(2820);

    for (const x of suvorovaBrickPorches) {
        block(f, x, -7.371, 1.633, 0.772, 0.305);
        glow(f, x, -7.587, 2.663, 0xff_dd_b5);
        path(f, x, -8.193, x, -16.346, 1.805);
        bench(x + 3.717, -8.493, Math.PI);
        tree(x - 5.656, -10.446, 8.573 + 1.216 * Math.sin(x), x < 17 ? 0 : 6);

        for (let i = 0; i < 6; i++) {
            plantedBed(
                x - 6.187 + i * 0.831,
                -8.647,
                1.087 + 0.356 * Math.cos(i + x),
                i === 4 ? 1 : 2,
            );
        }
    }

    path(f, -50.799, 11.527, 53.429, 11.486, 1.987);
    path(f, 52.911, 11.491, 52.928, -17.633, 1.921);
    path(f, -50.772, 11.566, -50.763, -10.426, 1.982);
    const walk = createPromenadeLayout(data, 233_962);
    walk(f, -41.216, 11.52, 46.283, 11.501, 2);

    for (let i = 0; i < 12; i++) {
        const u = -44.761 + i * 7.883;
        tree(u, 16.541 + Math.sin(i) * 1.177, 9.709 + Math.cos(i) * 3.827, i % 3 ? 7 : 0);
        plantedBed(u, 8.513, 0.973 + 0.169 * Math.cos(i * 5.713), 2);
    }
};

export const suvorovaServiceBoundary = [
    [-22.167, -10.083, -22.167, 15.327],
    [-22.167, 15.327, -3.213, 15.327],
    [2.841, 15.327, 15.105, 15.327],
    [15.105, 15.327, 15.105, -10.086],
];

const serviceYard = (data, {estate, apron, glow, tiles, path, block, entry}) => {
    const {f, tree, plantedBed, railing} = estate(3177);
    const walk = createPromenadeLayout(data, 524_877);

    for (const [x, z, u, v] of suvorovaServiceBoundary) {
        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z),
            0.224,
            2.184,
            'wall',
            Math.atan2(v - z, u - x),
        );
    }

    block(f, -0.252, 15.329, 6.176, 0.224, 3.257);
    block(f, -0.826, 8.885, 3.626, 2.364, 2.873);
    block(f, -0.012, 10.451, 1.698, 1.128, 0.488);
    glow(f, 0.112, 8.126, 3.341);
    glow(f, 2.052, 15.546, 2.552);
    entry(1215, 1, 283.529, 289.671);
    apron(f, -3.288, 18.691, 2.875, 24.209);
    apron(f, -21.848, -17.424, -14.442, 14.791);
    apron(f, -21.832, 11.632, 5.037, 14.978);

    tiles(
        f,
        [
            [-1.314, 8.854],
            [1.252, 8.845],
            [1.348, 14.615],
            [-1.319, 14.612],
        ],
        2,
    );

    tiles(
        f,
        [
            [-3.387, 14.718],
            [2.942, 14.718],
            [3.183, 20.402],
            [-3.624, 20.402],
        ],
        0,
    );

    for (const s of [-1, 1]) {
        railing(3.908 * s, 9.713, 11.622 * s, 9.713, 0x96_50_36, 0.559, 9);

        for (let i = 0; i < 8; i++) {
            plantedBed(s * (4.152 + i * 0.993), 8.745, 0.793 + 0.077 * Math.sin(i), i % 4 ? 1 : 2);
        }
    }

    for (const [x, z, h, k] of [
        [11.386, 12.359, 13.153, 6],
        [-11.348, 13.53, 10.387, 0],
        [8.909, 17.146, 9.548, 0],
        [-13.148, 17.557, 10.559, 7],
        [-18.691, 17.684, 12.571, 6],
    ]) {
        tree(x, z, h, k);
    }

    path(f, -25.289, 18.424, 17.348, 18.335, 1.854);
    walk(f, -17.534, 18.486, 12.861, 18.383, 1);
    const boiler = estate(3158, Math.PI);
    const g = boiler.f;
    apron(g, -14.432, 7.237, 10.631, 14.686);
    entry(1215, 1, 316.628, 323.14);
    apron(g, 4.117, 12.284, 10.625, 21.755);
    apron(g, -11.295, -12.855, -0.164, -7.191);
    path(g, -21.371, 15.388, 16.884, 15.259, 1.735);

    for (const [x, z, h, k] of [
        [-13.928, 10.14, 12.347, 0],
        [-7.921, 12.567, 10.157, 7],
        [14.412, 9.626, 9.922, 6],
        [12.858, 10.815, 8.249, 0],
    ]) {
        boiler.tree(x, z, h, k);
    }

    glow(g, 6.154, 7.926, 3.532, 0xff_d7_91);
};

export const suvorovaPyaterochkaBollards = [
    [8.514, 8.941],
    [8.501, 9.596],
    [9.113, 9.884],
    [11.115, 10.024],
    [14.709, 9.622],
];

const grocerySquare = (data, {estate, glow, apron, block, path, tiles}) => {
    const {f, tree, plantedBed} = estate(3166, Math.PI);
    apron(f, -21.068, 7.011, 18.652, 13.114);
    apron(f, -22.146, -12.855, -15.217, 12.244);
    apron(f, 15.596, -11.626, 19.455, 11.876);

    tiles(
        f,
        [
            [8.936, 7.015],
            [14.856, 7.026],
            [14.813, 9.847],
            [8.926, 9.813],
        ],
        0,
    );

    block(f, 11.63, 7.723, 3.027, 1.017, 3.094);
    block(f, 11.62, 9.064, 5.048, 1.135, 0.121);
    glow(f, 11.583, 8.783, 3.181, 0xff_ef_d7);
    glow(f, 1.917, 7.917, 3.718, 0xdc_ff_db);
    path(f, -25.006, 16.086, 13.731, 16.217, 1.394);
    createPromenadeLayout(data, 253_789)(f, -17.671, 16.205, 10.924, 16.185, 2);

    for (let i = 0; i < 8; i++) {
        const u = -17.494 + i * 4.783;
        tree(u, 20.23 + 1.919 * Math.sin(i), 8.94 + 2.812 * Math.cos(i), i % 3 ? 6 : 0);
        plantedBed(u + 1.324, 18.525, 1.187 + 0.346 * Math.sin(i * 3.171), i % 4 ? 2 : 1);
    }
};

const furnaceLane = (data, {estate, apron, glow, path, hedge}) => {
    const {f, tree, plantedBed} = estate(47);
    const walk = createPromenadeLayout(data, 691_416);
    apron(f, -25.734, -10.709, 42.769, -9.16);
    apron(f, -42.669, -1.535, -24.126, 0.285);
    apron(f, -46.535, -19.416, -40.361, 3.927);
    apron(f, 42.759, -12.381, 51.354, 5.073);
    apron(f, -41.643, -14.864, -26.49, -4.556);
    path(f, -26.629, -12.121, 46.683, -12.086, 1.864);
    path(f, -26.572, -12.075, -27.509, -3.514, 1.877);
    path(f, -26.667, -3.551, -42.597, -3.486, 1.757);
    walk(f, -17.373, -12.086, 32.322, -12.041, 2);
    glow(f, 27.816, 9.913, 2.867, 0xff_d2_94);
    glow(f, 43.376, -2.116, 3.983, 0xff_e6_bc);

    for (const [x, z, k] of [
        [-36.41, -16.533, 7],
        [-26.571, -16.293, 7],
        [-19.727, -14.873, 6],
        [-12.339, -15.86, 0],
        [11.523, -15.442, 0],
        [28.158, -14.949, 6],
        [32.715, -16.53, 7],
        [35.896, -15.844, 7],
        [48.895, -15.829, 6],
        [-46.749, -6.322, 0],
    ]) {
        tree(x, z, 9.078 + 2.717 * Math.sin(0.851 * x), k);
    }

    for (const [x, z, u, v] of [
        [-21.1, -13.775, -10.627, -13.801],
        [10.822, -13.883, 16.674, -13.874],
        [27.845, -13.819, 37.884, -13.847],
    ]) {
        hedge(f, x, z, u, v, 0.541, 11);
    }

    for (let i = 0; i < 36; i++) {
        const u = -22.071 + i * 1.825;
        plantedBed(u, -14.39 + Math.cos(i) * 0.338, 0.63 + 0.161 * Math.sin(i), i % 4 ? 3 : 2);
    }
};

export const suvorovaCourtyardBuildings = [
    // building id, turn, number of entrances, body height for shadows
    [3171, Math.PI, 2, 8.51],
    [3172, 0, 2, 8.51],
    [3173, 0, 2, 8.51],
    [3174, Math.PI, 1, 8.51],
    [3175, 0, 2, 7.77],
    [3176, 0, 2, 7.77],
    [3162, 0, 4, 15.294],
    [3164, 0, 4, 15.294],
    [2822, Math.PI, 5, 15.49],
    [2823, 0, 5, 15.49],
    [3167, 0, 5, 15.49],
];

const smallerCourts = (cityData, {estate, glow, pad, path, block, apron, tiles, entry}) => {
    const walk = createPromenadeLayout(cityData, 386_398);

    for (const [id, a, n] of suvorovaCourtyardBuildings) {
        const b = cityData.architecture[id];
        const {f, tree, bench, plantedBed, railing} = estate(id, a);
        const w = b.w * 0.5;
        const d = b.l * 0.5;
        const step = b.w / n;
        const garden = n < 4;
        const depth = garden ? d + 5.372 : d + 2.598;

        let lane;

        if (garden) {
            lane = depth + 0.294;
        } else if (id === 3162) {
            lane = 14.786;
        } else if (id === 3164) {
            lane = 12.184;
        } else {
            lane = id === 2822 ? 14.256 : 10.934;
        }

        path(f, -w + (id === 3164 ? 1.927 : 0.357), depth, w - 0.317, depth, 1.687);

        if (garden) {
            walk(f, -w + 1.549, depth, w - 1.812, depth, 1);
        }

        for (let i = 0; i < n; i++) {
            const u = (i + 0.5 - n * 0.5) * step;
            block(f, u, d + 0.541, 1.94, 0.982, 0.153);
            glow(f, u, d + 0.621, 2.573, 0xff_dd_b4);
            path(f, u, d + 1.593, u, lane, 1.568);

            if (garden) {
                bench(u + 3.517, depth - 1.455);

                for (const s of [-1, 1]) {
                    railing(
                        u + s * 1.487,
                        d + 2.733,
                        u + s * (step * 0.428),
                        d + 2.735,
                        0x54_67_50,
                        0.493,
                    );
                }
            }

            for (let j = 0; j < 5; j++) {
                const s = j < 3 ? -1 : 1;

                plantedBed(
                    u + s * (2.283 + 1.149 * (j % 3)),
                    d + 1.193,
                    0.839 + 0.239 * Math.sin(i + j),
                    j === 3 ? 1 : 2,
                );
            }

            if (garden || id === 2822 || id === 3162) {
                tree(
                    u - 4.431,
                    d + (garden ? 3.539 : 4.349),
                    8.349 + Math.sin(i + id),
                    i % 2 ? 7 : 0,
                );
            }

            tree(u - 2.536, -d - 4.713, 9.78 + 1.728 * Math.cos(i), i % 2 ? 0 : 6);
            tree(u + 3.773, -d - 6.546, 12.493 + 1.213 * Math.cos(i), i % 3 ? 7 : 6);

            for (let j = 0; j < 7; j++) {
                plantedBed(
                    u - 4.637 + j * 1.492,
                    -d - 2.172,
                    0.873 + 0.22 * Math.sin(i + j),
                    j === 0 ? 1 : 2,
                );
            }
        }

        if (id === 3175 || id === 3176) {
            path(f, 0, -12.713, 0.013, -23.148, 1.595);
            path(f, -w - 2.232, -12.697, w + 2.221, -12.697, 1.717);

            for (let j = -2; j <= 2; j++) {
                tree(3.441 + j * 7.496, -15.693, 9.244 + 2.382 * Math.cos(j), j === 1 ? 6 : 0);
            }
        }

        if (id === 3171 || id === 3174) {
            const edge = -w - (id === 3174 ? 4.046 : 1.972);
            path(f, edge, depth, -w + 0.394, depth, 1.56);
            path(f, edge, depth, edge, id === 3171 ? -17.521 : -18.422, 1.562);
        }

        if (id === 3171) {
            for (const x of [-15.406, -8.332, -3.558, 6.212, 12.72]) {
                tree(x, -9.491, 10.582 + 0.794 * Math.sin(x), x > 0 ? 6 : 7);
                plantedBed(x + 0.973, -8.44, 1.113, 2);
            }
        }

        if (id === 3172 || id === 3173) {
            const s = id === 3172 ? 1 : -1;

            for (const [x, z, k] of [
                [20.149, -10.389, 0],
                [17.114, -6.244, 7],
                [20.814, 6.013, 6],
                [17.991, 11.027, 0],
            ]) {
                tree(x * s, z, 9.819 + Math.sin(z) * 2.823, k);
                plantedBed((x - 0.776) * s, z + 0.497, 0.839, 2);
            }
        }

        if (id === 3172 || id === 3173) {
            path(f, 0, depth, id === 3172 ? 26.338 : -26.493, depth + 0.277, 1.645);
        }

        if (id === 3162) {
            pad(f, -7.33, -12.163, Math.PI, [true, false, true, false, true, true]);
            apron(f, -17.283, -20.218, 15.668, -14.921);
            apron(f, 13.757, -20.218, 42.673, -14.621);
            path(f, w + 2.047, -18.844, w + 2.061, 15.376, 1.417);
        }
    }

    const {f, tree, plantedBed, railing} = estate(3179, Math.PI);
    entry(1215, -1, 56.625, 72.842);

    tiles(
        f,
        [
            [-7.594, 5.286],
            [8.272, 5.289],
            [8.368, 16.573],
            [-7.618, 16.896],
        ],
        0,
    );

    apron(f, -10.829, 11.675, 7.862, 16.937);
    path(f, 0, 6.917, 0, 15.376, 1.902);
    block(f, 0, 5.773, 2.291, 1.324, 0.152);
    glow(f, 0, 5.411, 2.654, 0xff_ef_d7);
    glow(f, -3.924, 5.622, 3.396, 0xb5_cd_fb);

    for (const s of [-1, 1]) {
        railing(s * 1.273, 6.327, s * 1.273, 10.789, 0x32_38_38, 0.58, 9);
        railing(s * 1.275, 10.789, s * 7.262, 10.757, 0x32_38_38, 0.58, 9);

        for (let i = 0; i < 6; i++) {
            plantedBed(s * (1.828 + 0.811 * i), 9.549, 0.432 + 0.229 * Math.cos(i), 3);
        }

        tree(s * 6.949, 8.515, 12.611 + s * 0.563, 7, true);
        tree(s * 9.137, 3.972, 13.787, 6);
    }

    walk(f, -6.571, 11.597, 5.799, 11.603, 1);
};

export const suvorovaAngledWall = [
    [-30.65, 13.191],
    [-25.845, 13.228],
    [-25.824, 10.43],
    [-12.927, 10.44],
    [-12.851, 13.443],
    [0.547, 13.454],
    [0.579, 10.254],
    [8.377, 10.226],
    [8.414, -5.878],
    [4.613, -5.812],
    [4.659, -10.913],
    [9.955, -10.859],
    [9.929, -18.96],
    [18.626, -18.984],
    [18.579, -24.892],
    [24.576, -24.841],
    [24.648, -21.637],
    [30.65, -21.589],
    [30.65, -9.489],
    [19.147, -9.582],
    [19.066, 11.616],
    [12.669, 11.566],
    [12.606, 18.56],
    [4.411, 18.592],
    [4.348, 24.89],
    [-30.65, 24.89],
];

export const suvorova16LiftBays = [2, 7, 11];

export const suvorovaSlabBlocks = [
    [61, 0, 2],
    [62, 0, 1],
    [63, Math.PI, 1],
    [3161, 0, 4],
];

const innerCourts = (cityData, {estate, pad, path, apron}) => {
    const walk = createPromenadeLayout(cityData, 75_431);

    for (const [id, a, n] of suvorovaSlabBlocks) {
        const b = cityData.architecture[id];
        const {f, porch, tree, bench, plantedBed, railing} = estate(id, a);
        const w = b.w * 0.5;
        const d = b.l * 0.5;
        const step = b.w / n;
        const slab = id === 3161;

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - n * 0.5) * step;
            porch(x, d + 0.169);
            let reach;

            if (id === 62) {
                reach = 21.736;
            } else if (id === 63) {
                reach = 17.345;
            } else {
                reach = id === 61 ? 11.95 : 16.224;
            }

            path(f, x, d + 3.291, x, reach, 2.177);
            bench(x + 4.704, d + 3.356);

            for (const s of [-1, 1]) {
                for (let j = 0; j < 5; j++) {
                    plantedBed(
                        x + s * (2.829 + j * 1.214),
                        d + 2.146,
                        0.843 + 0.182 * Math.sin(i + j),
                        j % 3 ? 2 : 1,
                    );
                }

                if (id === 62 && s < 0) {
                    continue;
                }

                railing(x + s * 2.568, d + 2.825, x + s * 8.789, d + 2.849, 0x90_4d_39, 0.514);
                tree(x + 6.657 * s, d + 3.179, 9.731 + 1.482 * Math.cos(i), s > 0 ? 6 : 0);
                tree(x + s * 5.363, -d - 5.139, 12.182 + 2.697 * Math.sin(i), i % 2 ? 7 : 0);

                for (let j = 0; j < 7; j++) {
                    plantedBed(
                        x + s * (2.241 + j * 1.181),
                        -d - 2.161,
                        0.873 + 0.193 * Math.sin(j),
                        2,
                    );
                }
            }
        }

        if (slab) {
            path(f, -w, 11.347, w + 4.536, 11.229, 1.832);
            path(f, -w, -12.102, w + 6.674, -12.213, 1.773);
            walk(f, -40.367, 11.361, 39.692, 11.228, 3);
            walk(f, -36.329, -12.094, 43.211, -12.204, 2);
            apron(f, -37.136, 15.711, 51.683, 20.387);
            apron(f, 43.943, -19.879, 51.628, 20.183);
            apron(f, -42.973, -18.31, 50.438, -14.279);
            pad(f, 19.259, 23.091, Math.PI, [true, false, true, false, true, true, true]);

            for (let j = 0; j < 10; j++) {
                tree(-38.711 + j * 8.364, -20.037, 8.886 + 2.847 * Math.sin(j), j % 2 ? 6 : 0);
            }
        } else if (id === 61) {
            path(f, -25.101, 11.164, 23.46, 12.887, 1.918);
            path(f, -23.814, -14.532, 25.162, -14.798, 1.742);
            path(f, 0.044, -14.731, -0.404, -23.523, 1.78);
            walk(f, -21.151, 11.326, 19.892, 12.732, 1);
            path(f, -28.139, 12.32, -38.656, 6.615, 1.867);
            path(f, -64.89, 3.221, -38.669, 6.591, 1.915);
            path(f, -64.89, 3.221, -64.912, -8.006, 1.828);
            path(f, -64.889, 3.226, -72.892, -4.322, 1.972);
            path(f, -28.122, 12.326, -25.095, 11.174, 1.918);
            walk(f, -63.776, 3.351, -39.374, 6.473, 2);
            pad(f, -16.144, -20.097, 0, [true, true, false, true, false, true]);
            apron(f, -25.987, -27.838, -0.178, -22.943);

            for (let i = 0; i < 8; i++) {
                tree(
                    14.058 - 8.864 * i,
                    17.92 + 0.563 * Math.sin(i),
                    10.618 + 2.799 * Math.cos(i),
                    i % 3 ? 7 : 6,
                );
            }
        }
    }

    const {f, tree, plantedBed, porch, bench, railing} = estate(3160);
    const b = cityData.architecture[3160];

    addBuildingVolumes(b, f, [
        [-30.646, 12.085, 4.362, 24.886, b.height],
        [4.326, 10.954, 12.684, 18.575, b.height],
        [8.395, -10.957, 19.112, 11.613, b.height],
        [10.025, -18.961, 18.609, -10.966, b.height],
        [18.639, -21.652, 30.639, -9.531, b.height],
        [4.643, -10.909, 10.134, -5.817, b.height],
    ]);

    for (const i of suvorova16LiftBays) {
        const [x, z] = suvorovaAngledWall[i],
            [u, v] = suvorovaAngledWall[i + 1];

        porch((x + u) * 0.5, (z + v) * 0.5, Math.atan2(z - v, x - u));
    }

    path(f, -19.387, 7.253, -19.398, -1.511, 2.482);
    path(f, 5.189, 2.121, -9.792, 2.067, 2.304);
    path(f, 6.779, -14.937, -8.721, -14.848, 2.006);
    path(f, -24.943, 6.447, 3.968, 6.719, 1.633);
    path(f, 3.969, 6.747, 3.916, 2.13, 1.756);
    path(f, 3.943, 2.13, -1.533, -14.649, 1.661);
    walk(f, -23.159, 6.483, 2.811, 6.741, 1);
    bench(-22.743, 7.918, Math.PI);
    bench(-14.694, 8.21, Math.PI);
    bench(0.255, 8.486, Math.PI);
    bench(6.225, -2.841, Math.PI * 0.5);
    railing(-16.129, 9.319, -8.594, 9.337, 0xb5_45_2c, 0.524);
    railing(0.732, -1.668, -2.713, -12.146, 0xdf_94_2f, 0.601);
    apron(f, -36.513, 25.822, 22.214, 32.367);
    apron(f, 21.977, -4.381, 32.476, 21.119);
    apron(f, 15.083, 19.711, 24.314, 29.183);
    pad(f, 24.681, 6.877, Math.PI * 0.5, [false, true, true, true, false, true]);

    for (const [x, z, h, k] of [
        [-12.107, 8.512, 7.891, 0],
        [-8.336, 9.552, 9.732, 6],
        [1.874, -2.197, 8.817, 0],
        [3.981, -11.75, 7.96, 6],
        [5.711, -17.731, 8.965, 7],
        [-26.178, 6.779, 9.483, 6],
        [-32.891, 16.627, 9.68, 6],
        [-33.518, 19.984, 10.46, 7],
        [-3.29, -26.192, 11.36, 6],
        [2.611, -33.145, 8.119, 0],
        [6.646, -23.076, 9.798, 0],
        [25.68, -25.764, 10.838, 7],
    ]) {
        tree(x, z, h, k);
    }

    for (let i = 0; i < 12; i++) {
        plantedBed(-12.144 + i * 0.931, 10.798, 0.892 + 0.141 * Math.cos(i), i % 4 ? 2 : 1);
        plantedBed(-2.187 + i * 0.251, -12.123 + i * 0.832, 0.822 + 0.178 * Math.cos(i), 2);
    }
};

export const prepareSuvorovaGardens = (cityData, helpers) => {
    socialGarden(cityData, helpers);
    radiusYard(helpers);
    twinYards(cityData, helpers);
    seventeenB(cityData, helpers);
    serviceYard(cityData, helpers);
    grocerySquare(cityData, helpers);
    furnaceLane(cityData, helpers);
    smallerCourts(cityData, helpers);
    innerCourts(cityData, helpers);
};
