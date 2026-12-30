export const tsniimashCrossing = [
    [208, -3.1, 23.49, 13.23, 1],
    [216, 18.25, 21.64, 12.03, -1],
    [207, -0.31, 53.99, 13.04, 1],
    [215, 21.75, 50.88, 13.81, -1],
];

export const prepareTsniimashForecourt = (cityData, {estate, block, tiles, apron, glow, entry}) => {
    const {f, plantedBed, tree} = estate(1646, Math.PI);

    tiles(
        f,
        [
            [-29.7, 6.56],
            [29.5, 6.56],
            [29.51, 22.88],
            [-29.83, 28.95],
        ],
        2,
    );

    block(f, 0, 10.49, 37.84, 7.41, 0.39);

    for (const x of [-14.45, -7.22, 0, 7.22, 14.45]) {
        glow(f, x, 10.36, 3.54);
    }

    for (const x of [-24.61, 24.51]) {
        block(f, x, 13.35 - 0.033 * x, 10.15, 0.66, 0.57, 'wall', -0.033);

        for (const dx of [-3.6, -1.2, 1.2, 3.6]) {
            plantedBed(x + dx, 13.35 - 0.033 * (x + dx), 0.84, 2);
        }
    }

    // обе пары спусков открываются к разрыву между сводами
    for (const [id, x, z, width] of tsniimashCrossing) {
        cityData.replacedFences.add(id);
        block(f, x, z, width, 4.36, 4.24, 'wall', -0.091);
    }

    // проезд между корпусами до ворот у дома 4 к1
    apron(f, 64.7, 5.17, 74.18, 19.36);
    entry(337, 1, 39.13, 49.57);
    block(f, 69.36, 5.11, 9.21, 0.32, 2.38, 'wall', -0.014);
    block(f, 47.32, 17.68, 35.04, 0.41, 2.69, 'wall', -0.086);

    for (const x of [35.68, 43.72, 54.64, 60.9]) {
        tree(x, 12.54, 10.7, 3);
    }

    const office = estate(1663, Math.PI).f;

    tiles(
        office,
        [
            [-16.71, 4.01],
            [16.65, 4.01],
            [16.65, 14.06],
            [-16.71, 15.87],
        ],
        1,
    );

    block(office, -7.13, 5.61, 11.38, 2.77, 0.22);
    glow(office, -7.13, 5.83, 3.22);
};
