import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {setSquarePaths} from '../../parks/paths.js';

export const cornerStalls = {
    groceries: 15_091,
    wine: 15_092,
    takeaway: 15_093,
};

export const addMarketPlots = add => {
    const stall = (number, origin, w, l, h, d) => {
        add({
            origin,
            street: 'Советская улица',
            number,
            entry: [2683, d],
            height: h,
            loop: [
                [-w, -l],
                [w, -l],
                [w, l],
                [-w, l],
            ],
        });
    };

    stall('34А', [69.946, -3224.072, 0.026], 3.538, 4.822, 3.713, 383.892);
    stall('35А', [97.976, -3277.29, 0.073], 3.898, 17.892, 4.781, 438.756);
    stall('39А', [110.495, -3249.526, 0.152], 4.944, 8.094, 4.356, 403.4);
};

export const pressKiosk = {x: 98.67, z: -3178.495, a: -1.895};
export const greengrocer = {x: 121.499, z: -3189.458, a: 1.829};

export const addMarketWalks = (sides, links) => {
    // the service lane turns around the loading end of the supermarket
    links[2728][5] = [
        1485, -32_007, 1469, -31_961, 1448, -31_935, 1404, -31_927, 1244, -31_942, 1031, -31_957,
    ];

    links[2728][6] = [0, 3, 5];

    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            null,
            1.31,
            [
                [79.4, -3112.4],
                [85.87, -3118.4],
                [87.24, -3125.3],
                [88.44, -3132.66],
                [92.4, -3138.5],
                [96.1, -3154.8],
                [97.4, -3161.7],
                [101.7, -3164.8],
            ],
        ],
        [
            null,
            1.56,
            [
                [108.9, -3194.8],
                [104.2, -3208.2],
                [106.5, -3222.6],
                [104.4, -3233.6],
                [99.7, -3238.9],
                [95.7, -3248.8],
                [82.4, -3271.3],
                [81.3, -3283.2],
                [83.6, -3293.2],
            ],
        ],
        [
            null,
            1.258,
            [
                [99.7, -3238.9],
                [102.347, -3248.658],
                [106.25, -3274.6],
                [109.814, -3298.747],
            ],
        ],
        [
            null,
            1.17,
            [
                [41.7, -3111.8],
                [46.9, -3188.4],
                [51.8, -3248.4],
                [59.7, -3266.3],
                [65.436, -3277.52],
            ],
        ],
    ]);
};

export const prepareMarketGrounds = (
    cityData,
    {estate, frame, block, tileArea, apron, glow, pad, entry},
) => {
    const edge = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
    const front = edge(9171, 3);
    const west = edge(9171, 0);
    apron(front, -19.47, -0.145, 19.74, 18.86);
    tileArea(front, -18.54, -0.068, 17.174, 4.278, 1);
    apron(west, -17.29, 0, 23.118, 5.571);
    apron(west, 16.765, 0.11, 23.113, 10.966);
    block(front, 0, 1.959, 8.012, 4.144, 8.717);
    block(front, -5.711, 1.587, 3.422, 3.019, 0.817);
    block(front, -11.178, 1.653, 7.725, 1.419, 0.817);
    block(front, 5.75, 1.601, 3.438, 3.102, 0.818);

    for (const s of [-1, 1]) {
        glow(front, s * 5.26, 1.533, 3.259, 0xff_e8_c4);
    }

    pad(
        front,
        -1.582,
        7.486,
        0,
        [true, true, false, true, false, true, true, true, false, true, true],
        2.713,
    );

    block(west, 6.826, 0.777, 2.785, 1.615, 0.323);
    const grill = estate(9173, Math.PI);
    tileArea(grill.f, -17.421, 3.384, 13.261, 6.252, 1);
    tileArea(grill.f, -17.421, -3.845, -12.019, 3.456, 1);
    const press = estate(pressKiosk);
    const food = estate(greengrocer);

    for (const [kiosk, w, l] of [
        [press, 5.121, 2.216],
        [food, 8.146, 5.629],
    ]) {
        block(kiosk.f, 0, 0, w, l, 3.122);
        apron(kiosk.f, -w * 0.5 - 0.788, -l * 0.5 - 1.026, w * 0.5 + 1.089, l * 0.5 + 2.322);
        glow(kiosk.f, 0, l * 0.5 + 0.35, 2.47);
    }

    const stalls = edge(9219, 1);
    tileArea(stalls, -11.646, -0.44, 11.616, 3.818, 2);
    const meat = edge(9174, 0);
    tileArea(meat, -7.01, 0, 7.187, 3.45, 1);
    apron(meat, -8.219, 3.32, 7.213, 13.868);
    pad(meat, 0, 6.644, 0, [true, true, false, true, false], 2.841);
    block(meat, 0.138, 1.092, 2.958, 2.382, 0.314);
    entry(2683, -1, 276.6, 292.2);
    const hall = edge(9170, 3);
    apron(hall, -16.248, 0.021, 15.945, 10.776);
    tileArea(hall, -16.457, -0.083, 15.818, 3.743, 1);
    pad(hall, 4.678, 6.078, 0, [true, false, true, true, true], 2.702);
    const corner = edge(9170, 0);
    tileArea(corner, 6.571, -0.064, 13.418, 3.67, 1);
    block(corner, 8.527, 0.651, 3.041, 1.442, 0.398);
    block(hall, -13.775, 1.246, 4.069, 2.744, 12.611);
    glow(corner, 8.527, 1.379, 2.916);
    const court = edge(9170, 2);
    tileArea(court, -9.54, -0.467, 14.738, 17.95, 1);
    block(court, 2.396, 1.566, 6.415, 3.232, 3.861);
    const restaurant = edge(cornerStalls.wine, 3);
    tileArea(restaurant, -18.556, -0.057, 18.644, 3.692, 2);
    apron(restaurant, -15.612, 3.517, 14.04, 8.234);
    const snacks = edge(cornerStalls.takeaway, 3);
    tileArea(snacks, -8.46, -0.064, 8.658, 3.144, 2);
    const shop = edge(cornerStalls.groceries, 3);
    tileArea(shop, -6.14, 0, 5.611, 5.497, 1);
    const back = estate({x: 0, z: 0, a: 0});

    for (const [x, z, n, du, dv] of [
        [54, -3182, 12, -0.345, 5.923],
        [56, -3191, 8, 0.514, -6.567],
        [100, -3253, 7, -2.628, -5.027],
        [66, -3253, 6, 2.231, 5.429],
        [78, -3266, 5, 1.778, 5.214],
        [74, -3246, 5, 3.17, 4.583],
        [53, -3148, 7, -0.239, 5.17],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + i * du + Math.sin(z + i * 2.39) * 2.258;
            const v = z + i * dv + Math.cos(x + i * 5.71) * 1.734;

            if (
                !cityData.street(u, v, 1.448) &&
                !cityData.houseAt(u, v, 2.31) &&
                !cityData.foot(u, v, 1.276)
            ) {
                back.tree(u, v, 10.221 + 3.267 * Math.cos(i + x), i % 4 ? 0 : 6);
            }
        }
    }
};
