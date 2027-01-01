import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const kalininaYard = [-3239.5, -1080.2, 0.122];
const [X, Z, A] = kalininaYard;
const xStation = -2.083;
const zStation = -27.824;

export const paintedStation = [
    X + xStation * Math.cos(A) - zStation * Math.sin(A),
    Z + zStation * Math.cos(A) + xStation * Math.sin(A),
    A,
];

export const addPaintedSubstation = add =>
    add({
        origin: paintedStation,
        loop: [
            [-4.032, -5.063],
            [4.032, -5.063],
            [4.032, 5.063],
            [-4.032, 5.063],
        ],
        kind: 7,
        height: 4.738,
    });

// проезд проходит между домами, все восемь подъездов выходят к нему
export const getKalininaTurn = ({id, a}) => {
    if ((id === 2390 && a < 0) || (id === 2391 && a > 0)) {
        return Math.PI;
    }

    return 0;
};

export const playBounds = [-8.574, -8.212, 5.363, 5.716];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;
    draw(x, z, u, z);
    draw(x, v, u, v);
    draw(x, z, x, -0.65);
    draw(x, 1.386, x, v);
    draw(u, z, u, -2.548);
    draw(u, -0.331, u, v);
};

export const whaleTower = [-1.132, 0.489];
export const swing = [-5.987, -5.58];
export const roundabout = [-6.323, 3.546];

const prepareWhalePlayground = (cityData, {path, apron, block}, {f, bench}) => {
    apron(f, ...playBounds, -0.024, cityData.plantingCover);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.817,
        ),
    );

    const [x, z] = whaleTower;
    block(f, x, z, 1.491, 1.577, 4.459, 'rail');
    block(f, x - 1.833, z + 0.653, 2.284, 2.528, 2.356, 'rail');
    block(f, x, z + 2.318, 0.88, 3.129, 1.693, 'rail');
    block(f, x, z - 1.682, 1.487, 1.783, 2.239, 'rail');
    block(f, x, z - 3.886, 0.843, 2.655, 1.276, 'rail');
    block(f, x + 1.878, z - 1.682, 2.346, 0.992, 1.525, 'rail');
    block(f, ...swing, 3.47, 2.124, 2.391, 'rail');
    block(f, ...roundabout, 1.915, 1.925, 0.897, 'rail');

    bench(4.488, 3.687, Math.PI * 0.5);
    bench(-7.661, -2.889, -Math.PI * 0.5);
    path(f, -14.53, -0.332, -8.472, 0.35, 1.642, 1);
    path(f, 5.316, -1.401, 7.212, -1.304, 1.368, 1);
    path(f, 7.212, -1.304, 14.424, -1.487, 1.362, 1);
};

const preparePortals = (cityData, {estate, block, path}) => {
    for (const id of [2390, 2391]) {
        const b = cityData.architecture[id];
        const {f, plantedBed} = estate(id, getKalininaTurn(b));
        const d = b.l * 0.5;

        for (let i = 0; i < 4; i++) {
            const mid = (i - 1.5) * b.w * 0.25;
            const depth = id === 2390 ? 1.747 : 1.168;
            block(f, mid, d + depth * 0.5, 1.966, depth, 0.497);
            path(f, mid, d + depth + 0.071, mid, d + 3.296, 1.879, 1);

            for (const sign of [-1, 1]) {
                for (let j = 0; j < 4; j++) {
                    const u = mid + sign * (2.689 + j * 1.472);
                    plantedBed(u, d + 1.163, 0.695 + 0.293 * Math.sin(u), j % 3);
                }
            }
        }
    }
};

// вдоль западной кромки за проходом к горке машины стоят параллельно проезду
const parkingRows = [
    [-9.178, -30.41, 7, [1], Math.PI * 0.5],
    [-11.657, 13.314, 3, [], 0],
    [9.131, -31.248, 10, [1, 7], Math.PI * 0.5],
    [9.748, 1.119, 11, [2, 9], Math.PI * 0.5],
    [-10.623, 35.501, 6, [], 0, true],
];

export const placeKalininaYardCars = (park, frame, firstSpace = false) => {
    const f = frame(...kalininaYard);

    if (firstSpace) {
        park(...f.at(-11.445, 7.165), f.a + 0.026, false, -0.014, true);
        return;
    }

    for (const [x, z, n, gaps, a, across] of parkingRows) {
        for (let i = 0; i < n; i++) {
            if (gaps.includes(i)) {
                continue;
            }

            const delta = i * (a || across ? 2.894 : 6.143);
            const u = x + (across ? delta : 0) + 0.098 * Math.cos(i + x);
            const v = z + (across ? 0 : delta) + 0.112 * Math.sin(i - z);

            park(
                ...f.at(u, v),
                f.a + a + (Math.sin(i * 3.745 + z) > 0 ? Math.PI : 0) + 0.033 * Math.cos(i + z),
                false,
                -0.014,
                true,
            );
        }
    }
};

const prepareParking = (cityData, {apron, kerb}, f) => {
    for (const coords of [
        [-13.516, -32.773, -6.703, -11.655],
        [-13.774, 4.274, -10.029, 34.785],
        [6.353, -33.259, 13.445, -3.149],
        [6.578, -0.516, 13.711, 31.762],
        [-12.416, 32.315, 6.019, 39.829],
    ]) {
        apron(f, ...coords, -0.024, cityData.plantingCover);
    }

    kerb(
        f,
        [
            [-6.701, -11.652],
            [-6.701, -26.374],
        ],
        0.484,
    );

    kerb(
        f,
        [
            [-6.701, -29.164],
            [-6.701, -32.764],
        ],
        0.484,
    );

    kerb(
        f,
        [
            [6.353, -33.259],
            [6.353, -3.155],
        ],
        0.628,
    );

    kerb(
        f,
        [
            [6.592, -0.489],
            [6.592, 31.763],
        ],
        0.661,
    );

    kerb(
        f,
        [
            [-10.029, 31.478],
            [-10.029, 4.274],
        ],
        0.514,
    );

    kerb(
        f,
        [
            [-9.835, 32.317],
            [6.018, 32.317],
        ],
        -0.657,
    );
};

const plantKalininaYard = ({tree, plantedBed}) => {
    for (const [x, z, h, k] of [
        [5.829, -31.973, 14.279, 0],
        [4.973, -22.315, 11.253, 6],
        [1.368, -20.47, 12.178, 0],
        [-4.438, -18.751, 16.527, 0],
        [-5.493, -13.343, 10.117, 6],
        [-8.173, -10.692, 15.131, 0],
        [-10.145, -5.693, 14.996, 0],
        [3.092, -13.731, 14.22, 0],
        [5.342, -10.592, 13.147, 6],
        [-10.428, 2.573, 12.228, 0],
        [-8.427, 10.581, 15.141, 6],
        [-4.244, 8.739, 14.134, 0],
        [4.634, 7.618, 16.835, 0],
        [-7.66, 16.442, 12.126, 6],
        [4.19, 16.658, 14.768, 0],
        [-5.839, 19.624, 16.76, 0],
        [-7.284, 26.714, 14.624, 0],
        [-1.126, 26.74, 16.839, 6],
        [4.419, 28.299, 14.225, 0],
        [-4.754, 30.284, 10.067, 0],
    ]) {
        tree(x, z, h, k, true);

        if (k === 6) {
            plantedBed(x + 0.628, z + 0.219, 0.886);
        }
    }
};

export const prepareKalininaYard = (cityData, helpers) => {
    const {estate, frame, path, apron, block} = helpers;
    const yard = estate(frame(...kalininaYard));
    const {f} = yard;
    preparePortals(cityData, helpers);
    prepareWhalePlayground(cityData, helpers, yard);
    prepareParking(cityData, helpers, f);
    plantKalininaYard(yard);

    apron(f, -6.236, -36.193, 1.986, -32.838, -0.024, cityData.plantingCover);
    path(f, -6.599, -27.764, -12.711, -27.694, 1.144, 1);
    path(f, -2.131, -22.617, -2.177, -15.835, 1.565, 1);
    path(f, -2.18, -15.845, -2.57, -9.137, 0.877, 2);
    block(f, -6.29, -27.824, 0.479, 2.239, 0.34);
};
