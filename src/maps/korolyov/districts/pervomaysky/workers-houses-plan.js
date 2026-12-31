import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {setSquarePaths} from '../../parks/paths.js';

export const westHouse = 15_095;

export const addWorkersHouse = add => {
    add({
        origin: [-146, -3381],
        loop: [
            [-7.3, 34.7],
            [3.3, -37],
            [17.84, -34.9],
            [7.2, 36.8],
        ],
        number: '1',
        street: 'Учительская улица',
        kind: 3,
        levels: 4,
        height: 15.046,
        entry: [3107, 55.161],
        focus: [5.44, -1.98],
    });
};

export const addWorkersDrives = (links, sides) => {
    const main = links[2780];
    const start = [-1776, -34_870];
    const corner = [-1839, -34_302];
    const rear = [-1436, -34_240];
    const court = [-1941, -33_631];
    const cornerHouse = [-877, -33_396];
    const end = [-1271, -33_430];
    const shopRoad = [-1378, -34_856];
    const parking = [-1408, -34_617];
    main[5].splice(10, 0, ...shopRoad, ...start);
    main[6] = [0, 1, 3, 4, 5, 6, 8, 9];
    links[2778][0] = 43;
    links[2778][2] = 47;

    links.push(
        [
            0,
            0,
            43,
            1,
            0,
            [...cornerHouse, -973, -33_405, ...end, -1832, -33_510, -1914, -33_551, ...court],
            [0, 1, 2, 5],
        ],
        [0, 0, 42, 1, 0, [...start, ...corner, ...court], [0, 1, 2]],
        [0, 0, 39, 1, 0, [...corner, ...rear, -852, -34_159, -973, -33_405], [0, 1, 2, 3]],
        [0, 0, 39, 1, 0, [...shopRoad, ...parking, ...rear], [0, 1, 2]],
        [0, 0, 41, 1, 0, [...parking, -1210, -34_596, -895, -34_582], [0, 2]],
    );

    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            null,
            1.565,
            [
                [-127.1, -3343],
                [-122.5, -3371.71],
                [-115.47, -3378.46],
                [-115.92, -3383.09],
                [-122.622, -3389.513],
            ],
        ],
        [
            null,
            1.391,
            [
                [-159.183, -3348.23],
                [-148.32, -3424.74],
            ],
        ],
        [
            null,
            1.891,
            [
                [-89.933, -3364.309],
                [-68.748, -3361.197],
            ],
        ],
        [
            null,
            1.891,
            [
                [-85.561, -3396.943],
                [-66.869, -3394.104],
            ],
        ],
        [
            null,
            1.611,
            [
                [-85.2, -3415.9],
                [-66.738, -3412.345],
            ],
        ],
    ]);
};

export const workerStairs = new Map([
    [
        westHouse,
        [
            [0, -29.876],
            [0, 19.293],
        ],
    ],
    [
        8880,
        [
            [4, -19.885],
            [4, 33.772],
        ],
    ],
]);

export const prepareWorkersHouses = (
    cityData,
    {estate, frame, block, tileArea, apron, pad, path, glow},
) => {
    const {architecture} = cityData;
    const edge = (id, i) => getCourtyardEdgeFrame(frame, architecture[id], i);

    for (const [id, doors] of workerStairs) {
        for (const [i, x] of doors) {
            const f = edge(id, i);
            block(f, x, 1.121, 4.313, 2.273, 3.376);
            apron(f, x - 2.116, 0, x + 2.012, id === 8880 ? 5.917 : 6.464);
            glow(f, x, 1.625, 2.833);
        }
    }

    const east = edge(8880, 4);
    block(east, 2.991, 0.931, 3.796, 1.99, 3.123);
    tileArea(east, 1.038, 0.041, 5.095, 5.36, 2);
    apron(east, -35.421, 7.166, 35.244, 18.19);
    pad(east, -24.053, 17.386, 0.164, [true, true, false, true], 2.713);

    pad(
        east,
        -0.498,
        17.576,
        0.161,
        [true, false, true, true, true, true, true, true, false, true],
        2.692,
    );

    pad(east, 26.101, 17.456, 0.166, [true, true, false, true], 2.664);

    const north = edge(8639, 6);
    block(north, 0, 1.133, 3.869, 2.23, 3.457);
    path(north, 0, 1.18, 0, 11.02, 1.92);
    glow(north, 0, 1.418, 2.975);
    const side = edge(8639, 1);

    for (const x of [-19.334, 16.599]) {
        block(side, x, 1.137, 3.914, 2.221, 3.097);
        path(side, x, 1.18, x, 9.951, 1.61);
        glow(side, x, 1.418, 2.933);
    }

    const {tree, bench, plantedBed} = estate({x: 0, z: 0, a: 0});

    for (const [x, z] of [
        [-111, -3348.562],
        [-132.394, -3352.061],
        [-135.1, -3372.343],
        [-124.096, -3383.034],
        [-117.5, -3396.948],
        [-159.175, -3385.148],
        [-170.216, -3369.691],
        [-182.511, -3355.293],
        [-160.047, -3445.354],
        [-141.41, -3351.719],
    ]) {
        if (
            !cityData.street(x, z, 1.241) &&
            !cityData.houseAt(x, z, 1.31) &&
            !cityData.foot(x, z, 0.893)
        ) {
            tree(x, z, 10.719 + Math.sin(z) * 2.427, 0);
            plantedBed(x + 0.643, z + 1.079, 1.224, 2);
        }
    }

    bench(-129.541, -3364.604, -1.471);
    bench(-121.164, -3384.928, 1.638);
};
