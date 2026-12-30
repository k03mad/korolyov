// the centre of the grove is the common origin for paths, street furniture and the school
export const tenistyParkOrigin = {x: -1877.63, z: -1836.67, a: 0};
export const tenistyFlowerBedCenter = [40.69, 85.47];

export const tenistyParkGates = [
    [109.54, 110.27, -0.061],
    [198.2, 110.54, -0.055],
];

export const tenistyCourtyardPlayground = [-73.03, -30.087, -0.651];
export const school12FieldCenter = [-181.92, 196.61, -0.509];
export const school12GatePosition = [-261.948, 165.363, 0.1];

export const tenistyParkLanes = [
    [
        [22.59, -11.07],
        [6.43, 78.31],
    ],
    [
        [35.25, 84.333],
        [6.43, 78.31],
        [-22.22, 72.33],
    ],
    [
        [2.66, -27.77],
        [22.59, -11.07],
        [39.63, 3.21],
        [110.02, 42.33],
    ],
    [
        [40.619, 79.983],
        [39.63, 3.21],
        [73.32, -35.67],
        [90.33, -55.3],
        [132.76, -86.85],
        [154.71, -87.96],
    ],
    [
        [118.41, -13.2],
        [107.16, -44.3],
        [90.33, -55.3],
        [62.33, -73.61],
    ],
    [
        [108.04, 84.41],
        [46.191, 85.383],
    ],
    [
        [40.72, 91.032],
        [41.715, 124.177],
    ],
];

// a positive offset places a bench on the right, facing back towards the walk
const benches = [],
    lamps = [];

export const tenistyParkBenches = benches,
    tenistyParkLamps = lamps;

const beside = (line, section, fractions, seat = false) => {
    const [x, z] = tenistyParkLanes[line][section],
        [u, v] = tenistyParkLanes[line][section + 1];

    const a = Math.atan2(v - z, u - x);

    for (const k of fractions) {
        const shift = Math.sign(k) * (seat ? 2.16 : 1.829);
        const row = seat ? benches : lamps;

        row.push([
            x + (u - x) * Math.abs(k) - shift * Math.sin(a),
            z + (v - z) * Math.abs(k) + shift * Math.cos(a),
            a + (k > 0 ? Math.PI : 0),
        ]);
    }
};

beside(0, 0, [0.141, 0.387, 0.613, 0.875]);
beside(1, 0, [-0.39]);
beside(1, 1, [-0.479]);
beside(2, 0, [0.602]);
beside(2, 2, [0.136, 0.398, 0.699, 0.947]);
beside(3, 0, [0.116, 0.439, 0.731, 0.957]);
beside(3, 1, [0.373, 0.825]);
beside(3, 2, [0.623]);
beside(3, 3, [-0.217, -0.695]);
beside(4, 0, [0.491]);
beside(4, 1, [0.377]);
beside(4, 2, [-0.486]);
beside(5, 0, [0.187, 0.485, 0.849]);
beside(6, 0, [0.189, 0.821]);
beside(0, 0, [-0.247, 0.739], true);
beside(1, 1, [0.448], true);
beside(2, 2, [-0.302, 0.59], true);
beside(3, 0, [-0.276, 0.591, -0.793], true);
beside(3, 1, [-0.562], true);
beside(3, 3, [0.434], true);
beside(5, 0, [-0.357, 0.639], true);

for (const angle of [-0.781, 2.447, 0.796]) {
    benches.push([
        tenistyFlowerBedCenter[0] + 7.555 * Math.cos(angle),
        tenistyFlowerBedCenter[1] + 7.555 * Math.sin(angle),
        angle + Math.PI * 0.5,
    ]);
}

export const TENISTY_UNDERPASS_X = 17;

const xy = ([x, z]) => [
    Math.round(10 * (x + tenistyParkOrigin.x)),
    Math.round(10 * (z + tenistyParkOrigin.z)),
];

export const prepareTenistyWalkways = (sides, furniture, links) => {
    for (const [i, row] of tenistyParkLanes.entries()) {
        const way = [1, row.flatMap(point => xy(point)), i === 0 || i === 4 ? 1.017 : 1.216];

        if (i < 5) {
            sides[1379 + i] = way;
        } else {
            sides.push(way);
        }
    }

    // a narrow drive under number 13 connects the two sides of the shopping court
    const p = xy([251.43, -235.1]),
        q = xy([254.15, -197.76]);

    const back = xy([253.68, -204.25]),
        front = xy([252.19, -224.64]);

    const loop = links[1506];
    loop[5].splice(16, 0, ...q);
    loop[5].splice(6, 0, ...p);
    loop[6] = [0, 3, 5, 6, 9, 10, 11];

    links.push(
        [0, 0, 49, 1, 32, [...p, ...front], [0, 1]],
        [0, 0, 49, 1, 96, [...front, ...back], [0, 1]],
        [0, 0, 49, 1, 32, [...back, ...q], [0, 1]],
    );

    // keep these gated driveways on the surface layer and out of traffic routing
    const road = (row, half = 2.479) => sides.push([2, row.flatMap(point => xy(point)), half]);
    road([[108.04, 84.41], tenistyParkGates[0], [110.061, 119.22], [111.677, 127.842]]);
    road([[196.972, 87.926], tenistyParkGates[1], [198.892, 118.11], [199.986, 124.303]]);

    road(
        [
            [-76.02, -58.53],
            [-78.14, -62.1],
            [-187.26, -222.14],
        ],
        2.379,
    );

    // a flared turn into the transverse aisle, where even the inner rear wheel is on asphalt
    road(
        [
            [189.124, 45.562],
            [193.864, 49.547],
            [195.295, 52.008],
        ],
        2.431,
    );

    for (let i = 2696; i <= 2704; i++) {
        if (i !== 2698) {
            sides[i][2] = 2.378;
        }
    }

    sides[1349][0] = 1;
    sides[1349][2] = 1.067;

    // on the side of the school, the pavement skirts the north fence to the wicket
    sides[1349][1].splice(
        6,
        8,
        ...[
            [-219, 73.875],
            [-263.972, 74.494],
            [-269.823, 80.975],
            [-267.054, 160.938],
            [-266.072, 166.298],
        ].flatMap(point => xy(point)),
    );

    furniture.push([2, ...xy([-65.7, 134.192])], [2, ...xy([-38.246, 133.395])]);
};
