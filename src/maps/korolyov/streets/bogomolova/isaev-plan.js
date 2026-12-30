export const ISAEV_ENTRY = 16.48;

export const prepareIsaevEntrance = (cityData, {estate, block, tiles, glow}) => {
    const {f, tree, plantedBed} = estate(1623);
    const x = ISAEV_ENTRY;
    cityData.plan.roads[328].treeGaps = [{side: 1, from: 382, to: 417}];
    // у поворота Богомолова ступени прерывают линию типового забора
    block(f, x, 27.12, 23.75, 3.54, 0.41);

    tiles(
        f,
        [
            [x - 13.28, 25.27],
            [x + 13.28, 25.27],
            [x + 13.28, 30.18],
            [x - 13.28, 29.61],
        ],
        2,
    );

    for (const side of [-1, 1]) {
        block(f, x + side * 10.64, 28.17, 0.337, 0.341, 3.25);
        glow(f, x + side * 4.68, 27.78, 3.29);
        tree(x + side * 17.73, 28.53, 12.58, 0);

        for (let i = 0; i < 5; i++) {
            plantedBed(x + side * (14.3 + i * 1.65), 28.41, 1.24, 2);
        }
    }
};
