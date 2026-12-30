import {buildCeramicBlock} from '../../../buildings/facades/ceramic-block.js';

import {blueBlockRearDoors, blueBlockCorners, BLUE_BLOCK_FRONT} from './blue-corners-plan.js';

const {PI} = Math;

// the stepped end has two blind panels and a shaft that rises above the roof
export const buildKosmonavtovBlueCorner = (builder, building) => {
    const first = building.id === 5101;
    let blue;

    if (first) {
        blue = 0x43_84_a1;
    } else {
        blue = building.id === 5044 ? 0x44_7f_9a : 0x49_85_a2;
    }

    const {face, fold, deck, lift, vent, doorway, roof} = buildCeramicBlock(builder, building, {
        blue,
    });

    const edge = (i, ...args) =>
        face(blueBlockCorners[i], blueBlockCorners[(i + 1) % blueBlockCorners.length], ...args);

    const run = [-24.456, -20.935, -17.35];
    const wide = [-7.619, -3.959, -0.419, 2.191, 6.789];

    for (const path of [run, wide]) {
        for (let i = 0; i < path.length - 1; i++) {
            fold([path[i], BLUE_BLOCK_FRONT], [path[i + 1], BLUE_BLOCK_FRONT], i % 2 ? 1 : -1, i);
        }
    }

    let fans;

    if (building.id === 5045) {
        fans = [
            [0, 8],
            [0, 9],
            [0, 12],
            [0, 14],
            [1, 8, -1],
            [1, 14, -1],
            [2, 13],
            [2, 15, -1],
            [2, 12],
        ];
    } else {
        fans =
            building.id === 5044
                ? [
                      [0, 3, -1],
                      [0, 9],
                      [0, 4],
                      [1, 13],
                      [2, 8],
                      [2, 6, -1],
                  ]
                : [
                      [0, 13],
                      [0, 7, -1],
                      [1, 4],
                      [2, 5],
                      [2, 11],
                      [2, 6, -1],
                  ];
    }

    face([-17.35, BLUE_BLOCK_FRONT], [-7.619, BLUE_BLOCK_FRONT], 3, {units: fans});

    face([6.789, BLUE_BLOCK_FRONT], [10.381, BLUE_BLOCK_FRONT], 1, {
        units: first
            ? [[0, 4]]
            : [
                  [0, 12],
                  [0, 4, -1],
              ],
    });

    edge(1);
    edge(2, 1, {width: 0.813, height: 1.381});
    edge(3, 0, {cap: roof + 1.984});
    edge(4, 2, {plain: true, width: 1.12, cap: roof + 1.984});
    edge(5, 1, {width: 0.739, plain: true});
    edge(6);

    edge(7, 1, {
        units: [
            [0, 6],
            [0, 9, -1],
        ],
    });

    edge(8);

    edge(9, 2, {
        units: [
            [0, 3],
            [0, 6],
            [1, 7, -1],
        ],
    });

    edge(10, 4, {
        units: [
            [2, 13],
            [1, 5],
            [0, 6, -1],
            [0, 1],
            [3, 7, -1],
        ],
    });

    edge(11, 3, {
        entry: true,
        units: [
            [0, 9],
            [1, 11, -1],
        ],
    });

    edge(12, 1, {plain: true, width: 1.276});
    edge(13);

    edge(14, 4, {
        units: [
            [0, 8],
            [3, 5],
            [1, 4, -1],
            [1, 12],
        ],
    });

    edge(15);
    face(blueBlockCorners[16], [-10.731, -1.859], 1, {units: [[0, 3, -1]]});
    face([-10.731, -1.859], [-12.082, -1.859], 1, {width: 0.813});

    face([-12.082, -1.859], [-16.222, -1.859], 1, {
        plain: true,
        entry: true,
        width: 1.119,
        cap: roof + 1.41,
    });

    face([-16.222, -1.859], blueBlockCorners[17], 2, {width: 0.941, plain: true});
    edge(17);
    edge(18, 1);
    edge(19);
    deck(-24.456, 0.219, 10.381, BLUE_BLOCK_FRONT - 0.627);
    deck(-21.07, -1.859, -7.392, 0.239);
    deck(6.682, -1.859, 18.532, 6.53);
    deck(10.462, -12.216, 22.39, -0.853);
    deck(22.39, -5.11, 24.456, -0.853);
    deck(11.639, 0.216, 18.532, 6.53, roof + 1.984);
    builder.box(builder.matte, 0xbf_be_b9, 15.089, roof + 0.962, 3.396, 6.835, 2.031, 6.217);
    lift(-14.012, 0.476, -1);
    vent(-10.642, 4.618, true);
    vent(-8.689, 5.813);
    vent(-16.224, 9.608);
    vent(0.997, 2.054);
    vent(12.782, -1.71);
    vent(16.011, -6.775, true);
    builder.box(builder.metal, 0x53_55_55, 12.266, roof + 2.724, 2.148, 0.067, 1.836, 0.068);

    // opal lamps at the two landings in the inner angle
    for (const [i, [x, z, a]] of blueBlockRearDoors.entries()) {
        doorway(x, z, a, i + 1, i ? 1 : -1);
    }

    builder.pose(10.462, 0, -6.991, PI * 0.5, () => {
        builder.level(226);
        builder.box(builder.matte, 0xc0_be_ba, -2.671, 2.094, 0.039, 2.17, 3.541, 0.112);
        builder.box(builder.metal, 0x77_77_77, -2.824, 1.448, 0.135, 1.157, 2.349, 0.088);

        for (let i = 0; i < 9; i++) {
            builder.box(
                builder.metal,
                0x45_42_39,
                -2.82,
                1.992 - i * 0.065,
                0.183,
                0.761,
                0.041,
                0.046,
            );
        }

        builder.level();
    });
};
