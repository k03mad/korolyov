import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {prepareKalinina3Shops} from '../kalinina/house-3-plan.js';
import {prepareNovayaZarya} from '../kalinina/novaya-zarya-plan.js';
import {getKalininaTurn} from '../kalinina/yard-plan.js';

export const kominternaBuildingSpecs = [
    [2449, [3, 9, 28.255]],
    [2276, [3, 5, 16.314]],
    [2268, [5, 1, 4.452]],
    [2447, [5, 1, 5.03]],
    [2271, [5, 1, 3.84]],
    ...[2241, 2245, 2246, 2247, 2248, 2232].map(id => [id, [3, 4, 13.7]]),
    ...[2390, 2391, 2395].map(id => [id, [3, 5, 16.036]]),
];

export const prepareKominternaGrounds = (cityData, helpers) => {
    const {estate, tiles, path, glow, hedge, block} = helpers;

    const {PI} = Math,
        half = PI * 0.5;

    const walk = createPromenadeLayout(cityData, 397_405);

    prepareNovayaZarya(cityData, helpers, walk);

    {
        const {f, tree, plantedBed} = estate(2276);
        block(f, -35.164, 0.007, 2.091, 13.778, 4.111);

        tiles(
            f,
            [
                [-38.224, -7.086],
                [-34.029, -7.194],
                [-33.544, 7.306],
                [-38.366, 7.371],
            ],
            1,
        );

        tiles(
            f,
            [
                [-38.191, -6.887],
                [34.382, -7.127],
                [34.28, -13.177],
                [-38.171, -13.094],
            ],
            1,
        );

        path(f, -37.781, -13.343, -37.859, 8.817, 1.916, 1);
        path(f, -39.919, -11.736, 33.757, -11.955, 2.361, 1);
        path(f, -41.698, 8.734, 33.904, 8.527, 1.869);
        walk(f, -36.885, -11.485, 30.294, -11.573, 5);

        for (const x of [-22.919, -9.63, -3.836, 7.948]) {
            glow(f, x, -7.464, 3.31);
            block(f, x, -7.821, 2.737, 1.736, 0.386);
        }

        glow(f, -36.433, -2.241, 3.036);

        for (const x of [-17.439, -14.079, 3.63, 12.772, 19.018, 26.323]) {
            tree(x, -9.533, 7.649 + 1.842 * Math.sin(x), 0, true);
            plantedBed(x - 0.457, -9.504, 0.667);
        }

        for (let i = 0; i < 4; i++) {
            glow(f, (i - 1.5) * 16.987, 7.874, 2.621);
        }
    }

    {
        const {f, tree, plantedBed, bench, railing} = estate(2268);
        block(f, -13.162, 1.574, 4.115, 10.135, 3.361);

        tiles(
            f,
            [
                [-17.836, 6.119],
                [-3.059, 6.096],
                [-3.929, 11.193],
                [-18.123, 10.97],
            ],
            1,
        );

        tiles(
            f,
            [
                [-4.274, 7.636],
                [12.87, 4.228],
                [18.256, 7.039],
                [3.102, 11.227],
            ],
            1,
        );

        tiles(
            f,
            [
                [-4.168, 2.834],
                [11.764, 2.607],
                [12.058, 8.616],
                [-4.311, 8.957],
            ],
            1,
        );

        path(f, -17.119, -5.917, -16.861, 9.563, 2.134, 2);
        path(f, -16.839, 9.624, -2.654, 9.194, 2.539, 1);
        path(f, -2.691, 9.211, 3.923, 7.573, 2.145, 1);
        path(f, 3.659, 7.579, 19.136, 1.805, 2.331, 1);
        path(f, 13.191, 4.087, 13.254, -5.981, 2.099);
        walk(f, -3.317, 6.649, 9.839, 5.237, 2);
        glow(f, -7.279, 7.316, 3.165);
        glow(f, -0.199, 3.496, 3.209);
        glow(f, 7.157, 3.621, 3.143);
        bench(2.567, 10.629, -0.27);
        railing(6.54, 8.745, 16.358, 5.122, 0x59_64_4b, 0.632, 9);

        for (const [x, z] of [
            [-12.324, 12.796],
            [-6.593, 15.293],
            [-18.585, 12.41],
            [13.783, 16.599],
        ]) {
            tree(x, z, 10.446 + Math.sin(z), 0, true);
            plantedBed(x - 0.766, z - 0.657, 0.941);
        }
    }

    for (const [id, d, w] of [
        [2447, 4.56, 10.143],
        [2271, 6.061, 7.321],
    ]) {
        const {f, tree, plantedBed} = estate(id);

        tiles(
            f,
            [
                [-w, d - 0.185],
                [w, d - 0.024],
                [w + 0.437, d + 4.41],
                [-w - 0.292, d + 4.121],
            ],
            1,
        );

        path(f, -w - 1.649, d + 3.46, w + 1.396, d + 3.557, 2.066, 1);
        path(f, -w - 1.412, -d - 1.464, -w - 1.675, d + 3.496, 1.683);
        path(f, w + 1.326, -d - 1.458, w + 1.337, d + 3.451, 1.831);

        if (id === 2447) {
            glow(f, -7.227, 5.623, 2.819);
            glow(f, 6.711, 5.689, 2.981);
            path(f, -9.29, 8.011, -13.12, 8.218, 1.763);
        } else {
            glow(f, 0.041, 6.723, 3.149);
            path(f, -7.079, 9.691, 7.242, 17.517, 2.067);

            for (const x of [-6.495, 2.469, 7.877]) {
                tree(x, 13.054, 8.864 + Math.sin(x), 0, true);
                plantedBed(x, 13.081, 0.825);
            }
        }
    }

    for (const id of [2241, 2245, 2246, 2247, 2248, 2232, 2391, 2390, 2395]) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, id === 2241 ? PI : getKalininaTurn(b));
        const w = b.w * 0.5;
        const d = b.l * 0.5;
        const row = id < 2300 && id !== 2232;
        const main = id === 2390 || id === 2395;
        const narrow = id === 2390 || id === 2391 || id === 2246;
        let rearOffset;

        if (narrow) {
            rearOffset = id === 2246 ? 1.208 : 2.462;
        } else {
            rearOffset = row ? 3.11 : 2.498;
        }

        const rear = d + rearOffset;
        let frontOffset;

        if (main) {
            frontOffset = 5.362;
        } else {
            frontOffset = row ? 3.613 : 2.617;
        }

        const front = -d - frontOffset;
        path(f, -w - 0.472, rear, w + 0.485, rear, narrow ? 1.36 : 1.829);
        path(f, -w - 0.289, front, w + 0.647, front, main ? 2.549 : 1.778);

        if (id !== 2390 && id !== 2241 && id !== 2246) {
            path(f, -w - 1.15, front, -w - 1.19, rear, 1.726);
        }

        if (row || main) {
            walk(f, -w + 1.527, front, w - 1.472, front, id === 2395 ? 3 : 2);
        }

        for (let i = 0; i < 4; i++) {
            const x = w * ((i + 0.5) * 0.5 - 1);

            if (!narrow) {
                path(f, x, d + 1.762, x, rear + 0.219, 2.317, 1);
            }

            glow(f, x, d + 0.816, 2.671);

            if (!narrow) {
                block(f, x, d + 0.524, 2.2, 1.017, 2.243);
            }

            if (!narrow && id !== 2395) {
                bench(x - 4.744, d + 1.152);
            }

            if (!narrow) {
                for (let j = 0; j < 4; j++) {
                    plantedBed(x + 2.724 + j * 0.759, d + 0.969, 0.589, j % 2);
                }
            }

            if (id === 2395) {
                tree(x - 5.377, front - 2.956, 11.644 + Math.sin(i), i % 2 ? 6 : 0, true);
                tree(x + 4.846, front - 3.177, 10.611 + Math.sin(x), 0, true);
            }

            if (id === 2245 || id === 2247) {
                tree(x - 1.331, rear + 2.86, 12.642 + Math.sin(x), 6, true);
            } else if (id !== 2395) {
                tree(x + 1.147, -d - 1.662, 9.118 + Math.cos(i + x) * 2.477, i % 2 ? 0 : 6, true);
            }

            if (id === 2390 || id === 2248 || id === 2246) {
                for (let j = 0; j < 6; j++) {
                    plantedBed(x - 6.714 + j * 1.03, -d - 1.974, 0.978 - 0.239 * Math.cos(i * j));
                }
            }
        }

        if (id === 2395) {
            prepareKalinina3Shops(b, front, {f, block, glow, path, hedge, bench, tree, plantedBed});
        }

        if (id === 2241 || id === 2246) {
            path(f, -w - 3.035, -12.354, -w - 2.943, 8.663, 2.013, 1);

            for (let j = 0; j < 9; j++) {
                plantedBed(-w - 1.362, -4.861 + j * 1.145, 0.584, j % 3 ? 0 : 1);
            }

            bench(-w - 1.271, 3.582, half);
        }
    }
};
