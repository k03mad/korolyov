import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

const pavement = (tiles, f, x, z, u, v, material = 3) =>
    tiles(
        f,
        [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ],
        material,
    );

export const TSIOLKOVSKOGO_MAGNIT_PODIUM = 12.385;

const supports = (block, f, x, z) => {
    block(f, x, z - 0.965, 4.319, 1.942, 0.409);
    block(f, x, z - 2.243, 2.964, 0.829, 1.239);
};

const houseOfEngineers = (cityData, {estate, tiles, path, glow, hedge, block, apron}, walk) => {
    const b = cityData.architecture[2464];
    const {f, tree, plantedBed, bench} = estate(b, PI);

    addBuildingVolumes(b, f, [
        [-34.438, -10.821, -23.115, 10.333, 18.219],
        [-23.185, -0.169, 34.457, 10.839, 18.219],
    ]);

    pavement(tiles, f, -34.457, 10.131, 34.75, 15.863, 2);
    pavement(tiles, f, -44.287, -13.513, -34.398, 15.936, 2);
    path(f, -37.221, -10.111, -37.221, 11.948, 1.975);
    walk(f, -37.221, -10.112, -37.221, 11.948, 2);
    walk(f, -30.631, 12.919, 31.832, 12.823, 3);

    for (const [x, z, u, v] of [
        [-30.886, 15.114, -17.525, 15.038],
        [-15.142, 14.986, -4.768, 14.795],
        [-2.117, 14.731, 12.306, 14.507],
        [14.812, 14.381, 28.156, 14.198],
    ]) {
        hedge(f, x, z, u, v, 0.716, 11);
    }

    for (const [x, z] of [
        [-29.418, 10.971],
        [-34.699, -7.919],
        [-34.717, 7.357],
        [-18.165, 11.063],
        [-7.143, 11.214],
        [3.214, 11.046],
        [18.156, 11.037],
        [28.717, 11.5],
    ]) {
        glow(f, x, z, 3.257, 0xff_e6_c6);
    }

    apron(f, -48.129, -20.264, 28.765, -14.761);
    path(f, -43.129, -12.519, -21.726, -12.509, 1.848);
    path(f, -21.732, -12.496, -21.768, -5.831, 1.728);
    path(f, -21.738, -5.812, 32.165, -5.864, 1.777);

    for (const x of [-11.239, 5.823, 22.871]) {
        supports(block, f, x, -0.235);
        path(f, x, -5.796, x, -3.38, 1.532);
        glow(f, x, -1.672, 3.128);
        bench(x + 3.611, -3.168, 0);

        for (const s of [-1, 1]) {
            const u = x + s * 4.137;
            tree(u, -10.199 + Math.cos(u), 12.638 + 3.429 * Math.sin(s + u), s > 0 ? 6 : 1);
            plantedBed(u, -7.491, 0.786, 0);
            plantedBed(u - 1.397, -7.515, 1.187, 2);
        }
    }
};

const magnitSquare = (cityData, {estate, tiles, path, glow, block, entry, apron}, walk) => {
    const b = cityData.architecture[2499];
    const {f, tree, plantedBed, bench} = estate(b, PI);

    addBuildingVolumes(b, f, [
        [-26.502, -5.239, 26.555, 5.132, 27.979],
        [-25.529, 5.119, 25.927, TSIOLKOVSKOGO_MAGNIT_PODIUM, 4.657],
    ]);

    block(f, 0.18, 8.48, 51.519, 7.823, 4.621);
    apron(f, -26.383, 11.452, 26.424, 20.247);
    apron(f, 5.23, 20.2, 21.63, 24.03);
    entry(740, 1, 279.318, 295.697);
    path(f, -25.438, 15.851, 25.426, 15.809, 1.716);
    path(f, -14.022, 13.245, -13.972, 18.726, 1.317);
    path(f, 17.716, 12.957, 17.683, 18.975, 1.478);

    for (const x of [13.279, 22.697]) {
        block(f, x, 14.348, 0.557, 0.667, 3.781);
    }

    block(f, -3.648, 12.925, 2.638, 1.037, 1.556);

    for (const x of [-17.444, 3.231, 17.437]) {
        glow(f, x, 13.01, 3.217, 0xff_ed_d7);
    }

    walk(f, -20.812, 16.952, 22.819, 16.953, 2);
    pavement(tiles, f, -26.477, -9.897, 26.718, -5.336);
    path(f, -24.735, -9.011, 23.217, -9.044, 1.819);

    for (const x of [-17.8, 0, 17.2]) {
        supports(block, f, x, -5.246);
        glow(f, x, -6.507, 2.817, 0xff_c4_78);
        bench(x + 4.693, -7.556, 0);

        for (const s of [-1, 1]) {
            const u = x + s * 4.532;
            tree(u, -14.962 + Math.cos(u), 10.674 + 3.819 * Math.sin(s + u), s > 0 ? 6 : 0);
            plantedBed(u, -11.327, 1.113, 2);
        }
    }
};

const physicians = (cityData, {estate, tiles, path, glow, hedge, block, apron}, walk) => {
    const b = cityData.architecture[2500];
    const {f, tree, plantedBed, bench} = estate(b, PI);

    addBuildingVolumes(b, f, [
        [-40.126, -5.514, 40.172, 5.392, 18.097],
        [40.083, -5.53, 44.667, 2.127, 3.349],
    ]);

    pavement(tiles, f, -41.443, 5.219, 43.958, 9.622, 2);
    pavement(tiles, f, 39.43, 1.779, 45.297, 7.597, 2);
    path(f, 42.57, 2.467, 42.55, 9.432, 1.911);
    walk(f, -32.697, 8.392, 37.928, 8.543, 4);
    block(f, 42.364, -1.685, 4.561, 7.667, 3.344);
    glow(f, 42.331, 2.375, 3.127, 0xfc_c0_db);

    for (const [x, z] of [
        [-30.551, 5.461],
        [-11.212, 5.598],
        [12.471, 5.607],
        [35.115, 5.692],
    ]) {
        glow(f, x, z, 3.155, 0xff_db_b6);
    }

    apron(f, -40.979, -17.381, 41.151, -11.214);
    path(f, -38.731, -9.736, 38.129, -9.768, 1.53);
    path(f, 46.837, 7.661, 46.612, -15.977, 2.037);
    path(f, -39.563, -9.791, -39.582, -12.643, 1.538);

    for (const [j, x] of [-32.188, -11.241, 10.384, 31.307].entries()) {
        block(f, x, -6.167, 1.827, 1.236, 1.17);
        path(f, x, -7.144, x, -10.511, 1.567);
        glow(f, x, -6.229, 3.017, 0xff_df_b5);
        const u = j % 2 === 0 ? x + 5.357 : x - 5.451;
        plantedBed(u, -7.296, 1.639, 2);
        tree(x - 5.067, -18.685 + Math.sin(j) * 0.404, 16.151 - j * 0.762, j % 2 ? 7 : 1);
        bench(x + 3.285, -8.023, 0);
    }

    block(f, -34.938, -6.449, 2.612, 1.633, 1.351);
    glow(f, -34.938, -6.412, 3.228);

    for (const [x, u] of [
        [-36.682, -22.92],
        [-19.977, -4.417],
        [-1.137, 11.629],
        [17.083, 23.229],
        [26.113, 38.62],
    ]) {
        hedge(f, x, 9.618, u, 9.629, 0.608, 11);
        const t = x + (u - x) * 0.64;
        tree(t, 9.45, 12.887 + Math.sin(u) * 2.617, 7, true, true);
    }
};

const offices = (cityData, {estate, tiles, path, glow, hedge, block, apron}, walk) => {
    const b = cityData.architecture[2465];
    const {f, tree, plantedBed, bench, railing} = estate(b);

    addBuildingVolumes(b, f, [
        [-30.186, -15.047, -16.138, 15.051, 15.026],
        [-16.156, 3.456, 15.023, 15.067, 15.037],
        [14.977, -4.605, 30.284, 15.055, 15.026],
    ]);

    pavement(tiles, f, -33.737, 19.998, 34.696, 23.994, 2);
    pavement(tiles, f, 30.119, -9.467, 35.143, 23.914, 2);
    path(f, -33.437, 21.313, 34.551, 21.444, 2.934, 2);
    walk(f, -30.697, 21.432, 29.415, 21.541, 3);

    for (const x of [-17.474, 0.237]) {
        pavement(tiles, f, x - 2.769, 14.793, x + 2.724, 20.336, 3);
        block(f, x, 16.876, 5.198, 3.602, 1.693);
        block(f, x - 6.339, 16.214, 7.181, 1.338, 1.398);
        glow(f, x, 16.703, 3.431);
    }

    block(f, 32.159, 6.878, 3.602, 5.189, 1.635);
    block(f, 31.482, 0.55, 1.376, 7.133, 1.289);
    glow(f, 31.726, 6.899, 3.364);
    path(f, 34.687, -10.918, 34.693, 20.844, 1.579, 1);
    path(f, 34.146, -10.909, 10.411, -10.994, 1.539);
    path(f, -20.408, -19.588, -10.956, -19.603, 1.697);
    apron(f, -35.675, -30.158, 36.121, -21.396);
    apron(f, -13.859, -22.354, 11.935, -5.664);

    for (const [a, officesB] of [
        [-27.823, -21.31],
        [-13.918, -3.365],
        [3.692, 27.41],
    ]) {
        for (let i = 0; i < Math.floor((officesB - a) / 2.224); i++) {
            plantedBed(a + 1.062 + 2.194 * i, 19.077, 0.936, i % 2 ? 0 : 1);
        }

        hedge(f, a, 18.913, officesB, 18.928, 0.548, 11);
    }

    for (const [i, x] of [
        -32.78, -24.691, -15.198, -6.841, 4.913, 15.314, 22.657, 30.146,
    ].entries()) {
        const z = 24.257 + x * 0.024;
        tree(x, z, 13.119 + Math.sin(i * 3.761) * 2.087, i % 3 ? 7 : 6, true, true);
        bench(x - 2.856, z - 0.519, PI);
    }

    for (const [x, z] of [
        [-33.981, -8.066],
        [-33.819, 1.542],
        [-33.707, 15.834],
        [-18.28, -18.673],
        [32.537, 14.624],
        [18.138, -9.153],
        [23.009, 17.531],
        [8.892, 17.604],
    ]) {
        tree(x, z, 12.343 + Math.sin(x) * 3.836, x > 0 ? 1 : 6);
    }

    for (const z of [11.239, 18.17]) {
        railing(30.295, z, 32.681, z, 0x3f_45_40, 0.628);
    }

    railing(32.681, 11.239, 32.679, 18.164, 0x3f_45_40, 0.628);
    hedge(f, -31.205, 24.132, 33.247, 25.391, 0.576, 11);
};

const redBase = (cityData, {estate, tiles, path, glow, hedge, apron, block, pad}, walk) => {
    const b = cityData.architecture[2906];
    const {f, tree, plantedBed, bench} = estate(b);

    addBuildingVolumes(b, f, [
        [-33.379, -9.767, -22.712, 10.324, 16.31],
        [-22.724, -2.974, 24.106, 10.339, 16.31],
        [24.075, -10.152, 33.45, 10.36, 16.31],
    ]);

    pavement(tiles, f, -42.379, -11.683, -39.476, 31.762, 2);
    walk(f, -41.243, -12.778, -41.155, 26.269, 2);
    path(f, -37.655, -13.615, -37.676, 28.785, 1.913);
    path(f, -37.645, 14.372, 24.69, 14.177, 1.829);
    path(f, -37.637, -13.619, 36.616, -13.627, 1.841);
    path(f, 36.516, -13.621, 36.621, 14.078, 1.791);
    apron(f, -25.479, -21.858, 35.815, -14.635);
    apron(f, 35.507, -20.475, 41.176, 14.762);

    pad(f, 1.296, -10.171, PI, [
        true,
        true,
        false,
        true,
        false,
        true,
        true,
        true,
        true,
        false,
        true,
        false,
        true,
    ]);

    for (const x of [-18.011, 0.712, 16.314]) {
        path(f, x, -5.768, x, -7.338, 1.429);
        block(f, x, -4.179, 2.767, 2.231, 1.131);
        glow(f, x, -4.255, 2.973);
        bench(x + 3.124, -5.172, 0);
    }

    path(f, -19.814, -7.184, 19.82, -7.151, 1.354);

    for (const x of [-21.622, 23.024]) {
        block(f, x, -6.182, 2.226, 2.773, 1.243);
        glow(f, x, -6.117, 2.775);
        path(f, x > 0 ? 19.928 : -18.345, -7.317, x > 0 ? 19.936 : -18.356, -14.416, 1.613);
    }

    for (let i = 0; i <= 8; i++) {
        const u = i * 7.665 - 30.568;
        tree(u, 17.416 + 1.683 * Math.sin(i), 14.7 + Math.sin(u) * 3.161, i % 2 ? 6 : 1);
        plantedBed(u, 12.361, 1.574, i % 2);

        if (i > 0 && i < 7) {
            tree(u, -24.431, 12.781 + Math.sin(u * 2) * 2.479, i % 3 ? 6 : 1);
        }
    }

    for (const z of [-8.736, -1.638, 6.032, 12.276, 20.144]) {
        tree(-35.336, z, 14.814 + Math.cos(z) * 2.917, z > 0 ? 0 : 1);
        plantedBed(-34.526, z, 1.118, 2);
    }

    hedge(f, -43.617, -17.913, -43.511, 26.611, 0.668, 11);
};

const atPlov = (cityData, {estate, glow, hedge, tiles, apron, pad, path}, walk) => {
    const b = cityData.architecture[2905];
    const {f, tree, plantedBed, bench} = estate(b);

    addBuildingVolumes(b, f, [
        [-13.381, -3.948, 13.186, 10.342, 4.506],
        [0.695, -10.147, 12.761, -3.934, 4.519],
    ]);

    pavement(tiles, f, -15.914, 10.246, 18.266, 13.529, 2);
    pavement(tiles, f, 12.879, -10.994, 18.143, 12.084, 2);
    path(f, 16.056, -9.632, 16.157, 12.066, 2.166);
    walk(f, -12.918, 12.063, 11.839, 12.098, 2);
    apron(f, -15.747, -15.786, 14.818, -10.789);
    apron(f, -13.263, -10.863, 0.773, -4.153);
    apron(f, 17.578, -11.521, 25.774, 10.767);
    apron(f, 24.333, -3.412, 34.268, 8.698);
    pad(f, 20.117, -0.534, -PI * 0.5, [true, true, false, false, true, true], 2.676);
    hedge(f, -23.817, 13.836, 18.068, 14.847, 0.722, 11);

    for (const [x, z] of [
        [-18.232, 9.218],
        [-15.138, -1.914],
        [-3.116, -18.848],
        [8.138, -18.712],
        [15.047, 6.252],
        [15.032, 13.841],
    ]) {
        tree(x, z, 11.381 + Math.sin(x) * 2.814, z > 0 ? 0 : 6, true, true);
        plantedBed(x, z, 0.978, 2);
    }

    bench(6.589, 10.949, 0);
    bench(14.026, 3.853, -PI * 0.5);

    for (const x of [-6.776, 0.317, 8.075, 10.617]) {
        glow(f, x, 10.948, 3.046, 0xff_d6_97);
    }

    glow(f, 13.863, 1.378, 3.015, 0xff_d4_93);
};

export const prepareTsiolkovskogoGrounds = (cityData, helpers) => {
    const walk = createPromenadeLayout(cityData, 582_071);
    houseOfEngineers(cityData, helpers, walk);
    magnitSquare(cityData, helpers, walk);
    physicians(cityData, helpers, walk);
    offices(cityData, helpers, walk);
    redBase(cityData, helpers, walk);
    atPlov(cityData, helpers, walk);
};
