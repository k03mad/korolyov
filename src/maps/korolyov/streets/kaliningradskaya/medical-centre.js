import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildEntryLights, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {medicalCentreFence} from './houses-15-19-plan.js';

const CLAY = 0xda_a2_71;
const BASE = 0x86_6a_58;
const WHITE = 0xf3_f4_ef;
const STEEL = 0x62_54_4e;

export const buildKaliningradskaya15 = (builder, building) => {
    const {box, metal, matte} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        CLAY,
        (i, w, base) => {
            const blank = w < 6.2 || i === 1;

            casements(builder, 0, 0.06, w, 2, {
                base: 0.63,
                h: 3.58,
                cap: 0.48,
                tint: CLAY,
                plinth: BASE,
                width: blank ? 0 : 1.53,
                height: 1.86,
                n: Math.max(1, Math.round(w / 3.17)),
            });

            box(metal, STEEL, 0, top, 0.05, w + 0.31, 0.21, 0.44);

            if (w > 12) {
                for (const side of [-1, 1]) {
                    buildRainPipe(builder, side * (w / 2 - 0.28), top);
                    buildCondenser(builder, side * 4.84, 4.81, 0.13);
                }
            }

            if (i === 1) {
                box(matte, STEEL, 0, 1.89, 0.19, w, 4.08, 0.34);

                buildShopBay(builder, 0, 0.41, w - 0.52, 0.18, 3.36, {
                    n: 6,
                    door: 2,
                    leaves: 2,
                    id: 25,
                    frame: STEEL,
                });

                box(matte, CLAY, 0, 6.11, 2.12, w, 4.41, 4.32);

                buildShopBay(builder, 0, 4.32, w - 1.27, 4.63, 2.36, {
                    n: 6,
                    id: 7,
                    frame: STEEL,
                    transom: 1.61,
                });

                buildEntryLights(builder, 0, 3.86, 2.94, w - 1.12);
            } else if (i === 8) {
                box(metal, 0x25_78_9a, 0, 3.47, 0.37, 3.92, 0.77, 0.83);
                buildChannelLetters(builder, 'МРТ КОРОЛЁВ', 0, 3.51, 0.84, 3.51, 0.42, WHITE);

                buildShopBay(builder, 0, 0.23, 3.42, 0.41, 2.65, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    id: 25,
                    frame: WHITE,
                });

                buildStoop(builder, 0, 0.31, 3.23, 0.41, 3, (0.41 - base) / 3);
            } else if (i === 21) {
                addAddressPlate(builder, 'Калининградская', '15', -w / 2 + 1.53, 3.85, 0.27);
            }
        },
        STEEL,
    );

    for (const points of medicalCentreFence) {
        buildConstructionFence(builder, points, {tint: 0x55_38_30, high: 2.16});
    }

    for (const x of [-2.57, 3.51]) {
        box(metal, STEEL, x, 1.11, 30.25, 0.33, 2.31, 0.34);
        builder.orb(matte, WHITE, x, 2.42, 30.25, 0.18, 0.19, 0.18);
    }
};
