import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../../city/architecture/low-rise-houses.js';
import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';
import {buildResidentialSign} from '../../../../../city/infrastructure/residential-sign.js';
import {buildDiamondGrille} from '../../komitetskaya/brick-stair-house.js';

import {
    courtOrigin,
    bins,
    litterBin,
    getPlayFrame,
    centralFlats,
    zoneSign,
    substation,
} from './court-plan.js';
import {buildCentralPlayground} from './playground.js';
import {buildStarSubstation} from './substation.js';

const {PI} = Math;
const ivory = 0xe7_e5_d6;
const pipe = 0xd4_a3_47;
const frameColor = 0x61_3a_32;
const steel = 0x55_54_56;
const base = 1.048;
const floor = 2.795;

const buildEntrancePlate = (builder, i, x, y, inverted) => {
    const ink = 0x25_3e_61;
    const {box, metal, panel, letters} = builder;
    const text = inverted ? ink : ivory;
    box(metal, text, x, y, 0.169, 0.48, 0.231, 0.036);
    box(metal, inverted ? ivory : ink, x, y, 0.187, 0.458, 0.212, 0.018);
    panel(letters(`Подъезд ${i + 1}`), text, x, y + 0.047, 0.204, 0.381, 0.078);
    panel(letters(`кв. ${20 * i + 1}-${20 * (i + 1)}`), text, x, y - 0.048, 0.204, 0.361, 0.071);
};

const buildSteps = (builder, isHouse5, isHouse9) => {
    const {box, concrete, metal, line} = builder;
    const end = isHouse5 ? 1.713 : 1.291;
    const count = isHouse5 ? 3 : 2;
    const rise = isHouse9 ? 0.144 : 0.128;

    for (let i = 0; i < count; i++) {
        const d = end - i * 0.304;
        box(concrete, 0xa1_98_90, 0, rise * (i + 1) - 0.186, d * 0.5, 1.903, 0.372, d);
    }

    const h = count * rise;

    if (isHouse5 || isHouse9) {
        const x = isHouse5 ? 0.891 : -0.889;
        box(metal, frameColor, x, 0.504, end - 0.126, 0.039, 1.054, 0.039);
        box(metal, frameColor, x, (0.854 + h) * 0.5, 0.672, 0.043, 0.958 + h, 0.044);

        line(
            metal,
            frameColor,
            [
                [x, h + 0.892, 0.016],
                [x, h + 0.892, 0.772],
                [x, 1.006, end - 0.055],
            ],
            0.043,
            0.045,
            7,
        );
    }

    return h;
};

const buildPortal = (builder, id, x, y, i) => {
    const {box, matte, metal, glass, level} = builder;
    const isHouse5 = id === 2397;
    const isHouse9 = id === 2404;
    const enamel = isHouse5 ? 0x8d_3c_30 : 0x9d_30_3c;
    const door = isHouse9 ? 0x76_37_29 : enamel;

    builder.pose(x, y, 0, 0, () => {
        const h = buildSteps(builder, isHouse5, isHouse9);
        const head = isHouse9 ? 3.194 : h + 2.265;
        box(matte, isHouse9 ? 0x73_3d_36 : ivory, 0, head * 0.5, 0.04, 2.374, head, 0.168);

        for (const s of [-1, 1]) {
            buildElevation(builder, {
                x: s * 0.931,
                z: 0.126,
                w: 0.51,
                base: h,
                h: head - h,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: isHouse9 ? 0x88_42_37 : ivory,
            });
        }

        box(metal, 0x42_34_31, 0, h + 1.069, 0.129, 1.431, 2.197, 0.112);
        box(metal, door, 0, h + 1.048, 0.191, 1.363, 2.095, 0.035);
        box(metal, 0x52_2d_29, -0.367, h + 1.062, 0.224, 0.022, 2.094, 0.023);
        const ty = isHouse9 ? head - 0.386 : head + 0.426;
        box(metal, isHouse9 ? ivory : frameColor, 0, ty, 0.105, 1.32, 0.657, 0.13);
        box(glass, 0x3e_48_4b, 0, ty, 0.177, 1.222, 0.552, 0.039);
        box(metal, 0xbe_b9_ac, 0, ty - 0.342, 0.197, 1.399, 0.047, 0.227);

        box(
            builder.concrete,
            isHouse9 ? 0x9c_9b_95 : 0xb1_aa_a5,
            0,
            head,
            0.598,
            2.491,
            0.155,
            1.316,
        );

        box(
            metal,
            isHouse9 ? 0xb6_b1_a2 : 0x73_70_6a,
            0,
            head + 0.091,
            0.633,
            2.54,
            0.069,
            1.353,
            0,
            0.033,
        );

        box(
            builder.lamp,
            builder.light(0xff_ef_d7),
            0.887,
            isHouse9 ? 2.505 : head - 0.214,
            0.223,
            0.318,
            0.118,
            0.145,
        );

        level(146);
        box(metal, steel, -0.472, h + 1.215, 0.24, 0.122, 0.21, 0.066);
        box(metal, 0x74_40_39, -0.251, h + 1.014, 0.263, 0.045, 0.244, 0.092);

        if (isHouse9) {
            box(metal, 0xbd_b6_a4, 0, head + 0.092, 1.285, 2.633, 0.353, 0.059);

            for (let k = -15; k <= 15; k++) {
                box(metal, 0x98_95_8b, k * 0.084, head + 0.093, 1.322, 0.033, 0.356, 0.036);
            }
        }

        if (isHouse5 && (i === 0 || i === 3)) {
            buildEntrancePlate(builder, i, i === 0 ? -0.923 : 0.923, 1.996, true);
        }

        if (isHouse5 || (id === 2396 && i === 3)) {
            const [u, v] = litterBin;
            builder.drum(metal, 0x27_64_48, u, 0.362, v, 0.214, 0.581, 0.186, 9);
            builder.drum(metal, 0x1e_47_32, u, 0.649, v, 0.191, 0.018, 0.193, 9);

            for (const sign of [-1, 1]) {
                box(metal, 0x15_5f_34, u + sign * 0.214, 0.275, v, 0.047, 0.769, 0.063);
            }
        }

        if (isHouse9 && i < 2) {
            buildEntrancePlate(builder, i, i === 0 ? -0.931 : 0.931, 1.991, false);
        }

        level();
    });
};

// вытянутые лестничные окна разделены горизонтальными переплётами
const buildStairWindows = (builder, w, isHouse9) => {
    const {box, metal, glass} = builder;

    for (let j = 0; j < 4; j++) {
        const x = w * (j - 1.5) * 0.25;

        for (let i = 1; i < 5; i++) {
            const y = base + i * floor + 1.133;
            const paint = isHouse9 ? ivory : frameColor;
            box(metal, paint, x, y, 0.068, 1.337, 2.205, 0.08);
            box(glass, 0x49_55_5d, x, y, 0.115, 1.232, 2.084, 0.033);

            for (let k = -1; k <= 1; k++) {
                box(metal, paint, x, y + k * 0.521, 0.144, 1.268, 0.065, 0.035);
            }

            box(builder.concrete, 0x9e_95_89, x, y + 1.19, 0.084, 1.792, 0.175, 0.146);
        }

        if (isHouse9) {
            for (const sign of [-1, 1]) {
                buildDiamondGrille(builder, x + (sign * w) / 28, base + 1.537);
            }
        }
    }
};

const buildGasLine = (builder, w, d) => {
    const {box, metal, line} = builder;
    const y = 3.149;

    builder.pose(0, 0, d * 0.5, 0, () => {
        let u = -w * 0.5 - 0.231;

        for (let i = 0; i < 4; i++) {
            const x = w * (i - 1.5) * 0.25;
            const v = x - 1.48;
            box(metal, pipe, (u + v) * 0.5, y, 0.239, v - u, 0.079, 0.077);

            line(
                metal,
                pipe,
                [
                    [v, y, 0.239],
                    [v, 5.63, 0.239],
                    [x + 1.48, 5.63, 0.239],
                    [x + 1.48, y, 0.239],
                ],
                0.072,
                0.072,
                8,
            );

            line(
                metal,
                pipe,
                [
                    [x + 1.479, y, 0.239],
                    [x + 1.479, 0.96, 0.239],
                    [x + 1.664, 0.818, 0.239],
                    [x + 1.837, 0.935, 0.239],
                    [x + 1.837, 2.81, 0.239],
                    [x + 1.837, 2.81, -0.038],
                ],
                0.054,
                0.054,
                8,
            );

            u = x + 1.48;
        }

        box(metal, pipe, (u + w * 0.5 + 0.231) * 0.5, y, 0.239, w * 0.5 + 0.231 - u, 0.079, 0.077);
    });

    for (const dir of [-1, 1]) {
        box(metal, pipe, dir * (w * 0.5 + 0.231), y, 0, 0.078, 0.079, d + 0.519);
    }

    box(metal, pipe, 0, y, -d * 0.5 - 0.237, w + 0.5, 0.079, 0.077);
};

const buildCourtyardFlat = (builder, building) => {
    const {id, w, l} = building;
    const isHouse9 = id === 2404;
    const isHouse5 = id === 2397;
    const brick = isHouse5 ? 0xc7_b1_92 : 0xbc_a8_89;
    const color = isHouse9 ? 0xb9_a8_92 : brick;

    const rearBalcony = isHouse5 ? 5 : 1;

    const shutters = isHouse9
        ? [
              [0, 1, 3, 1],
              [0, 2, 1, 0],
              [0, 0, 2, 0],
              [3, 2, 1, 0],
          ]
        : [
              [0, 0, 3, 0],
              [0, 1, 2, 3],
              [0, 2, 0, 1],
              [2, 0, 2, 0],
          ];

    buildLowRiseHouse(builder, building, {
        sections: 4,
        base,
        h: floor,
        cornice: 0.408,
        wallSign: false,
        color,
        liner: isHouse9 ? 0x92_48_44 : 0x9e_45_4f,
        brick: wallFinish.silicate,
        fronts: [1, 4],
        backs: isHouse9 ? [1, 5] : [rearBalcony],
        shutters,
        roof: {
            lift: 1.393,
            hip: 6.602,
            tint: isHouse5 ? 0x7d_7e_79 : 0x78_79_7a,
            guards: false,
            flues: 5,
            flue: 0x99_5d_45,
        },
        portal: (p, x, y, i) => buildPortal(p, id, x, y, i),
    });

    builder.pose(0, 0, l * 0.5, 0, () => {
        builder.level(268);
        buildStairWindows(builder, w, isHouse9);
        builder.level();
    });

    if (isHouse9) {
        buildGasLine(builder, w, l);
    }

    if (id === 2396) {
        builder.pose(-w * 0.5 + 0.849, 3.271, -l * 0.5, PI, () => {
            builder.level(154);
            builder.box(builder.metal, 0xd3_cf_c5, 0, 0, 0.066, 0.483, 0.371, 0.095);
            builder.panel(builder.letters('7'), 0x37_36_3c, 0, 0, 0.128, 0.21, 0.286);
            builder.level();
        });
    }
};

export const registerCentralCourts = (block, site, frame) => {
    for (const id of centralFlats) {
        block(id, buildCourtyardFlat, 0, 1275);
    }

    const plot = frame(...courtOrigin);
    site(frame(...plot.at(...bins), plot.a + PI * 0.5), buildYardBins, 368, 6);
    site(frame(...plot.at(...zoneSign), plot.a), buildResidentialSign, 289, 3);
    site(frame(...substation), buildStarSubstation, 547, 9);
    site(getPlayFrame(frame), buildCentralPlayground, 394, 16);
};
