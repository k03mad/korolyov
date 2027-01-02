import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildYardLamp} from '../../../../../city/furniture/yard-lamp.js';

import {buildJunction} from './junction.js';
import {lamps, shrubsInPots, seats, lawnRails, binShelter, yellowStops} from './yard-layout.js';

const rail = (builder, w) => {
    const {box, metal} = builder;
    const paint = 0xa1_47_35;

    for (const s of [-1, 1]) {
        box(metal, paint, s * w * 0.5, 0.243, 0, 0.053, 0.678, 0.057);
        box(metal, paint, 0, 0.328 + s * 0.186, 0, w + 0.011, 0.036, 0.052);
    }

    builder.level(136);
    box(metal, paint, 0, 0.326, 0, 0.033, 0.404, 0.038);

    for (const s of [-1, 1]) {
        box(metal, paint, s * 0.259 * w, 0.326, 0, w * 0.491, 0.028, 0.032);
    }

    builder.level();
};

const buildShelter = builder => {
    const {box, metal, matte, level, ground, pose} = builder;
    const [x, z, a] = binShelter;
    const teal = 0x38_8c_85;

    pose(x, ground(x, z), z, a, () => {
        box(metal, teal, 0, 1.017, 0, 4.975, 2.329, 3.407);
        box(metal, 0x33_64_63, 0, 2.292, 0, 5.354, 0.112, 3.807, 0, 0.15);
        box(metal, 0x36_7b_79, 0, 2.119, 0, 4.973, 0.367, 3.408, 0, 0.151);
        box(matte, 0x57_9e_41, -3.341, 0.843, 0, 1.512, 1.857, 1.646);
        box(matte, 0x65_a8_31, -3.341, 1.831, 0, 1.531, 0.159, 1.757, 0, 0.128);

        for (let i = 0; i < 4; i++) {
            const u = (i - 1.5) * 1.219;
            const offset = (i - 1.5) * 0.84;
            box(metal, 0x26_72_70, 2.53, 0.877, offset, 0.081, 1.842, 0.829);
            box(metal, teal, 2.587, 0.874, offset, 0.059, 1.717, 0.746);
            box(metal, 0x51_aa_9f, 2.636, 0.873, offset, 0.09, 0.191, 0.191, 0, 0.785);
            box(metal, 0x49_98_8c, u, 0.909, -1.741, 1.191, 1.887, 0.098);
            box(metal, teal, u, 0.915, -1.792, 1.111, 1.788, 0.061);

            box(metal, 0x28_6a_6c, u, 0.921, 1.723, 1.213, 1.847, 0.093);
            box(metal, teal, u, 0.949, 1.779, 1.116, 1.733, 0.057);
            box(metal, 0x46_9f_96, u, 0.931, 1.811, 0.214, 0.214, 0.104, 0, 0, 0.785);
        }

        level(192);

        for (const s of [-1, 1]) {
            for (let i = 0; i < 27; i++) {
                box(metal, 0x39_81_77, s * 2.489, 1.106, (i - 13) * 0.123, 0.059, 2.228, 0.036);
            }
        }

        level();
    });
};

export const buildCornerFurniture = builder => {
    const {matte, metal, ground, pose, drum, level} = builder;
    buildJunction(builder);
    buildShelter(builder);

    for (const run of lawnRails) {
        buildFenceSections(builder, run, 2.251, rail);
    }

    for (const [x, z, a] of lamps) {
        buildYardLamp(builder, x, z, a);
    }

    for (const [x, z, a] of seats) {
        buildYardSeat(builder, x, z, a, 0, 0x84_53_3b);
    }

    level(164);

    for (const [x, z] of yellowStops) {
        builder.orb(matte, 0xe1_ac_24, x, ground(x, z) - 0.023, z, 0.296, 0.285, 0.296, 9);
    }

    for (const [x, z] of shrubsInPots) {
        pose(x, ground(x, z), z, 0, () => {
            drum(matte, 0xdd_dd_d3, 0, 0.088, 0, 0.319, 0.337, 0.42, 8);
            drum(matte, 0x51_47_33, 0, 0.246, 0, 0.361, 0.032, 0.361, 8);

            for (let i = 0; i < 8; i++) {
                const u = Math.sin(i * 2.415) * 0.194,
                    v = Math.cos(i * 2.415) * 0.224;

                drum(matte, 0x62_7b_39, u, 0.307, v, 0.088, 0.153, 0.127, 6);
                drum(metal, i % 2 ? 0xa9_42_3c : 0xdb_a9_4a, u, 0.392, v, 0.048, 0.067, 0.067, 6);
            }
        });
    }

    level();
};
