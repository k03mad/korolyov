import {addFenceColliders} from '../../buildings/courtyard-layout.js';

import {stationYard} from './station-yard-plan.js';

const {PI} = Math;
export const flats = [2398, 2400, 2401];

// за торцом дома 4 проезд раздваивается и огибает стоянку у контейнерной площадки
export const alignMarksaDrives = links => {
    const east = [-29_939, -10_942];
    const west = [-30_087, -11_092];
    const south = [-30_272, -10_609];

    const lane = links[655];
    lane[5].splice(10, 0, ...east);
    lane[5].splice(-2, 2, ...west, -30_094, -11_043, -30_219, -10_952, -30_242, -10_921, ...south);
    lane[6] = [0, 3, 4, 5, 7, 8, 12];
    links[678][5].splice(-2, 2, -30_780, -10_708, -30_674, -10_660, ...south);
    links[678][6] = [0, 1, 4];
    links[680][5].splice(0, 2, ...south, -30_198, -10_603);
    links[680][6] = [0, 2, 4];
    links.push([0, 0, 46, 1, 0, [...west, ...east], [0, 1]]);
};

export const porchSize = (id, i) => {
    const counts = {2398: [1, 2, 1, 3], 2400: [4, 3, 3, 2], 2401: [1, 1, 2, 3]};
    const count = counts[id][i];
    return [count, 1.173 + (count - 1) * 0.306];
};

export const bins = [86.271, -3.992];
export const playOrigin = [118.808, -60.935];
export const playBounds = [-3.28, -15.149, 3.956, 11.593];
export const gymBounds = [-3.348, 14.243, 2.875, 20.462];

export const castle = [0.814, 2.938];
export const swings = [-0.276, -10.668];
export const ladder = [2.342, 9.477];
export const rocker = [-1.752, 7.513];
export const wheel = [2.334, -8.191];
export const sandpit = [-2.311, -19.145];
export const bars = [-0.778, 16.384];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;

    for (const a of [x, u]) {
        draw(a, z, a, -6.947);
        draw(a, -4.897, a, 5.75);
        draw(a, 7.548, a, v);
    }

    draw(x, z, u, z);
    draw(x, v, 0.372, v);
    draw(1.998, v, u, v);
};

const prepareBirchPlayground = (cityData, {path, apron, block}, {f, tree, bench, railing}) => {
    const cover = cityData.plantingCover;
    apron(f, ...playBounds, -0.024, cover);
    apron(f, ...gymBounds, -0.024, cover);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.638,
        ),
    );

    const [x, z] = castle;
    block(f, x, z, 1.608, 9.847, 3.926, 'rail');
    block(f, x - 1.97, z + 0.258, 2.712, 2.652, 2.342, 'rail');
    block(f, ...swings, 3.679, 1.837, 2.589, 'rail');
    block(f, ...ladder, 1.952, 1.219, 2.173, 'rail');
    block(f, ...rocker, 1.338, 0.536, 0.956, 'rail');
    block(f, ...wheel, 1.867, 1.867, 1.037, 'rail');
    block(f, ...sandpit, 2.589, 2.231, 2.032, 'rail');
    block(f, ...bars, 3.569, 1.794, 2.694, 'rail');
    block(f, 0.719, 18.632, 0.663, 2.511, 1.252, 'rail');
    bench(-2.516, -16.376, 0);
    bench(-2.601, -2.047, -PI * 0.5);
    bench(3.287, -13.619, PI * 0.5);
    bench(-2.542, 9.987, -PI * 0.5);

    for (const sign of [-1, 1]) {
        path(f, sign * 3.134, -5.921, sign * 5.947, -5.929, 1.462, 1);
        path(f, sign * 3.184, 6.661, sign * 5.852, 6.661, 1.476, 1);
    }

    path(f, 1.166, 11.387, 1.168, 14.431, 1.442, 1);
    railing(3.512, 13.269, 3.528, 21.164, 0x24_58_3d, 0.557);

    for (const [u, v] of [
        [-3.506, -0.619],
        [-3.607, 3.025],
        [3.276, 14.085],
        [0.507, 22.968],
        [-3.84, 22.058],
        [0.985, -17.438],
        [-3.964, -8.557],
        [4.579, -3.695],
        [4.343, 4.132],
        [4.478, 10.536],
    ]) {
        tree(u, v, 13.771 + Math.sin(v) * 1.527, 6, true);
    }
};

const prepareEntrances = (cityData, {estate, block, path, glow}) => {
    for (const id of flats) {
        const {f, plantedBed, tree, railing} = estate(id, PI);
        const b = cityData.architecture[id];
        const d = b.l * 0.5;

        if (id === 2401) {
            block(f, -b.w * 0.5 - 0.323, -d + 1.011, 0.648, 0.937, 2.237, 'metal');
        }

        const distances = {
            2398: [3.345, 3.461, 3.662, 3.849],
            2400: [5.931, 5.91, 8.169, 9.423],
            2401: [3.996, 4.027, 3.963, 3.951],
        }[id];

        for (let i = 0; i < 4; i++) {
            const mid = b.w * (i - 1.5) * 0.25;
            const [n, end] = porchSize(id, i);
            const reach = distances[i];
            block(f, mid, d + end * 0.5, 1.932, end, n * 0.143);
            path(f, mid, d + end + 0.066, mid, d + reach, 1.825, 1);
            glow(f, mid + 0.919, d + 0.273, n * 0.143 + 2.087);

            for (const sign of [-1, 1]) {
                const z = d + Math.min(2.077, reach - 0.872);

                for (let j = 0; j < 5; j++) {
                    const u = mid + sign * (2.144 + j * 1.334);

                    plantedBed(
                        u,
                        z - 0.225 + 0.237 * Math.sin(u),
                        0.722 + 0.303 * Math.cos(u * 0.432),
                        i === 2 && j < 2 ? 1 : 2,
                    );

                    if (id === 2400 && j < 3) {
                        plantedBed(u, d + reach - 1.101, 0.886, 2);
                    }
                }
            }

            if (id === 2401) {
                if (i !== 1) {
                    tree(mid + 5.054, d + 1.762, 10.553 + 1.617 * i, i === 0 ? 6 : 0, true);
                }
            } else if (id === 2398) {
                tree(mid - 5.871, d + 1.735, 11.313 + Math.sin(i) * 2.381, i === 0 ? 0 : 6, true);
                tree(mid + 4.962, d + 1.683, 10.278 + Math.sin(i) * 3.831, 0, true);
            } else {
                tree(mid - 5.051, d + 2.037, 12.148 + 2.928 * Math.cos(i), 0, true);
                tree(mid + 6.142, d + 2.743, 14.927 - 0.633 * i, 6, true);
            }

            if (id === 2398 && i < 3) {
                railing(
                    mid + 1.236,
                    d + 2.574,
                    mid + b.w * 0.25 - 1.217,
                    d + 2.778,
                    0x27_60_44,
                    0.431,
                );
            }
        }
    }
};

// продольные места вдоль проезда и поперечные карманы у торцов
const rows = [
    [114.042, -80.399, 8, -0.049, 5.976, 0, [2, 4]],
    [121.034, -81.486, 1, 0, 2.979, PI * 0.5, []],
    [114.577, -92.482, 4, 2.885, 0, 0, []],
    [101.931, -9.28, 8, 0, 2.832, PI * 0.5, [3]],
    [90.516, -12.04, 3, 0, 2.792, PI * 0.5, [2]],
    [90.747, 3.427, 4, 0, 2.779, PI * 0.5, [1]],
    [46.832, 10.336, 3, 2.573, 0.925, 0.268, [1]],
    [56.208, 12.813, 8, 2.843, 0.053, 0, [4]],
    [113.974, -20.277, 4, 2.224, 1.771, 0.675, []],
];

export const placeMarksaCars = (park, frame, corner = false) => {
    const f = frame(...stationYard);
    const car = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.014, true);

    if (corner) {
        car(111.704, -22.041, 0.674);
        return;
    }

    for (const [x, z, count, dx, dz, angle, gaps] of rows) {
        for (let i = 0; i < count; i++) {
            if (!gaps.includes(i)) {
                const seed = x + z * 0.37 + i * 1.561;

                car(
                    x + dx * i + 0.09 * Math.sin(seed),
                    z + dz * i + 0.131 * Math.cos(seed),
                    angle + 0.051 * Math.sin(i + z) + (Math.cos(seed * 2.35) > 0 ? PI : 0),
                );
            }
        }
    }
};

const prepareParking = (cityData, {apron, tiles, entry, block, kerb}, f) => {
    const cover = cityData.plantingCover;

    for (const bounds of [
        [111.723, -83.823, 115.479, -35.051],
        [117.936, -83.742, 125.046, -79.862],
        [111.887, -95.522, 124.121, -88.372],
        [86.938, -15.977, 105.272, 14.653],
        [85.067, -8.333, 88.424, 0.357],
        [86.039, 11.761, 99.906, 18.689],
        [54.19, 10.117, 78.146, 17.963],
    ]) {
        apron(f, ...bounds, -0.024, cover);
    }

    for (const outline of [
        [
            [43.427, 6.151],
            [54.273, 10.122],
            [54.219, 17.476],
            [43.418, 14.768],
        ],
        [
            [109.158, -29.614],
            [125.687, -16.973],
            [120.127, -10.137],
            [103.634, -23.153],
        ],
    ]) {
        tiles(f, outline, 'asphalt', -0.024, cover);
    }

    for (const [id, side, start, end] of [
        [678, 1, 16.814, 52.61],
        [655, 1, 311.1, 354.1],
        [655, 1, 357.21, 370.01],
        [655, -1, 378.139, 425.747],
        [655, 1, 430.244, 482.73],
        [655, -1, 430.244, 482.73],
        [3162, -1, 0, 21.072],
    ]) {
        entry(id, side, start, end);
    }

    block(f, ...bins, 2.552, 6.665, 2.517, 'rail');
    block(f, bins[0] + 0.361, bins[1] - 4.151, 1.08, 1.258, 1.95, 'rail');

    kerb(
        f,
        [
            [105.403, -15.66],
            [105.406, 14.623],
        ],
        0.774,
    );

    kerb(
        f,
        [
            [78.114, 10.103],
            [54.137, 10.104],
            [43.582, 6.239],
        ],
        0.724,
    );
};

const prepareGrove = ({path}, {f, tree, plantedBed}) => {
    for (const line of [
        [
            [64.3, -47.51],
            [61.99, -63.74],
            [51.12, -91.691],
            [50.217, -99.063],
        ],
        [
            [51.126, -48.55],
            [61.99, -63.74],
            [81.042, -102.052],
        ],
        [
            [64.3, -47.51],
            [71.7, -30.643],
            [82.982, -18.281],
            [93.832, -13.526],
        ],
    ]) {
        for (let i = 1; i < line.length; i++) {
            path(f, ...line[i - 1], ...line[i], 1.412, 1);
        }
    }

    for (const [x, z, k] of [
        [53.578, -95.863, 6],
        [59.072, -98.713, 6],
        [74.631, -97.093, 0],
        [86.859, -89.624, 6],
        [62.835, -90.716, 6],
        [55.596, -82.657, 0],
        [64.293, -81.381, 6],
        [78.711, -81.53, 6],
        [61.187, -74.775, 6],
        [72.714, -71.142, 6],
        [85.019, -73.474, 6],
        [77.006, -66.828, 0],
        [66.075, -59.781, 0],
        [85.162, -61.901, 6],
        [55.914, -60.769, 6],
        [60.494, -54.739, 6],
        [72.396, -54.589, 6],
        [81.417, -52.343, 0],
        [86.029, -44.647, 0],
        [70.364, -41.302, 6],
        [79.461, -37.14, 6],
        [86.272, -31.592, 0],
        [63.828, -27.693, 6],
        [72.389, -20.56, 6],
        [76.657, -17.413, 0],
        [82.152, -10.141, 6],
        [70.171, -11.584, 0],
        [82.164, -3.128, 6],
        [83.621, 4.32, 0],
        [79.613, 10.162, 6],
        [67.91, 4.122, 0],
        [65.13, 7.832, 6],
        [107.716, -11.612, 6],
        [115.673, -7.067, 0],
        [122.647, -8.024, 0],
        [111.432, -1.364, 6],
        [119.415, 3.076, 0],
        [108.033, 9.723, 6],
        [113.418, 9.643, 0],
        [120.82, 9.117, 6],
    ]) {
        tree(x, z, 12.513 + Math.cos(x + z) * 3.234, k, true);

        if (k === 0) {
            plantedBed(x - 0.74, z + 0.598, 1.092, 2);
        }
    }
};

export const prepareMarksaFlats = (cityData, helpers) => {
    const {estate, frame} = helpers;
    const plot = estate(frame(...stationYard));
    prepareEntrances(cityData, helpers);
    prepareParking(cityData, helpers, plot.f);
    prepareBirchPlayground(cityData, helpers, estate(frame(...plot.f.at(...playOrigin), plot.f.a)));
    prepareGrove(helpers, plot);
};
