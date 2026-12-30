import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const tsvetaevoyRepairShopPosition = [-304.034, -1279.448, -0.009174];

export const tsvetaevoyCafePoles = [
    [-10.486, 1.361, -0.102],
    [9.541, 3.994, 0.172],
    [-31.417, -1.933, -0.088],
];

const signHoops = [
    [-37.189, -2.924, -33.198, -2.282],
    [-32.618, -1.55, -27.938, -1.611],
    [-27.837, -1.612, -25.734, -1.623],
    [-25.666, -1.667, -23.313, -1.584],
];

export const BALKAN_GRILL_WIDTH = 5.103;
export const BALKAN_GRILL_DEPTH = 6.227;

export const tsvetaevoyOfficeFence = [
    [-20.218, -9.821],
    [-20.376, 12.389],
    [-7.229, 12.314],
    [-5.758, 12.314],
    [21.496, 12.241],
    [21.638, -13.471],
];

export const placeTsvetaevoyOfficeCars = (cityData, park) => {
    const b = cityData.architecture[5872];

    for (const [i, d] of [482.246, 488.695, 494.321, 504.766, 514.007, 520.049].entries()) {
        const p = cityData.plan.roads[2234].at(d, -4.918 + 0.095 * Math.sin(d));
        park(p.x, p.z, p.a + (i === 2 ? Math.PI : 0) + 0.051 * Math.cos(d), false, -0.014, true);
    }

    for (const [x, z, r] of [
        [-16.418, 15.863, 0.066],
        [-10.324, 15.926, -0.037],
        [-4.602, 15.648, 0.021],
        [6.603, 15.524, -0.042],
        [12.551, 15.383, 0.04],
        [18.602, 15.327, 0.103],
    ]) {
        park(
            b.x + b.c * x - b.s * z,
            b.z + b.s * x + b.c * z,
            b.a - Math.PI * 0.5 + r,
            false,
            -0.031,
            true,
        );
    }
};

const tsvetaevaYards = (data, {estate, tiles, glow, block, pad, entry}) => {
    const stroll = createPromenadeLayout(data, 59_733);

    {
        const {f, tree, plantedBed} = estate(5973, Math.PI);
        block(f, 0, 3.825, 25.301, 4.983, 4.056);
        block(f, 0, 7.828, 5.975, 3.127, 3.629);
        block(f, -1.839, 10.104, 2.411, 1.421, 0.176, 'rail');

        for (const s of [-1, 1]) {
            block(f, s * 7.471, 7.399, 8.767, 0.129, 0.884, 'rail');

            for (const x of [3.472, 10.135]) {
                block(f, s * x, -12.678, 0.512, 0.422, 3.164);
            }
        }

        block(f, 0.036, -10.936, 6.163, 3.386, 48.687);
        block(f, 6.742, -10.697, 4.648, 2.688, 3.029);

        tiles(
            f,
            [
                [-23.819, 10.395],
                [23.923, 9.71],
                [24.762, 19.809],
                [-23.775, 18.028],
            ],
            'asphalt',
            -0.043,
        );

        tiles(
            f,
            [
                [-20.814, 6.104],
                [18.891, 4.074],
                [19.329, 10.831],
                [-19.261, 10.098],
            ],
            1,
            -0.027,
        );

        tiles(
            f,
            [
                [-16.337, -17.181],
                [15.823, -16.956],
                [13.991, -9.284],
                [-15.744, -9.415],
            ],
            3,
            -0.03,
        );

        tiles(
            f,
            [
                [25.716, -2.671],
                [29.971, -1.777],
                [23.33, 13.511],
                [18.345, 11.548],
            ],
            'asphalt',
            -0.038,
        );

        pad(
            f,
            0.074,
            13.856,
            0.037,
            Array.from('1011100111011', v => v === '1'),
            2.702,
        );

        tiles(
            f,
            [
                [-18.146, 9.966],
                [18.496, 11.347],
                [18.212, 17.332],
                [-18.406, 16.055],
            ],
            4,
            -0.014,
        );

        entry(2234, 1, 365.5, 410.6);
        glow(f, -7.133, 7.617, 3.53, 0xff_ce_c3);
        glow(f, -0.76, 9.633, 3.18, 0xed_ff_e9);
        glow(f, 6.733, -12.63, 3.033, 0xff_e6_c6);

        for (const [x, z, k] of [
            [-18.24, -12.441, 2],
            [13.049, -14.654, 0],
            [24.014, -11.383, 1],
            [29.646, 3.34, 2],
            [-24.402, -9.306, 0],
        ]) {
            tree(x, z, 10.625 + 2.42 * Math.cos(x), k, true);
        }

        for (const x of [-21.241, 19.478]) {
            plantedBed(x, 8.851, 1.407, 2);
        }

        for (const s of [-1, 1]) {
            stroll(f, 3.589 * s, 9.336, 13.794 * s, 9.452, 3);
        }

        stroll(f, -8.836, -14.292, 7.019, -14.077, 4);
    }

    {
        const {f, tree, plantedBed} = estate(5872);

        for (let i = 1; i < tsvetaevoyOfficeFence.length; i++) {
            const [x, z] = tsvetaevoyOfficeFence[i - 1],
                [u, v] = tsvetaevoyOfficeFence[i];

            block(
                f,
                (x + u) * 0.5,
                (z + v) * 0.5,
                Math.hypot(u - x, v - z) + 0.06,
                0.185,
                1.941,
                'rail',
                Math.atan2(v - z, u - x),
            );
        }

        tiles(
            f,
            [
                [-20.609, 12.29],
                [21.889, 12.113],
                [22.183, 18.343],
                [-21.293, 19.117],
            ],
            'asphalt',
            -0.036,
        );

        tiles(
            f,
            [
                [-9.483, 9.591],
                [-5.261, 9.836],
                [-5.293, 13.851],
                [-9.478, 13.642],
            ],
            2,
            -0.028,
        );

        glow(f, -7.153, 11.54, 3.146, 0xff_ea_c6);

        for (const [x, z] of [
            [-17.464, -9.439],
            [23.572, 7.106],
            [25.819, 11.308],
            [23.466, 2.837],
            [26.683, 6.615],
            [29.177, 12.831],
        ]) {
            tree(x, z, 14.517 + Math.cos(x * 7) * 2, x > 24 ? 2 : 0, true);
        }

        for (let i = 0; i < 7; i++) {
            plantedBed(24.524 + 1.86 * i, 12.946, 1.358, 2);
        }
    }
};

export const prepareTsvetaevoyWorkshopSquare = (cityData, helpers) => {
    tsvetaevaYards(cityData, helpers);
    const {frame, estate, tiles, glow, block, entry} = helpers;
    const f = frame(...tsvetaevoyRepairShopPosition);
    const {tree, plantedBed, railing} = estate(f);
    const extra = BALKAN_GRILL_WIDTH * 0.5;
    const stroll = createPromenadeLayout(cityData, 58_087);

    block(
        f,
        -9.613 - extra,
        -BALKAN_GRILL_DEPTH * 0.5 - 0.304,
        BALKAN_GRILL_WIDTH,
        BALKAN_GRILL_DEPTH,
        3.758,
    );

    block(f, -11.686, 2.388, 1.006, 1.722, 1.117, 'rail', 0.438);
    glow(f, -12.143, 0.127, 3.144, 0xff_d5_a4);
    glow(f, -5.804, 0.4, 3.286, 0xff_cc_9a);
    glow(f, 0.027, 0.33, 5.074, 0xd1_e5_ff);

    for (const [x, z] of tsvetaevoyCafePoles) {
        block(f, x, z, 0.249, 0.253, 8.558, 'pole');
    }

    for (const [x, z, u, v] of signHoops) {
        railing(x, z, u, v, 0xe3_c0_34, 0.762, 15);
    }

    tiles(
        f,
        [
            [-16.729, -7.111],
            [12.039, -6.619],
            [12.281, 9.573],
            [-15.844, 3.313],
        ],
        'asphalt',
        -0.019,
    );

    tiles(
        f,
        [
            [-28.486, -21.941],
            [-10.866, -22.488],
            [-10.944, 3.029],
            [-24.235, 0.243],
        ],
        2,
        -0.024,
    );

    tiles(
        f,
        [
            [-43.301, -10.433],
            [-39.537, -24.937],
            [-16.138, -23.645],
            [-16.107, -10.351],
        ],
        3,
        -0.029,
    );

    tiles(
        f,
        [
            [-26.533, -14.876],
            [-12.851, -16.096],
            [-15.396, 1.662],
            [-24.416, 0.274],
        ],
        1,
        -0.022,
    );

    entry(2234, 1, 421.44, 440.581);
    entry(2234, 1, 442.062, 452.878);
    entry(2234, 1, 457.52, 483.9);
    tree(-41.068, -7.921, 12.373, 1, true);
    tree(-44.771, -7.864, 14.856, 0, true);
    tree(-44.234, -3.774, 10.856, 1, true);
    tree(-48.361, -6.217, 15.915, 1, true);

    for (const u of [-42.89, -43.942, -45.452, -46.812]) {
        plantedBed(u, -4.641, 0.881, 2);
    }

    stroll(f, -17.155, 1.658, -16.715, -14.146, 5);
    stroll(f, -18.095, -13.492, -25.578, -14.16, 4);
    stroll(f, -30.284, -2.661, -17.962, 0.822, 6);
    stroll(f, -14.432, 0.871, -3.814, 1.228, 4);
};
