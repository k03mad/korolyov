import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {buildLawnFence} from './lawn-fence.js';
import {courtyardRails, courtyardSeats} from './north-walks.js';
import {servicePoles, vergeRails, vergeSigns} from './verge-parking.js';

const buildDiagonalRail = (builder, w) => {
    const tone = 0x18_77_69;
    const {box, metal, level, rod} = builder;

    for (const s of [-1, 1]) {
        box(metal, tone, s * (w * 0.5 - 0.031), 0.324, 0, 0.052, 0.819, 0.046);
        box(metal, tone, 0, 0.416 + s * 0.289, 0, w, 0.039, 0.043);
    }

    level(153);

    for (let i = 0; i < 4; i++) {
        const x = ((i - 1.5) * w) / 4;

        for (const s of [-1, 1]) {
            rod(metal, tone, [x - s * w * 0.122, 0.128, 0], [x + s * w * 0.122, 0.704, 0], 0.021);
        }
    }

    level();
};

const buildPowerLines = builder => {
    const {rod, metal, matte, level, ground, line} = builder;
    const cement = 0x9c_9b_8e;
    const cord = 0x34_32_33;

    for (const [i, [x, z]] of servicePoles.entries()) {
        const y = ground(x, z);
        rod(matte, cement, [x, y - 0.328, z], [x, y + 8.171, z], 0.215, 0.165, 9);

        if (i === 2) {
            rod(
                matte,
                cement,
                [x - 0.077, ground(x - 0.077, z - 2.267) - 0.219, z - 2.267],
                [x, y + 7.771, z],
                0.192,
                0.134,
                8,
            );
        }

        level(186);

        for (const s of [-1, 1]) {
            const u = x + s * 0.113;
            const h = y + 7.862 + s * 0.201;
            rod(metal, cord, [x, h, z], [u, h, z], 0.056);

            if (i > 0) {
                const [px, pz] = servicePoles[i - 1];
                const rise = ground(px, pz) - y;

                const points = Array.from({length: 11}, (_, j) => {
                    const t = j / 10;

                    return [
                        u + t * (px - x),
                        h + rise * t - (2.747 + 0.204 * s) * t * (1 - t),
                        z + t * (pz - z),
                    ];
                });

                line(metal, cord, points, s > 0 ? 0.033 : 0.024);
            }
        }

        level();
    }
};

export const buildNorthFurniture = builder => {
    buildPowerLines(builder);
    buildRoadSignGroup(builder, vergeSigns);

    for (const line of vergeRails) {
        buildFenceSections(builder, line, 2.526, buildDiagonalRail);
    }

    buildLawnFence(builder, courtyardRails);

    for (const [x, z, a, bin] of courtyardSeats) {
        buildYardSeat(builder, x, z, a, bin, 0x33_69_a2);

        for (const s of [-1, 1]) {
            const u = x + 1.113 * s * Math.cos(a),
                v = z + 1.113 * s * Math.sin(a);

            builder.pose(u, builder.ground(u, v), v, a, () => {
                builder.box(builder.matte, 0xe8_b9_4f, 0, 0.211, 0, 0.076, 0.623, 0.503);
                builder.orb(builder.matte, 0xe8_b9_4f, 0, 0.498, 0, 0.046, 0.197, 0.252, 9);
            });
        }
    }
};
