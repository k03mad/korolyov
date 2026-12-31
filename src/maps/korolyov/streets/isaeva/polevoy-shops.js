import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const WHITE = 0xf3_f2_ef;
const RED = 0xc3_19_23;
const GRAPHITE = 0x3e_40_42;

export const buildIsaeva5 = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        WHITE,
        (i, w, base) => {
            buildCladding(builder, 0, 0.05, w, base + 0.26, 3.26, 0xdc_dd_de);
            box(metal, RED, 0, 3.89, 0.15, w + 0.3, 1.23, 0.5);
            box(metal, GRAPHITE, 0, top, 0.09, w + 0.52, 0.13, 0.7);

            if (i === 3 || i === 0) {
                const front = i === 3;
                buildChainLetters(builder, 'magnit', 0, 3.88, 0.44, 8.19, 1.09, '#ffffff');

                buildShopBay(builder, 0, 0.15, front ? 8.9 : 6.32, base + 0.09, 2.92, {
                    n: 6,
                    id: 16,
                    door: front ? 2 : -1,
                    leaves: 2,
                    frame: RED,
                });

                if (front) {
                    box(metal, RED, 0, 3.13, 1.03, 9.84, 0.24, 2.36);
                    buildEntryLights(builder, 0, 2.99, 1.77, 8.91);
                }
            } else if (i === 1) {
                buildCargoDoor(builder, 0, 0.21, 3.38, base, 2.83);
            } else {
                buildShopBay(builder, 4.93, 0.16, 5.84, base + 0.08, 2.81, {door: 1, id: 8});
                buildChannelLetters(builder, 'ЦВЕТЫ', 4.93, 3.86, 0.43, 4.39, 0.67, WHITE);

                for (const x of [-7.3, -6.03, -4.76]) {
                    buildAirConditioner(builder, x, 2.19, 0.16);
                }
            }
        },
        GRAPHITE,
    );
};

export const buildIsaeva6A = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        GRAPHITE,
        (i, w, base) => {
            buildCladding(builder, 0, 0.06, w, base, top, 0x4c_4c_4f, 1.26, 0.68, 0x34_34_36);
            box(metal, GRAPHITE, 0, top, 0.02, w + 0.25, 0.22, 0.43);

            if (i === 2) {
                buildShopBay(builder, 0, 0.16, 28.19, 4.31, 2.83, {
                    n: 19,
                    id: 7,
                    transom: 0,
                    tint: 0x8c_9e_a9,
                });

                buildShopBay(builder, 1.4, 0.19, 10.91, base + 0.07, 3.11, {
                    n: 8,
                    id: 17,
                    door: 3,
                    leaves: 2,
                });

                box(metal, GRAPHITE, 1.4, 3.38, 0.89, 11.41, 0.32, 1.93);
                buildChainLetters(builder, 'dixy', 1.4, 3.83, 0.31, 5.6, 1.09);
                buildChannelLetters(builder, 'СВЕЖОВ', 10.37, 3.62, 0.27, 4.78, 0.55, WHITE);
                buildShopBay(builder, 10.37, 0.17, 5.16, base + 0.08, 2.92, {door: 2});
                buildEntryLights(builder, 1.4, 3.18, 1.63, 9.9);
            } else if (i === 5) {
                buildShopBay(builder, 0, 0.17, w - 0.44, base + 0.08, 3.04, {
                    door: 1,
                    leaves: 2,
                    id: 7,
                });

                buildChannelLetters(builder, 'ТЫ ПРОСТО КОСМОС', 0, 3.74, 0.24, 6.62, 0.46, WHITE);
            } else if (i === 8) {
                buildCargoDoor(builder, -7.3, 0.19, 3.73, base);

                for (let k = 0; k < 4; k++) {
                    buildAirConditioner(builder, 2.4 + k * 1.8, 3.51, 0.17);
                }
            } else if (i === 9) {
                buildShopBay(builder, 0, 0.18, w - 2.7, 4.31, 2.81, {n: 11, transom: 0, id: 7});
            }
        },
        GRAPHITE,
    );

    for (const x of [-5.51, -2.13, 1.25, 4.63]) {
        box(metal, 0x97_99_9a, x, top + 0.56, 1.81, 2.51, 1.2, 1.74);
        box(metal, GRAPHITE, x, top + 1.22, 1.81, 2.61, 0.12, 1.82);
    }
};
