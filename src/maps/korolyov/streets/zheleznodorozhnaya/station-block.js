import {buildRailwayGarages} from './garage-row.js';
import {buildCompressorHouse, buildSwitchHouse} from './railway-utilities.js';
import {buildStationHotel} from './station-hotel.js';

export const registerStationHotelBlock = block => {
    block(5713, buildRailwayGarages, 0, 609);
    block(5864, buildStationHotel, 0, 752);
    block(5810, buildCompressorHouse, Math.PI, 406);
    block(5811, buildSwitchHouse, Math.PI / 2, 379);
};
