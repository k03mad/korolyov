// the asphalt on Tsentralnaya ends before the two unpaved residential lanes
export const addSettlementTurns = links => {
    const street = links[63][0];
    const [flags, west, stops] = links[63].slice(4);
    const split = 8;
    links.push([street, 1, 39, 1, flags, west.slice(0, split * 2 + 2), [0, split]]);

    links[63] = [
        street,
        1,
        43,
        1,
        0,
        [...west.slice(split * 2, -4), -8073, 27_445, -8051, 27_412, -7991, 27_391, -7862, 27_339],
        [0, ...stops.slice(1, -1).map(i => i - split), 22 - split],
    ];

    const east = links[108];

    links.push([
        street,
        1,
        46,
        1,
        0,
        [...east[5].slice(0, 2), -7849, 27_525, ...east[5].slice(2, 10)],
        [0, 1, 5],
    ]);

    east[2] = 41;
    east[3] = 1;
    east[5] = east[5].slice(8);
    east[6] = east[6].slice(2).map(i => i - 4);
    links[115] = [street, 1, 59, 2, 256, [-8058, 27_539, -7982, 27_519, -7849, 27_525], [0, 2]];
    links[109][1] = 1;
    links[109][2] = 57;

    for (const i of [113, 114, 116]) {
        links[i][2] = 38;
        links[i][4] |= 4;
    }

    links[113][5] = [-7348, 26_626, -7331, 26_829, -7486, 26_942, -7569, 26_987, -7855, 27_006];
    links[113][6] = [0, 4];

    links[2801][5] = [-3020, -47_908, -3006, -47_961, -2965, -48_143, -2944, -48_245];
    links[2801][6] = [0, 3];

    for (const id of [2797, 2798, 2801]) {
        links[id][2] = 74;
    }

    // short side of the loop between the shop and the park at Lesnye Polyany
    links.push([
        links[2798][0],
        1,
        71,
        2,
        256,
        [-2944, -48_245, -2821, -48_224, -2753, -48_222, -2727, -48_247, -2692, -48_498],
        [0, 4],
    ]);
};

// unmarked asphalt in front of the shelter, connecting both sides of the turning loop
export const isTorfTurn = (x, z) => x > -819.9 && x < -781.6 && z > 2731 && z < 2759.7;

export const prepareSettlementTurns = (cityData, {tiles, frame, tileArea}) => {
    const f = frame(0, 0);
    const stop = cityData.plan.platforms.get(4).loc;
    tileArea(frame(stop.x, stop.z, stop.a), -1.312, -2.649, 1.945, 2.658, 2);

    for (const points of [
        [
            [-819.5, 2748],
            [-809.6, 2736.2],
            [-783.68, 2731.24],
            [-784.26, 2744.37],
        ],
        [
            [-819.5, 2748],
            [-784.26, 2744.37],
            [-782.05, 2757.23],
            [-810.44, 2759.51],
        ],
        [
            [-298.03, -4847.28],
            [-269.25, -4855.36],
            [-264.67, -4841.12],
            [-296.5, -4834],
        ],
        [
            [-296.5, -4834],
            [-264.67, -4841.12],
            [-267.13, -4818.55],
            [-297.19, -4821.14],
        ],
    ]) {
        tiles(f, points, 'asphalt', -0.026);
    }
};
