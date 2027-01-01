import {buildShopInterior} from '../../shops/interior-glass.js';

const steel = 0x9b_9d_9a;
const edge = 0x55_58_5a;
const black = 0x21_25_28;

export const buildStationGlazing = (builder, w, z, s, art) => {
    const {box, metal, lamp, light, level, matte} = builder;
    const cafe = art.i === 3;
    const narrow = w < 9;
    let top;

    if (cafe) {
        top = 2.988;
    } else {
        top = narrow ? 2.425 : 2.73;
    }

    const h = top - 0.232;
    const post = cafe ? black : edge;
    let windows;

    if (narrow) {
        windows = 2;
    } else if (w < 15) {
        windows = 6;
    } else {
        windows = w < 20 ? 8 : 12;
    }

    const pitch = w / (windows + 2);

    for (const sign of [-1, 1]) {
        const n = windows * 0.5;
        const width = n * pitch;
        const x = sign * (w * 0.5 - width * 0.5);
        let id = sign === 1 ? 16 : 11;

        if (art.i === 7) {
            id = sign === 1 ? 26 : 7;
        } else if (cafe) {
            id = sign === 1 ? 4 : 11;
        } else if (sign === -1) {
            id = [11, 17, 26, 4, 11, 17][s.index % 6];
        }

        buildShopInterior(
            builder,
            id,
            x,
            0.265 + h * 0.5,
            z,
            width,
            h,
            0,
            0,
            narrow ? 1.071 : 1.877,
            0xde_dd_d5,
        );

        box(metal, 0x64_65_5f, x, 0.214, z, width, 0.103, 0.188);

        for (let i = 0; i < n; i++) {
            const u = sign * (w * 0.5 - pitch * i);
            box(metal, post, u, top * 0.5, z + 0.022, 0.096, top, 0.09);
        }

        level(157);

        for (let j = 0; j < n; j++) {
            const u = sign * (w * 0.5 - pitch * (j + 0.5));
            box(matte, 0xca_cc_cd, u, 0.378, z + 0.066, 0.208, 0.073, 0.028);
            box(metal, steel, u, 0.919, z + 0.065, pitch, 0.014, 0.025);

            if (!narrow && j % 3 === 1) {
                box(lamp, light(0xff_df_9a, 0.462), u, top - 0.116, z + 0.012, 0.697, 0.023, 0.027);
            }
        }

        level();
    }

    buildShopInterior(
        builder,
        cafe ? 0 : 17,
        0,
        0.117 + top * 0.5,
        z + 0.052,
        pitch * 2,
        top - 0.196,
        0,
        0,
        2.4,
    );

    for (const i of [-1, 0, 1]) {
        box(metal, black, i * pitch, top * 0.5, z + 0.123, 0.092, top, 0.094);
    }

    for (const y of [0.123, 2.171]) {
        box(metal, black, 0, y, z + 0.134, pitch * 2 + 0.112, 0.126, 0.101);
    }

    box(metal, post, 0, 2.187, z + 0.068, w, 0.087, 0.114);
    box(metal, steel, 0, 0.069, z + 0.146, pitch * 2.39, 0.14, 0.426);
    box(metal, post, 0, top + 0.036, z + 0.078, w + 0.081, 0.138, 0.136);
    level(129);

    for (const sign of [-1, 1]) {
        box(metal, steel, sign * 0.138, 1.176, z + 0.303, 0.033, 0.671, 0.028);

        for (const y of [0.91, 1.434]) {
            box(metal, steel, sign * 0.138, y, z + 0.235, 0.04, 0.034, 0.145);
        }

        box(metal, 0xec_c6_3c, sign * pitch * 0.5, 1.338, z + 0.073, 0.132, 0.113, 0.021);
    }

    level();
};

export const buildServiceWindows = builder => {
    const {box, metal, glass, matte} = builder;
    const white = 0xe7_e6_df;

    for (const x of [-5.398, -2.729, 2.729, 5.398]) {
        box(metal, white, x, 1.754, 0.053, 1.968, 2.069, 0.124);
        box(glass, 0x43_56_67, x, 1.754, 0.119, 1.808, 1.919, 0.039);
        box(metal, white, x, 1.754, 0.149, 0.079, 1.973, 0.041);
        box(metal, white, x, 2.347, 0.143, 1.927, 0.084, 0.037);
        box(metal, white, x, 0.732, 0.151, 2.095, 0.072, 0.219);
    }

    box(metal, edge, 0, 1.212, 0.076, 1.562, 2.471, 0.127);
    box(glass, 0x2d_3a_44, 0, 1.225, 0.151, 1.439, 2.31, 0.053);
    box(metal, white, 0, 1.226, 0.208, 0.079, 2.376, 0.082);

    for (let i = -3; i <= 3; i++) {
        box(matte, 0xef_c3_31, i * 0.206, 1.465, 0.19, 0.147, 0.097, 0.017);
    }

    box(metal, steel, 0, 0.063, 0.184, 1.814, 0.138, 0.362);
};
