import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const museumFence = [
    [
        [-24.76, 9.79],
        [-24.473, 8.392],
    ],
    [
        [-24.11, 6.651],
        [-18.97, -17.205],
        [34.943, -12.452],
        [33.141, 10.367],
        [-24.76, 9.79],
    ],
];

export const wicketLeaves = [
    [-23.607, 6.811, 1.078, 0.17],
    [-23.962, 8.523, 0.958, 0.294],
];

export const museumPath = [
    [-28.145, 7.746],
    [-24.28, 7.522],
    [-20.124, 7.156],
    [-11.153, 0.455],
    [-7.897, 0.02],
];

export const streetCabin = [-18.23, -5.151, 0.207, 5.814, 11.347];
export const cellar = [1.315, -9.455, -1.556, 4.649, 9.942];
export const woodshed = [-15.886, -13.492, 0.105, 5.119, 3.126];

export const orchard = [
    [-16.65, 7.927, 3.856],
    [-9.245, 7.744, 4.387],
    [-13.53, 5.782, 3.756],
    [-15.072, 1.493, 3.511],
    [-13.714, -1.924, 4.162],
    [-10.942, 4.447, 4.182],
    [-6.286, 6.438, 4.134],
    [2.385, 7.734, 4.617],
    [8.614, 6.173, 3.963],
    [19.066, 4.614, 4.822],
    [21.378, 8.036, 4.136],
    [25.762, 3.637, 4.272],
    [29.584, 8.14, 4.625],
    [15.247, -8.411, 4.283],
    [19.251, -5.335, 4.674],
    [26.47, -8.488, 4.952],
    [28.812, -2.513, 4.251],
];

export const prepareDurylinGrounds = (cityData, {estate, block, glow, tiles, path, tileArea}) => {
    const {f, tree, bench, plantedBed} = estate(8446, Math.PI);

    for (const segment of museumFence) {
        addFenceColliders(f, block, segment, 1.825);
    }

    for (const [x, z, w, a] of wicketLeaves) {
        block(f, x, z, w, 0.097, 1.749, 'rail', a);
    }

    for (const [x, z, a, w, l] of [streetCabin, cellar, woodshed]) {
        block(f, x, z, w, l, 3.086, 'wall', a);
    }

    const half = cityData.architecture[8446].w * 0.5;
    block(f, -half - 0.813, 0.073, 1.658, 2.658, 3.573);
    block(f, -half + 1.822, -3.948, 4.168, 1.879, 3.013);
    block(f, -half - 0.839, -2.632, 1.596, 2.677, 1.131);
    block(f, half + 0.78, 0, 1.605, 3.634, 3.668);
    block(f, half + 1.969, 0, 1.071, 2.987, 3.663);
    block(f, half + 3.156, 0, 1.48, 1.637, 0.627);
    glow(f, -7.984, 0.281, 2.333, 0xff_db_9c);
    glow(f, 8.193, -0.002, 2.531, 0xff_df_ad);

    for (let i = 1; i < museumPath.length; i++) {
        const [x, z] = museumPath[i - 1],
            [u, v] = museumPath[i];

        const a = Math.atan2(v - z, u - x);

        const dx = -0.612 * Math.sin(a),
            dz = 0.612 * Math.cos(a);

        tiles(
            f,
            [
                [x - dx, z - dz],
                [u - dx, v - dz],
                [u + dx, v + dz],
                [x + dx, z + dz],
            ],
            1,
            -0.014,
        );
    }

    tileArea(f, -9.732, -1.1, -7.824, 1.169, 1);
    tileArea(f, -6.61, -6.247, -2.12, -4.924, 1);
    path(f, -10.891, -0.186, -6.385, -5.659, 1.339, 1);
    path(f, -8.863, 1.104, -7.435, 4.261, 1.432, 1);
    path(f, -7.435, 4.261, 6.037, 4.659, 1.432, 1);
    path(f, 6.037, 4.659, 10.662, 0.844, 1.443, 1);
    path(f, 10.662, 0.844, 21.64, 0.305, 1.758, 1);
    path(f, 6.417, -9.213, 11.332, -3.099, 1.264, 1);
    path(f, 11.332, -3.099, 11.042, 0.719, 1.261, 1);
    path(f, -18.919, 6.237, -18.184, 0.612, 1.304, 1);
    bench(12.373, 3.132, Math.PI - 0.265);
    bench(-10.283, -10.86, -0.568);
    tree(-22.151, 1.874, 14.721, 2);
    tree(-10.621, -3.776, 9.965, 0, false, true);
    tree(12.063, 5.057, 8.893, 0, false, true);
    tree(15.897, -3.968, 10.317, 0, false, true);
    tree(10.779, -7.189, 13.853, 2);
    tree(-13.021, -7.749, 12.254, 2);
    tree(16.74, -9.341, 13.912, 0, false, true);
    tree(25.314, -10.505, 11.574, 2);
    tree(30.166, 1.986, 10.466, 2);

    for (const [x, z, h] of orchard) {
        tree(x, z, h, 0, false, true);
    }

    for (const [x, z] of [
        [-21.811, 2.249],
        [-12.611, 3.713],
        [-16.198, 7.769],
        [-10.157, 7.083],
        [-8.173, 2.491],
        [-7.21, 6.858],
        [5.024, 6.466],
        [14.726, 3.894],
        [12.879, -1.968],
        [16.419, 4.575],
        [9.226, 4.497],
        [8.025, -3.182],
        [-9.642, -2.401],
    ]) {
        plantedBed(x, z, 0.856, 2, 1.641);
    }

    // low borders leave the paving clear all the way to the two doors
    for (let i = 0; i < 13; i++) {
        const crowded = i % 3 === 0;
        const x = -19.473 + i * 0.658;
        const z = 6.604 - i * 0.494;
        plantedBed(x + 0.675, z + 0.875, crowded ? 0.631 : 0.494, i % 3, 1.124);
        plantedBed(x - 0.62, z - 0.833, 0.554, i % 2, 1.111);
        plantedBed(10.718 + i * 0.791, 2.079 - i * 0.037, 0.634, i % 4, 1.265);
        plantedBed(11.743 + i * 0.773, -0.634 - i * 0.037, 0.572, crowded ? 3 : 2, 1.333);
    }
};
