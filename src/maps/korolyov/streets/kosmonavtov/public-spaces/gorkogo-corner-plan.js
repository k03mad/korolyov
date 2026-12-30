import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
export const GORKOGO_CORNER_ROOF_HEIGHT = 42.977;

export const GORKOGO_CORNER_EAST = -71.35,
    GORKOGO_CORNER_WEST = 70.841;

export const GORKOGO_CORNER_INNER_WALL = 9.946;
export const GORKOGO_CORNER_STREET_WALL = 24.451;
export const GORKOGO_CORNER_SETBACK = 22.313;
export const GORKOGO_CORNER_SPAN = (GORKOGO_CORNER_WEST - GORKOGO_CORNER_EAST) / 7;

export const gorkogoCornerAxes = Array.from(
    {length: 7},
    (_, i) => GORKOGO_CORNER_EAST + (i + 0.5) * GORKOGO_CORNER_SPAN,
);

export const GORKOGO_CORNER_OUTER_WALL = 6.85;

// outside, seven lift cores face Gorky Street, one more turns west with the wing
export const gorkogoCornerEastWall = [
    [GORKOGO_CORNER_EAST, GORKOGO_CORNER_INNER_WALL],
    [GORKOGO_CORNER_EAST, -1.061],
    [-82.727, -1.061],
    [-82.727, 5.189],
    [-84.611, 5.189],
    [-84.611, 9.441],
    [-79.147, 9.441],
    [-79.147, 10.451],
    [-79.147, 17.386],
    [GORKOGO_CORNER_EAST, 17.386],
];

export const gorkogoCornerWestWall = [
    [GORKOGO_CORNER_WEST, 18.79],
    [78.786, 18.79],
    [78.786, 11.596],
    [78.786, 10.61],
    [82.729, 10.61],
    [82.729, 6.608],
    [80.678, 6.608],
    [80.678, -6.768],
    [82.729, -6.768],
    [82.729, -10.692],
    [83.019, -10.692],
    [83.019, -16.78],
    [82.729, -16.78],
    [82.729, -20.893],
    [80.678, -20.893],
    [80.678, -24.316],
    [GORKOGO_CORNER_WEST, -24.316],
    [GORKOGO_CORNER_WEST, GORKOGO_CORNER_INNER_WALL],
];

export const getGorkogoCornerOutline = b => {
    const front = gorkogoCornerAxes.flatMap(x => [
        [x - GORKOGO_CORNER_OUTER_WALL, GORKOGO_CORNER_SETBACK],
        [x - GORKOGO_CORNER_OUTER_WALL, GORKOGO_CORNER_STREET_WALL],
        [x + GORKOGO_CORNER_OUTER_WALL, GORKOGO_CORNER_STREET_WALL],
        [x + GORKOGO_CORNER_OUTER_WALL, GORKOGO_CORNER_SETBACK],
    ]);

    front[0][0] = GORKOGO_CORNER_EAST;
    front[1][0] = GORKOGO_CORNER_EAST;
    front.at(-1)[0] = GORKOGO_CORNER_WEST;
    front.at(-2)[0] = GORKOGO_CORNER_WEST;
    front.shift();
    front.pop();
    const edge = [...gorkogoCornerEastWall, ...front, ...gorkogoCornerWestWall];
    b.w = 169.222;
    b.l = 48.902;

    edge.reverse();

    return edge.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + x * b.s + z * b.c),
    ]);
};

export const prepareGorkogoCornerYard = (cityData, {estate, hedge, pad, path, lot}) => {
    const {f, porch, tree, plantedBed, bench} = estate(5192);
    const b = cityData.architecture[5192];

    addBuildingVolumes(b, f, [
        [
            GORKOGO_CORNER_EAST,
            GORKOGO_CORNER_INNER_WALL,
            GORKOGO_CORNER_WEST,
            GORKOGO_CORNER_SETBACK,
            GORKOGO_CORNER_ROOF_HEIGHT,
        ],
        ...gorkogoCornerAxes.map(x => [
            x - GORKOGO_CORNER_OUTER_WALL,
            GORKOGO_CORNER_SETBACK - 3.118,
            x + GORKOGO_CORNER_OUTER_WALL,
            GORKOGO_CORNER_STREET_WALL,
            GORKOGO_CORNER_ROOF_HEIGHT + 1.972,
        ]),
        [
            -82.727,
            -1.061,
            GORKOGO_CORNER_EAST,
            GORKOGO_CORNER_INNER_WALL,
            GORKOGO_CORNER_ROOF_HEIGHT,
        ],
        [-79.147, 9.441, GORKOGO_CORNER_EAST, 17.386, GORKOGO_CORNER_ROOF_HEIGHT + 2.037],
        [GORKOGO_CORNER_WEST, -24.316, 81.791, 10.61, GORKOGO_CORNER_ROOF_HEIGHT],
        [GORKOGO_CORNER_WEST, 10.61, 78.786, 18.79, GORKOGO_CORNER_ROOF_HEIGHT + 1.992],
    ]);

    for (const [i, x] of gorkogoCornerAxes.entries()) {
        porch(x, GORKOGO_CORNER_STREET_WALL);
        path(f, x, 27.295, x, 35.501, 3.713);
        const s = i % 2 ? -1 : 1;
        bench(x + 4.053 * s, 26.556);
        tree(x - 6.272 * s, 29.872, 11.77 + 2.83 * Math.cos(i), i % 3 ? 0 : 6);

        if (i % 2 === 0) {
            tree(x + 9.971, 27.663, 15.669, 6);
        }

        for (let j = 0; j < 6; j++) {
            plantedBed(
                x - s * (3.28 + j * 1.162),
                25.536,
                0.863 + Math.sin(j) * 0.427,
                j % 2 ? 1 : 0,
            );

            plantedBed(
                x + s * (3.86 + j * 1.118),
                25.195,
                1.231 + Math.cos(j + i) * 0.294,
                j % 4 ? 2 : 0,
            );
        }

        const a = 29.869 + i * 0.044;
        const used = Array.from(i % 3 === 0 ? '011' : '101', v => v === '1');
        pad(f, x + 6.84, a + 1.647, 0, used, 2.657);
        lot(f, x + 6.84, a + 1.647);

        for (const innerSide of [-1, 1]) {
            const u = x + innerSide * (3.71 + Math.cos(i + 0.43 * innerSide) * 2.527);
            const z = 4.662 + Math.sin(i - 0.947 * innerSide) * 2.454;
            tree(u, z, 12.58 + 4.73 * Math.sin(i + innerSide), i % 3 ? 6 : 0);
            tree(u + 1.739, z - 6.493, 10.87 + Math.sin(i) * 1.47, i % 2 ? 0 : 3);

            if (innerSide > 0) {
                tree(u - 2.262, z - 11.877, 15.193, i % 2 ? 6 : 0);
            }

            for (let j = 0; j < 4; j++) {
                plantedBed(
                    u + Math.cos(j * 2.114) * 1.588,
                    z + Math.sin(j * 0.854) * 1.621,
                    1.407 + Math.sin(j + i) * 0.463,
                    2,
                );
            }
        }

        if (i > 0 && i < 6) {
            hedge(f, x - 8.042, 7.976, x + 7.86, 7.976, 0.711 + 0.137 * Math.sin(i), 11);
        }
    }

    path(f, gorkogoCornerAxes[0] - 5.41, 27.984, gorkogoCornerAxes[6] + 1.485, 27.984, 1.538);
    porch(83.019, -13.741, -PI * 0.5);
    path(f, 85.339, -13.741, 97.322, -13.741, 3.811);
    bench(85.484, -9.613, -PI * 0.5);
    tree(86.143, -4.186, 13.722, 0);
    tree(89.696, 3.594, 15.361, 6);
    tree(-87.16, 1.74, 10.814, 6);

    for (const [i, x] of [51.93, 57.02, 61.73, 64.63].entries()) {
        tree(x, -22.197 + i * 6.418, 13.61 + 2.74 * Math.cos(i), i % 2 ? 6 : 0);
    }
};
