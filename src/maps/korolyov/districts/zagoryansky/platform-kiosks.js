import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {buildShopGable} from './shop-canopies.js';

const white = 0xe6_e1_d7;
const dark = 0x5c_42_35;
const brown = 0x7d_58_42;
const zinc = 0x76_75_75;
const purple = 0x92_38_8f;

export const buildRailStore = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, white, (i, w) => {
        if (i !== 2) {
            return;
        }

        casements(builder, 0, 0.061, w - 0.181, 1, {
            n: 4,
            h: 3.116,
            width: 2.178,
            height: 1.689,
            base: 0.331,
            tint: white,
        });

        for (const s of [-1, 1]) {
            const x = s * 7.186;
            box(matte, white, x, 1.385, 0.945, 2.857, 3.737, 1.892);
            box(metal, dark, x, 1.231, 1.948, 0.953, 2.386, 0.079);
            buildShopGable(builder, x, 3.216, 1.995, 2.967, 2.466, 0.735, white, brown);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.172, {
        tint: brown,
        lift: 1.038,
        hip: 2.314,
        flues: 0,
        guards: false,
    });
};

export const buildRailSheds = (builder, b) => {
    tracedWalls(builder, b, b.height, zinc, (i, w) => {
        if (i !== 2) {
            return;
        }

        for (let j = 0; j < 6; j++) {
            const x = ((j - 2.5) * w) / 6;
            builder.box(builder.metal, 0x44_44_42, x, 1.391, 0.069, w / 6 - 0.213, 2.781, 0.104);
            builder.box(builder.metal, 0x6d_6c_6d, x, 1.391, 0.143, 0.049, 2.781, 0.046);
        }
    });
};

export const buildFlowerStalls = (builder, b) => {
    const {box, metal} = builder;

    const signs = buildStoreStrips(builder, 'zagoryanskaya-flowers', [
        ['Цветы', '663888', 'ffda65'],
        ['РАССАДА', '257534', 'fff749'],
    ]);

    tracedWalls(builder, b, b.height, purple, (i, w) => {
        if (i !== 2) {
            return;
        }

        for (let k = 0; k < 11; k++) {
            box(metal, 0x70_2d_73, 0, 0.247 + k * 0.273, 0.051, w, 0.041, 0.046);
        }

        for (const s of [-1, 0, 1]) {
            const x = (w * s) / 3;

            buildShopGable(
                builder,
                x,
                b.height + 0.138,
                0.144,
                w / 3,
                b.l + 0.112,
                1.313,
                0x80_22_78,
                brown,
            );

            if (s === 0) {
                signs(0, x, 3.562, 0.247, 3.237, 0.682);

                for (const side of [-1, 1]) {
                    buildShopBay(builder, x + side * 1.516, 0.074, 1.297, 0.213, 2.557, {
                        id: 19,
                        n: 1,
                        frame: white,
                    });

                    box(metal, 0x19_73_31, x + side * 2.816, 1.613, 0.102, 0.794, 2.162, 0.111);
                    signs(1, x + side * 2.816, 2.317, 0.181, 0.782, 0.171);
                }
            } else {
                box(metal, 0x76_14_50, x, 1.294, 0.099, 1.356, 2.523, 0.084);

                builder.pose(
                    x,
                    2.752,
                    0.592,
                    0,
                    () => box(metal, 0x95_54_45, 0, 0, 0, 1.791, 0.142, 1.327),
                    1,
                    0.357,
                );
            }
        }
    });
};

export const booth = [2954.638, -1364.595, -0.089];

export const buildPlatformBooth = builder => {
    const {box, metal, matte, level, ground} = builder;
    box(matte, zinc, 0, 1.092, 0, 3.638, 2.984, 2.543);
    box(metal, 0x48_45_42, 0, 2.721, 0, 3.911, 0.374, 2.882);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, (i * Math.PI) / 2, () => {
            const z = i % 2 ? 1.819 : 1.272;
            const width = i % 2 ? 2.283 : 3.348;

            buildShopBay(builder, 0, z + 0.033, width, 0.125, 2.215, {
                id: 24,
                frame: 0xbe_bd_bc,
                n: i % 2 ? 2 : 4,
                sill: 0.371,
                door: i === 1 ? 0 : -1,
            });

            box(metal, 0xd3_cf_c6, 0, 1.144, z + 0.147, width, 0.064, 0.148);
        });
    }

    level(104);

    for (let j = 0; j < 6; j++) {
        const x = -2.583 - 0.659 * j;

        builder.pose(x, ground(x, 0.21) + 0.051, 0.21, 0.281, () =>
            buildBicycle(builder, metal, [0x16_8a_94, 0x42_56_95, 0x96_42_42][j % 3], false, true),
        );

        box(metal, zinc, x + 0.229, 0.35, -0.429, 0.04, 0.728, 0.043);
    }

    box(metal, zinc, -3.992, 0.665, -0.429, 3.871, 0.064, 0.043);
    level();
};

export const platformWall = [2938.162, -1365.738, -0.091];

export const buildPlatformWall = builder => {
    const {box, concrete, ground} = builder;

    for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * 2.474;
        const base = ground(x, 0);
        box(concrete, 0xa3_9e_8f, x - 1.237, base + 1.079, 0, 0.197, 2.594, 0.273);

        for (let j = 0; j < 4; j++) {
            box(concrete, 0x9f_9b_8e, x, base + 0.231 + 0.571 * j, 0, 2.369, 0.563, 0.148);
            box(concrete, 0x90_8b_80, x, base + 0.472 + 0.571 * j, 0, 2.352, 0.07, 0.17);
        }
    }

    box(concrete, 0xa3_9e_8f, 9.896, ground(9.896, 0) + 1.079, 0, 0.197, 2.594, 0.273);
};
