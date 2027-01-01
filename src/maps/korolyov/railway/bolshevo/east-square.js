import {buildBolshevoDomByta} from './dom-byta.js';
import {buildRailwayOffice} from './forecourt/railway-offices.js';
import {buildRollShop} from './forecourt/roll-shop.js';
import {buildBolshevoTeahouse} from './forecourt/teahouse.js';
import {buildBolshevoWorkshops} from './forecourt/workshops.js';

export const buildBolshevoEastOutbuildings = (builder, building) => {
    if (building.id === 5806) {
        return buildBolshevoDomByta(builder);
    }

    if (building.id === 5815) {
        return buildBolshevoTeahouse(builder, building);
    }

    if (building.id === 5802) {
        buildRollShop(builder);
        return buildBolshevoWorkshops(builder);
    }

    return buildRailwayOffice(builder, building);
};
