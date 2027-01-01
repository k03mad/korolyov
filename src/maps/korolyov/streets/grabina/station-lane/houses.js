import {buildConstructionSite} from '../../../../../city/infrastructure/construction/site-fixtures.js';

import {carParkAxis, gateAxis, concourseYard} from './drive-plan.js';
import {buildGrabina8A} from './house-8a.js';
import {buildLogHouse} from './log-house.js';
import {buildEntryIsland, buildStationBays} from './parking.js';
import {buildRailwayOffice} from './railway-office.js';
import {buildBrickWorkshop, buildYardStore} from './service-yard.js';

export const registerStationLane = (block, site, frame, cityData) => {
    block(2560, buildGrabina8A, 0, 718);
    const workshop = cityData.architecture[15_177];
    site(frame(workshop.x, workshop.z), p => buildBrickWorkshop(p, workshop), 467, 6);
    block(15_178, buildYardStore, Math.PI * 0.5, 337);
    block(2332, buildLogHouse, 0, 1048);
    block(2331, buildRailwayOffice, 0, 1078);
    buildConstructionSite(site, frame(...carParkAxis), concourseYard, 48);
    site(frame(...gateAxis), buildEntryIsland, 474, 4);
    site(frame(...carParkAxis), buildStationBays, 288, 44);
};
