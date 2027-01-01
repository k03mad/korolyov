import {stationYard} from '../../karla-marksa/station-yard-plan.js';

import {buildFrunze18} from './house-18.js';
import {playCentre} from './playground-plan.js';
import {buildFrunzePlayground} from './playground.js';
import {buildFrunzeSubstation} from './substation.js';
import {buildTsiolkovskogo19} from './tsiolkovskogo-19.js';

export const registerFrunzeCourt = (block, site, frame) => {
    block(2483, buildFrunze18, 0, 1153);
    block(2517, buildFrunzeSubstation, 0, 559);
    block(2527, buildTsiolkovskogo19, 0, 1362);
    const f = frame(...stationYard);
    site(frame(...f.at(...playCentre), f.a), buildFrunzePlayground, 337, 17);
};
