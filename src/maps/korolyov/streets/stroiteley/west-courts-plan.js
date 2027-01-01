export const westCourtOrigin = [-436.4894, -586.0949, 0.075777];

// объезд огибает торец дома 3 и выходит между домом и парковкой
export const alignStroiteleyExit = links => {
    const exit = [-5503, -5505];
    const bend = [-5483, -5776];
    links[2222][5].splice(6, 2, ...exit);
    links[2151][5] = [...exit, -5488, -5732, ...bend];
    links[2163][5] = [-5039, -6736, -5122, -5934, -5159, -5845, -5446, -5836, ...bend];
    links[2163][6] = [0, 4];
};

export const westFlats = [
    [5604, 4],
    [5605, 4],
    [5606, 3],
];

export const addWestSubstation = add =>
    add({
        origin: [-560.66, -593.1, westCourtOrigin[2]],
        loop: [
            [-4.293, -3.258],
            [4.293, -3.258],
            [4.293, 3.258],
            [-4.293, 3.258],
        ],
        height: 3.817,
        kind: 7,
    });

export const binShelter = {x: -72.18, z: -95.46, w: 5.519, l: 3.455, a: 0.158};

const prepareFrontGardens = (cityData, {estate, block, path, glow}) => {
    for (const [id, n] of westFlats) {
        const {f, tree, plantedBed, railing} = estate(id);
        const {w, l} = cityData.architecture[id];
        const wall = l / 2;
        const facingWest = id === 5604;
        const facingEast = id === 5605;

        for (let i = 0; i < n; i++) {
            const x = ((i + 0.5) / n - 0.5) * w;
            block(f, x, wall + 0.769, 2.218, 1.548, 2.566);
            glow(f, x, wall + 0.63, 2.548, 0xff_e8_c4);
            let end = [18.516, 13.839, 11.488][i];

            if (facingEast) {
                end = 27.711 + i * 0.324;

                for (const side of [-1, 1]) {
                    const u = x + side * 1.325;
                    railing(u, wall + 3.457, u, end - 1.144, 0x52_83_71, 0.523, 15);
                }
            } else if (facingWest) {
                end = 13.874 + i * 0.342;
            }

            path(f, x, wall + 1.709, x, end, 2.156, 'asphalt');

            for (const side of [-1, 1]) {
                const u = x + side * 2.087;
                plantedBed(u, wall + 2.356, 1.304);
                plantedBed(u + side * 1.608, wall + 2.953, 1.562);
                plantedBed(u + side * 3.097, wall + 2.476, 1.287);

                if (facingEast) {
                    for (let k = 0; k < 8; k++) {
                        plantedBed(
                            u + side * 0.371 * Math.cos(k),
                            wall + 5.312 + k * 1.927,
                            1.137 + 0.312 * Math.sin(i + k),
                        );
                    }

                    tree(x + side * 5.404, wall + 5.973 + Math.cos(i + x), 11.35, 0, true);

                    tree(
                        x + side * 3.685,
                        wall + 14.43 + Math.cos(i + side),
                        12.374,
                        side > 0 ? 2 : 0,
                        true,
                    );
                }
            }

            tree(
                x - 5.839,
                wall + (facingWest ? 2.283 : 3.92) + Math.cos(i) * 0.46,
                12.41 + i * 0.63,
                i % 2 ? 0 : 2,
                true,
            );

            if (facingWest) {
                tree(x + 4.582, wall + 2.537, 10.566, 0, true);
            }
        }

        for (let j = 0; j < n * 3; j++) {
            const x = w * ((j + 0.5) / (n * 3) - 0.5);
            const z = -wall - 2.952 + Math.cos(j * 2.234) * 0.921;
            plantedBed(x, z + 0.604, 1.339 + 0.475 * Math.sin(j));
            plantedBed(x + 1.709, z + 0.388, 1.123);

            tree(
                x + Math.sin(j) * 1.325,
                z,
                12.514 + Math.sin(x) * 2.448,
                j % 3 === 0 ? 2 : 0,
                true,
            );
        }
    }
};

const prepareWestParking = (cityData, {estate, kerb, apron, entry}, f) => {
    const {tree, plantedBed} = estate(f);
    const cover = cityData.plantingCover;
    // между торцом дома 3 и подстанцией два кармана с общим въездом
    apron(f, -135.622, 8.472, -114.036, 34.682, -0.024, cover);
    apron(f, -114.078, 21.252, -110.113, 31.137, -0.024, cover);
    apron(f, -115.625, 3.376, -108.043, 17.332, -0.024, cover);
    entry(2151, -1, 12.682, 22.823);

    kerb(
        f,
        [
            [-112.722, 31.137],
            [-113.637, 31.773],
            [-114.018, 33.884],
            [-114.953, 34.682],
            [-134.611, 34.682],
            [-135.622, 33.642],
            [-135.622, 9.531],
            [-134.426, 8.472],
            [-115.638, 8.472],
        ],
        -0.19,
    );

    kerb(
        f,
        [
            [-113.026, 21.252],
            [-114.212, 20.763],
            [-114.182, 18.103],
        ],
        -0.19,
    );

    tree(-114.656, 20.545, 8.82, 0, true);
    plantedBed(-114.61, 20.441, 1.261);
    plantedBed(-114.42, 19.1, 0.99);
    tree(-107.641, 21.182, 12.934, 2, true);

    for (let i = 0; i < 8; i++) {
        const z = 8.846 + i * 3.567;
        plantedBed(-136.878, z, 2.152);
        plantedBed(-138.172, z + 1.297, 1.545);

        if (i % 2 === 0) {
            tree(
                -137.394 + 0.548 * Math.cos(i),
                z + 1.831 + 1.317 * Math.sin(i),
                11.78 + 2.933 * Math.cos(i),
                i === 4 ? 2 : 0,
                true,
            );
        }
    }

    for (let i = 0; i < 5; i++) {
        plantedBed(-107.617, 17.948 + i * 3.285, 1.785);
    }
};

const prepareNorthTurn = (cityData, {apron, block, estate, kerb, entry}, f) => {
    const cover = cityData.plantingCover;
    const {tree, plantedBed} = estate(f);
    const {x, z, w, l, a: angle} = binShelter;
    block(f, x, z, w, l, 2.762, 'wall', angle);
    apron(f, -75.99, -111.672, -61.793, -83.681, -0.024, cover);
    apron(f, -79.537, -99.264, -75.91, -85.473, -0.024, cover);
    apron(f, -66.062, -80.547, -58.838, -74.18, -0.024, cover);
    entry(2252, 1, 305.629, 316.7);
    entry(2252, -1, 301.886, 308.824);

    kerb(
        f,
        [
            [-80.243, -85.917],
            [-79.537, -87.926],
            [-79.537, -99.264],
            [-75.99, -101.031],
            [-75.99, -111.439],
        ],
        -0.192,
    );

    for (let i = 0; i < 5; i++) {
        tree(-81.579 + Math.cos(i), -85.379 - i * 5.95, 12.386 + i * 0.655, i % 2 ? 0 : 2, true);
        plantedBed(-81.453, -87.981 - i * 5.414, 2.573);
    }
};

export const yardEntry = [-107.467, 33.947];

export const westSigns = [
    [-116.966, 38.347, -Math.PI / 2, 'parkingEnd'],
    [-115.942, 49.691, Math.PI / 2, 'school40'],
];

export const serviceGate = [-69.759, -111.67];

export const prepareWestCourts = (cityData, helpers) => {
    const {estate, frame, path, apron, kerb, block} = helpers;
    const f = frame(...westCourtOrigin);
    const {tree, plantedBed} = estate(f);
    const cover = cityData.plantingCover;
    cityData.plan.roads[2163].vergeCover = cover;
    prepareFrontGardens(cityData, helpers);
    prepareWestParking(cityData, helpers, f);
    prepareNorthTurn(cityData, helpers, f);
    block(f, ...yardEntry, 0.128, 0.128, 3.319, 'rail');

    for (const [x, z] of westSigns) {
        block(f, x, z, 0.114, 0.114, 4.14, 'rail');
    }

    block(f, ...serviceGate, 16.498, 0.211, 2.185, 'rail');

    for (let i = 0; i < 6; i++) {
        tree(
            -79.201 + 3.095 * i,
            -116.227 + Math.sin(i),
            11.627 + 2.797 * Math.cos(i),
            i % 2 ? 0 : 2,
            true,
        );

        plantedBed(-79.717 + 2.833 * i, -114.12, 2.427);
    }

    // в глубине двора машины стоят вдоль дома 5, включая расширение у поворота
    apron(f, -73.925, -76.083, -68.481, -38.73, -0.024, cover);
    apron(f, -74.971, -38.742, -69.396, -5.381, -0.024, cover);
    apron(f, -75.644, -2.678, -63.592, 6.412, -0.024, cover);

    kerb(
        f,
        [
            [-71.538, -3.058],
            [-70.546, -2.678],
            [-63.592, -2.678],
            [-63.592, 6.412],
            [-71.679, 6.412],
        ],
        -0.181,
    );

    path(f, -75.083, 7.452, -60.659, 7.452, 2.066, 'asphalt');
    path(f, -60.669, 7.452, -43.117, 7.398, 1.832, 'asphalt');
    path(f, -48.104, 7.401, -48.039, 35.501, 1.917, 'asphalt');
    path(f, -84.769, -79.025, -73.281, -79.059, 1.58, 'dirt');
    path(f, -84.769, -79.025, -84.175, -73.568, 1.574, 'dirt');

    for (let j = 0; j < 12; j++) {
        const z = -74.327 + j * 6.817;
        const x = -79.761 - j * 0.183;

        if (![1, 4, 6, 9].includes(j)) {
            tree(x, z, 11.391 + Math.cos(j) * 2.151, j % 2 ? 0 : 2, true);
            plantedBed(x - 1.411, z, 1.827);
        }
    }

    for (const [x, z] of [
        [-98.632, 0.384],
        [-91.626, 2.563],
        [-83.911, 0.516],
        [-60.028, -1.416],
        [-53.452, 1.24],
        [-53.876, 11.571],
        [-71.939, 12.474],
    ]) {
        tree(x, z, 12.633, 0, true);
        plantedBed(x + 1.169, z, 1.727);
        plantedBed(x - 0.533, z - 1.412, 1.619);
    }

    path(f, -109.478, 36.131, -44.04, 36.734, 1.964, 'asphalt');
    path(f, -138.674, 36.014, -112.082, 36.131, 1.938, 'asphalt');

    for (let j = 0; j < 20; j++) {
        const x = -137.063 + 1.037 * j;

        if (Math.abs(x + 133.114) > 0.778) {
            plantedBed(x, 38.467, 1.152 + 0.145 * Math.cos(j));
        }
    }

    for (let j = 0; j < 55; j++) {
        const x = -106.627 + 1.078 * j;

        if (Math.abs(x + 62.442) > 1.331) {
            plantedBed(x, 38.687 + j * 0.01, 1.091 + 0.093 * Math.cos(j));
        }
    }
};

export const placeWestCars = (park, frame, replaceKerb = false) => {
    const f = frame(...westCourtOrigin);
    const add = (x, z, a, van = false) => park(...f.at(x, z), f.a + a, false, -0.024, true, van);

    if (replaceKerb) {
        add(-69.927, -71.052, 0.012);
        add(-70.849, -40.336, Math.PI + 0.048);
        add(-71.159, -23.511, 0.037);
        return;
    }

    for (const [x, z, a] of [
        [-70.267, -58.999, 0.037],
        [-70.366, -53.779, 3.175],
        [-70.951, -35.113, 0.027],
        [-71.361, -18.518, 0.011],
        [-71.682, -7.495, 3.146],
        [-72.664, 1.446, 0.111],
        [-76.375, -87.433, 1.972],
        [-73.469, -89.747, 2.085],
        [-113.417, 7.128, 3.085],
        [-110.415, 6.057, 0.022],
    ]) {
        add(x, z, a);
    }

    add(-63.134, -77.423, 1.425, true);
    add(-66.085, 2.493, 3.125, true);

    for (let i = 0; i < 5; i++) {
        add(-132.739, 13.159 + i * 3.093, Math.PI / 2 + 0.015 * Math.sin(i));
    }

    for (let i = 0; i < 4; i++) {
        const x = -126.022 + i * 2.903;
        add(x, 31.768, i === 1 ? 3.201 : 0.038);
        add(x, 17.817, i === 0 ? 0.095 : 3.158);
    }

    add(-124.719, 11.583, -1.512);
    add(-117.143, 11.874, 1.731);
};
