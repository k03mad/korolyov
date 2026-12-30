import {random} from '../../../../../core/planar.js';
import {
    createCentralParkFrame,
    centralParkOrigin,
    centralParkReadingAreaPosition,
    centralParkBalloonPosition,
    centralParkPlayFortPosition,
    centralParkOrbitPosition,
    centralParkDrivingTrackPosition,
    centralParkFitnessPosition,
    centralParkStallPositions,
    centralParkSwingPositions,
    centralParkLookoutOffsets,
    centralParkClimbingFrames,
    centralParkLanterns,
} from '../layout.js';

const {PI} = Math,
    sides = [-1, 1];

export const prepareCentralParkEast = (
    cityData,
    {estate, frame, block, glow, hedge, tiles, path},
    walk,
) => {
    const {f, tree, plantedBed, bench} = estate(centralParkOrigin);
    const point = q => createCentralParkFrame(frame, ...q);

    const square = (g, x, z, u, v, k = 2, h = -0.017) =>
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

    const pad = (q, w, l, k = 'asphalt') => {
        const g = point(q);
        square(g, -w, -l, w, l, k);
        return g;
    };

    const link = (x, z, u, v, width = 2.536, n = 0) => {
        path(f, x, z, u, v, width, 2);

        if (n) {
            walk(f, x, z, u, v, n);
        }
    };

    const signal = (g, x, z, w, d, h = 1.264) => block(g, x, z, w, d, h, 'rail');

    for (const [x, z, a] of centralParkLanterns) {
        signal(f, x, z, 0.217, 0.217, 4.87);
        glow(f, x - 0.844 * Math.sin(a), z + 0.844 * Math.cos(a), 4.746, 0xff_d4_89);
    }

    const books = pad(centralParkReadingAreaPosition, 3.669, 26.166, 2);

    for (const [i, z] of centralParkLookoutOffsets.entries()) {
        const s = i % 2 ? -1 : 1;
        signal(books, -s * 0.887, z, 4.052, 3.565, 3.228);
        glow(books, -s * 0.888, z, 2.489);

        for (const j of sides) {
            for (let k = 0; k < 4; k++) {
                const [x, t] = books.at(j * (1.145 + k * 0.739), z + 2.057 * j);
                const [u, v] = f.local(x, t);
                plantedBed(u, v, 0.719, i % 2 ? 1 : 0);
            }
        }
    }

    for (const s of sides) {
        for (let i = 0; i < 5; i++) {
            const [u, v] = books.at(7.115 * s, 23.364 - i * 11.581);
            const [x, z] = f.local(u, v);
            bench(x, z, s * PI * 0.5 - 0.104);

            if (i > 0) {
                tree(x + s * 0.887, z + 3.474, 15.129 + 2.116 * Math.sin(i), 0, true, true);
            }
        }
    }

    walk(books, -5.398, -32.758, -5.36, 33.781, 3);
    walk(books, 5.313, -25.241, 5.312, 31.833, 2);
    const ship = pad(centralParkBalloonPosition, 6.553, 5.852, 4);
    block(ship, 0, 0, 9.694, 5.429, 7.672, 'wall');

    for (let i = 0; i < 12; i++) {
        const t = i * 0.523599;
        const [x, z] = f.local(...ship.at(4.986 * Math.sin(t), 3.347 * Math.cos(t)));
        plantedBed(x, z, 0.953, i % 5 ? 1 : 0);
    }

    glow(ship, -2.16, 1.486, 4.766, 0xff_b5_7e);
    glow(ship, 2.16, 1.486, 4.766, 0xff_ba_7c);
    const town = pad(centralParkPlayFortPosition, 12.445, 10.213);
    signal(town, 0.178, -0.349, 9.794, 8.209, 5.714);
    signal(town, -7.151, 0.23, 5.133, 1.673, 2.316);
    signal(town, 2.199, 5.674, 1.648, 5.239, 1.798);
    glow(town, -1.685, 1.792, 4.351);
    glow(town, 2.185, 2.17, 2.716);
    const ropes = pad(centralParkOrbitPosition, 10.451, 7.353);
    signal(ropes, 0.995, 0.077, 10.194, 6.271, 3.776);
    signal(ropes, -6.86, 0.241, 3.981, 4.459, 2.672);
    signal(ropes, -2.419, 4.334, 1.051, 2.826, 0.977);

    for (const a of centralParkClimbingFrames) {
        const g = pad(a, 5.387, 4.393);
        signal(g, a[3] ? -1.103 : -0.791, 0, a[3] === 1 ? 4.636 : 6.067, 4.873, 2.783);
    }

    for (const a of centralParkSwingPositions) {
        const g = pad(a, 4.838, 3.861);

        for (const s of sides) {
            signal(g, s * 2.88, 0, 0.127, 2.328, 2.671);
        }
    }

    for (const q of centralParkStallPositions) {
        const g = pad(q, 4.217, 3.874, 3);
        block(g, 0, 0, 5.618, 3.25, 4.112);
        glow(g, 0, 1.723, 2.611);
    }

    // the small circuit has no connection to the public road
    const toys = pad(centralParkDrivingTrackPosition, 25.484, 7.954);

    for (const d of sides) {
        signal(toys, d * 21.478, 0, 5.326, 8.61, 0.274);
        signal(toys, 0, d * 6.112, 35.946, 0.417, 0.335);
    }

    signal(toys, 0, 0, 19.37, 3.037, 2.123);
    signal(toys, -13.02, -6.648, 5.104, 1.432, 2.644);
    glow(toys, -13.115, -6.58, 2.333, 0xd3_f1_ff);
    const court = pad(centralParkFitnessPosition, 16.894, 11.377);

    for (const s of sides) {
        for (const x of [3.877, 11.337]) {
            signal(court, x, s * 4.143, 1.637, 2.883, 0.937);
        }

        glow(court, 14.411 * s, -1.832 * s, 5.831, 0xd0_e6_ff);
        signal(court, 14.411 * s, -1.832 * s, 0.228, 0.228, 5.91);
        signal(court, -9.434, s * 4.239, 6.854, 3.353, 2.961);

        for (const x of [-12.679, -4.231, 3.22, 10.741]) {
            const [u, v] = f.local(...court.at(x, s * 10.613));
            bench(u, v, s === 1 ? PI : 0);
        }
    }

    square(f, 209.925, -127.011, 228.953, -119.171, 2);
    square(f, 210.411, -29.035, 225.348, -22.796, 2);
    square(f, 217.164, -118.934, 220.013, -29.434, 5);
    square(f, 271.061, -88.543, 299.462, -58.793, 3);
    square(f, 233.012, -89.942, 257.344, -67.893, 2);
    square(f, 304.892, -96.232, 324.724, -64.821, 2);
    square(f, 267.891, -117.511, 286.087, -105.216, 3);
    link(218.22, -123.22, 218.442, -25.643, 7.48);

    for (let i = 0; i < 5; i++) {
        const z = -113.124 + 18.717 * i;

        for (const s of sides) {
            bench(218.632 + 1.828 * s, z, PI * 0.5 * s);
        }

        if (i % 2 === 0) {
            tree(218.542, z + 5.315, 14.834, 7, true);
        }
    }

    link(36.596, -45.523, 39.117, -54.279, 2.42);
    link(45.128, -55.814, 61.152, -73.729, 2.541);
    link(61.152, -73.729, 73.778, -75.173);
    link(72.292, -173.295, 73.17, -177.58);
    link(154.181, -55.182, 185.728, -55.223, 3.161, 2);
    link(182.8, -65.338, 178.668, -69.489, 2.232);
    link(186.627, -54.889, 206.586, -54.74, 2.617, 2);
    link(205.983, -54.721, 214.076, -54.726);
    link(207.267, -63.248, 205.706, -42.401);
    link(205.64, -42.944, 196.239, -26.166, 2.449, 2);
    link(178.012, -154.481, 165.118, -164.54, 2.636);
    link(200.15, -158.552, 214.972, -161.66);
    link(196.712, -144.658, 192.781, -131.147, 2.85);
    link(219.651, -84.141, 266.258, -87.561, 4.369);
    link(266.258, -87.561, 318.616, -84.278, 3.717);
    link(249.114, -109.647, 245.762, -87.926);
    link(251.174, -123.135, 253.983, -112.143);
    link(221.117, -30.978, 241.589, -32.243, 2.828);
    link(264.413, -39.349, 277.283, -59.627, 3.193);
    link(290.332, -37.22, 310.446, -65.579);
    link(316.738, -66.162, 317.942, -119.973, 3.467);
    link(221.416, -102.088, 318.215, -100.676, 3.729, 6);
    link(286.883, -122.177, 286.186, -99.875);
    link(237.786, -118.261, 236.943, -122.291);
    link(272.396, -115.881, 262.663, -154.822, 2.666);
    link(289.513, -155.591, 262.844, -152.986);
    link(300.782, -121.727, 306.533, -146.283, 2.842, 2);
    link(327.543, -121.231, 338.821, -88.13, 3.148);
    link(339.102, -88.621, 334.531, -42.543, 2.642, 4);
    link(334.54, -42.592, 292.418, -30.846, 2.626, 3);
    link(315.816, -78.288, 338.951, -84.143, 3.046);
    walk(f, 111.943, -45.457, 153.638, -42.336, 3);
    walk(f, 163.332, -31.823, 207.614, 2.949, 2);
    walk(f, 214.391, -46.656, 215.41, -119.268, 3);
    walk(f, 222.646, -29.523, 222.875, -118.772, 4);
    walk(f, 217.712, -121.988, 356.911, -120.874, 6);
    walk(f, 229.754, -84.49, 268.322, -82.041, 2);
    walk(f, 299.373, -76.355, 323.839, -75.078, 2);
    walk(f, 305.612, -68.341, 304.428, -94.413, 2);
    walk(f, 311.351, -67.337, 317.946, -92.463, 1);
    walk(f, 172.483, -167.037, 199.956, -178.872, 2);
    const randomTree = random(409_271);

    for (const [x, z, a] of [
        [66.892, -111.404, -1.21],
        [76.455, -90.841, -1.947],
        [128.811, -75.55, -2.326],
        [124.913, -71.846, 0.764],
        [176.526, -113.15, -2.517],
        [204.197, -130.996, -0.332],
        [169.857, -141.641, 0.199],
        [138.08, -146.094, 0.647],
        [55.65, -149.289, -0.102],
        [39.169, -61.909, 0],
        [153.719, -62.497, 0],
        [187.16, -46.446, PI],
        [214.262, -169.89, -1.554],
        [234.135, -117.547, PI],
        [256.33, -102.495, PI],
        [265.682, -91.494, 0],
        [245.18, -66.579, PI],
        [266.347, -59.373, -1.446],
        [277.943, -55.841, PI],
        [315.584, -42.59, 0.671],
        [308.619, -117.046, PI],
        [320.109, -116.972, PI],
        [325.258, -154.56, -PI * 0.5],
        [293.565, -143.264, PI],
        [253.451, -42.235, 0.118],
        [259.849, -42.113, 0.016],
        [279.748, -41.338, 0.016],
        [170.312, -49.429, -1.415],
    ]) {
        bench(x, z, a);
    }

    for (let i = 0; i < 17; i++) {
        const z = -173.64 + i * 9.62;

        for (const s of sides) {
            const x = 218.545 + s * (9.328 + randomTree() * 2.143);

            if ((z > -130 && z < -109) || (s === 1 && z > -87 && z < -80)) {
                continue;
            }

            tree(x, z, 16.468 + randomTree() * 3.667, i % 7 ? 7 : 0);

            if (i % 3) {
                plantedBed(x - 0.368, z + 1.548, 1.339 + randomTree() * 0.344, i % 4 ? 2 : 1);
            }
        }
    }

    for (const [x, z, u, v] of [
        [37.459, -47.33, 58.467, -47.425],
        [100.916, -47.898, 125.673, -46.75],
        [184.651, -139.785, 171.271, -151.532],
        [203.271, -68.188, 204.536, -86.997],
        [218.459, -104.248, 218.482, -89.243],
        [218.46, -51.679, 218.538, -40.894],
        [237.841, -40.863, 261.655, -40.603],
        [277.317, -41.162, 288.814, -41.015],
        [326.907, -71.148, 326.341, -79.172],
    ]) {
        hedge(f, x, z, u, v, 0.557, 11);
    }

    for (const [x, z, u, v] of [
        [28, -175, 142, -132],
        [93, -150, 204, -73],
        [223, -184, 362, -131],
        [303, -106, 361, -13],
        [76, -118, 109, -58],
        [52, -139, 79, -98],
    ]) {
        const n = Math.floor(((u - x) * (v - z)) / 72);

        for (let i = 0; i < n; i++) {
            const a = x + randomTree() * (u - x),
                b = z + randomTree() * (v - z),
                k = randomTree();

            if ((b > -120 && b < -95 && a > 220) || (a > 81 && a < 94 && b > -137 && b < -58)) {
                continue;
            }

            if (
                centralParkLanterns.some(
                    ([itemX, itemZ]) => (itemX - a) ** 2 + (itemZ - b) ** 2 < 6,
                )
            ) {
                continue;
            }

            if (
                cityData.foot(...f.at(a, b), 1.136) ||
                cityData.courtSurface(...f.at(a, b), 1.291)
            ) {
                continue;
            }

            let treeType;

            if (k < 0.165) {
                treeType = 5;
            } else if (k < 0.42) {
                treeType = 6;
            } else {
                treeType = k < 0.6 ? 7 : 0;
            }

            tree(a, b, 13.607 + randomTree() * 8.218, treeType);

            if (k < 0.357) {
                plantedBed(a + 0.781, b - 0.558, 1.451 + randomTree() * 0.511, 2);
            }
        }
    }
};
