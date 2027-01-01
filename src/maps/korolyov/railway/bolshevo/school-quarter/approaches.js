// два въезда со Школьной соединены проездом вдоль торца дома 6/3
export const addBolshevoSchoolDrives = (links, dirt) => {
    const school = links[2302];
    const byLogHouse = [-2266, -15_157];
    const byBrickHouse = [-2733, -14_651];
    const turn = [-1873, -14_975];
    const yard = [-1976, -14_648];
    school[5].splice(6, 0, ...byBrickHouse, ...byLogHouse);
    school[6] = [0, 1, 3, 4, 5, 6];
    const verge = school[2] * 0.05;
    school[2] = 59;

    links.push(
        [0, 0, 37, 1, 0, [...byBrickHouse, -2507, -14_656, -2218, -14_649, ...yard], [0, 3]],
        [
            0,
            0,
            41,
            1,
            0,
            [...byLogHouse, -2176, -15_082, -2023, -15_011, ...turn, -1485, -14_944],
            [0, 3, 4],
        ],
        [0, 0, 37, 1, 0, [...turn, ...yard, -2016, -14_485, -2053, -14_242], [0, 1, 3]],
        [0, 0, 35, 1, 0, [...yard, -1674, -14_652, -1403, -14_656], [0, 2]],
    );

    // за Гражданской асфальт чуть уже, проезд наискосок к бакам грунтовый
    const eastVerge = links[2223][2] * 0.05;
    links[2223][2] = 57;
    const dirtVerge = links[2303][2] * 0.05;
    links[2303][2] = 34;
    links[2303][4] |= dirt;
    return [verge, eastVerge, dirtVerge];
};

// узкая асфальтовая лента проходит между оградой школы и домом 17/3
export const alignSchoolBend = (links, sides) => {
    const lane = links[2387];
    const street = links[2223];
    const fork = [756, -18_337];
    const end = [-229, -18_726];
    street[5].splice(12, 0, ...fork);
    street[6] = [0, 3, 6, 7, 8, 15];
    lane[2] = 35;

    lane[5] = [
        ...end,
        -133,
        -18_673,
        15,
        -18_593,
        88,
        -18_555,
        129,
        -18_551,
        220,
        -18_616,
        288,
        -18_671,
        337,
        -18_685,
        364,
        -18_667,
        512,
        -18_543,
        666,
        -18_409,
        ...fork,
    ];

    lane[6] = [0, 11];

    // тропа от лесной развилки огибает ограду участка за домом 17Б
    sides[2182][1] = [
        -793,
        -19_048,
        -628,
        -18_990,
        -521,
        -18_912,
        -496,
        -18_872,
        -403,
        -18_835,
        ...end,
    ];
};
