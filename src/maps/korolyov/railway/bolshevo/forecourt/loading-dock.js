import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';

import {mallDock} from './market-yard-plan.js';

const iron = 0x44_4a_51;
const trim = 0x94_99_9a;
const steel = 0xba_b7_aa;

export const buildMarketLoadingDock = (builder, w, base, sign) => {
    const {box, metal, matte, level, concrete, rod} = builder;
    const [dock, reach] = mallDock;
    buildCladdingSheets(builder, 0xd7_d8_d5, 0, 0.134, w, 0.033, 13.814, 2.05, 1.321, trim);

    for (const [color, y, h] of [
        [0x26_9a_55, 4.489, 1.324],
        [0x23_60_ac, 6.884, 4.046],
    ]) {
        buildCladdingSheets(builder, color, 0, 0.213, w, y, h, 2.044, 1.322, 0x52_64_79);
    }

    sign(9, 2.181, 12.386, 0.372, 8.42, 1.774);
    buildShutter(builder, dock, 0.195, 3.914, base + 0.814, 3.215, 0x97_95_87, true);
    box(concrete, steel, dock, base + 0.153, reach, 5.377, 1.214, 6.134);
    box(metal, 0x83_86_82, dock, base + 0.826, reach, 5.434, 0.124, 6.125);
    box(metal, iron, dock, base + 0.784, 6.174, 5.381, 0.174, 0.116);
    box(metal, steel, dock, base + 4.553, 3.337, 5.574, 0.223, 6.623, 0, 0.035);
    box(metal, trim, dock, base + 4.377, 6.657, 5.624, 0.312, 0.098);

    for (const s of [-1, 1]) {
        const x = dock + s * 2.557;

        for (const z of [1.617, 5.998]) {
            box(metal, trim, x, base + 2.628, z, 0.137, 3.635, 0.144);
            rod(metal, iron, [x, base + 3.711, z], [x, base + 4.37, z - 0.812], 0.07);
        }

        box(metal, 0x35_38_3e, dock + 1.297 * s, base + 0.469, 6.222, 0.427, 0.569, 0.228);
        box(metal, iron, x, base + 4.377, 3.335, 0.117, 0.156, 6.487, 0, 0.035);
    }

    level(206);

    for (let i = 0; i < 17; i++) {
        box(
            metal,
            0x9c_9c_95,
            dock + (i - 8) * 0.324,
            base + 4.691,
            3.321,
            0.037,
            0.073,
            6.613,
            0,
            0.035,
        );
    }

    box(matte, iron, dock, base + 4.322, 3.882, 1.569, 0.127, 0.311);

    box(
        builder.lamp,
        builder.light(0xff_f6_d3, 0.751),
        dock,
        base + 4.228,
        3.881,
        1.432,
        0.064,
        0.277,
    );

    level();

    for (const x of [-w * 0.5 + 0.257, -7.77, dock + 3.588, w * 0.5 - 0.271]) {
        buildRainPipe(builder, x, 13.723, 0.313, base + 0.208);
    }
};
