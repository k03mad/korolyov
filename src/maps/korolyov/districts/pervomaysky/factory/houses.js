import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {buildMillTower} from '../mill-quarter.js';

import {buildMillBarrier, buildFactoryPipes, barrier} from './approach-fittings.js';
import {entranceArch, extension, northWing, hut, tower} from './approach.js';
import {buildFactoryBarracks} from './barracks.js';
import {buildMillApartments, buildYardSlide, bins, slide} from './courtyard.js';
import {buildFactoryOffice, buildKiosk, buildSideAnnex} from './office.js';
import {buildTrainingCentre, buildFactoryArch} from './training-centre.js';
import {buildWorkshops, buildFactoryAnnex} from './workshops.js';

export const registerFactory = (block, site) => {
    block(9185, buildFactoryBarracks);
    block(9169, buildMillApartments);
    block(9172, buildTrainingCentre);
    block(9149, buildFactoryAnnex);
    block(9150, buildWorkshops);
    block(9183, buildFactoryOffice);
    site(createSiteFrame(...tower), buildMillTower, 982);
    site(createSiteFrame(...entranceArch), buildFactoryArch, 585);
    site(createSiteFrame(...extension), builder => buildSideAnnex(builder, 25.162, 8.209), 432);
    site(createSiteFrame(...northWing), builder => buildSideAnnex(builder, 14.18, 5.361), 372);
    site(createSiteFrame(...hut), buildKiosk, 284);
    site(createSiteFrame(...slide), buildYardSlide, 192);
    site(createSiteFrame(...bins), buildYardBins, 241);
    site(createSiteFrame(...barrier), buildMillBarrier, 251);
    site(createSiteFrame(129.945, -3411.516), buildFactoryPipes, 478);
};
