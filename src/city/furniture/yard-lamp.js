import {siteLamp} from './fixture-parts.js';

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

export const buildYardLamp = (builder, x, z, a) => {
    siteLamp(builder, x, z, a, {concrete: true, reach: 1.729}, () =>
        builder.pose(x, builder.ground(x, z), z, a, () => buildLamp(builder)),
    );
};
