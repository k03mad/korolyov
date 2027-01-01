import {buildBoxVan} from '../../../../../traffic/vehicles/delivery-van.js';

import {groceryTruck} from './store-courts-plan.js';

const refrigeratorTruck = builder => {
    const {box, metal} = builder;
    const white = 0xed_ed_e4;
    buildBoxVan(builder, white);
    box(metal, 0x32_3c_69, 0, 2.265, 2.274, 2.016, 0.133, 0.479, 0, 0.174);
    box(metal, white, 0, 2.776, 1.273, 1.672, 0.667, 0.497);
    box(metal, 0x23_26_29, 0, 2.789, 1.537, 1.421, 0.493, 0.037);

    for (let i = -3; i <= 3; i++) {
        box(metal, 0x45_4c_4e, 0, 2.789 + i * 0.063, 1.558, 1.386, 0.022, 0.023);
    }
};

export const registerStoreDelivery = (site, frame, station) => {
    const [x, z, a] = groceryTruck;
    site(frame(...station.at(x, z), a), refrigeratorTruck, 256, 7);
};
