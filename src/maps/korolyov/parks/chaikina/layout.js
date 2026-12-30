// paths meet in the paved circle, the two long diagonals continue to the school and to Uritskogo
export const chaikinaOrigin = {x: 298.52, z: -736.69, a: 0};
export const chaikinaPlazaCenter = [-3.226, 0.651];
export const chaikinaPlaygroundPosition = [-11.597, -20.359, -0.073];
export const chaikinaFitnessPosition = [-1.687, 22.823, 0.053];
export const chaikinaSignPosition = [60.796, -36.169, -2.729];

export const chaikinaWarningSigns = [
    [65.917, -34.748, -3.069],
    [69.894, 68.063, -3.124],
    [77.777, -16.31, 0.062],
    [80.626, 55.973, 1.614],
];

export const chaikinaYardLamps = [
    [-52.29, 123.719],
    [-9.54, 126.753],
    [-10.539, 144.781],
    [-12.825, 177.343],
    [-47.588, 202.798],
    [-56.211, 160.166],
    [33.179, 207.133],
    [66.965, 198.784],
    [-36.192, 242.591],
    [22.761, 238.617],
    [57.865, 214.912],
    [35.971, 166.533],
    [-14.279, 112.022],
];

export const school20WestGate = [-57.449, 119.268, 1.649];
export const school20EastGate = [78.846, 198.211, -0.554];
export const school20RunningTrack = [-26.612, 161.485, 0.081];
export const school20HallBridge = [9.751, 160.723, 0.084];

export const chaikinaPlayAreas = [
    [-19.136, 238.57, -0.576],
    [4.901, 222.773, -0.576],
    [29.147, 213.119, 0.083],
];

export const chaikinaAlleys = [
    [
        [-53.61, -57.75],
        [-54.928, -31.718],
        [-55.32, -22.611],
        [-59.298, 21.379],
        [-57.028, 47.815],
    ],
    [
        [-74.197, 27.792],
        [-59.298, 21.379],
        chaikinaPlazaCenter,
        [63.388, -32.846],
        [66.553, -33.114],
    ],
    [
        [-70.181, -29.741],
        [-55.32, -22.611],
        chaikinaPlazaCenter,
        [60.917, 34.668],
        [65.719, 45.643],
    ],
    [
        [-54.928, -31.718],
        [35.602, -37.267],
        [50.455, -34.341],
        [65.096, -39.09],
    ],
    [
        [-57.028, 47.815],
        [18.973, 46.945],
        [65.719, 45.643],
        [72.181, 45.636],
    ],
    [[-13.319, -33.997], [-13.184, -23.881], chaikinaPlazaCenter],
    [chaikinaPlazaCenter, [-0.483, 20.904], [22.879, 46.832]],
];

export const chaikinaPathLamps = [],
    chaikinaSeats = [];

const {PI} = Math;

const place = (i, j, steps, out) => {
    const [x, z] = chaikinaAlleys[i][j],
        [u, v] = chaikinaAlleys[i][j + 1];

    const a = Math.atan2(v - z, u - x);

    for (const t of steps) {
        const shift = Math.sign(t) * (out === chaikinaPathLamps ? 1.884 : 2.238);

        out.push([
            x + (u - x) * Math.abs(t) - Math.sin(a) * shift,
            z + (v - z) * Math.abs(t) + Math.cos(a) * shift,
            a + (t > 0 ? PI : 0),
        ]);
    }
};

place(0, 0, [-0.586], chaikinaPathLamps);
place(0, 2, [0.166, 0.578], chaikinaPathLamps);
place(0, 3, [-0.55], chaikinaPathLamps);
place(1, 1, [0.078, 0.347, 0.721], chaikinaPathLamps);
place(1, 2, [-0.137, -0.378, -0.617, -0.862], chaikinaPathLamps);
place(2, 1, [-0.203, -0.512, -0.813], chaikinaPathLamps);
place(2, 2, [0.162, 0.394, 0.682, 0.918], chaikinaPathLamps);
place(3, 0, [0.087, 0.31, 0.525, 0.731, 0.941], chaikinaPathLamps);
place(4, 0, [-0.052, -0.288, -0.534, -0.777, -0.95], chaikinaPathLamps);
place(4, 1, [-0.281, -0.567, -0.881], chaikinaPathLamps);
place(0, 2, [-0.312, -0.811], chaikinaSeats);
place(1, 1, [-0.229, 0.516], chaikinaSeats);
place(1, 2, [0.292, 0.564, 0.823], chaikinaSeats);
place(2, 1, [0.288, 0.644], chaikinaSeats);
place(2, 2, [-0.315, -0.579, -0.815], chaikinaSeats);
place(3, 0, [0.147, 0.847], chaikinaSeats);
place(4, 0, [-0.227, -0.715], chaikinaSeats);
place(4, 1, [-0.413], chaikinaSeats);
export const chaikinaPlazaArcs = [];

for (const first of [-0.359, 2.833]) {
    for (let i = 0; i < 5; i++) {
        const a = first + i * 0.154;

        chaikinaPlazaArcs.push([
            chaikinaPlazaCenter[0] + Math.cos(a) * 7.752,
            chaikinaPlazaCenter[1] + Math.sin(a) * 7.752,
            a + PI * 0.5,
        ]);
    }
}

const grid = ([x, z]) => [
    Math.round(10 * (chaikinaOrigin.x + x)),
    Math.round(10 * (chaikinaOrigin.z + z)),
];

export const prepareChaikinaWalkways = (sides, furniture, links) => {
    const numbers = [2263, 2264, 2268, 2269];

    for (const [i, lane] of chaikinaAlleys.entries()) {
        let pathWidth;

        if (i === 3) {
            pathWidth = 0.947;
        } else {
            pathWidth = i > 4 ? 1.054 : 1.266;
        }

        const item = [1, lane.flatMap(point => grid(point)), pathWidth];

        if (i < 4) {
            sides[numbers[i]] = item;
        } else {
            sides.push(item);
        }
    }

    // the blue arrow faces the entrance at the west end of Liza Chaikina Street
    const road = links[2368];
    const [a, b, c, d, e, f] = road[5];
    road[2] = 38;
    road[3] = 1;
    road[4] = 1;
    road[5] = [e, f, c, d, a, b];
    furniture.push([2, ...grid([74.916, 43.143])]);

    sides.push([
        2,
        [
            [73.19, 53.026],
            [47.17, 51.683],
            [23.687, 57.198],
            [-57.57, 54.64],
            [-66.133, 49.94],
        ].flatMap(point => grid(point)),
        1.97,
    ]);
};
