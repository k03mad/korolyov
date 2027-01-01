import {
    crescentStairFrame,
    crescentCourtyardEdge,
    getCrescentSide,
    labSteps,
    columnOffsets,
    porticoDepth,
} from './crescent-plan.js';

const {PI} = Math;

// the low shops face the kerb, with a second pair set diagonally across the square
export const megapolisKiosks = [
    {kind: 'newspapers', x: -28.431, z: -82.077, a: 2.96, w: 4.826, d: 2.43},
    {kind: 'corner', x: -73.568, z: -66.347, a: 2.963, w: 13.044, d: 5.173},
    {kind: 'dairy', x: 57.968, z: -86.117, a: 2.229, w: 10.305, d: 5.475},
    {kind: 'tobacco', x: 66.873, z: -93.169, a: 2.229, w: 5.798, d: 4.232},
];

export const megapolisTreeGrates = [
    [-68.831, -60.683, 10.941, 0],
    [-16.336, -69.913, 7.764, 0],
    [65.194, -68.766, 6.494, 0],
];

export const megapolisSigns = [
    [6.519, -84.33, 1.371, 'park'],
    [-66.229, -42.987, 1.633, 'park'],
    [39.113, -77.696, -1.873, 'park'],
    [16.714, -23.105, -1.641, 'park'],
];

export const megapolisBins = [
    [-38.632, -78.391],
    [-27.963, -76.889],
    [-13.748, -66.464],
    [3.07, -76.631],
    [46.717, -79.717],
    [56.173, -66.274],
    [-63.726, -56.61],
    [-38.711, -66.309],
];

export const prepareMegapolisGrounds = (
    cityData,
    {estate, frame, block, pad, glow, apron, tiles, path, entry},
) => {
    const {f, tree, plantedBed, bench} = estate(3128);
    const {f: west} = estate(3127, PI);
    const {f: east} = estate(3130);
    const {f: hall} = estate(3125);
    const axis = (axisFrame, x, z, a) => frame(...axisFrame.at(x, z), axisFrame.a + a);

    const span = (spanFrame, [x, z], [u, v]) =>
        axis(spanFrame, (x + u) * 0.5, (z + v) * 0.5, Math.atan2(v - z, u - x));

    // a fan of paving around the old trading square
    const square = (...corners) => tiles(f, corners, true, 0.018);

    const rim = [
        [-79.788, -70.291],
        [-68.435, -70.02],
        [-42.553, -75.436],
        [-42.073, -81.078],
        [-23.579, -84.252],
        [-21.843, -80.957],
        [-1.733, -84.433],
        [25.456, -89.297],
        [58.172, -93.471],
        [80.224, -91.924],
    ];

    const base = [
        [-76.886, -40.918],
        [-63.112, -42.618],
        [-46.719, -57.422],
        [-39.49, -57.398],
        [-23.139, -54.472],
        [-21.517, -54.138],
        [-0.784, -46.996],
        [23.563, -62.151],
        [56.044, -57.479],
        [72.992, -73.541],
    ];

    for (let i = 1; i < rim.length; i++) {
        square(rim[i - 1], rim[i], base[i], base[i - 1]);
    }

    square(base[4], base[6], [-0.882, -41.583], [-19.744, -49.42]);
    square(base[6], base[7], [23.273, -55.382], [0.117, -41.59]);
    square([-79.788, -70.291], [-77.071, -70.116], [-79.992, -43.581], [-81.544, -52.42]);
    square([-78.094, -69.181], [-71.084, -70.122], [-70.442, -73.898], [-77.292, -75.182]);
    square([-10.358, -82.571], [-6.097, -83.512], [-6.832, -88.624], [-11.408, -87.745]);
    square([34.633, -88.961], [39.071, -89.482], [38.114, -96.989], [33.057, -95.84]);

    tiles(
        f,
        [
            [51.21, -84.141],
            [68.18, -99.213],
            [75.633, -98.421],
            [72.992, -73.541],
        ],
        true,
        0.018,
        cityData.plantingCover,
    );

    const p = axis(f, -10.005, -35.789, -0.087);
    apron(p, -23.717, -8.311, 39.602, 18.234, -0.025);
    apron(p, -7.365, -15.08, 18.11, -7.91, -0.028);
    apron(f, -79.41, -43.427, -47.094, -30.131, -0.027);
    apron(f, -79.841, -56.656, -66.243, -43.421, -0.024);
    apron(west, -19.941, 9.213, 21.214, 16.566, -0.024);
    apron(east, -24.565, 9.41, 26.171, 14.612, -0.021);
    apron(east, -19.691, 14.504, 4.49, 29.178, -0.024);
    apron(east, 24.844, -12.543, 44.117, 17.92, -0.027);
    apron(f, -49.26, -34.551, -29.65, -19.994, -0.028);
    apron(f, -35.914, -24.988, -21.263, -13.477, -0.024);
    apron(f, 25.835, -37.261, 39.713, -20.47, -0.021);
    entry(914, 1, 389.449, 404.331);
    // these rows leave the winding service road and every loading door accessible
    pad(west, -11.733, 12.218, -0.025, [true, true, true, false, true, true], 2.724);
    pad(f, 30.083, -78.037, PI - 0.155, [true, true, true, true, true], 2.659);

    pad(
        f,
        -1.92,
        -20.883,
        PI - 0.087,
        [true, true, false, true, true, true, true, true, false, true, true, true],
        2.798,
    );

    pad(f, 49.294, -24.526, 0.615, [true, true, true, false], 2.769);

    const door = (doorFrame, x, z, a, w, d, h = 0.453) => {
        const face = axis(doorFrame, x, z, a);
        block(face, 0, d * 0.5, w, d, h);
        glow(face, 0, d - 0.031, 3.015, 0xff_dd_b4);
    };

    door(hall, -10.004, -9.403, PI * 0.75, 4.633, 2.989, 0.557);
    door(west, 1.38, 9.337, 0, 3.468, 2.469);

    for (const s of [-1, 1]) {
        door(west, s * 20.17, 0, -s * PI * 0.5, 3.498, 2.147);
        door(east, s * 24.99, 0, -s * PI * 0.5, 3.491, 2.126);
    }

    door(east, 24.972, -5.764, -PI * 0.5, 2.678, 2.043);

    for (const {f: arcade} of [estate(3126), estate(3129)]) {
        for (const x of [-12.49, 1.872, 10.717]) {
            glow(arcade, x, 6.248, 3.031, 0xff_e6_bc);
        }
    }

    for (const {x, z, a, w, d} of megapolisKiosks) {
        const kiosk = axis(f, x, z, a);
        block(kiosk, 0, 0, w, d, 3.126);
        glow(kiosk, 0, d * 0.5 + 0.47, 2.54, 0xff_de_b6);
    }

    for (const [x, z] of megapolisBins) {
        block(f, x, z, 0.414, 0.421, 0.813, 'rail');
    }

    for (const [x, z] of megapolisSigns) {
        block(f, x, z, 0.095, 0.095, 3.211, 'rail');
    }

    for (const [u, v, h, k] of megapolisTreeGrates) {
        tree(u, v, h, k, true);
        const grate = axis(f, u, v, -0.19);

        for (const s of [-1, 1]) {
            block(grate, 0, 1.337 * s, 2.72, 0.068, 0.588, 'rail');
            block(grate, 1.337 * s, 0, 0.068, 2.712, 0.588, 'rail');
        }
    }

    for (const [x, z] of [
        [-1.773, -86.659],
        [2.242, -87.572],
        [39.786, -94.576],
        [-18.655, -84.793],
    ]) {
        for (let i = 0; i < 4; i++) {
            plantedBed(x - 0.477 + i * 0.541, z - 0.096 * i, 0.936, i % 2 ? 1 : 2);
        }
    }

    tree(-70.625, -19.261, 9.481, 2);
    tree(-63.454, -23.928, 10.539, 2);
    path(f, -75.971, -19.011, -53.674, -30.71, 1.341, 1);
    path(f, -55.017, -8.821, -53.674, -30.71, 1.23, 1);
    tree(-60.879, -19.523, 11.448, 0);
    tree(-55.475, -13.83, 10.146, 6);
    tree(-26.425, -24.521, 11.69, 2);
    tree(68.643, -70.161, 7.953, 0);
    cityData.plan.roads[1112].treeGaps = [{side: 1, from: 236.19, to: 311.477}];
    tree(49.993, -99.537, 10.949, 2);
    const front = axis(f, 0, crescentStairFrame.z, crescentStairFrame.a);
    door(front, -0.319, -1.609, PI, 2.573, 1.307);
    apron(front, -43.719, -14.577, -23.143, -2.131, -0.021, cityData.plantingCover);
    const {round} = getCrescentSide(-1, 18);

    for (let i = labSteps.start; i < labSteps.end; i++) {
        const step = span(front, round[i], round[i + 1]);
        block(step, 0, labSteps.depth * 0.5, 1.138, labSteps.depth, 0.459);
    }

    glow(span(front, round[8], round[11]), 0, 0.985, 3.148, 0xff_e8_d3);

    for (const s of [-1, 1]) {
        const [, b, c] = getCrescentSide(s).pier;
        const facade = s < 0 ? span(front, b, c) : span(front, c, b);
        const length = Math.hypot(c[0] - b[0], c[1] - b[1]);
        path(facade, -length * 0.5, 3.518, length * 0.5, 3.518, 3.731);
        path(facade, 0, 2.991, 0, 6.57, 3.179);
        block(facade, 0, 0.436, 4.149, 0.894, 3.249);

        for (const x of columnOffsets) {
            block(facade, x, porticoDepth(x) - 0.323, 0.417, 0.417, 5.93);
        }

        if (s < 0) {
            const {pier} = getCrescentSide(-1);
            door(span(front, pier[3], pier[4]), 0, 0, 0, 2.527, 2.076);
        }

        door(facade, -4.626, 0, 0, 2.553, 1.824);

        if (s > 0) {
            door(facade, 4.024, 0, 0, 2.553, 1.824);
        }

        tiles(facade, [
            [-14.248, -0.081],
            [-9.282, -0.083],
            [-9.456, 3.6],
            [-14.88, 3.6],
        ]);

        const i = s < 0 ? 5 : 10;
        const innerEntry = span(front, crescentCourtyardEdge[i], crescentCourtyardEdge[i + 1]);
        door(innerEntry, 0, 0, 0, 4.247, 2.687);
        path(innerEntry, 0, 3.112, 0, s < 0 ? 9.131 : 8.876, 3.357, 1);
        path(innerEntry, -11.772, 4.019, 11.632, 4.019, 2.431, 1);
    }

    path(f, -1.996, 18.112, 6.551, 17.386, 2.791, 1);
    path(f, -7.671, -6.695, 5.927, -8.278, 3.093, 1);
    path(f, -27.29, -6.312, -7.671, -6.695, 2.688, 1);

    for (const [x, z] of [
        [-37.716, 10.841],
        [-30.365, 17.389],
        [-7.896, 20.686],
        [3.295, 19.086],
        [31.526, 11.616],
    ]) {
        tree(x, z, 10.151 + 1.198 * Math.cos(x), x < 0 ? 0 : 6);

        for (let k = 0; k < 4; k++) {
            plantedBed(x + 0.673 * k, z + 0.81, 0.913, k % 3 ? 2 : 0);
        }
    }

    bench(-22.021, 19.447, PI);
    bench(10.731, 19.564, PI - 0.093);
};
