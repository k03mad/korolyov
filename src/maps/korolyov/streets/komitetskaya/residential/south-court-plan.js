import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {
    courtOrigin,
    annexTruck,
    porchWidth,
    porchDepth,
    apronDepth,
    forEachPorch,
} from './apartment-plots.js';
import {placePlayground, playSeats} from './playground-plan.js';
import {plantSouthGardens, plantPorchVines} from './south-garden-plan.js';
import {southSigns} from './south-parking.js';
import {paveSouthWalks, southRails, southSeats} from './south-walks.js';

export const placeYellowPorch = (f, {block, glow}) => {
    block(f, 0, porchDepth * 0.5, porchWidth, porchDepth, 3.98);
    block(f, 0, porchDepth + apronDepth * 0.5, 4.047, apronDepth, 0.412);
    glow(f, 0.213, porchDepth + 0.294, 2.835, 0xff_e8_bb);
};

export const prepareBolshaya32 = (cityData, helpers) => {
    const {frame, block, estate} = helpers;
    const f = frame(...courtOrigin);

    forEachPorch((x, z, a) => placeYellowPorch(frame(...f.at(x, z), a), helpers));

    for (const points of southRails) {
        addFenceColliders(f, block, points, 0.544);
    }

    for (const [x, z, a, bin] of [...southSeats, ...playSeats]) {
        block(f, x, z, 2.187, 0.536, 0.826, 'rail', a);

        if (bin) {
            block(
                f,
                x + 1.521 * bin * Math.cos(a),
                z + 1.521 * bin * Math.sin(a),
                0.455,
                0.421,
                0.674,
                'rail',
                a,
            );
        }
    }

    for (const [x, z] of southSigns) {
        block(f, x, z, 0.103, 0.103, 3.369, 'rail');
    }

    block(f, annexTruck[0], annexTruck[1], 2.228, 6.254, 2.864, 'car', annexTruck[2]);

    paveSouthWalks(cityData, f, helpers);
    placePlayground(f, helpers, cityData.plantingCover);
    plantSouthGardens(estate(f));
    plantPorchVines(cityData, f);
};
