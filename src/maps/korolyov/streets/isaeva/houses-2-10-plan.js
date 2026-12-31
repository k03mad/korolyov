import {rect} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

// the service drive follows the tiled entrances and turns before the low shopping arcade
export const adjustIsaevaDriveways = (links, sides) => {
    const lane = links[2248];
    const before = lane[5].slice(0, 8);
    const after = lane[5].slice(16);

    const driveway = [
        -5576, -11_049, -5536, -11_021, -5491, -11_000, -5120, -10_962, -4405, -10_912, -4295,
        -10_903, -4242, -10_903, -4191, -10_896, -4131, -10_873, -4061, -10_835, -3983, -10_790,
        -3707, -10_649, -3642, -10_622, -3546, -10_599, -3437, -10_589,
    ];

    const end = (before.length + driveway.length) / 2;
    lane[5] = [...before, ...driveway, ...after];
    lane[6] = [0, 3, end, end + 2, end + 4];
    sides[2184][1].splice(0, 2, -5120, -10_962);
};

export const isaevaWestWalk = {left: -21.836, right: -17.965, cap: 4.245};
export const isaevaShopDrive = {left: -3.498, right: 7.691, cap: 4.232};

export const isaevaWindowLayouts = new Map([
    [115, [-56.773, -30.419, -4.065, 22.289, 48.643]],
    [116, [-26.261, 0.093, 26.447]],
    [5644, [-52.708, -26.354, 0, 26.354, 52.708]],
    [5678, [-26.354, 0, 26.354]],
    [5705, [-39.531, -13.177, 13.177, 39.531]],
    [15_004, [0]],
]);

// the easternmost staircase belongs to a separate building across a narrow gap
export const addIsaeva10Plot = add => {
    add({
        origin: [-12.44, -872.25, 0.086],
        loop: [
            [-13.48, -6.43],
            [13.48, -6.43],
            [13.48, 6.43],
            [-13.48, 6.43],
        ],
        street: 'улица Исаева',
        number: '10',
        entry: [2232, 130.3],
        focus: [0, -9.5],
        kind: 3,
        levels: 12,
        height: 36.332,
    });
};

export const hasShortIsaevaPorch = id => id === 5592 || id === 5644 || id === 5705 || id === 15_004;

// a footpath under the flats and a full drive under the shops have different clear widths
export const addIsaevaPassageColliders = (b, add) => {
    const gate = b.id === 115 ? isaevaWestWalk : isaevaShopDrive;
    const {left, right, cap} = gate;

    b.gates = [
        {x: b.x, z: b.z, c: b.c, s: b.s, a: b.a, left, right, half: b.l * 0.5, cap: b.y + cap},
    ];

    for (const [a, d] of [
        [-b.w * 0.5, left],
        [right, b.w * 0.5],
    ]) {
        const u = (a + d) * 0.5;
        const wall = rect(b.x + b.c * u, b.z + b.s * u, d - a, b.l, b.a);
        wall.house = b;
        add(wall, b.height);
    }
};

export const isaevaEastRow = [59.492, 0.248, 0.373];

const eastArcade = (cityData, {estate, frame, block, glow, tiles}, stroll) => {
    const {f, railing, tree, plantedBed} = estate(5643);
    const [x, z, a] = isaevaEastRow;
    const g = frame(...f.at(x, z), f.a + a);
    block(g, 0, 0, 25.372, 5.668, 3.913);
    block(g, -13.913, -3.414, 1.657, 1.581, 2.669);

    tiles(
        g,
        [
            [-16.788, -6.858],
            [16.971, -6.963],
            [16.597, 5.381],
            [-16.772, 6.279],
        ],
        1,
        -0.027,
    );

    stroll(g, -15.521, -5.514, 14.315, -5.412, 3);

    for (const u of [-8.946, 0.042, 9.12]) {
        glow(g, u, -3.576, 3.014, 0xff_db_9c);
    }

    for (let i = 0; i < 6; i++) {
        tree(
            42.617 + i * 6.428,
            11.179 + Math.sin(2 * i) * 2.276,
            9.112 + Math.cos(1.38 * i) * 4.628,
            i % 3 ? 0 : 2,
            false,
            true,
        );
    }

    const road = cityData.plan.roads[2245];

    const near = (d, k) => {
        const t = road.at(d, k);
        return f.local(t.x, t.z);
    };

    for (const [eastArcadeAngle, b] of [
        [182.11, 198.41],
        [209.62, 221.53],
        [226.118, 258.881],
    ]) {
        const start = near(eastArcadeAngle, 6.679);
        const end = near(b, 6.679);
        railing(...start, ...end, 0x23_58_8c, 0.789, 10);

        for (let i = eastArcadeAngle + 1.123; i < b - 1; i += 2.618) {
            const [eastArcadeX, eastArcadeZ] = near(i, 8.314);
            plantedBed(eastArcadeX, eastArcadeZ, 0.582, 3);
        }
    }

    for (let i = 0; i < 19; i++) {
        const [eastArcadeX, eastArcadeZ] = near(22.179 + i * 8.679, 15.322 + 1.24 * Math.sin(i));
        tree(eastArcadeX, eastArcadeZ, 11.872 + Math.cos(i) * 2.913, i % 3 ? 0 : 2, false, true);
    }
};

export const isaevaMarketStalls = [
    ['phone', 1.422, 25.926, 4.443, 4.015],
    ['shoes', 7.813, 25.937, 6.601, 4.014],
    ['bakery', 14.175, 25.907, 5.914, 4.018],
    ['fruit', 19.235, 25.949, 3.91, 4.066],
    ['meat', 24.395, 25.949, 6.251, 4.066],
    ['press', 30.01, 25.927, 3.231, 3.697],
    ['tent', 35.82, 24.812, 4.251, 6.006],
];

const isaevaShops = ({estate, tiles, block, glow, pad, path}, stroll) => {
    const {f, tree, plantedBed, bench} = estate(115);

    tiles(
        f,
        [
            [-16.41, 19.914],
            [38.268, 19.737],
            [38.087, 35.998],
            [-16.214, 36.373],
        ],
        1,
        -0.027,
    );

    for (const [, x, z, w, d] of isaevaMarketStalls) {
        block(f, x, z, w, d, 3.226);
        glow(f, x, z + d * 0.5 + 0.747, 2.634, 0xff_d6_97);
    }

    for (const [x, z] of [
        [-13.059, 25.162],
        [-6.141, 23.591],
        [1.052, 21.912],
        [17.487, 21.537],
        [28.583, 21.927],
    ]) {
        tree(x, z, 10.736 + (x % 2), 0, true, true);
        plantedBed(x + 0.755, z, 1.56);
    }

    block(f, 61.577, 11.073, 2.088, 0.26, 2.293, 'rail', -0.139);
    tree(64.512, 10.451, 12.167, 2, false, true);
    bench(-10.512, 26.187);
    stroll(f, -9.613, 30.461, 36.558, 30.647, 5);
    stroll(f, -9.726, 34.293, 34.603, 34.442, 5);
    stroll(f, -3.246, 20.816, -3.417, 35.546, 2);

    const back = estate(5630),
        g = back.f;

    for (const [x, z] of [
        [17.362, -1.885],
        [21.746, -5.074],
        [25.661, -8.762],
        [20.819, 1.518],
        [18.079, 14.116],
    ]) {
        back.tree(x, z, 11.735 + 2.331 * Math.sin(x), 0, false, true);
        back.plantedBed(x - 0.705, z + 1.238, 2.537);
    }

    tiles(
        g,
        [
            [-13.883, -15.217],
            [14.728, -14.141],
            [14.661, 16.297],
            [-13.863, 16.477],
        ],
        2,
        -0.026,
    );

    tiles(
        g,
        [
            [-13.635, 16.477],
            [14.661, 16.297],
            [11.617, 21.417],
            [-13.654, 23.126],
        ],
        2,
        -0.023,
    );

    path(g, -8.311, 13.16, -8.506, 19.836, 2.839);

    for (const z of [-8, -1, 7]) {
        glow(g, 2.061, z, 3.956, 0xff_e6_c6);
        glow(g, -2.548, z, 3.916, 0xe5_ef_fb);
    }

    for (const x of [isaevaShopDrive.left + 0.385, isaevaShopDrive.right - 0.421]) {
        for (const z of [-10.982, -3.721, 3.771, 10.934]) {
            block(g, x, z, 0.811, 0.867, 4.237);
        }
    }

    block(g, isaevaShopDrive.left + 0.51, 7.303, 0.984, 1.878, 0.85);
    glow(g, -12.05, 6.451, 2.734);
    glow(g, -6.34, 12.363, 3.178, 0xb7_fb_ea);
    stroll(g, -12.729, 14.634, -3.552, 14.718, 2);
    pad(f, 49.365, 23.711, Math.PI, [true, false, true, true, true, false, true, true], 2.837);

    pad(
        f,
        -39.686,
        22.643,
        Math.PI,
        [false, true, true, false, true, false, true, true, true],
        2.868,
    );

    const east = estate(116, Math.PI);

    pad(
        east.f,
        12.764,
        23.852,
        Math.PI,
        [true, true, false, true, false, true, true, true, false, true],
        2.826,
    );

    for (const [x, z] of [
        [57.211, 27.133],
        [42.177, 27.721],
        [-24.624, 28.028],
        [-33.842, 30.181],
        [-46.785, 27.661],
        [-53.71, 26.821],
    ]) {
        tree(x, z, 10.352 + Math.cos(x) * 2.411, 0, false, true);
    }
};

const isaevaCourt = ({estate, tiles, block, glow, pad, path}, stroll) => {
    const {f: frame, bench, tree, plantedBed} = estate(5643);

    tiles(
        frame,
        [
            [-9.511, -30.782],
            [23.323, -19.112],
            [24.062, -10.617],
            [-9.541, -11.105],
        ],
        1,
        -0.027,
    );

    tiles(
        frame,
        [
            [15.694, -11.348],
            [24.062, -11.106],
            [27.335, 20.838],
            [18.226, 20.694],
        ],
        1,
        -0.021,
    );

    tiles(
        frame,
        [
            [-12.069, 11.878],
            [24.062, 12.23],
            [23.778, 21.262],
            [-13.372, 21.221],
        ],
        1,
        -0.032,
    );

    tiles(
        frame,
        [
            [-13.372, -4.973],
            [-9.573, -4.881],
            [-9.816, 15.733],
            [-14.16, 15.731],
        ],
        'asphalt',
        -0.026,
    );

    tiles(
        frame,
        [
            [22.74, -17.241],
            [27.528, -15.937],
            [27.296, 21.374],
            [22.989, 20.833],
        ],
        1,
        -0.026,
    );

    block(frame, 21.19, 4.034, 3.713, 6.234, 0.782);
    block(frame, -6.184, -13.761, 5.118, 2.273, 0.627);
    block(frame, -8.21, -17.149, 1.768, 5.427, 0.742);
    path(frame, 25.612, -14.761, 25.671, 19.315, 3.646);
    stroll(frame, 25.612, -14.761, 25.671, 19.315, 4);
    stroll(frame, -4.162, -15.348, 14.432, -15.553, 3);

    for (const [x, z] of [
        [20.981, 0.955],
        [17.112, -6.536],
        [10.272, -13.488],
        [-0.021, -13.719],
        [-6.211, -14.831],
    ]) {
        glow(frame, x, z, 3.788, 0xff_ec_c8);
    }

    for (const [x, z] of [
        [-11.141, -23.782],
        [-3.526, -22.978],
        [8.128, -20.306],
        [14.734, -18.445],
        [27.169, 9.447],
    ]) {
        tree(x, z, 9.371 + Math.cos(x) * 3.613, 0, true, true);
        plantedBed(x + 0.558, z, 1.732, 2);
    }

    for (const [x, z] of [
        [-25.728, -26.277],
        [-37.119, -31.44],
        [-32.652, -22.491],
        [33.884, 5.366],
        [35.315, -8.197],
        [41.18, 7.416],
        [37.249, 13.418],
    ]) {
        tree(x, z, 11.569 + Math.sin(z) * 3.543, x > 31 ? 0 : 2, false, true);
        plantedBed(x + 1.31, z + 0.251, 1.637);
    }

    glow(frame, 17.431, -2.841, 1.883, 0x8d_de_df);
    bench(19.422, -14.817, -Math.PI * 0.5);
    bench(23.842, 12.517, -Math.PI * 0.5);
    pad(frame, 1.301, 17.177, 0, [false, true, true, true, false, true, false, true], 2.927);
    pad(frame, -27.218, 7.044, -Math.PI * 0.5, [true, false, true, true, true, true], 2.88);
    const {f: g} = estate(5642);

    for (let i = 0; i < 5; i++) {
        const x = -8.726 + 4.576 * i;
        const [u, v] = frame.local(...g.at(x, -12.316));
        tree(u, v, 8.641 + Math.sin(x) * 2.617, x > 0 ? 2 : 0);
    }
};

export const placeIsaevaCoveredParking = (cityData, park) => {
    const b = cityData.architecture[5630];

    for (const v of [-7.186, -1.247]) {
        const u = -0.767 + 0.061 * v;

        park(
            b.x + u * b.c - v * b.s,
            b.z + v * b.c + u * b.s,
            b.a + Math.PI + 0.013 * v,
            false,
            -0.013,
            true,
        );
    }
};

export const prepareIsaevaPanelHousesGrounds = (cityData, helpers) => {
    const {estate, tiles, path, block, glow} = helpers;
    const stroll = createPromenadeLayout(cityData, 115_116);
    isaevaShops(helpers, stroll);
    isaevaCourt(helpers, stroll);
    eastArcade(cityData, helpers, stroll);

    for (const [id, xs] of isaevaWindowLayouts) {
        const {f, tree, plantedBed, bench} = estate(
            id,
            id === 115 || id === 5678 || id === 5705 ? 0 : Math.PI,
        );

        const b = cityData.architecture[id],
            v = b.l * 0.5;

        const close = hasShortIsaevaPorch(id);
        const edge = close ? 12.847 : 13.373;
        const right = b.w * 0.5;

        for (const [i, x] of xs.entries()) {
            block(f, x, v + (close ? 1.406 : 1.946), 4.942, close ? 2.894 : 4.031, 4.444);
            block(f, x, v + (close ? 4.407 : 5.478), 4.728, close ? 3.056 : 3.022, 0.897);

            for (const s of [-1, 1]) {
                block(f, x + s * 4.217, v + 0.384, 2.807, 0.853, 3.8);
            }

            glow(f, x, v + (close ? 3.322 : 4.282), 3.421, 0xff_e6_b9);

            tiles(
                f,
                [
                    [x - 3, v - 0.187],
                    [x + 3, v - 0.187],
                    [x + 3, edge],
                    [x - 3, edge],
                ],
                1,
                -0.027,
            );

            if (close) {
                plantedBed(x - 3.852, 8.729, 1.874, 2);
                tree(x - 7.149, 9.748, 9.772 + (i % 3) * 1.8, i % 2);
                tree(x + 10.819, 10.266, 8.415 + (i % 3) * 1.112, 0, false, true);
            } else {
                const left = x - 11.574;
                tree(x + 6.112, 10.802, 7.372 + (i % 2) * 4.26, i % 2 ? 0 : 2, false, true);
                tree(x - 8.237, 10.411, 8.729 + (i % 3) * 1.892, i % 3 === 0 ? 2 : 0);

                if (left > 4 - right && !(id === 115 && i === 2)) {
                    tree(left, 21.632, 11.114, i % 2);
                }

                bench(x + 4.656, edge - 0.624, 0);

                for (let k = 0; k < 4; k++) {
                    plantedBed(
                        x + 3.718 + k * 1.633,
                        v + 4.391 + Math.sin(k * 2.7),
                        1.983 + ((i + k) % 2) * 0.527,
                        2,
                    );

                    plantedBed(
                        x - 3.924 - k * 1.713,
                        v + 3.371 + Math.sin(k * 1.7),
                        1.409 + ((i + k) % 4) * 0.312,
                        2,
                    );
                }
            }
        }

        const l = 3.128 - right,
            r = right - 1.783;

        if (!close) {
            tiles(
                f,
                [
                    [l, edge - 1.355],
                    [r, edge - 1.355],
                    [r, edge],
                    [l, edge],
                ],
                1,
                -0.027,
            );

            for (let x = l + 3; x < r - 1; x += 8.852) {
                tree(x, -11.609 + Math.sin(x) * 2.617, 9.18 + Math.cos(x) * 3.58, x > 1 ? 2 : 0);
            }
        }

        if (id === 5678) {
            helpers.apron(f, -31.4, 13.42, 31.52, 23.03);
            helpers.entry(2248, 1, 583.6, 590.8);
            helpers.entry(2248, 1, 626.1, 633.4);

            // leave breaks in the parking row for the paths to the three porches
            for (const x of [-13.177, 13.177]) {
                helpers.pad(f, x, 17.4, 0, [true, true, false, true, false, true, true], 2.71);
            }

            path(f, -39.3, 22.1, 39.8, 21.1, 3.94, 1);

            for (const x of xs) {
                path(f, x, edge, x, 22.1, 2.6, 1);
            }

            for (let x = -31; x < 36; x += 8.3) {
                if (Math.abs(x) < 16 || Math.abs(x) > 27) {
                    plantedBed(x, 24.62 - x * 0.028, 1.22);
                }
            }
        }

        if (id === 5705 || id === 15_004) {
            path(f, -right, 13.55, right, 13.55, 1.71, 1);

            for (const [i, x] of xs.entries()) {
                bench(x + 4.12, 12.21);
                tree(x - 5.38, -11.92, 12.17 + i * 0.63, 0);
                tree(x + 6.82, -14.32, 9.46 + i * 0.72, 2);
            }
        }

        if (id === 115) {
            const {left, right: isaevaWestWalkRight, cap} = isaevaWestWalk;
            const x = (left + isaevaWestWalkRight) * 0.5;

            tiles(
                f,
                [
                    [left, -18.761],
                    [isaevaWestWalkRight, -18.761],
                    [isaevaWestWalkRight, edge],
                    [left, edge],
                ],
                1,
                -0.018,
            );

            path(f, x, -14.301, x, edge - 0.153, 3.627, 1);

            for (const z of [-3.775, 0.25, 3.775]) {
                glow(f, x, z, cap - 0.412, 0xf5_eb_d7);
            }

            stroll(f, x, -14.911, x, edge, 2);
        }
    }
};
