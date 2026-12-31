import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    buildPushkinaMagnit,
    buildBristol,
    buildStationArcade,
    buildDeli,
} from './dolgorukogo-shops.js';
import {
    buildStationMagnit,
    buildCornerCoffee,
    buildClothingKiosk,
    buildElectricalShop,
} from './kalinina-shops.js';
import {buildZagoryanskyMemorial, memorial} from './memorial.js';
import {
    buildPlatformBooth,
    booth,
    buildRailSheds,
    buildRailStore,
    buildFlowerStalls,
    buildPlatformWall,
    platformWall,
} from './platform-kiosks.js';
import {
    buildPushkinaCentre,
    buildChebureki,
    buildHardwareShop,
    buildPushkinaPostOffice,
} from './pushkina.js';
import {buildArtsSchool} from './school-of-arts.js';
import {buildVetClinic} from './veterinary.js';

export const registerZagoryansky = (block, site) => {
    block(14_799, buildArtsSchool);
    site(createSiteFrame(...memorial), buildZagoryanskyMemorial, 468);
    block(14_879, buildCornerCoffee);
    block(14_880, buildStationMagnit);
    block(14_881, buildVetClinic);
    block(14_882, buildElectricalShop);
    block(14_904, buildClothingKiosk);
    site(createSiteFrame(...platformWall), buildPlatformWall, 269);
    site(createSiteFrame(...booth), buildPlatformBooth, 264);
    block(12_497, buildRailStore);
    block(12_501, buildRailSheds);
    block(12_499, buildFlowerStalls);
    block(14_902, buildStationArcade);
    block(14_877, buildBristol);
    block(14_878, buildPushkinaMagnit);
    block(14_905, buildDeli);
    block(12_411, buildPushkinaCentre);
    block(14_883, buildChebureki);
    block(14_876, buildHardwareShop);
    block(12_248, buildPushkinaPostOffice);
};
