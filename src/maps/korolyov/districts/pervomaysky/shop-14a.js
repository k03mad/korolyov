import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildCladding,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const grey = 0x9e_a3_9f;
const green = 0x12_83_3f;
const milk = 0xe7_dc_ca;

export const buildShop14A = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, grey, (i, w) => {
        buildCladding(builder, 0, 0.027, w, 0.156, b.height, grey, 1.167, 1.036);

        if (i !== 2) {
            const front = i === 3 || i === 1;

            if (front) {
                box(metal, green, 0, 4.157, 0.169, w + 0.12, 1.369, 0.214);
            }

            if (i === 6) {
                box(metal, 0x64_68_63, 0, 1.417, 0.213, 1.427, 2.677, 0.181);
                box(metal, 0xa3_36_2a, 0, 3.407, 0.258, w, 0.836, 0.306);
            }

            if (i === 0) {
                box(metal, 0x66_68_69, 9.029, 1.897, 0.197, 3.253, 3.863, 0.24);
                box(metal, grey, 9.026, 4.213, 0.662, 4.859, 0.145, 1.631, 0, 0.063);
            }

            return;
        }

        box(matte, milk, -5.875, 2.123, 0.203, 4.001, 4.472, 0.308);
        box(metal, 0x77_7d_7d, -5.872, 1.371, 0.427, 1.697, 2.634, 0.155);

        for (const x of [-10.995, -8.029, -3.873, -0.971]) {
            box(matte, milk, x, 1.953, 0.799, 0.877, 4.176, 1.628);
            box(matte, milk, x, 3.437, 0.811, 1.043, 0.242, 1.746);
        }

        builder.pose(-5.957, 0, -1.392, Math.PI * 0.5, () =>
            buildGabledRoof(builder, 5.772, 11.741, 4.636, 5.949, 0x73_75_72, milk),
        );

        buildShopBay(builder, 1.282, 0.168, 1.891, 0.389, 2.795, {
            n: 1,
            id: 2,
            sill: 0.539,
            frame: 0x57_59_58,
        });

        buildShopBay(builder, 5.941, 0.156, 2.552, 0.39, 2.813, {
            n: 2,
            id: 2,
            door: 0,
            leaves: 2,
            sill: 0.06,
            frame: 0x55_59_57,
        });

        const steel = 0xaa_ae_ad;

        for (const x of [3.748, 11.312]) {
            box(metal, steel, x, 1.852, 1.715, 0.094, 3.877, 0.108);
        }

        box(metal, green, 0, 4.203, 1.718, w + 0.081, 1.417, 0.228);
        box(metal, steel, 0, 3.581, 0.858, w, 0.121, 1.686);

        for (let k = 1; k < 17; k++) {
            box(metal, 0x14_61_36, w * (k / 17 - 0.5), 4.21, 1.839, 0.024, 1.396, 0.037);
        }

        buildChainLetters(builder, 'five', 6.429, 4.201, 1.874, 6.212, 1.098, '#fffdf9');
        addAddressPlate(builder, 'Первомайская', '14А', 9.641, 3.125, 0.192);
        buildStoop(builder, 6.555, 0.19, 7.833, 0.391, 3, 0.131, 1.779, false);
        ramp(builder, 2.655, 1.553, 0.389, 6.827, -1, steel);

        for (const x of [-4.173, -2.131, -0.112, 1.875, 3.86, 5.72]) {
            const top = 0.872 + 0.393 * Math.min(1, (x + 4.179) / 6.829);
            box(metal, steel, x, top * 0.5, 2.836, 0.053, top, 0.057);
        }

        builder.rod(metal, steel, [-4.173, 0.886, 2.835], [5.719, 1.269, 2.835], 0.057, 0.054, 6);

        for (let j = 0; j < 7; j++) {
            const x = -9.954 + j * 2.589;
            builder.orb(builder.concrete, 0xe2_c2_44, x, -0.039, 3.14, 0.316, 0.335, 0.316, 8);
        }
    });
};
