import {buildArcades} from './arcades.js';
import {buildGarage, buildPaintedStation} from './outbuildings.js';
import {playOrigin} from './playground-plan.js';
import {buildPlayground} from './playground.js';
import {buildTwinHouse} from './twin-houses.js';

export const registerColonnades = (block, site, frame) => {
    block(2589, buildTwinHouse, Math.PI, 1066);
    block(2588, buildTwinHouse, Math.PI, 1066);
    block(2587, buildArcades, Math.PI, 1089);
    block(15_168, buildGarage, 0, 391);
    block(15_169, buildPaintedStation, 0, 477);
    site(frame(...playOrigin), buildPlayground, 338, 14);
};
