import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const prepareKometa = (cityData, {frame, block, glow, pave, path, apron, estate}) => {
    const front = getCourtyardEdgeFrame(frame, cityData.architecture[5423], 0);
    pave(front, -9.43, 0, 9.43, 5.94);
    apron(front, -12.54, 5.94, 14.16, 13.12);
    apron(front, 9.43, -11.31, 14.16, 5.94);
    path(front, -11.27, 5.29, 11.41, 5.29, 1.48, 1);
    block(front, 0, 2.23, 6.29, 4.49, 1.05);
    glow(front, 0, 2.38, 3.78);
    const {tree} = estate(front);
    tree(-4.83, 13.94, 11.39, 0);
    tree(8.58, 13.77, 9.16, 0);
};
