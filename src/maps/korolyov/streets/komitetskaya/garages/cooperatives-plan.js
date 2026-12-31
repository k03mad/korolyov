export const signalOrigin = [-2690, -1674, 0];
export const deltaOrigin = [-2647.63, -1315.6, -0.046];

// local centres, roof direction, footprint and bay counts on the two sides of the ridge
const signalRows = [
    [14.997, 53.42, -0.0172, 63.413, 13.43, 15, 15],
    [9.653, 27.616, -0.0079, 55.229, 14.007, 14, 14],
    [5.486, 1.473, -0.0138, 46.321, 15.668, 12, 12],
    [-3.024, -24.39, -0.006, 45.47, 13.413, 13, 12],
    [-9.484, -47.162, -0.008, 36.628, 12.974, 10, 9],
    [-12.364, -71.413, -0.0796, 46.691, 12.026, 13, 14],
    [-41.357, -43.713, 1.487, 69.749, 13.773, 23, 15],
    [-53.887, 4.087, 0.0096, 14.338, 12.471, 4, 3],
    [-36.721, 5.501, 0.0081, 18.424, 7.138, 5, 0],
    [37.351, -11.396, 1.208, 89.204, 6.033, 27, 0],
    [60.621, 52.261, 1.143, 23.471, 6.083, 7, 0],
];

const officePlots = [
    [-33.873, 27.543, -0.0073, 14.89, 14.087, 3, 4],
    [-49.024, 27.724, -0.0073, 15.275, 14.212, 4, 4],
];

const deltaRows = [
    [43.022, -8.886, -0.004, 131.551, 10.451, 36, 0],
    [-19.197, 6.947, Math.PI, 41.551, 6.455, 11, 0],
    [57.865, 6.822, Math.PI, 107.094, 6.549, 30, 0],
];

const makeRow = ([x, z, a], [u, v, turn, w, l, front, back]) => ({
    origin: [
        x + u * Math.cos(a) - v * Math.sin(a),
        z + u * Math.sin(a) + v * Math.cos(a),
        a + turn,
    ],
    w,
    l,
    front,
    back,
    height: back ? 3.128 : 2.864,
});

export const officeRows = officePlots.map(row => makeRow(signalOrigin, row));

export const garagePlots = [
    ...signalRows.map(row => makeRow(signalOrigin, row)),
    ...deltaRows.map(row => makeRow(deltaOrigin, row)),
];

export const addKomitetskayaGarages = add => {
    for (const [i, {origin, w, l, height}] of garagePlots.entries()) {
        const x = w / 2;
        const z = l / 2;
        let address;

        // the public approach ends at the gate, before the private rows
        if (i === 0) {
            address = {
                street: 'Комитетская улица',
                number: '4',
                entry: [798, 191.217],
                focus: [-36.916, -18.478],
            };
        }

        if (i === signalRows.length) {
            address = {
                street: 'Комитетская улица',
                number: '2А',
                entry: [803, 372.473],
                focus: [0.315, z - 0.12],
            };
        }

        add({
            origin,
            loop: [
                [-x, -z],
                [x, -z],
                [x, z],
                [-x, z],
            ],
            kind: 1,
            height,
            ...address,
        });
    }
};

export const signalGates = [
    [-26.418, 34.484, -17.421, 34.821],
    [-17.421, 34.821, -17.153, 46.973],
];

export const signalLights = [
    [
        [-16.732, 43.366],
        [-18.353, 17.262],
        [-18.188, -9.613],
        [-23.597, -33.198],
        [-24.028, -56.907],
    ],
    [
        [-54.869, 17.372],
        [-18.353, 17.262],
        [15.449, 16.962],
        [36.651, 16.855],
    ],
    [
        [-38.594, -3.971],
        [-18.188, -9.613],
        [5.68, -9.385],
        [27.581, -9.799],
    ],
    [
        [-24.028, -56.907],
        [8.045, -56.388],
    ],
    [
        [-16.732, 43.366],
        [17.893, 43.372],
        [43.99, 43.114],
    ],
];

export const prepareKomitetskayaGarages = (cityData, {estate, apron, block, glow, path}) => {
    const ground = ([x, z, a]) => estate({x, z, a});
    const {f, tree, plantedBed} = ground(signalOrigin);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(-48.632, -58.838, 12.827, -6.911);
    pave(-57.716, -4.562, -20.218, 39.61);
    pave(-28.13, -13.761, 29.547, 20.889);
    pave(-22.942, 5.183, 38.882, 47.619);
    pave(24.612, 31.511, 47.434, 44.819);
    const east = ground([-2653.14, -1684.731, 1.208]);
    apron(east.f, -41.22, -0.217, 71.941, 11.377, -0.024, cityData.plantingCover);

    // birches and shrubs form a narrow screen along the canal side
    for (let i = 0; i < 24; i++) {
        const x = -52.613 + i * 5.114;
        const z = -9.316 - 4.278 * Math.cos(i * 1.791);
        east.tree(x, z, 11.331 + 5.23 * Math.sin(i * 1.452), i % 4 === 0 ? 2 : 6);
        east.plantedBed(x - 0.818, z + 1.671, 1.138 + 0.483 * Math.cos(i), 2);

        if (i % 3 === 0) {
            east.tree(x + 0.806, z - 5.31, 14.028, 0);
        }
    }

    for (const [x, z, u, v] of signalGates) {
        block(
            f,
            (x + u) / 2,
            (z + v) / 2,
            Math.hypot(u - x, v - z),
            0.143,
            2.122,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }

    const seen = new Set();

    for (const wire of signalLights) {
        for (const pole of wire) {
            const [x, z] = pole;

            if (!seen.has(x)) {
                block(f, x, z, 0.195, 0.214, 7.621, 'rail');
                glow(f, x, z - 1.08, 7.131);
                seen.add(x);
            }
        }
    }

    for (const [x, z] of [
        [-60.892, 41.125],
        [-44.121, 39.15],
        [-11.246, 63.159],
        [-6.591, 67.572],
        [1.451, 71.381],
        [5.021, 64.146],
        [11.729, 69.062],
        [16.339, 66.748],
        [24.678, 62.76],
        [31.482, 67.421],
        [35.74, 63.352],
        [41.531, 65.341],
        [49.096, 64.252],
        [66.217, 50.474],
        [53.381, 6.771],
        [38.011, -33.455],
    ]) {
        tree(x, z, 11.831 + 4.236 * Math.sin(z), x > 40 ? 6 : 1);
    }

    for (const [x, z] of [
        [-14.773, 44.582],
        [-12.921, 44.715],
        [-59.366, 36.812],
        [45.813, 44.452],
        [-59.926, 32.428],
        [57.344, 33.381],
    ]) {
        plantedBed(x, z, 1.466, 2);
    }

    const delta = ground(deltaOrigin);
    const lead = delta.f;
    apron(lead, -37.32, 2.471, 112.216, 5.171, -0.024, cityData.plantingCover);
    apron(lead, -24.531, -5.341, 110.474, -2.433, -0.024, cityData.plantingCover);
    apron(lead, -40.124, -4.264, -29.419, 3.719, -0.024, cityData.plantingCover);
    path(lead, -40.149, -4.82, -34.326, -3.311, 1.628);
    path(lead, -24.303, -16.282, -24.733, -4.523, 1.425);

    for (let k = 0; k < 23; k++) {
        const u = -37.11 + k * 6.586;
        const v = -23.389 - 1.752 * Math.sin(k * 2.239);
        delta.tree(u, v, 10.324 + 3.781 * Math.cos(k), k % 3 === 0 ? 6 : 2);
        delta.plantedBed(u + 1.913, v + 1.417, 1.481, 2);
    }

    for (const x of [
        -36.45, -26.883, -16.281, -3.254, 7.13, 15.731, 29.342, 42.849, 56.427, 68.292, 78.223,
        95.365, 106.425,
    ]) {
        delta.tree(x, -18.114 + Math.sin(x) * 1.44, 13.785 + 4.252 * Math.cos(x), x > 8 ? 1 : 6);
    }
};
