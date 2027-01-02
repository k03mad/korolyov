import {buildYardSeat} from '../../../../../city/architecture/apartments/fixtures.js';
import {siteLamp} from '../../../../../city/furniture/fixture-parts.js';

import {buildFlowerBeds} from './flower-beds.js';
import {seats, poles, linePosts, pipe, markers} from './yard-objects.js';

const iron = 0x5d_62_60;
const light = 0xc3_c5_be;

const buildLamp = builder => {
    const {box, metal, matte, rod} = builder;
    box(matte, 0x88_87_7d, 0, 3.173, 0, 0.219, 6.677, 0.224);
    box(matte, light, 0, 0.506, 0, 0.234, 1.131, 0.238);
    box(metal, iron, 0, 5.621, 0, 0.259, 0.488, 0.241);
    rod(metal, iron, [0, 5.771, 0], [1.458, 6.541, 0], 0.089);
    rod(metal, iron, [0, 6.303, 0], [1.146, 6.37, 0], 0.054);
    box(metal, iron, 1.732, 6.523, 0, 0.757, 0.146, 0.364);
    box(builder.lamp, builder.light(0xff_f1_ca), 1.732, 6.448, 0, 0.631, 0.049, 0.297);
};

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
    const {ground, pose, metal, rod} = builder;
    buildFlowerBeds(builder);

    for (const [x, z, a, bin] of seats) {
        buildYardSeat(builder, x, z, a, bin, 0x94_4c_36);
    }

    for (const [x, z, a] of poles) {
        siteLamp(builder, x, z, a, {concrete: true, reach: 1.729}, () =>
            pose(x, ground(x, z), z, a, () => buildLamp(builder)),
        );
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
