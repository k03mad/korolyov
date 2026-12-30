import {getSteppedShopFootprint, steppedBlockShops} from '../residential/stepped-block-shops.js';
import {steppedBlocksById, steppedBlockPlanters} from '../residential/stepped-blocks-plan.js';

const {PI} = Math;

const flowerPatches = [
    [-120.132, 23.671, -104.969, 18.272, 1.493],
    [-85.771, 11.337, -73.729, 7.435, 1.438],
    [-57.337, 0.642, -40.544, -4.961, 1.546],
    [-28.331, -9.314, -15.954, -13.521, 1.461],
    [-8.926, -15.876, 8.514, -21.716, 1.76],
];

const forecourt = (id, {estate, tiles, apron, glow, pave, frame, block, path}) => {
    const west = id === 64;
    const house = steppedBlocksById.get(id);
    const {f, plantedBed, tree} = estate(id, PI);
    const curb = x => (west ? -19.326 : -21.532) - (west ? 0.3471 : 0.3411) * x;
    const next = west ? 51.133 : 52.14;
    const first = west ? -142.197 : -142.133;

    // a narrow path along the parking bays widens into a paved apron at each entrance
    tiles(f, [
        [first, curb(first) - 0.771],
        [next, curb(next) - 0.771],
        [next, curb(next) + 3.411],
        [first, curb(first) + 3.411],
    ]);

    const limit = x => curb(x) + 3.36;
    const rows = house.arcade;

    for (const [j, [x, u, z]] of rows.entries()) {
        const last = j === rows.length - 1;

        const a = west && !j ? first : x,
            b = last ? next : u;

        const low = v => Math.min(z - 1.157, limit(v) + (!west && v > 2 ? 3.842 : 0));

        tiles(
            f,
            [
                [a, low(a)],
                [b, low(b)],
                [b, z + 0.432],
                [a, z + 0.432],
            ],
            west ? j === 6 : j === 3 || j === 4,
            -0.021,
        );
    }

    for (const bay of steppedBlockShops.get(id)) {
        const g = frame(...f.at(bay.x, bay.z), f.a + bay.a);

        if (bay.door !== null && bay.door !== undefined) {
            const {center, entrance, count, ramp, porch} = getSteppedShopFootprint(bay);
            const depth = porch + 0.125 + count * 0.312;
            block(g, center, depth * 0.5, entrance + 0.193, depth, 0.476);
            glow(g, center, 0.796, 3.187, bay.id === 6 ? 0xd4_ea_ff : 0xff_e6_bf);

            if (ramp) {
                const x = center + Math.sign(ramp) * (entrance * 0.5 + 0.105) + ramp * 0.5;

                block(
                    g,
                    x,
                    porch * 0.5 + 0.155,
                    Math.abs(ramp),
                    Math.max(1.043, porch - 0.113),
                    1.121,
                    'rail',
                );
            }
        }
    }

    if (west) {
        apron(f, 46.519, -25.228, 52.087, 11.436);
        path(f, 50.32, -14.91, 53.647, -14.825, 5.037);

        for (const [x, u] of [
            [-111.421, -96.716],
            [-78.833, -60.436],
            [-42.286, -31.279],
            [3.214, 16.527],
        ]) {
            const z = curb(x) + 1.476;
            const v = curb(u) + 1.476;

            tiles(
                f,
                [
                    [x, z - 5.884],
                    [u, v - 5.884],
                    [u, v - 0.752],
                    [x, z - 0.752],
                ],
                false,
                -0.036,
            );
        }

        block(f, 32.296, -21.086, 4.25, 2.241, 0.521, 'wall', PI * 0.75);
        glow(f, 31.521, -22.086, 3.426);
        tree(8.793, curb(8.793) + 1.69, 5.423, 2, true);

        for (const [x, z, w, d, a] of steppedBlockPlanters) {
            const c = Math.cos(a),
                s = Math.sin(a);

            for (let j = 0; j < 3; j++) {
                const count = Math.ceil(w / 1.29);

                for (let i = 0; i < count; i++) {
                    const u = ((i + 0.5) / count - 0.5) * w,
                        v = (j - 1) * d * 0.254;

                    plantedBed(
                        x + u * c - v * s,
                        z + v * c + u * s,
                        0.51 + (j % 2) * 0.083,
                        j % 2 ? 0 : 1,
                    );
                }
            }
        }

        for (const [x, z, w, d] of [
            [-112.728, 36.964, 4.604, 2.99],
            [-118.273, 37.384, 6.82, 1.937],
            [-128.631, 36.93, 3.774, 3.13],
            [-67.831, 19, 2.415, 2.531],
            [-71.957, 19.571, 6.631, 1.413],
            [-76.528, 19.191, 3.605, 2.401],
            [-100.39, 17.334, 0.651, 1.055],
            [-81.41, 17.334, 0.653, 1.055],
        ]) {
            block(f, x, z, w, d, 0.791);
        }

        for (const [x, z] of [
            [-112.183, 32.993],
            [-115.671, 36.295],
            [-128.559, 36.527],
            [-87.751, 17.554],
            [-96.71, 18.909],
            [-76.67, 18.829],
        ]) {
            glow(f, x, z, 3.133);
        }
    } else {
        apron(f, -142.494, 27.112, -139.047, 63.752);
        apron(f, -144.399, 52.051, -139.216, 63.311);
        apron(f, 45.46, -24.032, 55.729, 11.988);
        path(f, 52.918, -27.742, 51.118, 10.451, 2.073);
        path(f, 53.318, -31.441, 36.98, -19.774, 3.728);

        for (const [x, z, u, v, d] of flowerPatches) {
            const dx = u - x,
                dz = v - z;

            if (x < -100 || x > -58) {
                const n = Math.ceil(Math.hypot(dx, dz) / 1.117);

                for (let i = 0; i < n; i++) {
                    const t = (i + 0.5) / n;
                    plantedBed(x + dx * t, z + dz * t, i % 3 === 0 ? 0.621 : 0.743, i % 2);
                }
            }

            pave(
                frame(...f.at((x + u) * 0.5, (z + v) * 0.5), f.a + Math.atan2(dz, dx)),
                -0.5 * dx,
                -d,
                0.5 * dx,
                d,
                4,
            );
        }

        for (const [x, z, h, k] of [
            [-103.72, 17.648, 7.541, 2],
            [-51.533, -1.784, 5.127, 3],
            [-37.409, -6.473, 4.916, 6],
            [-9.534, -15.478, 5.166, 2],
            [9.786, -21.186, 7.631, 0],
            [22.438, -24.592, 7.126, 6],
            [51.681, -31.697, 6.097, 0],
        ]) {
            tree(x, z, h, k, true);
        }
    }
};

// the back lane serves the sixteen entrances, with short dead ends between buildings
export const prepareKorolyova20And22Grounds = (cityData, helpers) => {
    const {estate, frame, path, pad, apron, entry, hedge} = helpers;
    const road = cityData.plan.roads[1228];

    {
        const {f} = estate(3140, PI);

        helpers.tiles(f, [
            [-12.713, -14.618],
            [11.634, -11.484],
            [10.997, -5.473],
            [-12.681, -5.51],
        ]);

        helpers.tiles(f, [
            [7.012, -15.025],
            [42.761, -15.82],
            [40.388, 4.672],
            [7.089, -4.927],
        ]);

        helpers.apron(f, -12.46, -5.561, -9.873, 4.718);
        helpers.apron(f, -10.433, 3.852, 8.514, 10.392);
        helpers.apron(f, -23.167, 1.824, -8.351, 9.858);
        helpers.block(f, -16.338, -7.428, 1.48, 0.382, 2.871, 'rail', 1.944);
        const verge = estate(3140, PI);
        verge.railing(-19.008, -5.636, -10.971, -5.734, 0x43_61_42, 0.417);

        for (const [u, v] of [
            [-13.83, -3.325],
            [-17.199, -2.131],
        ]) {
            verge.tree(u, v, 8.064, 0, true);
            verge.plantedBed(u + 0.534, v - 1.026, 0.941);
        }

        const kiosk = estate(3135, PI).f;

        for (const s of [-1, 1]) {
            helpers.block(kiosk, 1.727 * s, 3.117, 1.622, 1.619, 0.502);
            helpers.glow(kiosk, 1.727 * s, 3.167, 2.989);
        }

        helpers.block(f, -2.478, -6.38, 3.31, 1.48, 0.514);
        helpers.glow(f, -2.478, -6.338, 3.047);
        const [x, z] = f.at(2.545, -6.949);

        const stand = {
            x,
            z,
            a: f.a,
            k: 11,
            code: 'rental',
            seed: 0.241,
            pair: [[x, z, f.a + 1.559]],
        };

        cityData.rentals.push(stand);
        cityData.registry.add('street', stand);
    }

    for (const house of steppedBlocksById.values()) {
        const {id, entries, arcade} = house;
        const {f, porch, tree, plantedBed, bench, railing} = estate(id, PI);
        forecourt(id, helpers);

        for (const [i, [x, z]] of entries.entries()) {
            porch(x, z + 0.223);
            const near = cityData.plan.near(...f.at(x, z), r => r === road);
            const end = road.at(near.d - 1.236, -2.163);
            const from = frame(...f.at(x, z + 3.517), f.a);

            const dx = end.x - from.x,
                dz = end.z - from.z;

            const width = i === 4 || i === 0 ? 3.156 : 2.527;
            path(from, 0, 0, dx * f.c + dz * f.s, dz * f.c - dx * f.s, width, 1);
            path(f, x - 2.471, z + 3.188, x + 2.446, z + 3.188, 2.596);
            const side = i % 2 ? -1 : 1;
            bench(x + 3.936 * side, z + 2.074, 0);

            for (let j = 0; j < 4; j++) {
                plantedBed(x + side * (2.589 + 0.876 * j), z + 5.059, 0.948 - j * 0.066, 2);
            }

            if (i < 7) {
                railing(
                    x + side * 2.135,
                    z + 4.373,
                    x + side * 8.179,
                    z + 4.373,
                    0x32_75_4c,
                    0.493,
                );
            }
        }

        let previous;

        for (const [i, [x, u, , v]] of arcade.entries()) {
            if (i === 0) {
                apron(f, x - 0.04, v - 0.32, u + 0.122, v + 4.635);
                continue;
            }

            let pathOffset;

            if (i === 1) {
                pathOffset = 1.384;
            } else {
                pathOffset = previous > v ? 1.731 : -0.935;
            }

            path(f, x + pathOffset, v + 3.225, u + 1.663, v + 3.225, 2.237);

            if (previous && previous !== v) {
                path(f, x + 1.731, v + 3.043, x + 1.731, previous + 3.596, 1.85);
            }

            previous = v;
        }

        // a line of mature trees screens the lower windows, with smaller trees inside the court
        const planting =
            id === 59
                ? [
                      [-135, 67, 6, 6],
                      [-125, 60.9, 10, 1],
                      [-114, 55.4, 11, 2],
                      [-111.6, 61, 8, 0],
                      [-100, 57, 9, 3],
                      [-94, 55.3, 15, 1],
                      [-83.36, 51.6, 9, 0],
                      [-78.1, 43, 12, 2],
                      [-71.6, 37.8, 11, 6],
                      [-73.2, 45, 9, 0],
                      [-66.7, 42.4, 14, 3],
                      [-81.19, 40.86, 11, 0],
                      [-76.3, 50.9, 10, 3],
                      [-80.9, 46.6, 13, 6],
                      [-86.911, 55.42, 9, 0],
                      [-62.8, 36.7, 8, 2],
                      [-61.86, 42.696, 10, 3],
                      [-49.2, 36.48, 9, 0],
                      [-70.5, 49.14, 9, 6],
                      [-51.4, 39.2, 10, 0],
                      [-40, 29.3, 13, 1],
                      [-34.6, 33, 7, 3],
                      [-28.2, 27.6, 8, 6],
                      [-25.2, 34.4, 13, 0],
                      [-19.8, 26.4, 14, 2],
                      [-7.46, 27, 9, 3],
                      [3.4, 18.6, 11, 0],
                      [15.4, 13.3, 9, 2],
                      [26.34, 13.46, 13, 1],
                      [37, 13.2, 5, 0],
                      [42.4, 25.72, 11, 6],
                      [32.5, 26.4, 15, 0],
                  ]
                : [
                      [-132, 68.17, 11, 6],
                      [-116, 58.4, 13, 1],
                      [-109.4, 62.2, 9, 0],
                      [-95.44, 56.9, 11, 2],
                      [-88.1, 58, 8, 1],
                      [-77.1, 46.4, 13, 3],
                      [-70.7, 40.5, 10, 0],
                      [-63.91, 44.9, 11, 2],
                      [-67, 47, 9, 1],
                      [-53.87, 41, 12, 3],
                      [-41.56, 36.1, 14, 0],
                      [-43.37, 30, 11, 6],
                      [-34.9, 28.17, 10, 0],
                      [-35.972, 38.867, 14, 0],
                      [-26.385, 34.785, 13, 0],
                      [-31.67, 28.751, 16, 6],
                      [-28.68, 27.435, 12, 0],
                      [-20.09, 26.187, 14, 0],
                      [-8.23, 31.315, 14, 3],
                      [-26.63, 30.33, 10, 2],
                      [-38.09, 27.15, 12, 2],
                      [-33.83, 33.422, 14, 3],
                      [-22.4, 30.4, 12, 6],
                      [-16, 31.7, 8, 0],
                      [-6.3, 25.4, 12, 1],
                      [0.3, 27.3, 10, 2],
                      [11.3, 17.4, 8, 0],
                      [19.1, 15.2, 13, 6],
                      [29.5, 15, 12, 3],
                  ];

        for (const [x, z, h, k] of planting) {
            tree(x, z, h, k);
        }

        const borders =
            id === 59
                ? [
                      [-116, 58.4, -108.9, 58.41],
                      [-72.32, 41.41, -63.23, 37.76],
                      [-65.62, 46.83, -60.45, 44.967],
                      [-55.73, 37.19, -49.01, 37.656],
                      [-30.813, 24.69, -19.728, 25.486],
                      [14.78, 12.549, 22.731, 12.55],
                  ]
                : [
                      [-116.734, 56.59, -106.723, 56.591],
                      [-64.164, 41.24, -60.996, 41.257],
                      [-43.124, 34.927, -35.929, 32.316],
                      [-27.09, 28.109, -16.107, 26.01],
                      [17.114, 13.346, 26.781, 13.346],
                  ];

        for (const [j, [x, z, u, v]] of borders.entries()) {
            hedge(f, x, z, u, v, 0.889 + j * 0.057, 11);

            for (let i = 0; i < 4; i++) {
                const d = (i + 0.5) * 0.25;

                plantedBed(
                    x + (u - x) * d,
                    z + (v - z) * d + 0.413,
                    0.966 + ((i * j) % 3) * 0.153,
                    (j + i) % 2 ? 1 : 3,
                );
            }
        }
    }

    const bays = [
        [14.03, '1011'],
        [38.251, '110'],
        [62.14, '011'],
        [82.68, '11101'],
        [108.04, '1011'],
        [129.48, '1101'],
        [158.78, '11011'],
        [200.877, '1110'],
        [221.826, '101'],
        [242.548, '110'],
        [269.45, '11011'],
        [290.36, '11101'],
        [316.45, '1101'],
        [333.339, '10'],
        [363.96, '10101'],
    ];

    for (const [d, mask] of bays) {
        const p = road.at(d, -6.022);
        const row = frame(p.x, p.z, p.a - PI * 0.5);

        pad(
            row,
            0,
            0,
            0,
            [...mask].map(k => k === '1'),
            2.712,
        );

        entry(1228, -1, d - mask.length * 1.418, d + mask.length * 1.418);
    }

    // minor paths between the two through drives
    const {f, tree} = estate(59, PI);

    for (const [x, z, u, v] of [
        [-138, 78, -119.287, 98.583],
        [-117, 78, -107.904, 94.678],
        [-91, 69, -79, 105],
        [-65, 60, -66, 82],
        [-39, 50, -25.479, 80.421],
        [-21, 44, -6, 72],
        [9, 39, 14, 45],
        [35, 26, 29, 39],
    ]) {
        path(f, x, z, u, v, 1.725, 2);

        for (let i = 0; i < 6; i++) {
            tree(
                x + ((u - x) * i) / 6 + 3.096,
                z + ((v - z) * i) / 6,
                7.96 + 1.366 * (i % 4),
                [0, 6, 2, 1][i % 4],
            );
        }
    }
};
