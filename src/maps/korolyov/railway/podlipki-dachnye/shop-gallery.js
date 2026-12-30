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

import {
    podlipkiStationRow,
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

const shops = [
    ['ПРОДУКТЫ', 'b33832', 'f2f1e4'],
    ['КОФЕ • ДО ВСТРЕЧИ', '363832', 'edeee1'],
    ['ВЫПЕЧКА', '6d463b', 'fff1c8'],
    ['Печать · фото', '373d46', 'e7e8d2'],
    ['Мастерская', '393637', 'e4c274'],
    ['ТАБАЧНАЯ ЛАВКА', '3b2b25', 'e8b795'],
    ['СОВКОМБАНК', '244889', 'ffffff', 'отделение в Королёве'],
    ['СОВЕРШЕНСТВО', '277799', 'fff7df', 'КОСМЕТОЛОГИЯ'],
    ['ОТДЕЛЕНИЕ', 'eee5d6', '2254a9'],
];

const shopRow = (builder, sign) => {
    const y = builder.ground(122, 36.911);

    buildArcadeShell(builder, podlipkiStationRow, y + 4.066, 0xb7_a5_8c, (side, w, base) => {
        if (side === 1) {
            return;
        }

        if (side === 2) {
            buildShopBay(builder, 0, 0.074, w - 0.167, 0.103 + base, 2.978, {
                id: 5,
                n: 2,
                frame: tin,
            });

            return;
        }

        let n;

        if (side === 3) {
            n = 6;
        } else {
            n = side === 4 ? 1 : 4;
        }

        const step = w / n;

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - 0.5 * n) * step;
            let k;

            if (side === 3) {
                k = i;
            } else {
                k = side === 4 ? 0 : i % 3;
            }

            if (side) {
                buildShopBay(builder, x, 0.119, step - 0.163, base + 0.102, 2.775, {
                    id: [17, 11, 4, 26, 29, 17][k],
                    door: i % 2 ? 1 : 2,
                    frame: i === 3 ? tin : 0x58_51_43,
                    n: 4,
                });

                builder.box(builder.metal, 0x38_2f_2a, x, base + 3.411, 0.144, step, 0.991, 0.423);
                sign(k, x, base + 3.428, 0.372, step - 0.105, 0.757, 0);
            } else {
                builder.box(builder.metal, slate, x, base + 1.334, 0, 1.116, 2.413, 0.158);
                builder.box(builder.metal, tin, x, base + 1.314, 0.111, 1.023, 2.284, 0.086);
                builder.box(builder.metal, iron, x, base + 2.626, 0.281, 1.451, 0.093, 0.821);
            }
        }
    });
};

const pharmacy = (builder, y) => {
    const {box, metal, lamp} = builder;
    const blue = 0x82_c4_da;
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
        blue,
        0x3b_73_90,
        0.101,
    );

    for (const [w, h] of [
        [0.391, 0.139],
        [0.142, 0.389],
    ]) {
        box(lamp, builder.light(blue, 1.472), x + 0.872, y + 3.763, 40.441, w, h, 0.143);
    }

    for (const [i, t] of ['планета', 'здоровья'].entries()) {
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
        id: 13,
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
        'СМЕШНЫЕ',
        x,
        y + 3.96,
        40.292,
        4.803,
        0.354,
        0xf5_c6_3a,
        0x87_6b_31,
        0.114,
    );

    buildChannelLetters(
        builder,
        'ЦЕНЫ',
        x,
        y + 3.519,
        40.292,
        4.335,
        0.424,
        violet,
        0x50_26_43,
        0.132,
    );

    box(matte, violet, x + 1.978, y + 1.746, 39.978, 1.913, 2.521, 0.129);
    builder.orb(builder.matte, 0xf9_be_32, x + 1.978, y + 1.886, 40.069, 0.753, 0.753, 0.047, 12);
    builder.panel(builder.letters('ЦЕНЫ'), 0x55_22_4a, x + 1.976, y + 1.89, 40.137, 1.341, 0.374);
};

const stripWindow = (builder, width, y, height, rows, n, seed, blue = false) => {
    const inset = 0.087;

    buildGlassRibbon(
        builder,
        [
            [-width * 0.5, inset],
            [width * 0.5, inset],
        ],
        y,
        y + height,
        {n, rows, seed, blue: false, tint: blue ? 0xc1_d4_de : 0xba_ca_cc, split: false, unit: 4},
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
    const sign = buildStoreStrips(builder, 'station shops', shops);
    shopRow(builder, sign);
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
                    id: [13, 17, 17, 22, 22, 9, 24][j],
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
                id: 1,
            });
        }
    });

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
                cut = 4.555,
                r = a - cut;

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

            sign(7, r + 0.416, base + 8.571, 0.257, 4.214, 0.741);

            buildShopBay(builder, -a + 2.168, 0.041, 3.583, y + 0.087, 3.404, {
                n: 3,
                id: 24,
                door: 2,
                frame: tin,
            });

            buildShopBay(builder, 2.294, 0.112, 5.389, y + 0.089, 3.441, {
                n: 5,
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

    box(metal, tin, 166.238, base + 3.623, 39.91, 7.597, 0.811, 0.998);
    sign(6, 167.884, base + 3.65, 40.446, 4.188, 0.647);
    sign(8, 164.013, base + 3.65, 40.446, 3.251, 0.647);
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
