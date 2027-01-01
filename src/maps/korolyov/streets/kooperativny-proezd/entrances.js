import {buildGlazedEntryDoors} from '../../../../city/architecture/gabled-facades.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {oldCanopy} from './gymnasium-plan.js';

const steel = 0x94_99_9a;
const offWhite = 0xde_de_dc;
const orangeBrick = 0xd3_9d_5d;
const iron = 0x36_3c_40;

const buildHandrail = (builder, x, y, z, u, h, v) => {
    const {rod, metal} = builder;
    const count = Math.ceil(Math.hypot(u - x, v - z) / 1.375);

    for (let i = 0; i <= count; i++) {
        const f = i / count;

        const a = x + (u - x) * f,
            b = y + (h - y) * f,
            c = z + (v - z) * f;

        rod(metal, steel, [a, b, c], [a, b + 0.943, c], 0.047);
    }

    for (const dy of [0.22, 0.488, 0.748, 0.945]) {
        rod(metal, steel, [x, y + dy, z], [u, h + dy, v], dy > 0.9 ? 0.052 : 0.028);
    }
};

const buildSign = (builder, x, y, z, w, h, color, trim) => {
    builder.level(287);
    buildChannelLetters(builder, 'ГИМНАЗИЯ №9', x, y, z, w, h, color, trim, 0.059, 1.43, false);
    builder.level();
};

export const buildMainEntrance = builder => {
    const {box, metal, matte} = builder;
    const {x, z, w, l, top, clearance} = oldCanopy;
    const deck = 0.709;
    box(builder.granite, 0x68_6c_72, x, -0.16, 20.841, 7.394, 1.642, 8.14);
    box(builder.concrete, 0xa0_9d_96, x, 0.653, 20.841, 7.435, 0.112, 8.161);
    buildStoop(builder, x, 24.872, 5.464, deck, 5, 0.149, 0.397, false);

    for (const u of [4.85, 11.23]) {
        for (const v of [18.037, 24.76]) {
            box(builder.matte, orangeBrick, u, 2.426, v, 0.883, 3.664, 0.881);
            box(builder.granite, 0x60_60_61, u, 0.138, v, 0.904, 1.152, 0.905);
        }
    }

    box(builder.matte, orangeBrick, x, 2.443, 17.316, 7.08, 3.623, 1.061);

    for (const u of [6.628, 8.632]) {
        box(matte, 0x50_36_2e, u, 1.861, 17.891, 1.598, 2.293, 0.155);

        for (const side of [-1, 1]) {
            box(metal, 0x60_46_39, u + side * 0.39, 1.854, 17.991, 0.753, 2.25, 0.069);
            box(metal, steel, u + side * 0.096, 1.784, 18.059, 0.039, 0.423, 0.076);
        }
    }

    box(metal, offWhite, 10.158, 2.657, 17.91, 0.956, 0.926, 0.127);
    box(builder.glass, 0x61_74_7f, 10.158, 2.662, 17.991, 0.82, 0.812, 0.062);
    box(metal, 0xac_ac_a4, x, 3.983, 17.902, 6.617, 0.564, 0.174);
    box(metal, 0xc0_bd_b6, x, (top + clearance) * 0.5, z, w, top - clearance, l);
    box(matte, 0x53_59_5c, x, top + 0.018, z, w - 0.19, 0.063, l - 0.133);
    box(metal, 0x92_94_93, x, top, z + l * 0.5, w + 0.128, 0.067, 0.185);
    buildSign(builder, x, 4.59, z + l * 0.5 + 0.054, 4.549, 0.418, 0x17_65_b1, 0x3d_4e_5b);

    builder.level(187);

    for (const u of [5.477, 10.603]) {
        buildHandrail(builder, u, deck, 23.611, u, deck, 25.223);
        buildHandrail(builder, u, deck, 25.223, u, 0.103, 26.584);
    }

    buildHandrail(builder, 11.65, deck, 18.45, 11.65, deck, 24.321);

    for (const v of [19.339, 21.123]) {
        buildHandrail(builder, -2.14, 0.026, v, 4.372, deck, v);
    }

    for (const v of [19.851, 22.882]) {
        box(builder.lamp, builder.light(0xff_f6_dc), x, clearance - 0.068, v, 2.053, 0.14, 0.394);
    }

    builder.level();
    box(builder.granite, 0x98_95_91, 1.116, 0.255, 20.23, 6.563, 0.241, 1.923, 0, 0, 0.104);
    box(builder.concrete, 0x86_7e_70, 1.116, -0.053, 20.23, 6.5, 0.4, 1.906, 0, 0, 0.104);
};

export const buildPrimaryEntrance = builder => {
    // утопленный вход на западной стороне нового корпуса
    const {box, metal, matte} = builder;
    const base = 0.491;
    box(builder.granite, 0x7b_79_77, 0, 0.086, 1.573, 7.26, 0.811, 3.187);
    box(matte, 0x91_94_99, 0, 3.799, 1.566, 7.26, 0.129, 3.195);
    box(metal, iron, 0, 1.783, 0.046, 4.387, 2.578, 0.149);
    buildGlazedEntryDoors(builder, 0, 0.157, 4.179, base, 4, 2.466);
    buildStoop(builder, 0, 3.125, 5.503, base, 4, 0.162, 0.477);

    for (const side of [-1, 1]) {
        box(metal, 0xa0_a1_9f, side * 3.594, 2.065, 1.573, 0.098, 3.372, 3.186);
        box(metal, 0x40_51_5d, side * 2.52, 1.887, 0.081, 0.078, 0.436, 0.057);
    }

    buildSign(builder, 0, 4.452, 3.245, 6.148, 0.56, 0xef_ee_ea, 0x89_60_4e);
    box(metal, 0x24_4a_79, 10.988, 2.781, 3.25, 1.974, 0.401, 0.071);
    builder.level(126);
    builder.panel(builder.letters('КООПЕРАТИВНЫЙ'), offWhite, 10.765, 2.789, 3.298, 1.362, 0.196);
    builder.panel(builder.letters('1'), offWhite, 11.748, 2.788, 3.301, 0.178, 0.296);
    builder.level();
};
