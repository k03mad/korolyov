import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const prepareNeptun = (cityData, {frame, estate, block, glow, tiles, path, apron}) => {
    const shop = cityData.architecture[2810];
    const {f, tree} = estate(2810);
    const main = getCourtyardEdgeFrame(frame, shop, 4);
    const side = getCourtyardEdgeFrame(frame, shop, 2);

    tiles(
        f,
        [
            [-16, 5.36],
            [-6.25, 5.36],
            [1.32, 13.21],
            [-16, 13.21],
        ],
        1,
    );

    tiles(
        f,
        [
            [-16, 13.21],
            [15.16, 13.21],
            [15.16, 22.53],
            [-16, 22.53],
        ],
        1,
    );

    apron(f, -22.45, -11.45, -15.98, 22.27);
    apron(f, 14.68, -11.45, 22.12, 22.27);
    path(f, -18.4, 20.92, 18.34, 20.92, 2.81, 1);
    block(main, -0.75, 2.19, 7.27, 4.49, 1.24);
    block(main, 3.54, 3.81, 1.24, 6.63, 1.24);
    block(side, -1.63, 1.71, 2.18, 3.41, 1.22);
    glow(main, -1.17, 2.41, 3.98);
    glow(side, -1.63, 1.44, 3.87);
    tree(6.52, 18.91, 11.91, 6);
    tree(14.27, 16.32, 10.36, 0);
};
