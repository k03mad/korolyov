import {stationAxis} from './forecourt-plan.js';
import {buildFireStation} from './station.js';
import {buildTrainingCentre} from './training-centre.js';

export const registerFireStationQuarter = (block, site, frame) => {
    site(frame(...stationAxis), buildFireStation, 1286, 31);
    block(2330, buildTrainingCentre, 0, 1248);
    block(2336, buildTrainingCentre, 0, 1068);
};
