import {setSquarePaths} from '../paths.js';

// these tracks on the crest of the dam are narrower than the approaches through the dachas
export const prepareRybkhozBanks = (sides, links) => {
    const plotinnaya = links[2873];
    const approach = plotinnaya[5].slice(0, 10);
    plotinnaya[5] = plotinnaya[5].slice(8);
    plotinnaya[6] = plotinnaya[6].filter(i => i >= 4).map(i => i - 4);
    plotinnaya[2] = 47;
    plotinnaya[3] = 1;
    plotinnaya[4] = 0;
    sides.push([0, approach, 0.958]);

    // along the water the wheel tracks are on unpaved ground
    const bank = sides[1989];
    bank[0] = 0;
    bank[2] = 1.57;
    const dyke = bank[1];
    dyke.unshift(19_285, -24_695, 19_515, -24_552, 19_807, -24_341);
    dyke.push(42_735, -31_214);

    const tracks = [
        // the Sadovy dead end forks either side of the eastern backwater
        [
            null,
            3.8,
            [
                [3977, -3141],
                [4033, -3141],
                [4095, -3124],
                [4181, -3128],
                [4252, -3129],
                [4273.5, -3121.4],
                [4386, -3116],
                [4398, -3108],
                [4421, -3039],
                [4434, -3031],
                [4481, -3028],
                [4526, -3016],
            ],
            0,
        ],
        [
            null,
            1.93,
            [
                [4421, -3039],
                [4347, -3018],
                [4316, -3026],
                [4307, -3022],
                [4295, -2995],
                [4275, -2987],
                [4269, -2982],
            ],
            0,
        ],
        [
            null,
            2.13,
            [
                [4273.5, -3121.4],
                [4308, -3123],
                [4343, -3130],
                [4353, -3138],
                [4343, -3149],
                [4326, -3151],
            ],
            0,
        ],
        // the two clearings on the river are reached through the birch grove
        [
            null,
            1.47,
            [
                [2292, -2151],
                [2335, -2184],
                [2394, -2198],
                [2446, -2212],
                [2479, -2267],
                [2517, -2277],
                [2540, -2319],
                [2595, -2344],
                [2625, -2365],
                [2642, -2361],
                [2664, -2366],
                [2705, -2334],
            ],
            0,
        ],
        [
            null,
            1.247,
            [
                [2446, -2212],
                [2427, -2245],
                [2459, -2269],
                [2498, -2294],
                [2523, -2316],
                [2540, -2319],
            ],
            0,
        ],
        [
            null,
            1.547,
            [
                [2459, -2176],
                [2446, -2212],
            ],
            0,
        ],
        [
            null,
            1.55,
            [
                [2625, -2365],
                [2611, -2379],
            ],
            0,
        ],
        [
            null,
            1.45,
            [
                [2642, -2361],
                [2654, -2339],
                [2665, -2298],
            ],
            0,
        ],
    ];

    setSquarePaths(sides, {x: 0, z: 0}, tracks);
};

export const addRybkhozBackwaters = zones => {
    // the excavation on Rechnaya-Dachnaya was already filled in by June 2026
    zones[1769][0] = 5;
    // keep the original pond and the cutting between it and the river as separate outlines
    const add = (kind, xy) => zones.push([kind, xy.map(n => Math.round(n * 10))]);

    add(
        0,
        [
            4228, -2991, 4228, -3008, 4237, -3024, 4258, -3044, 4281, -3067, 4286, -3090, 4297,
            -3100, 4314, -3106, 4338, -3106, 4353, -3111, 4374, -3104, 4391, -3098, 4396, -3069,
            4394, -3055, 4384, -3042, 4363, -3032, 4346, -3032, 4323, -3036, 4301, -3037, 4286,
            -3026, 4254, -3009, 4245, -2996, 4238, -2986, 4233, -2986,
        ],
    );

    add(
        0,
        [
            4419, -3091, 4434, -3089, 4453, -3080, 4468, -3069, 4477, -3056, 4462, -3057, 4456,
            -3051, 4434, -3054, 4426, -3066,
        ],
    );

    add(5, [2408, -2239, 2419, -2251, 2432, -2258, 2445, -2262, 2434, -2244, 2418, -2236]);

    add(
        5,
        [2601, -2378, 2630, -2387, 2645, -2387, 2653, -2379, 2646, -2374, 2624, -2370, 2610, -2375],
    );
};
