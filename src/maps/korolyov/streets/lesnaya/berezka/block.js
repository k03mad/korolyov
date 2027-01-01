import {stationYard} from '../../karla-marksa/station-yard-plan.js';

import {buildBerezkaGarden, gardenOrigin} from './garden.js';
import {buildBerezka} from './preschool.js';
import {buildLesnayaSubstation} from './substation.js';

export const registerBerezka = (block, site, frame) => {
    block(2458, buildBerezka, 0, 1132);
    block(15_190, buildLesnayaSubstation, Math.PI * 0.5, 521);

    const f = frame(...stationYard);
    site(frame(...f.at(...gardenOrigin), f.a), buildBerezkaGarden, 417, 55);
};
