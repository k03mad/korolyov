import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';

import {buildDoor, buildWell} from './entrances.js';
import {top, trim, brick, deck, storey} from './galleries.js';

const iron = 0x47_42_3b;
const zinc = 0x81_89_8d;
const paint = 0xed_de_bb;
const sides = [-1, 1];
const wall = {tile: wallFinish.whiteBrick, color: brick, h: storey};

export const buildPavilion = (builder, i, w, y) => {
    const {box, metal, matte} = builder;
    box(matte, paint, 0, (deck + y) * 0.5, 0.008, w + 0.064, deck - y, 0.057);
    box(matte, paint, 0, deck - 0.145, 0.095, w + 0.211, 0.237, 0.309);
    box(metal, iron, 0, deck + 0.036, 0.144, w + 0.331, 0.062, 0.395);

    if (i === 13) {
        buildDoor(builder, 0.603, y + 0.043);
        box(metal, 0x33_43_5e, 0.537, 2.799, 0.458, 2.14, 0.093, 1.08, 0, 0.316);
        box(metal, trim, -0.687, y + 1.452, 0.204, 0.784, 1.673, 0.471);

        const sign = buildStoreStrips(builder, 'uyut-water', [
            ['ПИТЬЕВАЯ', 'e7eaeb', '0d539e', 'ВОДА'],
        ]);

        sign(0, -0.687, y + 2.039, 0.475, 0.769, 0.49, 0.069);
        box(metal, 0x20_3c_6c, -0.687, y + 1.161, 0.468, 0.772, 1.177, 0.027);
        box(metal, 0x17_1d_26, -0.803, y + 1.087, 0.496, 0.414, 0.738, 0.058);
        box(metal, 0x6d_91_ab, -0.434, y + 1.328, 0.499, 0.184, 0.396, 0.052);
    } else if (i !== 12 && i !== 1) {
        buildShopBay(builder, 0, 0.074, w - 0.441, y, 2.702, {
            frame: trim,
            id: 7,
            sill: 0.241,
            transom: 2.189,
            n: 3,
            tint: 0xd9_d6_cb,
        });

        box(matte, trim, -(w - 0.441) / 3, y + 1.214, 0.196, (w - 0.441) / 3 - 0.074, 1.891, 0.022);
    }
};

const staircase = (builder, w) => {
    const {box, metal, matte} = builder;
    buildElevation(builder, {...wall, w, width: 0, base: deck, h: storey * 2});

    for (const s of sides) {
        const x = s * 3.788;

        buildShopBay(builder, x, 0.037, 3.713, deck + 0.063, storey * 2 - 0.213, {
            frame: trim,
            id: 1,
            n: 4,
            sill: 0.084,
            transom: storey,
        });

        for (const a of sides) {
            box(matte, trim, x + a * 1.902, deck + storey, 0.103, 0.359, storey * 2, 0.24);
        }

        for (const h of [deck, deck + storey]) {
            box(metal, trim, x, h + 2.623, 0.119, 3.759, 0.091, 0.087);
            const u = x + s * 1.231;

            for (const dy of [0.287, 0.854]) {
                box(metal, iron, u, h + dy, 0.419, 0.956, 0.038, 0.043);
            }

            for (let i = 0; i < 5; i++) {
                box(metal, iron, u + (i - 2) * 0.227, h + 0.557, 0.419, 0.029, 0.934, 0.029);
            }

            box(matte, trim, u, h + 0.094, 0.251, 1.031, 0.126, 0.443);
        }
    }
};

const buildDucts = (builder, s) => {
    const {metal, rod} = builder;

    for (const x of [-s * 0.161, -s * 0.594]) {
        rod(metal, zinc, [x, 2.99, 0.334], [x, top + 0.443, 0.334], 0.344, 0.343, 9);
        rod(metal, zinc, [x, 2.99, 0.334], [x, 2.99, -0.036], 0.36, 0.346, 9);

        for (let i = 0; i < 6; i++) {
            rod(
                metal,
                iron,
                [x, 3.06 + i * 2.452, 0.334],
                [x, 3.139 + i * 2.452, 0.334],
                0.38,
                0.38,
                9,
            );
        }
    }
};

export const buildRear = (builder, i, w, y) => {
    const {matte, box, metal} = builder;
    const end = i === 4 || i === 9;
    const door = i === 3 || i === 10;
    const n = door ? 2 : Math.round(w / 3.824);
    const win = {...wall, w, n, width: end ? 0 : 1.923, height: 1.678};

    if (i === 12) {
        staircase(builder, w);
    } else {
        buildElevation(builder, {...win, base: deck, rows: 2});

        buildElevation(builder, {
            ...win,
            base: 0.309,
            rows: 1,
            width: door ? 0 : win.width,
            height: 1.417,
        });

        if (door) {
            const s = i === 3 ? -1 : 1;

            buildElevation(builder, {
                ...win,
                x: -s * w * 0.264,
                w: w * 0.462,
                n: 1,
                base: 0.315,
                h: 3.202,
                z: 0.019,
            });

            buildDoor(builder, s * w * 0.229, y + 0.179, 0x62_5f_56);
            buildArchedAwning(builder, s * w * 0.229, 2.578, 2.477, 1.634, 0.398, zinc);
            buildRainPipe(builder, -s * (w * 0.5 - 0.289), top);
            buildDucts(builder, s);
        } else if (end) {
            for (let j = 0; j <= 4; j++) {
                box(matte, brick, (j * 0.25 - 0.5) * w, 1.714, 0.072, 0.428, 3.562, 0.204);
            }
        } else {
            buildRainPipe(builder, n % 2 ? (0.5 * w) / n : 0, top);

            for (let j = 0; j < n; j++) {
                buildWell(builder, w * ((j + 0.5) / n - 0.5), y);
            }
        }
    }

    buildElevation(builder, {...win, base: deck + storey * 2, h: storey + 0.339, height: 1.279});

    buildElevation(builder, {
        ...win,
        width: 0,
        base: deck + storey * 3 + 0.339,
        h: top - deck - storey * 3 - 0.339,
    });

    for (const h of [deck, deck + storey, deck + storey * 2, 15.351, 15.822]) {
        if (i === 12 && h < 10) {
            continue;
        }

        box(matte, trim, 0, h, 0.067, w + 0.075, h === deck ? 0.267 : 0.142, 0.212);
        box(metal, zinc, 0, h + 0.062, 0.134, w + 0.115, 0.049, 0.153);
    }

    box(matte, iron, 0, top - 0.109, 0.231, w + 0.091, 0.179, 0.743);
    builder.level(287);
    const count = Math.floor(w / 0.435);

    for (let k = 0; k < count; k++) {
        box(matte, trim, ((k + 0.5) / count - 0.5) * w, 15.642, 0.161, 0.273, 0.227, 0.232);
    }

    builder.level();
};
