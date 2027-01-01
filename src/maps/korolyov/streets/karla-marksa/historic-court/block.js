import {buildResidentialSign} from '../../../../../city/infrastructure/residential-sign.js';
import {stationYard} from '../station-yard-plan.js';

import {gateAngle, gateOrigin, gateSigns} from './gate-plan.js';
import {buildMarksaArchways} from './gate.js';
import {buildHistoricHouse} from './houses.js';
import {buildHistoricCourtSubstation} from './substation.js';

export const registerHistoricCourt = (block, site, frame) => {
    for (const id of [2437, 2438, 2436]) {
        block(id, buildHistoricHouse, 0, 1241);
    }

    block(15_188, buildHistoricCourtSubstation, Math.PI * 0.5, 545);
    const f = frame(...stationYard);
    site(frame(...f.at(...gateOrigin), f.a + gateAngle), buildMarksaArchways, 553, 12);

    for (const [x, z] of gateSigns) {
        site(frame(...f.at(x, z), f.a + Math.PI * 0.5), buildResidentialSign, 274, 1.5);
    }
};
