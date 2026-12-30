// survey axes run from the entrance on Gagarina to the gate at the boulevard
export const centralParkOrigin = {x: -3063.21, z: -300.34, a: 0.126};
export const centralParkCosmonautPosition = [0, -46.181, 0.036];
export const centralParkStagePosition = [6.317, -110.824, Math.PI * 0.5];

export const centralParkFlowerBeds = [
    [0, -12.687, -41.991, 6.879, 0],
    [0.084, -50.393, -90.717, 6.978, 1],
    [0.178, -130.589, -153.796, 6.391, 2],
    [0.131, -159.668, -175.074, 6.154, 0],
];

export const centralParkCarouselPosition = [285.264, -73.537, 0.18];
export const centralParkPizzeriaPosition = [54.156, -30.049, Math.PI * 0.5];
export const kosmosPavilionPosition = [108.022, -20.215, -Math.PI * 0.5];
export const podlipkiChoirSchoolPosition = [-243.07, -75.66, -0.0076];
export const sulikoRestaurantPosition = [-185.38, -56.12, -0.09504];
export const centralParkVerandaPosition = [-129.971, -57.192, Math.PI - 0.051];
export const centralParkRearHousePosition = [-192.544, -9.6, -0.00254];
export const centralParkFairyGladePosition = [-73.132, -81.293, 0.035];
export const centralParkChessPosition = [-108.812, -31.641, -0.226];
export const centralParkTableTennisPosition = [-154.06, -3.84, 0.113];
export const centralParkBoxingPosition = [-96.89, -3.75, 0.194];

export const centralParkPergolas = [
    [-117.338, -83.418, 1.486],
    [-142.264, -32.873, Math.PI / 3.3],
];

export const centralParkSportsNets = [
    [-111.067, -65.536, Math.PI * 0.5, 4.117, 2.573],
    [-156.521, -56.763, 0.03, 3.456, 1.536],
];

export const centralParkBasketballHoop = [-144.127, -77.396, Math.PI * 0.5 - 0.164];
export const centralParkRidesPosition = [-157.347, -179.727, 0.007];
export const centralParkRinkPavilionPosition = [-192.686, -182.053, Math.PI * 0.5 + 0.0287];
export const centralParkArena = [27.973, 13.153, 7.194];

export const centralParkArenaLamps = [
    [-17.723, -14.53],
    [5.726, -14.49],
    [21.339, -14.489],
    [-21.316, 14.611],
    [-1.44, 14.631],
    [18.12, 14.609],
];

export const centralParkLectureHallPosition = [-193.04, -119.237, 0.012];
export const centralParkNoticeBoardPosition = [-196.422, -106.426, Math.PI * 0.5 - 0.293];
export const centralParkWestEntrance = [-181.628, -112.568, Math.PI * 0.5 + 0.013];

export const getCentralParkPizzeriaFootprint = () => {
    const c = Math.cos(centralParkOrigin.a),
        s = Math.sin(centralParkOrigin.a);

    return [
        [54.156, -38.049],
        [72.228, -38.049],
        [72.228, -22.049],
        [54.156, -22.049],
    ].flatMap(([x, z]) => [
        10 * (centralParkOrigin.x + x * c - z * s),
        10 * (centralParkOrigin.z + x * s + z * c),
    ]);
};

export const centralParkFoodCartPosition = [-13.976, -68.558, -Math.PI * 0.5];
export const centralParkBoothPosition = [-36.835, -125.159, 0.022];

export const centralParkTreeOffsets = [
    -14.74, -21.164, -29.453, -36.757, -53.511, -61.03, -76.366, -83.619, -90.168, -132.489,
    -139.116, -151.06, -164.739, -171.555,
];

export const centralParkBenchOffsets = [
    -13.886, -29.719, -40.175, -54.119, -74.655, -85.72, -136.718, -147.046, -165.842,
];

export const centralParkLampOffsets = [
    -9.886, -24.647, -36.959, -56.711, -71.429, -89.497, -132.355, -149.536, -167.722, -182.284,
];

export const prepareCentralParkFootpaths = plan => {
    // brick waterfront walk and wide central axis through the two wrought-iron fences
    for (const [id, r] of [
        [1207, 2.079],
        [1214, 2.15],
        [1215, 1.744],
        [1216, 1.867],
        [1217, 1.551],
        [1824, 1.933],
        [1825, 1.778],
        [1827, 1.921],
        [1920, 1.624],
    ]) {
        plan.sides[id][2] = r;
    }

    const c = Math.cos(centralParkOrigin.a),
        s = Math.sin(centralParkOrigin.a);

    const point = (x, z) => [
        10 * (centralParkOrigin.x + x * c - z * s),
        10 * (centralParkOrigin.z + x * s + z * c),
    ];

    const east = plan.sides[596][1];
    const corner = plan.sides[617][1];
    const library = plan.sides[821][1];

    // follow the entry posts and pass the cosmonaut on the fountain side
    if (east.length === 38) {
        east.splice(22, 0, ...point(2.162, -48.529), ...point(-2.218, -48.598));
        east.splice(2, 0, ...point(213.389, 0.363));
    }

    if (corner.length === 10) {
        corner.splice(2, 0, ...point(216.588, -186.028));
    }

    library.splice(-2, 2, ...point(-231.49, -201.229));
};

export const createCentralParkFrame = (frame, x = 0, z = 0, a = 0) => {
    const c = Math.cos(centralParkOrigin.a),
        s = Math.sin(centralParkOrigin.a);

    return frame(
        centralParkOrigin.x + x * c - z * s,
        centralParkOrigin.z + x * s + z * c,
        centralParkOrigin.a + a,
    );
};

export const centralParkReadingAreaPosition = [87.218, -98.689, -0.104];
export const centralParkBalloonPosition = [150.836, -49.989, 0.047];
export const centralParkPlayFortPosition = [190.718, -154.568, -0.327];
export const centralParkOrbitPosition = [196.49, -62.836, 0.239];
export const centralParkDrivingTrackPosition = [266.147, -31.646, 0.011];
export const centralParkFitnessPosition = [307.293, -156.335, 0.019];

export const centralParkStallPositions = [
    [208.092, -114.717, -0.441],
    [235.375, -108.834, 0.183],
];

export const centralParkSwingPositions = [
    [40.117, -56.396, 0.011],
    [62.249, -76.194, -0.19],
    [255.246, -110.686, -0.163],
];

export const centralParkLookoutOffsets = [-19.543, -7.415, 6.239, 18.677];

export const centralParkClimbingFrames = [
    [74.126, -180.636, -0.127, 0],
    [173.951, -153.193, 0.116, 1],
    [176.136, -72.482, 0.29, 2],
    [259.371, -153.318, -0.21, 3],
];

export const centralParkLanterns = [
    [36.293, -49.114, 0],
    [60.714, -47.656, 0],
    [78.823, -48.44, 0],
    [98.166, -49.416, 0.737],
    [126.131, -46.453, 0],
    [147.699, -44.386, 0],
    [170.697, -32.637, -0.207],
    [176.163, -23.698, 3.126],
    [209.91, -38.327, -1.519],
    [208.864, -62.481, -1.531],
    [209.677, -83.774, -1.5],
    [210.793, -106.195, -1.58],
    [212.753, -129.893, -1.598],
    [210.947, -155.108, -1.591],
    [211.211, -174.681, -1.516],
    [239.106, -126.487, 0.076],
    [265.328, -125.161, 0.04],
    [292.342, -124.858, 0.011],
    [319.496, -124.832, 0.024],
    [343.836, -124.86, -0.026],
    [363.199, -124.936, 0.093],
    [204.293, -22.541, 3.177],
    [161.694, -92.11, -2.323],
    [139.382, -86.228, 0.852],
    [178.614, -138.881, -0.351],
    [159.107, -170.507, 0.481],
    [139.351, -154.438, 0],
    [117.252, -152.233, 0.322],
    [95.518, -153.988, 0],
    [68.732, -150.56, 0.017],
    [47.837, -149.056, 0.013],
    [96.918, -77.932, 1.52],
    [94.356, -103.317, 1.52],
    [91.644, -130.171, 1.516],
    [232.111, -40.163, -0.142],
    [266.698, -40.661, -0.038],
    [296.933, -41.672, -0.217],
    [301.607, -68.586, 1.416],
    [306.629, -89.814, 1.431],
    [265.504, -79.639, -1.547],
    [244.912, -67.394, 0.116],
    [58.317, -92.63, -1.991],
    [73.312, -116.252, -1.21],
    [83.876, -177.316, 0.11],
];

// the north entrances, west side walk and side gates use the same measured openings as the enclosure
export const centralParkSideGates = [
    [-0.82, -192.04, Math.PI + 0.005, 3.319],
    [216.67, -190.96, Math.PI + 0.006, 2.733],
    [370.16, -121.8, -Math.PI * 0.5 + 0.016, 2.382],
    [-263.46, -70.4, Math.PI * 0.5 + 0.009, 2.393],
    [213.28, 5.18, 0.007, 2.81],
    [278.29, 5.71, 0.002, 2.673],
    [111.16, 4.45, 0.006, 2.37],
    [85.71, 4.31, 0.003, 2.197],
    [-178.78, -112.4, Math.PI * 0.5, 2.527],
    [-211.03, -103.33, -Math.PI - 0.024, 1.866],
    [-248.053, 3.892, -0.005, 2.4],
];

export const centralParkIceCreamStands = [
    [-6.632, -201.319, Math.PI + 0.011],
    [213.41, -197.371, Math.PI + 0.013],
];

export const centralParkBoulevardSpans = [
    [10.426, 23.583, 38.893, 55.256, 69.891, 85.532, 102.161, 119.765],
    [137.176, 154.777, 171.31, 186.291, 202.911],
    [230.324, 247.514, 263.511, 278.181, 293.675, 309.662, 325.555, 341.716, 358.424],
];

export const getCentralParkLaneZ = x => {
    if (x <= -230) {
        return -207.32 + (x + 240.6) * 0.016;
    }

    if (x < 0) {
        return -205.738 + x * 0.00555;
    }

    if (x < 77) {
        return -205.735 + x * 0.0247;
    }

    if (x < 218) {
        return -203.83 + (x - 77) * 0.02142;
    }

    return -200.79 + (x - 218.48) * 0.0122;
};

export const getCentralParkSidewalkZ = x => {
    if (x < 106) {
        return -198.678 + x * 0.00953;
    }

    if (x < 218) {
        return -197.67 + (x - 106) * 0.01938;
    }

    return -195.51 + (x - 218) * 0.00268;
};
