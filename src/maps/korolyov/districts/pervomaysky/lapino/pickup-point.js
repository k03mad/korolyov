import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArchedAwning,
    buildBladeSign,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

const dark = 0x5c_42_35,
    maroon = 0x8c_37_45,
    pink = 0xe5_13_90,
    white = 0xea_ea_eb;

const pane = (builder, x, w) => {
    const {box, metal, matte} = builder;
    box(matte, white, x, 1.79, 0.109, w + 0.464, 2.597, 0.194);

    for (let i = 0; i < 3; i++) {
        const u = x + ((i - 1) * w) / 3;
        box(matte, 0xca_cf_d2, u, 1.583, 0.216, w / 3 - 0.081, 1.989, 0.047);
        box(builder.glass, 0xa6_c8_cf, u, 2.828, 0.217, w / 3 - 0.081, 0.332, 0.043);
    }

    for (const s of [-1, 1]) {
        for (let i = 1; i < 17; i++) {
            box(
                metal,
                0xb7_b8_b2,
                x + s * (w * 0.5 + 0.119),
                i * 0.149 + 0.491,
                0.218,
                0.228,
                0.013,
                0.036,
            );
        }
    }

    box(metal, white, x, 0.494, 0.201, w + 0.473, 0.075, 0.191);
};

const traditionalDoor = builder => {
    const {box, metal, matte} = builder;
    box(matte, dark, -6.887, 1.513, 0.283, 2.977, 3.126, 0.673);

    for (let i = -1; i <= 1; i++) {
        box(builder.glass, 0xb8_ab_94, -6.887 + 0.954 * i, 1.568, 0.635, 0.881, 2.572, 0.074);
    }

    box(metal, dark, -6.887, 2.454, 0.684, 0.958, 0.088, 0.08);
    box(metal, 0x82_68_59, -6.887, 3.199, 0.429, 3.291, 0.108, 1.143, 0, 0.191);
    box(metal, white, -6.887, 3.818, 0.133, 1.721, 0.934, 0.087);

    for (let i = 0; i < 6; i++) {
        box(matte, 0xb5_b3_b0, -6.887, 3.408 + i * 0.156, 0.177, 1.701, 0.018, 0.011);
    }
};

const front = builder => {
    const {box, metal, matte} = builder;
    const x = 1.311;
    box(builder.granite, 0xd8_ad_7b, 0, 0.157, 0.024, 16.817, 0.512, 0.174);
    traditionalDoor(builder);
    pane(builder, -2.116, 4.291);
    pane(builder, 4.989, 3.722);
    box(matte, white, x, 2.971, 0.106, 3.282, 0.222, 0.141);
    box(metal, 0xc0_39_21, x, 1.38, 0.124, 1.727, 2.799, 0.243);
    box(matte, 0x62_57_46, x + 0.199, 1.351, 0.272, 1.084, 2.682, 0.096);
    box(metal, white, x + 0.658, 1.352, 0.354, 0.066, 2.672, 0.06);
    box(metal, 0xc2_32_19, x + 0.474, 1.348, 0.795, 1.028, 2.724, 0.112, -1.249);
    box(matte, white, x + 0.421, 1.672, 0.827, 0.267, 0.287, 0.037, -1.249);
    box(metal, 0xb4_ad_a4, x + 0.285, 1.166, 1.152, 0.067, 0.457, 0.068);
    box(builder.concrete, 0xa5_92_86, x, 0.032, 0.551, 1.996, 0.128, 1.284);
    buildArchedAwning(builder, x, 2.943, 2.053, 1.403, 0.719, 0xf1_df_ae);
    box(metal, white, x, 2.911, 1.437, 2.094, 0.171, 0.116);

    buildChannelLetters(
        builder,
        'WILDBERRIES',
        x,
        4.119,
        0.129,
        4.688,
        0.558,
        pink,
        white,
        0.118,
        1.221,
    );

    box(metal, pink, x - 1.171, 2.219, 0.241, 0.534, 0.544, 0.187);
    builder.panel(builder.letters('WB'), white, x - 1.171, 2.213, 0.342, 0.449, 0.319);

    buildBladeSign(builder, 7.408, 4.041, 0.033, 0.586, 0.616, pink, () =>
        builder.panel(builder.letters('WB'), white, 0, 0, 0.011, 0.489, 0.342),
    );
};

export const buildLapinoPickup = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(
        builder,
        b,
        4.736,
        0xb9_6c_47,
        (i, w) => {
            buildElevation(builder, {
                x: 0,
                z: 0.039,
                w,
                base: 0.116,
                h: 4.584,
                width: 0,
                tile: wallFinish.brick,
                color: 0xdf_84_67,
                seed: i * 0.917,
            });

            box(metal, maroon, 0, 4.729, 0.036, w + 0.134, 0.074, 0.194);

            if (i === 2) {
                front(builder);
            }

            if (i === 1) {
                addAddressPlate(builder, 'Школьный тупик', '3', 3.388, 3.415, 0.137);
            }

            if (i === 3) {
                box(metal, dark, 2.431, 1.321, 0.121, 1.967, 2.689, 0.231);
                box(metal, 0xba_9e_83, 2.431, 2.76, 0.618, 2.306, 0.122, 1.451, 0, 0.137);
            }
        },
        maroon,
    );
};
