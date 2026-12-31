import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const campusEntrance = {x: -4546.22, z: -1586.13, a: Math.PI + 0.023};

export const prepareCampusGrounds = (
    cityData,
    {estate, frame, block, tileArea, apron, pad, glow},
) => {
    const gate = estate(campusEntrance);
    apron(gate.f, -10.511, -30.46, 6.102, 2.573);
    block(gate.f, -6.544, -1.333, 6.847, 4.677, 3.546);
    block(gate.f, 4.36, -0.074, 2.916, 2.064, 2.695);

    for (const s of [-1, 1]) {
        block(gate.f, 2.786 * s, 0, 0.225, 0.241, 2.886, 'rail');
    }

    tileArea(gate.f, 2.923, -14.53, 5.816, 1.98, 2);
    glow(gate.f, 4.36, 0.824, 2.491, 0xff_ec_ca);
    gate.railing(5.75, -0.101, 5.75, 4.77, 0x33_39_37, 2.144, 9);
    gate.railing(5.75, 18.52, 5.75, 90.462, 0x33_39_37, 2.144, 9);
    gate.railing(-10.001, 0, -12.297, 0, 0x33_39_37, 2.144, 9);
    gate.railing(5.75, 90.462, 8.551, 90.42, 0x33_39_37, 2.144, 9);
    gate.railing(15.974, 90.372, 63.872, 89.984, 0x33_39_37, 2.144, 9);
    gate.railing(69.81, 89.947, 74.62, 89.927, 0x33_39_37, 2.144, 9);
    gate.railing(79.39, 89.881, 80.42, 89.87, 0x33_39_37, 2.144, 9);
    apron(gate.f, 1.824, -30.46, 83.8, -25.34);
    pad(gate.f, 24.39, -22.79, 0, [false, true, false, true, true, true, false, true, true], 2.676);
    const edge = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
    const hall = edge(1425, 2);
    block(hall, 0, 1.527, 12.534, 3.229, 0.625);
    tileArea(hall, -19.67, 0, 20.3, 9.184, 2);
    tileArea(hall, -5.736, 8.14, 5.72, 31.961, 2);

    for (const s of [-1, 1]) {
        glow(hall, s * 3.34, 1.128, 3.575, 0xff_e8_b6);
    }

    const residence = edge(1422, 6);
    block(residence, 0, 0.491, 10.482, 0.971, 7.213);
    block(residence, 1.574, 1.741, 7.032, 1.573, 0.472);
    tileArea(residence, -3.39, 0, 5.171, 5.31, 2);
    const store = edge(11, 3);
    block(store, 0, 2.256, 6.654, 4.441, 1.58);
    block(store, -7.205, 1.113, 7.768, 1.415, 1.58);
    glow(store, 0, 1.316, 4.433, 0xff_ed_ba);
    apron(store, -9.173, 0.241, 8.376, 14.743);
    pad(store, 1.042, 10.837, 0, [true, true, false, true, true], 2.694);
    const food = edge(1462, 2);
    tileArea(food, -7.76, -0.044, 7.995, 2.196, 2);
    const cafe = estate(10, -Math.PI * 0.5);
    block(cafe.f, 0, 9.473, 4.572, 1.237, 0.447);
    apron(cafe.f, -9.148, 8.655, 9.174, 24.267);
    pad(cafe.f, -3.93, 13.336, 0, [true, true, false], 2.781);
    const canteen = edge(1458, 4);
    block(canteen, 0, 1.918, 6.558, 3.876, 1.082);
    tileArea(canteen, -13.7, 0, 13.89, 4.045, 2);
    const lawns = estate({x: -4543.3, z: -1589.1, a: 0});
    const {railing} = lawns;
    railing(11.873, -5.827, 15.732, -5.976, 0x5c_62_5a, 1.297, 9);
    railing(22.116, -5.978, 36.86, -6.054, 0x5c_62_5a, 1.297, 9);
    railing(43.27, -6.12, 55.576, -6.217, 0x5c_62_5a, 1.297, 9);
    railing(59.623, -13.27, 71.796, -14.116, 0x5c_62_5a, 1.297, 9);
    railing(24.872, -64.149, 95.781, -63.521, 0x5c_62_5a, 1.281, 9);
    railing(104.82, -63.532, 141.51, -63.372, 0x5c_62_5a, 1.281, 9);
    railing(109.634, -13.617, 147.98, -13.273, 0x71_75_68, 2.148, 18);
    railing(61.274, -2.116, 65.53, -2.16, 0x87_85_78, 2.258, 18);
    railing(65.54, -2.16, 196.181, 1.092, 0x87_85_78, 2.258, 18);

    for (const [x, z, count] of [
        [-15, -29, 17],
        [-23, -78, 14],
        [-12, -42, 15],
        [-16, -59, 13],
        [-101, -31, 17],
        [-106, -56, 16],
        [-104, -76, 14],
        [-130, -22, 13],
        [-104, -7, 15],
        [7.358, -8.56, 12],
        [12.35, -33.5, 10],
        [-52, -51, 14],
        [-30, -63.9, 14],
        [27.73, -48.91, 12],
        [83.168, -1.66, 17],
        [99, 18.3, 12],
    ]) {
        for (let i = 0; i < count; i++) {
            const u = x + 9.637 * Math.sin(i * 17.331 + x) + i * (x < 0 ? -4.12 : 4.449);
            const v = z + 6.326 * Math.cos(i * 13.133 + z);
            const [a, b] = lawns.f.at(u, v);

            if (
                !cityData.street(a, b, 1.821) &&
                !cityData.houseAt(a, b, 1.967) &&
                !cityData.foot(a, b, 1.341)
            ) {
                lawns.tree(u, v, 12.653 + Math.sin(i) * 3.145, i % 4 ? 4 : 6);
            }
        }
    }
};

// bays are measured along the visible side from the middle of the wall
export const campusShops = new Map([
    [
        1423,
        new Map([
            [0, [[-5.293, 'vita', 'window']]],
            [
                1,
                [
                    [-7.74, 'ozon'],
                    [19.704, 'vita'],
                ],
            ],
            [2, [[1.775, 'resource']]],
        ]),
    ],
    [
        1460,
        new Map([
            [
                0,
                [
                    [-18.711, 'pomidor'],
                    [-7.986, 'matanet'],
                    [1.235, 'sushiShop', 'ramp'],
                    [17.45, 'dixy', 'ramp'],
                ],
            ],
            [
                1,
                [
                    [40.3, 'meat'],
                    [29.785, 'redWhite'],
                    [18.32, 'cityFood'],
                    [2.795, 'home'],
                    [-17.63, 'vkus'],
                    [-27.49, 'beerBar'],
                    [-38.631, 'bottles'],
                ],
            ],
        ]),
    ],
    [
        1461,
        new Map([
            [6, [[3.137, 'verny']]],
            [
                5,
                [
                    [-44.662, 'printer'],
                    [12.271, 'clinic', 'high'],
                    [39.22, 'cmd', 'high'],
                ],
            ],
            [
                4,
                [
                    [-7.249, 'cmd', 'high'],
                    [6.377, 'dental', 'ramp'],
                    [18.541, 'berries'],
                ],
            ],
        ]),
    ],
    [
        1465,
        new Map([
            [
                0,
                [
                    [32.13, 'marita'],
                    [20.863, 'bakery'],
                    [9.116, 'april'],
                    [0.129, 'planetHealth'],
                    [-11.26, 'bouquets'],
                    [-21.279, 'zhivika'],
                    [-31.5, 'five'],
                ],
            ],
            [
                5,
                [
                    [-33.533, 'ozon', 'window'],
                    [-18.136, 'ymarket', 'window'],
                    [-10.929, 'zoo', 'window'],
                    [5.782, 'repair', 'high'],
                    [32.918, 'gemotest', 'high'],
                ],
            ],
        ]),
    ],
    [
        1464,
        new Map([
            [
                0,
                [
                    [43.574, 'bakery', 'ramp'],
                    [21.189, 'flowers'],
                    [11.873, 'berries'],
                    [-6.697, 'coffee'],
                    [-18.378, 'massage'],
                    [-26.772, 'tools'],
                    [-33.814, 'bread'],
                    [-40.931, 'cosmetic'],
                    [-47.067, 'magnit'],
                ],
            ],
            [1, [[21.501, 'magnit', 'window']]],
        ]),
    ],
]);

export const hasHighPorch = entry => entry === 'ramp' || entry === 'high';

export const prepareCampusParking = (
    cityData,
    {estate, frame, block, tileArea, pad, apron, glow},
) => {
    const f = frame(0, 0);
    apron(f, -4537.4, -1812.25, -4406.7, -1795.3);
    apron(f, -4405.71, -1812.25, -4315.3, -1790.9);
    apron(f, -4537.14, -1723.5, -4522.87, -1664.3);
    apron(f, -4527.11, -1666.2, -4412.8, -1658.2);

    for (const [x, z, n, a] of [
        [-4470.37, -1805.61, 13, 0],
        [-4514.25, -1805.57, 10, 0],
        [-4440.77, -1804.52, 6, 0],
        [-4367.51, -1803.85, 13, 0],
        [-4335.93, -1803.99, 7, 0],
        [-4530.11, -1688.12, 8, Math.PI * 0.5],
        [-4501.47, -1660.45, 10, 0],
        [-4442.62, -1660.45, 9, 0],
        [-4410.693, -1736.55, 7, Math.PI * 0.5],
        [-4465.39, -1757.374, 14, 0],
        [-4550.71, -1745.81, 4, 0],
    ]) {
        pad(
            f,
            x,
            z,
            a,
            Array.from({length: n}, (_, i) => (i + Math.round(x)) % 4 !== 0),
            2.722,
        );
    }

    for (const [id, directory] of campusShops) {
        const b = cityData.architecture[id];

        for (const [i, row] of directory) {
            const face = getCourtyardEdgeFrame(frame, b, i);

            for (const [x, , entry] of row) {
                if (entry === 'window') {
                    continue;
                }

                const depth = hasHighPorch(entry) ? 2.819 : 1.909;

                if (entry === 'ramp') {
                    block(face, x - 4.91, 1.151, 5.636, 1.409, 0.596);
                }

                block(face, x, depth * 0.5, 4.283, depth, 1.06);
                glow(face, x, 0.913, 3.948, 0xff_ea_c2);
                tileArea(face, x - 3.553, 0, x + 3.553, depth + 1.112, 2);
            }
        }
    }

    const corner = estate(1461);
    corner.railing(-54.39, -12.97, -54.39, -29.97, 0x40_5e_43, 0.657, 9);

    for (let i = 0; i < 7; i++) {
        corner.plantedBed(-56.29, -10.387 - i * 1.019, 0.882, i % 2 ? 1 : 2);
    }
};
