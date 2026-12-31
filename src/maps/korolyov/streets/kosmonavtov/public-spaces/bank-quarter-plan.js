import {getCourtyardEdgeFrame, createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {chaikinaOrigin} from '../../../parks/chaikina/layout.js';

export const kosmonavtovBankQuarterBuildings = [
    [5096, [3, 12, 35.347]],
    [5655, [5, 1, 5.195]],
    [5097, [3, 16, 47.621]],
    [5091, [3, 16, 47.621]],
    [5982, [3, 16, 47.628]],
];

export const kosmonavtovTransformerPosition = [-354.187, 163.354, 0.081];
const used = s => Array.from(s, c => c === '1');
const {PI} = Math;

const blueHouse = (cityData, {estate, frame, block, path, tiles, apron, glow, pad}) => {
    const b = cityData.architecture[5096];
    const {f, tree, plantedBed, bench, railing} = estate(getCourtyardEdgeFrame(frame, b, 3));
    const walk = createPromenadeLayout(cityData, 81_632);
    path(f, -67.961, 7.526, 67.092, 7.644, 2.079, 0);
    walk(f, -61.847, 7.561, 63.111, 7.627, 6);

    for (let i = 0; i < 5; i++) {
        const x = (i - 2) * b.w * 0.2;
        block(f, x, 1.799, 5.399, 3.396, 3.926);
        block(f, x, 4.542, 5.134, 2.205, 0.832);
        block(f, x + 1.617, 6.042, 1.315, 1.059, 0.733, 'rail');

        tiles(
            f,
            [
                [x - 3.432, 0.036],
                [x + 3.377, 0.031],
                [x + 3.626, 7.532],
                [x - 3.767, 7.527],
            ],
            1,
            -0.023,
        );

        path(f, x - 0.812, 7.759, x - 0.829, 13.631, 3.851, 1);
        glow(f, x + 0.116, 3.19, 3.525, 0xff_e6_bc);
        bench(x + (i % 2 ? 4.929 : -4.971), 6.017);

        for (const s of [-1, 1]) {
            const u = x + s * 8.112;
            const end = x + s * 12.586;
            railing(x + s * 3.987, 6.208, end, 6.228, 0x44_69_50, 0.566, 15);
            tree(u + s * 0.449, 4.967, 6.813 + 2.581 * Math.sin(i + s * 0.622), i % 3 ? 0 : 6);
            tree(end - s * 0.838, 4.117, 7.559 + Math.cos(i * 0.658) * 1.114, i % 2 ? 0 : 6);

            for (let j = 0; j < 5; j++) {
                plantedBed(
                    x + s * (4.843 + j * 1.704),
                    3.781 + (j % 2) * 1.226,
                    1.128,
                    (i + j) % 3 ? 0 : 1,
                );
            }

            if ((s < 0 && i !== 1) || (s > 0 && i !== 0)) {
                plantedBed(u, 10.117, 1.628, 2);
            }
        }
    }

    apron(f, -35.939, 8.574, -17.369, 14.197);
    apron(f, -61.453, 10.677, -44.936, 15.256);
    pad(f, -39.421, 21.387, PI - 0.021, used('11011'), 2.688);
    pad(f, -18.353, 21.183, PI - 0.005, used('11010'), 2.694);
    pad(f, 17.432, 21.186, PI - 0.007, used('1011110'), 2.692);
    pad(f, 39.083, 21.112, PI - 0.011, used('11101'), 2.7);
    const back = estate(getCourtyardEdgeFrame(frame, b, 1));
    path(back.f, -69.092, 4.311, 71.578, 5.576, 1.663, 0);
    walk(back.f, -68.171, 4.326, 69.331, 5.571, 5);

    for (let j = 0; j < 22; j++) {
        const x = (j - 10.551) * 5.819;

        back.tree(
            x,
            7.308 + 0.739 * Math.sin(j),
            7.878 + 3.17 * Math.sin(1.642 * j),
            [6, 0, 0, 7][j % 4],
        );

        if (j % 3 !== 2) {
            back.plantedBed(x + 1.336, 2.616, 1.278, 2);
        }
    }

    const station = getCourtyardEdgeFrame(frame, cityData.architecture[5655], 2);
    apron(station, -13.379, 0.002, 13.581, 8.855);
    pad(station, 3.777, 2.739, 0.021, used('10111'), 2.748);
    glow(station, -3.412, 0.673, 2.638);
    const plot = estate(chaikinaOrigin);
    const [x, z, a] = kosmonavtovTransformerPosition;
    block(plot.f, x, z, 8.216, 7.957, 3.969, 'wall', a);
    apron(plot.f, x - 5.533, z - 11.625, x + 5.885, z - 3.466);
    glow(plot.f, x + 0.896, z - 4.138, 2.721);

    for (const [u, v] of [
        [-361.922, 159.364],
        [-359.775, 168.832],
        [-359.772, 172.667],
        [-363.391, 133.685],
        [-367.928, 136.027],
        [-361.979, 111.589],
        [-352.684, 107.82],
        [-328.737, 98.365],
    ]) {
        plot.tree(u, v, 8.172 + 2.016 * Math.cos(u), u < -357 ? 6 : 0);
    }
};

const towerYard = (cityData, {estate, frame, block, glow, path, tiles, pad}, id) => {
    const b = cityData.architecture[id];
    const front = estate(getCourtyardEdgeFrame(frame, b, id === 5091 ? 5 : 6));
    const {f, tree, bench, plantedBed, railing} = front;
    const walk = createPromenadeLayout(cityData, id * 3991);
    const ten = id === 5097;
    block(f, 0.34, 1.519, 6.246, 3.165, 3.443);
    block(f, 0.34, 3.502, 5.194, 1.237, 0.383);
    glow(f, 0.34, 2.988, 3.11);

    if (id === 5091) {
        // the lane bends around the porch only seven metres from the east wall
        tiles(
            f,
            [
                [-3.54, 0],
                [3.58, 0],
                [3.58, 4.77],
                [-3.54, 4.77],
            ],
            1,
        );

        path(f, -10.52, 4.28, 16.92, 4.43, 1.46, 1);
        bench(-5.41, 2.95);

        for (const x of [-14.14, -9.83, 7.42, 13.57]) {
            plantedBed(x, 2.36, 1.37);
            tree(x, 1.42, 9.23 + Math.sin(x), 0);
        }

        const lawn = estate(id);
        lawn.railing(-17.72, 10.36, -4.43, 10.36, 0x47_61_50, 0.6, 15);

        for (const x of [-13.51, -7.86, 2.81, 11.42, 16.57]) {
            lawn.tree(x, x < 0 ? 8.44 : 16.41, 10.17 + Math.cos(x), 0);
        }

        return;
    }

    const end = ten ? 16.293 : 12.597;

    tiles(
        f,
        [
            [-4.293, 0.134],
            [4.327, 0.047],
            [4.452, 7.071],
            [-4.662, 7.113],
        ],
        1,
        -0.013,
    );

    path(f, 0.364, 4.559, 0.335, end, 3.59, 1);
    path(f, -15.116, 6.636, 19.558, 6.745, 1.878, 0);
    walk(f, -14.876, 6.689, 19.433, 6.743, 2);

    if (ten) {
        pad(f, 9.522, 11.224, -0.088, used('1110'), 2.716);
        pad(f, -7.731, 10.156, -0.081, used('011'), 2.746);
        path(f, -15.116, 6.636, -31.123, 6.426, 1.614);
    } else {
        tiles(
            f,
            [
                [-7.736, 10.003],
                [22.749, 10.182],
                [22.91, 15.457],
                [-7.78, 15.86],
            ],
            'asphalt',
        );

        path(f, -15.105, 6.638, -28.998, 8.654, 1.622);
    }

    bench(-6.631, 5.295);
    bench(6.492, 5.269);

    for (const s of [-1, 1]) {
        railing(s * 8.248, 5.373, s * 15.086, 5.328, 0x56_74_53, 0.644, 15);

        for (let i = 0; i < 6; i++) {
            plantedBed(s * (4.712 + i * 1.697), 4.467 - 0.392 * (i % 2), 1.031, i % 2);
        }

        for (const u of [6.628, 11.534, 15.012]) {
            tree(u * s, 3.296 + Math.sin(u), 8.769 + 2.472 * Math.sin(u), u < 9 ? 6 : 0);
        }
    }

    if (!ten) {
        for (const x of [-15.559, -12.297, -6.299, 7.164, 10.372, 14.296]) {
            tree(x, 9.111, 8.041 + x * 0.144);
        }
    }

    const west = estate(getCourtyardEdgeFrame(frame, b, 2));

    for (const [u, v] of [
        [3.634, 2.574],
        [-2.384, 2.77],
        [-7.742, 2.214],
    ]) {
        west.plantedBed(u, v, 0.883, 0);
    }

    west.railing(-8.499, 3.328, 8.425, 3.198, 0x62_81_47, 0.493, 15);
    const yard = estate(chaikinaOrigin);

    if (ten) {
        yard.tree(-306.281, 289.374, 9.361, 6);
        yard.tree(-301.213, 295.074, 8.924, 0);
        yard.tree(-329.153, 267.944, 10.427, 0);
        yard.tree(-325.818, 259.812, 8.727, 7);
        yard.tree(-332.871, 261.401, 10.559, 0);
        yard.tree(-337.463, 280.179, 11.098, 6);
        const w = yard.f;
        path(w, -345.288, 230.797, -347.187, 271.796, 2.127);
        path(w, -349.088, 300.738, -283.758, 306.953, 1.919);
        walk(w, -345.741, 235.118, -346.91, 270.084, 2);
        walk(w, -344.3, 301.21, -288.294, 306.49, 2);
    } else {
        for (const [u, v] of [
            [-292.884, 107.687],
            [-282.444, 107.933],
            [-278.908, 100.559],
            [-286.33, 91.349],
            [-312.665, 89.614],
            [-314.934, 99.648],
            [-318.948, 81.631],
        ]) {
            yard.tree(u, v, 9.533 + 1.633 * Math.cos(v), u < -307 ? 6 : 0);
        }

        const w = yard.f;
        path(w, -293.521, 59.022, -333.121, 56.745, 1.953);
        path(w, -334.854, 80.297, -327.822, 87.156, 1.755);
        path(w, -327.822, 87.156, -327.17, 101.429, 1.743);
        path(w, -327.17, 101.429, -312.146, 105.837, 1.755);
        path(w, -312.146, 105.837, -303.156, 108.946, 1.768);
        pad(w, -317.854, 98.394, 0.074, used('111110'), 2.744);
    }
};

export const prepareKosmonavtovBankQuarter = (data, helpers) => {
    blueHouse(data, helpers);

    for (const id of [5097, 5982, 5091]) {
        towerYard(data, helpers, id);
    }
};
