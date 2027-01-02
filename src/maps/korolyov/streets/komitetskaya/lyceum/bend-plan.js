import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

export const unfinished = [-622.19, -1590.48, 2.218];
export const nesterenkoGarages = [-614, -1666, 1.477];

// плоские крыши по сторонам внутреннего проезда, к путям ряды поворачивают
export const garageRows = [
    [-11.752, -1.636, -0.0138, 82.238, 6.461, 3.184, 22],
    [45.129, -1.862, -0.028, 21.529, 6.047, 3.113, 6],
    [-18.929, -14.317, -0.005, 68.834, 6.664, 3.324, 18],
    [35.596, -12.226, 0.115, 38.793, 6.014, 3.153, 10],
    [40.479, -18.958, 0.157, 37.066, 5.673, 3.215, 10],
];

const steppedWing = [
    [-39.938, -23.266],
    [-37.086, -26.574],
    [-31.814, -26.574],
    [-29.364, -28.706],
    [-24.627, -28.706],
    [-22.315, -28.937],
    [-16.835, -28.847],
    [-10.646, -28.183],
    [-4.117, -27.421],
    [3.548, -26.415],
    [7.271, -23.183],
];

export const rearBoxes = () => {
    const loop = [...steppedWing];

    for (let i = 0; i < 8; i++) {
        const x = 6.557 - 5.458 * i;
        const z = -19.546 - i * 0.179;
        loop.push([x, z], [x - 3.343, z - 1.837]);
    }

    loop.push([-37.107, -21.129]);
    return loop;
};

export const addLyceumBendPlots = add => {
    const rectangle = (origin, w, l, height, details = {}) => {
        const u = w * 0.5,
            v = l * 0.5;

        add({
            origin,
            loop: [
                [-u, -v],
                [u, -v],
                [u, v],
                [-u, v],
            ],
            height,
            kind: 1,
            ...details,
        });
    };

    rectangle(unfinished, 19.74, 10.9, 8.109, {
        kind: 5,
        levels: 2,
        street: 'улица А.И. Нестеренко',
        number: '31',
        entry: [1206, 174.438],
    });

    const [x, z, a] = nesterenkoGarages,
        c = Math.cos(a),
        s = Math.sin(a);

    for (const [u, v, angle, w, l, h] of garageRows) {
        rectangle([x + c * u - s * v, z + s * u + c * v, a + angle], w, l, h);
    }

    add({origin: nesterenkoGarages, loop: rearBoxes(), height: 3.269, kind: 1});
};

export const lyceumPosts = [
    [100.524, 5.38, 'noStopping40', 4.026],
    [226.413, 5.17, 'school40', 4.19],
    [264.298, 5.08, 'tow', 3.31],
    [296.285, -5.56, 'leftBend', 4.11],
    [374.273, -5.18, 'park', 3.38],
    [437.936, -5.337, 'schoolZone200', 5.28],
];

export const buildersFence = [
    [
        1.035,
        [
            [-10.846, -0.917],
            [-10.846, 4.987],
        ],
    ],
    [
        1.236,
        [
            [-10.846, 4.987],
            [-10.514, 6.864],
            [-6.485, 7.128],
            [-1.126, 6.846],
            [6.926, 6.563],
            [10.878, 6.652],
        ],
    ],
    [
        1.811,
        [
            [10.878, 6.652],
            [11.718, 6.783],
            [11.681, 2.918],
        ],
    ],
    [
        1.093,
        [
            [11.89, 6.835],
            [15.337, 7.202],
            [18.594, 7.437],
            [18.743, 3.749],
        ],
    ],
];

export const vehicleBays = [
    [218.256, -6.736, Math.PI, 2.105, 5.955, 2.642],
    [244.274, -8.71, -Math.PI * 0.5 - 0.084, 2.238, 7.04, 2.442],
];

export const prepareLyceumBend = (
    cityData,
    {frame, estate, block, tiles, apron, glow, entry, hedge},
) => {
    const road = cityData.plan.roads[1206];
    const g = frame(...nesterenkoGarages);
    const f = frame(...unfinished);
    const cover = cityData.plantingCover;
    const drive = (axis, points) => tiles(axis, points, 'asphalt', -0.026, cover);

    const point = (axis, d, offset) => {
        const p = road.at(d, offset);
        return axis.local(p.x, p.z);
    };

    for (const [d, offset, , height] of lyceumPosts) {
        block(f, ...point(f, d, offset), 0.117, 0.117, height, 'rail');
    }

    // калитка слева от откатных ворот
    block(g, 31.831, 1.14, 4.811, 0.149, 2.211, 'rail');
    glow(g, 30.212, 1.882, 4.874);
    entry(1206, -1, 148.895, 153.617);

    drive(g, [
        [29.514, 1.082],
        [34.325, 1.039],
        point(g, 153.67, -4.012),
        point(g, 148.857, -4.012),
    ]);

    drive(g, [
        [29.484, -9.202],
        [34.339, -9.117],
        [34.317, 1.238],
        [29.514, 1.237],
    ]);

    apron(g, -53.141, -11.456, 16.046, -4.526, -0.025, cover);

    drive(g, [
        [15.449, -11.303],
        [55.114, -7.41],
        [55.114, -4.586],
        [15.448, -4.518],
    ]);

    for (const [height, points] of buildersFence) {
        addFenceColliders(f, block, points, height);
    }

    for (const [d, offset, angle, w, l, h] of vehicleBays) {
        const p = road.at(d, offset);
        block(f, ...f.local(p.x, p.z), w, l, h, 'car', p.a + angle - f.a);
    }

    for (const [start, end, depth] of [
        [210.721, 223.971, 10.152],
        [240.715, 250.639, 23.452],
    ]) {
        entry(1206, -1, start, end);

        drive(f, [
            point(f, start, -4),
            point(f, end, -4),
            point(f, end - 0.495, -depth),
            point(f, start + 0.318, -depth),
        ]);
    }

    block(
        f,
        ...point(f, 221.452, -5.095),
        1.348,
        0.504,
        0.752,
        'rail',
        road.at(221.452).a - f.a + Math.PI * 0.5,
    );

    const {tree, plantedBed} = estate(f);

    for (const [d, x, end, z, h] of [
        [102.781, 5.163, 122.482, 5.487, 1.128],
        [124.137, 5.352, 139.261, 5.647, 1.093],
        [143.159, 5.627, 147.182, 5.437, 0.935],
        [146.94, 11.156, 156.128, 11.308, 1.171],
        [156.128, 11.308, 163.751, 11.419, 1.317],
    ]) {
        hedge(f, ...point(f, d, x), ...point(f, end, z), h);
    }

    for (const [d, offset, h, kind] of [
        [101.813, -11.543, 11.24, 6],
        [106.528, -11.866, 10.73],
        [117.429, -11.958, 11.837, 6],
        [123.61, -6.192, 7.88],
        [128.142, -11.809, 12.531, 6],
        [133.17, -5.489, 8.527],
        [140.227, -11.173, 11.326],
        [145.149, -10.839, 9.82],
        [155.928, -10.857, 10.317],
        [159.652, -5.732, 8.91],
        [164.173, -11.022, 11.99],
        [105.861, 11.805, 11.382, 6],
        [112.335, 11.73, 12.819],
        [122.392, 6.937, 12.382, 6],
        [129.537, 11.332, 11.372],
        [136.295, 6.571, 13.772, 6],
        [142.236, 11.629, 12.579, 6],
        [151.131, 6.281, 11.392],
        [161.396, 6.132, 12.726, 6],
        [170.849, 11.758, 11.746, 6],
        [187.637, 10.862, 11.178],
        [195.229, 12.927, 12.296, 6],
        [201.12, 5.927, 10.339, 6],
        [205.774, 11.523, 11.418],
        [210.397, 5.644, 10.907, 6],
        [215.548, 11.613, 12.616, 6],
        [173.338, -9.632, 11.31],
        [206.638, -7.482, 10.51],
        [209.361, -10.846, 13.918],
        [226.946, -8.446, 12.294],
        [232.493, -9.471, 11.321],
        [237.628, -13.513, 12.418],
        [253.638, -13.35, 13.47],
        [231.49, 6.152, 13.155, 6],
        [249.261, 6.022, 11.538],
    ]) {
        tree(...point(f, d, offset), h, kind, true);
    }

    for (const [d, o] of [
        [121.152, -10.829],
        [152.381, 11.272],
        [165.186, 11.677],
        [194.773, 6.024],
        [206.738, 10.721],
        [215.443, -11.671],
        [221.933, -12.843],
        [234.395, -11.867],
        [245.29, 11.56],
    ]) {
        plantedBed(...point(f, d, o), 1.586, 2, 2.38);
    }
};
