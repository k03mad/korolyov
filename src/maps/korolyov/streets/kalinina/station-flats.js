import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildOuterLadder} from '../../buildings/facades/civic-facades.js';

import {buildClothingShop} from './clothing-shop.js';

const {PI} = Math;
const frameColor = 0xe4_e3_d8;
const pipe = 0xd8_a2_3e;
const dark = 0x4a_44_42;

// между дверью и окном лестничной клетки — короткая плита на белых кирпичных простенках
const buildStationEntrance = (builder, x, y, number, isAnnex) => {
    const {box, metal, matte, glass, level, rod} = builder;

    builder.pose(x, y, 0, 0, () => {
        const enamel = isAnnex ? 0x94_35_33 : 0x4a_32_30;
        box(matte, dark, 0, 1.115, 0.046, 2.388, 2.459, 0.146);
        box(metal, enamel, 0, 1.225, 0.138, 1.247, 2.147, 0.071);
        box(metal, dark, -0.377, 1.214, 0.185, 0.021, 2.092, 0.028);

        for (const s of [-1, 1]) {
            box(matte, frameColor, s * 0.917, 1.405, 0.128, 0.558, 1.851, 0.236);

            buildElevation(builder, {
                x: s * 0.917,
                z: 0.25,
                w: 0.559,
                base: 0.478,
                h: 1.858,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: frameColor,
            });
        }

        box(builder.concrete, 0xa0_9d_96, 0, 0.03, 0.445, 1.758, 0.39, 0.967);
        box(builder.concrete, 0x89_85_82, 0, -0.061, 1.055, 1.829, 0.322, 0.35);
        box(builder.concrete, 0xb7_b5_ad, 0, 2.418, 0.648, 2.563, 0.163, 1.43);
        box(metal, 0x7b_7d_79, 0, 2.525, 0.676, 2.587, 0.075, 1.46, 0, 0.048);
        box(metal, frameColor, 0, 2.963, 0.057, 1.235, 0.776, 0.085);
        box(glass, 0x3e_48_49, 0, 2.97, 0.108, 1.151, 0.68, 0.039);
        box(builder.lamp, builder.light(0xff_f4_d9), 0.77, 2.319, 0.428, 0.442, 0.06, 0.142);
        level(133);
        box(metal, 0xb6_b4_aa, -0.211, 1.13, 0.221, 0.035, 0.267, 0.083);
        box(metal, dark, -0.494, 1.281, 0.218, 0.15, 0.25, 0.041);
        const xPlate = isAnnex ? 0.921 : -0.921;
        box(metal, isAnnex ? frameColor : 0x22_3b_62, xPlate, 2.016, 0.26, 0.458, 0.171, 0.035);

        builder.panel(
            builder.letters(`Подъезд №${number}`),
            isAnnex ? dark : frameColor,
            xPlate,
            2.016,
            0.281,
            0.415,
            0.098,
        );

        if (isAnnex) {
            box(matte, 0xe1_dd_d5, 0.014, 1.663, 0.186, 0.381, 0.264, 0.017);

            for (let j = 0; j < 4; j++) {
                box(matte, 0x9f_ad_95, 0.014, 1.721 - j * 0.046, 0.201, 0.329, 0.017, 0.016);
            }
        }

        if (number === 4) {
            builder.line(
                metal,
                pipe,
                [
                    [0.942, -0.15, 0.412],
                    [0.942, 0.844, 0.412],
                    [1.339, 0.844, 0.412],
                    [1.339, 3.719, 0.412],
                ],
                0.072,
                0.072,
                8,
            );

            rod(metal, dark, [1.339, 1.087, 0.41], [1.339, 1.339, 0.41], 0.117, 0.117, 8);
        }

        level();
    });
};

const buildEndWall = (builder, building, side, w, base, top) => {
    const isShop = building.id === 2399;
    const end = isShop ? side === -1 : side === 1;
    const color = isShop ? 0xcb_b2_8c : 0xc2_af_96;

    const wall = {
        w,
        base,
        h: 2.808,
        rows: 5,
        seed: building.seed + side * 0.193,
        tile: wallFinish.silicate,
        color,
    };

    if (isShop && end) {
        buildElevation(builder, {...wall, rows: 4, base: base + wall.h, n: 2, width: 1.161});

        buildElevation(builder, {
            ...wall,
            rows: 1,
            width: 0,
            color: 0xe6_e3_dc,
            tile: wallFinish.whiteBrick,
        });

        buildClothingShop(builder, builder.ground(-building.w * 0.5 - 3.902, 0.732));
    } else {
        buildElevation(builder, {...wall, n: end ? 1 : 2, width: end ? 0 : 1.226});

        if (side === 1) {
            buildOuterLadder(builder, isShop ? 1.061 : -1.392, 0.079, top);

            if (isShop) {
                builder.box(
                    builder.metal,
                    0x9a_45_43,
                    -w * 0.5 + 0.187,
                    top * 0.5,
                    0.108,
                    0.107,
                    top,
                    0.114,
                );
            }
        }
    }

    const cornice = base + wall.h * wall.rows;

    buildElevation(builder, {
        w,
        base: cornice,
        h: top - cornice,
        width: 0,
        tile: wallFinish.silicate,
        color,
    });

    return true;
};

export const buildStationFlats = (builder, building) => {
    const isAnnex = building.id === 2406;

    const base = 0.863,
        h = 2.808;

    buildLowRiseHouse(builder, building, {
        sections: isAnnex ? 3 : 4,
        base,
        h,
        cornice: 0.429,
        wallSign: false,
        color: isAnnex ? 0xc2_af_96 : 0xcb_b2_8c,
        brick: wallFinish.silicate,
        liner: 0x90_49_49,
        fronts: [1, 4],
        backs: [1, 5],
        shutters: isAnnex
            ? [
                  [3, 0, 1, 0],
                  [0, 2, 0, 0],
                  [0, 0, 3, 1],
              ]
            : [
                  [0, 1, 3, 0],
                  [0, 2, 1, 0],
                  [1, 0, 3, 0],
                  [1, 0, 1, 0],
              ],
        paintedRails: isAnnex ? undefined : [0x88_94_9a, 0x9e_a9_ab, 0x75_86_8e, 0x87_77_61],
        portal: (b, x, y, i) => buildStationEntrance(b, x, y, isAnnex ? i + 1 : 4 - i, isAnnex),
        endWall: (b, side, w, y, top) => buildEndWall(b, building, side, w, y, top),
        roof: {hip: isAnnex ? 6.81 : 5.72, lift: 1.128, tint: 0x77_79_78, flues: isAnnex ? 4 : 5},
    });

    const d = building.l * 0.5,
        w = building.w * 0.5;

    for (const side of [-1, 1]) {
        builder.pose(0, 0, d * side, side === 1 ? 0 : PI, () => {
            if (isAnnex && side === -1) {
                addAddressPlate(builder, building.street, building.number, -w + 1.597, 2.642);
            }

            builder.box(builder.metal, pipe, 0, 3.722, 0.273, 2 * w + 0.582, 0.072, 0.077);
            builder.level(165);

            for (let u = -w + 0.474; u < w; u += 4.111) {
                builder.box(builder.metal, dark, u, 3.723, 0.141, 0.032, 0.036, 0.31);
            }

            builder.level();
        });

        builder.pose(w * side, 0, 0, -side * PI * 0.5, () => {
            builder.box(builder.metal, pipe, 0, 3.722, 0.275, 2 * d + 0.532, 0.072, 0.078);
        });
    }
};
