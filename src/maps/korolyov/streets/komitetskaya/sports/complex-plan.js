import {prepareSchoolRink} from './rink-plan.js';

export const sideEntries = [
    [-23.351, 11.87, 1],
    [1.525, 15.634, 1],
    [20.341, 7.742, -1],
];

export const sandFrame = [-2663.36, -1532.26, -0.0482];

const prepareOldSchool = (cityData, {estate, block, path, apron, glow, pave}) => {
    const {f, tree, plantedBed, railing} = estate(2622);
    // the side entrance follows the short slope above the crossing
    path(f, -36.513, 3.588, -29.741, -0.447, 2.371);
    path(f, -29.955, -0.358, -26.581, -0.942, 2.239);
    path(f, -35.845, -7.663, -30.795, -10.511, 1.618);
    path(f, -30.795, -10.511, -13.646, -12.734, 1.697);
    path(f, -13.646, -12.734, 30.028, -17.789, 1.738);
    path(f, 30.028, -17.789, 34.715, -16.754, 1.814);
    path(f, -32.584, 10.919, -23.222, 13.416, 2.134);
    path(f, -23.222, 13.416, -22.67, 9.082, 2.47);
    block(f, -27.481, -0.842, 1.125, 2.004, 0.37);
    block(f, -22.318, 10.157, 3.018, 2.297, 0.483);
    glow(f, -27.83, -0.864, 2.864);
    glow(f, -22.419, 10.752, 3.49);

    for (const [x, z] of [
        [-32.783, -3.747],
        [-31.724, 3.483],
        [-29.815, 14.46],
        [-23.757, 19.474],
        [-13.009, 14.246],
        [-6.452, 15.28],
        [5.415, 17.356],
        [27.318, 15.848],
        [31.321, 5.467],
        [-17.492, -10.474],
        [30.875, -12.113],
    ]) {
        tree(x, z, 12.284 + 3.99 * Math.cos(z * 0.491), x < 0 ? 2 : 6);
    }

    for (const [x, z] of [
        [-31.26, -4.47],
        [-23.157, -10.02],
        [-16.714, -9.443],
        [-9.446, -10.511],
        [-31.759, 5.231],
        [-26.314, 18.791],
        [-29.535, 18.41],
        [-29.819, 21.163],
    ]) {
        plantedBed(x, z, 1.374, 2);
    }

    railing(-36.616, 8.981, -27.313, 8.914, 0x3e_76_51, 1.896, 10);
    railing(-34.089, 9.101, -30.818, 64.948, 0x3e_76_51, 1.897, 10);
    railing(-30.818, 64.948, -26.306, 141.224, 0x3e_76_51, 1.897, 10);
    const group = estate(2631, Math.PI);
    const b = group.f;
    apron(b, -13.724, 5.318, 16.513, 14.634, -0.024, cityData.plantingCover);
    apron(b, 12.168, -0.596, 23.571, 15.478, -0.024, cityData.plantingCover);
    block(b, 9.1, 7.111, 6.32, 3.11, 3.189);
    block(b, -13.617, 2.106, 2.756, 4.717, 3.475);
    glow(b, 6.47, 6.196, 2.661);
    group.tree(-7.186, 7.148, 17.298, 1);
    group.tree(-16.42, -0.678, 14.394, 0);
    group.tree(13.974, -5.093, 18.492, 2);
    const sand = estate({x: sandFrame[0], z: sandFrame[1], a: sandFrame[2]});

    pave(sand.f, -24.273, -20.127, 24.313, 21.118, 8, cityData.plantingCover);

    for (const x of [-21.059, -14.884, 2.531, 19.552]) {
        sand.tree(x, -23.41, 12.14 + Math.cos(x) * 3, 6);
    }

    path(sand.f, -27.818, -19.126, -27.34, 20.411, 1.361);
    path(sand.f, -27.34, 20.411, 24.313, 21.004, 1.73);
};

const prepareArena = (cityData, {estate, block, path, pad, apron, glow}) => {
    const {f, tree} = estate(2633, Math.PI);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(-35.137, 13.999, 35.63, 22.422);
    pave(30.874, -19.241, 36.963, 16.934);
    pave(-38.555, -18.844, -31.114, 14.678);
    pave(-34.662, -20.264, 35.671, -13.889);

    for (const [x, w, s] of sideEntries) {
        block(f, x, 15.738, w, 3.005, 3.538);
        glow(f, x + s * (w * 0.5 - 1.621), 15.579, 3.354);
    }

    block(f, 32.852, 0, 3.625, 21.525, 3.749);
    block(f, 33.66, 11.524, 1.466, 5.826, 1.268);
    glow(f, 34.014, 1.738, 3.297);
    pave(40.118, -20.771, 47.873, 23.782);

    pad(
        f,
        44.451,
        1.512,
        Math.PI * 0.5,
        [
            false,
            true,
            false,
            false,
            true,
            false,
            false,
            false,
            true,
            true,
            false,
            false,
            false,
            false,
            true,
            false,
        ],
        2.614,
    );

    path(f, 42.442, 24.589, 55.936, 20.201, 2.623);
    path(f, 44.331, -21.144, 55.226, -17.976, 2.955);
    tree(-47.051, 26.293, 15.322, 2);
    tree(-46.423, 34.66, 14.31, 0);
    tree(41.45, -26.417, 15.487, 1);
};

const prepareStadiumGate = ({estate, path}) => {
    const {f, railing, tree, plantedBed} = estate({x: -2687.535, z: -1429.538, a: -0.0183});
    const wing = (x, z, u, v) => railing(x, z, u, v, 0x3c_77_61, 2.013, 10);
    wing(-10.8, -6.93, 0, -6.427);
    wing(0, -6.427, 0, -4.975);
    wing(0, -4.975, 1.741, -4.927);
    wing(0, -3.099, 2.657, -3.116);
    wing(0, 3.117, 2.648, 3.164);
    wing(0, 3.117, 0.236, 31.346);
    wing(0.236, 31.346, 1.744, 72.712);
    path(f, -6.964, -4.014, 15.618, -4.081, 1.544);
    path(f, 15.618, -4.081, 42.299, -4.763, 1.53);

    for (const [x, z] of [
        [-4.913, -12.302],
        [0.586, -17.738],
        [4.341, -25.819],
        [3.447, -12.374],
        [1.94, 16.521],
        [5.661, 28.848],
    ]) {
        tree(x, z, 10.174 + 6.283 * Math.cos(x), 1);
    }

    for (const [x, z] of [
        [-1.742, -7.244],
        [-3.377, -7.28],
        [2.242, -8.413],
        [1.128, 6.771],
        [1.691, 8.649],
    ]) {
        plantedBed(x, z, 1.311, 2);
    }
};

export const prepareKomitetskayaSports = (cityData, helpers) => {
    prepareOldSchool(cityData, helpers);
    prepareArena(cityData, helpers);
    prepareSchoolRink(cityData, helpers);
    prepareStadiumGate(helpers);
};
