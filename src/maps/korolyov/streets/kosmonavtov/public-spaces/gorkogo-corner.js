import {buildCeramicBlock} from '../../../buildings/facades/ceramic-block.js';

import {
    GORKOGO_CORNER_EAST,
    GORKOGO_CORNER_WEST,
    GORKOGO_CORNER_INNER_WALL,
    GORKOGO_CORNER_STREET_WALL,
    GORKOGO_CORNER_SETBACK,
    GORKOGO_CORNER_SPAN,
    gorkogoCornerAxes,
    GORKOGO_CORNER_OUTER_WALL,
    gorkogoCornerEastWall,
    gorkogoCornerWestWall,
    GORKOGO_CORNER_ROOF_HEIGHT,
} from './gorkogo-corner-plan.js';

const {PI} = Math;

const vestibule = (builder, kit, x, z, index, plate = 0) => {
    const {face, roof} = kit;
    const pylon = roof + 1.977;
    const slit = {width: 0.923, plain: true, cap: pylon};

    const wall = (a, b, n, options) => face([a, 0], [b, 0], n, options);

    builder.pose(x, 0, z, 0, () => {
        wall(-3.081, -2.523, 0, {cap: pylon, atticColor: 0x5d_93_a7});
        wall(-2.523, -0.686, 1, {...slit, entry: true});
        wall(-0.686, 0.118, 0, {cap: pylon});
        wall(0.118, 1.265, 1, {...slit, plain: false, width: 0.837, entry: true});
        wall(1.265, 3.081, 0, {cap: pylon});

        for (const a of [-2.856, 2.878]) {
            builder.box(
                builder.matte,
                0x56_84_a2,
                a,
                roof * 0.5 + 0.914,
                0.062,
                0.243,
                roof + 2.033,
                0.089,
            );
        }

        builder.box(builder.metal, 0x50_4f_50, 0, pylon - 0.041, 0, 6.369, 0.16, 0.366);
    });

    if (plate !== null) {
        kit.doorway(x, z, 0, index, plate);
    }

    kit.lift(x, z - 2.491, index % 2 ? 1 : -1);
};

// from the court the end wall and both returns are visible behind the row of birches
const innerRow = (builder, kit) => {
    const {face, fold} = kit;

    builder.pose(0, 0, GORKOGO_CORNER_INNER_WALL, PI, () => {
        for (const [i, x] of gorkogoCornerAxes.entries()) {
            const a = -x - GORKOGO_CORNER_SPAN * 0.5,
                b = -x + GORKOGO_CORNER_SPAN * 0.5;

            const u = a + 3.546,
                v = b - 7.024;

            fold([a, 0], [u, 0], -1, 2, true);
            fold([v, 0], [v + 3.512, 0], 1, 0, true);
            fold([v + 3.512, 0], [b, 0], -1, 1, true);

            const units =
                i % 3
                    ? [
                          [1, 4 + i],
                          [0, 9 - i],
                          [2, 11, -1],
                      ]
                    : [
                          [0, 2],
                          [0, 8],
                          [2, 5, -1],
                          [2, 9],
                      ];

            face([u, 0], [v, 0], 3, {band: true, units});
        }
    });
};

const easternWing = (builder, kit) => {
    const {face, deck, lift, roof} = kit;

    const edge = (i, ...args) =>
        face(gorkogoCornerEastWall[i], gorkogoCornerEastWall[i + 1], ...args);

    edge(0);
    edge(1);

    edge(2, 2, {
        band: true,
        units: [
            [0, 5],
            [1, 8, -1],
            [1, 11],
            [1, 13, -1],
        ],
    });

    edge(3, 0, {band: true});
    edge(4, 1, {band: true, width: 1.961});
    edge(5);
    edge(6, 1, {width: 0.816, height: 1.267});
    edge(7, 0, {cap: roof + 2.017});
    edge(8, 2, {plain: true, width: 1.089, cap: roof + 2.017});
    face([GORKOGO_CORNER_EAST, 17.386], [GORKOGO_CORNER_EAST, GORKOGO_CORNER_STREET_WALL]);
    deck(-82.727, -1.061, GORKOGO_CORNER_EAST, GORKOGO_CORNER_INNER_WALL);
    deck(-84.611, 5.189, -82.727, 9.441);
    deck(-79.147, 9.441, GORKOGO_CORNER_EAST, 17.386, roof + 2.017);
    builder.box(builder.matte, 0xc0_bf_bb, -75.298, roof + 0.961, 13.587, 7.608, 2.094, 7.426);
    lift(-76.004, 6.991);
};

const westernWing = (builder, kit) => {
    const {face, fold, deck, vent, roof} = kit;
    const turn = -PI * 0.5;

    const edge = (i, ...args) =>
        face(gorkogoCornerWestWall[i], gorkogoCornerWestWall[i + 1], ...args);

    face([GORKOGO_CORNER_WEST, GORKOGO_CORNER_STREET_WALL], [GORKOGO_CORNER_WEST, 18.79]);
    edge(0, 2, {plain: true, cap: roof + 1.977, width: 1.063});

    builder.pose(78.786, 0, 15.193, turn, () => {
        face([-3.597, 0], [-1.761, 0], 0, {cap: roof + 1.977});
        face([-1.761, 0], [0.397, 0], 1, {plain: true, cap: roof + 1.977, width: 1.128});
        face([0.397, 0], [1.514, 0], 1, {width: 0.783, cap: roof + 1.977});
        face([1.514, 0], [3.597, 0], 0, {cap: roof + 1.977});
    });

    edge(2, 1, {width: 0.672});
    edge(3);
    edge(4, 1, {band: true, width: 2.112});
    edge(5);

    edge(6, 4, {
        band: true,
        units: [
            [0, 9],
            [1, 8, -1],
            [2, 2],
            [1, 10],
            [2, 10, -1],
            [2, 12],
        ],
    });

    edge(7);

    edge(8, 1, {
        band: true,
        width: 1.98,
        units: [
            [0, 11],
            [0, 12, -1],
        ],
    });

    edge(9);

    builder.pose(83.019, 0, -13.741, turn, () => {
        // ground height is measured in the building frame rather than the rotated wing
        vestibule(builder, kit, 0, 0, 8, null);
    });

    kit.doorway(83.019, -13.741, turn, 8, 1);
    edge(11);
    edge(12, 1, {band: true, width: 2.153});
    edge(13);
    edge(14, 1, {band: true, width: 1.429});
    edge(15);

    builder.pose(GORKOGO_CORNER_WEST, 0, 0, PI * 0.5, () => {
        const a = -24.316;
        fold([a, 0], [a + 3.43, 0], -1, 0, true);
        fold([a + 3.43, 0], [a + 7.019, 0], 1, 1, true);

        face([a + 7.019, 0], [-7.573, 0], 3, {
            units: [
                [0, 4],
                [1, 12],
                [2, 2],
            ],
            band: true,
        });

        for (let i = 0; i < 4; i++) {
            fold([-7.573 + i * 3.509, 0], [-7.573 + (i + 1) * 3.509, 0], i % 2 ? 1 : -1, i, true);
        }

        face([6.463, 0], [GORKOGO_CORNER_INNER_WALL, 0], 1, {band: true});
    });

    deck(GORKOGO_CORNER_WEST, -24.316, 80.678, 10.614);
    deck(80.678, 6.608, 82.729, 10.61);
    deck(80.678, -20.893, 82.729, -6.768);
    deck(GORKOGO_CORNER_WEST, 10.61, 78.786, 18.79, roof + 1.977);
    builder.box(builder.matte, 0xbf_be_b6, 74.776, roof + 0.942, 14.666, 7.694, 2.236, 7.966);
    vent(77.832, 1.412, true);
    vent(73.118, -22.311);
};

export const buildKosmonavtov22GorkogoCorner = (builder, building) => {
    const kit = buildCeramicBlock(builder, building, {
        blue: 0x45_89_a0,
        attic: GORKOGO_CORNER_ROOF_HEIGHT - 1.066 - 14 * 2.81,
    });

    const {face, deck, vent} = kit;
    innerRow(builder, kit);

    deck(
        GORKOGO_CORNER_EAST,
        GORKOGO_CORNER_INNER_WALL - 0.025,
        GORKOGO_CORNER_WEST,
        GORKOGO_CORNER_SETBACK,
    );

    for (const [i, x] of gorkogoCornerAxes.entries()) {
        const s = i === 0 ? GORKOGO_CORNER_EAST : x - GORKOGO_CORNER_OUTER_WALL;
        const t = i === 6 ? GORKOGO_CORNER_WEST : x + GORKOGO_CORNER_OUTER_WALL;

        if (i > 0) {
            face([s, GORKOGO_CORNER_SETBACK], [s, GORKOGO_CORNER_STREET_WALL]);

            face(
                [s + GORKOGO_CORNER_OUTER_WALL * 2 - GORKOGO_CORNER_SPAN, GORKOGO_CORNER_SETBACK],
                [s, GORKOGO_CORNER_SETBACK],
                2,
                {band: true, units: [[1, i + 5]]},
            );
        }

        face(
            [s, GORKOGO_CORNER_STREET_WALL],
            [x - 3.081, GORKOGO_CORNER_STREET_WALL],
            i === 0 ? 2 : 1,
            {units: [[0, i + 3], ...(i % 2 ? [[0, 10, -1]] : [])]},
        );

        vestibule(builder, kit, x, GORKOGO_CORNER_STREET_WALL, i + 1, i === 0 || i === 6 ? 1 : 0);

        face(
            [x + 3.081, GORKOGO_CORNER_STREET_WALL],
            [t, GORKOGO_CORNER_STREET_WALL],
            i === 6 ? 2 : 1,
            {units: [[0, 11 - i]], band: false},
        );

        if (i < 6) {
            face([t, GORKOGO_CORNER_STREET_WALL], [t, GORKOGO_CORNER_SETBACK]);
        }

        deck(s, GORKOGO_CORNER_SETBACK, t, GORKOGO_CORNER_STREET_WALL);
        vent(x - 5.721, GORKOGO_CORNER_STREET_WALL - 5.148, i % 3 === 0);
        vent(x + 3.236, GORKOGO_CORNER_INNER_WALL + 3.861);
    }

    easternWing(builder, kit);
    westernWing(builder, kit);
};
