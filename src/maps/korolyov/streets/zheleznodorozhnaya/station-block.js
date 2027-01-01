import {buildRailwayGarages} from './garage-row.js';
import {buildRailway7, buildRailway8} from './garden-houses.js';
import {buildBathHouse, buildGardenShed, buildBrickWorkshop} from './garden-sheds.js';
import {railwayGardens} from './gardens-plan.js';
import {buildRailwayGardens} from './gardens.js';
import {buildCompressorHouse, buildSwitchHouse} from './railway-utilities.js';
import {buildStationHotel} from './station-hotel.js';
import {stationYardGate} from './station-houses-plan.js';
import {buildRailway2, buildRailway4} from './station-houses.js';
import {buildStationYardGate, buildRailway4Yard} from './station-yards.js';

export const registerStationHotelBlock = (block, site, createSiteFrame) => {
    site(createSiteFrame(...railwayGardens), buildRailwayGardens, 465, 63);
    site(createSiteFrame(...stationYardGate), buildStationYardGate, 336, 39);
    block(5801, buildRailway4Yard, 0, 374);
    block(5711, buildRailway2, Math.PI, 635);
    block(5801, buildRailway4, Math.PI, 678);
    block(5861, buildRailway8, -Math.PI / 2, 598);
    block(5863, buildRailway7, Math.PI, 598);
    block(5862, buildBrickWorkshop, 0, 447);
    block(5930, buildGardenShed, 0, 341);
    block(15_195, buildBathHouse, 0, 475);
    block(15_196, buildGardenShed, Math.PI, 323);
    block(5713, buildRailwayGarages, 0, 609);
    block(5864, buildStationHotel, 0, 752);
    block(5810, buildCompressorHouse, Math.PI, 406);
    block(5811, buildSwitchHouse, Math.PI / 2, 379);
};
