import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {plantBirches} from './birches.js';
import {picketLines, lowRails} from './flower-beds.js';
import {yardOrigin, getHouseLayout, entranceSteps, stepDepth} from './sections.js';
import {paveYard} from './walks.js';
import {seats, poles, linePosts, pipe, markers} from './yard-objects.js';

const placeEntrances = (cityData, {estate, block, glow}) => {
    for (const id of [3270, 3273]) {
        const b = cityData.architecture[id];
        const {raised, offset, entrances} = getHouseLayout(b);
        const {f} = estate(id, raised ? 0 : Math.PI);
        const z = b.l * 0.5;

        for (const [j, i] of entrances.entries()) {
            const x = offset(i);
            block(f, x, z + 0.128, 2.973, 0.281, 2.436);

            if (raised) {
                const steps = entranceSteps[j];
                const depth = stepDepth(steps);
                block(f, x, z + depth * 0.5, 2.731, depth + 0.07, steps * 0.141 + 0.133);

                block(
                    f,
                    x - 1.239,
                    z + depth * 0.5 + 0.109,
                    0.087,
                    depth - 0.087,
                    1.192 + steps * 0.141,
                    'rail',
                );

                glow(f, x + 0.918, z + 0.278, 2.022 + steps * 0.141, 0xff_e8_c4);
            } else {
                block(f, x, z + 0.321, 1.495, 0.612, 0.112);
            }
        }
    }
};

export const prepareBirchYard = (cityData, helpers) => {
    const {frame, estate, block, glow} = helpers;
    const f = frame(...yardOrigin);
    paveYard(cityData, f, helpers);
    placeEntrances(cityData, helpers);

    for (const points of [...picketLines, ...lowRails, pipe]) {
        addFenceColliders(f, block, points, 0.523);
    }

    for (const [x, z, a, bin] of seats) {
        block(f, x, z, 2.187, 0.555, 0.851, 'rail', a);

        if (bin) {
            block(
                f,
                x + 1.521 * bin * Math.cos(a),
                z + 1.521 * bin * Math.sin(a),
                0.451,
                0.438,
                0.683,
                'rail',
                a,
            );
        }
    }

    for (const [x, z, a] of poles) {
        block(f, x, z, 0.245, 0.245, 6.512, 'rail', a);
        glow(f, x + 1.732 * Math.cos(a), z + 1.732 * Math.sin(a), 6.448, 0xff_f1_ca);
    }

    for (const [x, z] of linePosts) {
        block(f, x, z, 0.091, 0.091, 2.319, 'rail');
    }

    for (const [x, z] of markers) {
        block(f, x, z, 0.587, 0.588, 0.239);
    }

    plantBirches(estate(f));
};
