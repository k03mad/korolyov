import {buildResidentialSign} from '../../../../../city/infrastructure/residential-sign.js';
import {stationYard} from '../station-yard-plan.js';

import {buildBinShelter} from './bin-shelters.js';
import {buildCornerHouse} from './corner-houses.js';
import {cornerHouses} from './corner-plan.js';
import {binShelters} from './corner-yard.js';
import {buildVillaGarage} from './garage.js';
import {gateAngle, gateOrigin, gateSigns} from './gate-plan.js';
import {buildMarksaArchways} from './gate.js';
import {buildHistoricHouse} from './houses.js';
import {buildHistoricCourtSubstation} from './substation.js';
import {buildMarksaVilla} from './villa.js';

export const registerHistoricCourt = (block, site, frame) => {
    for (const id of [2437, 2438, 2436]) {
        block(id, buildHistoricHouse, 0, 1241);
    }

    for (const id of cornerHouses) {
        block(id, buildCornerHouse, 0, 1064);
    }

    block(2435, buildMarksaVilla, 0, 1019);
    block(15_188, buildHistoricCourtSubstation, Math.PI * 0.5, 545);
    block(15_189, buildVillaGarage, -Math.PI * 0.5, 446);
    const f = frame(...stationYard);
    site(frame(...f.at(...gateOrigin), f.a + gateAngle), buildMarksaArchways, 553, 12);

    for (const [x, z, w] of binShelters) {
        site(
            frame(...f.at(x, z), f.a + Math.PI * 0.5),
            builder => buildBinShelter(builder, w),
            255,
            4,
        );
    }

    for (const [x, z] of gateSigns) {
        site(frame(...f.at(x, z), f.a + Math.PI * 0.5), buildResidentialSign, 274, 1.5);
    }
};
