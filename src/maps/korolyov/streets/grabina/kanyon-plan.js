// the porticos face Grabina, the loading court is on the railway side
export const kanyonSteps = [
    {x: -6.637, w: 3.481, z: -4.817, landing: 1.817, n: 3, step: 0.342, top: 0.451, bank: true},
    {x: 13.301, w: 5.889, z: -5.015, landing: 1.592, n: 4, step: 0.351, top: 0.697, bank: false},
];

export const kanyonRamps = [
    {x: -9.287, z: -4.817, w: 1.326, depth: 3.684, h: 0.451, landing: 1.124, dir: 1},
    {x: 16.952, z: -3.423, w: 1.412, depth: 6.781, h: 0.697, landing: 1.592, dir: -1},
];

export const servicePlatform = {x: 4.418, w: 3.428, depth: 1.317, height: 0.24};
export const rearLift = {x: 2.136, w: 1.437, depth: 1.181, height: 7.128};
export const westWing = {x: 3.578, w: 5.483, depth: 1.038, height: 3.148};
export const basementLid = {x: -2.174, w: 2.681, depth: 1.161, height: 0.699};

export const plantRacks = [
    {x: -11.57, w: 3.422, depth: 0.689, top: 3.161, rows: 1, count: 3},
    {x: 9.12, w: 3.274, depth: 1.164, top: 3.596, rows: 2, count: 2},
    {x: 13.637, w: 3.869, depth: 0.871, top: 2.929, rows: 2, count: 3},
];

export const arcadeGames = [
    {x: 17.318, z: -1.113, w: 0.716, l: 0.861, h: 1.968},
    {x: 17.315, z: -2.051, w: 0.644, l: 0.827, h: 1.763},
];

export const prepareKanyonEntrances = (mall, wall, block, glow) => {
    for (const {x, z, w, landing, n, step, top} of kanyonSteps) {
        const run = landing + n * step;
        block(mall, x, z + run * 0.5, w, run, top);
        glow(mall, x, -1.925, 3.47, 0xff_ee_e0);
    }

    for (const {x, z, w, depth, h, dir} of kanyonRamps) {
        block(mall, x, z + (dir * depth) / 2, w, depth, h);
    }

    for (const game of arcadeGames) {
        block(mall, game.x, game.z, game.w, game.l, game.h);
    }

    const rear = wall(2600, 0);

    for (const q of [rearLift, servicePlatform, basementLid]) {
        block(rear, q.x, q.depth / 2, q.w, q.depth, q.height);
    }

    for (const rack of plantRacks) {
        block(rear, rack.x, rack.depth / 2, rack.w, rack.depth, rack.top, 'rail');
    }

    block(
        wall(2600, 1),
        westWing.x,
        westWing.depth / 2,
        westWing.w,
        westWing.depth,
        westWing.height,
    );

    block(
        wall(2600, 1),
        westWing.x - westWing.w / 2 - 0.368,
        westWing.depth * 0.559,
        0.659,
        0.903,
        0.365,
    );

    glow(rear, servicePlatform.x, 0.958, 3.302, 0xff_f1_ca);
    glow(wall(2600, 11), 0.283, 0.376, 3.423, 0xff_e8_ba);
};
