import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {campusEntrance} from './campus-plan.js';

const steel = 0x40_49_49;
const offWhite = 0xd4_d5_d1;

const entrance = builder => {
    const {metal, glass, matte, level, box, letters, panel} = builder;
    box(matte, 0x98_95_91, -6.544, 1.276, -1.333, 6.847, 3.378, 4.677);
    box(matte, 0x76_70_6d, -6.544, 0.039, -1.333, 7.05, 0.785, 4.757);

    builder.pose(-6.544, 0, -1.333, 0, () =>
        buildGabledRoof(builder, 7.588, 5.335, 2.949, 4.09, 0x6f_7c_7d, steel),
    );

    box(metal, steel, -3.067, 1.251, -0.693, 0.157, 2.548, 1.131);
    box(glass, 0x52_59_60, -3.017, 1.724, -0.691, 0.133, 1.173, 0.984);

    for (const s of [-1, 1]) {
        box(metal, steel, s * 2.786, 1.218, 0, 0.225, 3.071, 0.241);
        box(metal, steel, s * 2.447, 1.119, 0, 0.091, 2.248, 0.092);
        box(metal, 0x64_67_62, s * 2.616, 1.819, 0, 0.317, 0.624, 0.261);
        box(metal, steel, 4.358 + s * 1.292, 1.212, 0.721, 0.119, 2.722, 0.122);
    }

    box(metal, steel, 4.36, 2.711, -0.079, 3.04, 0.218, 2.32);
    box(metal, steel, 4.36, 1.367, -0.858, 2.894, 2.748, 0.124);
    box(metal, offWhite, 4.36, 2.672, 1.045, 3.013, 0.29, 0.165);
    panel(letters('МФ МГТУ им. Н. Э. Баумана'), steel, 4.36, 2.692, 1.14, 2.738, 0.152);
    level(127);

    for (let i = 0; i < 24; i++) {
        const s = i < 12 ? -1 : 1;
        const x = s > 0 ? 5.67 : 3.116;
        box(metal, steel, x, 1.088, 0.69 - (i % 12) * 0.131, 0.037, 2.131, 0.041);
    }

    box(metal, 0xbc_3f_36, -2.616, 1.017, 0.222, 0.297, 1.527, 0.312);

    for (let i = 0; i < 11; i++) {
        box(
            metal,
            i % 2 ? 0xc1_39_2f : offWhite,
            -2.166,
            1.273 + 0.38 * i,
            0.218,
            0.088,
            0.384,
            0.091,
        );
    }

    level();
};

export const buildCampusEntrance = site => {
    const {x, z, a} = campusEntrance;
    site(createSiteFrame(x, z, a), entrance, 489, 11);
};
