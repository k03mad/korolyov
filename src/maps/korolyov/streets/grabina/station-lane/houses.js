import {buildConstructionSite} from '../../../../../city/infrastructure/construction/site-fixtures.js';

import {carParkAxis, gateAxis, concourseYard} from './drive-plan.js';
import {buildLogHouse} from './log-house.js';
import {buildEntryIsland, buildStationBays} from './parking.js';
import {buildRailwayOffice} from './railway-office.js';

export const registerStationLane = (block, site, frame) => {
    block(2332, buildLogHouse, 0, 1048);
    block(2331, buildRailwayOffice, 0, 1078);
    buildConstructionSite(site, frame(...carParkAxis), concourseYard, 48);
    site(frame(...gateAxis), buildEntryIsland, 474, 4);
    site(frame(...carParkAxis), buildStationBays, 288, 44);
};
