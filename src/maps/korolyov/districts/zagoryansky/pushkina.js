import {buildPlinth, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {framePorch} from './shop-canopies.js';

const sky = 0x28_4d_79;
const cherry = 0xa6_1e_34;
const plaster = 0xe7_be_96;
const iron = 0x40_39_3c;

export const buildPushkinaPostOffice = (builder, b) => {
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'zagoryansky-pochta', [
        ['ПОЧТА РОССИИ', '155798', 'fffbfe', '141180'],
        ['OZON', 'ffffff', '1060a9'],
    ]);

    tracedWalls(builder, b, b.height, plaster, (i, w) => {
        casements(builder, 0, 0.071, w - 0.231, 2, {
            base: 0.855,
            h: 3.333,
            width: 2.158,
            height: 1.858,
            n: i % 2 ? 3 : 7,
            pipe: true,
            tint: 0xeb_ae_89,
            tile: wallFinish.whiteBrick,
            plinth: 0x84_73_65,
        });

        if (i !== 0) {
            return;
        }

        box(matte, 0xe4_b2_8e, 0, 2.038, 0.169, 3.376, 3.734, 0.217);
        box(metal, 0x68_45_36, 0, 2.015, 0.357, 2.037, 2.264, 0.202);

        for (const x of [-0.141, 0.141]) {
            box(metal, 0xbd_af_a2, x, 1.932, 0.483, 0.072, 0.428, 0.079);
        }

        buildStoop(builder, 0, 0.279, 3.266, 0.88, 5, 0.172, 1.383, false);
        framePorch(builder, 0, 3.448, 0.135, 3.72, 1.917, 0x97_66_53);
        signs(0, 1.523, 2.507, 0.359, 0.876, 0.74);
        signs(1, 0, 7.011, 0.168, 2.062, 0.53);
        addAddressPlate(builder, 'Пушкина', '8А', -2.117, 3.752, 0.139);
        buildEntryLights(builder, 0, 3.29, 0.681, 2.125, 1);
    });
};

const bands = [0x79_90_97, 0xe2_a3_36, 0x65_44_3e, 0x8e_9c_66, 0x7d_90_a6];
const sand = 0xd6_c6_ab;
const windowBlue = 0x26_46_7a;

export const buildPushkinaCentre = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, b.height, sand, (i, w) => {
        buildCladding(builder, 0, 0.067, w, 0, b.height, sand, 1.161, 1.166, 0x99_8e_7c);

        if (i === 2 || i === 3) {
            for (let j = 0; j < 2; j++) {
                buildShopBay(builder, 0, 0.146, w - 4.417, 0.136 + 3.757 * j, 3.499, {
                    id: 5,
                    n: 2 + Math.floor(w / 2.578),
                    frame: windowBlue,
                    sill: 0.851,
                    transom: 2.974,
                });
            }

            return;
        }

        const cornice = i === 1 ? w : w - 7.741;
        const x = i === 1 ? 0 : -3.831;

        for (let j = 0; j < 5; j++) {
            const y = [7.919, 7.254, 6.795, 3.971, 4.632][j];
            box(metal, bands[j], x, y, 1.037, cornice, 0.657, 2.015);
        }

        box(metal, sand, x, 5.864, 1.016, cornice, 2.335, 2.016);
        const count = i === 1 ? 9 : 3;

        for (let j = 0; j < count; j++) {
            const u = x + (j - (count - 1) * 0.5) * (i === 1 ? 4.227 : 3.345);

            buildShopBay(builder, u, 2.07, i === 1 ? 2.395 : 1.804, 4.682, 2.997, {
                n: 3,
                frame: windowBlue,
                sill: 0.187,
                id: 5,
                transom: 2.33,
            });

            const door = i === 1 && j === 4;

            buildShopBay(builder, u, 0.142, door ? 5.93 : 1.906, 0.396, 3.209, {
                id: 5,
                sill: door ? 0.064 : 0.712,
                n: door ? 6 : 3,
                door: door ? 1 : -1,
                leaves: 2,
                frame: sky,
                transom: 2.535,
            });
        }

        if (i === 1) {
            for (let j = -3; j <= 3; j++) {
                const u = j * 6.324;

                for (let k = 0; k < 6; k++) {
                    box(metal, bands[k % 5], u, 0.31 + k * 0.619, 1.749, 0.541, 0.634, 0.616);
                }
            }

            buildStoop(builder, 0, 0.01, 8.739, 0.383, 2, 0.178, 2.173, false);
            ramp(builder, 4.362, 1.437, 0.371, 4.906, 1);
        } else {
            const u = 7.971;
            box(metal, sand, u, 5.575, 0.121, 7.473, 11.971, 0.571);
            box(metal, 0x46_46_46, u, 11.613, 0.131, 7.681, 0.277, 0.674);

            for (let k = 0; k < 3; k++) {
                buildShopBay(builder, u, 0.436, 4.896, 0.266 + k * 3.682, 3.367, {
                    n: 4,
                    frame: windowBlue,
                    id: 5,
                    door: k === 0 ? 1 : -1,
                    leaves: 2,
                    sill: k === 0 ? 0.016 : 0.42,
                });
            }

            box(metal, sand, u, 9.997, -3.312, 7.421, 3.205, 6.277);
            buildStoop(builder, u, 0.38, 6.824, 0.296, 2, 0.137, 1.011, false);
        }
    });
};

export const buildHardwareShop = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, b.height, 0xd4_cb_c1, (i, w) => {
        buildPlinth(builder, w, 0.064, 0.84, -0.63, 0xa5_64_56);

        if (i !== 5) {
            return;
        }

        casements(builder, 0, 0.036, w, 1, {
            base: 0.875,
            h: 3.355,
            n: 5,
            width: 1.37,
            height: 1.677,
            tile: wallFinish.siding,
            tint: 0xe6_e1_d8,
        });

        buildShopBay(builder, -0.421, 0.176, 1.881, 0.942, 2.291, {
            n: 2,
            id: 3,
            frame: iron,
            door: 0,
        });

        buildStoop(builder, -0.414, 0.066, 3.972, 0.942, 6, 0.156, 1.566, true);
        framePorch(builder, -0.427, 3.27, 0.14, 4.027, 1.975, 0x99_42_2d);
        box(metal, 0xed_e9_df, -0.382, 3.392, 1.162, 4.243, 0.117, 2.287);

        buildChannelLetters(
            builder,
            'ХОЗТОВАРЫ',
            4.072,
            3.463,
            0.189,
            3.913,
            0.487,
            0xc1_2a_21,
            0x6a_2a_27,
            0.077,
        );

        addAddressPlate(builder, 'Пушкина', '3', 8.777, 2.918, 0.117);
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.172, {
        tint: 0x90_86_79,
        hip: 5.732,
        lift: 2.239,
        flues: 0,
        guards: false,
    });
};

export const buildChebureki = (builder, b) => {
    const {box, metal} = builder;

    const signs = buildStoreStrips(builder, 'chebureki-pushkina', [
        ['ДЕТЕЙЛИНГ', '27272a', 'ededed'],
        ['ГРУЗИНСКАЯ КУХНЯ', '74413a', 'ffedca'],
    ]);

    tracedWalls(builder, b, b.height, 0xea_d8_b9, (i, w) => {
        buildPlinth(builder, w, 0.088, 0.476, -0.537, 0x45_35_33);

        if (i === 0) {
            buildShopBay(builder, 4.468, 0.156, 5.453, 0.016, 2.744, {
                id: 0,
                n: 6,
                sill: 0.704,
                frame: iron,
                door: 3,
            });

            buildChannelLetters(
                builder,
                'ЧЕБУРЕЧНАЯ',
                4.435,
                3.557,
                0.248,
                4.726,
                0.564,
                cherry,
                0x63_26_38,
                0.084,
            );

            box(metal, iron, 4.431, 4.024, 0.191, 6.241, 0.125, 0.203);

            buildShopBay(builder, -2.841, 0.067, 5.316, 0.088, 2.533, {
                id: 0,
                n: 4,
                sill: 0.433,
                frame: iron,
                door: 0,
            });

            signs(1, -2.826, 3.471, 0.124, 5.32, 0.647);
            framePorch(builder, -2.749, 2.859, 0.116, 6.27, 1.567, 0x61_41_33);
        } else if (i === 1) {
            for (const x of [-5.278, 0.757]) {
                box(metal, 0x61_62_68, x, 1.622, 0.123, 4.861, 3.327, 0.217);

                for (let k = 0; k < 13; k++) {
                    box(metal, 0x32_35_3a, x, 0.231 + k * 0.224, 0.233, 4.846, 0.025, 0.053);
                }
            }

            signs(0, -2.126, 3.725, 0.147, 6.747, 0.677);
        }
    });
};
