import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {plantFirstYard} from './birches.js';
import {lowRails, picketLines} from './flower-beds.js';
import {yardOrigin, getHouseLayout, entranceDepth, thresholdHeight} from './sections.js';
import {paveFirstYard} from './walks.js';
import {
    seats,
    bins,
    lampPosts,
    dryingLines,
    panelBox,
    powerHouse,
    shelters,
    roadSigns,
} from './yard-objects.js';

const placeVestibules = (cityData, {estate, block, glow}) => {
    for (const id of [3272, 3271]) {
        const {f} = estate(id);
        const b = cityData.architecture[id];
        const {entries, steps, isCorner, offset} = getHouseLayout(b);
        const z = b.l * 0.5;

        for (const [j, i] of entries.entries()) {
            const x = offset(i);
            const depth = entranceDepth(steps[j]);
            const rise = thresholdHeight(steps[j], isCorner);
            block(f, x, z + 0.571, 3.051, 1.203, 2.489 + rise);
            block(f, x, z + depth * 0.5, 2.986, depth + 0.059, rise + 0.047);

            if (!isCorner) {
                glow(f, x + 0.941, z + 1.214, 2.129 + rise, 0xff_ef_cc);
            }
        }
    }
};

const placeStreetEquipment = (f, {block, glow}) => {
    for (const [x, z, a, bin] of seats) {
        block(f, x, z, 2.187, 0.557, 0.859, 'rail', a);

        if (bin) {
            block(
                f,
                x + 1.521 * bin * Math.cos(a),
                z + 1.521 * bin * Math.sin(a),
                0.451,
                0.441,
                0.686,
                'rail',
                a,
            );
        }
    }

    for (const [x, z] of bins) {
        block(f, x, z, 0.336, 0.327, 0.614, 'rail');
    }

    for (const [x, z, a] of lampPosts) {
        block(f, x, z, 0.246, 0.246, 6.512, 'rail', a);
        glow(f, x + 1.732 * Math.cos(a), z + 1.732 * Math.sin(a), 6.448, 0xff_f1_ca);
    }

    for (const points of dryingLines) {
        for (const [x, z] of points) {
            block(f, x, z, 0.098, 0.098, 2.207, 'rail');
        }
    }

    const heights = {wheelchair: 2.081, priority: 3.398, yield: 4.001, truckRestriction: 4.51};

    for (const [x, z, a, type] of roadSigns) {
        block(f, x, z, 0.103, 0.103, heights[type], 'rail', a);
    }
};

const placeUtilityYard = (cityData, f, {block, tiles, path}) => {
    for (const [[x, z, a], w, l, h] of [
        [panelBox, 1.601, 0.775, 1.683],
        [powerHouse, 8.148, 5.882, 3.213],
        [shelters, 6.645, 2.376, 2.578],
    ]) {
        block(f, x, z, w, l, h, 'wall', a);
    }

    tiles(
        f,
        [
            [51.616, -58.428],
            [61.295, -59.664],
            [64.559, -42.918],
            [54.601, -41.593],
        ],
        'asphalt',
        -0.019,
        cityData.plantingCover,
    );

    path(f, 41.788, -46.811, 54.265, -51.126, 1.383, 'dirt');
};

export const prepareFirstYard = (cityData, helpers) => {
    const {estate, frame, block} = helpers;
    const f = frame(...yardOrigin);
    paveFirstYard(cityData, f, helpers);
    placeVestibules(cityData, helpers);
    placeUtilityYard(cityData, f, helpers);
    placeStreetEquipment(f, helpers);

    for (const points of [...lowRails, ...picketLines]) {
        addFenceColliders(f, block, points, 0.55);
    }

    plantFirstYard(estate(f));
};
