import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    tenistyParkOrigin,
    tenistyFlowerBedCenter,
    tenistyParkBenches,
    tenistyParkLamps,
    tenistyParkGates,
    school12FieldCenter,
    school12GatePosition,
    tenistyParkLanes,
    tenistyCourtyardPlayground,
} from './layout.js';

const {PI} = Math;
const towers = [2980, 3039, 3040, 3041, 3217];
const twoFloors = [2982, 3050, 3054, 3061, 3876, 3882, 3883];

const oneFloor = [
    2981, 2983, 3031, 3032, 3046, 3047, 3048, 3049, 3055, 3056, 3059, 3060, 3072, 3820, 3873, 3874,
];

const sheds = [
    2985, 3051, 3053, 3057, 3058, 3062, 3070, 3071, 3086, 3087, 3089, 3091, 3092, 3093, 3094, 3240,
];

export const tenistyBuildings = [
    [2977, [4, 3, 11.917]],
    [3000, [6, 1, 3.966]],
    [3002, [6, 1, 7.15]],
    [3009, [6, 1, 10.15]],
    [3010, [6, 1, 10.15]],
    [3011, [6, 1, 9.362]],
    [3034, [6, 1, 4.489]],
    [3036, [3, 9, 26.813]],
    [3042, [6, 1, 6.195]],
    [3043, [3, 24, 75.624]],
    [3045, [6, 1, 4.087]],
    [2979, [7, 3, 10.108]],
    [3197, [5, 2, 9.811]],
    [3847, [3, 20, 61.364]],
    [3884, [3, 10, 31.76]],
    [3875, [2, 4, 12.875]],
    ...[3003, 3006, 3008, 3044].map(id => [id, [3, 9, 26.837]]),
    ...towers.map(id => [id, [3, 17, 51.509]]),
    ...twoFloors.map(id => [id, [2, 2, 8.42]]),
    ...oneFloor.map(id => [id, [2, 1, 5.668]]),
    ...sheds.map(id => [id, [1, 1, 3.25]]),
];

const verge = x => 140.666 - 0.0392 * x;

export const prepareTenistyGrounds = (
    cityData,
    {estate, frame, block, glow, pad, entry, tiles, path, apron, hedge},
) => {
    const {f, tree, plantedBed, bench, railing} = estate(tenistyParkOrigin);
    const walk = createPromenadeLayout(cityData, 83_842);
    const rand = random(357_286);
    const at = ([x, z, a]) => frame(...f.at(x, z), a);

    const patch = (g, x, z, u, v, k = 2, h = -0.017) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    const screen = (rows, tint, h = 1.966, style = 13) => {
        for (let i = 1; i < rows.length; i++) {
            railing(...rows[i - 1], ...rows[i], tint, h, style);
        }
    };

    const bays = (x, z, a, row) =>
        pad(
            f,
            x,
            z,
            a,
            Array.from(row, t => t === '1'),
            2.862,
        );

    const [cx, cz] = tenistyFlowerBedCenter;
    const ring = (r, k) => [cx + r * Math.cos((k * PI) / 16), cz + r * Math.sin((k * PI) / 16)];

    for (let i = 0; i < 32; i++) {
        tiles(
            f,
            [ring(4.052, i), ring(6.754, i), ring(6.754, i + 1), ring(4.052, i + 1)],
            false,
            -0.046,
        );
    }

    for (const [count, r, h] of [
        [6, 0.599, 0.638],
        [12, 1.523, 0.697],
        [21, 2.411, 0.729],
        [27, 3.314, 0.537],
    ]) {
        for (let i = 0; i < count; i++) {
            plantedBed(...ring(r, (i * 32) / count + h), h + rand() * 0.147, i % 5 === 1 ? 0 : 1);
        }
    }

    for (const q of tenistyParkBenches) {
        const g = at(q);
        patch(g, -1.422, -0.724, 2.04, 1.274, false, -0.046);
        block(g, 0, 0, 2.016, 0.656, 0.921, 'rail');
        block(g, 1.592, 0.023, 0.505, 0.465, 0.776, 'rail');
    }

    for (const [x, z, a] of tenistyParkLamps) {
        block(f, x, z, 0.204, 0.207, 5.47, 'rail');
        glow(f, x - Math.sin(a) * 1.312, z + Math.cos(a) * 1.312, 5.368, 0xff_ef_cd);
    }

    for (const [j, lane] of tenistyParkLanes.entries()) {
        for (let i = 1; i < lane.length; i++) {
            const [x, z] = lane[i - 1],
                [u, v] = lane[i],
                length = Math.hypot(u - x, v - z);

            if (length > 28 || (j === 2 && i === 2)) {
                walk(f, x, z, u, v, length > 70 ? 3 : 1);
            }
        }
    }

    // a narrow dry grove between the arc of number 15 and the five red towers
    const field = at(school12FieldCenter);

    const onField = (x, z) => {
        const dx = x - field.x,
            dz = z - field.z;

        return (
            Math.abs(dx * field.c + dz * field.s) < 14.229 &&
            Math.abs(dz * field.c - dx * field.s) < 25.791
        );
    };

    const inside = (x, z) => x > f.x - 274 && x < f.x + 262 && z > f.z - 196 && z < f.z + 251;

    cityData.tenistyClearing = (x, z) =>
        inside(x, z) &&
        ((x - f.x - cx) ** 2 + (z - f.z - cz) ** 2 < 72 ||
            (Math.abs(x - f.x - 56.5) < 11.529 && Math.abs(z - f.z + 151) < 18) ||
            onField(x, z));

    cityData.tenistyLawn = (x, z) =>
        inside(x, z) &&
        ((z > f.z - 125 && z < f.z + 128 && x > f.x - 154 && x < f.x + 104) ||
            (x < f.x - 151 && z > f.z + 75) ||
            onField(x, z));

    const grove = [
        [-152, 31],
        [-134, 17],
        [-97, 40],
        [-67, 43],
        [-36, 36],
        [-14, 23],
        [0, 0],
        [10, -27],
        [4, -60],
        [71, -60],
        [69, -76],
        [96, -77],
        [98, -103],
        [116, -125],
        [158, -125],
        [142, -90],
        [140, -41],
        [103, -40],
        [100, 12],
        [105, 118],
        [-70, 125],
        [-106, 96],
        [-158, 37],
    ];

    const garden = (x, z) => {
        let ok = false;

        for (let i = 0, k = grove.length - 1; i < grove.length; k = i++) {
            const [a, b] = grove[i],
                [u, v] = grove[k];

            if (b > z !== v > z && x < a + ((z - b) * (u - a)) / (v - b)) {
                ok = !ok;
            }
        }

        return ok;
    };

    for (let i = 0; i < 1327; i++) {
        const x = -158 + rand() * 317,
            z = -125 + rand() * 249;

        if (!garden(x, z) || (Math.abs(x - 69.91) < 13.7 && Math.abs(z - 55.32) < 12.794)) {
            continue;
        }

        const [u, v] = f.at(x, z);

        if (
            cityData.foot(u, v, 1.245) ||
            cityData.street(u, v, 2.18) ||
            cityData.tenistyClearing(u, v)
        ) {
            continue;
        }

        const seed = rand();
        let type;

        if (seed < 0.258) {
            type = 5;
        } else if (seed < 0.547) {
            type = 6;
        } else {
            type = seed < 0.85 ? 0 : 1;
        }

        if (i < 968) {
            tree(x, z, 8.839 + rand() * 7.07 + (type === 5 ? 4.414 : 0), type);
        } else {
            plantedBed(x, z, 0.953 + rand() * 0.813, rand() > 0.777 ? 3 : 2);
        }
    }

    // the entrance through the trees has a separate approach along the brick wall
    path(f, 65.829, 66.407, 66.1, 85.11, 1.882);
    apron(f, 81.29, 47.954, 108.067, 64.068);
    bays(87.071, 60.551, -PI * 0.5, '011');
    entry(1104, 1, 807.07, 816.63);
    entry(1104, 1, 719.25, 728.871);

    for (const q of tenistyParkGates) {
        const g = at(q);
        block(g, -2.899, 0, 1.023, 1.954, 1.387, 'metal');
        glow(g, -2.885, 0.341, 1.258);

        for (const s of [-1, 1]) {
            const x = 3.615 * s;
            const u = 7.274 * s;
            railing(...f.local(...g.at(x, 0)), ...f.local(...g.at(u, 0)), 0x4d_63_73, 1.234, 9);
            plantedBed(...f.local(...g.at(u, -0.869)), 0.893, 0);
        }
    }

    for (const [x, z] of [
        [195, 45],
        [110, 49],
        [133, 49],
        [156, 47],
        [197, 88],
        [109.54, 110.27],
        [198.2, 110.54],
    ]) {
        apron(f, x - 3.151, z - 3.083, x + 3.121, z + 3.107, -0.048);
    }

    for (const [x, z, n] of [
        [112.742, 14.95, '10101011'],
        [138.717, 66.886, '01101'],
        [161.417, 15.2, '1101011'],
        [189.004, 5.575, '100110110'],
        [201.462, 50.15, '1101100'],
        [241.08, -7.95, '00111001'],
    ]) {
        bays(x, z, x === 189.004 ? -PI * 0.5 : PI * 0.5, n);
    }

    bays(163.28, 93.43, PI - 0.036, '011010011011100');
    bays(167.685, -27.132, 0, '01101100');
    bays(216.74, 17.274, -0.038, '011101001');
    bays(215.562, 29.415, PI - 0.036, '1011011');

    for (const [x, z, a] of [
        [121.75, 60.75, -0.044],
        [214, 66.437, 0.018],
        [134.3, -42.52, 0.045],
        [222, 91, -0.037],
    ]) {
        const g = at([x, z, a]);
        patch(g, -6.956, -5.195, 6.952, 5.195);
        bench(x + 0.473, z - 4.01, a);
        hedge(g, -6.523, -4.891, -6.52, 4.047, 0.774, 11);

        for (const u of [-5, 4.901]) {
            tree(...f.local(...g.at(u, -4.06)), 8.058, 6, true);
        }
    }

    for (const [x, z] of [
        [121, 12],
        [122, 25],
        [152, 37],
        [173, 37],
        [176.32, 14.45],
        [179, 25.333],
        [185.5, 35.467],
        [231, 46],
        [227, 67],
        [227, 79],
        [215, 100],
        [228, 98],
        [127, 108],
        [172, 110],
        [154, 115],
        [148, 112],
        [183, 108],
        [169, 101],
        [146, -64],
        [133, -53],
        [136, -78],
        [213, -45],
        [216, -73],
    ]) {
        tree(x, z, 7.735 + rand() * 4.24, rand() < 0.52 ? 6 : 0);
    }

    walk(f, 111.796, 51.925, 190.772, 48.554, 2);
    walk(f, 140.991, 84.847, 191.75, 83.589, 2);
    walk(f, 90.746, 73.249, 92.05, 36.909, 1);

    for (const [x, z, u, v] of [
        [111.796, 51.925, 190.772, 48.554],
        [140.991, 84.847, 191.75, 83.589],
        [151.166, 2.078, 151.393, 40.595],
    ]) {
        path(f, x, z, u, v, 1.712);
    }

    // the playground sits inside the arc of Komitetsky Les 15
    const small = at(tenistyCourtyardPlayground);
    patch(small, -10.475, -7.792, 10.526, 7.56, 'earth');
    block(small, -4.95, 0.783, 2.284, 5.896, 2.784, 'metal');
    block(small, 3.21, 0, 7.014, 1.881, 2.7, 'metal');
    path(small, -10.921, 9.442, 10.732, 9.411, 1.88);

    for (const s of [-1, 1]) {
        bench(...f.local(...small.at(8.742 * s, 11.021)), small.a + PI);
        tree(...f.local(...small.at(12.018 * s, 10.371)), 8.63, s > 0 ? 4 : 6);
    }

    block(f, -225.24, -11.02, 2.91, 2.91, 29.921);
    cityData.replacedFences.add(394);

    screen(
        [
            [-273.89, -16.831],
            [-278.2, -20.26],
            [-256.28, -38.07],
            [-260.98, -41.82],
            [-242, -58],
            [-196, -11],
            [-228, 22],
            [-270.15, -13.528],
        ],
        0x28_5e_4d,
        2.476,
        17,
    );

    screen(
        [
            [-273.89, -16.831],
            [-270.15, -13.528],
        ],
        0x32_47_3e,
        2.438,
        13,
    );

    // school 12 has a single pedestrian gate close to the bend between 8 and 14
    cityData.replacedFences.add(390);
    const edge = 0x30_4d_46;

    screen(
        [
            [-263.364, 164.994],
            [-264.56, 164.91],
            [-267.2, 77.54],
            [-174.21, 76.84],
            [-171.16, 153.13],
            [-115.62, 247.97],
            [-188, 246.78],
            [-228.78, 168.55],
            [-260.432, 165.333],
        ],
        edge,
        1.824,
    );

    const gate = at(school12GatePosition);
    patch(gate, -1.853, -3.39, 1.849, 4.719);

    for (const x of [-1.395, 1.395]) {
        block(gate, x, 0, 0.259, 0.259, 2.296, 'rail');
    }

    path(f, -266.029, 167.147, -261.989, 166.057, 2.392);
    path(f, -262.131, 161.953, -246.345, 155.038, 3.216);
    patch(f, -251.569, 147.722, -181.238, 158.495);
    walk(f, -248.526, 156, -195.478, 155.472, 2);
    patch(f, -225.188, 147.851, -203.952, 163.447, 3);
    block(f, -215.389, 150.84, 8.238, 4.711, 3.213);
    glow(f, -215.353, 151.149, 3.341);

    for (const s of [-1, 1]) {
        hedge(f, -215 + s * 11, 160.058, -215 + s * 20.175, 160.06, 0.617, 11);

        for (let i = 0; i < 6; i++) {
            plantedBed(-215 + s * (11.455 + 1.689 * i), 161.75, 0.786, 1);
        }
    }

    for (let i = 0; i < 11; i++) {
        tree(-261.712 + i * 7.998, 82.431 + rand() * 5.473, 10.732 + rand() * 3.562, i % 3 ? 0 : 6);
    }

    for (let i = 0; i < 14; i++) {
        const x = -256 + rand() * 78,
            z = 157.887 + rand() * 3.854;

        if (Math.abs(x + 215) > 11) {
            tree(x, z, 9.279 + rand() * 6.737, i % 2 ? 6 : 0);
        }
    }

    for (const [x, z, u, v] of [
        [-201.054, 158.148, -201.744, 176.27],
        [-186.14, 155.436, -179.572, 166.671],
    ]) {
        path(f, x, z, u, v, 2.42);
    }

    for (const s of [-1, 1]) {
        block(field, 0, 20.13 * s, 3.924, 1.491, 2.232, 'rail');
        const p = (x, z) => f.local(...field.at(x, z));

        for (const x of [-1, 1]) {
            for (let j = 0; j < 4; j++) {
                tree(...p(x * 15.745, s * (4 + j * 5.633)), 9 + rand() * 4.925, j % 3 ? 1 : 6);
            }

            const u = x * 13.872;
            hedge(field, u, 2.934 * s, u, 22.764 * s, 0.818, 11);
        }

        bench(...p(12.683, 12.434 * s), field.a + PI * 0.5);
    }

    // set the green gate back from the kerb on Sosnovaya alleya
    screen(
        [
            [-84.68, -65.994],
            [-79.461, -69.599],
        ],
        0x26_79_63,
        1.982,
        17,
    );

    for (const [x, z, u, v] of [
        [-164.834, -178.673, -181.973, -203.88],
        [-157.37, -166.139, -102.944, -85.764],
        [-161.654, -194.559, -119.087, -131.614],
        [-114.794, -125.003, -83.852, -79.01],
        [-192.589, -201.283, -230.267, -173.045],
    ]) {
        railing(x, z, u, v, 0x79_59_48, 1.969, 17);
    }

    // under the pines north of the park there are fenced gardens on both sides
    for (let j = 0; j < 68; j++) {
        const x = -166 + rand() * 152,
            z = -202 + rand() * 142,
            [u, v] = f.at(x, z);

        if (
            cityData.foot(u, v, 1.683) ||
            cityData.street(u, v, 1.38) ||
            cityData.houseAt(u, v, 2.638)
        ) {
            continue;
        }

        tree(x, z, 7.77 + rand() * 8.313, rand() < 0.52 ? 5 : 6);
    }

    for (const [x, z, u, v] of [
        [-71.371, -69.884, -48.933, -86.142],
        [-19.428, -94.413, -28.71, -125.32],
        [-92.176, -54.616, -123.322, -31.815],
        [-25.468, -147.471, -79.192, -144.015],
    ]) {
        railing(x, z, u, v, 0x6d_52_45, 1.839, 17);
    }

    const lots = [
        -69.013, -38.22, -24.648, -4.318, 18.447, 47.516, 77.484, 118.419, 155.742, 186.628,
        213.412, 234.094,
    ];

    for (let j = 0; j < lots.length - 1; j++) {
        if (j === 1) {
            continue;
        }

        const x = lots[j];
        const u = lots[j + 1];
        const color = [0x65_35_34, 0x79_52_44, 0x55_63_54, 0x78_43_38, 0x8c_4f_44][j % 5];
        const end = u - Math.min(11.754, (u - x) * 0.324);
        railing(x, verge(x), end - 2.142, verge(end - 2.142), color, 2.12, 17);

        railing(
            end - 2.142,
            verge(end - 2.142),
            end + 2.142,
            verge(end + 2.142),
            0x55_45_3d,
            2.12,
            14,
        );

        railing(end + 2.142, verge(end + 2.142), u, verge(u), color, 2.12, 17);
        railing(x, verge(x), x + 0.714, verge(x) + 21.41, color, 2.12, 17);

        for (let i = 0; i < 4; i++) {
            tree(
                x + rand() * (u - x),
                verge(x) + 3.021 + rand() * 24.741,
                7.092 + rand() * 8.775,
                i % 2 ? 5 : 0,
            );
        }
    }

    for (let j = 0; j < 32; j++) {
        const x = -164.43 + j * 7.26,
            z = -64.253 + (j % 6) * 23.131;

        if ((!garden(x, z) && x < -105) || cityData.houseAt(...f.at(x, z), 2.441)) {
            continue;
        }

        tree(x, z, 9.413 + rand() * 4.135, j % 4 ? 0 : 6);
    }

    for (const [x, z] of [
        [-112, -14],
        [-93, -12],
        [-82, -7],
        [-59, -12],
        [-41, -9],
        [-30, -39],
        [-36, -54],
        [-33, -64],
        [-52, -52],
        [-78, -38],
        [-64, -47],
        [-90, -34],
        [-102, -18],
    ]) {
        tree(x, z, 8.231 + rand() * 4.764, rand() < 0.35 ? 6 : 0);
    }

    const hf = estate(3044).f;

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 22.017;
        path(hf, x, -7.227, x, -10.843, 2.961);
        const p = (u, v) => f.local(...hf.at(u, v));
        railing(...p(x - 9.948, -8.548), ...p(x - 2.121, -8.548), 0xab_52_33, 0.699, 15);
        railing(...p(x + 2.119, -8.548), ...p(x + 10.98, -8.548), 0xab_52_33, 0.699, 15);

        for (const s of [-1, 1]) {
            plantedBed(...p(x + s * 4.812, -7.991), 0.792, 0);
        }
    }

    // two distinct yards of the long pink house, separated by the garden walk
    for (const [x, z, w, h] of [
        [56.97, -159.938, 19.37, 14.718],
        [55.934, -142.47, 17.029, 12.24],
    ]) {
        const g = at([x, z, -0.052]);
        patch(g, -w * 0.5, -h * 0.5, w * 0.5, h * 0.5, 'earth', -0.038);

        for (const s of [-1, 1]) {
            hedge(g, -w * 0.49, s * h * 0.501, w * 0.49, s * h * 0.501, 0.58, 11);
        }
    }

    for (const [x, z] of [
        [52, -160],
        [61, -160],
        [59, -142],
        [51.382, -142.32],
    ]) {
        block(f, x, z, 2.551, 1.156, 1.762, 'metal');
    }

    path(f, 28.458, -149.69, 106.34, -153.511, 2.473, 1);
    path(f, 43.58, -137.441, 41.55, -187.761, 2.134, 1);
    walk(f, 33.781, -150.184, 90.112, -152.748, 2);

    for (let i = 0; i < 13; i++) {
        tree(28 + rand() * 68, -171 - rand() * 12, 7.812 + rand() * 4.9, i % 2 ? 6 : 0);
    }

    const push = estate(3847).f;
    patch(push, -86.238, 33.46, 86.171, 39.096);
    patch(push, -85.771, 38.838, 85.971, 41.612, false);
    walk(push, -81.318, 39.887, 81.819, 39.887, 5);
    patch(push, -65.91, 12.284, 65.828, 16.477, 3);

    for (const x of [-83, -36, 4, 41, 81]) {
        path(push, x, 38.3, x, 53, 2.759);

        for (const s of [-1, 1]) {
            tree(
                ...f.local(...push.at(x + s * 3.747, 42.944)),
                8.731 + rand() * 2.741,
                x > 0 ? 6 : 1,
            );
        }
    }

    for (const x of [-60, -14, 22, 61]) {
        pad(
            push,
            x,
            49.071,
            0,
            Array.from('1010111010', c => c === '1'),
        );
    }

    for (let i = 0; i < 38; i++) {
        const x = -78 + rand() * 158,
            z = 43.716 + rand() * 2.141;

        if ([-83, -36, 4, 41, 81].every(a => Math.abs(a - x) > 4.361)) {
            plantedBed(...f.local(...push.at(x, z)), 0.562 + rand() * 0.791, i % 3 ? 2 : 0);
        }
    }

    const push13 = estate(3884).f;

    for (const [x, u] of [
        [-69.982, 14.279],
        [19.79, 81.876],
    ]) {
        patch(push13, x, 39.891, u, 45.584);
        walk(push13, x + 1.23, 43.984, u - 1.583, 43.984, 2);
    }

    for (let j = 0; j < 13; j++) {
        if (j !== 7 && j !== 12) {
            tree(
                ...f.local(...push13.at(-66 + 11.89 * j, 46.368)),
                8.937 + rand() * 3.772,
                j % 3 ? 0 : 6,
            );
        }
    }

    const tower = estate(3043).f;

    for (const a of [0, PI * 0.5, PI, PI * 1.5]) {
        const g = frame(tower.x, tower.z, tower.a + a);
        patch(g, -19.436, 15.057, 19.414, 19.3, 3);
        walk(g, -17.271, 17.346, 17.278, 17.345, 1);
    }

    const shop = estate(3197).f;
    patch(shop, 21.79, -20.215, 29.413, 9.051);
    patch(shop, 15.618, 7.789, 29.413, 22.874);
    block(shop, 24.129, -5.688, 4.678, 28.296, 1.12);
    block(shop, 18.111, 13.921, 3.983, 10.968, 1.12);
    walk(shop, 28.068, -15.977, 28.191, 20.983, 2);

    pad(
        shop,
        35.323,
        2.617,
        -PI * 0.5,
        Array.from('10110010', c => c === '1'),
    );

    const mall = estate(2979).f;
    patch(mall, 21.91, 0.775, 27.979, 23.938);
    walk(mall, 23.538, 2.36, 23.732, 21.573, 2);
};
