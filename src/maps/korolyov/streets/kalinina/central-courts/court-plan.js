import {addFenceColliders, createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

const {PI} = Math;

// вдоль Калинина на юг, от середины дома 3
export const courtOrigin = [-3166.451, -1068.991, 1.692254];
export const centralFlats = [2397, 2396, 2404];
export const bins = [129.779, -65.781];
export const litterBin = [1.375, 2.108];
export const zoneSign = [145.957, 17.844];
export const substation = [-3123.77, -908.24, 0.12146];

export const addCentralSubstation = add =>
    add({
        origin: substation,
        loop: [
            [-4.024, -5.072],
            [4.024, -5.072],
            [4.024, 5.072],
            [-4.024, 5.072],
        ],
        kind: 7,
        height: 4.617,
    });

// за поворотом к дому 7 остаётся тупик у входа в детский сад
export const addCentralDrive = links => {
    const lane = links[642];
    lane[6].splice(1, 0, 3);
    links.push([0, 0, 49, 1, 0, [lane[5][6], lane[5][7], -31_381, -9218, -31_130, -9189], [0, 2]]);
};

export const getPlayFrame = frame => {
    const f = frame(...courtOrigin);
    return frame(...f.at(108, -32), f.a);
};

export const playBounds = [-10.288, -5.824, 9.462, 6.686];
export const slide = [1.748, 0.154];

export const swings = [
    [-7.306, 4.044],
    [6.79, -2.17],
];

export const seesaw = [-4.133, -0.528];
export const carousel = [-6.757, -3.918];
export const sandbox = [11.743, -2.216];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;
    draw(x, z, u, z);
    draw(x, v, u, v);
    draw(x, z, x, -1.822);
    draw(x, 0.274, x, v);
    draw(u, z, u, 0.75);
    draw(u, 2.792, u, v);
};

const preparePlayArea = (cityData, {path, apron, block}, {f, bench}) => {
    apron(f, ...playBounds, -0.024, cityData.plantingCover);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.826,
        ),
    );

    const [x, z] = slide;
    block(f, x, z, 3.713, 1.581, 4.432, 'rail');
    block(f, x, z + 2.036, 1.14, 2.964, 1.64, 'rail');
    block(f, x - 2.614, z, 2.453, 1.088, 1.652, 'rail');
    block(f, x + 2.647, z, 2.438, 1.078, 1.639, 'rail');
    block(f, x - 0.99, z - 1.727, 1.688, 1.946, 1.71, 'rail');
    block(f, x + 1.878, z - 1.211, 2.342, 2.292, 2.297, 'rail');

    for (const seat of swings) {
        block(f, ...seat, 3.759, 1.893, 2.614, 'rail');
    }

    block(f, ...seesaw, 3.313, 0.631, 1.368, 'rail');
    block(f, ...carousel, 1.925, 1.926, 0.901, 'rail');
    block(f, ...sandbox, 2.393, 2.381, 0.342, 'rail');
    bench(-7.122, 9.418);
    bench(8.453, 4.863, -PI * 0.5);
    bench(13.831, -2.383, -PI * 0.5);
    path(f, -16.107, -0.719, -10.319, -0.783, 1.38, 1);
    path(f, 9.47, 1.791, 17.114, 1.634, 1.334, 2);
    path(f, 17.114, 1.634, 31.832, 1.44, 1.257, 2);
};

const preparePortals = (cityData, {estate, block, path, glow}) => {
    for (const id of centralFlats) {
        const {f, plantedBed, tree} = estate(id);
        const b = cityData.architecture[id];
        const d = b.l * 0.5;
        const isHouse5 = id === 2397;

        for (let i = 0; i < 4; i++) {
            const mid = b.w * (i - 1.5) * 0.25;
            const size = isHouse5 ? 1.713 : 1.291;
            block(f, mid, d + size * 0.5, 1.903, size, isHouse5 ? 0.447 : 0.298);
            path(f, mid, d + size + 0.057, mid, d + (isHouse5 ? 4.581 : 3.006), 1.826, 1);

            if (isHouse5 || (id === 2396 && i === 3)) {
                block(f, mid + litterBin[0], d + litterBin[1], 0.47, 0.422, 0.662, 'rail');
            }

            glow(f, mid - 0.832, d + 0.286, 2.342);

            for (const sign of [-1, 1]) {
                const n = id === 2404 ? 2 : 4;

                for (let j = 0; j < n; j++) {
                    const u = mid + sign * (2.451 + j * 1.384);

                    plantedBed(
                        u,
                        d + 1.004 + 0.14 * Math.cos(i + j),
                        0.768 + 0.239 * Math.sin(u),
                        j % 3,
                    );
                }
            }

            if (isHouse5) {
                tree(mid - 4.42, d + 1.693, 12.137 + 1.784 * Math.sin(mid), i % 2 ? 0 : 6, true);
                tree(mid + 5.046, d + 1.574, 10.36 + 1.877 * Math.cos(i), 3, true);
            }

            if (id === 2404 && i < 2) {
                tree(mid + 4.917, d + 1.195, 12.827 + Math.cos(i), 0, true);
            }

            if (id === 2396 && i !== 1) {
                tree(mid - 4.467, d + 1.441, 10.229 + 0.944 * Math.cos(i), i === 2 ? 3 : 6, true);
            }
        }
    }
};

const pockets = [
    [34.314, -24.318, 64.451, -17.924],
    [70.166, -23.669, 87.89, -14.816],
    [93.718, -21.303, 127.916, -14.812],
    [91.491, -31.713, 97.814, -22.071],
    [91.176, -40.684, 97.463, -34.027],
    [136.973, -55.261, 141.224, -16.495],
    [130.66, -78.072, 151.27, -65.94],
];

export const placeCentralCourtCars = (park, frame, roadId) => {
    const f = frame(...courtOrigin);
    const car = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.014, true);

    // места у обочины вошли в новые карманы, сохраняем их в очереди своего проезда
    if (roadId === 642) {
        car(101.92, -8.56, 1.56);
        car(72.11, -20.83, -0.014);
        return;
    }

    if (roadId === 655) {
        car(93.05, -44.49, -0.09);
        return;
    }

    for (const [x, z, count, gap] of [
        [36.183, -20.765, 10, [2]],
        [75.026, -18.252, 5, [2]],
        [95.515, -18.486, 11, [3, 8]],
    ]) {
        for (let i = 0; i < count; i++) {
            if (!gap.includes(i)) {
                car(
                    x + i * 2.886 + 0.124 * Math.sin(x + i),
                    z + 0.12 * Math.cos(x - i),
                    (i % 3 ? 0 : PI) + 0.061 * Math.cos(i + z),
                );
            }
        }
    }

    for (const [x, z, a] of [
        [95.037, -23.422, 1.65],
        [95.116, -26.574, -1.519],
        [94.987, -29.614, 1.554],
        [94.793, -35.813, -1.547],
        [94.739, -38.876, 1.589],
        [138.343, -20.715, 0.041],
        [138.315, -26.362, -0.019],
        [138.302, -38.835, 3.109],
        [138.37, -44.557, 0.012],
        [138.258, -50.82, -0.008],
        [148.041, -67.753, -1.55],
        [148.065, -70.513, 1.608],
        [148.005, -73.446, 1.568],
        [134.009, -68.914, -1.601],
        [134.133, -72.192, -1.488],
        [134.054, -75.355, 1.526],
    ]) {
        car(x, z, a);
    }
};

const prepareDrives = (cityData, {apron, kerb, path, block, entry}, f) => {
    const cover = cityData.plantingCover;

    for (const bounds of pockets) {
        apron(f, ...bounds, -0.024, cover);
    }

    apron(f, 97.229, -10.815, 106.334, -7.343, -0.024, cover);
    apron(f, 90.324, -47.673, 94.789, -40.662, -0.024, cover);
    apron(f, 143.682, -63.776, 149.589, -59.413, -0.024, cover);
    apron(f, 138.431, -67.46, 146.023, -62.33, -0.024, cover);
    apron(f, 127.53, -69.887, 138.479, -61.883, -0.024, cover);
    block(f, ...bins, 6.917, 2.634, 2.691, 'rail', PI * 0.5);
    entry(643, 1, 144.276, 150.41);
    block(f, ...zoneSign, 0.141, 0.141, 3.218, 'rail');

    kerb(
        f,
        [
            [34.828, -17.956],
            [64.207, -17.956],
        ],
        0.922,
    );

    kerb(
        f,
        [
            [86.062, -23.601],
            [74.363, -23.601],
        ],
        0.912,
    );

    kerb(
        f,
        [
            [127.894, -21.247],
            [93.831, -21.247],
        ],
        0.927,
    );

    path(f, 31.152, -12.237, 31.193, -25.808, 1.531, 1);
    path(f, 31.193, -25.808, 25.342, -29.94, 1.551, 1);
    path(f, 25.342, -29.94, 80.919, -29.962, 1.421, 1);
    path(f, 80.919, -29.962, 88.753, -26.781, 1.42, 1);
    path(f, 76.451, -10.227, 76.565, -15.268, 1.698, 1);
    path(f, 51.217, -16.901, 50.407, -10.326, 1.132, 2);
    path(f, 50.407, -10.326, 41.125, -0.734, 1.23, 2);
    path(f, 66.09, 11.803, 62.233, 7.628, 0.817, 2);
    path(f, 62.233, 7.628, 61.937, -16.936, 1.327, 1);
    path(f, 14.689, -37.267, 14.782, -55.025, 1.339, 1);
    path(f, 14.782, -55.025, 86.974, -54.069, 1.348, 1);
    path(f, 109.521, -38.628, 117.926, -48.064, 1.161, 2);
    path(f, 117.926, -48.064, 134.507, -62.583, 1.159, 2);
    path(f, 134.507, -62.583, 142.351, -67.67, 1.267, 2);
};

const plantCentralCourts = ({hedge}, {f, tree, plantedBed}) => {
    hedge(f, 67.071, 9.713, 85.972, 9.637, 1.286);
    hedge(f, 89.175, 9.49, 111.785, 9.938, 1.433);
    hedge(f, 114.313, 9.91, 133.436, 9.644, 1.58);
    hedge(f, 149.534, 15.141, 161.818, 15.353, 1.467);

    for (let i = 0; i < 34; i++) {
        const x = 65.852 + 2.075 * i;
        plantedBed(x, 13.918 + 0.12 * Math.sin(i), 0.512 + 0.251 * Math.sin(i * 0.414), 2);
    }

    for (const [x, z, height, kind] of [
        [52.171, 14.682, 9.617, 3],
        [60.138, 15.651, 12.41, 6],
        [66.278, 16.395, 13.545, 0],
        [76.394, 15.733, 9.74, 0],
        [95.275, 15.274, 12.566, 6],
        [104.479, 16.117, 11.632, 0],
        [112.529, 15.825, 13.714, 6],
        [127.266, 15.069, 8.231, 3],
        [134.464, 15.682, 11.721, 0],
        [136.765, 8.384, 14.616, 0],
        [137.48, -1.34, 11.263, 6],
        [146.394, 11.382, 13.056, 6],
        [42.147, -13.754, 14.449, 6],
        [45.428, -16.195, 12.332, 3],
        [52.274, -8.179, 13.463, 0],
        [55.712, -12.927, 12.485, 0],
        [58.271, -9.736, 15.179, 6],
        [62.463, -0.658, 11.529, 6],
        [70.769, -30.907, 11.493, 6],
        [81.705, -21.918, 10.156, 0],
        [84.153, -30.051, 12.565, 3],
        [24.546, -51.764, 10.399, 3],
        [33.558, -56.847, 12.156, 6],
        [42.177, -51.607, 11.819, 0],
        [53.904, -57.667, 14.261, 6],
        [65.719, -51.286, 11.779, 3],
        [75.285, -50.41, 10.184, 0],
        [96.197, -46.662, 13.62, 6],
        [97.211, -53.604, 12.166, 0],
        [103.805, -40.198, 12.539, 0],
        [106.894, -49.894, 11.455, 3],
        [111.223, -23.413, 14.618, 6],
        [117.419, -42.132, 14.266, 0],
        [121.354, -23.171, 13.827, 6],
        [125.71, -36.731, 15.234, 0],
        [132.144, -32.873, 11.651, 0],
        [132.552, -20.465, 12.412, 6],
        [128.927, -25.989, 10.63, 0],
        [130.343, -43.225, 11.51, 0],
        [136.927, -59.771, 11.652, 6],
        [146.397, -58.225, 12.232, 3],
        [144.691, -54.942, 9.971, 0],
        [99.325, -41.283, 10.965, 6],
        [69.923, 7.236, 10.03, 0],
        [142.584, -83.582, 9.128, 3],
    ]) {
        tree(x, z, height, kind, true);

        if (kind === 3 || z > 8) {
            plantedBed(x - 0.46, z - 0.543, 1.196, 2);
        }
    }
};

export const prepareCentralCourts = (cityData, helpers) => {
    const {estate, frame} = helpers;
    const plot = estate(frame(...courtOrigin));

    for (const id of [642, 655]) {
        cityData.plan.roads[id].vergeCover = cityData.plantingCover;
    }

    preparePortals(cityData, helpers);
    prepareDrives(cityData, helpers, plot.f);
    preparePlayArea(cityData, helpers, estate(getPlayFrame(frame)));
    plantCentralCourts(helpers, plot);
    const walk = createPromenadeLayout(cityData, 71_318);
    walk(plot.f, 65.941, 11.744, 130.239, 11.87, 3);
};
