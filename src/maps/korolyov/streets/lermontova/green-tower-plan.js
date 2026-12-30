import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

export const GREEN_TOWER_MIDDLE = -9.531;
export const GREEN_TOWER_SPAN = 23.087;
export const GREEN_TOWER_AXIS_OFFSET = 9.744;
const greenTowerFront = -16.663;
const greenTowerBack = -3.446;
const greenTowerWindowZ = -2.039;
const door = greenTowerFront - 3.917;
export {greenTowerFront, greenTowerBack, greenTowerWindowZ};

export const GREEN_TOWER_BEND = 13.972,
    GREEN_TOWER_LEFT = GREEN_TOWER_MIDDLE - GREEN_TOWER_SPAN,
    GREEN_TOWER_RIGHT = GREEN_TOWER_MIDDLE + GREEN_TOWER_SPAN;

export const GREEN_TOWER_END = 18.296;
export const GREEN_TOWER_START = -13.746;
export const GREEN_TOWER_OUTER_WALL = 31.396;
export const GREEN_TOWER_BASE_HEIGHT = 3.951;
export const GREEN_TOWER_FLOOR_HEIGHT = 3.036;
export const GREEN_TOWER_ROOF_HEIGHT = GREEN_TOWER_BASE_HEIGHT + 22 * GREEN_TOWER_FLOOR_HEIGHT;
export const GREEN_TOWER_CROWN_HEIGHT = GREEN_TOWER_ROOF_HEIGHT + 1.484;
export const GREEN_TOWER_WING_HEIGHT = GREEN_TOWER_BASE_HEIGHT + 16 * GREEN_TOWER_FLOOR_HEIGHT;
export const GREEN_TOWER_PEDIMENT_HEIGHT = GREEN_TOWER_WING_HEIGHT + 1.453;
export const GREEN_TOWER_TALL_AXIS = GREEN_TOWER_MIDDLE - GREEN_TOWER_AXIS_OFFSET;
export const GREEN_TOWER_LOW_AXIS = GREEN_TOWER_MIDDLE + GREEN_TOWER_AXIS_OFFSET;
export const GREEN_TOWER_GLASS_SPAN = 7.253;

export const greenTowerBollards = [
    [34.897, 16.79],
    [34.897, 10.719],
    [34.897, 5.06],
    [34.897, -0.625],
    [34.897, -7.254],
    [34.897, -13.067],
];

export const greenTowerRailings = [
    [11.684, 21.886, 11.684, 29.037, 3],
    [11.684, 29.037, 34.861, 29.037, 10],
    [34.861, 29.037, 34.861, 21.886, 3],
    [11.684, 21.886, 15.872, 21.886, 2],
    [18.062, 21.886, 34.861, 21.886, 7],
    [-43.761, -15.217, -43.719, 6.617, 9],
    [-36.456, -15.258, -36.416, 3.911, 8],
    [-43.719, 6.617, -36.401, 6.617, 3],
    [-43.76, -15.216, -36.46, -15.271, 3],
];

export const greenTowerLawns = [
    [-35.62, -25.274],
    [-26.693, -26.441],
    [-13.581, -27.432],
    [-6.483, -26.625],
    [5.389, -23.536],
    [10.822, -22.011],
    [14.22, -20.777],
    [19.63, -18.958],
    [28.076, -15.705],
];

// the short retail wing turns towards the inner yard at the east end of the house
export const getGreenTowerOutline = b => {
    const silhouette = [
        [GREEN_TOWER_LEFT, greenTowerFront],
        [GREEN_TOWER_TALL_AXIS - 4.41, greenTowerFront],
        [GREEN_TOWER_TALL_AXIS - 4.41, door],
        [GREEN_TOWER_TALL_AXIS + 4.41, door],
        [GREEN_TOWER_TALL_AXIS + 4.41, greenTowerFront],
        [GREEN_TOWER_LOW_AXIS - 4.41, greenTowerFront],
        [GREEN_TOWER_LOW_AXIS - 4.41, door],
        [GREEN_TOWER_LOW_AXIS + 4.41, door],
        [GREEN_TOWER_LOW_AXIS + 4.41, greenTowerFront],
        [GREEN_TOWER_RIGHT, greenTowerFront],
        [GREEN_TOWER_RIGHT, -12.63],
        [17.819, -12.63],
        [17.819, GREEN_TOWER_START],
        [GREEN_TOWER_OUTER_WALL, GREEN_TOWER_START],
        [GREEN_TOWER_OUTER_WALL, GREEN_TOWER_END],
        [15.329, GREEN_TOWER_END],
        [15.329, 12.814],
        [GREEN_TOWER_BEND, 12.814],
        [GREEN_TOWER_BEND, 9.43],
        [12.513, 9.43],
        [12.513, 2.38],
        [GREEN_TOWER_BEND, 2.38],
        [GREEN_TOWER_BEND, greenTowerBack],
        [7.411, greenTowerBack],
        [7.411, greenTowerWindowZ],
        [-3.063, greenTowerWindowZ],
        [-3.063, -0.473],
        [-10.056, -0.473],
        [-10.056, greenTowerWindowZ],
        [-26.187, greenTowerWindowZ],
        [-26.187, greenTowerBack],
        [GREEN_TOWER_LEFT, greenTowerBack],
    ];

    return silhouette.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + z * b.c + x * b.s),
    ]);
};

export const prepareGreenTowerYard = (cityData, {estate, tiles, apron, block, glow, path}) => {
    const {f, plantedBed, bench, tree} = estate(36);

    const tile = (x, z, u, v, material = 3, h = 0.046) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            material,
            h,
        );

    const home = cityData.architecture[36];

    addBuildingVolumes(home, f, [
        [
            GREEN_TOWER_LEFT,
            greenTowerFront,
            GREEN_TOWER_RIGHT,
            greenTowerBack,
            GREEN_TOWER_CROWN_HEIGHT,
        ],
        [
            GREEN_TOWER_RIGHT,
            -12.62,
            GREEN_TOWER_OUTER_WALL,
            GREEN_TOWER_END,
            GREEN_TOWER_PEDIMENT_HEIGHT,
        ],
        [
            GREEN_TOWER_TALL_AXIS - 4.334,
            door,
            GREEN_TOWER_TALL_AXIS + 4.334,
            greenTowerFront,
            GREEN_TOWER_CROWN_HEIGHT,
        ],
        [
            GREEN_TOWER_LOW_AXIS - 4.334,
            door,
            GREEN_TOWER_LOW_AXIS + 4.334,
            greenTowerFront,
            GREEN_TOWER_CROWN_HEIGHT,
        ],
        [-26.143, greenTowerBack, 7.218, -0.966, GREEN_TOWER_CROWN_HEIGHT],
        [17.82, GREEN_TOWER_START, GREEN_TOWER_OUTER_WALL, -12.62, GREEN_TOWER_PEDIMENT_HEIGHT],
    ]);

    for (let i = 1; i < greenTowerLawns.length; i++) {
        const [x, z] = greenTowerLawns[i - 1];
        const [u, v] = greenTowerLawns[i];
        let edge;

        if (i < 7) {
            edge = -15.533;
        } else {
            edge = i < 8 ? -12.219 : -13.062;
        }

        tiles(
            f,
            [
                [x, z],
                [u, v],
                [u, edge],
                [x, edge],
            ],
            3,
            0.562,
        );
    }

    tile(-35.626, -15.561, GREEN_TOWER_LEFT + 0.152, -4.57, 3, 0.563);

    tiles(
        f,
        [
            [28.074, -15.701],
            [34.9, -13.379],
            [34.9, -12.48],
            [28.074, -12.48],
        ],
        3,
        0.579,
    );

    tile(GREEN_TOWER_OUTER_WALL - 0.112, -12.478, 34.91, 18.733, 3, 0.581);
    tile(15.272, GREEN_TOWER_END - 0.154, 34.906, 20.841, 3, 0.592);
    tile(9.891, 10.183, 15.803, 20.846, 3, 0.565);
    tile(9.756, -4.11, 14.028, 10.184, 3, 0.578);
    tile(-35.261, greenTowerBack - 0.166, 9.754, 2.21, 3, 0.567);
    tile(-10.031, 2.204, -3.498, 3.717, 2, 0.542);
    tile(-35.256, -4.583, GREEN_TOWER_LEFT + 0.066, greenTowerBack - 0.16, 3, 0.56);
    tile(-35.694, -3.243, -31.712, 1.937, 2);
    tile(-36.457, -21.528, -35.62, -4.47, 2, 0.046);
    apron(f, -35.371, 7.812, 1.187, 11.316);
    apron(f, 34.894, -13.041, 41.026, 32.966);
    apron(f, 5.236, 29.068, 40.86, 33.156);
    apron(f, 5.236, 22.083, 10.43, 29.074);
    apron(f, -35.413, 2.214, -10.071, 7.823);
    apron(f, -10.071, 3.669, -3.484, 7.823);
    apron(f, -3.483, 2.212, 9.792, 7.823);
    apron(f, 1.187, 7.823, 9.79, 22.083);
    apron(f, 34.897, -13.067, 37.645, -8.937, -0.018);
    tile(-42.694, -23.614, -35.615, -15.442, 2, 0.026);
    tile(11.461, 20.821, 34.902, 21.876, 2, 0.082);
    tile(10.435, 22.094, 11.68, 29.058, 2, 0.046);
    cityData.sunCourt = f;

    for (const [x, z, u, v] of greenTowerRailings) {
        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z),
            0.085,
            0.942,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }

    for (const x of [18.953, 26.431, 31.552]) {
        bench(x, 21.399, Math.PI);
    }

    tree(7.316, 20.891, 4.755, 6, true);
    tree(35.752, 18.134, 9.602, 3, true);
    tree(33.602, -11.86, 6.854, 0, true);
    tree(-39.426, -22.659, 6.038, 10, true);
    tree(-46.043, -12.265, 7.393, 2, true);
    tree(-47.419, 4.081, 9.114, 3, true);

    // closely spaced shrubs inside the high rim of the forecourt
    for (const [x, z, w] of [
        [-11.71, -21.8, 3.424],
        [-6.691, -22.267, 2.147],
        [-29.816, -20.264, 1.816],
        [8.712, -19.728, 2.171],
    ]) {
        for (let i = 0; i < 6; i++) {
            plantedBed(x + w * (i * 0.191 - 0.439), z + 0.237 * Math.cos(i * 3.526), 1.102, 2);
        }
    }

    for (const [x, z] of [
        [-13.53, -19.35],
        [-13.84, -20.14],
        [-14.471, -20.161],
        [-12.683, -19.17],
        [-6.024, -19.614],
        [-5.65, -20.628],
        [-5.131, -20.259],
        [8.182, -18.532],
        [8.712, -18.852],
        [-24.698, -19.1],
        [-25.12, -19.487],
        [-26.136, -18.658],
        [-30.643, -19.715],
    ]) {
        plantedBed(x, z, 2.327 + 0.324 * Math.sin(x * 3.749), 2);
    }

    for (const u of [GREEN_TOWER_TALL_AXIS, GREEN_TOWER_LOW_AXIS]) {
        glow(f, u - 1.841, greenTowerFront - 2.384, 3.531, 0xff_db_a8);
        glow(f, u + 1.841, greenTowerFront - 2.384, 3.531, 0xff_db_a8);

        for (const j of [-3.759, -1.086, 1.086, 3.759]) {
            block(f, u + j, door + 0.303, 0.257, 0.368, 3.81, 'rail');
        }
    }

    for (const [x, z, w, d] of [
        [-13.664, -21.248, 44.776, 9.236],
        [9.635, -19.128, 9.358, 5.15],
        [20.29, -15.882, 12.337, 4.071],
        [-34.068, -10.511, 3.02, 13.639],
        [-12.743, 0.721, 44.282, 2.953],
        [32.957, 1.782, 3.852, 34.166],
        [22.347, 19.464, 24.935, 2.858],
        [11.897, 9.159, 4.123, 19.957],
    ]) {
        block(f, x, z, w, d, 0.586);
    }

    for (const [x, z] of greenTowerBollards) {
        block(f, x, z, 0.108, 0.122, 0.76, 'rail');
    }

    glow(f, -7.446, 0.065, 3.418);
    glow(f, 12.961, 5.637, 3.642);

    for (const z of [-5.744, 1.472, 10.521, 15.278]) {
        glow(f, 32.024, z, 3.418);
    }

    glow(f, 19.506, -14.079, 3.316, 0xff_74_5e);
    path(f, 34.017, -11.532, 34.017, 17.974, 1.156);
};
