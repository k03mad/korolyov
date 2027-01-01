import {buildRoadSignGroup, buildSchoolMark} from '../../../../../city/roads/restriction-signs.js';
import {schoolStreet} from '../school-quarter/street-plan.js';

import {schoolSign} from './balcony-lane-plan.js';
import {buildShkolnaya18} from './ochre-house.js';
import {buildShkolnaya15A, buildShkolnaya15B} from './terrace-houses.js';
import {buildTerraceYard} from './terrace-yard.js';

export const registerBalconyLane = (block, site, frame, cityData) => {
    block(5734, buildShkolnaya15A, Math.PI, 586);
    block(6253, buildShkolnaya15B, -Math.PI * 0.5, 621);
    block(6251, buildShkolnaya18, 0, 622);
    const f = frame(...schoolStreet);

    const u = 390,
        v = -18;

    site(
        frame(...f.at(u, v), f.a),
        builder => {
            builder.pose(-u, 0, -v, 0, () =>
                buildTerraceYard({...builder, f, ground: (x, z) => builder.ground(x - u, z - v)}),
            );
        },
        490,
        78,
    );

    const road = cityData.plan.roads[2223];
    const p = road.at(203.89);

    site(
        frame(...f.at(...schoolSign), p.a),
        builder => buildRoadSignGroup(builder, [[0, 0, 0, 'school20']]),
        329,
        4.3,
    );

    const mark = road.at(168.88, 1.343);
    site(frame(mark.x, mark.z, mark.a), buildSchoolMark, 207, 2.426);
};
