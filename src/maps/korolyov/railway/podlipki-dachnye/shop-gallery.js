import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';
import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {buildStationRow} from './station-row.js';
import {
    podlipkiGalleryLayout,
    podlipkiStationCorner,
    podlipkiStationPoles,
    podlipkiStationSigns,
} from './station-square-plan.js';

const stone = 0xeb_d9_b4;
const cream = 0xeb_de_bd;
const slate = 0x5e_66_67;
const tin = 0x9a_9f_9e;
const iron = 0x33_31_39;
const violet = 0x81_32_75;

const blue = 0x27_43_87;
const red = 0xb9_27_34;
const white = 0xf6_f6_f1;

const roofLetters = (builder, top) => {
    const {box, metal, rod, orb, lamp, light} = builder;

    builder.pose(134.311, top, 36.712, 0.695, () => {
        for (const x of [-4.071, -2.296, -0.472, 1.448, 3.125, 4.211]) {
            rod(metal, tin, [x, 0, 0], [x, 1.932, 0], 0.053);
            rod(metal, tin, [x, 0, -0.896], [x, 1.631, 0], 0.047);
        }

        for (const y of [1.092, 1.724]) {
            box(metal, tin, 0, y, 0, 9.168, 0.052, 0.046);
        }

        orb(lamp, light(red), -3.991, 1.518, 0.111, 0.584, 0.607, 0.109, 16);
        orb(lamp, light(blue), -3.892, 1.534, 0.166, 0.387, 0.504, 0.103, 16);
        buildChannelLetters(builder, 'СОВКОМ', -0.924, 1.54, 0.098, 4.736, 0.831, red, 0x8c_20_35);
        buildChannelLetters(builder, 'БАНК', 3.085, 1.54, 0.098, 3.114, 0.831, blue, 0x23_36_59);
    });
};

const pharmacy = (builder, y) => {
    const {box, metal, lamp} = builder;
    const cyan = 0x82_c4_da;
    const x = 133.41;
    box(metal, 0xb5_aa_8b, x, y + 3.74, 39.873, 5.977, 0.69, 0.879);

    buildChannelLetters(
        builder,
        'АПТЕКА',
        x - 1.026,
        y + 3.745,
        40.377,
        3.019,
        0.447,
        cyan,
        0x3b_73_90,
        0.101,
    );

    builder.orb(lamp, builder.light(cyan), x + 0.872, y + 3.763, 40.441, 0.246, 0.246, 0.067, 16);

    for (const [w, h] of [
        [0.276, 0.092],
        [0.092, 0.276],
    ]) {
        box(lamp, builder.light(white), x + 0.872, y + 3.763, 40.521, w, h, 0.034);
    }

    for (const [i, t] of ['ПЛАНЕТА', 'ЗДОРОВЬЯ'].entries()) {
        builder.panel(
            builder.letters(t),
            builder.light(0xa6_e3_f4),
            x + 1.954,
            y + 3.832 - i * 0.191,
            40.484,
            1.553,
            0.193,
        );
    }

    for (const s of [-1, 1]) {
        const u = x + 2.395 * s;
        box(metal, stone, u, y + 1.791, 39.49, 0.872, 3.682, 0.818);
        buildTowerWindows(builder, u, 39.927, 0.883, y - 0.043, 3.539, 1, stone);
    }

    buildShopBay(builder, x, 39.694, 3.91, y + 0.163, 3.411, {
        id: 2,
        n: 4,
        door: 1,
        leaves: 2,
        frame: tin,
        sill: 0.051,
    });

    box(builder.concrete, 0xa0_98_83, x, y + 0.027, 40.346, 4.117, 0.337, 0.996);
};

const department = (builder, y) => {
    const {box, metal, matte} = builder;
    const x = 142.856;
    box(metal, cream, x, y + 3.732, 39.802, 6.986, 0.917, 0.916);

    buildChannelLetters(
        builder,
        'ОДЕЖДА И ОБУВЬ',
        x,
        y + 3.96,
        40.292,
        4.442,
        0.354,
        0xf5_c6_3a,
        0x87_6b_31,
        0.114,
    );

    buildChannelLetters(
        builder,
        'FUNNY PRICES',
        x,
        y + 3.519,
        40.292,
        4.953,
        0.424,
        violet,
        0x50_26_43,
        0.132,
    );

    const u = x + 1.719;
    box(metal, cream, u, y + 1.609, 39.928, 2.691, 3.514, 0.451);
    box(matte, 0x54_2e_64, u, y + 1.693, 40.172, 2.041, 2.403, 0.122);
    builder.orb(matte, 0xf8_d6_78, u, y + 2.114, 40.231, 0.569, 0.589, 0.047, 12);

    for (const [i, line] of ['FUNNY', 'PRICES', 'ОДЕЖДА И ОБУВЬ', 'ДЛЯ ВСЕЙ СЕМЬИ'].entries()) {
        const name = i < 2;

        builder.panel(
            builder.letters(line),
            name ? 0x55_22_4a : white,
            u,
            y + (name ? 2.213 : 1.823) - i * 0.237,
            40.296,
            name ? 0.819 : 1.825,
            0.229,
        );
    }
};

const offices = (builder, y) => {
    const {box, metal, lamp, light, orb} = builder;

    const sign = buildStoreStrips(builder, 'marksa 2a', [
        ['СОВЕРШЕНСТВО', '283a8a', 'ffffff'],
        ['АРЕНДА', 'a83226', 'fff8ec'],
    ]);

    box(metal, stone, 166.253, y + 3.646, 39.91, 8.885, 0.743, 0.991);

    buildChannelLetters(
        builder,
        'СОВКОМБАНК',
        164.043,
        y + 3.639,
        40.436,
        3.264,
        0.318,
        white,
        blue,
    );

    orb(lamp, light(white), 162.129, y + 3.652, 40.499, 0.174, 0.174, 0.091, 12);
    sign(0, 168.312, y + 3.653, 40.472, 4.667, 0.618, 0);
    box(metal, stone, 166.371, y + 1.386, 39.934, 2.738, 3.742, 0.467);
    buildChannelLetters(builder, 'ОПТИКА', 166.362, y + 2.892, 40.206, 2.332, 0.414, 0x12_6a_3a);

    buildChannelLetters(
        builder,
        'КОСМЕТОЛОГИЯ',
        172.97,
        y + 8.563,
        40.056,
        4.771,
        0.418,
        0x28_87_b6,
    );

    sign(1, 175.104, y + 2.077, 40.13, 1.094, 0.544, 0);
};

const stripWindow = (builder, width, y, height, rows, n, seed, isBlue = false) => {
    const inset = 0.087;

    buildGlassRibbon(
        builder,
        [
            [-width * 0.5, inset],
            [width * 0.5, inset],
        ],
        y,
        y + height,
        {n, rows, seed, blue: false, tint: isBlue ? 0xc1_d4_de : 0xba_ca_cc, split: false, unit: 4},
    );

    const step = height / rows;
    builder.level(303);

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            tin,
            (i / n - 0.5) * width,
            y + 0.5 * height,
            inset + 0.064,
            0.074,
            height,
            0.073,
        );
    }

    for (let i = 0; i < rows; i++) {
        const v = y + step * i;
        builder.box(builder.metal, tin, 0, v, inset + 0.086, width, 0.073, 0.064);
        builder.box(builder.metal, tin, 0, v + step * 0.717, inset + 0.086, width, 0.067, 0.067);

        builder.box(
            builder.metal,
            0xb8_bb_bf,
            0,
            v + step * 0.447,
            inset + 0.086,
            width,
            0.061,
            0.071,
        );
    }

    builder.level();
};

export const buildPodlipkiShopGallery = builder => {
    const {box, metal, matte, ground, level} = builder;
    buildStationRow(builder);
    buildRoadSignGroup(builder, podlipkiStationSigns);

    for (const [i, t] of podlipkiStationPoles.entries()) {
        buildCourtyardLightMast(builder, 1 + i, t);

        if (i === 0) {
            continue;
        }

        for (const dir of [-1, 1]) {
            const at = ([u, v]) => [u + dir * 0.447, ground(u, v) + 8.403, v];
            buildOverheadLightWire(builder, at(podlipkiStationPoles[i - 1]), at(t), 2, 0.718);
        }
    }

    const base = ground(148, 39.763),
        top = base + 9.188;

    buildArcadeShell(builder, podlipkiGalleryLayout, top, 0xb2_a9_86, (side, w, y) => {
        if (side === 1) {
            return;
        }

        if (side === 2) {
            // continuous strip glazing above the street-level units
            stripWindow(builder, w, base + 4.269, 3.655, 1, 29, 0.217);
            buildTowerWindows(builder, 0, 0.054, w, base + 7.962, 1.126, 1, stone);
            buildTowerWindows(builder, 0, 0.146, w, base + 3.383, 0.875, 1, stone);
            box(metal, cream, 0, base + 4.251, 0.158, w, 0.121, 0.113);
            const n = 7;

            for (let j = 0; j < n; j++) {
                const s = ((j + 0.5 - 0.5 * n) * w) / n;
                const height = base + 3.433 - y;

                buildShopBay(builder, s, 0.113, w / n - 0.41, y + 0.155, height - 0.157, {
                    id: [2, 15, 15, 15, 27, 6, 6][j],
                    n: 4,
                    door: j === 1 || j === 6 ? 1 : -1,
                    leaves: 2,
                    sill: j === 1 || j === 6 ? 0.041 : 0.451,
                    frame: slate,
                    tint: 0xac_b9_bc,
                });

                const u = s + (w * 0.5) / n;
                buildTowerWindows(builder, u, 0.267, 0.761, y - 0.133, height + 0.229, 1, stone);
                box(metal, stone, u, y + 1.46, 0.083, 0.614, 3.638, 0.326);
            }

            return;
        }

        if (side >= 7 && side < podlipkiGalleryLayout.length - 1) {
            // the high west window overlooks the lower shops
            stripWindow(builder, w, base + 4.717, 2.544, 1, 1, 0.283);
            buildTowerWindows(builder, 0, 0.072, w + 0.006, base + 3.388, 1.331, 1, stone);
            buildTowerWindows(builder, 0, 0.192, w + 0.018, base + 7.261, 1.873, 1, stone);
            box(metal, cream, 0, base + 7.318, 0.214, w + 0.073, 0.134, 0.426);
            return;
        }

        if (side >= 3) {
            buildTowerWindows(
                builder,
                0,
                0.059,
                w + 0.02,
                base + 3.391,
                top - base - 3.485,
                1,
                stone,
            );

            box(metal, cream, 0, base + 4.128, 0.104, w + 0.034, 0.066, 0.094);

            if (side < 8) {
                box(metal, stone, 0, base + 1.388, 0.019, w + 0.089, 3.973, 0.099);
            }

            return;
        }

        stripWindow(builder, w, base + 4.253, 3.678, 1, 26, 0.438);
        buildTowerWindows(builder, 0, 0.066, w, base + 7.957, 1.091, 1, stone);

        for (let j = 0; j < 7; j++) {
            buildShopBay(builder, ((j - 3) * w) / 7, 0.066, w / 7 - 0.581, base + 0.673, 2.496, {
                frame: tin,
                id: [2, 1, 15, 27, 15, 6, 6][6 - j],
            });
        }
    });

    roofLetters(builder, top);
    pharmacy(builder, base);
    department(builder, base);
    const high = base + 11.998;

    buildArcadeShell(builder, podlipkiStationCorner, high, 0x94_89_71, (side, w, y) => {
        if (side === podlipkiStationCorner.length - 1) {
            buildTowerWindows(builder, 0, 0.048, w, top - 0.037, high - top - 0.132, 1, stone);
            return;
        }

        if (side === podlipkiStationCorner.length - 2) {
            const a = w * 0.5,
                cut = 4.555;

            buildTowerWindows(
                builder,
                -a + cut * 0.5,
                0.087,
                cut,
                base + 3.941,
                high - base - 4.183,
                1,
                stone,
            );

            for (let k = 0; k < 2; k++) {
                const x = -a + 2.994;
                const h = base + 6.71 + 3.424 * k;
                box(metal, 0x67_67_5f, x, h, 0.159, 1.207, 2.43, 0.134);
                box(builder.glass, 0x40_51_5f, x, h, 0.252, 1.038, 2.247, 0.084);
                box(metal, tin, x, h + 0.317, 0.316, 1.109, 0.064, 0.043);
            }

            builder.pose(cut * 0.5, 0, 0, 0, () =>
                stripWindow(builder, w - cut, base + 3.845, 8.048, 2, 6, 0.818, true),
            );

            buildShopBay(builder, -a + 2.832, 0.067, 1.762, y + 0.087, 3.404, {
                n: 2,
                id: 12,
                door: 0,
                frame: tin,
            });

            buildShopBay(builder, 2.091, 0.112, 5.532, y + 0.089, 3.441, {
                n: 6,
                id: 25,
                door: 2,
                leaves: 2,
                sill: 0.074,
                frame: cream,
            });

            return;
        }

        if (side > 1) {
            stripWindow(builder, w, base + 3.883, 7.969, 2, 1, 0.329 + side * 0.21, true);
        } else {
            stripWindow(builder, w, base + 4.744, 6.617, 2, Math.round(w / 1.211), 0.914, true);
        }

        buildTowerWindows(builder, 0, 0.097, w + 0.017, y - 0.292, 4.148, 1, stone);

        if (side <= 1 || side === 4 || side === 8) {
            box(builder.glass, 0x39_48_57, 0, y + 1.916, 0.129, w * 0.834, 2.464, 0.018);
        }
    });

    offices(builder, base);
    box(matte, 0x7d_77_70, 168.714, high + 0.232, 33.271, 4.704, 0.819, 4.017);

    for (let j = 0; j < 3; j++) {
        const z = 34.796;
        box(metal, 0x79_77_71, 143.511 + j * 6.169, top + 0.338, z, 2.498, 0.693, 1.727);
        level(271);

        for (let d = -3; d < 4; d++) {
            box(
                metal,
                iron,
                143.511 + j * 6.169 + d * 0.289,
                top + 0.306,
                z + 0.87,
                0.183,
                0.447,
                0.041,
            );
        }

        level();
    }
};
