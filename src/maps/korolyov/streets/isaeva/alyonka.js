import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCargoDoor,
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const COPPER = 0x86_59_48;
const SAND = 0xd4_a8_8d;
const STONE = 0xe7_dd_cb;
const FRAME = 0x6a_5f_53;
const RED = 0xe6_42_2d;

export const buildAlyonka = (builder, building) => {
    const {box, metal, matte, drum, orb} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        SAND,
        (i, w, base) => {
            box(metal, COPPER, 0, top, 0.13, w + 0.3, 0.26, 0.64);
            box(matte, COPPER, 0, 0.36, 0.06, w, 1.53, 0.18);

            if (i < 2 || i === 8 || i === 7) {
                buildCladding(builder, 0, 0.07, w, 0.96, top, SAND, 1.18, 0.69, COPPER);

                if (i === 7) {
                    buildCargoDoor(builder, 4.2, 0.19, 3.18, base);
                    buildCargoDoor(builder, -4.98, 0.19, 3.18, base);

                    buildShopBay(builder, -11.83, 0.15, 6.51, 1.04, 7.94, {
                        n: 5,
                        id: 7,
                        frame: FRAME,
                    });
                } else if (i === 1) {
                    addAddressPlate(builder, 'улица Исаева', '11', 0, 3.24, 0.22);
                }

                return;
            }

            const n = Math.round(w / 1.25);
            const overhang = 1.41;
            box(matte, COPPER, 0, 9.83, 0.78, w + 0.36, 1.56, 1.72);
            box(metal, SAND, 0, 10.63, 0.85, w + 0.43, 0.25, 1.96);

            buildShopBay(builder, 0, 0.13, w, 1.01, 3.57, {
                n,
                id: 7,
                frame: FRAME,
                door: i === 4 ? 1 : -1,
                leaves: 2,
                sill: 0.05,
            });

            buildShopBay(builder, 0, overhang, w + 0.4, 4.58, 4.39, {
                n,
                id: 7,
                frame: FRAME,
                transom: 1.51,
                tint: 0x86_91_94,
                sill: 0.04,
            });

            box(metal, FRAME, 0, 7.5, 1.5, w + 0.47, 0.07, 0.11);
            box(matte, COPPER, 0, 4.51, 0.75, w + 0.48, 0.21, 1.69);

            const pillars = i === 6 ? 4 : 1;

            for (let j = 0; j < pillars; j++) {
                const x = w * (j / pillars - 0.5) + 0.21;
                drum(matte, STONE, x, 2.26, 1.18, 0.29, 4.48, 0.29, 14);
                orb(matte, STONE, x, 3.96, 1.18, 0.466, 0.54, 0.466, 12);
                drum(matte, COPPER, x, 0.37, 1.18, 0.36, 0.92, 0.36, 14);
            }

            if (i === 4) {
                buildStoop(builder, 0, 0.24, 5.34, 1.01, 7, (1.01 - base) / 7, 1.46);
                buildEntryLights(builder, 0, 4.38, 1.12, 3.31);
                buildChannelLetters(builder, 'Алёнка', 0, 9.85, 1.71, 4.13, 1.05, RED);
            } else if (i === 6) {
                buildChannelLetters(
                    builder,
                    'МОСОБЛЕИРЦ',
                    -0.46,
                    9.83,
                    1.71,
                    9.38,
                    0.78,
                    0x23_3c_84,
                );

                orb(metal, RED, -5.76, 9.83, 1.71, 0.42, 0.42, 0.11, 12);
            } else {
                for (const [j, tint] of [RED, 0x51_9f_c3, 0xa2_c6_43].entries()) {
                    orb(matte, STONE, j - 1, 9.83, 1.67, 0.34, 0.34, 0.11, 12);
                    orb(metal, tint, j - 1, 9.83, 1.75, 0.22, 0.22, 0.09, 12);
                }
            }
        },
        COPPER,
    );
};
