import {buildPervomayskyClinic} from './clinic.js';
import {buildDispensary, buildHospice, buildHouse18} from './outpatient-houses.js';
import {buildShop14A} from './shop-14a.js';
import {buildFactoryWard} from './ward.js';

export const registerPervomayskyHospital = block => {
    block(9457, buildShop14A);
    block(9460, buildDispensary);
    block(9541, buildHospice);
    block(9654, buildHouse18);
    block(9463, buildPervomayskyClinic);
    block(9461, buildFactoryWard);
    block(9534, buildFactoryWard);
};
