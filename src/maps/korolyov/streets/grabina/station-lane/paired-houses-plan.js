import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const westStep = {x: 0.362, depth: 1.596, w: 2.182};
export const cellarStair = 9.913;

export const preparePairedHouses = (cityData, {frame, glow, block}) => {
    for (const id of [2555, 2557, 2562]) {
        const tower = cityData.architecture[id];
        const west = getCourtyardEdgeFrame(frame, tower, 2);
        const east = getCourtyardEdgeFrame(frame, tower, 0);
        block(west, westStep.x, westStep.depth / 2, westStep.w, westStep.depth, 0.274);
        block(east, cellarStair, 0.843, 4.087, 1.689, 1.318, 'rail');
        glow(west, westStep.x, 0.788, 3.051, 0xff_e8_c4);

        if (id === 2562) {
            glow(east, -3.762, 0.745, 2.911, 0xff_e9_c8);
        }
    }
};
