import {
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildEntryLights, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const BLUE = 0x13_47_8b;
const SKY = 0x9e_c8_e2;
const BRICK = 0xc5_b2_92;
const WHITE = 0xf6_f4_ea;
const IRON = 0x53_49_49;

export const buildLawInstitute = (builder, building) => {
    const {box, matte, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        BRICK,
        (i, w, base) => {
            const long = i === 1 || i === 3;

            casements(builder, 0, 0.06, w, 3, {
                base: 0.63,
                h: 3.32,
                n: long ? 15 : 4,
                height: 1.94,
                width: long ? 2.45 : 0,
                tint: BRICK,
                cap: 0.41,
                plinth: 0x7d_42_36,
            });

            box(metal, IRON, 0, top, 0.07, w + 0.4, 0.17, 0.53);

            if (!long) {
                return;
            }

            for (const x of [-21.93, -8.13, 8.13, 21.93]) {
                buildRainPipe(builder, x, top);
            }

            for (const x of [-12.95, 6.52, 16.3]) {
                buildCondenser(builder, x, 4.12, 0.23);
            }

            if (i !== 1) {
                return;
            }

            box(matte, SKY, 0, 2.19, 0.17, 7.61, 4.37, 0.17);
            box(metal, BLUE, 0, 1.77, 0.33, 1.92, 2.52, 0.16);
            box(metal, WHITE, 0.65, 1.63, 0.42, 0.057, 0.29, 0.07);
            buildStoop(builder, 0, 0.35, 7.36, 0.51, 4, (0.51 - base) / 4, 1.81);

            for (const side of [-1, 1]) {
                box(matte, SKY, side * 3.65, 1.99, 1.16, 0.32, 3.13, 2.29);
                box(metal, IRON, side * 3.65, 0.28, 1.16, 0.42, 0.98, 2.33);
            }

            box(metal, BLUE, 0, 4.06, 1.29, 7.93, 1.13, 2.82);
            buildEntryLights(builder, 0, 3.41, 2.04, 6.59);
            buildChannelLetters(builder, 'МЕЖДУНАРОДНЫЙ', 0, 4.32, 2.74, 4.83, 0.34, WHITE);
            buildChannelLetters(builder, 'ЮРИДИЧЕСКИЙ ИНСТИТУТ', 0, 3.85, 2.74, 6.16, 0.34, WHITE);
            box(metal, 0x20_7a_b6, 0, 7.39, 0.18, 5.19, 1.02, 0.29);
            buildChannelLetters(builder, 'МЮИ', 0, 7.39, 0.37, 2.31, 0.61, WHITE);
            addAddressPlate(builder, 'Пионерская улица', '19А', -5.04, 3.73, 0.27);
            buildShopBay(builder, 9.79, 0.24, 2.65, 0.26, 2.97, {n: 3, door: 1, id: 7});
        },
        IRON,
    );

    for (const x of [-12, 12]) {
        box(matte, BRICK, x, top + 0.69, 0, 6.43, 1.46, 3.59);
        box(metal, IRON, x, top + 1.46, 0, 6.69, 0.14, 3.83);
    }
};
