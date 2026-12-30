// the traces predate the second pair of lanes joining Pionerskaya at Chaikovskogo
// keep all the way ids so bus lines, saved positions and the search index still agree
export const adjustChaykovskogoJunction = (links, sides, items) => {
    const college = links[450];
    const approach = links[521];
    const continuation = links[517];
    const slip = links[506];
    const north = links[518];
    const south = links[436];
    // the platform on the outbound side is just before the second lane
    const gap = [-28_382, 876];
    const centre = [-27_319, 969];
    const split = [-26_974, 789];
    const merge = [-27_277, 626];
    college[5].splice(-6, 6, ...gap);
    college[6][7] = 17;

    approach[5] = [
        ...gap,
        -27_826,
        939,
        -27_529,
        964,
        -27_410,
        975,
        ...centre,
        -27_272,
        956,
        -27_219,
        935,
        -27_138,
        892,
        ...split,
    ];

    approach[6] = [0, 4, 8];
    approach[2] = 138;
    approach[3] = 4;
    approach[4] = 512;
    continuation[5].splice(0, 2, ...split, -26_581, 555);
    continuation[6] = [0, 2, 4];
    south[5].splice(0, 2, ...centre);
    north[5] = [...centre, -27_309, 841, -27_298, 723, ...merge];
    north[2] = 73;

    slip[5] = [
        ...split,
        -27_030,
        769,
        -27_087,
        753,
        -27_134,
        746,
        -27_169,
        736,
        -27_202,
        721,
        -27_231,
        702,
        -27_252,
        679,
        ...merge,
    ];

    slip[6] = [0, 8];
    links[505][5].splice(0, 2, ...merge);

    // a single signal opposite 43 serves the footpath up from the kindergarten
    for (const i of [111, 135]) {
        items[i][0] = 0;
    }

    items[110] = [2, -29_001, 800];
    sides[639][1] = [-28_989, 684, -29_001, 800, -29_010, 884];
    sides[640][1] = [-29_620, 606, -29_628, 648];
    sides[680][1] = [-28_366, 760, -28_345, 675];
    sides[619][1].splice(-2, 2, -29_010, 884);
    items[121] = [3, -28_537, 766, 'улица Чайковского'];
    items[120] = [3, -28_171, 994, 'улица Чайковского'];
    items[125] = [2, -27_449, 973];
    items[134] = [2, -27_308, 848];
    items[133] = [2, -27_177, 735];

    sides[603][1].splice(
        0,
        8,
        -27_419,
        853,
        -27_460,
        856,
        -27_581,
        852,
        -28_366,
        760,
        -28_570,
        738,
    );

    sides[606][1].splice(
        -6,
        6,
        -28_570,
        932,
        -28_488,
        945,
        -28_405,
        980,
        -28_182,
        1010,
        -27_620,
        1072,
        -27_445,
        1100,
        -27_386,
        1100,
    );

    sides[691][1].splice(0, 2, -28_182, 1010);
    sides[668][1] = [-27_445, 1100, -27_449, 973, -27_460, 856];
    sides[671][1].splice(-2, 2, -27_419, 853);

    sides[676][1] = [
        -27_419, 853, -27_308, 848, -27_261, 824, -27_216, 778, -27_177, 735, -27_134, 698,
    ];

    sides[675][1].splice(0, 2, -27_134, 698);
    sides[682][1].splice(-2, 2, -27_268, 1102);
    sides[683][1].splice(0, 2, -27_268, 1102);
};

export const chaykovskogoDisplays = [
    [14.777, 6.434, 1.19, 3.883],
    [92.56, -24.183, 1.338, 1.132],
];

// the slip road to the north leaves a triangular refuge between two crossings
export const prepareChaykovskogoIsland = (cityData, {estate, entry, tiles, kerb, block, glow}) => {
    const {roads} = cityData.plan;
    const {f} = estate({x: -2731, z: 95, a: 0});
    cityData.chaikovsky = f;

    for (const [id, side, start, end] of [
        [521, -1, 96, 146],
        [521, 1, 99, 118.892],
        [518, 1, 0, 35],
        [518, -1, 0, 9.78],
        [506, -1, 0, 37],
        [506, 1, 0, 37],
        [517, -1, 0, 6.53],
        [505, 1, 0, 5.63],
        [436, 1, 0, 12.948],
        [436, -1, 0, 12.193],
    ]) {
        entry(id, side, start, end);
    }

    const bank = [
        [3.971, -7.739],
        [4.481, -7.497],
        [5.682, -7.993],
        [10.732, -10.511],
        [14.232, -12.467],
        [19.928, -16.034],
        [19.779, -16.611],
        [15.383, -17.905],
        [10.178, -20.214],
        [6.244, -22.746],
        [5.761, -22.516],
        [4.947, -19.081],
        [4.227, -12.075],
        [3.971, -7.739],
    ];

    for (const indices of [
        [0, 1, 12, 12],
        [12, 1, 2, 3],
        [12, 3, 8, 11],
        [11, 8, 9, 10],
        [3, 4, 7, 8],
        [4, 5, 6, 7],
    ]) {
        tiles(
            f,
            indices.map(i => bank[i]),
            2,
            0.057,
        );
    }

    // lower the edge between the two kerb returns
    kerb(f, bank.slice(0, 8), -0.455);
    kerb(f, bank.slice(9, 12), -0.483);
    kerb(f, [bank[11], [4.472, -14.377]], -0.398);
    kerb(f, [[4.177, -10.22], bank[0], bank[1]], -0.344);
    const fill = (...points) => tiles(f, points, 'asphalt', -0.031);
    fill([-9.481, -4.764], [8.712, -5.192], [8.584, 8.976], [-9.192, 7.166]);
    fill([4.164, -30.817], [10.46, -22.561], [11.7, -8.164], [1.574, -8.97]);
    fill([7.632, -19.762], [30.4, -18.462], [23.962, -9.984], [6.176, -6.241]);
    fill([24.738, -21.882], [32.482, -24.239], [37.22, -15.453], [21.378, -15.443]);

    kerb(
        f,
        [
            [4.956, -35.74],
            [6.248, -32.149],
            [7.748, -29.818],
            [9.823, -28.267],
            [15.942, -23.418],
            [21.133, -21.987],
            [27.818, -21.536],
            [31.498, -22.946],
            [35.271, -25.239],
        ],
        -1.752,
    );

    kerb(
        f,
        [
            [-14.376, -4.835],
            [-9.612, -4.723],
            [-7.481, -4.991],
            [-5.847, -5.77],
            [-4.855, -6.769],
            [-4.17, -8.242],
            [-3.72, -10.874],
        ],
        -2.117,
    );

    kerb(
        f,
        [
            [-9.367, 9.349],
            [-8.26, 9.559],
            [-6.982, 10.147],
            [-6.157, 11.02],
            [-5.756, 12.08],
            [-5.451, 14.995],
        ],
        2.073,
    );

    kerb(
        f,
        [
            [1.355, 14.747],
            [1.86, 12.561],
            [2.561, 10.972],
            [4.177, 9.074],
            [5.882, 7.873],
            [8.276, 6.495],
            [10.953, 5.076],
            [13.884, 3.669],
        ],
        2.08,
    );

    roads[450].handPaint = d => Math.min(d - 22, 394.284 - d);
    roads[521].handPaint = d => Math.min(d - 7.18, 98.241 - d);
    roads[506].handPaint = () => -1;
    roads[517].handPaint = d => d - 15;
    roads[518].handPaint = d => d - 13;

    for (const [x, z, a] of chaykovskogoDisplays) {
        block(f, x, z, 0.865, 0.661, 7.33, 'rail', a);
        glow(f, x, z, 5.558, 0xf2_f9_fb);
    }
};
