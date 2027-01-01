import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const placeRailwayLaneCars = park => {
    for (const [x, z, a, van] of [
        [-122.27, -1372.55, -1.401, false],
        [-113.51, -1371.07, 1.739, false],
        [-114.824, -1380.784, 3.319, true],
        [-94.421, -1378.894, 0.178, false],
        [42.318, -1354.721, -0.427, true],
    ]) {
        park(x, z, a, false, -0.031, true, van);
    }
};

export const prepareRailwayLane = (cityData, {tiles, frame, estate, apron, pave}) => {
    const f = frame(0, 0);
    const cover = cityData.plantingCover;
    const {plantedBed, tree} = estate(f);
    const street = cityData.plan.roads[2246];
    street.vergeCover = cover;

    street.treeGaps = [
        {side: -1, from: 336, to: street.length},
        {side: 1, from: 529, to: street.length},
        {side: 1, from: 399, to: 418},
    ];

    // подъезды к воротам заполняют зазор между четырьмя участками стены и дорогой
    const building = cityData.architecture[5713];

    for (const [edge, lo, hi, near, far] of [
        [5, -65.271, 65.395, 3.595, 3.739],
        [6, -19.761, 19.682, 4.049, 3.437],
        [7, -23.318, 23.169, 5.013, 3.908],
        [8, -10.668, 11.38, 3.758, 5.712],
    ]) {
        const row = getCourtyardEdgeFrame(frame, building, edge);

        tiles(
            row,
            [
                [lo, -0.251],
                [hi, -0.251],
                [hi, far],
                [lo, near],
            ],
            'asphalt',
            -0.041,
            cover,
        );
    }

    tiles(
        f,
        [
            [-143.807, -1377.838],
            [-137.253, -1383.757],
            [-128.464, -1375.328],
            [-143.619, -1373.583],
        ],
        'asphalt',
        -0.038,
        cover,
    );

    tiles(
        f,
        [
            [54.381, -1345.637],
            [69.318, -1348.166],
            [83.931, -1337.148],
            [60.323, -1336.486],
        ],
        'asphalt',
        -0.038,
        cover,
    );

    apron(f, -127.634, -1388.87, -112.666, -1374.608, -0.032, cover);

    tiles(
        f,
        [
            [-101.65, -1386.866],
            [-90.581, -1385.511],
            [-92.379, -1371.131],
            [-104.473, -1372.33],
        ],
        'asphalt',
        -0.031,
        cover,
    );

    tiles(
        f,
        [
            [34.256, -1358.837],
            [45.372, -1359.323],
            [47.752, -1347.315],
            [42.847, -1347.177],
        ],
        'earth',
        -0.027,
        cover,
    );

    tiles(
        f,
        [
            [-18.853, -1366.861],
            [-12.838, -1368.867],
            [-9.644, -1357.288],
            [-16.776, -1358.316],
        ],
        'earth',
        -0.033,
        cover,
    );

    pave(f, -127.348, -1395.455, -62.218, -1388.714, 2, cover);

    for (const [x, z, h] of [
        [-128.721, -1395.119, 12.453],
        [-126.814, -1387.391, 10.867],
        [-123.157, -1395.912, 14.578],
        [-119.674, -1388.721, 12.065],
        [-116.831, -1396.649, 8.739],
        [-108.528, -1380.897, 6.214],
        [-88.109, -1380.948, 7.165],
        [-81.947, -1376.776, 6.257],
        [-74.903, -1373.603, 5.18],
        [-68.173, -1375.186, 4.482],
        [-61.889, -1373.314, 5.174],
        [63.718, -1349.201, 12.14],
        [74.179, -1340.683, 11.59],
        [84.265, -1341.613, 10.344],
        [92.658, -1338.181, 9.966],
        [104.124, -1330.092, 11.125],
    ]) {
        tree(x, z, h, 2);
    }

    for (const [start, end] of [
        [391, 400],
        [418, 445],
        [473, 499],
    ]) {
        for (let i = start; i <= end; i += 2.32) {
            const near = street.at(i, 4.005 + Math.cos(i * 0.466) * 0.953);
            plantedBed(near.x, near.z, 2.231 + Math.sin(i) * 0.427);

            if (i % 5 < 2.22) {
                continue;
            }

            const far = street.at(i, 7.494 + Math.cos(i * 1.6));
            tree(far.x, far.z, 9.886 + Math.cos(i) * 2.956, 2);
        }
    }

    for (let i = 0; i < 11; i++) {
        const x = -130.072 + i * 0.993;
        plantedBed(x, -1386.435 + Math.sin(i * 1.351) * 1.201, 2.794 + Math.sin(i) * 0.75);
    }
};
