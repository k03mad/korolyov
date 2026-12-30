import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

export const RED_TOWER_LONG_SIDE = 19.476;
export const RED_TOWER_WEST = -8.213;
export const RED_TOWER_EAST = 6.113;
export const RED_TOWER_PORTICO = 10.172;
export const RED_TOWER_ROOF_HEIGHT = 78.037;

const stairs = [
    [-5.393, RED_TOWER_EAST],
    [-5.393, RED_TOWER_PORTICO],
    [5.386, RED_TOWER_PORTICO],
    [5.386, RED_TOWER_EAST],
];

export const redTowerCanopies = [
    [-19.476, -11.982, -13.091, RED_TOWER_WEST],
    [0.197, -11.894, 15.292, RED_TOWER_WEST],
    [15.292, -12.131, 19.476, RED_TOWER_WEST],
];

// the drive between the towers follows the open strip south of the entrance canopy
export const adjustLermontovaRoads = (links, sides, furniture) => {
    const south = links[520][5];

    for (const [j, z] of [
        [0, 466],
        [1, 465],
        [2, 464],
        [3, 459],
    ]) {
        south[j * 2 + 1] = z;
    }

    links[439][5][5] = 466;
    sides[600][1][3] = 465;
    sides[600][2] = 1.436;
    // the zebra spans the parking strip next to 10 k1, south of the original path
    furniture[128] = [2, -25_382, 113];
    sides[681][1] = [-25_288, 112, -25_382, 113, -25_463, 115, -25_484, 23];
    links[475][5].splice(-4, 4, -24_815, 460, -24_889, 459);
};

export const getRedTowerOutline = b => {
    const half = RED_TOWER_LONG_SIDE;

    const loop = [
        [-half, RED_TOWER_WEST],
        [half, RED_TOWER_WEST],
        [half, RED_TOWER_EAST],
        ...stairs.toReversed(),
        [-half, RED_TOWER_EAST],
    ];

    return loop.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + z * b.c + x * b.s),
    ]);
};

export const BLUE_TOWER_HALF_WIDTH = 19.468;

export const BLUE_TOWER_FRONT = 8.344;

export const BLUE_TOWER_SIDE = -7.186;

export const BLUE_TOWER_ROOF_HEIGHT = 60.784;

export const blueTowerBollards = Array.from({length: 13}, (_, i) => [-13.673 + i * 2.235, 16.246]);

export const lermontovaYardBollards = Array.from({length: 8}, (_, i) => [
    -7.857 + i * 2.186,
    -16.827,
]);

export const redTowerBollards = Array.from({length: 8}, (_, i) => [
    -21.319,
    RED_TOWER_WEST - 0.044 + i * 2.049,
]);

const blueTowerGrounds = (cityData, {estate, tiles, apron, block, glow, pad, path, hedge}) => {
    const {f: frame, tree, plantedBed, railing} = estate(2167);

    const tile = (x, z, u, v, material = 3, h = 0.034) =>
        tiles(
            frame,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            material,
            h,
        );

    tile(-24.186, 14.072, 19.981, 16.423);
    tile(-24.186, 8.122, -20.061, 14.078);
    tile(-24.212, -17.438, -21.881, 8.121);
    tile(-19.236, -12.742, 18.922, BLUE_TOWER_SIDE + 0.533);
    tile(20.037, -16.717, 22.657, 17.432);
    tile(17.232, -16.717, 20.052, -6.134);
    tile(17.203, 7.218, 20.046, 17.433);
    // the entrance has a level landing and a raised lawn, with five risers to the street
    tile(-23.546, 8.062, -15.603, 11.744, 2, 0.817);
    tile(-15.603, 8.061, -5.641, 10.629, 2, 0.819);
    tile(-23.412, 3.682, -17.954, 8.075, 2, 0.821);
    block(frame, -19.576, 10.953, 7.917, 6.097, 0.792);
    block(frame, -10.511, 9.331, 9.731, 2.108, 0.815);
    block(frame, -21.311, 5.766, 4.039, 4.199, 0.829);
    block(frame, 0, -8.891, 10.304, 3.694, 4.78);
    glow(frame, -9.987, BLUE_TOWER_FRONT + 0.239, 3.473, 0xff_db_94);
    glow(frame, -17.703, BLUE_TOWER_FRONT + 0.743, 3.367, 0xff_db_9c);

    for (const s of [-1, 1]) {
        glow(frame, s * 2.493, -9.58, 3.713);
    }

    tile(-9.021, -17.083, 8.48, -12.711, 3, 0.078);
    tile(-9.019, -12.711, 8.476, -10.926, 3, 0.076);

    for (const [u, v] of lermontovaYardBollards) {
        block(frame, u, v, 0.111, 0.117, 0.845, 'rail');
    }

    for (const [u, v] of blueTowerBollards) {
        block(frame, u, v, 0.106, 0.114, 0.751, 'rail');
    }

    for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 24; i++) {
            const u = -14.842 + i * 1.391 + Math.sin(j * 342 + i * 39) * 0.326;
            const v = 11.286 + 0.721 * j + 0.163 * Math.cos(i * 119 + j * 74);
            const [x, z] = frame.at(u, v);
            const k = j === 0 && i > 9 ? 2 : 3;
            const h = k === 2 ? 0.724 : 0.375 + Math.sin(i * 21 + j * 3) * 0.153;

            cityData.registry.add('bed', {
                x,
                z,
                y: cityData.land(x, z) + 0.839 - (v - 10.631) * 0.251 - 0.104,
                h,
                k,
                a: frame.a + u * 0.739,
                span: 2.331,
            });
        }
    }

    block(frame, 6.968, 9.369, 24.988, 2.447, 0.762);
    // young trees grow on the parking side of the footpath, clipped hedges face the street
    const rail = (x, z, u, v) => railing(x, z, u, v, 0x35_3c_3a, 0.881, 13);
    rail(-23.515, 134.37, -22.961, 179.452);
    rail(-22.961, 179.452, -16.734, 179.468);
    rail(-16.741, 187.683, -22.755, 187.68);
    rail(-22.755, 187.68, -22.376, 202.328);
    rail(-28.967, 136.621, -28.581, 179.501);
    rail(-28.581, 179.501, -27.087, 179.512);
    rail(-28.519, 187.683, -28.016, 202.034);
    hedge(frame, -28.473, 136.778, -28.097, 179.465, 0.841, 11);
    hedge(frame, -27.968, 187.851, -27.584, 202.014, 0.843, 11);
    hedge(frame, -22.819, 134.671, -22.213, 179.054, 0.743, 11);
    hedge(frame, -22.221, 179.061, -17.557, 179.041, 0.787, 11);
    hedge(frame, -22.148, 188.273, -17.501, 188.269, 0.784, 11);

    for (let i = 0; i < 10; i++) {
        const z = 134.613 + i * 4.732;
        tree(-21.592 + i * 0.043, z, 4.99 + 1.171 * Math.cos(i * 77.74), i % 4 ? 10 : 0, true);
        plantedBed(-22.078 + i * 0.037, z + 1.424, 0.979 + 0.213 * Math.cos(i * 3.144), 2);
    }

    for (let i = 0; i < 4; i++) {
        tree(-27.336, -11.351 + i * 6.491, 10.134 + Math.sin(i * 3.742) * 2.667, 1, true);
    }

    for (let i = 0; i < 7; i++) {
        tree(
            -39.744,
            -41.214 + i * 10.624,
            12.13 + Math.cos(i * 3.147) * 1.626,
            i % 3 ? 0 : 1,
            true,
        );
    }

    for (const x of [-14.951, 14.957]) {
        apron(frame, x - 5.071, -17.946, x + 5.071, -10.926);
        pad(frame, x, x < 0 ? -14.125 : -14.741, Math.PI, [true, x > 0, true], 2.713);
    }

    apron(frame, 21.981, -8.341, 25.839, 10.245);
    railing(23.244, -8.919, 23.255, 8.661, 0x64_67_5b, 0.798, 13);
    path(frame, 15.831, 14.979, -15.264, 14.979, 1.486);
};

export const prepareLermontovaYards = (cityData, helpers) => {
    const {estate, tiles, apron, block, glow} = helpers;
    const {f, plantedBed, tree, railing} = estate(2165);

    addBuildingVolumes(cityData.architecture[2165], f, [
        [
            -RED_TOWER_LONG_SIDE,
            RED_TOWER_WEST,
            RED_TOWER_LONG_SIDE,
            RED_TOWER_EAST,
            RED_TOWER_ROOF_HEIGHT,
        ],
        [-5.39, RED_TOWER_EAST, 5.38, RED_TOWER_PORTICO, 5.791],
    ]);

    const tile = (x, z, u, v, material = 3, h = 0.028) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            material,
            h,
        );

    tile(-21.776, RED_TOWER_WEST - 0.305, -18.761, RED_TOWER_EAST + 6.008);
    tile(-21.776, -15.091, -13.22, RED_TOWER_WEST - 0.303);
    tile(-13.22, -12.347, -0.187, RED_TOWER_WEST - 0.303);
    tile(-0.187, -17.121, 19.569, RED_TOWER_WEST + 0.029);
    tile(19.569, -18.715, 21.687, RED_TOWER_EAST + 4.331);
    tile(-13.22, -18.335, 0, -12.349);
    tile(0.038, -19.57, 19.578, -17.106);
    tile(-21.771, -19.463, -13.218, -15.092);
    tile(-21.764, -21.017, 21.493, -19.549, 2, 0.017);
    tile(16.289, -24.499, 20.697, -20.465, false, 0.032);
    tile(-18.761, RED_TOWER_EAST - 0.058, 19.531, 12.068, 2, 0.021);
    tile(-6.281, 12.068, 6.485, 17.625, 2, 0.021);
    apron(f, -21.741, 12.149, -6.306, 17.631);
    apron(f, 6.485, 12.149, 21.963, 17.631);

    for (const x of [-18.485, -13.476, 1.908, 6.462, 11.02, 16.341, 19.149]) {
        const z = x > 15 ? -11.837 : -11.649;
        block(f, x, z, 0.164, 0.177, 3.319, 'rail');
    }

    block(f, 9.224, RED_TOWER_WEST - 1.42, 4.633, 2.38, 0.486);
    block(f, -16.433, RED_TOWER_WEST - 1.576, 4.191, 2.866, 0.511);
    railing(-21.639, 9.317, -21.65, 14.723, 0x32_54_42, 0.751, 9);
    tile(-21.633, 6.883, -19.369, 14.908, 2, 0.07);

    for (const [u, v] of redTowerBollards) {
        block(f, u, v, 0.105, 0.112, 0.699, 'rail');
    }

    for (const x of [-16.617, -9.6, 5.441, 10.795, 17.324]) {
        glow(f, x, -10.574, 3.274, 0xff_e6_bc);
    }

    for (const x of [-3.381, 2.434]) {
        glow(f, x, RED_TOWER_PORTICO - 0.967, 3.25, 0xff_c9_91);
    }

    tree(20.036, -22.413, 4.371, 3, true);
    const rail = (x, z, u, v) => railing(x, z, u, v, 0x93_99_8c, 0.641, 15);
    rail(7.621, -19.739, 7.631, -21.041);
    rail(7.631, -21.041, 2.033, -21.032);
    rail(2.033, -21.032, -4.858, -21.027);
    rail(-4.858, -21.027, -17.155, -20.879);
    blueTowerGrounds(cityData, helpers);

    for (let i = 0; i < 18; i++) {
        plantedBed(-11.932 + 0.573 * i, -18.916, 0.533 + 0.151 * Math.sin(3.13 * i), 3);
    }
};

export const getBlueTowerOutline = b => {
    b.l = 2 * BLUE_TOWER_FRONT;

    const loop = [
        [-BLUE_TOWER_HALF_WIDTH, BLUE_TOWER_SIDE],
        [BLUE_TOWER_HALF_WIDTH, BLUE_TOWER_SIDE],
        [BLUE_TOWER_HALF_WIDTH, BLUE_TOWER_FRONT],
        [-BLUE_TOWER_HALF_WIDTH, BLUE_TOWER_FRONT],
    ];

    return loop.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + z * b.c + x * b.s),
    ]);
};
