import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const prepareLawInstitute = (
    cityData,
    {frame, estate, block, apron, glow, entry, path, pad, tiles},
) => {
    const f = getCourtyardEdgeFrame(frame, cityData.architecture[1743], 1);
    const {tree, plantedBed} = estate(f);
    apron(f, -10.73, 0, 10.83, 15.18);

    tiles(
        f,
        [
            [-7.87, 15.18],
            [3.44, 15.18],
            [3.44, 24.79],
            [-8.17, 27.85],
        ],
        'asphalt',
    );

    entry(335, 1, 170, 182);
    path(f, 9.79, 0.28, 9.79, 19.45, 1.69, 1);
    block(f, 0, 1.56, 7.64, 3.19, 0.51);
    glow(f, 0, 2.21, 3.29);
    pad(f, -7.09, 8.16, Math.PI / 2, [true, false, true], 3.03);
    pad(f, 7.19, 7.78, -Math.PI / 2, [true, true, false], 2.98);

    for (const side of [-1, 1]) {
        for (const [x, z] of [
            [12.83, 3.44],
            [16.12, 7.41],
            [21.37, 9.61],
            [10.33, 17.53],
        ]) {
            tree(side * x, z, 12.63 + Math.cos(x), 6);
            plantedBed(side * x + 1.2, z - 1.22, 1.38);
        }
    }
};
