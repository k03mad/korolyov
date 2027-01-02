import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {courtOrigin, porchDepth, porchWidth} from './apartment-plots.js';
import {placeBallCourts} from './ball-court.js';
import {plantNorthGardens} from './north-garden-plan.js';
import {forEachPorch, pickupEntrance, deliveryVan, officeBend, ventHouse} from './north-plots.js';
import {courtyardRails, courtyardSeats, paveNorthWalks} from './north-walks.js';
import {placeSandCourt} from './sand-court.js';
import {paveVergeParking} from './verge-parking.js';

const placePorches = (f, {frame, block, glow}) => {
    forEachPorch((x, z, a, arched) => {
        const local = frame(...f.at(x, z), a);
        const w = arched ? 4.706 : porchWidth;
        block(local, 0, porchDepth * 0.5, w, porchDepth, 3.939);

        if (arched) {
            for (const s of [-1, 1]) {
                block(local, 2.222 * s, 2.837, 0.271, 2.369, 2.746);
            }

            block(local, 0, 2.737, 4.257, 2.219, 0.386);
        } else {
            block(local, 0, porchDepth + 0.662, w + 0.272, 1.382, 0.221);
            block(local, -2.496, 0.123, 1.143, 0.214, 2.758);
        }

        glow(local, 0.079, porchDepth + 0.482, 2.824, 0xff_e8_bb);
    });

    const [x, z, a] = pickupEntrance();
    const local = frame(...f.at(x, z), a);
    block(local, 0, 0.201, 3.061, 0.427, 3.809);
    block(local, 0, 1.728, 2.568, 2.716, 1.094);
    block(local, 0, 4.106, 3.072, 2.263, 0.979);
    block(local, -5.226, 2.418, 7.831, 1.257, 0.911);
    block(local, 1.465, 2.217, 0.113, 0.119, 3.51, 'rail');
    glow(local, -0.05, 2.453, 3.313, 0xe6_ef_ff);
    const [tx, tz, ta] = deliveryVan;
    block(f, tx, tz - 0.177, 2.314, 6.369, 3.222, 'car', ta);
    const [cx, cz, r] = officeBend;

    for (const t of [0.138, 0.493, 1.078, 1.433]) {
        const u = r + 2.657;
        block(f, cx + u * Math.sin(t), cz - u * Math.cos(t), 0.721, 0.721, 3.253, 'wall', t);
    }

    const p = frame(...f.at(cx, cz), Math.PI * 1.25);
    block(p, 0, r + 1.861, 4.336, 3.926, 0.247);
    glow(p, 0, r + 2.41, 3.085, 0xff_ed_d3);
};

export const prepareCourtHouses = (cityData, helpers) => {
    const f = helpers.frame(...courtOrigin);
    const {block} = helpers;
    const [x0, z0, a0, w, d] = ventHouse;
    block(f, x0, z0, w, d, 3.299, 'wall', a0);

    for (const run of courtyardRails) {
        addFenceColliders(f, block, run, 0.549);
    }

    for (const [x, z, a, bin] of courtyardSeats) {
        block(f, x, z, 2.184, 0.563, 0.834, 'rail', a);

        if (bin) {
            block(
                f,
                x + 1.521 * bin * Math.cos(a),
                z + 1.521 * bin * Math.sin(a),
                0.455,
                0.43,
                0.674,
                'rail',
                a,
            );
        }
    }

    paveNorthWalks(cityData, f, helpers);
    paveVergeParking(cityData, f, helpers);
    placePorches(f, helpers);
    placeSandCourt(f, helpers, cityData.plantingCover);
    placeBallCourts(f, helpers, cityData.plantingCover);
    plantNorthGardens(helpers.estate(f));
};
