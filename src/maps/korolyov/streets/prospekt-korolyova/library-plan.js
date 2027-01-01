import {random} from '../../../../core/planar.js';

import {addBuildingVolumes} from './arcades/arcade-plan.js';

const {PI} = Math;

export const prepareKorolyova24Grounds = (
    cityData,
    {estate, frame, block, glow, pave, path, tiles, apron, hedge},
) => {
    const b = cityData.architecture[3200];
    const {f, porch, tree, plantedBed, bench} = estate(3200, PI);

    addBuildingVolumes(b, f, [
        [-78.016, -2.708, 50.551, 10.172, 27.54],
        [50.551, -15.828, 77.662, 16.097, 11.653],
        [77.662, 4.224, 81.346, 15.986, 3.263],
    ]);

    const door = frame(...f.at(77.662, 0.867), f.a - PI * 0.5);
    block(door, 0, 1.091, 3.43, 2.786, 0.341);
    block(door, 5.234, 0.986, 7.37, 2.773, 1.057, 'rail');
    block(door, -9.263, 1.842, 11.812, 3.684, 3.263);
    block(door, -9.263, 4.274, 2.576, 1.332, 0.217);

    for (const z of [-16.741, 17.009]) {
        block(f, 73.222, z, 5.882, 1.831, 2.677);
    }

    glow(door, 0, 1.615, 2.992, 0xc2_eb_ff);
    glow(door, -9.263, 4.147, 2.757, 0xff_d2_94);
    // the lower ground-floor windows stand just above the paved forecourt
    apron(f, 49.834, -20.908, 78.697, -15.587);

    tiles(
        f,
        [
            [76.631, -20.448],
            [87.247, -20.448],
            [94.841, 15.827],
            [76.631, 16.228],
        ],
        true,
    );

    tiles(
        f,
        [
            [48.741, 15.944],
            [91.321, 15.944],
            [85.571, 19.372],
            [48.741, 19.03],
        ],
        true,
    );

    // the path bends around the covered stair at the Kommunalnaya end
    const verge = cityData.plantingCover;
    cityData.plan.roads[1205].vergeCover = verge;

    tiles(
        f,
        [
            [65.441, 18.841],
            [81.657, 18.841],
            [78.403, 20.183],
            [68.916, 20.148],
        ],
        true,
        -0.023,
        verge,
    );

    path(f, 78.17, 0.637, 95.621, -3.375, 3.367, 1);
    path(f, 83.061, 15.093, 83.261, -21.313, 2.118, 1);

    const start = -78.016;
    const end = 50.551;
    const step = (end - start) / 6;
    const rnd = random(32_487);
    path(f, -75.932, -9.117, 46.177, -9.064, 2.736);
    // keep both branches in the passage between the library and Suvorova 8A
    path(f, -76.376, -4.536, -76.875, -20.777, 2.467);
    path(f, -76.875, -20.777, -83.428, -24.103, 2.426);
    path(f, 46.177, -9.064, 49.406, -19.527, 2.187);

    for (let i = 0; i < 6; i++) {
        const x = start + step * (i + 0.5);
        porch(x, -2.781, PI);
        path(f, x, -5.792, x, -11.19, 3.466);
        path(f, x, -11.09, x + (i === 0 ? 3.311 : 0), -19.434, 2.247);

        for (const s of [-1, 1]) {
            const u = x + s * 5.726;
            const v = -6.827 + rnd() * 0.85;
            bench(u, v, 0);
            tree(u + s * 1.537, -6.016, 6.293 + rnd() * 6.935, i % 2 ? 6 : 3);
            hedge(f, u - 1.771, v + 1.052, u + 1.885, v + 1.052, 0.707, 11);

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    x + (5.326 + 1.785 * j) * s,
                    -4.415 + 0.65 * rnd(),
                    1.01 + rnd() * 0.551,
                    (j + i) % 3,
                );
            }

            tree(u - 1.032 * s, -13.251, 10.492 + 6.983 * rnd(), i % 3);

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    u + 4.712 * rnd() - 2.35,
                    -15.567 + rnd() * 3.83,
                    0.783 + rnd() * 0.67,
                    1,
                );
            }

            if (i % 2) {
                tree(x + s * 9.363, -15.096 + rnd() * 3.311, 13.07 + rnd() * 5.097, 6);
            }
        }
    }

    path(f, -76.376, -4.536, -80.855, -4.597, 1.953);
    path(f, -80.855, -4.597, -80.858, 15.443, 2.579);
    path(f, -80.858, 15.443, -64.127, 17.465, 2.121);
    pave(f, start, 10.045, end, 11.733, 4);

    for (let j = 0; j < 41; j++) {
        const x = start + 1.446 + j * 3.052;

        if (j % 3 === 0) {
            tree(x, 13.581 + rnd(), 6.354 + rnd() * 4.373, j % 4);
        }

        if (j % 6 === 0) {
            tree(x, 20.422, 8.514 + rnd() * 2.741, 1);
        }

        if (j % 5) {
            plantedBed(x, 12.624 + rnd() * 2.066, 0.917 + 0.619 * rnd(), 2);
        }
    }
};
