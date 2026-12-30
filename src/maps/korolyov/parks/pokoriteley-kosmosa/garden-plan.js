import {prepareCosmonautGardenLink} from '../../landmarks/kalinin-palace/garden-plan.js';

// the entrance of the garden faces the palace square, with two parallel paths to the east
export const cosmonautBenchPose = [-3216.63, -568.96, Math.PI * 0.5 + 0.132];

const left = -5.85,
    right = 7.232;

const rows = [
    [
        788,
        [left, -2.62],
        [left, -40.3],
        [left, -82.99],
        [-10.93, -82.99],
        [-10.93, -104.08],
        [-16.1, -104.08],
    ],
    [
        789,
        [right, -2.62],
        [right, -40.3],
        [right, -82.99],
        [12.862, -82.99],
        [12.862, -104.08],
        [19.1, -104.08],
    ],
    [
        790,
        [-16.5, -39.63],
        [left, -40.3],
        [right, -40.3],
        [18, -40.81],
        [19.1, -102.7],
        [19.4, -178.2],
        [19.4, -186.2],
    ],
    [791, [0, -6.11], [0, -40.3], [0, -82.99]],
    [792, [12.862, -104.08], [3.17, -104.08], [0.17, -104.08], [-10.93, -104.08]],
    [819, [0, 3.98], [0, 9.78], [1.5, 50.3]],
    [822, [left, -2.62], [right, -2.62], [right, 5.75], [left, 5.75], [left, -2.62]],
    [823, [0, 5.75], [37.3, 7.2]],
    [824, [-51.6, 7], [-17, 7.2], [0, 5.75]],
];

export const adjustCosmonautGardenPaths = sides => {
    const [x, z, a] = cosmonautBenchPose,
        c = Math.cos(a),
        s = Math.sin(a);

    for (const [id, ...path] of rows) {
        sides[id][1] = path.flatMap(([u, v]) => [
            Math.round(10 * (x + c * u - s * v)),
            Math.round(10 * (z + s * u + c * v)),
        ]);
    }
};

// the stone stripes continue across the plaza to the portico and the museum doors
export const preparePalaceForecourt = ({estate, tiles, hedge, block}, palace) => {
    const {f, tree, plantedBed, bench} = estate(palace);

    const tile = (x, z, u, v, tone = 6, y = -0.031) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            tone,
            y,
        );

    tile(-79.215, -15.473, 27.816, -4.067);
    tile(-79.215, -4.067, -13.751, 30.655);
    tile(-13.751, -4.067, 15.378, -0.025);
    tile(15.378, -4.067, 27.816, 29.845);

    for (const z of [-14.038, -7.95]) {
        tile(-78.475, z, 27.797, z + 0.749, 5, -0.009);
    }

    for (const z of [-1.079, 3.281, 7.638, 12.004, 16.365, 20.712, 25.084, 29.445]) {
        tile(-77.773, z, -14.052, z + 1.222, 5, -0.009);
    }

    for (const x of [
        -73.834, -65.312, -56.569, -47.849, -39.109, -30.393, -21.677, -13.194, -5.151, 4.213,
        12.616,
    ]) {
        tile(x, -14.021, x + 0.967, -4.635, 5, -0.005);
    }

    const verge = (x, z) => {
        for (const s of [-1, 1]) {
            hedge(f, x - 1.383, z + s * 1.12, x + 1.383, z + s * 1.12, 0.501, 11);
            hedge(f, x + s * 1.17, z - 0.981, x + s * 1.17, z + 0.981, 0.501, 11);
        }

        plantedBed(x + 0.637, z + 0.711, 0.638, 1);
    };

    for (const x of [-56.592, -64.837, -72.739]) {
        for (const z of [0.479, 5.84, 10.934, 16.703, 22.047]) {
            if (z > 21 && x < -70) {
                continue;
            }

            verge(x, z);

            if (z < 15 && x < -70) {
                plantedBed(x, z, 0.816, 2);
            } else if (z > 15 && x > -60) {
                tree(x, z, 6.794, 6, true);
            } else if (z < 5.84) {
                tree(x, z, 5.721, 3, true);
            }
        }
    }

    tree(-63.83, -2.841, 15.184, 1, true);
    tree(-59.376, -5.317, 8.483, 2, true);
    tree(-67.274, 26.341, 9.731, 0, true);

    for (const z of [1.961, 7.46, 12.67, 17.465]) {
        if (z < 17) {
            bench(-76.561, z, Math.PI * 0.5);
        }

        bench(-52.084, z, Math.PI * 0.5);
    }

    for (const x of [-52.983, -41.747, -29.689, -18.244]) {
        for (const z of [-18.539, -34.275]) {
            if (z === -18.539 && x > -20) {
                continue;
            }

            tree(x, z, 6.383 + 0.783 * Math.cos(x), 2, true);
            verge(x, z);
        }
    }

    for (const x of [-59.34, -46.515, -33.219, -20.47]) {
        for (const z of [-16.751, -15.961]) {
            for (let j = 0; j < 4; j++) {
                plantedBed(x - 0.621 + j * 0.419, z, 0.643, j % 2 ? 1 : 0);
            }
        }
    }

    for (const s of [-1, 1]) {
        for (const x of [-22.89, -49.624]) {
            const z = 12.616 + s * 11.367;
            plantedBed(x, z, 1.116, 1);
            plantedBed(x + 0.497, z + 0.217, 0.895, 1);
        }
    }

    block(f, 13.964, 40.879, 1.414, 19.272, 1.936);
    block(f, -12.982, 15.8, 1.831, 31.914, 12.983);
    block(f, 12.993, 16.865, 1.858, 32.894, 12.983);
    // the south courtyard connects the music school with the pavement by the exhibition
    tile(-82.553, 49.29, -74.371, 78.594);
    tile(-82.636, 78.468, -51.764, 88.335);
    tile(-55.08, 72.27, -13.184, 88.443);
    tile(-15.089, 73.121, 15.917, 88.497);
    tile(-54.986, 49.661, -13.358, 72.142, 6, -0.021);

    for (const z of [78.874, 81.412, 83.949, 86.484]) {
        tile(-82.582, z, 15.914, z + 0.243, 5, 0.004);
    }

    for (const x of [-66.696, -59.441, -52.186, -44.931, -37.677, -30.422, -23.167, -15.912]) {
        tile(x, 78.439, x + 0.183, 88.33, 5, 0.006);
    }

    for (const [x, z, w, d] of [
        [-43.451, 54.292, 2.184, 5.31],
        [-37.442, 54.053, 1.77, 3.456],
        [-32.964, 54.736, 2.089, 5.29],
        [-18.617, 68.382, 1.831, 3.471],
        [-48.777, 56.636, 2.168, 7.112],
        [-32.321, 65.195, 2.167, 6.263],
        [-52.826, 63.707, 2.03, 6.271],
        [-26.44, 69.116, 4.538, 5.423],
    ]) {
        block(f, x, z, w, d, 2.454, 'metal');
    }

    tree(-22.326, 70.139, 11.337, 0, true);
    tree(-68.544, 91.636, 10.971, 0, true);
    hedge(f, -74.571, 90.481, -37.912, 90.279, 0.636, 11);
};

export const prepareCosmonautGarden = (cityData, parts) => {
    const {estate, frame, tiles, block, glow, pave, hedge} = parts;
    const [x, z, a] = cosmonautBenchPose;
    const {f, tree, plantedBed} = estate({x, z, a});

    const lights = [],
        seats = [];

    cityData.cosmonautGarden = {lights, seats, frame: frame(...f.at(0.94, -93.372), f.a)};
    prepareCosmonautGardenLink(cityData, parts, f);

    const walk = (l, b, r, d, trim = false, y = -0.012) =>
        tiles(
            f,
            [
                [l, b],
                [r, b],
                [r, d],
                [l, d],
            ],
            trim ? 5 : 4,
            y,
        );

    const verge = (vergeX, vergeZ, u, v, h = 0.692) => hedge(f, vergeX, vergeZ, u, v, h, 11);

    const light = (lightX, lightZ, s) => {
        const pole = block(f, lightX, lightZ, 0.181, 0.181, 5.868, 'rail');

        if (!pole) {
            return;
        }

        lights.push([lightX, lightZ, s]);
        glow(f, lightX - s * 1.151, lightZ, 5.54, 0xf5_eb_ca);
    };

    const seat = (seatX, seatZ, s) => {
        const seatAngle = s * Math.PI * 0.5;
        const base = block(f, seatX, seatZ, 2.273, 0.592, 0.461, 'wall', seatAngle);

        if (base) {
            seats.push([seatX, seatZ, seatAngle, base]);
        }
    };

    for (const [i] of rows) {
        if (i !== 790) {
            cityData.yardPaths.add(i);
        }
    }

    // aprons are kept flush with the central alley and with the crossing from Oktyabrskaya
    pave(f, -9, -4, 10, 9);
    walk(-9.359, -3.041, 10.825, 8.29);
    walk(-50, 4.987, -9.359, 8.672, false, -0.016);
    walk(10.825, 4.923, 37.432, 8.739, false, -0.016);
    walk(-1.928, 8.29, 3.88, 50.461, false, -0.018);

    for (const u of [-1.928, 3.656]) {
        walk(u, 8.268, u + 0.22, 50.461, true, -0.002);
    }

    for (const v of [4.983, 8.43]) {
        walk(-48.73, v, -9.383, v + 0.186, true, -0.002);
        walk(10.811, v, 37.343, v + 0.186, true, -0.002);
    }

    for (const [u, w] of [
        [left, 2.083],
        [right, 2.63],
    ]) {
        walk(u - w, -80.678, u + w, -3.041);

        for (const edge of [u - w, u + w - 0.245]) {
            walk(edge, -80.684, edge + 0.245, -3.041, true, 0.002);
        }
    }

    walk(-0.983, -80.762, 1.411, -6.044, false, -0.026);
    walk(-16.88, -42.237, 18.022, -38.479, false, 0.007);
    walk(-16.1, -106.271, 19.1, -102.061, false, 0.005);
    walk(-12.758, -102.061, 15.061, -80.678, false, -0.009);
    walk(-3.044, -125.995, 9.383, -106.271);
    walk(-16.217, -116.123, -3.046, -112.257);
    walk(9.385, -116.123, 19.166, -112.257);

    for (const s of [-1, 1]) {
        const edge = s < 0 ? -8.421 : 10.409;
        const inner = s < 0 ? -3.287 : 4.052;

        for (const [start, end] of [
            [-38.4, -3.35],
            [-80.644, -42.66],
        ]) {
            verge(edge, start, edge, end);
            verge(inner, start, inner, end, 0.55);
        }

        for (let i = 0; i < 5; i++) {
            light(s < 0 ? edge : inner, -3.721 - 17.26 * i, s);
        }

        for (let i = 0; i < 10; i++) {
            const v = -10.64 - i * 7.54;

            if (i === 4) {
                continue;
            }

            const u = s < 0 ? -11.6 : 13.925;

            if (i % 2 || !i) {
                tree(
                    u + s * 1.057 * Math.sin(i),
                    v,
                    6.434 + 1.261 * Math.cos(i * 3 + s),
                    i % 4 ? 0 : 3,
                    true,
                );
            }

            if (i % 2 === 0 && i !== 0) {
                walk(u - 1.785, v - 2.117, u + 1.785, v + 2.117);
                seat(u, v, s);
            }

            plantedBed(u, v - 3, 1.157, 0);

            if (i % 3 === 0) {
                plantedBed(edge + s * 1.2, v + 2.257, 0.86, 1);
            }
        }

        for (let i = 0; i < 8; i++) {
            const u = (s < 0 ? -2.137 : 2.891) + 0.274 * Math.cos(i * 3),
                v = -12.5 - i * 8.637;

            if (i === 3) {
                continue;
            }

            let treeType;

            if (i % 5 === 3) {
                treeType = 4;
            } else {
                treeType = s === 1 ? 2 : 0;
            }

            tree(u, v, 6.74 + (i % 4) * 1.138, treeType, true);
            plantedBed(u, v - 2.274, 1.494, 0);
        }
    }

    // hydrangeas in the beds and thin stems around the back of the stone steps
    for (let i = 0; i < 17; i++) {
        const innerAngle = (i - 8) * 0.194;

        plantedBed(
            Math.sin(innerAngle) * 3.715,
            0.02 - Math.cos(innerAngle) * 3.785,
            0.55 + 0.117 * Math.cos(11 * i),
            i % 6 ? 2 : 1,
        );
    }

    for (let i = 0; i < 6; i++) {
        const tile = -8.28 - i * 5.976;
        tree(17.221, tile, 4.893 + 1.243 * Math.sin(i), i % 2 ? 7 : 4, true);
        tree(30.166, tile, 6.643 + 1.243 * Math.sin(2 * i), i % 3 ? 0 : 3, true);

        for (const innerX of [19.917, 23.511]) {
            verge(innerX, tile - 2.417, innerX, tile + 1.79, 0.641);
            walk(innerX - 0.698, tile + 1.747, innerX + 2.305, tile + 3.121);
        }

        if (i % 2 === 0) {
            light(21.3, tile, 1);
        }
    }

    for (let i = 0; i < 5; i++) {
        const u = -24.62 - i * 4.97;
        tree(u, 14.18, 7.78 + 0.67 * i, i % 2 ? 3 : 2, true);
        tree(u, -8.84, 8.762 + 0.78 * i, i % 2 ? 0 : 2, true);
    }

    for (const q of [-1, 1]) {
        const u = q === 1 ? 5.179 : -3.505;
        verge(u, 10.487, u, 29.957, 0.477);

        for (let i = 0; i < 4; i++) {
            plantedBed(u + q * 0.705, 12.79 + i * 5.218, 1.092, i % 2);
        }
    }

    for (let i = 0; i < 3; i++) {
        light(-21.818 - i * 11.863, 9.278, 1);
    }

    for (const s of [-1, 1]) {
        for (const innerZ of [-82.024, -103.886, -116.846]) {
            light(s * 14.646 + 0.87, innerZ, s);
        }

        for (const innerZ of [-88.518, -96.058]) {
            seat(0.91 + s * 8.116, innerZ, s);
        }

        for (let i = 0; i < 3; i++) {
            tree(3.38 + s * (7.895 + 0.57 * i), -119.612 - i * 5.874, 6.244 + i, 4, true);
        }

        verge(3.322 + s * 6.867, -107.143, 3.322 + s * 6.867, -111.36, 0.71);
    }

    for (const u of [-4, 0, 4]) {
        block(f, 0.94 + u, -99.729, 1.874, 0.743, 0.552);
    }

    block(f, 3.363, -122.484, 2.658, 2.714, 3.287);
    glow(f, 3.043, -120.372, 1.32);

    for (let i = 0; i < 10; i++) {
        const innerAngle = (2 * Math.PI * i) / 10;

        block(
            f,
            0.94 + Math.sin(innerAngle) * 4.606,
            -93.372 - Math.cos(innerAngle) * 4.606,
            2.942,
            0.58,
            2.627,
            'rail',
            innerAngle,
        );
    }

    for (const s of [-1, 1]) {
        for (const innerX of [1.894, 5.977, 8.851]) {
            block(f, 0.94 + s * innerX, -99.751, 0.271, 1.746, 2.896, 'rail');
        }
    }
};
