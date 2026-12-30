import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

export const ARCHES_WEST = -56.943;
export const ARCHES_NORTH = -46.094;
export const ARCHES_SOUTH = 46.046;
export const ARCHES_EAST = 60.479;
export const ARCHES_RED_WING_X = -60.488;
export const ARCHES_BAY_X = -14.671;
export const ARCHES_INNER_WALL = -31.447;
export const ARCHES_BACK_WALL = -20.077;
export const ARCHES_TOWER_WEST = -53.001;
export const ARCHES_TOWER_NORTH = -42.019;
export const ARCHES_TOWER_SOUTH = 44.191;
export const ARCHES_TOWER_EAST = 55.953;
export const ARCHES_YARD_WEST = -33.088;
export const ARCHES_YARD_NORTH = -21.152;
export const ARCHES_SILL_HEIGHT = 0.847;
export const ARCHES_DECK_HEIGHT = 8.396;
export const ARCHES_FLOOR_HEIGHT = 3.003;
export const ARCHES_FLOOR_COUNT = 15;
export const ARCHES_PARAPET_HEIGHT = ARCHES_DECK_HEIGHT + ARCHES_FLOOR_HEIGHT * ARCHES_FLOOR_COUNT;
export const ARCHES_ROOF_HEIGHT = ARCHES_PARAPET_HEIGHT + 1.348;
export const archesEntrances = [-3.617, 15.417, 34.451];
export const archesFrontBays = [-6.171, 14.617, 35.405];

export const archesTwinLights = [
    [-63.366, -39.827],
    [-63.382, -29.073],
    [-63.411, -17.946],
    [-63.047, -8.589],
    [-62.799, 1.363],
    [-62.786, 9.712],
    [-62.796, 19.875],
    [-62.732, 28.594],
    [-62.747, 39.135],
];

export const archesBollards = [
    ...Array.from({length: 7}, (_, i) => [-56.319 + 3.717 * i, 50.967]),
    ...Array.from({length: 14}, (_, i) => [14.749 + 3.411 * i, -51.429]),
    ...Array.from({length: 4}, (_, i) => [66.723, -20.061 - i * 2.774]),
    ...Array.from({length: 8}, (_, i) => [-63.808, -13.183 + i * 0.914]),
];

export const archesLobbies = [
    [-31.461, -7.55, Math.PI * 1.5],
    [-31.461, 14.537, Math.PI * 1.5],
    [-31.461, 36.539, Math.PI * 1.5],
    [-21.441, ARCHES_BACK_WALL, 0],
    [-0.186, ARCHES_BACK_WALL, 0],
    [21.411, ARCHES_BACK_WALL, 0],
    [45.061, -17.287, 0],
    [56.16, -21.273, Math.PI * 1.5],
];

export const archesOuterLoop = [
    [ARCHES_RED_WING_X, -39.103],
    [-60.113, -41.226],
    [-59.129, -43.174],
    [-57.221, -44.814],
    [-55.276, -45.738],
    [-52.84, ARCHES_NORTH],
    [54.619, ARCHES_NORTH],
    [56.833, -45.695],
    [58.628, -44.748],
    [59.868, -43.119],
    [60.414, -41.687],
    [ARCHES_EAST, -39.983],
    [ARCHES_EAST, -24.968],
    [56.148, -24.968],
    [56.148, -17.268],
    [42.554, -17.268],
    [42.554, ARCHES_BACK_WALL],
    [ARCHES_INNER_WALL, ARCHES_BACK_WALL],
    [ARCHES_INNER_WALL, ARCHES_SOUTH],
    [-49.948, ARCHES_SOUTH],
    [-52.519, 45.728],
    [-54.497, 44.859],
    [-56.11, 43.423],
    [ARCHES_WEST, 41.244],
    [ARCHES_WEST, ARCHES_BAY_X],
    [-58.941, ARCHES_BAY_X],
    [ARCHES_RED_WING_X, -16.826],
];

export const getPionerskaya30K9Outline = b =>
    archesOuterLoop.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + z * b.c + x * b.s),
    ]);

// a continuous row of shop windows faces Lermontova, with parking on both sides of the aisle
export const preparePionerskaya30K9Yard = (
    cityData,
    {estate, tiles, apron, block, glow, pad, lot, path},
) => {
    const {f, railing, plantedBed, bench, tree} = estate(20);

    addBuildingVolumes(cityData.architecture[20], f, [
        [
            ARCHES_TOWER_WEST,
            ARCHES_TOWER_NORTH,
            ARCHES_TOWER_EAST,
            ARCHES_YARD_NORTH,
            ARCHES_ROOF_HEIGHT,
        ],
        [
            ARCHES_TOWER_WEST,
            ARCHES_YARD_NORTH,
            ARCHES_YARD_WEST,
            ARCHES_TOWER_SOUTH,
            ARCHES_ROOF_HEIGHT,
        ],
        [ARCHES_RED_WING_X, ARCHES_NORTH, ARCHES_EAST, ARCHES_BACK_WALL, ARCHES_DECK_HEIGHT],
        [ARCHES_WEST, ARCHES_BACK_WALL, ARCHES_INNER_WALL, ARCHES_SOUTH, ARCHES_DECK_HEIGHT],
    ]);

    const tile = (x, z, u, v, material = 3, h = 0.028) =>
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

    const rail = (x, z, u, v) => railing(x, z, u, v, 0x35_31_2d, 0.742, 9);
    tile(-66.732, -51.938, 61.968, -43.126);
    tile(-65.153, -43.127, -54.319, -15.27);
    tile(-63.021, -15.271, -56.427, 47.525);
    tile(-65.902, -44.134, -65.154, -16.761);
    tile(-65.914, -16.759, -63.018, -6.991);
    tile(-65.51, 30.897, -63.021, 37.816);
    tile(-65.786, 42.482, -63.019, 47.532);
    tile(-65.776, 47.531, -29.332, 51.631);
    tile(-56.429, 42.927, -29.397, 47.561);
    tile(61.959, -51.93, 69.511, -45.613);
    tile(58.248, -45.614, 68.428, -18.022);
    tile(55.614, -25.118, 58.239, -17.212);
    tile(42.317, -17.948, 67.386, -14.233);
    tile(-31.889, -20.916, 42.339, -14.805, 2);
    tile(-31.947, -14.816, -24.179, 46.224, 2);
    tile(-29.443, 46.219, -24.171, 51.627, 2);
    apron(f, -81.277, -65.632, 65.674, -51.916);
    apron(f, -67.341, -51.915, -65.815, 47.529);
    apron(f, -81.279, -51.902, -67.345, 47.539);
    apron(f, -78.079, 47.537, -65.773, 56.288);
    apron(f, -65.788, 51.626, -23.32, 56.293);
    apron(f, -24.176, -14.814, -20.413, 52.364);
    apron(f, -27.401, -14.8, 66.422, -10.761);
    apron(f, 68.417, -48.821, 73.522, -15.347);
    lot(f, -15.575, -61.821);
    lot(f, -72.481, 13.251);

    for (const [x, code] of [
        [-60.82, '111011101011'],
        [-26.273, '110111100111'],
        [8.26, '010110111101'],
        [37.102, '11101011'],
    ]) {
        pad(
            f,
            x,
            -61.624,
            0,
            Array.from(code, c => c === '1'),
            2.841,
        );
    }

    for (const [x, z] of archesBollards) {
        block(f, x, z, 0.108, 0.115, 0.777, 'rail');
    }

    for (const [x, z] of archesTwinLights) {
        block(f, x, z, 0.153, 0.149, 4.823, 'rail');
        glow(f, x, z, 4.452, 0xff_dd_97);
    }

    for (const [x, z, a] of archesLobbies) {
        block(f, x - 1.228 * Math.sin(a), z + 1.228 * Math.cos(a), 8.428, 2.453, 3.825, 'wall', a);
        block(f, x - 3.201 * Math.sin(a), z + 3.201 * Math.cos(a), 2.449, 1.547, 0.68, 'wall', a);
        glow(f, x - 2.934 * Math.sin(a), z + 2.934 * Math.cos(a), 3.12);
    }

    for (const z of archesEntrances) {
        block(f, ARCHES_WEST - 0.838, z, 1.709, 4.119, 0.783);
        glow(f, ARCHES_WEST - 1.346, z, 3.447);
    }

    block(f, -57.714, -43.623, 6.91, 3.084, 0.841, 'wall', Math.PI * 0.75);
    block(f, 44.742, -47.394, 6.174, 2.753, 0.72);
    block(f, 15.734, -46.873, 14.448, 1.613, 6.336);

    for (const [x, z] of [
        [-58.637, -44.392],
        [-60.981, -20.61],
        [13.124, -47.951],
        [17.71, -48.089],
        [44.198, -47.831],
        [60.75, -28.631],
    ]) {
        glow(f, x, z, 3.365);
    }

    for (const [a, b] of [
        [-6.861, 11.967],
        [18.032, 30.889],
        [37.821, 42.345],
    ]) {
        rail(-62.886, a, -65.577, a);
        rail(-62.939, b, -65.492, b);
        rail(-65.633, a, -65.496, b);

        for (let d = a + 0.761; d < b; d += 1.38) {
            plantedBed(-64.281, d, 0.588, 3);

            if (Math.cos(d) < 0.15) {
                plantedBed(-65.007, d + 0.356, 0.524, 0);
            }
        }
    }

    for (const [x, z] of [
        [-62.097, -28.376],
        [-62.226, -22.978],
        [-62.314, -1.114],
        [-62.138, 2.712],
        [-62.056, 13.517],
        [-62.012, 18.742],
        [-62.271, 27.154],
        [-62.191, 38.163],
    ]) {
        bench(x, z, Math.PI * 0.5);
    }

    for (let i = 0; i < 7; i++) {
        const z = -66.925 + Math.cos(i) * 0.795;
        tree(-16.332 + i * 7.866, z - 3.642, 4.66 + (i % 3) * 1.01, 6);
    }

    for (const [u, v] of [
        [63.778, -46.447],
        [67.863, -36.214],
        [65.719, -21.746],
    ]) {
        for (let i = 0; i < 4; i++) {
            plantedBed(u + Math.cos(i) * 1.533, v + Math.sin(i) * 0.67, 0.623 + i * 0.097, 2);
        }
    }

    path(f, -64.837, -48.833, 57.662, -48.851, 1.403);
};
