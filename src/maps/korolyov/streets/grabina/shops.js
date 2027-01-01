import {buildShopShell} from '../../../../city/architecture/shopfronts/fittings.js';

import {buildGrabinaGrocers} from './station-lane/grocery-stores.js';
import {buildMasterShop} from './station-lane/master.js';
import {buildGrabinaPyaterochka} from './station-lane/pyaterochka.js';

const shops = new Map([
    [2530, buildMasterShop],
    [2556, buildGrabinaPyaterochka],
    [2558, buildGrabinaGrocers],
]);

export const buildGrabinaShop = (builder, building) => {
    const build = shops.get(building.id);

    buildShopShell(
        builder,
        building,
        (i, w, y) => build(builder, i, w, y, building.height),
        0x88_8d_90,
        0x55_59_60,
    );
};
