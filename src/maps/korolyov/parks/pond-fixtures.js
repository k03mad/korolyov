import {buildTimberDeck} from '../../../city/furniture/boardwalk.js';
import {createSiteFrame} from '../landmarks/site-frames.js';

import {lyubimovka, baranka, lodge} from './pond-paths.js';

const buildPlatform = builder => {
    const {box, matte} = builder;
    buildTimberDeck(builder, 0, 0, 14.934, 6.852, 0.36);
    buildTimberDeck(builder, 10.659, -2.613, 6.384, 1.596, 0.36);
    buildTimberDeck(builder, 13.053, -0.526, 1.596, 2.578, 0.36);
    buildTimberDeck(builder, 10.659, 0.179, 3.196, 1.167, 0.36);

    for (const z of [-3.21, 2.98]) {
        for (let i = 0; i < 5; i++) {
            box(matte, 0x6a_50_3a, -7.2 + i * 3.6, -0.243, z, 0.249, 0.912, 0.248);
        }
    }

    for (const x of [9.466, 13.254]) {
        for (const z of [0.376, -2.591]) {
            box(matte, 0x72_58_3d, x, -0.243, z, 0.188, 0.912, 0.187);
        }
    }

    buildTimberDeck(builder, -8.664, 2.957, 2.391, 1.543, 0.214);
};

const buildFooting = builder => {
    const {box, matte} = builder;
    buildTimberDeck(builder, 0, 2.486, 1.548, 5.462, 0.298);
    buildTimberDeck(builder, 0, 5.338, 3.461, 2.166, 0.302);

    for (const x of [-0.69, 0.69]) {
        for (let i = 0; i < 3; i++) {
            box(matte, 0x73_58_44, x, -0.137, 1.062 + 2.436 * i, 0.184, 0.782, 0.183);
        }
    }
};

const buildBarankaGate = builder => {
    const {box, metal, panel, rod} = builder;
    const red = 0xe3_4a_13;
    box(metal, 0x77_30_23, -2.634, 0.681, 0, 0.089, 1.671, 0.095);
    box(metal, 0xb5_35_15, 2.628, 0.588, 0.043, 0.645, 1.423, 0.556);
    box(metal, red, 2.628, 1.279, 0.043, 0.687, 0.063, 0.583);
    box(metal, 0xe5_e4_d7, 2.599, 1.082, 0.334, 0.416, 0.209, 0.023);

    for (const y of [0.613, 1.018]) {
        box(metal, red, 0.522, y, -0.066, 6.379, 0.043, 0.045);
    }

    for (let i = 0; i <= 8; i++) {
        const x = -2.625 + i * 0.79;
        box(metal, red, x, 0.813, -0.067, 0.046, 0.428, 0.041);

        if (i < 8) {
            const y = i % 2 ? 0.625 : 1.021;
            rod(metal, red, [x, y, -0.066], [x + 0.79, 1.646 - y, -0.066], 0.0228);
        }
    }

    box(metal, 0xee_ec_e8, -0.27, 0.823, -0.019, 1.704, 0.422, 0.061);
    panel(builder.letters('ДЛЯ СПЕЦТРАНСПОРТА'), 0x37_33_2d, -0.27, 0.841, 0.024, 1.508, 0.137);
};

export const buildPondFixtures = site => {
    site(createSiteFrame(...lyubimovka), buildPlatform, 365, 19);
    site(createSiteFrame(...lodge), buildFooting, 218, 10);
    site(createSiteFrame(...baranka), buildBarankaGate, 268, 7);
};
