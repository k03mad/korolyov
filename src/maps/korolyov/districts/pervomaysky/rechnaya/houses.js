import {buildMillBarracks} from '../mill-quarter.js';

import {buildRechnaya9A} from './bay-windows.js';
import {buildDixy} from './dixy.js';
import {dairyShop} from './junction.js';
import {registerOktyabrskaya} from './oktyabrskaya.js';
import {buildRechnaya4, buildRechnaya6} from './panel-houses.js';
import {buildPlanetSubstation} from './planets.js';
import {buildDairyShop} from './shops.js';

export const registerRechnaya = block => {
    block(dairyShop, buildDairyShop);
    block(9658, buildDixy);
    block(9667, buildPlanetSubstation);
    registerOktyabrskaya(block);

    for (const id of [9670, 9671]) {
        block(id, buildMillBarracks, Math.PI);
    }

    block(9638, buildRechnaya4, 0, 1854);
    block(9630, buildRechnaya6);
    block(9725, buildRechnaya9A);
};
