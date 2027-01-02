import {getHouseLayout} from './sections.js';

export const alignBirchWalks = sides => {
    // от сквера к берёзам поперёк двора
    sides[1519] = [
        1,
        [
            -9152, -15_510, -9043, -15_432, -9001, -15_367, -8949, -15_290, -8880, -15_242, -8797,
            -15_194,
        ],
        0.743,
    ];
};

const paveEntrancePaths = (cityData, {estate, tiles, path}) => {
    const {architecture, plantingCover} = cityData;

    for (const id of [3270, 3273]) {
        const b = architecture[id];
        const {raised, offset, entrances} = getHouseLayout(b);
        const {f} = estate(id, raised ? 0 : Math.PI);
        const face = b.l * 0.5;
        const edge = b.w * 0.5;

        const asphalt = (x, z, u, v, level = -0.029) =>
            tiles(
                f,
                [
                    [x, z],
                    [u, z],
                    [u, v],
                    [x, v],
                ],
                'asphalt',
                level,
                plantingCover,
            );

        for (const s of [-1, 1]) {
            const a = edge * s;
            asphalt(a - 0.594, -face - 1.024, a + 1.153, face + 1.024);
            asphalt(-edge, s * face - 0.939, edge, s * face + 0.939, -0.021);
        }

        for (const [index, e] of entrances.entries()) {
            const x = offset(e);
            const reach = raised ? 5.939 : 6.16 - index * 0.45;
            asphalt(x - 2.034, face - 0.073, x + 2.071, face + reach, -0.013);
            path(f, x, face + (raised ? 2.212 : 0.71), x, face + reach + 0.069, 1.77, 1);
        }
    }
};

export const paveYard = (cityData, f, helpers) => {
    const {roads} = cityData.plan;
    const {tiles, entry, path} = helpers;
    const cover = cityData.plantingCover;
    const patch = points => tiles(f, points, 'asphalt', -0.026, cover);

    roads[1272].greenRight[1] = 165.45;
    roads[1274].greenRight = [275.64, roads[1274].length];
    roads[1275].greenRight = [24.254, 110.488];

    paveEntrancePaths(cityData, helpers);

    // машинам оставлены разрывы между корнями берёз и поперечной тропой
    patch([
        [-1.533, -15.31],
        [5.415, -15.283],
        [6.313, 10.876],
        [-0.852, 11.233],
    ]);

    patch([
        [-0.293, 14.272],
        [6.916, 14.24],
        [7.176, 26.06],
        [6.166, 28.286],
        [0.05, 29.178],
    ]);

    patch([
        [11.332, -14.619],
        [19.262, -14.526],
        [19.542, -1.62],
        [12.041, -1.405],
    ]);

    patch([
        [11.776, 2.489],
        [19.631, 2.623],
        [19.982, 18.994],
        [12.073, 18.734],
    ]);

    patch([
        [12.079, 20.149],
        [19.539, 20.023],
        [19.372, 26.078],
        [12.297, 25.89],
    ]);

    patch([
        [4.846, 33.08],
        [20.458, 32.714],
        [20.957, 39.914],
        [4.995, 39.872],
    ]);

    // карман между двумя ответвлениями проезда
    patch([
        [-1.583, -49.875],
        [17.885, -53.136],
        [18.346, -39.135],
        [12.512, -39.119],
        [10.969, -42.953],
        [-1.684, -41.819],
    ]);

    patch([
        [-34.438, -56.392],
        [-10.573, -56.657],
        [-10.372, -52.243],
        [-34.459, -51.822],
    ]);

    for (const [road, side, start, end] of [
        [1274, -1, 311.425, 337.711],
        [1274, -1, 340.902, 356.796],
        [1275, -1, 30.321, 35.516],
        [1275, -1, 36.592, 52.977],
        [1275, -1, 57.279, 70.097],
        [1275, 1, 7.515, 24.282],
        [1275, -1, 94.696, 110.485],
        [1276, -1, 0.453, 23.179],
        [1276, 1, 36.957, 54.478],
    ]) {
        entry(road, side, start, end);
    }

    path(f, 5.47, -28.668, 3.728, -20.71, 1.045, 'dirt');
    path(f, 3.728, -20.71, -2.962, -16.563, 1.045, 'dirt');
    path(f, 9.194, -26.041, 9.333, 13.832, 1.157, 'dirt');
    path(f, 9.333, 13.832, 7.572, 21.445, 1.117, 'dirt');
    path(f, 7.572, 21.445, 9.207, 31.624, 1.057, 'dirt');
};
