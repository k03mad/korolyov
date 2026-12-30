import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {papaninParkOrigin} from '../../parks/papanin/layout.js';

export const pushkinskayaBuildings = [
    ...[4001, 4065, 4037, 4053, 3186, 4030, 3256].map(i => [i, [3, 9, 26.832]]),
    ...[3285, 3257, 3259].map(i => [i, [3, 14, 41.083]]),
    [3203, [3, 12, 35.42]],
    [3183, [3, 8, 26.291]],
    [3994, [3, 9, 29.24]],
    [4038, [4, 4, 17.963]],
    [3254, [4, 2, 9.731]],
    ...[4024, 4025, 3202, 4059].map(i => [i, [2, 2, 8.207]]),
    ...[3301, 3302].map(i => [i, [2, 1, 5.975]]),
    ...[4077, 4031, 4062, 3311, 3312, 3313, 3314, 3315].map(i => [
        i,
        [1, 1, i === 4031 ? 5.4 : 3.72],
    ]),
];

const mask = code => Array.from(code, c => c === '1');

export const preparePushkinskayaWalkways = (
    cityData,
    {estate, tiles, path, apron, glow, pad, entry, block},
) => {
    const walk = createPromenadeLayout(cityData, 299_461);
    const {f, tree, plantedBed, railing, bench} = estate(papaninParkOrigin);

    const border = (list, k = 17, c = 0x5d_64_52, h = 2.136) => {
        for (let i = 1; i < list.length; i++) {
            railing(...list[i - 1], ...list[i], c, h, k);
        }
    };

    // herringbone roof, small white posts and the clipped line of arborvitae at Pushkinskaya 23
    {
        const {
            f: estateFrame,
            tree: estateTree,
            plantedBed: estatePlantedBed,
            railing: estateRailing,
        } = estate(4038);

        tiles(
            estateFrame,
            [
                [11.161, -6.956],
                [16.937, -6.995],
                [16.874, 9.19],
                [11.718, 9.137],
            ],
            2,
        );

        for (const s of [-1, 1]) {
            estateRailing(16.948, 1.353 * s, 16.948, 8.832 * s, 0x30_72_54, 1.146, 10);
        }

        estateRailing(-11.999, 9.741, 16.877, 9.741, 0x33_73_50, 1.11, 10);

        for (let i = 0; i < 9; i++) {
            const x = -10.784 + i * 2.998;
            estateTree(x, 8.568, 6.273 + Math.cos(i) * 0.391, 10, true);
            estatePlantedBed(x, 8.578, 0.939, 2);
        }

        for (const z of [-5.377, 4.249, 7.573]) {
            estateTree(15.357, z, 5.318, 10, true);
            estatePlantedBed(15.381, z, 1.084, 1);
        }

        glow(estateFrame, 14.023, -0.082, 3.376);
        path(estateFrame, 15.863, 0.441, 18.818, 0.623, 2.351);
        block(estateFrame, 13.964, 0.687, 2.314, 4.396, 3.284);
    }

    for (const [id, side] of [
        [4001, -1],
        [4065, 1],
        [4037, 1],
        [4053, 1],
        [3186, 1],
        [4030, 1],
        [3256, 1],
        [3259, 1],
        [3285, -1],
        [3203, -1],
        [3994, -1],
        [3183, -1],
    ]) {
        const b = cityData.architecture[id],
            q = estate(id);

        const span = b.w * 0.5,
            walkZ = side * (b.l * 0.5 + (id === 4037 ? 2.287 : 2.732));

        const z = side * (b.l * 0.5 + 0.139);
        const n = Math.max(Math.floor(b.w / 18.09), 1);

        if (id !== 4037 && id !== 3256) {
            path(q.f, -span + 1.654, walkZ, span - 1.752, walkZ, 2.223, 1);
        }

        for (let i = 0; i < n; i++) {
            const x = ((i + 0.5 - 0.5 * n) * b.w) / n;
            path(q.f, x, z + side * 0.59, x, walkZ, 2.143);
            glow(q.f, x, z + side * 0.658, 2.514);

            if (i + 1 < n) {
                const u = ((i + 1 - 0.5 * n) * b.w) / n;
                q.plantedBed(u + 2.724, z + side * 1.229, 1.038);
                q.plantedBed(u - 2.336, z + side * 1.154, 1.076);

                if (id === 4037 || id === 4053 || id === 3256 || id === 3203) {
                    continue;
                }

                q.bench(u, z + side * 1.084, side < 0 ? Math.PI : 0);
            }
        }

        if (id !== 4037 && id !== 4053 && id !== 3256) {
            walk(q.f, -span + 3.683, walkZ, span - 3.447, walkZ, Math.ceil(span * 0.089));
        }

        const gap = id === 3186 ? 5.12 : 4.554;

        for (let x = -span + 3.895; x < span - 2; x += gap) {
            if (id === 4037 || id === 3256) {
                continue;
            }

            const t = Math.sin(x * 0.972);

            let treeType;

            if (t < -0.33) {
                treeType = 6;
            } else {
                treeType = t > 0.593 ? 0 : 7;
            }

            q.tree(x, walkZ + side * (2.643 + 0.796 * t), 9.33 + 3.811 * t, treeType);
        }
    }

    // separate service walk east of the gate. The pale brick transformer house stands behind the shop
    apron(f, 98.046, -75.841, 126.987, -63.519);

    tiles(
        f,
        [
            [99.516, -85.928],
            [110.497, -85.992],
            [114.094, -103.443],
            [98.641, -99.417],
        ],
        2,
    );

    path(f, 100.313, -87.865, 122.834, -88.251, 1.938, 1);
    path(f, 112.616, -95.91, 111.893, -74.875, 1.899);

    for (const x of [115.548, 119.284, 122.518]) {
        glow(f, x, -88.998, 2.818);
    }

    for (const z of [-107.441, -97.229, -91.752]) {
        tree(99.337, z, 13.51, 6);
    }

    pad(f, 120.368, -72.178, 0, mask('1101'), 2.886);

    for (const s of [-1, 1]) {
        const x = 102.111 + s * 7.451;
        plantedBed(x, -102.212, 1.35);
    }

    // new paving connects the two sides of the sculpture walk opposite the row of nine-storey houses
    path(f, -181.873, -143.16, -105.373, -145.87, 1.84);
    path(f, -94.836, -146.763, 54.64, -151.964, 1.91);
    path(f, 68.067, -148.688, 80.847, -135.964, 1.819);

    border(
        [
            [-156.984, -94.915],
            [-153.23, -79.939],
            [-123.04, -79.931],
        ],
        17,
        0x82_90_84,
        1.895,
    );

    // fenced cottage plots on the south side of Mayakovskogo
    border(
        [
            [-68.851, 251.129],
            [-70.19, 216.126],
            [-60.163, 215.749],
        ],
        17,
        0x67_4a_3d,
    );

    border(
        [
            [-54.994, 215.436],
            [-42.219, 215.03],
            [-41.192, 251.379],
        ],
        17,
        0x64_43_37,
    );

    border(
        [
            [-42.219, 215.03],
            [-26.671, 214.433],
        ],
        17,
        0x6a_48_3d,
    );

    border(
        [
            [-21.768, 214.369],
            [1.406, 213.81],
            [3.135, 253.481],
        ],
        17,
        0x74_44_34,
    );

    border(
        [
            [1.406, 213.81],
            [9.246, 213.503],
        ],
        17,
        0x78_60_52,
    );

    border(
        [
            [14.683, 213.354],
            [39.184, 212.481],
            [40.17, 247.942],
        ],
        17,
        0x77_61_57,
    );

    border(
        [
            [39.184, 212.481],
            [64.412, 211.567],
        ],
        17,
        0x52_72_6a,
    );

    border(
        [
            [68.489, 211.471],
            [87.135, 210.947],
            [90.461, 254.193],
        ],
        17,
        0x40_65_5d,
    );

    for (const [x, z] of [
        [-60.752, 223.679],
        [-66.223, 237.936],
        [-48.416, 239.825],
        [-44.999, 246.238],
        [-41.093, 228.565],
        [-22.735, 220.974],
        [1.454, 233.779],
        [6.359, 217.68],
        [25.497, 220.013],
        [40.111, 218.849],
        [56.356, 222.243],
        [66.345, 235.739],
        [78.178, 219.592],
        [84.517, 215.575],
    ]) {
        tree(x, z, 12.33 + 6.653 * Math.sin(z), Math.abs(x) % 4 < 1 ? 5 : 6);
    }

    for (const [x, z, u, v] of [
        [-59.7, 210, -55.785, 233.895],
        [-25.983, 208.857, -21.983, 233.312],
        [9.361, 207.912, 13.934, 224.824],
        [64.5, 206.579, 68.461, 218.621],
    ]) {
        apron(f, x, z, u, v);
        const d = (x + u) * -0.5 + 230.514;
        entry(1104, -1, d - 2.428, d + 2.539);
    }

    for (const [x, z] of [
        [-148.127, 201.481],
        [-80.218, 201.007],
        [40.225, 197.051],
        [73.197, 195.257],
    ]) {
        bench(x, z);
    }
};
