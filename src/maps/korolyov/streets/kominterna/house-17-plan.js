import {addFenceColliders, getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {rasterizeLandPolygon} from '../../terrain/rasterization.js';

export const courtDoors = [-26.698, -8.386, 6.755, 25.349];

export const shopDoors = [
    {x: -7.938, width: 2.657, depth: 1.437, y: 0.341},
    {x: 3.817, width: 3.314, depth: 3.428, y: 0.486},
    {x: 9.626, width: 2.714, depth: 1.893, y: 0.242},
    {x: 22.921, width: 2.518, depth: 1.459, y: 0.122},
];

export const scooters = [
    [-5.446, 3.401, -2.556],
    [-4.085, 3.438, -2.69],
    [-2.841, 3.477, -2.756],
];

export const alignKominterna17 = links => {
    // leave the shared through lane clear of the loading platform and its canopy
    const lane = links[583];
    lane[2] = 58;
    lane[5].splice(4, 0, -32_968, -11_354, -32_991, -11_368, -33_093, -11_455, -33_124, -11_494);
    lane[6] = [0, 6, 7, 8];
    // at the railway wall the drive bends past the bins into a dead end
    const court = links[597];
    court[5].unshift(-32_708, -12_265, -32_635, -12_192, -32_620, -12_151, -32_630, -12_128);
    court[6] = [0, 5, 6, 7, 8, 9];
};

export const bins = [-42.21, 32.468, 0.012];

export const railWall = [
    [-59.184, 17.221],
    [-51.467, 27.383],
    [-42.286, 38.481],
    [-34.378, 48.511],
];

const courtBays = [
    [-33.41, 18.137, 0.087],
    [-30.376, 18.137, 3.097],
    [-27.441, 18.049, 0.064],
    [-24.492, 17.985, 0.063],
    [-21.463, 17.92, 3.186],
    [-18.518, 17.93, 3.111],
    [-15.623, 17.943, 0.037],
    [13.573, 17.728, 3.11],
    [16.491, 17.741, 3.17],
    [22.364, 17.593, 3.08],
    [25.275, 17.617, 0.044],
    [28.188, 17.562, 3.195],
    [31.153, 17.557, 3.165],
    [32.176, 24.691, 1.608],
    [-42.069, -5.57, -0.035],
    [-45.024, -5.653, 0.045],
];

export const placeKominternaCars = (cityData, park, frame) => {
    const b = cityData.architecture[2276];
    const f = frame(b.x, b.z, b.a);

    for (const [x, z, a] of courtBays) {
        park(...f.at(x, z), f.a + a, false, -0.014, true);
    }
};

const prepareShops = (cityData, helpers, plot, walk) => {
    const {block, frame, tileArea, glow, apron, hedge, path} = helpers;
    const {f, tree, plantedBed} = plot;
    const b = cityData.architecture[2276];
    const front = getCourtyardEdgeFrame(frame, b, 1);
    const end = getCourtyardEdgeFrame(frame, b, 0);
    const cover = cityData.plantingCover;

    block(end, 0, 1.017, 13.778, 2.127, 4.111);

    for (const [x, z, a] of scooters) {
        block(end, x, z, 0.894, 1.81, 1.101, 'rail', a);
    }

    block(end, 0.093, 2.552, 2.075, 1.01, 0.41);
    block(end, 4.731, 2.452, 4.339, 0.841, 0.51);
    glow(end, -2.16, 2.18, 3.015);

    // preserve the original planting mask under the continuous strip of shop paving
    for (const outline of [
        [
            [-38.224, -7.086],
            [-34.029, -7.194],
            [-33.544, 7.306],
            [-38.366, 7.371],
        ],
        [
            [-38.191, -6.887],
            [34.382, -7.127],
            [34.28, -13.177],
            [-38.171, -13.094],
        ],
    ]) {
        rasterizeLandPolygon(
            outline.flatMap(v => f.at(...v).map(u => u * 10)),
            null,
            (lo, hi) => {
                for (let i = lo; i < hi; i++) {
                    cover.set(i, 7);
                }
            },
        );
    }

    apron(f, -44.877, -8.847, -34.06, 12.863);
    apron(f, -46.713, -8.811, -44.737, 2.179, -0.024, cover);
    apron(f, -52.122, 1.482, -43.264, 17.713);
    apron(f, -51.938, 17.193, -43.386, 31.762, -0.024, cover);
    tileArea(f, -39.916, -13.212, -34.09, -7.464, 1);
    tileArea(f, -36.871, -7.522, -34.14, 7.648, 1);
    path(f, -39.792, -12.289, -39.863, 10.327, 1.693, 1);
    walk(f, -40.082, -12.268, 31.368, -12.225, 5);
    path(f, -40.314, -11.728, 33.541, -11.698, 1.859, 1);

    for (const {x, width, depth, y} of shopDoors) {
        glow(front, x, 0.69, 3.344);
        block(front, x, depth * 0.5, width, depth, y + 0.123);
        tileArea(front, x - width * 0.5 - 0.18, 0.51, x + width * 0.5 + 0.18, 4.16, 1);
        path(front, x, depth + 0.163, x, 5.789, 1.57, 1);
    }

    tileArea(front, 5.564, 0.494, 8.118, 4.252, 1);
    tileArea(front, 24.132, 0.415, 33.876, 1.032, 1);
    block(front, 29.064, 0.528, 9.688, 1.063, 3.42);

    hedge(f, -34.309, -15.248, -26.751, -15.362, 0.826, 11);
    hedge(f, -23.86, -15.247, -8.123, -15.355, 0.875, 11);
    hedge(f, -3.69, -15.419, 17.551, -15.413, 0.774, 11);
    hedge(f, 19.877, -15.421, 30.368, -15.435, 0.787, 11);
    hedge(f, 10.24, -9.579, 17.082, -9.572, 1.813, 11);
    hedge(f, 19.009, -9.586, 31.996, -9.528, 1.79, 11);

    for (const [x, z, h] of [
        [-33.218, -9.854, 7.381],
        [-17.664, -9.379, 8.757],
        [-14.229, -9.483, 8.452],
        [4.579, -15.35, 7.998],
        [24.062, -15.226, 9.909],
    ]) {
        tree(x, z, h, 0, true);
    }

    for (const x of [-31.248, -27.748, -15.078, 3.689, 5.123, 33.072]) {
        plantedBed(x, -9.388, 0.777);
    }
};

const prepareCourt = (cityData, helpers, plot) => {
    const {f, tree, plantedBed} = plot;
    const {frame, block, glow, path, apron, tileArea} = helpers;
    const b = cityData.architecture[2276];
    const rear = getCourtyardEdgeFrame(frame, b, 3);
    const side = getCourtyardEdgeFrame(frame, b, 2);
    const cover = cityData.plantingCover;
    block(side, 0.072, 1.131, 3.947, 2.267, 0.364);
    block(side, -3.645, 1.414, 3.242, 0.166, 3.704, 'rail');
    glow(side, 0.042, 0.644, 3.074);
    apron(side, -6.406, 0, 6.531, 3.474, -0.024, cover);
    apron(f, -35.52, 13.981, -13.647, 20.724, -0.024, cover);
    apron(f, 11.917, 13.208, 33.092, 20.338, -0.024, cover);
    apron(f, 30.341, 13.121, 38.949, 26.806, -0.024, cover);
    addFenceColliders(f, block, railWall, 2.184);
    block(f, bins[0], bins[1], 6.634, 2.331, 2.607, 'wall', bins[2]);
    apron(f, -47.895, 28.517, -38.594, 34.031, -0.024, cover);
    block(rear, 11.566, 1.114, 5.621, 2.273, 1.686);
    block(rear, -32.682, 1.093, 3.786, 2.177, 3.033);

    for (const x of courtDoors) {
        glow(rear, x, 0.997, 2.73);
        block(rear, x, 1.01, 2.169, 2.056, 0.649);
        tileArea(rear, x - 1.274, 0.002, x + 1.246, 3.48, 1);
        path(rear, x, 2.186, x, 5.578, 1.748, 1);
    }

    for (const [x, z, h] of [
        [-29.98, 8.616, 10.137],
        [-20.775, 8.345, 11.666],
        [-3.423, 8.535, 11.675],
        [1.357, 8.574, 9.16],
        [20.41, 8.367, 12.832],
        [30.091, 8.245, 9.356],
        [-34.186, 24.57, 10.654],
        [-24.196, 22.883, 13.242],
        [-13.961, 23.172, 11.485],
        [-9.985, 17.754, 11.684],
        [-4.168, 22.063, 9.789],
        [8.572, 20.516, 10.723],
        [13.161, 24.326, 13.567],
        [21.769, 23.056, 10.336],
        [33.729, 31.155, 12.233],
    ]) {
        tree(x, z, h, 0, true);
    }

    for (const x of [-23.424, -15.631, -10.65, 4.028, 16.827, 28.621, 32.652]) {
        plantedBed(x, 8.236, 0.825);
    }
};

export const playBounds = [-8.821, 24.349, 7.353, 40.571];
export const workoutBounds = [-3.338, 41.873, 9.282, 58.015];
export const tower = [-1.383, 30.791];
export const swing = [-4.698, 38.276];
export const sandbox = [-11.616, 26.215];

export const bars = [
    [-0.234, 47.664, 0],
    [6.26, 51.683, Math.PI * 0.5],
];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;
    draw(x, z, -5.22, z);
    draw(-2.774, z, u, z);
    draw(x, z, x, 32.481);
    draw(x, 34.477, x, v);
    draw(x, v, 2.911, v);
    draw(5.343, v, u, v);
    draw(u, z, u, v);
};

const preparePlayArea = (cityData, helpers, plot) => {
    const {f, bench, tree} = plot;
    const {apron, block, path} = helpers;
    const cover = cityData.plantingCover;
    apron(f, ...playBounds, -0.024, cover);
    apron(f, ...workoutBounds, -0.024, cover);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.817,
        ),
    );

    const [x, z] = tower;
    block(f, x, z + 0.312, 1.446, 4.412, 3.567, 'rail');
    block(f, x, z - 1.088, 6.555, 0.826, 1.263, 'rail');
    block(f, x + 1.958, z + 2.665, 2.658, 2.712, 2.348, 'rail');
    block(f, ...swing, 3.719, 1.909, 2.554, 'rail');
    block(f, ...sandbox, 2.336, 2.269, 1.717, 'rail');

    for (const [u, v, a] of bars) {
        block(f, u, v, 3.502, 1.968, 2.647, 'rail', a);
    }

    block(f, 0.038, 56.943, 0.169, 0.187, 3.614, 'rail');
    block(f, 5.921, 45.293, 2.574, 0.917, 1.037, 'rail');

    bench(5.938, 27.065, Math.PI * 0.5);
    bench(-14.478, 26.431, -Math.PI * 0.5);
    bench(-2.12, 53.242, -Math.PI * 0.5);
    bench(8.271, 44.817, Math.PI * 0.5);
    tree(-16.227, 31.742, 14.777, 0, true);
    tree(-14.571, 39.691, 11.071, 0, true);
    tree(-12.373, 47.517, 13.128, 0, true);
    tree(-8.599, 49.834, 9.641, 0, true);
    tree(26.56, 45.817, 13.172, 0, true);
    tree(37.528, 34.376, 12.213, 0, true);
    path(f, -6.69, 14.412, -6.449, 21.643, 1.476);
    path(f, -6.449, 21.643, -3.981, 22.602, 1.376);
    path(f, -3.981, 22.602, -3.981, 24.63, 1.376);
    path(f, -8.468, 33.436, -13.751, 33.274, 1.347, 2);
    path(f, -13.751, 33.274, -21.975, 30.333, 1.081, 2);
    path(f, -21.975, 30.333, -37.117, 23.055, 0.866, 2);
    path(f, 4.132, 39.985, 4.138, 42.656, 1.818);
    path(f, 9.171, 47.186, 22.363, 35.446, 0.913, 2);
    path(f, 22.363, 35.446, 29.476, 20.336, 0.876, 2);
    path(f, 22.363, 35.446, 36.963, 33.159, 1.033, 2);
};

export const prepareKominterna17 = (cityData, helpers, walk) => {
    const plot = helpers.estate(2276);
    const street = cityData.plan.roads[570];
    street.vergeCover = cityData.plantingCover;
    const lane = cityData.plan.roads[583];
    lane.kerbLength = 79.384;
    cityData.plan.roads[597].kerbLength = 400.455;
    lane.vergeCover = cityData.plantingCover;
    // set the planting setback from the pavement on the corners of both adjoining streets
    const crossing = street.crosses.find(j => j.node === lane.crosses[0].node);

    street.vergeJunctions = street.crosses.map(j =>
        j === crossing ? {d: j.d, node: {max: j.node.max + lane.walk}} : j,
    );

    const end = lane.crosses.at(-1);

    lane.vergeJunctions = lane.crosses.with(lane.crosses.length - 1, {
        d: end.d,
        node: {max: end.node.max + lane.walk},
    });

    helpers.entry(583, 1, 11.24, 29.28);
    prepareShops(cityData, helpers, plot, walk);
    prepareCourt(cityData, helpers, plot);
    preparePlayArea(cityData, helpers, plot);
};
