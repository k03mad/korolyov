import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {buildFlatbed} from '../flatbed.js';

import {annexTruck} from './apartment-plots.js';
import {buildLawnFence} from './lawn-fence.js';
import {playSeats} from './playground-plan.js';
import {southSigns} from './south-parking.js';
import {southRails, southSeats} from './south-walks.js';

const buildRack = builder => {
    const {box, metal, line, rod, level} = builder;
    const rust = 0x9d_6b_42;
    buildFlatbed(builder, 0xd1_d1_c6);

    for (const s of [-1, 1]) {
        box(metal, rust, s * 0.833, 1.813, 0.508, 0.095, 2.161, 0.088);
        box(metal, rust, s * 0.845, 1.315, -0.193, 0.067, 1.827, 0.059, 0, 0.758);
        rod(metal, rust, [0, 0.884, 0.417], [s * 0.748, 2.443, 0.417], 0.066);

        line(
            metal,
            0xd8_b4_49,
            [
                [s * 0.819, 2.514, 0.421],
                [s * 0.546, 2.227, 0.374],
                [s * 0.328, 2.184, 0.366],
                [0, 2.292, 0.32],
            ],
            0.036,
        );
    }

    box(metal, rust, 0, 2.811, 0.486, 1.939, 0.087, 0.095);
    level(146);

    for (let i = 0; i < 17; i++) {
        box(metal, rust, -0.733 + i * 0.092, 1.718, 0.524, 0.014, 1.69, 0.019);
        box(metal, rust, 0, 1.004 + i * 0.09, 0.527, 1.602, 0.015, 0.017);
    }

    level();
};

export const buildSouthFurniture = builder => {
    buildLawnFence(builder, southRails);

    for (const [x, z, a, bin] of [...southSeats, ...playSeats]) {
        buildYardSeat(builder, x, z, a, bin, z < -20 ? 0x3e_79_98 : 0x25_78_5c);
    }

    const [x, z, a] = annexTruck;
    builder.pose(x, builder.ground(x, z) - 0.028, z, a, () => buildRack(builder));
    buildRoadSignGroup(builder, southSigns);
};
