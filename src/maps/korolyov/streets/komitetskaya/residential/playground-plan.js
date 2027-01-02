import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {courtPaving} from './south-walks.js';

export const playItems = [
    ['basket', -15.58, -30.861, 3.795, 2.117, 2.971, 0],
    ['pair', -15.618, -36.633, 3.865, 1.952, 2.616, 0],
    ['towers', -9.252, -33.886, 1.324, 8.474, 3.488, 0],
    ['sand', 0.872, -29.378, 3.185, 3.211, 0.398, 0],
    ['spring', -4.754, -32.203, 1.478, 0.703, 0.994, -0.19],
    ['board', -5.556, -26.769, 1.573, 0.179, 1.864, 0.095],
];

export const playSeats = [
    [-18.322, -33.747, -Math.PI * 0.5, 1],
    [-4.791, -41.239, Math.PI * 0.5, -1],
    [-7.814, -43.641, 0, 1],
    [-14.04, -41.332, Math.PI * 0.5, 0],
];

export const playEdges = draw => {
    draw(-19.1, -28.1, -9.558, -28.1);
    draw(-7.317, -28.1, -2.62, -28.1);
    draw(-19.1, -39.2, -19.1, -28.1);
    draw(-19.1, -39.2, -11.785, -39.2);
    draw(-9.472, -39.2, -2.62, -39.2);
    draw(-2.62, -39.2, -2.62, -38.312);
    draw(-2.62, -36.202, -2.62, -28.1);
};

export const placePlayground = (f, {block, tiles, path}, cover) => {
    const {square} = courtPaving(f, tiles, cover);
    square(-19.124, -39.212, -2.595, -28.077, 2);
    square(-15.217, -44.234, -3.762, -39.248, 1);

    for (const [, x, z, w, l, h, a] of playItems) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    block(f, -7.304, -34.825, 2.617, 0.855, 1.537, 'rail');
    block(f, -10.915, -32.947, 2.07, 0.938, 1.927, 'rail');

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.774,
        ),
    );

    path(f, -8.411, -28.29, -8.354, -19.641, 1.771, 1);
    path(f, -10.637, -39.085, -10.645, -46.933, 1.725, 1);
    path(f, -2.893, -37.221, 10.367, -37.318, 1.694, 1);
};
