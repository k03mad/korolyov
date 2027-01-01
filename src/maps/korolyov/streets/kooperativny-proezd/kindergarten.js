import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const sides = [-1, 1];
const yellow = 0xf5_c7_21;
const cream = 0xff_f7_ca;
const iron = 0x63_42_36;
const chocolate = 0x3e_32_2c;
const chalk = 0xef_ee_e7;
const steel = 0xba_b9_b3;
const base = 0.921;

const buildEscape = (builder, y) => {
    const {box, metal, rod, level} = builder;
    const h = 4.552;
    const rise = (h - y) / 23;
    box(metal, yellow, 3.019, h + 1.156, 0.158, 1.713, 2.597, 0.154);
    box(metal, chalk, 3.019, h + 1.073, 0.245, 1.211, 2.244, 0.063);
    box(metal, chocolate, 3.019, h + 1.049, 0.284, 1.084, 2.151, 0.049);
    box(metal, iron, 3.021, h - 0.089, 0.774, 1.951, 0.174, 1.399);

    for (let i = 0; i < 23; i++) {
        box(metal, iron, 1.949 - i * 0.201, h - (1 + i) * rise - 0.027, 0.791, 0.222, 0.053, 1.175);
    }

    for (const z of [0.19, 1.403]) {
        rod(metal, iron, [-2.664, y - 0.144, z], [2.116, h - 0.145, z], 0.112, 0.112, 6);

        for (const v of [0.462, 0.962]) {
            rod(metal, iron, [-2.614, y + v, z], [2.08, h + v, z], 0.033, 0.033, 5);
            rod(metal, iron, [2.08, h + v, z], [3.951, h + v, z], 0.035);
        }

        for (let i = 0; i <= 6; i++) {
            const t = i / 6;
            box(metal, iron, 2.065 - 4.684 * t, h + (y - h) * t + 0.398, z, 0.039, 1.128, 0.041);
        }

        box(metal, iron, 3.933, h + 0.456, z, 0.049, 1.039, 0.047);
    }

    level(178);
    box(metal, iron, 3.937, h + 0.951, 0.802, 0.049, 0.045, 1.243);
    box(metal, steel, 2.602, h + 1.129, 0.33, 0.061, 0.18, 0.089);
    level();
};

const buildDoor = (builder, x, y, w) => {
    const {box, matte, glass, metal, concrete, level} = builder;
    const step = y + 0.216;
    box(concrete, 0x93_8f_81, x, y + 0.032, 0.823, w, 0.402, 1.676);
    box(metal, yellow, x, step + 1.251, 0.154, 2.121, 2.644, 0.164);
    box(metal, iron, x, step + 1.106, 0.249, 1.825, 2.239, 0.061);

    for (const s of sides) {
        box(metal, 0x3a_3a_37, x + 0.414 * s, step + 1.122, 0.309, 0.79, 2.132, 0.089);
        box(metal, steel, x + 0.136 * s, step + 1.172, 0.394, 0.054, 0.271, 0.091);
        box(metal, 0x9f_51_39, x + s * (w / 2 - 0.238), step + 1.523, 1.345, 0.096, 3.069, 0.092);
    }

    box(metal, 0x91_74_49, x, step + 3.161, 0.902, w + 0.186, 0.184, 2.057, 0, 0.105);
    box(matte, yellow, x, step + 3.046, 1.902, w + 0.212, 0.137, 0.067);
    box(metal, chalk, x, 5.361, 0.143, 1.974, 3.538, 0.191);
    box(glass, 0x58_65_60, x, 5.367, 0.252, 1.858, 3.396, 0.052);
    box(metal, chalk, x, 5.355, 0.293, 0.056, 3.382, 0.059);
    level(159);

    for (let i = -6; i <= 6; i++) {
        box(metal, steel, x + i * 0.145, 5.354, 0.336, 0.021, 3.428, 0.026);
    }

    for (const h of [3.844, 4.487, 5.491, 6.531, 7.043]) {
        box(metal, steel, x, h, 0.339, 1.978, 0.039, 0.058);
    }

    for (let i = 0; i < 11; i++) {
        box(
            matte,
            i % 2 ? 0xa9_64_47 : 0xe9_b1_55,
            x + (i - 5) * 0.244,
            step + 2.876,
            1.911,
            0.162,
            0.131,
            0.027,
        );
    }

    box(builder.lamp, builder.light(0xff_e8_b6), x, step + 2.963, 1.036, 0.437, 0.051, 0.16);
    level();
};

const buildSiding = (builder, i, w, y) => {
    const {box, metal, matte} = builder;
    const wing = i === 3 || i === 7;
    const entry = i === 5;
    const rear = i === 11;
    const count = Math.floor(w / 2.917);
    const top = wing ? 8.929 : 8.231;

    const face = {
        tile: wallFinish.siding,
        kind: wallStyle.transom,
        h: 3.343,
        base,
        rows: 2,
        color: cream,
        width: 1.817,
        height: 1.783,
        z: 0.065,
        seed: 0.782 + i * 0.561,
    };

    if (entry) {
        buildElevation(builder, {...face, w: 16.361, n: 6});

        for (const s of sides) {
            buildElevation(builder, {
                ...face,
                x: s * (4.047 + w / 4),
                w: w / 2 - 8.074,
                n: 1,
                width: 0,
            });

            buildDoor(builder, s * 10.711, y, 3.349);
        }
    } else {
        buildElevation(builder, {
            ...face,
            w,
            n: Math.max(1, count),
            width: wing || w < 5 ? 0 : 1.863,
        });
    }

    box(matte, 0x93_51_3b, 0, (base + y - 0.614) / 2, 0.024, w + 0.037, base - y + 0.615, 0.121);
    box(metal, 0xae_92_79, 0, base, 0.093, w + 0.088, 0.088, 0.186);
    box(matte, cream, 0, (7.589 + top) / 2, -0.032, w + 0.047, top - 7.587, 0.178);
    box(metal, steel, 0, top, 0.166, w + 0.276, 0.108, 0.428);

    for (const [h, b] of [
        [1.274, 0.288],
        [4.245, 0.321],
        [top - 0.377, 0.686],
    ]) {
        box(matte, yellow, 0, h, 0.128, w + 0.084, b, 0.067);
    }

    for (let u = -w / 2; u < w / 2; u += 6.061) {
        box(metal, chalk, u, 4.499, 0.111, 0.063, top - 0.979, 0.112);
    }

    if (wing) {
        // верх обеих глухих стен выступает над общей кровлей
        box(matte, cream, 0, 8.408, -4.854, w - 0.091, 0.887, 9.662);
        box(metal, 0x5d_5d_56, 0, 8.868, -4.854, w + 0.078, 0.143, 9.873);
        box(matte, cream, 0, 4.264, 0.076, w, 6.628, 0.043);
        builder.level(113);

        for (let h = 1.124; h < 8.211; h += 0.232) {
            box(matte, 0xca_bb_96, 0, h, 0.103, w, 0.018, 0.017);
        }

        builder.level();
    }

    if (i === 7) {
        buildEscape(builder, y);
    }

    if (rear) {
        buildDoor(builder, -9.443, y, 3.911);
    }

    if ([0, 5, 7, 8, 11].includes(i)) {
        buildRainPipe(builder, -w * 0.5 + 0.263, 8.118, 0.217, 0.377);
    }
};

export const buildKooperativnayaKindergarten = (builder, building) => {
    const {box, metal, matte} = builder;
    tracedWalls(builder, building, 8.198, cream, (i, w, y) => buildSiding(builder, i, w, y), steel);

    for (const x of [-8.368, -1.685, 4.647, 8.916]) {
        box(matte, 0x93_8c_78, x, 8.438, -5.932, 1.309, 0.671, 1.087);
        box(metal, 0x68_6b_67, x, 8.821, -5.932, 1.571, 0.097, 1.334);
    }
};
