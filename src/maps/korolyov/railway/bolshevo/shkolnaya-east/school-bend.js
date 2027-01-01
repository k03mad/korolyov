import {buildSpeedMark} from '../../../../../city/roads/speed-mark.js';
import {buildGardenStore} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {schoolStreet} from '../school-quarter/street-plan.js';

import {
    buildShkolnaya17,
    buildShkolnaya17Third,
    buildShkolnaya17B,
    buildForestHouse,
} from './bend-houses.js';
import {buildBendYard} from './bend-yard.js';
import {buildShkolnaya17A} from './brick-garden.js';
import {buildShkolnaya20} from './log-house.js';

export const registerSchoolBend = (block, site, frame, cityData) => {
    block(5719, buildShkolnaya17A, Math.PI, 667);
    block(6308, buildShkolnaya20, 0, 585);

    block(
        6353,
        (builder, {w, l, height}) =>
            buildGardenStore(builder, w, l, height, 0x89_74_63, 0x6a_70_74),
        Math.PI,
        326,
    );

    block(15_203, buildShkolnaya17, 0, 561);
    block(15_204, buildShkolnaya17Third, -Math.PI * 0.5, 583);
    block(15_205, buildShkolnaya17B, Math.PI * 0.5, 608);
    block(15_206, buildForestHouse, Math.PI * 0.5, 537);
    const f = frame(...schoolStreet);

    const u = 426,
        v = -52;

    site(
        frame(...f.at(u, v), f.a),
        builder => {
            builder.pose(-u, 0, -v, 0, () =>
                buildBendYard({...builder, f, ground: (x, z) => builder.ground(x - u, z - v)}),
            );
        },
        556,
        125,
    );

    const p = cityData.plan.roads[2223].at(214.236);
    site(frame(p.x, p.z, p.a), builder => buildSpeedMark(builder, 20), 203, 2.477);
};
