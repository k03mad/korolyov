import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {karuselShelters} from './karusel-plan.js';
import {buildKaruselPlayground, buildKaruselShelter} from './karusel-playground.js';

const orange = 0xe4_5b_25;
const yellow = 0xfe_d1_34;
const red = 0xa9_26_2c;
const green = 0x5c_a4_43;
const white = 0xe8_ed_eb;
const steel = 0x78_88_94;
const plum = 0x63_24_3b;
const side = [-1, 1];

const buildCasement = (builder, x, y, w, h, panes = 3) => {
    const {box, metal, glass} = builder;
    box(metal, 0x73_39_2c, x, y, 0.197, w + 0.203, h + 0.171, 0.121);
    box(metal, white, x, y, 0.261, w + 0.111, h + 0.133, 0.133);
    box(glass, 0x51_63_74, x, y, 0.337, w - 0.102, h - 0.073, 0.047);
    builder.level(245);

    for (let i = 1; i < panes; i++) {
        box(metal, white, x + w * (i / panes - 0.5), y, 0.367, 0.085, h, 0.057);
    }

    if (h > 1.3) {
        box(metal, white, x, y + h * 0.268, 0.369, w, 0.069, 0.061);
    }

    box(metal, white, x, y - h * 0.5 - 0.077, 0.266, w + 0.194, 0.086, 0.416);
    box(metal, 0xb4_ba_b7, x, y + h * 0.5 + 0.086, 0.228, w + 0.107, 0.084, 0.257);
    builder.level();
};

const buildGable = (builder, x, y, w, middle) => {
    const {metal, box} = builder;
    const bands = middle ? [yellow, red] : [green, yellow];

    for (let i = 0; i < 4; i++) {
        const span = w * (1 - 0.175 * i);
        const mid = y + 0.314 + i * 0.554;
        box(metal, bands[1], x, mid, 0.015, span, 0.557, 0.382);

        if (i < 3) {
            box(metal, bands[0], x, mid, 0.227, span - 0.987, 0.558, 0.09);
        }

        if (i < 2) {
            box(metal, orange, x, mid, 0.295, 1.287 - i * 0.715, 0.564, 0.098);
        }

        box(metal, steel, x, mid + 0.279, 0.046, span + 0.053, 0.049, 0.454);
    }
};

const buildMainDoors = (builder, ground) => {
    const {box, metal, matte} = builder;
    const deck = ground + 0.933;
    box(builder.granite, 0x85_7f_73, 0, deck * 0.5 - 0.137, 1.332, 9.277, deck + 0.292, 2.788);
    buildStoop(builder, 0, 1.749, 5.62, deck, 6, 0.156, 0.919);
    builder.pose(0, ground, 0, 0, () => ramp(builder, -4.06, 2.883, 0.937, 4.797, -1, steel));
    buildStoop(builder, 5.21, 0.083, 1.74, deck, 5, 0.186, 0.96, 'right');
    box(matte, 0x95_41_29, 0, deck + 1.451, 0.419, 6.718, 2.948, 0.521);

    for (const s of side) {
        const x = s * 2.013;
        box(metal, 0x28_3c_55, x, deck + 1.141, 0.674, 1.716, 2.347, 0.151);

        for (const offset of [-0.421, 0.421]) {
            box(metal, 0x23_4a_70, x + offset, deck + 1.11, 0.767, 0.817, 2.186, 0.097);
            box(builder.glass, 0x57_6a_7c, x + offset, deck + 1.346, 0.844, 0.652, 1.418, 0.043);
        }

        box(metal, white, x - 0.181, deck + 1.132, 0.887, 0.061, 0.48, 0.074);
        box(metal, 0x43_4d_5c, s * 4.039, deck + 1.442, 2.502, 0.164, 2.895, 0.167);
    }

    const sign = builder.graphic('gymnasium-preschool-11', 256, 185, (c, w, h) => {
        c.fillStyle = '#192e62';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#efeada';
        c.font = 'bold 31px Arial';
        c.textAlign = 'center';
        c.fillText('ГИМНАЗИЯ № 11', w * 0.5, 58, w * 0.942);
        c.font = '22px Arial';
        c.fillText('ДОШКОЛЬНОЕ', w * 0.5, 107);
        c.fillText('ОТДЕЛЕНИЕ', w * 0.5, 144);
    });

    builder.panel(sign, 0xff_ff_ff, 0, deck + 1.422, 0.73, 1.166, 0.831);
    const top = deck + 3.103;
    box(metal, orange, 0, top, 1.598, 10.688, 0.596, 3.239);
    box(metal, steel, 0, top + 0.318, 1.594, 10.77, 0.079, 3.33);
    box(metal, yellow, 0, top, 3.248, 4.481, 0.579, 0.097);
    box(metal, green, -3.666, top, 3.241, 2.814, 0.578, 0.096);
    buildEntryLights(builder, 0, top - 0.312, 1.621, 6.182, 2);
    buildCampusFlag(builder, 3.849, 2.738, top + 0.334, 3.537);
};

const buildFront = (builder, w, top, ground) => {
    const step = (w - 2.282) / 10;

    for (const i of [-3, 0, 3]) {
        const middle = i === 0;
        const x = i * step;
        const color = middle ? yellow : green;
        const width = step * 1.582;
        buildCladding(builder, x, 0.113, 1.363, 0.624, top - 1.719, color, 0.678, 0.619);
        buildCladding(builder, x, 0.138, width, top - 1.718, top - 0.983, color, 0.685, 0.651);
        buildGable(builder, x, top - 1.081, width, middle);
    }

    for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * step;
        buildCasement(builder, x, 5.919, 2.032, 2.075);

        if (i === 4 || i === 5) {
            continue;
        }

        if (i === 6) {
            buildCasement(builder, x, 2.786, 1.964, 1.064, 2);
        } else {
            buildCasement(builder, x, 2.239, 2.083, 2.202);
        }
    }

    buildMainDoors(builder, ground);
};

const buildPreschool = (builder, b) => {
    const {metal, box} = builder;
    const top = b.height;

    tracedWalls(
        builder,
        b,
        top,
        orange,
        (i, w, y) => {
            const n = [10, 4, 3, 4, 4, 4, 3, 4][i];
            const step = w / n;
            buildCladding(builder, 0, 0.057, w, 0.513, top, orange, 0.658, 0.64);
            box(builder.concrete, plum, 0, -0.139, 0.094, w + 0.037, 1.517, 0.148);
            box(metal, 0x84_96_a3, 0, top + 0.078, 0, w + 0.348, 0.133, 0.274);
            box(metal, white, -w * 0.5 + 0.051, top * 0.5, 0.146, 0.199, top, 0.179);

            if (i === 0) {
                buildCladding(builder, 0, 0.106, w - 3.201, 3.235, 4.76, red, 0.684, 0.632);
                buildFront(builder, w, top, y);
            } else {
                for (let j = 0; j < n; j++) {
                    const x = step * (j + 0.5 - n * 0.5);
                    const door = i === 4 && (j === 0 || j === n - 1);
                    const tint = i !== 1 && i !== 7 && j % 2 ? green : yellow;

                    buildCladding(
                        builder,
                        x,
                        0.099,
                        step * 0.76,
                        0.614,
                        top - 0.964,
                        tint,
                        0.694,
                        0.632,
                    );

                    buildCladding(builder, x, 0.131, step * 0.754, 3.46, 4.719, red, 0.731, 0.632);
                    buildCasement(builder, x, 5.912, 1.944, 2.086);

                    if (door) {
                        const u = j === 0 ? -3.224 : 3.977;
                        const deck = y + 0.768;
                        buildStoop(builder, u, 0, 2.143, deck, 5, 0.154, 0.606);
                        box(metal, 0x20_3e_6b, u, deck + 1.131, 0.222, 1.521, 2.269, 0.173);
                        box(builder.glass, 0x63_76_83, u, deck + 1.336, 0.327, 1.321, 1.374, 0.071);
                        box(metal, yellow, u, deck + 2.431, 0.714, 2.533, 0.202, 1.624);
                    } else {
                        buildCasement(builder, x, 2.237, 1.988, 2.218);
                    }
                }

                if (i === 7) {
                    addAddressPlate(builder, 'Комсомольская', '12А', 1.053, 4.171, 0.244);
                }
            }
        },
        0xef_f3_e4,
    );

    for (const [x, z] of [
        [0, -3.61],
        [-5.829, -4.511],
        [3.378, 5.831],
    ]) {
        box(builder.concrete, steel, x, top + 0.496, z, 1.209, 0.803, 1.066);
        box(metal, 0xb5_b6_b9, x, top + 0.918, z, 1.449, 0.081, 1.288);
    }

    buildKaruselPlayground(builder);
};

export const registerGymnasiumPreschool = block => {
    block(2632, buildPreschool);

    for (const id of karuselShelters) {
        block(id, buildKaruselShelter, id === 2635 || id === 2636 ? Math.PI : 0, 547);
    }
};
