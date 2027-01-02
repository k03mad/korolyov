import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildYardLamp} from '../../../../../city/furniture/yard-lamp.js';

import {buildFlowerBeds} from './flower-beds.js';
import {seats, poles, linePosts, pipe, markers} from './yard-objects.js';

const iron = 0x5d_62_60;
const light = 0xc3_c5_be;

const buildDryingLine = builder => {
    const {metal, rod, ground} = builder;
    const supports = [];

    for (const [x, z] of linePosts) {
        const y = ground(x, z);
        rod(metal, iron, [x, y - 0.05, z], [x, y + 2.318, z], 0.086);
        rod(metal, light, [x, y + 2.289, z - 0.762], [x, y + 2.289, z + 0.762], 0.067);
        supports.push([x, y + 2.302, z]);
    }

    const [[x, y, z], [u, h, v]] = supports;
    builder.level(94);

    for (const dz of [-0.677, -0.243, 0.211, 0.704]) {
        builder.line(
            metal,
            light,
            [
                [x, y, z + dz],
                [(x + u) * 0.5, (y + h) * 0.5 - 0.156, (z + v) * 0.5 + dz],
                [u, h, v + dz],
            ],
            0.014,
            0.014,
            4,
        );
    }

    builder.level();
};

export const buildYardFurniture = builder => {
    const {ground, metal, rod} = builder;
    buildFlowerBeds(builder);

    for (const [x, z, a, bin] of seats) {
        buildYardSeat(builder, x, z, a, bin, 0x94_4c_36);
    }

    for (const [x, z, a] of poles) {
        buildYardLamp(builder, x, z, a);
    }

    buildDryingLine(builder);

    let last;

    for (const [x, z] of pipe) {
        const y = ground(x, z);
        const point = [x, y + 0.521, z];
        rod(metal, 0xd3_9d_29, [x, y - 0.078, z], point, 0.074);

        if (last) {
            rod(metal, 0xd3_9d_29, last, point, 0.088);
        }

        last = point;
    }

    for (const [x, z] of markers) {
        builder.orb(
            builder.concrete,
            0xba_c4_b5,
            x,
            ground(x, z) - 0.059,
            z,
            0.303,
            0.288,
            0.311,
            12,
        );
    }
};
