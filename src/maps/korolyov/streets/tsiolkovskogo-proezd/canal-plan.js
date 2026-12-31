import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const canalWorkshops = [
    [41, [4, 3, 10.83]],
    [42, [4, 1, 8.67]],
    [2729, [4, 2, 7.64]],
    [2730, [4, 2, 8.15]],
    [2731, [4, 1, 5.86]],
];

export const gateFences = [
    [
        [-46, 2.38],
        [-2.76, 2.38],
    ],
    [
        [2.77, 2.38],
        [3.58, 2.38],
    ],
    [
        [11.66, 2.38],
        [89.2, 2.38],
    ],
];

// the long edge faces the canal, local x increases towards Kaliningradskaya
export const workshopOrigin = [-1905.6, -188.91, 1.23334];

export const panelFenceRuns = [
    [-140, -76],
    [-61, -33],
    [38, 129],
    [141, 181],
];

export const fenceLine = 11.48;

export const workshopReturns = [
    [
        [-33, fenceLine],
        [-27.5, 0.12],
    ],
    [
        [27.5, 0.12],
        [38, fenceLine],
    ],
];

export const addCanalWorkshop = add => {
    add({
        origin: workshopOrigin,
        loop: [
            [-27.5, -6.91],
            [27.5, -6.91],
            [27.5, 6.91],
            [-27.5, 6.91],
        ],
        entry: [844, 210],
        focus: [0, 7.24],
        street: 'проезд Циолковского',
        number: '9',
        height: 8.82,
        levels: 2,
    });
};

export const prepareCanalDrive = (cityData, {estate, block, glow, frame, path, entry, apron}) => {
    const gate = estate(2732).f;
    apron(gate, 3.6, -7.2, 11.62, 3.51);

    // access lane along the loading bays and the two transverse yards
    const yard = frame(-1822.4, -319.9, -0.02);
    apron(yard, -7.6, 6.7, 5.94, 120.63);
    apron(yard, -82.6, 25.39, -7.6, 43.46);
    apron(yard, -82.6, 43.46, -74.26, 101.39);
    apron(yard, 5.94, 59.16, 125.46, 80.67);
    apron(yard, -74.26, 101.39, -7.6, 120.63);
    apron(yard, 5.94, 112.44, 125.46, 120.63);
    apron(yard, -64.84, 120.63, 125.46, 124.77);
    apron(yard, -64.84, 124.77, -47.18, 216.61);
    glow(gate, 2.45, 2.74, 2.57);

    for (const points of gateFences) {
        addFenceColliders(gate, block, points, 2.35);
    }

    // the southern entrance is shared with the forecourt on Kaliningradskaya
    const south = frame(-1790.34, 38.92, 0);
    apron(south, -4.36, -56.93, 4.36, -1.65);
    apron(south, -4.36, -76.92, 14.24, -56.93);
    apron(south, 7.24, -97.8, 14.24, -76.92);
    apron(south, 6.12, -112.33, 12.62, -97.8);
    apron(south, -72.55, -117.53, 12.62, -112.33);
    apron(south, -72.55, -112.33, 6.12, -99.17);

    const f = frame(...workshopOrigin);
    apron(f, -32.96, 6.9, 37.89, 17.07);
    apron(f, -32.96, -5.13, -27.5, 6.9);
    apron(f, 27.5, -4.13, 37.93, 6.9);
    apron(f, 128.84, 3.14, 141.23, 17.11);
    apron(f, -75.99, fenceLine, -60.97, 17.11);
    entry(844, 1, 69, 81);
    entry(844, 1, 172, 184);
    entry(844, 1, 232.5, 243);
    entry(844, 1, 271, 286);

    for (const [left, right] of panelFenceRuns) {
        block(f, (left + right) / 2, fenceLine, right - left, 0.26, 2.67, 'rail');
    }

    for (const x of [129, 141]) {
        block(f, x, 9.04, 0.21, 4.88, 2.1, 'rail');
    }

    block(f, -68.5, fenceLine, 15, 0.16, 2.12, 'rail');

    for (const points of workshopReturns) {
        addFenceColliders(f, block, points, 2.63);
    }

    for (const x of [-22.5, -10, 0, 10, 22.5]) {
        glow(f, x, 7.46, 4.93, 0xf0_f5_ff);
    }

    glow(f, 135, 5.34, 3.67);

    // leave the industrial driveways on the east side clear of the canal planting
    const road = cityData.plan.roads[844];

    for (let d = 13; d < 762; d += 9.43) {
        const {x, z, a} = road.at(d);
        const verge = frame(x, z, a);
        const {tree, plantedBed} = estate(verge);
        const offset = -10.26 + 0.83 * Math.cos(d);
        tree(offset, 0, 10.96 + 2.15 * Math.sin(d), 0);
        plantedBed(offset + 1.41, 2.11, 1.92);
        plantedBed(offset + 1.74, -1.32, 1.71);
    }

    path(f, -149, 14.76, -76.14, 14.76, 2.12, 1);
    path(f, -60.88, 14.76, -33.22, 14.76, 2.12, 1);
    path(f, 38.23, 14.76, 128.84, 14.76, 2.12, 1);
    path(f, 141.13, 14.76, 188, 14.76, 2.12, 1);
};
