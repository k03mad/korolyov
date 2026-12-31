import {setSquarePaths} from '../../parks/paths.js';

export const platformLaneOutline = [
    [200.4, -53.316],
    [210.631, -53.429],
    [210.795, -41.383],
    [192.842, -41.181],
    [192.782, -46.565],
    [200.467, -46.653],
];

export const platformModuleHeight = 3.314;
export const platformDoors = [-2.156, -0.162, 2.035];
export const platformRamp = {x: platformDoors[2], width: 1.316, depth: 2.879, rise: 0.252};
export const marketLobby = {x: -0.67, width: 2.194, depth: 0.744};

export const addPodlipkiRestroomPlot = add => {
    add({
        origin: [-3053.15, -1289.301, -0.009],
        loop: [
            [-2.912, -1.355],
            [2.912, -1.355],
            [2.912, 1.355],
            [-2.912, 1.355],
        ],
        height: platformModuleHeight,
    });
};

export const addPlatformLanePaths = (sides, origin) => {
    // the path bends around the corner shutters and splits at the market door
    const fork = [195.1, -57];
    const gate = [190.36, -45.8];
    const end = [190.55, -38.57];

    setSquarePaths(sides, origin, [
        [
            904,
            1.776,
            [
                [174.4, -58.7],
                [173.21, -57.36],
                [173.3, -54.475],
                [191.373, -54.957],
                fork,
                [198.1, -65.5],
            ],
        ],
        [905, 2.17, [fork, [190.324, -50.953], gate, end, [209.6, -38.943], [216.5, -34.2]]],
        [906, 2.091, [end, [191.996, -37.051], [193.04, -35.896], [193.07, -34.12]]],
        [934, 1.779, [[188.25, -45.816], gate]],
    ]);
};

export const preparePlatformLane = ({wall, block, glow}) => {
    const moduleFace = wall(15_175, 0);
    const lobbyFace = wall(2605, 5);
    const ramp = platformRamp;
    const lobby = marketLobby;

    block(moduleFace, ramp.x, ramp.depth * 0.5, ramp.width, ramp.depth, ramp.rise + 0.921, 'rail');

    for (const x of platformDoors.slice(0, 2)) {
        block(moduleFace, x, 0.293, 0.854, 0.586, 0.172);
    }

    block(lobbyFace, lobby.x, lobby.depth * 0.5, lobby.width, lobby.depth, 2.439);
    glow(lobbyFace, 1.204, 0.429, 2.579, 0xff_e8_bc);
    glow(moduleFace, ramp.x, 0.33, 2.602, 0xfe_f6_e7);
    glow(moduleFace, platformDoors[0], 0.33, 2.602, 0xfe_f6_e7);
};

// the continuous asphalt in front of the turnstiles reaches past the row of shutters
export const pavePlatformLane = (cityData, f, {tiles, pave}) => {
    const {plantingCover} = cityData;
    pave(f, 184.38, -43, 214.6, -32.06, 6, plantingCover);
    pave(f, 186.73, -32.06, 195.381, -28.662, 6, plantingCover);
    pave(f, 194, -54.129, 195.38, -42.991, 6, plantingCover);
    pave(f, 195.38, -51.869, 201.225, -44.802, 6, plantingCover);

    const corners = [
        [184.38, -40.86, -29.49],
        [187.21, -41.97, -29.52],
        [194.79, -41.99, -29.66],
        [196.934, -42.073, -32.184],
        [202.452, -42.139, -32.718],
        [210.738, -42.26, -32.669],
        [214.571, -42.267, -32.451],
    ];

    for (let i = 1; i < corners.length; i++) {
        const [x, a, b] = corners[i - 1];
        const [u, c, d] = corners[i];

        tiles(
            f,
            [
                [x, a],
                [u, c],
                [u, d],
                [x, b],
            ],
            'asphalt',
            -0.024,
        );
    }

    tiles(
        f,
        [
            [187.006, -51.588],
            [194.881, -51.715],
            [194.79, -41.99],
            [187.21, -41.97],
        ],
        'asphalt',
        -0.024,
    );

    tiles(
        f,
        [
            [194.881, -51.715],
            [200.718, -51.79],
            [200.711, -46.397],
            [194.831, -46.389],
        ],
        'asphalt',
        -0.024,
    );

    tiles(
        f,
        [
            [187.781, -56.671],
            [193.574, -56.822],
            [194.881, -51.715],
            [187.006, -51.588],
        ],
        'asphalt',
        -0.024,
    );
};
