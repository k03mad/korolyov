import {createPromenadeLayout, getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';
import {chaikinaOrigin} from '../../../parks/chaikina/layout.js';

const {PI} = Math;

const sunPockets = [
    [26.32, 68.79],
    [77.071, 106.24],
    [112.061, 145.419],
];

export const kosmonavtov11QuarterBuildings = [
    [5371, [3, 16, 48.793]],
    [5400, [3, 16, 48.67]],
    [5996, [7, 2, 9.738]],
];

export const castleKindergartenMainGate = [-72.185, 194.957, -1.49];
export const castleKindergartenSouthGate = [-111.238, 228.939, 0.081];

export const castleKindergartenLights = [
    [-70.889, 191.964],
    [-71.463, 198.248],
    [-108.96, 229.169],
    [-114.682, 228.485],
    [-110.186, 179.601],
    [-132.521, 213.074],
    [-82.931, 222.143],
];

export const castleKindergartenSlide = [-105.12, 179.693, 0.08];

export const castleKindergartenSheds = [
    [-89.727, 175.707, 0.082],
    [-79.783, 216.932, -1.49],
];

export const kosmonavtov11Entrances = [-32.591, -1.141, 30.791];
export const gorkogo45Entrances = [-25.641, -1.067, 23.149];

export const prepareKosmonavtov11Grounds = (cityData, kit) => {
    const {estate, block, frame, glow, pad, path, tiles, kerb} = kit;
    const {f, tree, plantedBed, railing, bench} = estate(chaikinaOrigin);
    const walk = createPromenadeLayout(cityData, 814_725);
    const at = ([x, z, a]) => frame(...f.at(x, z), a);

    const patch = (g, x, z, u, v, k = false, h = -0.017) =>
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

    const carRow = (g, x, z, a, used) =>
        pad(
            g,
            x,
            z,
            a,
            Array.from(used, t => t === '1'),
            2.829,
        );

    const fence = rows => {
        for (let i = 1; i < rows.length; i++) {
            railing(...rows[i - 1], ...rows[i], 0x27_7e_87, 1.874, 13);
        }
    };

    cityData.replacedFences.add(556);

    fence([
        [-114.291, 228.692],
        [-137.95, 226.73],
        [-133.17, 168.38],
        [-101.95, 170.91],
        [-101.34, 163.51],
        [-69.6, 166.09],
        [-71.689, 190.318],
    ]);

    fence([
        [-72.584, 199.672],
        [-74.99, 231.86],
        [-108.024, 229.194],
    ]);

    for (const g of [at(castleKindergartenMainGate), at(castleKindergartenSouthGate)]) {
        block(g, 0, 0, g.a < 0 ? 8.582 : 5.733, 0.103, 2.088, 'rail');
        patch(g, -3.124, -5.339, 3.126, 6.237, 'asphalt');
    }

    // two paved approaches to the small castle. The passage on the east follows the school footpath
    path(f, -69.755, 115.645, -68.071, 165.695, 3.773, 2);
    path(f, -68.071, 165.695, -69.397, 204.517, 3.574, 2);
    path(f, -69.397, 204.517, -73.205, 242.338, 3.715, 2);
    path(f, -73.205, 242.338, -83.128, 249.316, 3.777, 2);
    path(f, -112.076, 231.581, -113.824, 251.826, 4.612, 2);
    path(f, -80.863, 194.181, -79.463, 176.747, 3.842, 2);
    path(f, -83.283, 220.748, -81.085, 195.327, 3.843, 2);
    path(f, -81.085, 195.327, -89.337, 194.193, 4.021, 2);
    path(f, -125.267, 217.68, -81.162, 221.114, 4.063, 2);
    path(f, -125.267, 217.68, -123.644, 200.576, 4.011, 2);
    path(f, -123.644, 200.576, -128.628, 198.477, 4.083, 2);
    path(f, -128.628, 198.477, -127.266, 185.843, 4.132, 2);
    path(f, -127.266, 185.843, -90.778, 188.879, 4.131, 2);
    path(f, -86.827, 196.418, -88.153, 218.038, 1.618, 1);
    path(f, -115.189, 217.659, -115.741, 227.038, 1.751, 1);

    tiles(
        f,
        [
            [-89.761, 195.441],
            [-81.031, 196.129],
            [-82.399, 211.824],
            [-94.578, 210.779],
        ],
        2,
        -0.019,
    );

    tiles(
        f,
        [
            [-90.872, 189.532],
            [-72.042, 190.547],
            [-72.627, 199.621],
            [-88.873, 198.569],
        ],
        'asphalt',
        -0.026,
    );

    for (const [x, z] of castleKindergartenLights) {
        block(f, x, z, 0.138, 0.133, 2.234, 'rail');
        glow(f, x, z, 2.151, 0xff_e6_b2);
    }

    for (const q of castleKindergartenSheds) {
        const g = at(q);
        patch(g, -4.309, -2.712, 4.275, 3.011);
        block(g, 0, 0, 7.043, 3.437, 2.834);
    }

    patch(at(castleKindergartenSlide), -10.663, -5.476, 10.664, 7.843, 3, -0.033);
    block(at(castleKindergartenSlide), -0.125, 0.116, 4.898, 2.446, 2.658);

    for (const [x, z, h] of [
        [-126.651, 176.605, 12.41],
        [-119.894, 174.571, 15.77],
        [-84.35, 181.318, 10.728],
        [-80.344, 168.726, 11.027],
        [-77.26, 171.316, 12.626],
        [-94.057, 225.778, 9.99],
        [-104.39, 225.199, 8.35],
        [-129.578, 222.178, 14.61],
        [-134.62, 211.558, 13.053],
        [-133.61, 191.626, 11.216],
        [-78.447, 226.991, 11.544],
        [-124.731, 232.662, 16.914],
        [-137.581, 235.469, 17.549],
        [-97.171, 235.255, 14.936],
        [-88.395, 233.657, 17.27],
    ]) {
        tree(x, z, h, h > 15 ? 6 : 0, true);
    }

    for (let i = 0; i < 17; i++) {
        plantedBed(-74.059 - i * 0.092, 171.125 + i * 1.059, 1.169, i % 4 ? 0 : 1);
        plantedBed(-116.223 - i * 0.983, 226.749 - i * 0.082, 0.869, i % 7 ? 0 : 1);
    }

    for (const [x, z] of [
        [-122.639, 183.482],
        [-113.424, 170.22],
        [-86.327, 182.294],
        [-90.141, 224.451],
    ]) {
        bench(x, z, z < 182 ? 0.082 : PI + 0.082);
    }

    walk(f, -66.975, 165.011, -70.793, 222.391, 2);
    walk(f, -117.99, 232.459, -96.787, 235.877, 1);
    walk(f, -127.071, 215.091, -86.665, 218.093, 1);
    carRow(f, -145.978, 180.311, PI * 0.517, '1101011101');
    carRow(f, -148.723, 217.148, PI * 0.523, '1110110011');
    carRow(f, -130.016, 245.791, 0.051, '011101011');
    carRow(f, -91.827, 236.726, 0.119, '10101');
    carRow(f, -79.395, 161.954, -PI + 0.022, '11101');

    const wall = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);

    for (const [id, doors] of [
        [5371, kosmonavtov11Entrances],
        [5400, gorkogo45Entrances],
    ]) {
        const g = wall(id, 0);
        const b = estate(g);
        const v = id === 5400 ? 11.623 : 11.83;

        for (const x of doors) {
            patch(g, x - 4.542, -0.443, x + 4.362, 5.886);
            path(g, x, 4.582, x, v + 0.861, 2.917, 1);
            block(g, x, 2.027, 6.942, 4.17, 3.488);
            glow(g, x + 0.778, 3.994, 3.12);

            for (const s of [-1, 1]) {
                const edge = x + s * 4.039,
                    u = x + s * 9.146;

                b.railing(edge, 6.419, edge, v, 0x66_81_87, 0.576, 9);
                b.railing(edge, v, u, v, 0x64_6e_6a, 0.573, 9);
                b.plantedBed(x + s * 7.254, 2.351, 1.232, 2);
                b.tree(x + s * 6.529, 7.143, 9.813, s > 0 ? 4 : 0, true);
            }

            b.bench(x - 5.715, 5.81, 0.031);
        }

        const w = id === 5400 ? 35.896 : 46.92;
        path(g, -w, 5.336, w, 5.336, 1.828, 1);

        for (let j = 0; j < 21; j++) {
            const x = -w + (2 * w * (j + 0.5)) / 21;

            if (doors.some(t => Math.abs(x - t) < 4.384)) {
                continue;
            }

            b.plantedBed(x, 9.531, 1.253, j % 3 ? 2 : 0);

            if (j % 4 === 0) {
                b.tree(x, 8.881, 11.231, 4, true);
            }
        }

        walk(g, -w, 5.253, w, 5.253, 3);
    }

    const face11 = wall(5371, 8);
    path(face11, -46.89, 3.716, 45.976, 3.716, 1.961, 1);
    patch(face11, -15.937, -0.144, 28.337, 3.886);
    const verge = estate(face11);

    for (const [a, b] of [
        [-45.685, -28.638],
        [-22.98, -9.201],
        [-0.424, 12.623],
        [18.311, 44.832],
    ]) {
        verge.railing(a, 2.453, b, 2.453, 0x41_74_56, 0.587, 9);

        for (const x of [a, b]) {
            verge.railing(x, 0.634, x, 2.453, 0x41_74_56, 0.587, 9);
        }

        const n = Math.floor((b - a) / 1.176);

        for (let i = 0; i < n; i++) {
            const u = a + ((i + 0.5) * (b - a)) / n;

            let plantType;

            if (i % 6 === 1) {
                plantType = 1;
            } else {
                plantType = i % 3 === 0 ? 0 : 2;
            }

            verge.plantedBed(
                u,
                1.583 + 0.253 * Math.cos(i),
                0.94 + Math.sin(u * 1.14) * 0.361,
                plantType,
            );
        }
    }

    for (const [x, h, k] of [
        [-41.628, 10.38, 0],
        [-34.171, 8.183, 0],
        [-15.426, 9.814, 4],
        [-11.47, 6.821, 0],
        [9.141, 7.079, 0],
        [20.319, 5.189, 0],
        [32.678, 7.328, 0],
        [42.749, 10.757, 0],
    ]) {
        verge.tree(x, 1.984, h, k, true);
    }

    const lane = cityData.plan.roads[2038];

    const atLane = (d, r) => {
        const p = lane.at(d, r);
        return f.local(p.x, p.z);
    };

    for (const [a, b] of sunPockets) {
        const chain = [
            [a, -2.446],
            [a + 1.972, -5.606],
        ];

        for (let d = a + 6; d < b - 3; d += 4.5) {
            chain.push([d, -5.606]);
        }

        chain.push([b - 1.955, -5.606], [b, -2.446]);

        for (let i = 1; i < chain.length; i++) {
            const [d, r] = chain[i - 1],
                [u, v] = chain[i];

            tiles(
                f,
                [atLane(d, -2.324), atLane(d, r), atLane(u, v), atLane(u, -2.324)],
                'asphalt',
                -0.017,
            );
        }

        kerb(
            f,
            chain.map(([d, r]) => atLane(d, r)),
            -0.177,
        );
    }

    for (const [x, w] of [
        [-25.45, 3.629],
        [-4.897, 6.884],
        [15.534, 3.911],
    ]) {
        block(face11, x, 1.294, w, 2.622, 1.271);
        glow(face11, x, 0.926, 3.224);
        patch(face11, x - w * 0.5 - 0.634, 0, x + w * 0.5 + 0.608, 4.22);
    }

    walk(face11, -41.131, 3.576, 41.637, 3.576, 2);
    const corner = wall(5371, 13);
    block(corner, 3.916, 1.424, 2.39, 3.031, 1.374);
    glow(corner, 3.916, 0.822, 3.317);
    patch(corner, 1.984, -0.123, 5.879, 4.236);
    path(corner, 3.96, 3.268, 3.96, 14.182, 1.917, 2);
    // the south edge of the housing block faces the second access to Gorkogo 45
    const g = wall(5400, 2);
    carRow(g, -13.477, 12.482, -0.026, '111000110111');
    carRow(g, 20.54, 11.431, -0.028, '10111010');
    path(g, -36.151, 3.786, 36.176, 3.786, 1.849, 1);

    for (let i = 0; i < 14; i++) {
        const x = -34.933 + 5.312 * i;
        const lawn = estate(g);
        lawn.plantedBed(x, 1.818, 0.94 + (i % 3) * 0.174, 0);

        if (i % 3 === 0) {
            lawn.tree(x, 6.27, 10.81, i % 2 ? 0 : 6, true);
        }
    }
};

export const prepareKosmonavtov11Parking = (cityData, park) => {
    const lane = cityData.plan.roads[2038];

    for (const [d, reverse] of [
        [32.884, 1],
        [39.446, 1],
        [46.184, 0],
        [59.284, 1],
        [82.185, 0],
        [95.534, 1],
        [101.91, 1],
        [117.967, 1],
        [124.416, 1],
        [138.639, 0],
    ]) {
        const {x, z, a} = lane.at(d, -4.097 + Math.cos(d) * 0.102);
        park(x, z, a + reverse * PI + Math.sin(d) * 0.031, false, -0.023, true);
    }
};
