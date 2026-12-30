import {prepareConstructionSite} from '../../../../city/infrastructure/construction/site-plan.js';

const {PI} = Math;
const street = 'Калининградская улица';
const wall = {slab: true, high: 2.271, tint: 0x9e_c2_b5};
const back = {high: 2.181, tint: 0x82_85_80};

export const kaliningradskaya9Site = {
    name: 'ЖК «Калининградская 9»',
    street: 'ул. Калининградская, 9',
    brand: 'ПРОФСТРОЙ',
    paint: '#314955',
    shade: '#162330',
    subtitle: 'Многоквартирные дома со встроенными помещениями',
    sketch: [
        [-86, -26, 86, 32, 5, '#ada495'],
        ...[-48, 0, 48].map(x => [x - 15, -16, x + 15, 13, 72, '#b1b8c2']),
    ],
    origin: [-1481.713, 502.941, 0.1766],
    fences: [
        {
            ...wall,
            points: [
                [-36.172, 154.873],
                [-35.919, 123.622],
            ],
        },
        {
            ...wall,
            points: [
                [-35.829, 112.049],
                [-35.137, -10.575],
                [-31.611, -77.04],
                [-29.525, -117.277],
            ],
        },
        {
            ...back,
            points: [
                [-31.611, -77.04],
                [69.774, -76.239],
                [78.116, 78.423],
                [68.113, 94.719],
                [73.274, 144.426],
                [-34.752, 150.871],
            ],
        },
        {
            ...back,
            points: [
                [-35.741, 123.591],
                [-30.789, 123.526],
            ],
        },
    ],
    soil: [
        [
            [-31.017, -75.538],
            [69.368, -75.775],
            [77.538, 78.374],
            [-35.317, 79.393],
        ],
        [
            [-35.319, 79.394],
            [77.45, 78.373],
            [67.125, 95.131],
            [-35.468, 95.267],
        ],
        [
            [-35.481, 95.267],
            [67.027, 95.131],
            [72.946, 144.243],
            [-35.638, 150.561],
        ],
    ],
    asphalt: [
        [-42.824, 112.069, -0.463, 123.573],
        [39.222, -69.161, 47.912, 123.434],
    ],
    cranes: [
        [-21.525, -35.402, 0.197, 65.522, 54.835, 0x9d_38_29, 0.68, 9.98],
        [-10.087, -15.689, 1.716, 58.774, 48.163, 0xa6_40_32, 0.78, 11.346],
    ],
    boards: [[-36.441, 106.413, PI * 0.5 - 0.005, 4.558]],
    lights: [
        [-29.194, -64.526, PI * 0.287, 7.636],
        [-33.146, 26.688, 1.458, 8.222],
        [-32.261, 98.654, PI * 0.536, 7.998],
        [31.13, 102.075, PI + 0.512, 8.832],
        [53.028, 28.583, -1.78, 8.228],
        [53.744, -68.831, -1.131, 8.837],
    ],
    cabins: [
        [-31.189, 129.062, -PI * 0.5, 0x79_7f_85],
        [-31.172, 135.765, -PI * 0.5, 0x78_77_77],
        [-31.171, 142.321, -PI * 0.5, 0x7d_7a_71],
        [61.875, -22.611, PI * 0.5, 0xab_80_63],
        [61.988, -29.417, PI * 0.5, 0xaa_74_54],
        [6.633, 142.531, PI, 0x6a_75_79],
        [-0.289, 142.527, PI, 0x9c_76_58],
        [14.437, 141.968, PI, 0x54_65_77],
    ],
    machines: [
        [13.823, 119.747, -1.437, 0xc5_78_1c],
        [48.438, -45.023, 1.554, 0xe2_9d_31],
    ],
    stocks: [
        [-30.692, 2.994, 0.087, 2],
        [-29.114, 3.187, 0.129, 2],
        [-27.412, 3.174, 0.062, 2],
        [-25.728, 3.389, 0.104, 1],
        [-29.027, 4.594, 0.111, 1],
        [-27.279, 4.633, 0.185, 2],
        [-29.677, 51.631, 0.044, 1],
        [-28.018, 51.755, 0.016, 2],
        [-26.497, 51.638, 0.032, 2],
        [-28.431, 53.151, 0.06, 2],
        [-26.74, 53.213, 0.093, 1],
        [-25.043, 53.388, 0.136, 1],
        [9.93, 103.079, 0.229, 3],
        [11.445, 103.574, 0.273, 2],
        [13.098, 103.975, 0.258, 2],
    ],
    heaps: [
        [-8.673, 134.58, 0.286, 17.274, 6.382, 2.483, true],
        [24.931, 127.891, -0.214, 19.422, 8.334, 2.351],
        [31.478, 136.299, 0.072, 15.731, 6.552, 1.56, true],
        [58.676, 69.417, -1.372, 24.728, 7.781, 2.319],
        [-29.565, 87.813, -1.076, 12.432, 6.248, 2.156, true],
        [61.316, 20.828, 1.437, 32.752, 9.581, 2.649, true],
    ],
    pipes: [
        [-20.413, 105.406, 0.173, 14.119, 4],
        [32.612, -40.316, -1.296, 12.674, 4],
        [-27.416, -14.399, PI * 0.5, 11.735, 4],
        [-28.182, 39.416, 1.423, 9.442, 3],
        [59.469, -50.836, 0.131, 11.461, 4],
    ],
};

// compass and spacing from the three corners of each footprint on the developer's aerial view
export const kaliningradskaya9Towers = [
    [3.732, -37.929, 0.658, 30.294, 26.359, 13],
    [0.305, 10.698, 0.671, 30.286, 26.382, 12],
    [-0.726, 59.577, 0.669, 30.316, 26.396, 4],
];

export const KALININGRADSKAYA9_FLOOR_HEIGHT = 3.012,
    KALININGRADSKAYA9_PLINTH_HEIGHT = 4.283;

export const getKaliningradskaya9Height = levels =>
    KALININGRADSKAYA9_PLINTH_HEIGHT + (levels - 1) * KALININGRADSKAYA9_FLOOR_HEIGHT;

export const addKaliningradskaya9Plots = add => {
    for (const [j, [x, z, a, w, d, n]] of kaliningradskaya9Towers.entries()) {
        const c = Math.cos(a),
            s = Math.sin(a);

        const loop = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
        ].map(([u, v]) => [x + (u * w * c - v * d * s) * 0.5, z + (u * w * s + v * d * c) * 0.5]);

        const place = j === 1 ? {number: '9', focus: [-8.412, 15.442], entry: [861, 251.366]} : {};

        add({
            origin: kaliningradskaya9Site.origin,
            loop,
            height: getKaliningradskaya9Height(n),
            levels: n,
            kind: 3,
            street,
            ...place,
        });
    }
};

const highRiseCourt = (cityData, {estate, block, pad, glow, path, apron, tiles}) => {
    const b = cityData.architecture[2783],
        span = b.w / 7;

    const {f, tree, plantedBed, bench} = estate(b.id, PI);
    apron(f, -78.173, 9.182, 78.223, 18.19);
    apron(f, -77.79, -20.061, 78.066, -9.202);

    tiles(
        f,
        [
            [-77.898, 12.434],
            [78.219, 12.449],
            [78.183, 14.578],
            [-77.91, 14.567],
        ],
        0,
        -0.013,
    );

    path(f, -75.427, 13.512, 75.471, 13.524, 1.976, 1);

    for (const x of [-3 * span, -span, span, 3 * span]) {
        block(f, x, 10.483, 4.422, 2.351, 2.979);
        block(f, x, 11.948, 3.669, 0.629, 0.347);
        glow(f, x, 10.426, 2.791, 0xff_db_ac);
        bench(x + 5.681, 11.413, -PI * 0.5);

        for (const dir of [-1, 1]) {
            const u = x + dir * 7.737;
            plantedBed(u, 11.431, 0.857);
            plantedBed(u + dir * 1.217, 11.511, 0.544, 1);
        }
    }

    for (const x of [-61.326, -44.42, -20.264, 1.818, 23.224, 40.44, 62.023]) {
        pad(f, x, -16.338, PI, [false, true, true, false, true], 2.927);
    }

    for (const x of [-73.817, -50.076, -38.436, -27.654, 17.844, 24.635, 47.437, 52.339, 70.876]) {
        tree(x, 25.596 + Math.sin(x) * 1.051, 8.263 + Math.sin(x) * 1.341, x < 0 ? 6 : 1, true);
    }

    for (let i = 0; i < 18; i++) {
        plantedBed(-69.763 + i * 2.351, 28.655 + Math.sin(i) * 0.863, 1.132, 2);
    }

    tiles(
        f,
        [
            [-7.356, 30.683],
            [-3.971, 30.747],
            [-4.278, 36.732],
            [-8.093, 36.503],
        ],
        0,
        -0.021,
    );

    for (const x of [-79.782, 79.7]) {
        apron(f, x - 2.329, -20.05, x + 2.318, 17.876);
    }
};

export const prepareKaliningradskaya9Yard = (cityData, helpers) => {
    const {block, entry, glow} = helpers;
    const f = prepareConstructionSite(cityData, helpers, kaliningradskaya9Site);
    const r = cityData.plan.roads[861];
    r.treeGaps ??= [];
    r.treeGaps.push({side: 1, from: 236.824, to: 455.08});
    entry(861, 1, 251.586, 271.735);
    block(f, 30.027, -7.016, 10.863, 122.297, KALININGRADSKAYA9_PLINTH_HEIGHT);
    block(f, -12.394, 88.909, 21.434, 8.61, 0.716);
    block(f, 14.029, 91.063, 21.862, 9.426, 1.617);
    block(f, -8.742, -68.647, 35.446, 6.674, 1.508);
    block(f, 41.842, 92.661, 6.858, 6.863, 1.923);
    glow(f, -7.581, 20.993, 6.882);
    glow(f, 5.384, -42.883, 7.094);
    highRiseCourt(cityData, helpers);
};
