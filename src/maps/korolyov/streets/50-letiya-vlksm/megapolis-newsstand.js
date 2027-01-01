import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildMagazineRack} from '../../../../city/shops/magazine-rack.js';

import {
    megapolisKiosks,
    megapolisSigns,
    megapolisTreeGrates,
    megapolisBins,
} from './megapolis-plan.js';

const {PI} = Math;
const iron = 0x35_36_39;
const steel = 0xa2_a6_a7;
const charcoal = 0x38_3e_48;
const ivory = 0xeb_e9_e2;
const cedar = 0x90_51_32;
const yellow = 0xf6_c6_2c;
const red = 0xc3_1f_20;

const newsstand = (builder, w, d) => {
    const {box, metal, pose} = builder;
    const edge = w * 0.5;
    const z = d * 0.5;
    box(metal, 0x89_8d_90, 0, 1.311, 0, w, 2.669, d);
    box(metal, iron, 0, 0.091, 0, w + 0.076, 0.229, d + 0.078);
    box(metal, steel, 0, 2.681, 0, w + 0.064, 0.223, d + 0.033);
    box(metal, 0x83_88_8d, 0, 2.823, 0, w + 0.194, 0.098, d + 0.201);
    buildCondenser(builder, 0.423, 3.124, -0.461);

    for (const side of [-1, 1]) {
        pose(edge * side, 0, 0, -side * PI * 0.5, () => {
            box(metal, steel, 0, 1.453, 0.036, d + 0.052, 2.398, 0.096);

            if (side > 0) {
                buildMagazineRack(builder, 0, 1.311, 0.094, 1.842, 2.058, 1);

                for (const x of [-0.939, 0, 0.939]) {
                    box(metal, steel, x, 1.373, 0.103, 0.047, 2.169, 0.046);
                }
            } else {
                buildMagazineRack(builder, 0.546, 1.343, 0.098, 0.907, 2.093, 4);
                box(metal, ivory, -0.499, 1.324, 0.089, 1.012, 2.369, 0.061);
            }
        });
    }

    pose(0, 0, z, 0, () => {
        for (const [x, width] of [
            [-1.833, 1.144],
            [1.157, 2.534],
        ]) {
            box(metal, steel, x, 1.401, 0.076, width, 2.396, 0.143);
            box(metal, 0x72_73_72, x, 2.613, 0.214, width + 0.256, 0.078, 0.793);
        }

        buildMagazineRack(builder, -1.82, 1.354, 0.158, 1.039, 2.138);
        box(metal, steel, -0.677, 1.501, 0.194, 1.117, 2.897, 0.393);
        buildShutter(builder, -0.677, 0.391, 0.764, 0.191, 1.4, 0x62_6b_71, true);

        for (let i = 0; i < 3; i++) {
            const x = 0.329 + 0.82 * i;

            if (i === 1) {
                box(builder.glass, 0x43_52_5b, x, 1.619, 0.154, 0.784, 1.445, 0.043);
                box(metal, steel, x, 1.228, 0.244, 0.904, 0.063, 0.376);
                buildMagazineRack(builder, x, 0.734, 0.181, 0.759, 0.893, 0);
                buildMagazineRack(builder, x, 2.074, 0.181, 0.759, 0.604, 5);
            } else {
                buildMagazineRack(builder, x, 1.344, 0.159, 0.783, 2.111, 3 * i + 1);
            }

            box(metal, steel, x - 0.412, 1.351, 0.181, 0.054, 2.213, 0.079);
        }

        box(metal, steel, edge - 0.041, 1.341, 0.184, 0.065, 2.219, 0.071);
    });
};

const woodSlats = (builder, x, width) => {
    const n = Math.max(2, Math.round(width / 0.091));
    builder.box(builder.matte, 0x60_36_24, x, 1.337, 0.065, width, 2.782, 0.123);

    for (let i = 0; i < n; i++) {
        builder.box(
            builder.matte,
            cedar,
            x + ((i + 0.5) / n - 0.5) * width,
            1.337,
            0.141,
            (width / n) * 0.75,
            2.774,
            0.058,
        );
    }
};

const shopLetters = (builder, text, x, w, tint) =>
    buildChannelLetters(builder, text, x, 2.934, 0.188, w, 0.318, tint, iron, 0.066);

const openDoor = (builder, x, side) => {
    builder.pose(x, 0, 0.133, -side * 1.229, () => {
        for (const u of [0, 0.881, 0.412]) {
            builder.box(builder.metal, iron, u * side, 1.295, 0, 0.048, 2.476, 0.071);
        }

        for (const y of [0.085, 0.511, 2.516]) {
            builder.box(builder.metal, iron, 0.438 * side, y, 0, 0.942, 0.059, 0.08);
        }

        builder.box(builder.metal, steel, 0.798 * side, 1.174, 0.065, 0.037, 0.318, 0.074);
    });
};

const corner = (builder, w, d) => {
    const {box, metal, pose} = builder;
    const edge = w * 0.5;

    pose(0, 0, d * 0.5, 0, () => {
        buildShopBay(builder, -4.874, 0.063, 3.054, 0.076, 2.558, {
            n: 3,
            id: 14,
            door: 2,
            frame: charcoal,
        });

        buildShutter(builder, -1.701, 0.038, 2.871, 0.271, 2.253, 0x9e_9d_91, true);
        woodSlats(builder, -0.014, 0.398);

        buildShopBay(builder, 3.29, 0.063, 6.102, 0.047, 2.563, {
            n: 5,
            id: 2,
            door: 2,
            frame: charcoal,
        });

        for (const x of [1.451, 5.101]) {
            for (let i = 0; i < 3; i++) {
                box(builder.matte, 0x75_53_31, x, 0.516 + i * 0.298, 0.126, 2.311, 0.132, 0.097);

                for (let j = 0; j < 9; j++) {
                    builder.orb(
                        builder.matte,
                        [0xac_39_2f, 0x88_98_41, 0xe7_a4_32][(i + j) % 3],
                        x + (j - 4) * 0.251,
                        0.654 + i * 0.298,
                        0.103,
                        0.124,
                        0.119,
                        0.083,
                        5,
                    );
                }
            }
        }

        openDoor(builder, 3.881, -1);
        shopLetters(builder, 'ТАБАК', -5.826, 1.061, red);
        shopLetters(builder, '24', -5.046, 0.448, yellow);
        shopLetters(builder, 'НАПИТКИ', -4.033, 1.558, ivory);
        shopLetters(builder, 'ПОНЧИК №1', -1.704, 2.519, yellow);
        shopLetters(builder, 'ОВОЩИ ФРУКТЫ', 3.31, 4.543, 0x54_bf_28);
    });

    pose(edge, 0, 0, -PI * 0.5, () =>
        buildShutter(builder, 0, 0.038, d - 0.664, 0.071, 2.479, 0xba_b6_a7, true),
    );

    pose(-edge, 0, 0, PI * 0.5, () => {
        buildShopBay(builder, 0, 0.06, 2.974, 0.32, 2.257, {n: 3, id: 3, frame: charcoal});
        woodSlats(builder, -2.047, 0.831);
        shopLetters(builder, 'ТАБАК', -0.478, 1.517, red);
        shopLetters(builder, '24', 0.756, 0.727, yellow);
    });

    box(metal, steel, 0, 3.729, 0, 0.191, 1.014, 0.18);
};

const dairy = (builder, w) => {
    woodSlats(builder, -w * 0.5 + 0.503, 0.791);
    buildShopBay(builder, -1.589, 0.054, 5.118, 0.069, 2.552, {n: 6, door: 3, id: 2, frame: iron});
    buildShopBay(builder, 3.041, 0.061, 3.967, 0.061, 2.56, {n: 5, door: 2, id: 2, frame: iron});

    for (let i = 0; i < 6; i++) {
        const x = -3.719 + i * 0.852;

        for (const [y, h] of [
            [2.392, 0.322],
            [0.658, 0.757],
        ]) {
            builder.box(builder.matte, 0xdc_ac_24, x, y, 0.156, 0.783, h, 0.027);
        }

        if (i > 3) {
            builder.box(builder.matte, 0xd4_a5_21, x, 1.607, 0.156, 0.783, 1.132, 0.031);
        }
    }

    shopLetters(builder, 'СЫР ДА МАСЛО', -1.603, 3.004, yellow);
    builder.orb(builder.metal, 0x67_98_b7, -3.464, 2.933, 0.198, 0.241, 0.241, 0.061, 16);
    builder.orb(builder.metal, 0xfb_d2_55, -3.466, 2.912, 0.26, 0.153, 0.129, 0.027, 12);
};

const smallShop = (builder, w) => {
    woodSlats(builder, w * 0.5 - 0.575, 1.122);
    shopLetters(builder, 'КОФЕ', -1.026, 1.598, ivory);
    shopLetters(builder, 'ТАБАК', 1.071, 2.067, ivory);
    builder.orb(builder.metal, red, 2.412, 2.941, 0.213, 0.171, 0.171, 0.059, 12);

    buildShopBay(builder, -0.549, 0.064, w - 1.421, 0.076, 2.531, {
        n: 4,
        door: 3,
        id: 3,
        frame: iron,
    });
};

const kiosk = (builder, {kind, w, d}) => {
    if (kind === 'newspapers') {
        newsstand(builder, w, d);
        return;
    }

    const {metal, box, pose} = builder;
    box(metal, 0x8e_8e_8c, 0, 1.285, 0, w, 2.839, d);
    box(metal, iron, 0, 0.031, 0, w + 0.064, 0.314, d + 0.045);
    box(metal, charcoal, 0, 2.939, 0, w + 0.304, 0.641, d + 0.333);
    box(metal, 0x6a_6c_6b, 0, 3.284, 0, w + 0.392, 0.077, d + 0.393);
    buildCondenser(builder, -w * 0.27, 3.599, -d * 0.284);

    if (kind === 'corner') {
        corner(builder, w, d);
    } else {
        pose(0, 0, d * 0.5, 0, () => {
            if (kind === 'dairy') {
                dairy(builder, w);
            } else {
                smallShop(builder, w);
            }
        });
    }
};

const grate = builder => {
    const {metal, box, matte} = builder;
    const green = 0x25_31_2e;
    box(matte, 0x57_47_38, 0, -0.021, 0, 2.768, 0.187, 2.72);

    for (let j = 0; j < 4; j++) {
        builder.pose(0, 0, 0, j * PI * 0.5, () => {
            box(metal, green, 0, 0.118, 1.337, 2.762, 0.117, 0.072);
            box(metal, green, 0, 0.588, 1.337, 2.761, 0.072, 0.062);

            for (let i = -3; i <= 3; i++) {
                const u = i * 0.369;
                box(metal, green, u, 0.338, 1.335, 0.032, 0.477, 0.043, 0, 0, 0.52);
                box(metal, green, u, 0.338, 1.335, 0.032, 0.477, 0.042, 0, 0, -0.52);
            }

            box(metal, green, 1.319, 0.369, 1.319, 0.084, 0.631, 0.082);
            builder.orb(metal, green, 1.319, 0.719, 1.319, 0.083, 0.073, 0.078, 6);
        });
    }
};

const grey = 0x89_8c_8b;

export const buildMegapolisMarketFixtures = builder => {
    const {box, metal, matte, level} = builder;
    buildRoadSignGroup(builder, megapolisSigns);

    for (const shop of megapolisKiosks) {
        const {x, z, a} = shop;
        level(288);
        builder.pose(x, builder.ground(x, z), z, a, () => kiosk(builder, shop));
    }

    level(192);

    for (const [x, z] of megapolisBins) {
        const y = builder.ground(x, z);
        builder.drum(metal, grey, x, y + 0.466, z, 0.216, 0.672, 0.286, 8);
        builder.drum(matte, 0x1d_1b_1a, x, y + 0.811, z, 0.263, 0.026, 0.267, 8);
        box(metal, iron, x, y + 0.168, z, 0.179, 0.394, 0.153);
    }

    level(151);

    for (const [x, z] of megapolisTreeGrates) {
        builder.pose(x, builder.ground(x, z), z, -0.19, () => grate(builder));
    }

    level();
};
