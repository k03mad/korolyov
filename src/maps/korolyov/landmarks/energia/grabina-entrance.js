import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';

const AMBER = 0xff_b4_27;
const WHITE = 0xe7_e4_d9;
const BRONZE = 0x4d_39_37;
const SLATE = 0x54_62_69;

const buildGrabinaFence = builder => {
    const {box, matte, metal, level} = builder;

    builder.pose(13.92, 0, 9.32, -0.06, () => {
        for (const [x, w] of [
            [4.13, 8.26],
            [16.92, 3.35],
        ]) {
            box(matte, 0x43_74_96, x, 1.03, 0, w, 2.45, 0.19);
            box(matte, WHITE, x, 2.46, 0, w, 0.53, 0.29);

            for (let i = 0; i < Math.round(w / 2); i++) {
                box(matte, WHITE, x - w / 2 + i * 2.06, 1.19, 0, 0.23, 2.82, 0.32);
            }
        }

        box(metal, WHITE, 11.74, 1.17, 0, 7.03, 2.55, 0.16);
        level(193);

        for (let i = 0; i < 36; i++) {
            box(metal, 0xc3_c5_c0, 8.44 + i * 0.19, 1.21, 0.087, 0.031, 2.39, 0.025);
        }

        box(metal, SLATE, 11.77, 1.22, 0.12, 0.064, 2.46, 0.081);

        for (const x of [8.14, 15.36]) {
            box(matte, WHITE, x, 1.24, 0, 0.63, 3.04, 0.59);
            box(metal, SLATE, x, 2.78, 0, 0.71, 0.082, 0.68);
        }

        level();
    });

    const turquoise = 0x5d_b5_b1;
    box(matte, turquoise, 16.36, 0.28, 24.17, 7.97, 1.08, 3.68);
    box(matte, 0x93_92_88, 16.36, 0.84, 24.17, 8.12, 0.12, 3.85);

    builder.pose(18.61, 0, 29.42, -Math.PI / 2, () => {
        box(matte, turquoise, 0, 1.39, 0, 4.12, 3.55, 0.36);

        for (const s of [-1, 1]) {
            box(matte, turquoise, 1.9 * s, 1.61, 0, 0.39, 3.86, 0.49);
            box(metal, SLATE, 1.9 * s, 3.58, 0, 0.48, 0.08, 0.58);
        }

        level(194);

        for (let i = -8; i <= 8; i++) {
            const h = 0.39 * (1 - (i / 9) ** 2);
            box(matte, turquoise, i * 0.2, 3.12 + h * 0.5, 0, 0.201, h + 0.12, 0.41);
        }

        level();
    });
};

export const buildGrabinaEntrance = builder => {
    const {box, metal, matte, glass, panel, letters, lamp, light, level} = builder;
    box(matte, BRONZE, 0, 1.45, 0, 27.1, 4.68, 18.21);
    box(matte, AMBER, 0, 6.05, 0, 27.1, 4.65, 18.24);
    box(metal, SLATE, 0, 8.44, 0, 27.45, 0.17, 18.53);

    buildElevation(builder, {
        w: 27.11,
        z: 9.16,
        base: 3.98,
        h: 4.28,
        n: 9,
        width: 1.55,
        height: 1.92,
        color: AMBER,
        tile: wallFinish.metal,
        kind: wallStyle.flat,
    });

    box(metal, WHITE, 0, 3.69, 10.02, 27.53, 0.97, 2.31);
    box(metal, SLATE, 0, 4.217, 10.01, 27.65, 0.091, 2.48);
    panel(letters('РАКЕТНО-КОСМИЧЕСКАЯ КОРПОРАЦИЯ'), 0x23_4c_79, -6.79, 3.7, 11.197, 11.94, 0.352);
    panel(letters('ЭНЕРГИЯ'), 0xb7_29_27, 1.07, 3.73, 11.197, 3.32, 0.59);
    panel(letters('ИМЕНИ С. П. КОРОЛЁВА'), 0x23_4c_79, 7.94, 3.7, 11.197, 9.12, 0.37);
    box(metal, 0x26_29_2a, 0, 4.91, 9.37, 3.53, 1.15, 0.33);
    panel(letters('12:45'), 0xff_44_28, 0, 4.92, 9.568, 2.34, 0.71);

    for (const x of [-10.54, -3.49, 3.49, 10.54]) {
        const y = builder.ground(x, 9.34);
        box(glass, 0x58_67_72, x, y + 1.57, 9.16, 2.47, 3.16, 0.108);
        buildRecessedEntry(builder, x, y + 0.07, 9.28, 2.32, 2.39, 0x35_30_2e);
        box(matte, 0x96_92_87, x, y - 0.017, 9.61, 2.77, 0.2, 1.06);
        box(lamp, light(0xff_ef_cc), x, 3.184, 10.46, 1.08, 0.062, 0.32);
    }

    for (const x of [-7, 0, 7]) {
        box(metal, 0x75_61_50, x, 1.74, 9.136, 0.74, 0.51, 0.08);
    }

    level(285);

    for (const x of [-10.54, -7.53, -4.52, -1.51, 1.51, 4.52, 7.53, 10.54]) {
        box(metal, 0xbd_7a_24, x, 6.24, 9.173, 0.026, 4.04, 0.013);
    }

    for (const x of [-12, -6, 0, 6, 12]) {
        box(metal, SLATE, x, 7.8, 9.394, 0.31, 0.13, 0.49);
        box(lamp, light(0xff_ee_ca), x, 7.72, 9.55, 0.29, 0.042, 0.21);
    }

    level();
    addAddressPlate(builder, 'ул. Грабина', '1А', 7.09, 2.56, 9.241);
    buildGrabinaFence(builder);
};

export const buildGrabinaWing = (builder, building) => {
    const {box, matte, metal} = builder;
    const {w, l} = building;
    box(matte, WHITE, 0, 4.87, 0, w, 11.9, l - 0.092);

    for (const turn of [0, Math.PI]) {
        builder.pose(0, 0, 0, turn, () => {
            buildElevation(builder, {
                w,
                z: l / 2,
                base: 0.22,
                h: 3.56,
                rows: 3,
                n: 15,
                color: WHITE,
                tile: wallFinish.render,
                kind: wallStyle.classical,
                width: 1.66,
                height: 1.94,
            });

            for (const y of [0.24, 3.78, 10.65]) {
                box(matte, 0xbb_b9_b0, 0, y, l / 2 + 0.061, w, 0.23, 0.21);
            }
        });
    }

    box(metal, SLATE, 0, 10.99, 0, w + 0.22, 0.24, l + 0.32);
};
