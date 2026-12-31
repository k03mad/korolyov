import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {rampFlight, tracedWalls} from '../../buildings/facades/civic-facades.js';

const BLUE = 0x1c_50_b7;
const SILVER = 0xca_d0_d4;
const SAND = 0xe7_d0_a7;
const TERRACOTTA = 0xb9_77_65;
const GRAPHITE = 0x51_57_60;
const LIME = 0xcf_e7_44;

const buildNeptunEntrance = (builder, w, base) => {
    const {box, metal} = builder;

    buildShopBay(builder, 0, 0.21, w - 0.56, 1.24, 3.14, {
        n: 8,
        door: 3,
        leaves: 2,
        id: 17,
        frame: SILVER,
        sill: 0.03,
    });

    buildShopBay(builder, 0, 0.42, w - 0.61, 4.77, 3.38, {
        n: 7,
        id: 17,
        transom: 1.48,
        frame: SILVER,
    });

    box(metal, TERRACOTTA, -1.17, 4.53, 1.32, 7.72, 0.98, 2.94);
    buildEntryLights(builder, -1.17, 4.01, 2.42, 6.7);
    buildChainLetters(builder, 'wine', 0.47, 4.55, 2.84, 4.36, 0.71);
    buildChainLetters(builder, 'planetHealth', -3.49, 4.55, 2.84, 2.79, 0.73);
    buildChainLetters(builder, 'dixy', 0, 8.86, 0.41, 5.34, 1.08);
    buildChannelLetters(builder, 'НЕПТУН', 0, 10.02, 0.34, 6.57, 0.95, 0x36_7c_b5);
    buildStoop(builder, -0.75, 0.26, 7.27, 1.24, 8, (1.24 - base) / 8, 1.96);
    rampFlight(builder, 3.54, 1.24, 0.49, 6.63, 1.24 - base, 1.24);
};

export const buildNeptun = (builder, building) => {
    const {box, metal} = builder;

    tracedWalls(
        builder,
        building,
        9.56,
        SILVER,
        (i, w, base) => {
            const drugstore = i === 5;
            const trim = drugstore ? TERRACOTTA : BLUE;
            buildCladding(builder, 0, 0.08, w, 0.51, 9.41, drugstore ? SAND : SILVER, 1.16, 1.04);
            box(metal, trim, 0, 8.91, 0.16, w + 0.16, 1.39, 0.32);
            box(metal, trim, 0, 0.39, 0.11, w + 0.1, 1.64, 0.27);

            if (i === 4) {
                buildNeptunEntrance(builder, w, base);
            } else if (drugstore) {
                buildShopBay(builder, 1.46, 0.18, 5.13, 1.86, 5.99, {
                    id: 2,
                    frame: SILVER,
                    transom: 2.98,
                });

                buildShopBay(builder, -2.57, 0.18, 1.14, 1.86, 5.99, {
                    n: 1,
                    id: 2,
                    frame: SILVER,
                    transom: 2.98,
                });

                buildChannelLetters(builder, 'АПТЕКА', -1.68, 8.88, 0.37, 3.85, 0.68, LIME);
                buildChainLetters(builder, 'planetHealth', 2.08, 8.88, 0.37, 3.26, 0.62);
                addAddressPlate(builder, 'Орджоникидзе', '5В', -3.65, 3.68, 0.24);
            } else if (i === 3 || i === 2) {
                const x = i === 3 ? 0 : 6.31;
                const width = i === 3 ? w - 1.83 : 9.4;

                buildShopBay(builder, x, 0.23, width, 1.87, 6.28, {
                    n: 8,
                    id: 24,
                    frame: SILVER,
                    transom: 2.97,
                    tint: 0x8c_9f_a7,
                });

                for (const side of [-1, 1]) {
                    box(metal, BLUE, x + side * (width / 2 + 0.46), 5.27, 0.17, 0.89, 6.18, 0.28);
                }

                if (i === 3) {
                    buildChainLetters(builder, 'ozon', 3.1, 8.84, 0.44, 3.87, 0.72);
                    box(metal, 0xf6_67_33, 0, 4.83, 0.39, width, 0.48, 0.13);
                    buildChainLetters(builder, 'ymarket', 2.58, 4.83, 0.49, 4.28, 0.43, '#ffffff');
                } else {
                    buildShopBay(builder, -1.63, 0.16, 3.04, 1.22, 2.81, {n: 3, id: 24, door: 1});
                    buildStoop(builder, -1.63, 0.26, 2.18, 1.22, 8, (1.22 - base) / 8);
                }
            } else {
                buildCargoDoor(builder, 0, 0.18, 3.38, base, 3.29);
                buildShopBay(builder, 0, 0.18, w - 5.66, 5.71, 2.23, {n: 10, id: 7});
            }
        },
        GRAPHITE,
    );

    // the silver third floor sits behind the lower blue frontage
    box(metal, SILVER, 0, 11.07, -3.32, 26.92, 3.46, 17.76);
    box(metal, BLUE, 0, 12.61, -3.32, 27.1, 0.71, 17.93);

    for (const side of [-1, 1]) {
        builder.pose(0, 0, -3.32 + side * 8.88, side === 1 ? 0 : Math.PI, () => {
            for (const x of [-9.2, -3.05, 3.05, 9.2]) {
                buildShopBay(builder, x, 0.11, 4.96, 9.81, 1.98, {id: 7, frame: GRAPHITE});
            }
        });
    }
};
