import {
    buildPlinth,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {buildShopGable} from './shop-canopies.js';

const plaster = 0xf6_c7_b5;
const claret = 0x8c_38_42;
const alabaster = 0xf4_ee_e1;

export const buildArtsSchool = (builder, b) => {
    const {box, metal, matte, letters, panel, orb} = builder;

    tracedWalls(builder, b, b.height, plaster, (i, w) => {
        buildPlinth(builder, w, 0.039, 0.693, -0.638, claret);

        if (i % 2) {
            casements(builder, 0, 0.065, 7.543, 3, {
                n: 3,
                h: 3.446,
                base: 0.739,
                tint: plaster,
                tile: wallFinish.stucco,
                width: 1.074,
                height: 1.821,
                plinth: null,
            });

            return;
        }

        for (const s of [-1, 1]) {
            casements(builder, s * 5.594, 0.065, 8.29, 3, {
                n: 3,
                h: 3.451,
                base: 0.778,
                tint: plaster,
                tile: wallFinish.stucco,
                width: 1.084,
                height: 1.858,
                plinth: null,
            });

            buildRainPipe(builder, 3.737 * s, b.height, 0.19, 0.348);
            buildRainPipe(builder, (w * 0.5 - 0.246) * s, b.height, 0.177, 0.335);
        }

        casements(builder, 0, 0.075, 2.834, 2, {
            n: 1,
            h: 3.451,
            base: 4.229,
            tint: plaster,
            tile: wallFinish.stucco,
            width: 1.864,
            height: 1.816,
            plinth: null,
        });

        if (i === 2) {
            buildShopGable(
                builder,
                0,
                b.height + 0.159,
                0.27,
                7.482,
                5.673,
                2.373,
                plaster,
                claret,
            );

            orb(metal, alabaster, 0, 12.681, 0.302, 0.448, 0.448, 0.024);
            orb(metal, 0x74_8e_9d, 0, 12.681, 0.337, 0.392, 0.392, 0.023);
            box(matte, plaster, 0, 1.682, 1.148, 4.259, 4.073, 2.299);
            box(matte, claret, 0, 0.095, 1.152, 4.292, 1.213, 2.347);
            buildShopGable(builder, 0, 3.709, 2.456, 4.543, 2.542, 1.069, claret, claret);

            buildShopBay(builder, 0, 2.362, 1.873, 0.07, 2.429, {
                id: 5,
                n: 2,
                door: 0,
                leaves: 2,
                frame: alabaster,
                sill: 0,
            });

            box(metal, claret, 0, 3.146, 2.351, 1.291, 0.769, 0.059);
            panel(letters('ШКОЛА ИСКУССТВ'), alabaster, 0, 3.257, 2.397, 1.121, 0.124);
            panel(letters('им. Ю. А. Розума'), alabaster, 0, 3.025, 2.396, 1.031, 0.127);
            box(metal, 0xee_b1_23, 1.573, 1.527, 2.357, 0.519, 0.378, 0.086);
            buildEntryLights(builder, 0, 3.264, 2.451, 4.106, 2);
            buildAirConditioner(builder, 2.845, 4.211, 0.181);
            addAddressPlate(builder, 'Школьная', '2', 8.298, 3.357, 0.152);
        }
    });

    for (const s of [-1, 1]) {
        builder.pose(s * b.w * 0.5, 0, 0, -s * Math.PI * 0.5, () => {
            buildShopGable(
                builder,
                0,
                b.height + 0.15,
                0.048,
                b.l,
                b.w * 0.507,
                2.735,
                plaster,
                claret,
            );

            box(metal, alabaster, 0, b.height + 1.156, 0.128, 2.793, 1.283, 0.086);

            for (const x of [-0.723, 0.723]) {
                box(metal, 0x59_73_82, x, b.height + 1.159, 0.199, 1.193, 1.142, 0.069);
            }
        });
    }
};
