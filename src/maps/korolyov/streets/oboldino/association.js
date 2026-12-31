import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

const boardHouse = (builder, b) => {
    const {box, metal, matte, panel, letters} = builder;
    const steel = 0x65_72_7a;
    const wall = 0xd9_d3_c2;

    tracedWalls(builder, b, 3.346, wall, (i, w) => {
        box(matte, 0x68_6d_68, 0, 0.07, 0.024, w, 0.886, 0.16);
        box(metal, steel, 0, 3.332, 0, w + 0.017, 0.155, 0.441);

        if (i === 5) {
            box(metal, 0x38_4c_47, 0, 1.598, 0.129, 1.489, 2.284, 0.23);
            box(metal, 0xc0_c0_bb, 0.55, 1.616, 0.32, 0.063, 0.43, 0.095);
            box(metal, steel, 0, 2.899, 0.686, 2.323, 0.081, 1.68, 0, 0.1);
            buildStoop(builder, 0, 0.169, 2.121, 0.474, 3);
            box(matte, 0x35_57_48, -2.116, 2.032, 0.093, 2.224, 0.672, 0.131);
            panel(letters('СНТ ОБОЛДИНО'), 0xf2_ed_e4, -2.116, 2.036, 0.174, 1.944, 0.238);
            addAddressPlate(builder, 'Центральная', '3', 2.583, 2.215, 0.136);
        } else if (w > 4) {
            casements(builder, 0, 0.099, w, 1, {
                width: 1.272,
                height: 1.421,
                h: 2.797,
                tint: wall,
                cap: 0.128,
                base: 0.354,
            });
        }
    });

    builder.pose(-2.951, 0, -0.647, 0, () =>
        buildGabledRoof(builder, 13.114, 7.212, 3.372, 4.838, steel),
    );

    builder.pose(6.347, 0, 0, Math.PI * 0.5, () =>
        buildGabledRoof(builder, 8.739, 6.553, 3.372, 4.808, 0x87_91_97),
    );
};

export const registerOboldinoBoard = block => block(1116, boardHouse, 0, 463);
