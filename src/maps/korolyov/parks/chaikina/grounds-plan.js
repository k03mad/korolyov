import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    chaikinaOrigin,
    chaikinaPlazaCenter,
    chaikinaAlleys,
    chaikinaSeats,
    chaikinaPathLamps,
    chaikinaPlazaArcs,
    chaikinaFitnessPosition,
    chaikinaPlaygroundPosition,
    chaikinaSignPosition,
    school20RunningTrack,
    chaikinaPlayAreas,
    school20WestGate,
    school20EastGate,
    chaikinaWarningSigns,
    chaikinaYardLamps,
    school20HallBridge,
} from './layout.js';

const {PI} = Math;
const villas = [6006, 6094, 6103, 6112, 6113, 6166, 6243];

const cottages = [
    6014, 6069, 6070, 6071, 6072, 6095, 6098, 6099, 6108, 6109, 6110, 6164, 6216, 6234, 6236, 6237,
];

const utility = [
    6089, 6090, 6096, 6097, 6100, 6101, 6102, 6111, 6115, 6158, 6160, 6161, 6165, 6174, 6210, 6211,
    6215, 6217, 6226, 6233, 6235,
];

export const chaikinaBuildingSpecs = [
    [5379, [7, 3, 12.967]],
    [5987, [7, 4, 15.151]],
    [6010, [2, 2, 8.94]],
    [6011, [1, 1, 4.379]],
    ...villas.map(id => [id, [2, 2, 8.771]]),
    ...cottages.map(id => [id, [2, 1, 5.657]]),
    ...utility.map(id => [id, [1, 1, 3.015]]),
];

const covered = new Set(chaikinaBuildingSpecs.map(v => v[0]));
const off = (p, x, z) => [x - p[0], z - p[1]];

const privateYards = (sheet, bed, tree, rand) => {
    const gray = 0x91_99_99;
    const cedar = 0x79_3d_2b;
    const pine = 0x25_53_41;
    const bark = 0x5c_42_36;

    sheet(
        [
            [42.334, 60.833],
            [67.676, 60.927],
            [66.699, 82.543],
        ],
        gray,
    );

    sheet(
        [
            [66.699, 82.543],
            [66.161, 104.579],
        ],
        pine,
    );

    sheet(
        [
            [66.136, 112.654],
            [65.281, 151.545],
            [46.737, 156.752],
        ],
        bark,
    );

    sheet(
        [
            [41.191, 64.888],
            [37.206, 132.229],
            [41.589, 156.314],
        ],
        pine,
    );

    for (const [x, z, u, v, c] of [
        [74.961, -103.345, 73.414, -74.276, pine],
        [73.415, -74.224, 75.277, -48.435, gray],
        [76.686, -32.295, 78.673, -1.073, pine],
        [78.673, -1.073, 81.511, 25.713, cedar],
        [81.511, 25.713, 82.794, 44.501, cedar],
        [82.009, 59.978, 81.155, 84.593, pine],
        [81.155, 84.596, 80.616, 110.396, gray],
        [80.616, 110.396, 78.112, 154.392, bark],
        [82.861, -103.703, 135.271, -100.229, pine],
        [135.258, -100.207, 200.329, -94.886, bark],
        [78.624, -120.064, 134.553, -116.039, gray],
        [134.553, -116.039, 204.487, -110.538, pine],
        [76.556, -47.031, 135.26, -52.319, cedar],
        [135.26, -52.319, 199.353, -56.491, pine],
        [77.593, -32.22, 123.362, -35.769, gray],
        [123.362, -35.769, 201.741, -43.129, bark],
        [82.794, 44.501, 153.603, 48.416, pine],
        [153.603, 48.416, 213.129, 51.679, gray],
        [82.009, 59.978, 125.715, 61.937, cedar],
        [125.715, 61.937, 210.498, 65.747, bark],
    ]) {
        sheet(
            [
                [x, z],
                [u, v],
            ],
            c,
        );

        const n = Math.floor(Math.hypot(u - x, v - z) / 2.77);

        for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n;
            const a = x + t * (u - x);
            const b = z + t * (v - z);

            if (i % 6 === 0) {
                tree(a + 1.276, b + 2.268, 7.192 + rand() * 6.244, i % 12 === 0 ? 6 : 0, true);
            }

            if (i % 4 || rand() > 0.7) {
                bed(a + 0.91, b + 0.68, 1.012 + rand() * 0.638, 0);
            }
        }
    }
};

const gap = (x, z) => {
    const [u, v] = off(chaikinaPlazaCenter, x, z);

    return (
        u * u + v * v < 88.29 ||
        (Math.abs(x + 12) < 14.361 && Math.abs(z + 20.38) < 8.153) ||
        (Math.abs(x + 1.6) < 12.974 && Math.abs(z - 22.821) < 8.639)
    );
};

const point = (a, r) => [r * Math.cos((a * PI) / 20), r * Math.sin((a * PI) / 20)];

export const prepareChaikinaGrounds = (cityData, helpers) => {
    const {estate, frame, block, glow, tiles, path, pad} = helpers;
    const {f, tree, plantedBed, railing, bench} = estate(chaikinaOrigin);
    const walk = createPromenadeLayout(cityData, 493_223);
    const rand = random(384_172);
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

    const screen = (rows, tint = 0x35_40_46, h = 1.932, style = 13) => {
        for (let i = 1; i < rows.length; i++) {
            railing(...rows[i - 1], ...rows[i], tint, h, style);
        }
    };

    const sheet = (row, color, h = 1.993) => screen(row, color, h, 17);
    cityData.chaikaHomes = covered;
    const circle = at(chaikinaPlazaCenter);
    // the entrance has a narrow row of bays facing the fence of birches
    pad(f, 51.754, -43.581, -2.974, [true, true, false, true, true], 2.837);
    patch(f, 39.713, -50.027, 57.229, -41.036, 'asphalt', -0.033);

    for (let i = 0; i < 40; i++) {
        tiles(
            circle,
            [point(i, 0.48), point(i, 7.811), point(i + 1, 7.811), point(i + 1, 0.48)],
            2,
            -0.024,
        );
    }

    patch(circle, -0.517, -0.519, 0.518, 0.521, 2, -0.011);

    for (const [x, z, a] of chaikinaPathLamps) {
        block(f, x, z, 0.144, 0.144, 4.257, 'rail');
        glow(f, x - Math.sin(a) * 0.844, z + Math.cos(a) * 0.844, 4.132, 0xff_ef_cd);
    }

    for (const q of chaikinaSeats) {
        const g = at(q);
        patch(g, -1.338, -0.611, 1.966, 1.262);
        block(g, 0, 0, 2.158, 0.623, 0.911, 'rail');
        block(g, 1.543, 0.008, 0.446, 0.423, 0.712, 'rail');
    }

    for (const q of chaikinaPlazaArcs) {
        block(at(q), 0, 0, 1.163, 0.632, 0.496, 'rail');
    }

    for (const q of chaikinaWarningSigns) {
        block(at(q), 0, 0, 0.118, 0.121, 3.126, 'rail');
    }

    block(at(chaikinaSignPosition), 0, 0, 0.941, 0.116, 2.183, 'rail');

    for (const [j, lane] of chaikinaAlleys.entries()) {
        if (j >= 5) {
            break;
        }

        for (let i = 1; i < lane.length; i++) {
            const [x, z] = lane[i - 1],
                [u, v] = lane[i];

            const len = Math.hypot(u - x, v - z);

            if (len > 32) {
                walk(f, x, z, u, v, len > 68 ? 2 : 1);
            }
        }
    }

    patch(at(chaikinaPlaygroundPosition), -12.338, -6.219, 10.578, 5.644, 'earth', -0.027);
    patch(at(chaikinaFitnessPosition), -9.723, -6.098, 10.997, 6.391, 'earth', -0.027);

    for (const x of [-10.22, -7.984, -5.748]) {
        block(at(chaikinaPlaygroundPosition), x, 0.36, 0.226, 0.221, 3.078);
    }

    for (const [x, z] of [
        [4.997, -1.472],
        [8.225, -1.472],
        [4.997, 1.758],
        [8.225, 1.758],
    ]) {
        block(at(chaikinaPlaygroundPosition), x, z, 0.206, 0.203, 2.433);
    }

    for (const x of [-6.396, -4.664, -2.932]) {
        for (const z of [-2.471, -0.267]) {
            block(at(chaikinaFitnessPosition), x, z, 0.162, 0.178, 2.27);
        }
    }

    for (const [x, z] of [
        [3.769, 1.44],
        [5.2, 1.44],
        [6.631, 1.44],
        [8.062, 1.44],
    ]) {
        block(at(chaikinaFitnessPosition), x, z, 0.186, 0.176, 2.48);
    }

    cityData.chaikaLawn = (x, z) => x > 225 && x < 373 && z > -781 && z < -477;

    cityData.chaikaClearing = (x, z, planted) => {
        if (!cityData.chaikaLawn(x, z)) {
            return false;
        }

        const u = x - f.x,
            v = z - f.z;

        if (v < 51) {
            return !planted || gap(u, v);
        }

        return !planted && ((v < 169 && u < 35) || (v >= 169 && u < 84 && v < 260));
    };

    const grove = [];

    for (let i = 0; i < 728; i++) {
        const x = -61 + rand() * 127,
            z = -37.23 + rand() * 81;

        if (x < -61.644 - z * 0.084 || x > 61 + z * 0.074 || gap(x, z)) {
            continue;
        }

        const [u, v] = f.at(x, z);

        if (cityData.foot(u, v, 1.139) || cityData.street(u, v, 1.375)) {
            continue;
        }

        if (grove.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 16.656)) {
            continue;
        }

        grove.push([x, z]);
        let type;

        if (i % 7 < 3) {
            type = 6;
        } else {
            type = i % 9 === 6 ? 5 : 0;
        }

        tree(x, z, 10.623 + rand() * 8.69, type, true);

        if (i % 3 === 0) {
            plantedBed(x - 0.25, z + 0.609, 1.127 + 0.775 * rand(), 0);
        }
    }

    for (let i = 0; i < 37; i++) {
        const z = -28.191 + 1.849 * i;

        if (i % 11 > 3) {
            plantedBed(63.933 + 0.07 * z, z, 0.938 + rand() * 0.522, i % 7 ? 0 : 2);
        }
    }

    for (let i = 0; i < 43; i++) {
        plantedBed(-56.721 + 2.663 * i, 43.861 + 0.007 * i, 1.121 + rand() * 0.183, 0);
    }

    // school 20, from the wicket at the portico to the new wing on Gvardeyskaya
    cityData.replacedFences.add(552);

    screen([
        [-57.207, 116.083],
        [-53.39, 62.77],
        [36.58, 65.8],
        [32.4, 163.44],
        [58.46, 164.91],
        [77.048, 195.103],
    ]);

    screen([
        [80.745, 201.337],
        [84.52, 206.51],
        [9.03, 257.67],
        [-68, 253.61],
        [-57.716, 122.442],
    ]);

    for (const gate of [school20WestGate, school20EastGate]) {
        const g = at(gate);
        block(g, 0, 0, 7.031, 0.113, 2.281, 'rail');
        patch(g, -3.491, -6.279, 3.561, 6.318, 'asphalt');
        glow(g, -2.178, 0.131, 2.32, 0xff_da_bd);
    }

    tiles(
        f,
        [
            [-67.221, 116.436],
            [-45.016, 117.966],
            [-45.331, 122.406],
            [-67.032, 121.003],
        ],
        'asphalt',
    );

    path(f, -56.27, 119.21, 3.473, 124.144, 7.328, 1);
    path(f, 1.032, 110.74, -4.667, 180.357, 5.413, 1);
    path(f, -4.736, 180.332, -49.135, 211.168, 5.363, 1);
    path(f, -49.135, 211.168, -34.24, 237.786, 4.367, 1);
    path(f, -34.24, 237.786, 14.052, 208.161, 4.454, 1);
    path(f, 14.052, 208.161, 56.899, 211.594, 4.36, 1);
    path(f, 56.899, 211.594, 74.897, 200.802, 4.482, 1);
    path(f, 57.27, 211.879, 60.679, 177.918, 4.367, 2);
    path(f, 60.672, 177.911, 55.757, 169.718, 4.033, 2);
    path(f, 55.757, 169.718, 31.729, 168.643, 4.227, 2);
    path(f, 31.729, 168.643, 23.794, 161.953, 4.227, 2);
    path(f, 23.794, 161.953, -1.615, 159.756, 4.227, 2);

    tiles(
        f,
        [
            [-52.42, 104.829],
            [7.28, 109.823],
            [4.692, 127.328],
            [-53.492, 122.438],
        ],
        2,
        -0.023,
    );

    tiles(
        f,
        [
            [-1.423, 183.475],
            [-44.75, 211.373],
            [-41.591, 217.511],
            [3.307, 188.878],
        ],
        false,
        -0.021,
    );

    for (const [x, z] of chaikinaYardLamps) {
        block(f, x, z, 0.154, 0.156, 5.234, 'rail');
        glow(f, x, z + 0.642, 5.109, 0xff_eb_cc);
    }

    const porch = at([-30.391, 115.978, 0.084]);

    for (const x of [-8.724, -2.908, 2.908, 8.724]) {
        for (const z of [-5.237, 0]) {
            block(porch, x, z, 0.59, 0.614, 5.835);
        }
    }

    for (const x of [-2.149, 2.149]) {
        for (const z of [-5.618, 5.618]) {
            block(at(school20HallBridge), x, z, 0.511, 0.538, 3.736);
        }
    }

    tree(1.534, 115.687, 12.968, 4, true);
    tree(0.017, 122.887, 9.816, 4, true);

    for (let i = 0; i < 10; i++) {
        plantedBed(-1.51 - 0.391 * i, 138.16 + i * 4.716, 0.89, 2);
    }

    for (const [x, z] of [
        [48, 227.236],
        [35.976, 235.477],
        [20.297, 244.927],
        [-0.454, 254.272],
        [-39.184, 238.008],
        [-53.817, 134.228],
    ]) {
        bench(x, z, 2.56);
    }

    for (const [x, z] of [
        [-60.637, 214.629],
        [-58.562, 195.257],
        [-59.249, 162.54],
        [26.359, 107.57],
        [29.21, 126.332],
        [30.574, 135.36],
        [28.681, 153.412],
    ]) {
        tree(x, z, 8.16 + 3.356 * rand(), 0, true);
    }

    glow(f, -31.248, 111.541, 3.926, 0xff_eb_cc);

    for (const x of [-52.138, -46.428, -18.478, -13.569]) {
        bench(x, 115.914 + x * 0.083, 0.084);
    }

    for (const q of chaikinaPlayAreas) {
        const g = at(q);
        patch(g, -10.709, -5.376, 10.221, 7.934, 4, -0.038);
        block(g, 0, 0.41, 4.03, 2.92, 2.323);
    }

    walk(f, -49.549, 119.923, -5.108, 123.645, 2);
    walk(f, -1.21, 128.119, -5.04, 176.33, 1);
    walk(f, -30.142, 235.14, 12.449, 209.292, 1);
    const sports = at(school20RunningTrack);

    for (const s of [-1, 1]) {
        block(sports, -10.092, s * 21.201, 3.468, 1.359, 2.157, 'rail');
        block(sports, 4.201, s * 12.674, 0.179, 0.156, 3.284, 'rail');
    }

    for (const [x, z] of [
        [-51.921, 79.591],
        [-53, 91.627],
        [-34.221, 66.581],
        [-23.785, 67.851],
        [-11.52, 68.191],
        [29.461, 74.267],
        [30.688, 85.122],
        [29.799, 99.858],
        [30.336, 119.417],
        [26.54, 135.173],
        [28.936, 146.112],
        [-55.73, 127.151],
        [-56.92, 142.54],
        [-60.611, 183.115],
        [-58.883, 199.435],
        [-60.281, 219.638],
        [-52.523, 221.746],
        [-60.393, 241.667],
        [-28.319, 250.978],
        [2.217, 252.529],
        [41.153, 230.239],
        [64.561, 215.915],
    ]) {
        tree(x, z, 11.042 + rand() * 5.629, rand() > 0.42 ? 0 : 6, true);
    }

    block(f, 59.078, 88.714, 9.071, 8.979, 9.181, 'wall', 0.063);
    block(f, 57.639, 78.923, 7.192, 5.997, 4.58, 'wall', 0.117);
    block(f, 62.871, 108.629, 7.879, 6.522, 3.937, 'wall', -1.557);
    patch(f, 65.834, 104.815, 69.741, 112.536, 'asphalt');
    privateYards(sheet, plantedBed, tree, rand);
};
