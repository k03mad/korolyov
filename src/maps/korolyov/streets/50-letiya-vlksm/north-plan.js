import {createPromenadeLayout, addFenceColliders} from '../../buildings/courtyard-layout.js';

const {PI} = Math,
    half = PI * 0.5;

// the old foot track crossed the site of 13В before the building was put up
export const addVlksmShopApproach = sides => {
    sides[1385][1].splice(
        2,
        10,
        -15_354,
        -11_039,
        -15_314,
        -11_027,
        -15_273,
        -10_990,
        -15_213,
        -10_970,
        -15_133,
        -10_963,
        -14_673,
        -10_971,
        -14_563,
        -10_986,
        -14_454,
        -11_023,
        -14_345,
        -11_068,
    );

    sides[1385][0] = 2;
    sides[1385][2] = 2.117;
};

export const novyePodlipkiBoilerFence = [
    [-72.18, 21.14],
    [67.17, 16.37],
    [69.91, -64.15],
    [-77.07, -62.19],
    [-72.18, 21.14],
];

const boilerGarden = ({estate, pave, block, glow}) => {
    const {f, tree, plantedBed} = estate(3138);
    pave(f, -71.444, -60.166, 64.346, 15.445, 6);
    block(f, 41.267, 11.331, 11.391, 5.043, 4.223);
    addFenceColliders(f, block, novyePodlipkiBoilerFence, 2.4);

    for (const x of [-47.332, 41.661]) {
        glow(f, x, x < 0 ? 20.464 : 15.237, 4.918);
    }

    for (const [x, z] of [
        [-69.176, 22.412],
        [-62.732, 22.122],
        [-34.516, 21.946],
        [62.936, 17.955],
        [54.331, 18.432],
        [75.762, -27.742],
        [72.165, -42.091],
        [78.137, -53.812],
        [-58.752, -65.248],
        [-48.714, -65.414],
    ]) {
        tree(x, z, 10.312 + 2.724 * Math.sin(x), 7);
        plantedBed(x + 1.128, z - 0.121, 1.67);
    }
};

const phoneYard = (data, {estate, apron, tiles, entry, path, block, pad, glow, hedge}) => {
    const {f, tree, plantedBed, bench, railing} = estate(3101);
    const walk = createPromenadeLayout(data, 8654);
    block(f, 0, 10.717, 14.295, 3.713, 5.076);
    block(f, 0, 12.681, 10.579, 0.644, 0.183);
    glow(f, 0, 12.749, 3.81);

    for (const s of [-1, 1]) {
        glow(f, s * 5.614, 12.459, 3.41);
    }

    apron(f, -32.809, 9.163, 33.033, 20.915);
    apron(f, -32.831, -16.235, -27.886, 11.735);

    tiles(
        f,
        [
            [-16.691, 19.914],
            [-7.581, 19.767],
            [-6.376, 29.071],
            [-15.553, 29.184],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [19.128, 20.346],
            [26.181, 20.169],
            [28.267, 29.407],
            [20.266, 29.208],
        ],
        'asphalt',
    );

    entry(1213, -1, 25.909, 35.347);
    entry(1213, -1, 62.586, 71.435);
    path(f, -25.515, 13.548, 21.541, 13.542, 1.331, 1);
    path(f, -2.712, 14.198, -2.817, 23.05, 2.769, 1);
    path(f, 30.083, -13.492, 30.354, 23.338, 1.671, 1);
    walk(f, -17.381, 13.604, 5.413, 13.696, 3);
    pad(f, 17.253, 17.836, PI, [true, true, false, true, false, true]);
    pad(f, -23.618, 17.824, PI, [true, false, false, true]);
    pad(f, -12.018, -12.288, PI, [false, true, false, true, true, false, true]);
    apron(f, -29.137, -26.68, 31.325, -8.659);

    for (let i = 0; i < 6; i++) {
        tree(
            i * 5.452 - 15.846,
            24.844 + 0.4 * Math.sin(i),
            11.724 + 3.163 * Math.sin(i * 0.826),
            i % 4 ? 7 : 0,
        );
    }

    for (const x of [-22.42, -20.221, -18.427, 10.496, 16.312]) {
        plantedBed(x, 25.739, 1.169);
    }

    hedge(f, 5.416, 25.679, 18.471, 25.694, 1.381, 11);
    bench(6.883, 24.893, PI);
    railing(-29.937, -20.721, -29.8, -8.162, 0x69_75_7a, 1.826, 9);

    for (const [x, z, h] of [
        [32.821, 15.016, 10.829],
        [35.315, 7.143, 15.882],
        [32.945, 3.646, 17.627],
        [-39.926, -2.152, 12.516],
        [-44.067, 10.091, 13.553],
        [-38.939, 16.662, 12.942],
    ]) {
        tree(x, z, h);
    }

    const spring = estate(3103);

    tiles(
        spring.f,
        [
            [-9.226, 8.48],
            [9.219, 8.458],
            [10.461, 13.573],
            [-9.732, 13.557],
        ],
        2,
    );

    apron(spring.f, -18.182, -14.219, 12.849, -8.439);
    spring.railing(12.256, -9.675, 1.812, -9.675, 0xd3_da_d4, 0.853, 9);

    for (const [x, z, h] of [
        [17.322, -10.345, 12.887],
        [14.707, -4.58, 16.816],
        [-14.436, 9.621, 16.717],
        [-16.917, 4.531, 10.317],
    ]) {
        spring.tree(x, z, h);
    }

    glow(spring.f, -0.531, 10.993);
    const tales = estate(3099);
    apron(tales.f, -15.473, 7.452, 19.031, 15.521);
    pad(tales.f, -11.316, 10.941, 0, [true, false]);

    for (const [x, z, h] of [
        [5.916, 9.567, 10.619],
        [11.216, 9.193, 8.557],
        [-16.382, 7.155, 12.721],
        [-12.621, -11.324, 9.175],
    ]) {
        tales.tree(x, z, h, 0, true);
    }

    tales.railing(-7.117, 9.133, 13.869, 8.946, 0x56_62_4f, 1.863, 9);

    for (let i = 0; i < 8; i++) {
        tales.plantedBed(4.036 + 1.062 * i, 10.014, 0.649);
    }
};

export const prepareVlksmNorthGrounds = (cityData, helpers) => {
    const {estate, apron, tiles, entry, path, block, pad, glow, kerb} = helpers;
    boilerGarden(helpers);
    phoneYard(cityData, helpers);
    const walk = createPromenadeLayout(cityData, 291_268);
    const {f, tree, plantedBed, railing} = estate(3144);
    // 50 лет ВЛКСМ, 13В. A shared court with a loading strip along the side
    apron(f, -46.707, -17.614, -28.947, 11.269);

    tiles(
        f,
        [
            [-53.239, 4.858],
            [-45.915, 4.219],
            [-45.768, 11.067],
            [-52.6, 11.226],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [-47.261, 8.483],
            [-30.21, 6.574],
            [-24.82, 18.958],
            [-37.81, 18.453],
        ],
        'asphalt',
    );

    apron(f, -30.237, 7.991, 34.587, 18.849);
    apron(f, -30.219, -16.248, 37.22, -7.911);
    apron(f, 29.476, -15.747, 36.964, 14.586);

    tiles(
        f,
        [
            [-32.652, -8.568],
            [-29.477, -8.569],
            [-29.475, 8.51],
            [-32.65, 8.493],
        ],
        2,
        0.017,
    );

    path(f, -33.936, -4.034, -47.648, -4.501, 1.67, 1);
    path(f, -33.301, -1.379, -33.366, -4.225, 1.831, 1);
    entry(1178, 1, 235.15, 243.14);
    block(f, -30.719, -3.61, 1.916, 6.341, 4.589);
    block(f, -30.192, 1.231, 1.052, 0.981, 2.369);
    glow(f, -32.173, -3.533, 3.407);
    glow(f, -31.356, 3.81, 6.376, 0xff_d6_6b);

    for (const z of [-8.721, 8.709]) {
        for (const x of [-21.226, -5.27, 10.433, 23.578]) {
            glow(f, x, z, 3.54, 0xff_db_ac);
        }
    }

    pad(f, -40.217, -14.317, 0, [true, false, true, false]);
    pad(f, -35.738, 5.324, half, [true, false]);
    pad(f, -17.356, 11.164, 0, [false, true, false, false, true]);

    kerb(
        f,
        [
            [-46.792, -12.377],
            [-46.678, -5.268],
        ],
        0.159,
    );

    kerb(
        f,
        [
            [-46.652, -3.633],
            [-46.48, 4.69],
        ],
        0.159,
    );

    railing(-46.294, -3.431, -46.138, 4.861, 0xd4_b0_2f, 0.65, 15);
    railing(-49.119, 12.167, -41.819, 12.808, 0xd4_b0_2f, 0.691, 15);
    walk(f, -33.753, -3.587, -46.318, -4.629, 2, -0.033);
    tree(-46.241, 19.315, 9.717, 6);
    tree(-34.811, 24.731, 13.418);
    tree(-33.166, 28.483, 8.693);
    tree(-41.967, -27.327, 13.649);

    for (let i = 0; i < 8; i++) {
        plantedBed(-42.155 + i * 0.924, 20.33 + 0.654 * Math.cos(i), 0.764 + i * 0.077);
    }
};
