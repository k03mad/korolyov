import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const prepareGorkogo64 = (cityData, {frame, block, pave, glow}) => {
    const door = getCourtyardEdgeFrame(frame, cityData.architecture[5414], 5);
    pave(door, -7.71, 0, 7.71, 4.68);
    block(door, 0, 0.74, 4.32, 1.32, 0.34);
    glow(door, 0, 0.78, 3.08);
};
