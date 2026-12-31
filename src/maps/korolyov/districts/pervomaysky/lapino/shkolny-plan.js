import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const cabin = [257.982, -3838.782, 0.123];
export const portableBooth = [268.931, -3829.225, 0.121];

export const piles = [
    [254.643, -3825.233, 0.521, 6.852, 4.637, 2.597],
    [273.842, -3820.733, 0.093, 5.51, 3.737, 1.361],
];

export const pallets = [
    [257.713, -3841.311, 0.079, 1],
    [259.419, -3841.288, 0.044, 2],
    [261.169, -3841.188, 0.149, 1],
    [259.127, -3825.091, 0.511, 1],
];

export const burgundyFence = [
    [141.93, -3854.732],
    [188.651, -3854.565],
    [216.762, -3844.813],
    [217.231, -3833.46],
];

export const prepareShkolnyYards = (
    cityData,
    {estate, frame, block, tileArea, glow, pad, apron},
) => {
    const {railing, tree, plantedBed, bench, f} = estate({x: 0, z: 0, a: 0});
    const edge = (b, i) => getCourtyardEdgeFrame(frame, cityData.architecture[b], i);
    cityData.replacedFences.add(655);

    for (let i = 1; i < burgundyFence.length; i++) {
        const [x, z] = burgundyFence[i - 1];
        const [u, v] = burgundyFence[i];

        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z),
            0.103,
            2.095,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }

    railing(141.93, -3854.732, 141.913, -3835.311, 0x77_6a_58, 1.976, 13);

    const pickup = edge(9642, 2);
    tileArea(pickup, -8.512, -0.244, 8.739, 1.746);
    tileArea(pickup, -0.215, 1.109, 2.774, 6.211);
    tileArea(pickup, -8.615, 1.633, -1.414, 3.843);
    apron(f, 216.215, -3857.16, 225.336, -3847.231);
    apron(f, 223.115, -3848.162, 225.917, -3844.103);
    block(pickup, -6.887, 0.358, 2.978, 0.864, 2.695);
    block(pickup, 1.667, 0.739, 1.232, 1.045, 2.584);
    glow(pickup, 1.31, 1.06, 2.791);
    pad(f, 219.963, -3851.441, 0.037, [true, false, false], 2.586);

    for (const x of [4.685, 6.741]) {
        plantedBed(x + 233.92, -3844.19, 1.121, 3);
    }

    block(frame(...cabin), 0, 0, 6.058, 2.484, 2.881);
    block(frame(...portableBooth), 0, 0, 1.38, 1.433, 2.257);

    for (const [x, z, a, w, l, h] of piles) {
        block(f, x, z, w * 0.865, l * 0.844, h, 'wall', a);
    }

    for (const [x, z, a, count] of pallets) {
        block(f, x, z, 1.396, 1.016, count * 0.841, 'wall', a);
    }

    for (const [i, x] of [
        [0, -4.658],
        [5, 4.321],
        [8, 0],
        [9, -9.469],
        [9, 4.761],
        [10, 0],
        [11, -3.14],
    ]) {
        const door = edge(9646, i);
        block(door, x, 0.375, 2.372, 0.74, 2.703);
        glow(door, x, 0.819, 2.464);
    }

    for (const id of [9644, 9645]) {
        const face = edge(id, 0);
        const area = estate(face);
        const span = id === 9644 ? 12.717 : 11.5;
        tileArea(face, -1.703, 0, 1.699, 3.617);
        block(face, 0, 0.339, 2.832, 0.668, 2.742);
        glow(face, 0, 0.562, 2.552);

        for (const s of [-1, 1]) {
            block(face, s * (span - 1.621), 0.592, 3.923, 1.204, 12.192);
            area.railing(s * 1.993, 3.323, s * span, 3.37, 0xaa_50_2e, 0.586, 9);
            area.railing(s * span, 3.37, s * span, 1.654, 0xaa_50_2e, 0.586, 9);
            area.plantedBed(s * 5.87, 1.618, 1.572, 1);
            area.tree(s * 6.529, 2.327, 7.621, 2);
        }
    }

    apron(f, 367.614, -3938.109, 394.831, -3926.44);
    pad(f, 382.732, -3930.216, 0.051, [true, true, false, true, false, true, true, true], 2.803);
    bench(314.934, -3899.761, 2.421);

    for (const [x, z, t] of [
        [144.512, -3844.951, 0],
        [161.128, -3846.122, 1],
        [203.345, -3837.113, 0],
        [222.252, -3836.058, 2],
        [228.7, -3831.624, 6],
        [246.726, -3845.97, 6],
        [252.117, -3853.032, 2],
        [271.311, -3815.568, 6],
        [289.777, -3819.587, 2],
        [308.719, -3817.173, 6],
        [318.775, -3826.875, 0],
        [320.397, -3844.643, 6],
        [330.549, -3824.662, 0],
        [340.815, -3855.338, 2],
        [326.226, -3884.856, 2],
        [332.183, -3892.589, 6],
        [337.724, -3897.851, 0],
        [346.706, -3926.941, 0],
    ]) {
        if (cityData.foot(x, z, 1.13) || cityData.street(x, z, 2.057)) {
            continue;
        }

        tree(x, z, 12.42 + Math.sin(z) * 3.646, t);
        plantedBed(x + 0.814, z + 1.034, 1.766, 2);
    }
};
