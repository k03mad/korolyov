import {buildGloryMemorial, buildEternalFlame} from '../memorials/eternal-flame.js';
import {buildBs3GunMonument, buildGrabinMemorialSquare} from '../monuments/grabin-memorial.js';

import {buildVictorySquareGardens} from './gardens.js';
import {buildScoutMemorial} from './scout-memorial.js';
import {buildTankMemorial} from './tank-memorial.js';

export const buildVictorySquare = (site, data) => {
    const {f, tank, scout, gun, bust} = data.victory;
    site(f, buildGloryMemorial, 872, 49);
    site(f, buildVictorySquareGardens, 649, 174);
    site(f, buildEternalFlame, 261, 19);
    site(tank, buildTankMemorial, 567, 8);
    site(gun, buildBs3GunMonument, 454, 9);
    site(bust, buildGrabinMemorialSquare, 539, 16);
    site(scout, buildScoutMemorial, 492, 8);
};
