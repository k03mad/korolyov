import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

import {ISAEV_ENTRY} from './isaev-plan.js';

const PEARL = 0xe4_e7_e5;
const STEEL = 0x52_60_69;
const COBALT = 0x23_4a_80;
const TOP = 19.87;

const walls = [
    [38.68, 8.23],
    [38.69, -25.27],
    [52.69, -25.32],
    [52.68, 7.78],
    [58.48, 7.7],
    [58.53, 25.3],
    [-58.47, 25.32],
    [-58.52, 8.22],
];

const buildIsaevPorch = builder => {
    const {box, metal, matte, level, lamp, light, panel, letters} = builder;
    box(matte, 0x88_83_78, 0, 0.006, 1.33, 23.25, 0.63, 2.77);
    box(matte, 0x95_91_87, 0, 0.01, 2.93, 23.49, 0.394, 0.444);
    box(matte, 0xa4_a2_98, 0, 0.025, 3.35, 23.73, 0.167, 0.435);

    buildShopBay(builder, 0, 0.174, 21.32, 0.327, 3.09, {
        id: 5,
        n: 18,
        door: 7,
        leaves: 4,
        frame: STEEL,
        doorFrame: PEARL,
        sill: 0.06,
        transom: 2.41,
    });

    box(metal, STEEL, 0, 3.48, 1.81, 23.71, 0.38, 3.84);
    box(metal, PEARL, 0, 3.815, 3.691, 23.81, 1.085, 0.18);
    box(metal, COBALT, 0, 3.307, 3.807, 23.81, 0.122, 0.083);
    panel(letters('КБХИММАШ'), 0xb6_2c_30, -3.93, 3.897, 3.805, 4.62, 0.583);
    panel(letters('ИМЕНИ А. М. ИСАЕВА'), COBALT, 2.43, 3.861, 3.805, 7.033, 0.473);
    addAddressPlate(builder, 'ул. Богомолова', '12', 12.92, 2.94, 0.31);

    for (const s of [-1, 1]) {
        box(matte, PEARL, s * 10.64, 1.81, 2.86, 0.337, 3.11, 0.341);
        box(lamp, light(0xff_f1_d3), s * 4.68, 3.25, 2.47, 1.81, 0.092, 0.341);
        level(186);

        for (const x of [3.19, 9.98]) {
            const u = x * s;
            box(metal, STEEL, u, 1.109, 2.21, 0.065, 0.201, 1.263);
            builder.rod(metal, STEEL, [u, 1.149, 2.61], [u, 0.832, 3.55], 0.057);

            for (const z of [1.65, 2.609, 3.51]) {
                box(metal, STEEL, u, z > 3 ? 0.435 : 0.727, z, 0.055, 0.85, 0.055);
            }
        }

        level();
    }
};

export const buildIsaevBureau = builder => {
    const {box, matte, metal} = builder;

    buildArcadeShell(builder, walls, TOP, PEARL, (i, w) => {
        box(metal, STEEL, 0, TOP - 0.104, 0, w + 0.12, 0.237, 0.198);

        if (w < 6) {
            return;
        }

        if (i !== 5) {
            buildElevation(builder, {
                w,
                z: 0.04,
                n: Math.round(w / 3.2),
                base: 1.04,
                h: 3.72,
                rows: 5,
                width: 2.26,
                height: 2.04,
                color: PEARL,
                tile: wallFinish.tile,
            });

            return;
        }

        // длинные ленты окон над белым козырьком в створе улицы
        for (let j = 0; j < 4; j++) {
            const y = 4.81 + j * 3.743;

            buildGlassRibbon(
                builder,
                [
                    [-w / 2, 0.042],
                    [w / 2, 0.042],
                ],
                y,
                y + 2.286,
                {
                    n: 78,
                    rows: 1,
                    split: false,
                    silver: true,
                    tint: 0xbf_cf_d8,
                    seed: 0.731 + j * 0.132,
                },
            );

            box(metal, STEEL, 0, y, 0.082, w, 0.11, 0.174);
            box(matte, 0xc0_ca_cf, 0, y + 2.93, 0.018, w, 1.27, 0.081);
        }

        for (let k = -6; k <= 6; k++) {
            box(matte, PEARL, 9 * k, 11.94, 0.116, 0.275, 15.48, 0.214);
        }

        for (const sign of [-1, 1]) {
            const edge = ISAEV_ENTRY + sign * 11.47;
            const width = w / 2 - edge * sign;

            buildElevation(builder, {
                x: edge + (sign * width) / 2,
                w: width,
                z: 0.047,
                n: Math.round(width / 3.14),
                base: 0.442,
                h: 3.816,
                width: 2.366,
                height: 2.04,
                color: 0xbb_c0_bf,
                tile: wallFinish.tile,
            });
        }

        builder.pose(ISAEV_ENTRY, builder.ground(ISAEV_ENTRY, 25.31), 0, 0, () =>
            buildIsaevPorch(builder),
        );
    });
};
