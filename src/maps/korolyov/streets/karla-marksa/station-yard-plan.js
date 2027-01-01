import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const stationYard = [-3121, -1091.5, 0.117];
const [X, Z, A] = stationYard;

const c = Math.cos(A),
    sin = Math.sin(A);

const at = (x, z) => [X + c * x - sin * z, Z + sin * x + c * z];
export const substationPosition = [...at(18.923, -1.34), A];

export const addStationYardSubstation = add =>
    add({
        origin: substationPosition,
        loop: [
            [-3.178, -3.546],
            [3.178, -3.546],
            [3.178, 3.546],
            [-3.178, 3.546],
        ],
        kind: 7,
        height: 4.85,
    });

export const alignStationYardPaths = sides => {
    // от южного тротуара дорожка огибает подстанцию и автомобильные карманы
    const around = [
        [6.281, 11.021],
        [17.71, 10.96],
        [27.356, 3.407],
        [29.282, -0.457],
    ];

    sides[794][1].splice(
        4,
        4,
        ...around.flatMap(([x, z]) => at(x, z).map(v => Math.round(v * 10))),
    );
};

export const houseEntrances = [-8.264, 8.207];
export const playBounds = [-14.927, -4.834, 7.806, 7.891];

export const playFrames = [
    ['towers', -10.561, 5.752, 1.671, 1.76, 3.258, 0],
    ['swings', -0.636, 5.92, 7.305, 2.127, 2.958, 0],
    ['spider', -5.253, -2.036, 4.807, 3.721, 2.647, 0],
    ['seesaw', 6.45, 4.425, 3.255, 0.583, 0.953, Math.PI * 0.5],
    ['castle', -12.248, -2.72, 3.251, 2.266, 2.016, 0],
    ['bars', 2.399, -2.625, 4.282, 2.127, 2.146, 0],
    ['seat', -9.883, 2.572, 0.965, 0.724, 0.923, 0],
];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;

    for (const a of [x, u]) {
        draw(a, z, a, -0.281);
        draw(a, 1.872, a, v);
    }

    draw(x, z, u, z);
    draw(x, v, 3.096, v);
    draw(5.181, v, u, v);
};

const preparePlayingArea = (cityData, helpers, yard) => {
    const {block, apron, path} = helpers;
    const {f, bench} = yard;
    apron(f, ...playBounds, -0.024, cityData.plantingCover);

    for (const [, x, z, w, l, h, a] of playFrames) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    block(f, -7.162, 5.752, 1.666, 1.76, 3.258, 'rail');
    block(f, -8.839, 5.752, 1.811, 1.236, 2.167, 'rail');
    block(f, -7.162, 3.774, 0.832, 2.644, 1.329, 'rail');
    block(f, -12.182, 5.752, 1.71, 1.179, 1.973, 'rail');

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.633,
        ),
    );

    bench(-13.964, 5.357, -Math.PI * 0.5);
    bench(7.067, -2.349, Math.PI * 0.5);
    path(f, -14.971, 0.78, -21.027, 1.661, 1.564, 1);
    path(f, -21.027, 1.661, -30.259, 5.774, 1.562, 1);
    path(f, 7.478, 0.751, 10.47, 1.064, 1.407, 1);
    path(f, 10.47, 1.064, 10.207, 7.478, 1.411, 1);
    path(f, 10.207, 7.478, 6.34, 11.123, 1.404, 1);
    path(f, 4.13, 7.587, 4.271, 9.524, 1.248, 1);
    path(f, 4.271, 9.524, 6.34, 11.123, 1.247, 1);
};

const parkingRows = [
    [-24.57, -8.948, 13, [1, 5, 6, 9]],
    [16.441, -8.991, 1, []],
    [-24.368, 9.58, 3, []],
    [-12.826, 10.503, 3, [], true],
    [25.618, 9.59, 4, []],
    [34.162, -8.581, 5, [2], false, true],
    [-25.16, 21.193, 5, [2]],
    [-1.57, 21.148, 1, []],
];

export const placeStationYardCars = (park, frame) => {
    const f = frame(...stationYard);

    for (const [x, z, count, gaps, parallel, side] of parkingRows) {
        const step = parallel ? 5.938 : 2.878;

        for (let i = 0; i < count; i++) {
            if (gaps.includes(i)) {
                continue;
            }

            const a = i * 0.513 + x;
            const along = side || parallel ? Math.PI * 0.5 : 0;
            const u = x + (side ? 0 : step * i) + 0.1 * Math.sin(a);
            const v = z + (side ? step * i : 0) + 0.084 * Math.cos(a);

            park(
                ...f.at(u, v),
                f.a + along + (Math.sin(a * 7) > 0 ? Math.PI : 0) + 0.041 * Math.sin(a),
                false,
                -0.014,
                true,
            );
        }
    }
};

const prepareYardParking = ({apron, kerb}, yard, cityData) => {
    const {f} = yard;

    for (const [x, z, u, v] of [
        [-26.784, -12.289, 12.673, -5.682],
        [14.738, -12.285, 24.592, -5.794],
        [-26.753, 6.422, -16.824, 13.218],
        [-15.744, 8.749, 2.526, 13.124],
        [23.841, 6.607, 37.696, 13.115],
        [31.047, -10.846, 38.075, 5.221],
        [-27.072, 17.92, -11.992, 24.363],
        [-3.806, 17.922, 0.454, 24.296],
    ]) {
        apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    }

    kerb(
        f,
        [
            [-16.824, 6.416],
            [-26.741, 6.416],
        ],
        0.847,
    );

    kerb(
        f,
        [
            [-15.744, 8.746],
            [2.508, 8.746],
        ],
        -0.732,
    );

    kerb(
        f,
        [
            [12.672, -5.68],
            [-26.787, -5.68],
        ],
        -0.689,
    );

    kerb(
        f,
        [
            [31.039, 5.23],
            [31.039, -10.838],
        ],
        -0.768,
    );
};

const plantStationYard = ({tree, plantedBed}) => {
    for (const [x, z, h, k] of [
        [-24.487, -4.717, 15.137, 6],
        [-20.277, -2.116, 14.686, 0],
        [-16.33, -2.624, 12.068, 3],
        [-16.296, 4.848, 8.951, 0],
        [-26.245, -0.436, 9.016, 6],
        [-22.785, 4.562, 11.468, 0],
        [-20.148, 27.133, 15.93, 6],
        [-25.666, 30.71, 11.369, 0],
        [-6.123, 28.111, 10.118, 6],
        [1.459, 25.062, 8.333, 3],
        [7.914, 21.953, 15.831, 0],
        [12.723, 28.121, 13.821, 6],
        [17.987, 21.716, 12.413, 0],
        [12.023, 4.49, 14.851, 6],
        [16.963, 6.718, 13.554, 0],
        [20.358, 3.892, 8.744, 3],
        [10.923, -3.51, 13.913, 0],
        [8.974, -1.827, 10.488, 6],
        [9.836, 9.43, 11.37, 0],
        [24.388, -2.128, 12.676, 6],
        [26.934, -7.796, 13.998, 0],
        [34.951, -29.46, 12.976, 3],
        [45.192, 5.462, 13.464, 6],
        [50.148, 6.141, 9.14, 0],
        [54.623, 4.826, 14.654, 0],
        [59.943, 1.976, 15.46, 6],
        [61.363, -10.234, 15.445, 6],
        [62.724, -14.876, 11.214, 0],
        [65.113, -21.364, 14.176, 3],
        [68.147, -36.344, 12.674, 6],
        [64.081, -43.319, 12.816, 0],
        [55.822, -45.254, 13.856, 3],
        [47.792, -46.127, 9.867, 6],
    ]) {
        tree(x, z, h, k, true);

        if (k === 3 || h < 10) {
            plantedBed(x - 0.527, z + 0.489, 0.883 + (h % 1) * 0.517, 2);
        }
    }
};

export const prepareStationYard = (cityData, helpers) => {
    const {estate, frame, path, block, glow} = helpers;
    const yard = estate(frame(...stationYard));
    const {f} = yard;
    preparePlayingArea(cityData, helpers, yard);
    prepareYardParking(helpers, yard, cityData);
    plantStationYard(yard);

    path(f, 10.49, 1.151, 13.72, 0.12, 0.765, 2);
    path(f, 13.72, 0.12, 13.68, -14.68, 1.211, 1);
    path(f, 13.707, -2.104, 15.586, -2.161, 0.877, 2);

    const house = estate(2415, Math.PI);
    const d = cityData.architecture[2415].l * 0.5;

    for (const x of houseEntrances) {
        path(house.f, x, d + 0.063, x, d + 3.475, 1.957, 1);
        glow(house.f, x, d + 0.342, 2.325);

        for (const s of [-1, 1]) {
            block(house.f, x + s * 1.117, d + 1.406, 0.064, 0.067, 2.073, 'rail');

            for (let i = 0; i < 5; i++) {
                house.plantedBed(
                    x + s * (2.344 + 1.153 * i),
                    d + 0.663,
                    0.641 + 0.277 * Math.cos(i),
                );
            }
        }
    }

    path(f, 39.981, -43.847, 60.152, -43.734, 0.984, 2);
    path(f, 60.152, -43.734, 64.298, -47.513, 0.974, 2);
};
