import {stores} from '../shops/catalog.js';

import {buildShowcaseBay, buildServiceRoof} from './shopfronts/buildings.js';
import {buildStoop} from './shopfronts/fixtures.js';

const white = 0xe7_e6_df;

// светящийся карман для банкомата и рельефная клавиатура под стеклом
export const buildCashPoint = (builder, x, z, y, color = 0x18_74_56, integrated = false) => {
    const {box, metal, lamp, light} = builder;

    if (!integrated) {
        box(metal, 0x93_95_94, x, y + 0.971, z - 0.146, 1.129, 1.959, 0.799);
    }

    box(metal, color, x, y + 0.995, z + 0.138, 0.982, 1.977, 0.331);
    box(metal, 0x1d_28_2c, x, y + 1.245, z + 0.325, 0.821, 1.057, 0.069);
    box(metal, 0x65_6e_72, x, y + 1.359, z + 0.376, 0.62, 0.538, 0.101, 0, -0.074);
    box(lamp, light(0x5b_ae_a5, 0.731), x, y + 1.367, z + 0.437, 0.556, 0.416, 0.021, 0, -0.074);
    box(metal, white, x, y + 0.86, z + 0.401, 0.82, 0.078, 0.297, 0, -0.115);
    builder.level(91);

    for (let i = 0; i < 3; i++) {
        box(
            lamp,
            light(0xef_f4_d9, 0.62),
            x - 0.09,
            y + 1.269 + i * 0.082,
            z + 0.455,
            0.268,
            0.035,
            0.012,
        );
    }

    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
            box(
                metal,
                i === 3 ? 0x29_85_5f : 0x58_5f_5e,
                x + (i - 1.6) * 0.059,
                y + 0.897 + 0.008 * j,
                z + 0.516 - 0.064 * j,
                0.048,
                0.035,
                0.044,
                0,
                -0.086,
            );
        }
    }

    box(metal, 0x24_2b_2a, x, y + 0.549, z + 0.321, 0.423, 0.064, 0.088);
    box(lamp, light(0x94_dd_61), x + 0.245, y + 1.037, z + 0.368, 0.159, 0.05, 0.083);
    builder.level();
};

export const ramp = (builder, x, z, y, length, side = 1, frame = 0x99_9b_98) => {
    const {metal, rod, box} = builder;

    const run = Math.hypot(y + 0.031, length),
        slope = Math.atan2(y + 0.031, length);

    const u = x + side * length;

    box(
        builder.granite,
        0xb7_b5_af,
        (x + u) * 0.5,
        y * 0.5 - 0.135,
        z,
        run,
        0.231,
        1.4,
        0,
        0,
        -side * slope,
    );

    for (const s of [-1, 1]) {
        const v = z + s * 0.684;

        for (const high of [0.543, 0.921]) {
            rod(metal, frame, [x, y + high, v], [u, high - 0.026, v], 0.055, 0.052, 6);
        }

        const n = Math.max(2, Math.round(length / 1.94));

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                frame,
                x + (side * length * i) / n,
                y * (1 - i / n) + 0.397,
                v,
                0.052,
                1.071,
                0.054,
            );
        }
    }
};

export const buildBankDoor = (builder, x, z, w, y, sign, index, key, options = {}) => {
    const {frame = 0x60_66_66, height = 3.12, steps = 3, cover = true} = options;

    const n = Math.max(4, Math.round(w / 1.143)),
        pos = Math.floor((n - 2) * 0.5);

    buildShowcaseBay(builder, x, z, w, y, 6, n, pos, frame, height, 2);
    sign(index, x, y + height + 0.634, z + 0.244, w + 0.064, 1.025);
    const {color} = stores[key];
    const u = x + w * 0.5 - 0.732;

    let bankColor;

    if (key === 'sber') {
        bankColor = 0x13_73_4b;
    } else {
        bankColor = key === 'alfa' ? 0xd6_24_26 : color;
    }

    buildCashPoint(builder, u, z + 0.222, y, bankColor);

    buildStoop(builder, x, z + 0.126, w + 0.197, y, steps, 0.147, 1.234, true);

    if (cover) {
        buildServiceRoof(builder, x, y + height + 0.043, z + 0.117, w + 0.208, 4);
    }

    builder.box(
        builder.metal,
        0x46_50_59,
        x - w * 0.5 + 0.5,
        y + 1.625,
        z + 0.178,
        0.537,
        0.722,
        0.079,
    );

    builder.panel(
        builder.letters('24'),
        builder.light(0xff_e6_ad),
        x - w * 0.5 + 0.498,
        y + 1.721,
        z + 0.229,
        0.361,
        0.293,
    );

    for (let i = 0; i < 3; i++) {
        builder.box(
            builder.metal,
            white,
            x - w * 0.5 + 0.5,
            y + 1.417 + i * 0.048,
            z + 0.239,
            0.382,
            0.023,
            0.013,
        );
    }
};
