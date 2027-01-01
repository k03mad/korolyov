import {stationYard} from '../station-yard-plan.js';

import {climbingFrame, substation} from './court-plan.js';
import {registerGardenHouses} from './dachas.js';
import {buildMarksa8A} from './house-8a.js';
import {buildGardenPlayground} from './playground.js';
import {buildGardenSubstation} from './substation.js';

export const registerSouthCourt = (block, site, frame) => {
    block(2405, buildMarksa8A, 0, 1242);
    const court = frame(...stationYard);
    registerGardenHouses(block, site, frame, court);
    site(frame(...court.at(...substation), court.a), buildGardenSubstation, 498, 7);
    site(frame(...court.at(...climbingFrame), court.a), buildGardenPlayground, 338, 12);
};
