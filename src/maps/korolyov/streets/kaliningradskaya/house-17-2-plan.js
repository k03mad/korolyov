import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

export const HOUSE17_FLOOR_HEIGHT = 2.878;
export const HOUSE17_BASE_HEIGHT = 1.023;
export const HOUSE17_EAVES = HOUSE17_BASE_HEIGHT + HOUSE17_FLOOR_HEIGHT * 17;
export const getHouse17FloorLevel = i => HOUSE17_BASE_HEIGHT + HOUSE17_FLOOR_HEIGHT * i;

// two inner elevations. The glazed noses alternate with projecting open landings
export const HOUSE17_ORIEL_DEPTH = 1.275;
export const HOUSE17_ORIEL_SHOULDER = 2.678;
export const HOUSE17_ORIEL_NOSE = 1.137;
export const HOUSE17_LANDING_HALF_WIDTH = 3.114;
export const BLOCK17_TWO_WEST = -14.537;
export const BLOCK17_TWO_SOUTH = -25.307;
export const BLOCK17_TWO_END_CAP = 31.608;
export const BLOCK17_TWO_SIDE = -38.251;
export const BLOCK17_TWO_BACK = -27.471;
export const BLOCK17_TWO_END = 38.163;
export const BLOCK17_TWO_CORNER = -22.961;

export const block17TwoLongWingStairs = [-5.548, 24.986],
    block17TwoShortWingStairs = [-20.143, 1.099];

export const block17TwoWindowAxes = block17TwoLongWingStairs.flatMap(x => [x - 8.433, x + 8.433]);

export const BLOCK17_TWO_DEPTH = 3.048,
    BLOCK17_TWO_EXTENDED_DEPTH = 4.467;

export const getHouse17LandingOutline = (x, h) => [
    [x - HOUSE17_LANDING_HALF_WIDTH, 0],
    [x - HOUSE17_LANDING_HALF_WIDTH, h],
    [x + HOUSE17_LANDING_HALF_WIDTH, h],
    [x + HOUSE17_LANDING_HALF_WIDTH, 0],
];

export const getHouse17OrielOutline = x => [
    [x - HOUSE17_ORIEL_SHOULDER, 0],
    [x - HOUSE17_ORIEL_NOSE, HOUSE17_ORIEL_DEPTH],
    [x + HOUSE17_ORIEL_NOSE, HOUSE17_ORIEL_DEPTH],
    [x + HOUSE17_ORIEL_SHOULDER, 0],
];

export const block17TwoRearCorners = [
    [BLOCK17_TWO_SIDE, BLOCK17_TWO_CORNER],
    [-34.012, BLOCK17_TWO_CORNER],
    [-34.012, BLOCK17_TWO_BACK],
    [17.904, BLOCK17_TWO_BACK],
    [19.556, -30.631],
    [32.536, -30.631],
    [33.847, BLOCK17_TWO_BACK],
    [BLOCK17_TWO_END, BLOCK17_TWO_BACK],
];

export const getKaliningradskaya17Block2Outline = b => {
    const front = block17TwoLongWingStairs.flatMap((x, i) => [
        ...getHouse17OrielOutline(block17TwoWindowAxes[2 * i]),
        ...getHouse17LandingOutline(x, BLOCK17_TWO_DEPTH),
        ...getHouse17OrielOutline(block17TwoWindowAxes[2 * i + 1]),
    ]);

    const other = block17TwoShortWingStairs.flatMap(x =>
        getHouse17LandingOutline(x, BLOCK17_TWO_EXTENDED_DEPTH),
    );

    front.reverse();
    other.reverse();

    const path = [
        ...block17TwoRearCorners,
        [BLOCK17_TWO_END, BLOCK17_TWO_WEST],
        ...front.map(([x, z]) => [x, BLOCK17_TWO_WEST + z]),
        [BLOCK17_TWO_SOUTH, BLOCK17_TWO_WEST],
        ...other.map(([x, z]) => [BLOCK17_TWO_SOUTH + z, -x]),
        [BLOCK17_TWO_SOUTH, BLOCK17_TWO_END_CAP],
        [BLOCK17_TWO_SIDE, BLOCK17_TWO_END_CAP],
    ];

    return path.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + x * b.s + z * b.c),
    ]);
};

export const prepareKaliningradskaya17Block2Yard = (
    cityData,
    {estate, glow, pave, path, block},
) => {
    const b = cityData.architecture[2672];
    const {f} = estate(b.id);

    addBuildingVolumes(b, f, [
        [
            BLOCK17_TWO_SIDE,
            BLOCK17_TWO_CORNER,
            BLOCK17_TWO_SOUTH,
            BLOCK17_TWO_END_CAP,
            HOUSE17_EAVES + 3.342,
        ],
        [-34.031, BLOCK17_TWO_BACK, BLOCK17_TWO_END, BLOCK17_TWO_WEST, HOUSE17_EAVES + 3.327],
        [19.011, -30.69, 32.916, BLOCK17_TWO_BACK, HOUSE17_EAVES + 3.106],
        ...block17TwoLongWingStairs.map(x => [
            x - HOUSE17_LANDING_HALF_WIDTH,
            BLOCK17_TWO_WEST - 2,
            x + HOUSE17_LANDING_HALF_WIDTH,
            BLOCK17_TWO_WEST + BLOCK17_TWO_DEPTH,
            HOUSE17_EAVES + 6.621,
        ]),
        ...block17TwoShortWingStairs.map(x => [
            BLOCK17_TWO_SOUTH - 1,
            -x - HOUSE17_LANDING_HALF_WIDTH,
            BLOCK17_TWO_SOUTH + BLOCK17_TWO_EXTENDED_DEPTH,
            -x + HOUSE17_LANDING_HALF_WIDTH,
            HOUSE17_EAVES + 6.605,
        ]),
    ]);

    for (const x of block17TwoLongWingStairs) {
        const u = x - 4.431;
        pave(f, x - 6.445, BLOCK17_TWO_WEST - 0.14, x + 3.272, BLOCK17_TWO_WEST + 12.054, 6);
        glow(f, u, BLOCK17_TWO_WEST + 1.655, 3.407);
        glow(f, x, BLOCK17_TWO_WEST + BLOCK17_TWO_DEPTH + 0.27, 3.206);
    }

    for (const x of block17TwoShortWingStairs) {
        pave(f, BLOCK17_TWO_SOUTH - 0.131, -x - 3.543, BLOCK17_TWO_SOUTH + 12.045, -x + 6.512, 6);
        glow(f, BLOCK17_TWO_SOUTH + 2.641, -x + 4.397, 3.353);
        glow(f, BLOCK17_TWO_SOUTH + BLOCK17_TWO_EXTENDED_DEPTH + 0.34, -x, 3.226);
    }

    // the stairs by the outer corner and the hatches have their own roofs and foundations
    glow(f, 37.231, BLOCK17_TWO_BACK - 2.291, 3.822);
    block(f, 36.777, -29.111, 3.035, 3.045, 1.361);
    block(f, 39.563, -29.426, 2.677, 1.33, 1.017);
    block(f, BLOCK17_TWO_END + 1.067, -24.395, 2.135, 4.422, 2.661);
    block(f, 29.046, -31.814, 4.628, 2.233, 2.068);
    block(f, -33.669, BLOCK17_TWO_END_CAP + 1.095, 5.811, 2.039, 1.989);
    block(f, -27.063, BLOCK17_TWO_END_CAP + 0.856, 3.5, 1.625, 1.353);
    glow(f, -25.976, BLOCK17_TWO_END_CAP + 0.511, 3.287);
    path(f, 41.125, -29.478, 46.291, -29.544, 1.538);
    path(f, 41.278, -32.472, 40.459, -19.528, 1.361);
    path(f, 32.615, -32.967, 41.798, -32.497, 1.664);
};
