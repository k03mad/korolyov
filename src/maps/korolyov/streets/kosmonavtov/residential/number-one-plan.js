import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

export const numberOneCentreBuildings = [
    [5392, [5, 2, 11.629]],
    [5391, [5, 1, 5.631]],
    [5446, [5, 1, 3.346]],
];

// move the three shared pavement nodes clear of the steps, keeping each crossing attached
export const addNumberOneArcadePaths = sides => {
    sides[1910][1].splice(24, 6, 294, -3027, 387, -4084, 404, -4280);
    sides[2740][1].splice(2, 2, 294, -3027);
    sides[2108][1].splice(0, 2, 387, -4084);
    sides[2135][1].splice(-2, 2, 404, -4280);
};

export const prepareNumberOneGrounds = (
    cityData,
    {estate, tiles, apron, block, glow, lot, path},
) => {
    const area = estate(5392, Math.PI),
        {f} = area;

    const walk = createPromenadeLayout(cityData, 819_314);

    tiles(
        f,
        [
            [-66.975, 8.822],
            [-21.644, 9.556],
            [-21.607, 24.314],
            [-67.136, 23.747],
        ],
        1,
    );

    tiles(
        f,
        [
            [-21.751, 9.562],
            [42.011, 9.366],
            [42.084, 24.996],
            [-21.676, 24.308],
        ],
        2,
    );

    tiles(
        f,
        [
            [42.009, 7.23],
            [78.123, 4.637],
            [77.491, 25.342],
            [42.051, 24.99],
        ],
        1,
    );

    apron(f, -56.121, -21.941, 52.724, -13.402);
    lot(f, 10.96, 20.39);

    for (const [x, z, w, d, h] of [
        [-7.288, 14.028, 13.858, 4.317, 1.019],
        [-37.738, 13.145, 34.318, 4.642, 0.847],
        [23.526, 13.126, 34.527, 3.918, 0.847],
        [48.182, 15.151, 13.73, 2.218, 0.767],
        [-60.383, 9.388, 6.077, 9.521, 3.423],
        [-21.447, 14.714, 3.994, 3.154, 0.632],
        [39.18, 15.357, 2.337, 1.138, 2.291],
    ]) {
        block(f, x, z, w, d, h);
    }

    for (const x of [
        -51.745, -45.148, -30.352, -21.078, -11.119, -5.373, 1.372, 8.671, 22.633, 37.564, 49.059,
        54.679,
    ]) {
        glow(f, x, x >= -14 && x < 6 ? 15.516 : 13.621, 4.231, x > 43 ? 0xff_be_87 : 0xff_e6_c3);
    }

    for (const [x, z] of [
        [-52.538, 20.245],
        [-34.951, 20.272],
        [-18.497, 20.376],
        [-0.376, 20.682],
        [18.804, 20.981],
        [36.133, 21.773],
        [53.945, 21.756],
        [71.788, 22.591],
    ]) {
        area.bench(x, z, 0.009);

        for (const s of [-1, 1]) {
            area.plantedBed(x + s * 1.871, z - 0.162, 0.87, 1);
        }
    }

    for (const [i, x] of [
        -73.324, -62.945, -58.163, -47.036, -31.649, -13.131, -8.495, 1.94, 14.213, 27.163, 45.217,
        52.414, 68.32, 75.61,
    ].entries()) {
        const z = 26.291 + x * 0.013;
        area.tree(x, z, 5.741 + 0.634 * (i % 4), 0, true);
        area.plantedBed(x + 0.719, z, 0.753, 2);
    }

    walk(f, -60.072, 16.843, -22.111, 17.119, 5);
    walk(f, -14.056, 17.487, 14.867, 17.822, 4);
    walk(f, 22.134, 17.973, 73.514, 18.632, 5);
    walk(f, -65.616, 22.469, 30.274, 23.576, 6);

    const food = estate(5391, -Math.PI * 0.5);
    block(food.f, 0.54, 8.235, 3.819, 1.253, 0.432);
    glow(food.f, 1.202, 8.042, 3.282);
    area.tree(80.307, 10.215, 9.287, 0, true);
    area.tree(81.229, 14.89, 8.112, 6, true);

    const stall = estate(5446);
    glow(stall.f, 0, 1.962, 2.651);
    path(stall.f, 0, 2.282, -0.023, 8.264, 1.931, 1);
};
