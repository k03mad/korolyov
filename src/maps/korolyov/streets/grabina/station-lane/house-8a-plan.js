import {setSquarePaths} from '../../../parks/paths.js';

import {frameLaneWalk} from './frame-plan.js';

const axis = [-2966.05, -1310.65, -0.0184];
export const grabina8A = {width: 20.66, depth: 16.664, wing: 3.141, eaves: 6.873};
export const backRoom = {left: -15.476, right: -7.741, front: -12.613, end: -5.318, top: 3.273};
export const sidePorch = {x: -11.439, z: -0.756, w: 2.276, l: 3.324};
export const platformDoor = {x: 0.937, cover: 3.36, length: 2.798};
export const serviceBench = {x: 3.892, z: -15.517, a: 0.057};
export const yardStore = {x: -22.242, z: -5.954, w: 3.985, l: 4.108, top: 2.738};

const corners = (w, l) => [
    [-w / 2, -l / 2],
    [w / 2, -l / 2],
    [w / 2, l / 2],
    [-w / 2, l / 2],
];

const [x0, z0, bearing] = axis;

const c = Math.cos(bearing),
    s = Math.sin(bearing);

const at = ([x, z]) => [x0 + c * x - s * z, z0 + s * x + c * z];

// the workshop wall on the street continues beyond the upper floor
export const grabina8AOutline = corners(grabina8A.width, grabina8A.depth).flatMap(p =>
    at(p).map(v => v * 10),
);

export const addGrabina8APlots = add => {
    const {left, right, front, end, top} = backRoom;
    const west = -grabina8A.width * 0.5;
    const rear = -grabina8A.depth * 0.5;

    add({
        origin: axis,
        loop: [
            [left, front],
            [right, front],
            [right, rear],
            [west, rear],
            [west, end],
            [left, end],
        ],
        height: top,
    });

    const {x, z, w, l} = yardStore;

    add({
        origin: [...at([x, z]), bearing],
        loop: corners(w, l),
        height: yardStore.top,
    });
};

export const addGrabina8APaths = (sides, origin) => {
    const roadZ = sides[935][1][3];
    const end = sides[901][1].slice(-2);
    const bend = [290.761, -34.161];

    setSquarePaths(sides, origin, [
        [
            901,
            1.512,
            [
                [262.2, -33.3],
                [269.1, -33.5],
                [279.584, -33.716],
                bend,
                [293.337, -35.54],
                [297.54, -39.51],
                [300.621, -41.706],
                ...frameLaneWalk,
                [end[0] * 0.1 - origin.x, end[1] * 0.1 - origin.z],
            ],
        ],
        [
            935,
            1.362,
            [
                bend,
                [291.244, -41.823],
                [290.819, -55.837],
                [290.212, -65.689],
                [289.7, roadZ * 0.1 - origin.z],
            ],
        ],
    ]);
};

export const prepareGrabina8A = ({estate, block, glow, tiles, tileArea, path, entry}) => {
    const {f, tree, plantedBed} = estate(2560);
    const {x, cover, length} = platformDoor;
    const south = grabina8A.depth * 0.5;
    const porch = sidePorch;
    block(f, porch.x, porch.z, porch.w, porch.l, 2.833);
    block(f, x, south + length * 0.5, cover, length, 0.186);

    for (const dir of [-1, 1]) {
        block(f, x + dir * (cover * 0.5 - 0.089), south + length * 0.5, 0.192, length, 1.043);

        block(
            f,
            x + dir * (cover * 0.5 - 0.089),
            south + length - 0.096,
            0.124,
            0.133,
            2.789,
            'rail',
        );
    }

    block(f, 2.973, 13.512, 0.166, 0.172, 5.395, 'rail');
    block(f, serviceBench.x, serviceBench.z, 2.671, 1.543, 0.824, 'wall', serviceBench.a);
    glow(f, x, south + 0.397, 2.464);
    glow(f, porch.x, porch.z + 1.778, 2.363);

    // access from the footpath between the two station platforms and the shops
    tileArea(f, x - 1.071, south + length - 0.13, x + 1.071, 16.061, 2);
    path(f, -13.878, 9.443, x - 1.862, 9.444, 1.368);
    path(f, -13.893, 9.664, -13.903, 1.409, 1.389);
    path(f, -13.937, 1.581, -11.378, 1.585, 1.212);
    path(f, -11.377, 1.638, -11.378, 1.021, 1.196);
    path(f, -18.244, -0.781, -12.734, -0.782, 1.461);
    path(f, -18.21, -0.722, -18.518, -8.747, 1.427, 3);
    path(f, -18.51, -8.707, -16.22, -9.173, 1.312, 3);
    path(f, -25.492, -0.582, -18.143, -0.773, 1.391, 3);
    path(f, -25.52, -0.601, -25.488, -6.865, 1.37, 3);

    entry(743, 1, 151.61, 171.345);

    tiles(
        f,
        [
            [-17.864, -20.47],
            [2.375, -20.969],
            [2.41, -12.963],
            [-17.662, -12.59],
        ],
        'asphalt',
        -0.024,
    );

    tiles(
        f,
        [
            [-7.741, -12.787],
            [6.236, -13.515],
            [6.449, -8.217],
            [-7.741, -8.17],
        ],
        'asphalt',
        -0.023,
    );

    for (const [u, v, h, k] of [
        [-15.242, 5.311, 13.121, 0],
        [-13.885, 11.284, 17.114, 0],
        [-5.607, 11.472, 13.788, 2],
        [4.696, 11.295, 14.255, 2],
        [-2.139, -11.826, 16.697, 2],
        [4.838, -11.356, 11.472, 2],
        [8.54, -10.88, 15.955, 0],
        [8.603, -15.217, 13.512, 2],
        [6.548, -14.029, 9.795, 2],
    ]) {
        tree(u, v, h, k, v < -9);
    }

    for (const [u, v, n] of [
        [-16.128, 4.538, 2],
        [5.897, -13.515, 4],
        [6.847, -16.236, 3],
        [-19.475, -7.952, 3],
    ]) {
        for (let i = 0; i < n; i++) {
            plantedBed(
                u + i * 1.126,
                v + 0.519 * Math.sin(i + u),
                1.239 + 0.493 * Math.sin(i * 1.63 + v),
                2,
            );
        }
    }
};

export const placeGrabina8ACars = ({architecture}, park) => {
    const b = architecture[2560];

    for (const [x, z, a] of [
        [-14.996, -16.32, 0.021],
        [-12.117, -16.287, -0.109],
        [-9.346, -16.389, -0.057],
        [-6.221, -16.445, 3.019],
        [-3.264, -16.649, 0.033],
    ]) {
        park(b.x + b.c * x - b.s * z, b.z + b.s * x + b.c * z, b.a + a, false, -0.024, true);
    }
};
