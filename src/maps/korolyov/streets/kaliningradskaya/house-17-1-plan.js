import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

import {
    HOUSE17_EAVES,
    getHouse17OrielOutline,
    getHouse17LandingOutline,
} from './house-17-2-plan.js';

export const BLOCK17_ONE_STREET_SIDE = 41.177;
export const BLOCK17_ONE_BLIND_WALL = 35.631;
export const BLOCK17_ONE_EAST = 37.794;
export const BLOCK17_ONE_WEST = -38.469;
export const BLOCK17_ONE_LEFT_EDGE = -44.521;
export const BLOCK17_ONE_PORTICO = 24.574;
export const BLOCK17_ONE_NORTH = 26.754;
export const BLOCK17_ONE_INNER_DEPTH = 3.967;
export const BLOCK17_ONE_FRONT_DEPTH = 3.038;
export const BLOCK17_ONE_FIRST_DEPTH = 3.632;
export const block17OneCentralAxes = [-5.562, 24.972];
export const block17OnePorches = [-8.723, 12.519, 33.761];
export const BLOCK17_ONE_FIRST_AXIS = -28.217;
export const block17OneBays = block17OneCentralAxes.flatMap(x => [x - 8.433, x + 8.433]);

export const block17OneInnerCorner = [
    [BLOCK17_ONE_NORTH, BLOCK17_ONE_PORTICO],
    [BLOCK17_ONE_NORTH, 14.18],
    [24.356, 14.18],
    [22.716, 12.316],
    [22.716, -0.419],
    [24.072, -2.163],
    [BLOCK17_ONE_NORTH, -2.163],
    [BLOCK17_ONE_NORTH, -16.346],
    [24.356, -16.346],
    [22.716, -18.21],
    [22.716, -30.945],
    [24.072, -32.689],
    [BLOCK17_ONE_NORTH, -32.689],
    [BLOCK17_ONE_NORTH, BLOCK17_ONE_WEST],
];

export const block17OneWallJoint = [
    [BLOCK17_ONE_BLIND_WALL, 16.909],
    [37.669, 16.909],
    [40.607, 16.793],
    [BLOCK17_ONE_STREET_SIDE, 16.741],
];

// each wing has its own pitch. The three risers alternate with glazed balconies on the east
export const getKaliningradskaya17Block1Outline = b => {
    const front = block17OneCentralAxes.flatMap((x, i) => [
        ...getHouse17OrielOutline(block17OneBays[2 * i]),
        ...getHouse17LandingOutline(x, BLOCK17_ONE_FRONT_DEPTH),
        ...getHouse17OrielOutline(block17OneBays[2 * i + 1]),
    ]);

    const first = getHouse17LandingOutline(BLOCK17_ONE_FIRST_AXIS, BLOCK17_ONE_FIRST_DEPTH);

    const porches = block17OnePorches.flatMap(x =>
        getHouse17LandingOutline(x, BLOCK17_ONE_INNER_DEPTH),
    );

    front.reverse();
    first.reverse();
    porches.reverse();

    const path = [
        ...block17OneInnerCorner,
        [BLOCK17_ONE_STREET_SIDE, BLOCK17_ONE_WEST],
        ...front.map(([x, z]) => [BLOCK17_ONE_STREET_SIDE + z, -x]),
        ...block17OneWallJoint.toReversed(),
        ...first.map(([x, z]) => [BLOCK17_ONE_BLIND_WALL + z, -x]),
        [BLOCK17_ONE_BLIND_WALL, BLOCK17_ONE_EAST],
        [BLOCK17_ONE_LEFT_EDGE, BLOCK17_ONE_EAST],
        [BLOCK17_ONE_LEFT_EDGE, BLOCK17_ONE_PORTICO],
        ...porches.map(([u, v]) => [-u, BLOCK17_ONE_PORTICO - v]),
    ];

    return path.flatMap(([x, z]) => [
        10 * (b.x + x * b.c - z * b.s),
        10 * (b.z + x * b.s + z * b.c),
    ]);
};

export const block17OnePanelBays = [-24.579, 5.948];
const doors = [block17OnePanelBays[0] - 1.902, -15.27, block17OnePanelBays[1] + 1.902, 18.121];
export const block17OneStall = [60.675, 19.841, 2.112, 11.436];

export const prepareKaliningradskaya17Block1Garden = (
    cityData,
    {estate, glow, pave, tiles, path, block, pad, apron},
) => {
    const b = cityData.architecture[2836];
    const {f, railing, tree, plantedBed} = estate(2836);

    addBuildingVolumes(b, f, [
        [
            BLOCK17_ONE_LEFT_EDGE,
            BLOCK17_ONE_PORTICO,
            BLOCK17_ONE_BLIND_WALL,
            BLOCK17_ONE_EAST,
            HOUSE17_EAVES + 3.374,
        ],
        [
            BLOCK17_ONE_NORTH,
            BLOCK17_ONE_WEST,
            BLOCK17_ONE_STREET_SIDE,
            16.866,
            HOUSE17_EAVES + 3.373,
        ],
        [
            BLOCK17_ONE_NORTH,
            16.814,
            BLOCK17_ONE_BLIND_WALL,
            BLOCK17_ONE_PORTICO,
            HOUSE17_EAVES + 3.371,
        ],
        ...block17OnePanelBays.map(z => [
            22.721,
            z - 5.896,
            BLOCK17_ONE_NORTH,
            z + 6.848,
            HOUSE17_EAVES + 3.361,
        ]),
        ...block17OnePorches.map(x => [
            -x - 3.136,
            BLOCK17_ONE_PORTICO - BLOCK17_ONE_INNER_DEPTH,
            -x + 3.136,
            BLOCK17_ONE_PORTICO + 1.116,
            HOUSE17_EAVES + 6.639,
        ]),
        ...block17OneCentralAxes.map(u => [
            BLOCK17_ONE_STREET_SIDE - 2,
            -u - 3.13,
            BLOCK17_ONE_STREET_SIDE + BLOCK17_ONE_FRONT_DEPTH,
            -u + 3.13,
            HOUSE17_EAVES + 6.636,
        ]),
        [
            BLOCK17_ONE_BLIND_WALL,
            25.104,
            BLOCK17_ONE_BLIND_WALL + BLOCK17_ONE_FIRST_DEPTH,
            31.33,
            HOUSE17_EAVES + 6.637,
        ],
    ]);

    for (const x of block17OnePorches) {
        pave(f, -x - 3.822, 13.268, -x + 6.249, BLOCK17_ONE_PORTICO + 0.129, 6);
        glow(f, -x + 4.41, BLOCK17_ONE_PORTICO - 1.855, 3.319);
        glow(f, -x, BLOCK17_ONE_PORTICO - BLOCK17_ONE_INNER_DEPTH - 0.1, 3.242);
    }

    for (const z of doors) {
        const l = z === -15.27 || z > 12 ? 26.591 : 22.711;
        pave(f, 11.976, z - 2.67, l + 1.39, z + 2.557, 6);
        glow(f, l - 1.518, z, 3.498);
    }

    for (const u of block17OneCentralAxes) {
        glow(f, BLOCK17_ONE_STREET_SIDE + BLOCK17_ONE_FRONT_DEPTH + 0.274, -u, 3.168);

        for (const s of [-1, 1]) {
            const z = -u + 4.431 * s;
            glow(f, BLOCK17_ONE_STREET_SIDE + 1.686, z, 3.845);
            block(f, BLOCK17_ONE_STREET_SIDE + 1.843, z, 3.696, 2.644, 0.699);
        }
    }

    glow(
        f,
        BLOCK17_ONE_BLIND_WALL + BLOCK17_ONE_FIRST_DEPTH + 0.144,
        -BLOCK17_ONE_FIRST_AXIS,
        3.168,
    );

    path(
        f,
        BLOCK17_ONE_LEFT_EDGE - 1.443,
        BLOCK17_ONE_PORTICO - 1.173,
        BLOCK17_ONE_LEFT_EDGE - 1.445,
        BLOCK17_ONE_EAST + 1.427,
        1.574,
    );

    block(f, 42.018, -9.279, 1.677, 9.491, 3.822);
    block(f, BLOCK17_ONE_BLIND_WALL + 1.211, 34.823, 2.141, 4.369, 2.273);
    block(f, ...block17OneStall, 4.162);
    const [u, v, w, d] = block17OneStall;
    block(f, u + w * 0.5 + 0.225, v + d * 0.266, 0.502, 4.636, 0.923);
    glow(f, u + 1.068, v + 2.841, 2.759, 0xfc_ec_be);
    glow(f, u + 1.043, v - 2.861, 2.774, 0xfc_e6_ba);

    tiles(f, [
        [59.281, -39.366],
        [60.549, -39.366],
        [62.894, 31.592],
        [58.618, 31.661],
    ]);

    tiles(
        f,
        [
            [BLOCK17_ONE_STREET_SIDE - 0.115, -42.918],
            [49.446, -42.788],
            [50.844, 16.897],
            [BLOCK17_ONE_STREET_SIDE - 0.11, 16.827],
        ],
        true,
    );

    tiles(
        f,
        [
            [BLOCK17_ONE_BLIND_WALL - 0.124, 16.843],
            [50.827, 16.894],
            [51.318, 31.828],
            [BLOCK17_ONE_BLIND_WALL - 0.114, 31.877],
        ],
        true,
    );

    path(f, 46.365, 29.418, 45.687, 41.553, 2.283);
    path(f, 40.234, -41.302, 13.963, -41.283, 2.422);

    const spots = [
        [16.062, '1101011'],
        [-10.367, '111010111'],
        [-35.318, '11011'],
    ];

    for (const [z, cars] of spots) {
        pad(
            f,
            50.308 - z * 0.007,
            z,
            -Math.PI * 0.5,
            Array.from(cars, k => k === '1'),
            2.672,
        );
    }

    apron(f, 49.19, 26.017, 54.181, 30.923);

    for (const [x, z, height, style] of [
        [40.422, 23.447, 9.481, 3],
        [40.819, 30.431, 8.678, 6],
        [41.036, 35.516, 10.125, 0],
        [33.046, 39.71, 8.189, 3],
        [31.139, 39.895, 8.431, 6],
        [45.999, -5.398, 8.61, 0],
        [45.669, -14.743, 8.974, 3],
        [44.456, -39.372, 8.811, 2],
    ]) {
        tree(x, z, height, style, true);
    }

    for (let i = 0; i < 11; i++) {
        plantedBed(
            34.894 - 2.07 * i,
            39.72 + Math.sin(4 * i) * 0.174,
            1.179 + Math.sin(i * 1.711) * 0.233,
        );
    }

    railing(18.614, 40.329, 35.531, 39.871, 0x36_6c_45, 0.642);

    for (const z of [-27.211, 7.856]) {
        block(f, 21.786, z, 2.382, 3.392, 0.519);
    }
};
