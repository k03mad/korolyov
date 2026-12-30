// the long facade faces the pedestrian approach to the palace
export const ARTS_SCHOOL_EDGE = 48.748;
export const ARTS_SCHOOL_BACK = 8.111;
export const ARTS_SCHOOL_LEFT = -10.512;
export const ARTS_SCHOOL_COLUMN_SPACING = 6.33;
export const ARTS_SCHOOL_RIGHT = ARTS_SCHOOL_LEFT + ARTS_SCHOOL_COLUMN_SPACING * 7;
export const ARTS_SCHOOL_INNER_WALL = 0.888;
export const ARTS_SCHOOL_FRONT = 7.997;
export const ARTS_SCHOOL_CORNICE_HEIGHT = 13.008;
export const ARTS_SCHOOL_ROOF_HEIGHT = 15.378;
export const ARTS_SCHOOL_WALK = 3.469;

export const artsSchoolPortals = [
    ARTS_SCHOOL_LEFT + ARTS_SCHOOL_COLUMN_SPACING * 1.5,
    ARTS_SCHOOL_LEFT + ARTS_SCHOOL_COLUMN_SPACING * 5.5,
];

export const artsSchoolColumns = Array.from(
    {length: 8},
    (_, i) => ARTS_SCHOOL_LEFT + i * ARTS_SCHOOL_COLUMN_SPACING,
);

export const getArtsSchoolOutline = b => {
    const ring = [
        [-ARTS_SCHOOL_EDGE, -ARTS_SCHOOL_BACK],
        [ARTS_SCHOOL_EDGE, -ARTS_SCHOOL_BACK],
        [ARTS_SCHOOL_EDGE, ARTS_SCHOOL_BACK],
        [ARTS_SCHOOL_RIGHT, ARTS_SCHOOL_BACK],
        [ARTS_SCHOOL_RIGHT, ARTS_SCHOOL_INNER_WALL],
        [ARTS_SCHOOL_LEFT, ARTS_SCHOOL_INNER_WALL],
        [ARTS_SCHOOL_LEFT, ARTS_SCHOOL_BACK],
        [-ARTS_SCHOOL_EDGE, ARTS_SCHOOL_BACK],
    ];

    return ring.flatMap(([x, z]) => [
        10 * (b.x - x * b.c + z * b.s),
        10 * (b.z - z * b.c - x * b.s),
    ]);
};

export const prepareArtsSchoolYard = (
    cityData,
    {estate, frame, block, glow, pave, tiles, hedge},
) => {
    const b = cityData.architecture[2091];
    const {f, tree, plantedBed, bench} = estate(b.id, Math.PI);

    const tile = (x, z, u, v, trim = false, y = -0.012) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            trim ? 5 : 4,
            y,
        );

    const g = {
        ...frame(...f.at((ARTS_SCHOOL_LEFT + ARTS_SCHOOL_RIGHT) * 0.5, 4.267), f.a),
        cap: b.y + ARTS_SCHOOL_WALK - 0.303,
        half: 3.379,
        left: (ARTS_SCHOOL_LEFT - ARTS_SCHOOL_RIGHT) * 0.5,
        right: (ARTS_SCHOOL_RIGHT - ARTS_SCHOOL_LEFT) * 0.5,
        wide: true,
    };

    cityData.roofs.add(g, g.x, g.z, 29, 29);
    pave(f, -49.9, 7.625, 50.006, 21.816);
    pave(f, ARTS_SCHOOL_LEFT, 0.9, ARTS_SCHOOL_RIGHT, 8.315);
    tile(-49.697, 7.299, 50.047, 8.739);
    tile(-49.697, 8.739, -48.51, 11.948);
    tile(ARTS_SCHOOL_LEFT - 0.771, 8.739, ARTS_SCHOOL_RIGHT + 0.88, 11.948);
    tile(48.347, 8.739, 50.047, 11.948);
    tile(-49.697, 11.948, 50.047, 29.614);
    tile(ARTS_SCHOOL_LEFT, 0.77, ARTS_SCHOOL_RIGHT, 7.3);

    for (const z of [14.38, 20.598]) {
        tile(-49.659, z, 50.042, z + 0.558, true, 0.003);
    }

    for (const [j, x] of artsSchoolColumns.entries()) {
        block(f, x, ARTS_SCHOOL_FRONT, 0.684, 0.684, ARTS_SCHOOL_CORNICE_HEIGHT);

        if (j % 2 === 0) {
            glow(f, x + ARTS_SCHOOL_COLUMN_SPACING * 0.5, 4.118, 3.019, 0xff_dd_b5);
        }

        tile(x - 0.419, 1.005, x + 0.419, 20.597, true, 0.004);
    }

    for (const [i, x] of artsSchoolPortals.entries()) {
        const s = i ? 1 : -1;
        block(f, x, 2.033, 4.933, 2.321, 0.547);
        block(f, x + s * 4.739, 1.754, 4.732, 1.475, 1.133);
        glow(f, x, 2.976, 3.051, 0xff_e6_c6);
    }

    const lamp = [];

    for (let i = 0; i < 16; i++) {
        const x = ARTS_SCHOOL_LEFT + (i - 5.5) * ARTS_SCHOOL_COLUMN_SPACING;

        if (i === 7 || i === 11) {
            continue;
        }

        tile(x - 1.472, 16.296, x + 1.472, 18.652, true, 0.011);
        tree(x, 17.431, 5.384 + 0.772 * Math.sin(i * 15.671), i % 4 ? 2 : 0, true);

        for (const z of [16.598, 18.376]) {
            hedge(f, x - 1.39, z, x + 1.39, z, 0.55, 11);
        }

        for (const side of [-1, 1]) {
            hedge(f, x + side * 1.133, 16.792, x + side * 1.133, 18.14, 0.55, 11);
        }

        if (i === 5 || i === 6 || i === 10 || i === 12 || i === 15) {
            continue;
        }

        if (i % 2 === 0) {
            bench(x + ARTS_SCHOOL_COLUMN_SPACING * 0.5, 17.488);
        } else if (
            block(f, x + ARTS_SCHOOL_COLUMN_SPACING * 0.5, 17.441, 0.165, 0.165, 4.58, 'rail')
        ) {
            lamp.push(x + ARTS_SCHOOL_COLUMN_SPACING * 0.5);
            glow(f, x + ARTS_SCHOOL_COLUMN_SPACING * 0.5, 17.441, 3.81, 0xf2_ee_cc);
        }
    }

    cityData.schoolLights = lamp;

    for (const [lo, hi] of [
        [-48.51, ARTS_SCHOOL_LEFT - 0.771],
        [ARTS_SCHOOL_RIGHT + 0.88, 48.347],
    ]) {
        pave(f, lo, 8.745, hi, 11.948, 4);

        for (let i = 0; i < Math.floor((hi - lo) / 5); i++) {
            const x = lo + 2.449 + i * 5.11;
            tree(x, 10.578, i % 2 ? 3.11 : 5.476, 1, true);
            plantedBed(x + 1.481, 10.931, 1.596, 0);
        }
    }

    // the bike lane and its parallel footpath continue beyond both ends
    tile(-49.696, 29.613, 50.048, 39.535);

    for (const x of [-49.042, -37.851, -25.698, -13.724, -1.747, 10.577, 22.444, 34.587, 46.733]) {
        tile(x, 21.184, x + 0.751, 39.544, true, 0.003);
    }

    for (let i = 0; i < 14; i++) {
        const x = -43.011 + i * 6.559;

        if (i === 6 || i === 11) {
            continue;
        }

        const z = 35.667 + x * 0.009;
        tree(x, z, 5.159 + 0.984 * Math.sin(i * 3.437), i % 3 ? 0 : 3, true);
        hedge(f, x - 1.681, z - 0.88, x + 1.681, z - 0.88, 0.833, 11);

        if (i % 2) {
            bench(x + 2.697, z + 0.412);
        } else {
            plantedBed(x - 2.571, z, 1.024, 1);
        }
    }
};
