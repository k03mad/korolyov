import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {casements} from '../../buildings/facades/civic-facades.js';

const grey = 0x8b_89_84;
const dark = 0x39_3b_37;

export const annexDoors = [-1.742, 14.286];

export const buildStorageAnnex = builder => {
    const {box, metal, matte, level, pose} = builder;
    box(builder.plaster, 0xc3_a0_79, 0, 1.688, 1.552, 48.414, 3.994, 3.137);
    box(matte, 0x93_40_36, 0, 0.011, 1.591, 48.475, 1.227, 3.227);
    box(metal, grey, 0, 3.373, 1.591, 48.65, 0.842, 3.25);
    box(metal, 0xb7_b5_ac, 0, 3.829, 1.587, 48.932, 0.219, 3.798, 0, 0.041);

    for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 3.018;
        box(matte, 0xa0_7a_5c, x - 1.462, 1.695, 3.177, 0.096, 2.139, 0.178);
        box(metal, 0x60_53_46, x, 2.504, 3.152, 2.937, 0.911, 0.115);

        if (i > 0 && i < 15 && !annexDoors.some(u => Math.abs(u - x) < 1.92)) {
            box(matte, dark, x, 2.516, 3.219, 2.844, 0.762, 0.066);
            pose(x, 0, 3.244, 0, () => buildWindowGuard(builder, 0, 2.136, 2.743, 0.744, 3));
        }
    }

    for (const x of annexDoors) {
        pose(x, 0, 4.708, 0, () => {
            box(matte, 0xb3_71_47, 0, 1.329, -0.79, 3.473, 3.492, 1.686);

            casements(builder, 0, 0.086, 3.536, 1, {
                base: 0.121,
                h: 2.883,
                tint: 0xb8_78_52,
                cap: 0,
                width: 0,
                plinth: 0x96_6a_56,
            });

            box(metal, grey, 0, 1.351, 0.196, 1.213, 2.291, 0.123);
            box(metal, dark, 0.439, 1.316, 0.293, 0.052, 0.257, 0.109);
            box(metal, 0x88_84_7d, 0, 3.316, -0.368, 3.989, 0.112, 2.579, 0, 0.287);
            box(builder.concrete, 0xa7_9d_87, 0, 0.031, 0.336, 3.602, 0.414, 0.819);
            level(97);

            for (let j = -13; j <= 13; j++) {
                box(metal, 0xab_a8_9f, j * 0.142, 3.386, -0.367, 0.028, 0.045, 2.555, 0, 0.287);
            }

            level();
        });
    }

    addAddressPlate(builder, 'Советская', '26', -34.185, 2.077, 0.172);
};

export const buildWatchOffice = builder => {
    const {box, metal, matte, panel, letters} = builder;
    const green = 0x2a_67_4a;
    const x = 0.722;
    box(matte, 0xc3_b2_8c, x, 1.893, 0.302, 2.708, 3.433, 0.617);
    box(metal, green, x, 1.857, 0.685, 1.629, 2.454, 0.179);
    box(metal, dark, x, 2.002, 0.772, 0.408, 0.332, 0.041);
    buildStoop(builder, x, 0.572, 2.338, 0.648, 4, 0.149, 1.262, true);
    buildArchedAwning(builder, x, 3.664, 2.749, 1.934, 0.324, green);
    box(metal, 0x77_26_24, x + 2.811, 2.338, 0.222, 0.943, 0.676, 0.121);

    for (const [text, y] of [
        ['РОСГВАРДИЯ', 2.52],
        ['КОРОЛЁВСКИЙ', 2.296],
        ['ОВО', 2.155],
    ]) {
        panel(letters(text), 0xee_d7_8b, x + 2.811, y, 0.293, 0.702, 0.088);
    }

    addAddressPlate(builder, 'Советская', '24', -6.243, 3.412, 0.173);
};
