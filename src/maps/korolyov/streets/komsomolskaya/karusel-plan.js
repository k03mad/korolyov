import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const karuselShelters = [2635, 2636, 2637, 2638];
export const karuselGate = [-32.554, -86.561];
export const karuselSquare = [-23.263, -23.669];

export const karuselPlay = [
    ['slide', -9.314, -31.718, 5.271, 2.214, -0.068],
    ['train', -16.563, -62.963, 2.814, 1.416, 0.11],
    ['hut', -3.317, -33.822, 2.148, 2.173, 0.132],
    ['swings', -14.583, -45.333, 3.985, 2.147, 0.06],
    ['slide', -15.31, -55.224, 4.914, 2.241, 3.189],
    ['hut', -19.327, -74.256, 2.151, 2.174, -0.28],
    ['swings', -12.107, -71.146, 3.942, 2.11, -0.36],
    ['train', 5.911, -34.161, 2.847, 1.426, 0.33],
    ['sandbox', -14.886, -37.666, 3.161, 3.171, 0],
    ['sandbox', -5.786, -51.764, 3.177, 3.186, -0.38],
];

export const karuselLamps = [
    [-26.499, -77.991],
    [-24.209, -59.214],
    [-20.772, -38.397],
    [-14.279, -16.421],
    [14.117, -19.786],
    [12.255, 15.283],
    [-12.17, 16.138],
];

export const karuselLoop = [
    [-32.554, -86.561],
    [-30.552, -70.445],
    [-23.263, -23.669],
    [-17.334, 14.611],
    [-16.117, 17.963],
    [-13.06, 19.24],
    [16.321, 18.963],
    [19.967, 17.258],
    [22.182, 13.079],
    [22.481, -5.267],
    [19.441, -18.095],
    [16.661, -22.373],
    [13.991, -23.669],
    [-23.263, -23.669],
];

const preparePaths = (cityData, {path, kerb, tiles, apron, entry, frame}, f) => {
    const lane = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    const walk = createPromenadeLayout(cityData, 97_844);
    const road = cityData.plan.roads[811];
    const gate = road.at(100.471);
    const street = frame(gate.x, gate.z, gate.a);
    entry(811, 1, 96.872, 104.46);
    entry(811, 1, 109.845, 126.497);
    lane(-35.412, -91.341, -29.336, -86.372);
    apron(street, -8.053, -26.014, -2.083, -9.327, -0.02, cityData.plantingCover);
    path(f, -109.87, -91.434, -58.162, -88.344, 1.621);
    path(f, -58.162, -88.344, -36.513, -88.362, 1.661);
    path(f, -29.466, -88.381, -25.038, -88.391, 1.689);
    path(f, -9.284, -92.618, -2.413, -90.832, 1.639, 1);
    path(f, -2.413, -90.832, 18.172, -97.016, 1.382, 1);
    path(f, 18.172, -97.016, 36.917, -103.959, 1.264, 1);
    path(f, -23.221, -80.126, -28.343, -80.269, 1.3);
    path(f, -28.343, -80.269, -28.94, -83.947, 1.311);
    path(f, -28.94, -83.947, -28.94, -88.381, 1.279);
    path(f, -109.87, -91.434, -113.326, -92.613, 1.632);
    path(f, -113.326, -92.613, -121.006, -92.019, 1.672);

    // the children's circuit is asphalt with an adjacent brick walk on the playground side
    const left = [],
        pavement = [],
        right = [];

    for (const [i, [x, z]] of karuselLoop.entries()) {
        const [u, v] = karuselLoop[Math.max(i - 1, 0)];
        const [a, b] = karuselLoop[Math.min(i + 1, karuselLoop.length - 1)];
        const len = Math.hypot(a - u, b - v);
        const point = r => [x + ((b - v) * r) / len, z - ((a - u) * r) / len];
        left.push(point(2.612));
        right.push(point(-2.613));
        pavement.push(point(4.034));

        if (i > 0) {
            tiles(f, [left[i - 1], left[i], right[i], right[i - 1]], 'asphalt', -0.029);

            if (i < 3) {
                tiles(f, [pavement[i - 1], pavement[i], left[i], left[i - 1]], 3, -0.011);
            }
        }
    }

    tiles(
        f,
        [
            [-20.578, -27.915],
            [14.844, -27.915],
            [14.844, -26.223],
            [-20.578, -26.223],
        ],
        3,
        -0.011,
    );

    const [x, z] = karuselSquare;
    lane(x - 3.075, z - 4.137, x + 3.475, z + 4.255);
    lane(-16.94, -19.251, 16.92, -14.297);
    lane(-25.144, 14.74, -11.627, 22.047);
    lane(-9.516, 14.417, 10.407, 19.528);
    lane(21.026, 9.512, 31.617, 17.736);
    lane(9.982, 15.018, 18.71, 19.057);
    lane(-9.401, -1.03, -7.167, 16.949);
    lane(7.127, -0.144, 9.647, 15.828);
    kerb(f, right.slice(0, 7), 0.135);

    path(f, -19.45, -26.882, -17.924, -39.55, 1.292);
    path(f, -17.929, -39.548, -18.134, -51.979, 1.293);
    path(f, -18.134, -51.979, -21.664, -62.164, 1.288);
    path(f, -21.664, -62.164, -23.221, -80.126, 1.296);
    path(f, -17.983, -49.671, -8.679, -49.617, 1.268);
    path(f, -11.716, -49.593, -11.229, -45.226, 1.317);
    path(f, -17.9, -41.142, -9.195, -41.099, 1.211);
    path(f, 1.25, -26.816, 1.352, -36.191, 1.272);
    path(f, 10.861, -26.914, 10.642, -35.838, 1.246);
    walk(f, -2.191, -27.102, 13.731, -27.102, 2);
    walk(f, -24.94, -57.447, -28.64, -80.168, 1);
};

export const placeKaruselCars = (cityData, park, frame) => {
    const b = cityData.architecture[2632];
    const f = frame(b.x, b.z, b.a);

    for (let i = 0; i < 6; i++) {
        park(
            ...f.at(-22.513 + 2.691 * i, -86.276 + i * 0.014),
            f.a + 0.029 * Math.cos(i) + (i % 3 ? 0 : Math.PI),
            false,
            -0.021,
            true,
        );
    }
};

const plantYard = ({tree, plantedBed, bench}) => {
    for (let i = 0; i < 22; i++) {
        const z = -81.569 + i * 4.662;
        const x = -35.968 + i * 0.691;
        tree(x, z, 3.181 + 1.689 * Math.sin(i * 0.456), 4);
        plantedBed(x + 0.206, z + 1.854, 1.215 + Math.sin(i) * 0.314, 2, 2.553);
    }

    for (let i = 0; i < 10; i++) {
        const u = -25.468 + 2.285 * i;
        plantedBed(u, -80.551, 1.375, 2, 2.066);
        plantedBed(-25.669 + i * 0.732, -73.325 + i * 4.516, 0.853 + 0.266 * Math.cos(i), 2, 1.733);
    }

    for (const x of [-14.951, -12.664, -10.217, 9.771, 11.923, 14.001]) {
        plantedBed(x, -19.894, 0.865 + 0.153 * Math.cos(x), 2, 1.327);
    }

    for (let i = 0; i < 14; i++) {
        const x = 1.579 + 2.134 * i;
        const z = -75.531 + i * 5.358;
        tree(x, z, 13.625 + Math.cos(i) * 3.916, i % 4 === 0 ? 6 : 0);
        tree(x + 4.578, z + 2.51, 15.703 + Math.cos(i) * 2.437, 0);
        plantedBed(x - 2.014, z + 1.733, 1.228, 2, 2.242);
    }

    for (let i = 0; i < 13; i++) {
        const x = -103.914 + 7.396 * i;

        tree(
            x,
            -102.065 + 2.127 * Math.sin(i * 2.731),
            13.182 + 4.184 * Math.cos(i),
            i % 3 === 0 ? 6 : 0,
        );

        if (i % 2 !== 0) {
            tree(x + 3.412, -109.336, 13.711 + Math.cos(i) * 3.45, 0);
        }

        plantedBed(x - 1.071, -99.171, 1.863, 2, 3.671);
    }

    for (const [x, z] of [
        [-12.367, -27.894],
        [6.882, -27.914],
        [-10.817, -54.102],
        [-15.673, -48.011],
    ]) {
        bench(x, z, Math.PI);
    }
};

export const prepareKaruselGrounds = (cityData, helpers) => {
    const {estate, block, glow, apron} = helpers;
    const yard = estate(2632);
    const {f, railing} = yard;
    preparePaths(cityData, helpers, f);
    plantYard(yard);

    const [x, z] = karuselGate;
    const rail = (u, v, a, b) => railing(u, v, a, b, 0x23_5a_72, 1.853, 13);
    rail(x - 2.751, z, -44.856, -86.559);
    rail(x + 4.481, z, -23.934, -86.476);
    rail(-23.934, -86.476, -23.898, -82.851);
    rail(-23.898, -82.851, -15.473, -82.801);
    rail(-15.473, -82.801, -4.918, -74.149);
    rail(-4.918, -74.149, 22.209, -22.071);
    rail(22.209, -22.071, 33.591, 6.818);
    rail(33.591, 6.818, 33.546, 25.846);
    rail(33.546, 25.846, -27.667, 28.362);
    block(f, x, z, 5.514, 0.116, 2.014, 'rail');

    for (const dx of [-2.749, 2.749, 4.464]) {
        block(f, x + dx, z, 0.165, 0.141, 2.141, 'rail');
    }

    for (const [u, v] of karuselLamps) {
        block(f, u, v, 0.139, 0.132, 5.672, 'rail');
        glow(f, u, v, 5.392);
    }

    for (const [, u, v, w, l, a] of karuselPlay) {
        block(f, u, v, w, l, 1.185, 'rail', a);
    }

    block(f, 0, -15.931, 9.179, 2.774, 0.957);
    block(f, 0, -17.991, 5.611, 1.333, 0.688);
    block(f, -5.241, -16.469, 1.673, 2.413, 0.712);
    block(f, 6.44, -17.462, 3.713, 1.329, 0.616);

    for (const u of [-2.664, 2.664]) {
        glow(f, u, -15.542, 3.434);
    }

    for (const [u, v] of [
        [3.977, 15.502],
        [-3.224, 15.513],
    ]) {
        block(f, u, v, 2.134, 1.816, 0.812);
    }

    for (const id of karuselShelters) {
        const b = cityData.architecture[id];
        const e = estate(id, b.a > 2 || b.a < -2 ? Math.PI : 0);

        const l = b.l * 0.5,
            w = b.w * 0.5;

        apron(e.f, -w, -l, w, l, -0.018, cityData.plantingCover);
        block(e.f, 0, -l + 0.092, b.w, 0.144, 1.708, 'rail');

        for (const s of [-1, 1]) {
            block(e.f, s * (w - 0.094), 0, 0.136, b.l, 1.72, 'rail');
        }

        block(e.f, 0, -l + 0.492, b.w - 0.631, 0.455, 0.481, 'rail');
    }
};
