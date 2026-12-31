import {buildBrickPorches} from '../../../../city/architecture/apartments/brick-porches.js';
import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {stores} from '../../../../city/shops/catalog.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildStorePlate} from '../../../../city/shops/sign-atlas.js';

import {sadovayaSteps} from './brick-row-plan.js';
import {pickupEntrance} from './trudovaya-corner-plan.js';

const buildPickupEntrance = (builder, b) => {
    const {box, metal, matte} = builder;
    const {x, width, run, count} = pickupEntrance;
    const y = builder.ground(-x, -b.l * 0.5 - run) + count * 0.163;
    const end = b.w * 0.5;
    const left = x - 2.827;
    const mid = (end + left) * 0.5;
    const peach = 0xdd_a9_6b;
    const plum = 0x9a_2a_74;

    box(matte, peach, mid, (y + 3.685) * 0.5, 0.099, end - left, 3.69 - y, 0.235);

    buildCladding(
        builder,
        mid,
        0.229,
        end - left,
        y - 0.064,
        3.712,
        peach,
        1.304,
        1.289,
        0xb6_87_59,
    );

    buildStoop(builder, x, 0.022, width, y, count, 0.163, run - 0.022 - (count - 1) * 0.326);

    buildShopBay(builder, x, 0.277, 1.365, y, 2.095, {
        id: 24,
        n: 2,
        door: 0,
        leaves: 2,
        transom: 2.022,
        sill: 0.023,
        depth: 2.333,
        frame: 0xe9_e5_d1,
    });

    buildShopBay(builder, x + 2.688, 0.275, 1.846, y + 0.051, 1.994, {
        id: 24,
        n: 1,
        sill: 0.035,
        transom: 1.955,
        frame: 0xdb_d4_c5,
    });

    box(metal, 0x86_71_5c, x, y + 2.186, 0.773, 2.743, 0.128, 1.245, 0, 0.048);
    box(metal, 0xc0_ac_9a, x + 2.692, y + 0.025, 0.319, 1.957, 0.056, 0.177);

    buildChannelLetters(
        builder,
        stores.berries.title,
        x,
        y + 2.451,
        1.288,
        2.864,
        0.332,
        0xad_34_86,
        0x4c_36_49,
        0.099,
    );

    buildEntryLights(builder, x, y + 2.105, 0.971, 1.413, 1);

    // one small logo by the door and the full-height poster beside the display
    buildStorePlate(builder, stores.berries, x - 1.033, y + 1.328, 0.292, 0.392, 0.389, 0, true);
    const poster = end - 1.342;
    box(matte, plum, poster, y + 1.039, 0.271, 1.294, 2.109, 0.064);
    buildStorePlate(builder, stores.berries, poster, y + 1.536, 0.308, 1.053, 0.941, 0, true);

    for (let i = 0; i < 3; i++) {
        box(
            matte,
            0xeb_b2_c0,
            poster,
            y + 0.363 + i * 0.17,
            0.309,
            0.897 - i * 0.124,
            0.063,
            0.029,
        );
    }

    addAddressPlate(builder, b.street, b.number, end - 1.332, 3.421, 0.348);
};

export const buildSadovaya4 = (builder, b) => {
    buildCompactPanelBlock(builder, b, 0xd4_ca_b4, 0x87_52_4c, true, {
        buildPorches: () => buildBrickPorches(builder, b, sadovayaSteps(b), 0x6a_35_2b),
        hasGrilles: (s, i) => s === 1 && (i % 4 === 0 || i === 18),
        endWindows: 2,
    });

    builder.pose(0, 0, -b.l * 0.5, Math.PI, () => buildPickupEntrance(builder, b));
};
