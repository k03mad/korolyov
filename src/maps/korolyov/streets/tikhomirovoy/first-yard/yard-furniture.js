import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildYardLamp} from '../../../../../city/furniture/yard-lamp.js';

import {buildFlowerBeds} from './flower-beds.js';
import {buildStreetCorner} from './street-corner.js';
import {buildUtilityYard} from './utility-yard.js';
import {seats, bins, lampPosts, dryingLines} from './yard-objects.js';

const buildDryingLine = (builder, points, linen) => {
    const {metal, rod, ground, level, box, line} = builder;
    const supports = [];

    for (const [x, z] of points) {
        const y = ground(x, z) + 2.163;
        rod(metal, 0xc0_62_5c, [x, y - 2.317, z], [x, y, z], 0.085);
        rod(metal, 0x78_48_37, [x - 0.998, y, z], [x + 0.998, y, z], 0.076);
        supports.push([x, y, z]);
    }

    const [[x, y, z], [u, h, v]] = supports;
    level(124);

    for (const dx of [-0.862, -0.564, -0.139, 0.218, 0.545, 0.852]) {
        line(
            metal,
            0xd3_ce_c1,
            [
                [x + dx, y, z],
                [0.5 * (x + u) + dx, 0.5 * (y + h) - 0.144, 0.5 * (z + v)],
                [u + dx, h, v],
            ],
            0.013,
            0.013,
            4,
        );
    }

    if (linen) {
        for (let i = 0; i < 9; i++) {
            const t = i - 4;

            box(
                builder.matte,
                0xb6_87_7d,
                u + 0.483 + 0.084 * t,
                h - 0.074,
                v,
                0.125,
                0.211 + 0.029 * t,
                0.104,
                0,
                0.122,
                0.115 * t,
            );
        }
    }

    level();
};

export const buildYardFurniture = builder => {
    buildStreetCorner(builder);
    buildUtilityYard(builder);
    buildFlowerBeds(builder);

    for (const args of seats) {
        buildYardSeat(builder, ...args, 0x88_8d_8b);
    }

    for (const args of lampPosts) {
        buildYardLamp(builder, ...args);
    }

    for (const [i, posts] of dryingLines.entries()) {
        buildDryingLine(builder, posts, i === 1);
    }

    builder.level(168);

    for (const [x, z] of bins) {
        const y = builder.ground(x, z);
        builder.box(builder.metal, 0x16_7b_50, x, y + 0.287, z, 0.328, 0.589, 0.315);
        builder.box(builder.matte, 0x25_39_31, x, y + 0.589, z, 0.292, 0.022, 0.28);
    }

    builder.level();
};
