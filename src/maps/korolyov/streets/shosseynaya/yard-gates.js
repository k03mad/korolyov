import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';

import {brickFrontFrame} from './service-yard-plan.js';

const iron = 0x4b_46_40;
const green = 0x25_54_4b;
const brown = 0x5d_40_33;
const brick = 0xb3_5f_41;

const gate = (builder, w, h, tone) => {
    const {box, metal} = builder;
    box(metal, tone, 0, h / 2 - 0.177, 0.101, w, h + 0.322, 0.117);

    for (const s of [-1, 1]) {
        box(metal, iron, (w / 2) * s, h / 2, 0.126, 0.165, h + 0.173, 0.178);
    }

    for (const y of [0.081, h - 0.054]) {
        box(metal, iron, 0, y, 0.166, w, 0.076, 0.114);
    }

    builder.level(127);
    const n = Math.ceil(w / 0.125);

    for (let i = 1; i < n; i++) {
        box(metal, tone, w * (i / n - 0.5), h / 2, 0.176, 0.041, h - 0.121, 0.064);
    }

    box(metal, iron, 0, h / 2, 0.193, 0.067, h, 0.093);
    box(metal, 0xca_c5_ba, -0.119, 1.116, 0.246, 0.173, 0.047, 0.067);
    builder.level();
};

const brickFront = builder => {
    const {box, matte, metal} = builder;
    const w = 41.87;

    buildElevation(builder, {
        w: w + 0.18,
        h: 2.248,
        base: -0.067,
        width: 0,
        height: 0,
        z: 0.148,
        color: brick,
        tile: wallFinish.whiteBrick,
    });

    for (let i = 0; i < 13; i++) {
        const x = w * (i / 12 - 0.5);

        if (x < 16 && x > 9.312) {
            continue;
        }

        box(matte, brick, x, 1.066, 0.087, 0.452, 2.684, 0.397);
        box(metal, iron, x, 2.451, 0.089, 0.566, 0.106, 0.488);
    }

    builder.pose(-3.5, 0, 0.239, 0, () => {
        gate(builder, 1.534, 2.289, brown);
        addAddressPlate(builder, 'ул. Ермоловой', '32', -2.384, 1.783, 0.156);
    });

    builder.pose(12.401, 0, 0.187, 0, () => {
        box(matte, brick, 0, 1.554, 0.097, 5.878, 3.376, 0.499);

        arch(builder, 0, 3.177, 0.301, 1.372, 0.399, {
            fill: brick,
            rise: 0.697,
            rim: 0xca_83_51,
            top: iron,
        });

        box(metal, iron, 0, 1.396, 0.389, 4.016, 2.879, 0.228);

        for (let i = 0; i < 11; i++) {
            box(metal, 0x68_5e_52, 0, 0.103 + i * 0.243, 0.534, 3.861, 0.226, 0.062);
        }
    });
};

export const buildYardGates = builder => {
    const at = (x, z, a, draw) => builder.pose(x, builder.ground(x, z), z, a, draw);

    at(26.671, 12.841, 0.002, () => {
        gate(builder, 5.338, 3.373, green);
        const {box, metal, matte} = builder;
        box(metal, 0xff_bb_33, 2.991, 2.576, 0.149, 0.531, 0.348, 0.088);
        builder.panel(builder.letters('26'), 0x29_26_24, 2.991, 2.577, 0.208, 0.38, 0.257);
        box(matte, 0xca_8a_29, 2.802, 3.44, 0.112, 0.132, 0.174, 0.118);
    });

    at(81.089, 13.61, 0.016, () => {
        gate(builder, 5.392, 2.814, green);

        builder.pose(
            -3.914,
            2.489,
            0.192,
            0,
            () => addAddressPlate(builder, 'Шоссейная ул.', '24Г', 0, 0),
            0.634,
        );
    });

    at(-48.715, 31.61, Math.PI - 0.093, () => gate(builder, 5.949, 2.275, brown));
    at(-60.961, 14.958, -0.091, () => gate(builder, 4.738, 1.901, brown));
    at(...brickFrontFrame, () => brickFront(builder));
};
