export const prepareSvobodnayaApproach = links => {
    const fork = [-5453, -20_844];
    const road = links[2629];
    const lane = links[2630];
    road[5].splice(-4, 2, ...fork);
    road[1] = 0;
    road[2] = 41;
    road[3] = 1;
    road[4] = 0;
    lane[0] = road[0];
    lane[2] = 36;

    lane[5] = [
        -5335,
        -22_049,
        -5354,
        -21_735,
        -5369,
        -21_515,
        -5378,
        -21_369,
        -5402,
        -21_092,
        ...fork,
    ];

    lane[6] = [0, 5];

    const name = links[2651][0];
    const main = links[2676];
    const bend = links[2679];
    const track = links[2681];

    for (const segment of [main, bend, track]) {
        segment[0] = name;
    }

    const turn = [-3933, -21_876];
    main[2] = 39;

    main[5] = [
        -4978,
        -20_217,
        -4472,
        -21_025,
        -4016,
        -21_766,
        ...turn,
        -3787,
        -21_920,
        -3491,
        -21_969,
    ];

    main[6] = [0, 1, 3, 5];
    track[2] = 33;
    track[5] = [-4743, -22_007, -4395, -21_954, ...turn];
    track[6] = [0, 2];
    const sideLane = [-4305, -22_602];
    bend[2] = 37;
    bend[5].splice(8, 0, ...sideLane);
    bend[6] = [0, 1, 4, 6];

    // short lanes serving the last gardens on each side of the museum
    road[6] = [0, 1, 2, 3, 4, 5];

    links.push(
        [road[0], 0, 32, 1, 4, [-5128, -20_403, -5346, -20_275, -5756, -20_016], [0, 2]],
        [
            name,
            0,
            31,
            1,
            4,
            [
                ...sideLane,
                -4395,
                -22_478,
                -4452,
                -22_455,
                -4511,
                -22_424,
                -4592,
                -22_427,
                -4834,
                -22_456,
            ],
            [0, 5],
        ],
        [
            0,
            0,
            38,
            1,
            32,
            [
                -4787, -19_961, -4633, -20_175, -4539, -20_334, -4353, -20_725, -4281, -20_887,
                -4314, -20_926, -4472, -21_025,
            ],
            [0, 2, 4, 6],
        ],
    );
};
