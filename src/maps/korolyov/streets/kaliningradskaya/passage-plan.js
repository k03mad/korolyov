import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
export const PASSAGE_FRONT_EDGE = 4.618;
export const PASSAGE_BACK_EDGE = -8.227;
export const PASSAGE_OFFSET = 1.124;
export const PASSAGE_LENGTH = 25.326;
export const passageLandings = [-11.974, 11.974];
export const PASSAGE_CANTILEVER = 1.114;

export const PASSAGE2_BASE = 2.271,
    PASSAGE2_FLOOR_HEIGHT = 2.807,
    getPassage2FloorLevel = i => PASSAGE2_BASE + i * PASSAGE2_FLOOR_HEIGHT;

export const PASSAGE4_BASE = 0.991,
    PASSAGE4_FLOOR_HEIGHT = 2.811,
    getPassage4FloorLevel = i => PASSAGE4_BASE + i * PASSAGE4_FLOOR_HEIGHT;

export const PASSAGE2_PLINTH_COLOR = 0x9c_5c_4d;
export const passage2Ridge = getPassage2FloorLevel(10);
export const PASSAGE4_RIDGE = getPassage4FloorLevel(10) + 1.641;

// the projecting landings leave barely enough room for the narrow drive round the south corner
export const getKaliningradskyPassageOutline = b => {
    const u = PASSAGE_OFFSET - PASSAGE_LENGTH,
        v = PASSAGE_OFFSET + PASSAGE_LENGTH;

    const stairs = passageLandings.toReversed().flatMap(c => {
        const x = PASSAGE_OFFSET + c;

        return [
            [x + 2.55, PASSAGE_FRONT_EDGE],
            [x + 2.55, PASSAGE_FRONT_EDGE + 2.406],
            [x - 2.55, PASSAGE_FRONT_EDGE + 2.406],
            [x - 2.55, PASSAGE_FRONT_EDGE],
        ];
    });

    b.w = 2 * v;
    b.l = -2 * PASSAGE_BACK_EDGE;

    return [
        [u, PASSAGE_BACK_EDGE],
        [v, PASSAGE_BACK_EDGE],
        [v, PASSAGE_FRONT_EDGE],
        ...stairs,
        [u, PASSAGE_FRONT_EDGE],
    ].flatMap(([x, z]) => [10 * (b.x + x * b.c - z * b.s), 10 * (b.z + x * b.s + z * b.c)]);
};

export const passageTowAwaySign = [-14.146, 7.187];

export const passageHeatingRoute = [
    [-25.367, -21.199],
    [-13.108, -21.199],
    [1.013, -21.217],
    [14.056, -21.236],
    [23.177, -21.267],
];

export const passageYardLights = [
    [19.445, -19.663],
    [-22.779, -19.614],
    [-42.262, -36.106],
    [-68.214, -36.132],
];

const flags = pattern => Array.from(pattern, c => c === '1');

export const prepareKaliningradskyPassageCourt = (
    cityData,
    {estate, block, pad, glow, apron, path},
) => {
    const four = estate(2824);
    const {f, tree, plantedBed} = four;

    addBuildingVolumes(cityData.architecture[2824], f, [
        [
            PASSAGE_OFFSET - PASSAGE_LENGTH,
            PASSAGE_BACK_EDGE,
            PASSAGE_OFFSET + PASSAGE_LENGTH,
            PASSAGE_FRONT_EDGE,
            PASSAGE4_RIDGE,
        ],
        ...passageLandings.map(x => [
            PASSAGE_OFFSET + x - 2.726,
            0.411,
            PASSAGE_OFFSET + x + 2.726,
            PASSAGE_FRONT_EDGE - 0.249,
            PASSAGE4_RIDGE + 2.857,
        ]),
    ]);

    block(f, ...passageTowAwaySign, 0.114, 0.117, 3.664, 'rail');
    // a narrow kerb in front of the entrances, two bands of parking along the back
    apron(f, -23.954, 7.764, 25.89, 8.981);

    for (const x of passageLandings) {
        apron(
            f,
            x + PASSAGE_OFFSET - 3.54,
            PASSAGE_FRONT_EDGE - 0.2,
            x + PASSAGE_OFFSET + 3.54,
            8.117,
        );
    }

    const entryTrees = () => {
        for (const x of [-20.156, -18.151, -6.804, -3.695, 3.773, 6.822, 19.718, 22.17]) {
            const z = 6.612 + 0.59 * Math.sin(x * 0.71);
            let selectedTreeType;

            if (x === -6.804) {
                selectedTreeType = 1;
            } else {
                selectedTreeType = x > 0 ? 0 : 2;
            }

            tree(x, z, 7.81 + 2.311 * Math.cos(x), selectedTreeType, true);
            plantedBed(x + 0.517, z, 1.294);
            plantedBed(x - 0.936, z, 1.875);
        }

        for (const [x, u] of [
            [-22.833, -15.792],
            [-7.833, 7.814],
            [18.166, 24.49],
        ]) {
            for (let j = x + 0.61; j < u - 0.438; j += 1.633) {
                plantedBed(j, 7.075, 1.052 + 0.258 * Math.cos(j), 0);
            }
        }

        tree(-20.829, 15.804, 11.34, 1);
        tree(-4.489, 16.135, 9.521);
        tree(8.842, 16.418, 12.855);
        tree(24.22, 16.278, 9.2, 1);
        tree(28.664, 14.416, 8.3, 1);
    };

    entryTrees();

    for (const x of passageLandings) {
        glow(f, x + PASSAGE_OFFSET, PASSAGE_FRONT_EDGE + 2.452, 3.319);
    }

    const row = (x, z, a, str) => pad(f, x, z, a, flags(str), 2.677);

    row(-12.071, -17.593, 0, '10111101110');

    row(12.666, -17.686, 0, '111110110');

    row(-11.215, -28.663, PI, '1110');

    // the exposed north end is just wide enough for a footpath
    path(f, 27.906, 8.517, 27.906, -12.935, 1.763);

    path(f, -25.846, -12.935, 27.94, -12.935, 1.352);

    path(f, -25.818, -12.95, -25.818, 0.849, 1.236);

    for (const x of [-21.61, -15.192, -9.821, -2.323, 6.273, 13.314, 21.87]) {
        tree(x, -10.851, 7.154 + 2.542 * Math.sin(x * 5.211), x < 0 ? 1 : 0);
        plantedBed(x + 1.885, -10.735, 1.245);
        plantedBed(x + 0.615, -10.547, 1.187);
    }

    for (const [x, z] of passageYardLights) {
        block(f, x, z, 0.221, 0.221, 8.637, 'rail');
        glow(f, x + 0.116, z - 2.612, 8.129, 0xff_d6_9a);
    }

    const two = estate(2745, PI);
    const g = two.f;
    cityData.passageFront = g;

    addBuildingVolumes(cityData.architecture[2745], g, [
        [-24.15, -7.55, 24.15, 7.55, passage2Ridge],
        [-2.839, -7.552, 2.839, -1.774, passage2Ridge + 2.732],
    ]);

    block(g, 2.992, 9.115, 5.997, 3.097, 4.954);
    glow(g, 3.485, 9.569, 5.014);
    apron(g, -23.677, 7.48, 22.486, 11.897);

    for (const s of [-1, 1]) {
        apron(g, s * 10.763 - 4.291, -14.109, s * 10.763 + 4.291, -7.392);
    }

    path(g, -25.358, -14.877, -25.358, 11.907, 1.281);
    path(g, -25.594, 18.691, 20.44, 18.691, 1.293);

    // return pipe and dark steel fence at the boundary of the service yard
    for (const [x, z] of passageHeatingRoute) {
        block(g, x, z, 0.168, 0.364, 2.467, 'rail');
    }

    two.railing(-28.55, -22.77, 22.774, -22.79, 0x35_39_34, 1.364, 12);

    for (const x of [-21.23, -17.451, -4.967, 1.234, 4.415, 17.549, 20.396]) {
        two.tree(x, -11.899, 6.171 + 4.941 * Math.cos(x * 0.697), x > 10 ? 3 : 2, true);
        two.plantedBed(x - 0.75, -11.484, 1.435);
        two.plantedBed(x + 0.374, -10.727, 1.364);
        two.plantedBed(x + 0.547, -20.347, 1.412, 3);
    }

    for (const [x, z, h, k] of [
        [-24.893, 16.747, 11.1, 1],
        [-12.073, 17.479, 9.674, 2],
        [-5.28, 17.688, 8.521],
        [1.93, 17.025, 10.288, 6],
        [9.064, 17.872, 9.518, 2],
        [16.861, 17.638, 12.879],
        [22.278, 14.619, 7.831],
    ]) {
        two.tree(x, z + 3.89, h, k);
        two.plantedBed(x - 0.71, z + 0.241, 1.112);
    }

    for (const x of [-20.585, -6.483, 8.378, 16.78, 19.914]) {
        two.plantedBed(x, 16.677, 0.864, 1);
        two.plantedBed(x + 1.274, 17.252, 0.965, 1);
    }

    for (const q of [-20.51, -12.427, -3.974, 3.673, 9.615, 16.51]) {
        let treeType;

        if (q < -17) {
            treeType = 1;
        } else {
            treeType = q > 0 ? 0 : 6;
        }

        two.tree(q, 25.211, 10.63 + 3.415 * Math.sin(q), treeType);
    }

    two.railing(-25.163, 28.733, 18.021, 28.733, 0x61_71_54, 0.61);
};

export const placeKaliningradskyPassageCars = (cityData, park) => {
    const frame = cityData.passageFront;

    for (const [x, z, turn] of [
        [-19.334, 9.364, 0.008],
        [-11.217, 9.556, -0.029],
        [-4.763, 9.477, 0.016],
        [9.935, 9.473, 0.014],
        [16.381, 9.514, PI - 0.041],
    ]) {
        park(...frame.at(x, z), frame.a + PI * 0.5 + turn, false, -0.009, true);
    }
};
