import {setSquarePaths} from '../../parks/paths.js';

import {memorial} from './memorial.js';

export const addSchoolGardenPaths = sides => {
    const [x, z, a] = memorial;

    setSquarePaths(sides, {x, z, a}, [
        [
            null,
            2.097,
            [
                [0, 24.391],
                [0, 6.488],
                [0, 3.349],
            ],
        ],
        [
            null,
            2.05,
            [
                [0.243, -3.123],
                [0.243, -6.948],
                [0.38, -23.178],
            ],
        ],
        [
            null,
            1.684,
            [
                [-12.381, -6.948],
                [4.778, -6.948],
                [4.778, 6.488],
                [-12.381, 6.488],
                [-12.381, -6.948],
            ],
        ],
        [
            null,
            1.837,
            [
                [0.38, -23.178],
                [-6.825, -23.178],
                [-27.718, -26.041],
                [-30.612, -27.741],
                [-32.074, -38.108],
            ],
        ],
        [
            null,
            1.511,
            [
                [0.38, -23.178],
                [4.187, -21.675],
                [14.93, -10.223],
                [19.251, 1.693],
                [31.377, 2.846],
            ],
        ],
    ]);

    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            null,
            2.669,
            [
                [2817.45, -1467.86],
                [2819.413, -1455.93],
                [2820.8, -1453.7],
            ],
        ],
        [
            null,
            1.189,
            [
                [2795.43, -1457.644],
                [2798.269, -1434.609],
                [2800.668, -1405.908],
                [2828.374, -1406.485],
                [2856.795, -1410.657],
                [2855.688, -1418.682],
            ],
        ],
    ]);
};

export const prepareSchoolGarden = (edge, {estate, tileArea, frame, block, glow, pad, apron}) => {
    const school = edge(14_799, 2);
    const {railing, tree, plantedBed} = estate(school);
    tileArea(school, -14.116, 0, 13.153, 8.514);
    tileArea(school, -2.018, 1.237, 2.162, 17.355, 1);
    block(school, 0, 1.147, 4.259, 2.305, 3.716);
    glow(school, 0, 2.47, 3.326);
    const fence = 0x49_3b_3b;

    for (const s of [-1, 1]) {
        railing(s * 1.319, 9.485, s * 17.273, 9.485, fence, 1.941);
        railing(s * 17.273, 9.485, s * 17.273, -24.373, fence, 1.941);
        tree(s * 14.175, 8.117, 7.991, 6);

        for (let i = 0; i < 4; i++) {
            plantedBed(s * (3.073 + i * 1.471), 8.662, 0.897, 2);
        }
    }

    railing(-17.273, -24.373, 17.273, -24.373, fence, 1.941);
    apron(school, -15.796, 17.426, 2.941, 24.496);
    pad(school, -7.411, 21.963, 0, [false, true, false, true, false], 2.672);
    const f = frame(...memorial);
    const park = estate(f);
    tileArea(f, -11.668, -6.185, 4.555, 5.875);
    block(f, 0, 0, 5.479, 5.428, 0.235);
    block(f, 0, 0, 3.776, 3.731, 0.678);
    block(f, 0, 0, 1.833, 1.821, 8.464);
    glow(f, 0, 1.135, 0.895, 0xff_db_94);
    glow(f, 0, 2.836, 0.094, 0xff_df_98);

    for (const s of [-1, 1]) {
        block(f, 3.625 * s, 8.35, 2.809, 0.126, 2.237, 'rail');
        park.plantedBed(3.622 * s, 9.259, 1.154, 1);

        for (let j = 0; j < 4; j++) {
            park.tree(s * (5.784 + j * 0.671), 9.616 + j * 3.483, 9.771 + (j % 3) * 1.266, 4);
        }

        for (let j = 0; j < 4; j++) {
            park.tree((2.61 + 3.263 * j) * s, -9.613, 10.339 + (j % 2) * 2.955, 4);
        }

        park.tree(8.691 * s, 15.103, 15.261, 6);
        park.tree(11.282 * s, 8.347, 13.344, 6);
    }
};
