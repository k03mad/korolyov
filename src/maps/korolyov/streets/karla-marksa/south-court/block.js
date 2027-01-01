import {stationYard} from '../station-yard-plan.js';

import {playOrigin} from './corner-playground-plan.js';
import {buildCornerPlayground} from './corner-playground.js';
import {climbingFrame, substation} from './court-plan.js';
import {registerGardenHouses} from './dachas.js';
import {buildMarksa8A} from './house-8a.js';
import {buildMarksa12} from './house-12.js';
import {buildGardenPlayground} from './playground.js';
import {buildPreschoolGarden, gardenOrigin} from './preschool-garden.js';
import {buildMarksaPreschool} from './preschool.js';
import {buildGardenSubstation} from './substation.js';

export const registerSouthCourt = (block, site, frame) => {
    block(2412, buildMarksaPreschool, 0, 1169);
    block(2402, buildMarksa12, 0, 1286);
    block(2405, buildMarksa8A, 0, 1242);
    const court = frame(...stationYard);
    registerGardenHouses(block, site, frame, court);
    site(frame(...court.at(...playOrigin), court.a), buildCornerPlayground, 391, 23);
    site(frame(...court.at(...gardenOrigin), court.a), buildPreschoolGarden, 515, 71);
    site(frame(...court.at(...substation), court.a), buildGardenSubstation, 498, 7);
    site(frame(...court.at(...climbingFrame), court.a), buildGardenPlayground, 338, 12);
};
