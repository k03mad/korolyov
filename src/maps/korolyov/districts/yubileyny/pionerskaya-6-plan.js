import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const PIONERSKAYA_6_END_PORCH = 4.93;
export const pionerskaya6Entrances = [-43.17, -14.41, 14.37, 43.18];

export const preparePionerskaya6 = (cityData, {estate, block, pave, path, frame, glow}) => {
    const house = cityData.architecture[3999];
    const front = getCourtyardEdgeFrame(frame, house, 6);
    const {tree, plantedBed} = estate(front);
    path(front, -63.17, 7.64, 62.44, 7.64, 2.43, 1);

    for (let i = 0; i < 13; i++) {
        const x = -56.31 + i * 9.24;
        tree(x, 4.12 + Math.cos(x), 11.56 + 1.41 * Math.sin(i), 6, false, true);
        plantedBed(x - 1.47, 2.69, 1.18);
    }

    for (const [i, entrances] of [
        [0, pionerskaya6Entrances],
        [1, [PIONERSKAYA_6_END_PORCH]],
    ]) {
        const f = getCourtyardEdgeFrame(frame, house, i);
        const {bench} = estate(f);

        for (const x of entrances) {
            block(f, x, 1.16, 5.86, 2.42, 3.19);
            pave(f, x - 3.21, 0, x + 3.41, 4.15);
            path(f, x + 1.35, 2.18, x + 1.35, 7.11, 2.33, 1);
            glow(f, x + 1.35, 2.29, 2.93);
            bench(x - 4.42, 1.19);
        }
    }
};
