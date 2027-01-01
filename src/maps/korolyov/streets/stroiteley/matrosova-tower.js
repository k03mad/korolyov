import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {basementCovers} from './matrosova-plan.js';

const red = 0x9d_29_32;
const steel = 0x76_77_78;
const white = 0xe3_e5_e4;
const brown = 0x45_35_30;
const lightBlue = 0x71_b3_e5;
const slate = 0x36_3c_3f;
const stone = 0x96_8b_78;
const ochre = 0xe0_b3_6b;

const buildStudioEntry = builder => {
    const {box, metal, matte} = builder;
    const x = -3.718;
    // под общей кровлей студия, двустворчатые технические двери и коричневая дверь с торца
    box(builder.granite, 0xb5_ae_9c, -0.562, 0.018, 0.938, 10.116, 0.387, 1.924);
    box(metal, white, x, 1.506, 0.093, 1.447, 2.573, 0.146);
    box(metal, slate, x, 1.534, 0.176, 1.257, 2.272, 0.047);
    box(matte, white, x - 0.314, 1.543, 0.209, 0.073, 2.318, 0.038);

    for (const y of [0.356, 1.038, 2.506]) {
        box(metal, white, x, y, 0.21, 1.352, 0.083, 0.061);
    }

    box(metal, white, x - 0.241, 1.286, 0.29, 0.052, 0.494, 0.051);
    box(metal, steel, -0.119, 1.238, 0.119, 1.484, 2.091, 0.134);
    box(metal, brown, 2.923, 1.402, 0.107, 1.217, 2.376, 0.116);
    box(metal, slate, -0.111, 1.262, 0.193, 0.041, 2.062, 0.056);

    for (const u of [0.047, 2.429]) {
        box(metal, steel, u, 1.177, 0.23, 0.069, 0.285, 0.097);
    }

    buildCondenser(builder, -5.173, 2.651, 0.131, 1, 0.697);
    buildCondenser(builder, -2.047, 2.654, 0.138, -1, 0.682);
    box(metal, steel, -0.562, 3.151, 0.942, 10.058, 0.151, 1.916);

    for (const u of [-5.47, -1.899, 1.956, 4.294]) {
        box(metal, steel, u, 1.668, 1.77, 0.086, 3.04, 0.081);
    }

    for (let i = 0; i < 4; i++) {
        box(
            metal,
            i % 2 ? red : 0xb5_38_40,
            1.299,
            3.156 + 0.122 * i,
            1.857,
            6.328,
            0.134,
            i % 2 ? 0.191 : 0.246,
        );
    }

    const sign = buildStoreStrips(builder, 'matrosova-1-6', [
        ['СТУДИЯ КРАСОТЫ', '23262b', 'fcfcff', 'БЬЮТИ КОВОРКИНГ'],
    ]);

    sign(0, -3.734, 3.328, 2.018, 3.82, 0.548, 0.238);
};

export const buildTowerShop = (builder, w) => {
    const {box, metal, level} = builder;

    for (const [x, u, n, width] of [
        [-w * 0.5, -5.621, 2, 1.417],
        [-5.621, 4.498, 1, 0],
        [4.498, w * 0.5, 3, 1.394],
    ]) {
        buildElevation(builder, {
            x: (x + u) * 0.5,
            w: u - x,
            n,
            z: 0.057,
            base: 0.152,
            h: 3.481,
            color: stone,
            tile: wallFinish.travertine,
            width,
            height: 1.824,
            kind: wallStyle.sash,
            seed: 0.536 + x,
        });
    }

    buildStudioEntry(builder);
    level(166);
    // слева от входа на месте окна опущена роллета
    const x = -w * 0.5 + (w * 0.5 - 5.621) * 0.25;
    box(metal, steel, x, 1.851, 0.107, 1.542, 1.998, 0.094);

    for (let j = 0; j < 20; j++) {
        box(metal, 0xb4_b0_a6, x, 1.019 + j * 0.091, 0.174, 1.376, 0.078, 0.033);
    }

    level();
};

export const buildStudioLoggia = (builder, x, w, y, h) => {
    const {box, metal, level} = builder;

    for (let j = 0; j < 3; j++) {
        const base = y + j * h;
        box(metal, slate, x, base + h * 0.518, 0.082, w - 0.132, h - 0.217, 0.089);
        box(metal, white, x - 0.197, base + 1.921, 0.157, w * 0.673, 1.517, 0.045);
        box(metal, 0x55_61_64, x - 0.194, base + 1.919, 0.213, w * 0.588, 1.345, 0.066);

        buildElevation(builder, {
            x,
            w,
            z: 0.42,
            h: 1.114,
            base,
            width: 0,
            tile: wallFinish.silicate,
            color: ochre,
        });

        box(metal, steel, x, base + 1.115, 0.409, w, 0.077, 0.236);
        box(metal, steel, x, base + 1.337, 0.422, w, 0.062, 0.054);
    }

    level(183);

    for (let k = 0; k < 23; k++) {
        const u = x + w * ((k + 0.5) / 23 - 0.5);
        box(metal, white, u, y + 1.962, 0.481, 0.024, 1.749, 0.036);
    }

    level();
};

export const buildBasementCovers = builder => {
    const {box, metal, pose, concrete, level} = builder;

    for (const z of basementCovers) {
        const s = z < 0 ? 1 : -1;

        pose(z, 0, 0, 0, () => {
            box(concrete, 0x89_85_78, 0, 0.108, 0.82, 4.161, 0.684, 1.452);
            box(metal, steel, s * 2.013, 1.054, 0.798, 0.153, 1.241, 1.477);
            box(metal, red, 0, 1.081, 0.837, 4.339, 0.081, 1.548, 0, 0, s * 0.269);
            level(166);

            for (let i = -14; i <= 14; i++) {
                const x = i * 0.141;
                const v = 0.651 + s * 0.271 * x;
                box(metal, i % 2 ? white : 0xc2_c5_c1, x, 0.436 + v * 0.5, 1.496, 0.148, v, 0.074);
            }

            level();
        });
    }
};

export const buildTowerEntranceCover = builder => {
    const {box, metal} = builder;
    buildArchedAwning(builder, -0.13, 3.177, 6.113, 3.492, 1.102, 0x29_76_b9);

    for (const x of [-3.001, 2.741]) {
        box(metal, lightBlue, x, 1.496, 3.328, 0.112, 3.593, 0.124);
        box(metal, lightBlue, x, 3.21, 1.682, 0.134, 0.137, 3.396);
    }
};
