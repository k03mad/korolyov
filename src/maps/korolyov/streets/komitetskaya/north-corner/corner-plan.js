import {addFenceColliders} from '../../../buildings/courtyard-layout.js';
import {porchDepth, porchWidth} from '../residential/apartment-plots.js';

import {
    aroundDoor,
    clubBend,
    clubRadius,
    entrancePosts,
    cornerOrigin,
    forEachSection,
} from './corner-plots.js';
import {plantCorner} from './planting.js';
import {placeCastleYard} from './playground-plan.js';
import {paveCorner} from './walks.js';
import {
    entrySigns,
    yellowStops,
    binShelter,
    shrubsInPots,
    seats,
    lawnRails,
    lamps,
} from './yard-layout.js';

export const prepareKomitetskayaCorner = (cityData, helpers) => {
    const {frame, block, glow} = helpers;
    const f = frame(...cornerOrigin);
    paveCorner(cityData, f, helpers);
    placeCastleYard(f, helpers);
    plantCorner(helpers.estate(f));

    for (const run of lawnRails) {
        addFenceColliders(f, block, run, 0.577);
    }

    for (const [x, z, a] of seats) {
        block(f, x, z, 2.187, 0.557, 0.859, 'rail', a);
    }

    for (const [x, z] of shrubsInPots) {
        block(f, x, z, 0.796, 0.794, 0.332, 'rail');
    }

    for (const [x, z] of yellowStops) {
        block(f, x, z, 0.55, 0.55, 0.269, 'rail');
    }

    for (const [x, z] of entrySigns) {
        block(f, x, z, 0.109, 0.109, 3.884, 'rail');
    }

    for (const [x, z, a] of lamps) {
        block(f, x, z, 0.194, 0.194, 7.303, 'rail', a);
        glow(f, x, z, 6.927, 0xff_e6_be);
    }

    const [bx, bz, ba] = binShelter;
    block(f, bx, bz, 4.982, 3.423, 2.389, 'wall', ba);
    block(f, bx - 3.341 * Math.cos(ba), bz - 3.341 * Math.sin(ba), 1.518, 1.658, 1.868, 'wall', ba);

    for (const angle of entrancePosts) {
        const [x, z] = aroundDoor(angle, clubRadius - 0.391);
        block(f, x, z, 0.371, 0.401, 3.399, 'wall', angle);
    }

    for (let i = 0; i < 13; i++) {
        const a = (Math.PI * (i + 0.5)) / 26;
        const [x, z] = aroundDoor(a, (clubBend[2] + clubRadius - 0.219) * 0.5);
        block(f, x, z, 1.083, clubRadius - clubBend[2] - 0.166, 0.176, 'wall', a);
    }

    glow(f, clubBend[0] - 5.382, clubBend[1] + 5.382, 3.215, 0xff_e6_bf);

    forEachSection(({door: [x, z, a]}) => {
        const local = frame(...f.at(x, z), a);
        block(local, 0, porchDepth * 0.5, porchWidth, porchDepth, 3.951);
        block(local, 0, porchDepth + 0.662, porchWidth + 0.272, 1.382, 0.221);
        block(local, -2.496, 0.123, 1.143, 0.214, 2.758);
        glow(local, 0.079, porchDepth + 0.467, 2.883, 0xff_e6_cc);
    });
};
