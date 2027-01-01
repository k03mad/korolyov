import {createLetterAtlas} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildMagazineRack} from '../../../../../city/shops/magazine-rack.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

import {floristRow, localPress, motorPool, gates, bankDisplay} from './bank-plan.js';

const {PI} = Math;
const cream = 0xee_e9_d9;
const steel = 0x87_8d_91;
const white = 0xf6_f5_ea;
const iron = 0x3a_3b_3e;
const red = 0xb0_36_31;
const chrome = 0xb7_b9_b7;
const asphalt = 0x28_27_2a;
const sides = [-1, 1];

const stand = builder => {
    const {box, metal, matte} = builder;

    const strip = buildStoreStrips(builder, 'station-pedant', [
        ['Pedant.ru', '104070', 'ffffff', 'РЕМОНТ СМАРТФОНОВ'],
    ]);

    box(matte, 0x93_90_90, 0, 1.603, 0, 9.583, 3.353, 3.94);
    box(metal, 0x53_4c_50, 0, 3.362, 0, 9.764, 0.14, 4.199);
    box(metal, steel, 0, 3.468, 0, 9.905, 0.119, 4.309);
    box(metal, iron, 2.988, 1.646, 2.007, 3.584, 3.386, 0.119);

    buildShopBay(builder, 2.166, 2.066, 1.25, 0.085, 2.531, {
        n: 1,
        door: 0,
        sill: 0.092,
        id: 7,
        frame: asphalt,
    });

    buildShopBay(builder, -0.709, 2.041, 3.488, 0.096, 2.622, {
        n: 3,
        door: 1,
        sill: 0.184,
        id: 10,
        frame: white,
    });

    buildShopBay(builder, -3.572, 2.035, 2.12, 0.088, 2.674, {
        n: 2,
        door: 0,
        sill: 0.136,
        id: 7,
        frame: 0x5c_4b_38,
    });

    box(metal, 0x42_1f_49, 3.795, 1.342, 2.092, 1.866, 2.557, 0.086);

    for (let i = 0; i < 13; i++) {
        const a = 0.621 * i;

        builder.orb(
            matte,
            i % 2 ? 0x60_36_61 : 0x77_4e_7d,
            3.668 + 0.428 * Math.sin(a),
            0.412 + 0.141 * i,
            2.138,
            0.513,
            0.368,
            0.032,
            8,
        );
    }

    box(metal, asphalt, 2.953, 3.041, 2.094, 3.876, 0.676, 0.142);
    builder.panel(builder.letters('HOT SMOKE'), white, 2.821, 3.071, 2.191, 3.25, 0.435);
    builder.panel(builder.letters('HOT'), 0xeb_84_ad, 3.795, 1.54, 2.19, 1.112, 0.317);
    builder.panel(builder.letters('SMOKE'), 0xc4_9c_c7, 3.782, 1.221, 2.187, 1.369, 0.305);

    builder.panel(
        createLetterAtlas(builder, 'station-flowers', 'Цветы', 'italic 900 126px Georgia'),
        red,
        -0.687,
        3.058,
        2.069,
        2.671,
        0.529,
    );

    strip(0, -3.61, 3.001, 2.073, 2.198, 0.596);

    builder.pose(-4.82, 0, 0, PI * 0.5, () => {
        buildShopBay(builder, 0.211, 0.065, 3.373, 0.081, 2.623, {
            n: 3,
            id: 3,
            sill: 0.431,
            frame: iron,
        });

        strip(0, 0.026, 3.013, 0.152, 3.884, 0.623);
        box(metal, 0x35_45_8b, 0.162, 2.369, 0.387, 3.654, 0.109, 1.041, 0, 0.431);
    });

    for (const x of [-1.987, 0.507]) {
        buildShowcase(builder, 15, x, 1.352, 2.165, 0.778, 1.977);
        box(matte, 0x63_50_42, x, 0.237, 2.211, 0.787, 0.572, 0.42);

        for (let j = 0; j < 9; j++) {
            const u = x - 0.32 + j * 0.081;

            builder.orb(
                matte,
                0x45_72_3b,
                u,
                0.558 + 0.107 * Math.sin(j),
                2.212,
                0.181,
                0.227,
                0.157,
                5,
            );

            builder.orb(
                matte,
                [0xd3_44_59, 0xff_d7_5d, 0xf5_e3_d3][j % 3],
                u,
                0.739 + 0.107 * Math.sin(j),
                2.226,
                0.114,
                0.091,
                0.102,
                5,
            );
        }
    }
};

// the newspaper kiosk has a continuous strip of windows round two chamfered corners
const press = builder => {
    const {box, metal, pose} = builder;
    box(metal, steel, 0, 1.271, -0.216, 4.745, 2.668, 1.932);
    box(metal, steel, 0, 1.271, 0.961, 3.773, 2.668, 0.426);
    box(metal, chrome, 0, 2.656, 0, 4.876, 0.16, 2.561);
    box(metal, steel, 0, 3.049, 0, 5.047, 0.095, 2.742);

    const pane = (x, width, offset, isCounter = false) => {
        box(metal, iron, x, 1.351, 0, width, 2.114, 0.076);
        buildMagazineRack(builder, x, 0.744, 0.049, width - 0.042, 0.804, offset);
        buildMagazineRack(builder, x, 2.075, 0.049, width - 0.042, 0.547, offset);

        if (isCounter) {
            box(metal, chrome, x, 1.203, 0.143, width + 0.069, 0.051, 0.318);
        } else {
            box(builder.glass, 0x47_50_57, x, 1.476, 0.049, width, 0.609, 0.019);
        }

        for (const y of [0.328, 1.158, 1.786, 2.346]) {
            box(metal, chrome, x, y, 0.063, width, 0.035, 0.037);
        }

        box(metal, white, x - width * 0.5, 1.329, 0.066, 0.044, 2.087, 0.046);
    };

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.944;
        pose(x, 0, 1.182, 0, () => pane(0, 0.944, 2 * i, i === 1));
    }

    for (const side of sides) {
        pose(side * 2.131, 0, 0.961, (-side * PI) / 4, () => {
            box(metal, steel, 0, 1.27, -0.115, 0.677, 2.622, 0.232);
            pane(0, 0.67, side > 0 ? 8 : 1);
        });

        pose(side * 2.369, 0, -0.211, (-side * PI) / 2, () => {
            pane(-0.445, 0.894, 4);
            pane(0.445, 0.894, 0);
        });

        for (const [x, z, w, a] of [
            [0, 1.316 * side, 5.026, side > 0 ? 0 : PI],
            [2.465 * side, 0, 2.641, (-side * PI) / 2],
        ]) {
            pose(x, 2.851, z, a, () => {
                box(metal, cream, 0, 0, 0, w, 0.435, 0.11, 0, 0.243);
                box(metal, red, 0, 0, 0.061, w - 0.12, 0.307, 0.025, 0, 0.243);

                for (const u of [-0.281, 0.281]) {
                    box(metal, chrome, w * u, 0, 0.082, 0.046, 0.355, 0.024, 0, 0.243);
                }
            });
        }
    }
};

const buildStreetDisplay = builder => {
    const {box, metal} = builder;
    box(metal, steel, 0, 2.964, 0, 0.344, 6.097, 0.421);
    box(metal, iron, 0, 5.674, 0, 6.018, 3.012, 0.294);

    for (const side of sides) {
        box(builder.matte, 0x24_25_2e, 0, 5.674, 0.154 * side, 5.897, 2.895, 0.027);
    }
};

const screen = (y, w, z) => [
    [-w, y, z - 0.076],
    [-w * 0.789, y, z - 0.038],
    [0, y, z],
    [w * 0.789, y, z - 0.038],
    [w, y, z - 0.076],
];

const shell = (y, w, front, tail = -2.87, r = 0.18) => [
    [-w + r, y, front - 0.041],
    [-w * 0.57, y, front - 0.011],
    [0, y, front],
    [w * 0.57, y, front - 0.011],
    [w - r, y, front - 0.041],
    [w - 0.041, y, front - r * 0.592],
    [w, y, front - r - 0.077],
    [w, y, tail + r],
    [w - 0.045, y, tail + 0.046],
    [w - r, y, tail],
    [-w + r, y, tail],
    [-w + 0.044, y, tail + 0.046],
    [-w, y, tail + r],
    [-w, y, front - r - 0.077],
    [-w + 0.041, y, front - r * 0.592],
    [-w + r, y, front - 0.041],
];

// cross sections narrow behind the windshield and curve around the mirrors
const yellowVan = (builder, i) => {
    const {box, metal, glass, matte, skin} = builder;

    const paint = [
        0xda_c9_8b, 0xe2_ce_8a, 0xee_d5_88, 0xdd_c8_88, 0xe4_cc_85, 0xca_cb_c6, 0xe8_ce_83,
    ][i];

    const trim = 0x32_35_35;
    const rubber = 0x26_25_28;
    const tint = 0x34_43_4b;

    box(matte, rubber, 0, 0.465, -0.054, 1.799, 0.289, 5.483);

    skin(metal, paint, [
        shell(0.539, 0.961, 2.833),
        shell(0.786, 1.003, 2.889),
        shell(1.194, 1.015, 2.821),
        shell(1.382, 1.003, 2.363),
        shell(2.218, 0.976, 1.887),
        shell(2.457, 0.951, 1.809),
        shell(2.538, 0.902, 1.665, -2.801),
        shell(2.569, 0.811, 1.532, -2.72),
    ]);

    box(metal, paint, 0, 2.534, -0.621, 1.557, 0.079, 4.217);

    skin(matte, trim, [screen(1.364, 0.964, 2.507), screen(2.222, 0.879, 2.024)]);
    skin(glass, tint, [screen(1.427, 0.914, 2.482), screen(2.145, 0.855, 2.074)]);

    skin(matte, rubber, [
        shell(0.437, 1.017, 2.877, -2.923),
        shell(0.617, 1.054, 2.971, -2.938),
        shell(0.79, 1.039, 2.946, -2.921),
    ]);

    box(metal, trim, 0, 0.979, 2.868, 1.066, 0.432, 0.093, 0, -0.153);
    box(metal, asphalt, 0, 0.605, 2.958, 1.228, 0.299, 0.083);
    box(metal, 0x31_5e_37, 0, 1.541, -2.89, 1.956, 0.172, 0.037);

    for (const s of sides) {
        const lens = s * 0.762;
        box(glass, 0xc4_d1_d6, lens, 1.017, 2.841, 0.418, 0.26, 0.132, s * 0.147, -0.163);
        box(metal, white, lens, 1.013, 2.903, 0.342, 0.166, 0.049, s * 0.147, -0.151);
        box(metal, 0xed_9b_33, s * 0.935, 0.954, 2.887, 0.063, 0.176, 0.052, s * 0.154, -0.148);
        box(glass, 0x92_9d_9e, s * 0.752, 0.631, 2.937, 0.192, 0.088, 0.053);
        box(metal, red, 0.882 * s, 1.081, -2.893, 0.127, 0.586, 0.071);
        box(metal, 0x31_5e_37, 1.017 * s, 1.536, -1.288, 0.031, 0.176, 3.126);
        box(metal, trim, s * 1.011, 0.922, -0.356, 0.066, 0.076, 4.967);

        builder.pose(s * 1.031, 0, 0, -s * PI * 0.5, () => {
            const window = (x, y) => [-x * s, y, 0.005];
            const lower = [window(0.617, 1.47), window(1.472, 1.463), window(2.137, 1.494)];
            const top = [window(0.615, 2.15), window(1.661, 2.15), window(1.794, 2.087)];
            skin(glass, tint, [lower, top], s > 0);

            builder.line(matte, trim, [...lower, top[2], top[1], top[0], lower[0]], 0.049, 0.057);

            builder.panel(
                builder.letters('СБЕР'),
                0x23_47_2e,
                1.435 * s,
                1.931,
                0.033,
                1.181,
                0.296,
            );

            box(metal, trim, -0.797 * s, 1.281, 0.038, 0.199, 0.065, 0.044);
            box(metal, trim, -0.169 * s, 1.258, 0.038, 0.207, 0.064, 0.043);
        });

        for (const z of [-1.884, 1.777]) {
            const disc = (color, x, w, r) =>
                builder.rod(matte, color, [(x - w) * s, 0.393, z], [x * s, 0.393, z], r, r, 16);

            disc(rubber, 1.091, 0.251, 0.779);
            disc(steel, 1.109, 0.05, 0.472);
            disc(iron, 1.12, 0.025, 0.366);
            disc(chrome, 1.129, 0.032, 0.205);

            const curve = Array.from({length: 13}, (_, j) => [
                s * 1.089,
                0.394 + 0.476 * Math.sin((PI * j) / 12),
                z + 0.473 * Math.cos((PI * j) / 12),
            ]);

            builder.line(matte, rubber, curve, 0.097, 0.097);

            builder.line(
                metal,
                paint,
                curve.map(([x, y, d]) => [x, y + 0.067, d]),
                0.049,
                0.105,
            );
        }

        for (const y of [1.451, 1.586]) {
            builder.rod(metal, trim, [s * 1.009, y, 1.859], [1.217 * s, y + 0.047, 1.912], 0.055);
        }

        box(matte, asphalt, 1.21 * s, 1.634, 1.919, 0.18, 0.377, 0.173, s * 0.218);
        box(metal, 0x60_70_79, s * 1.225, 1.688, 1.829, 0.134, 0.211, 0.024, s * 0.218);
    }

    builder.panel(builder.shadow, 0x0d_0e_0e, 0, 0.023, 0, 4.733, 8.831, 0, -PI * 0.5);
    builder.level(175);
    box(metal, white, 0, 0.658, 3.006, 0.537, 0.129, 0.026);
    builder.panel(builder.letters(`М ${261 + i * 19} СВ 50`), iron, 0, 0.655, 3.024, 0.491, 0.093);

    for (let j = 0; j < 4; j++) {
        box(metal, chrome, 0, 1.118 - j * 0.081, 2.929 + j * 0.005, 0.943, 0.021, 0.029);
    }

    builder.orb(metal, chrome, 0, 1.014, 2.98, 0.081, 0.082, 0.022, 10);

    for (const s of sides) {
        builder.rod(matte, iron, [s * 0.058, 1.423, 2.506], [s * 0.769, 1.467, 2.426], 0.034);

        for (const z of [-2.526, 0.425, 1.852]) {
            box(metal, steel, s * 1.029, 1.122, z, 0.022, 0.59, 0.019);
        }

        for (let j = 0; j < 2; j++) {
            box(metal, chrome, s * 1.011, 2.267 - j * 0.158, -1.578, 0.039, 0.037, 2.188);
        }
    }

    builder.level();
};

const gate = builder => {
    const {box, metal} = builder;

    for (const s of sides) {
        box(metal, iron, s * 3.266, 1.051, 0, 0.152, 2.185, 0.151);
        box(metal, 0xb1_30_2a, s * 3.103, 0.509, 0.204, 0.299, 1.263, 0.313);
        box(builder.lamp, builder.light(0xff_8c_41), s * 3.111, 1.197, 0.209, 0.189, 0.119, 0.226);
    }

    box(metal, white, 2.958, 3.107, 0.127, 0.106, 4.453, 0.118, 0, 0, -0.043);

    for (let i = 0; i < 5; i++) {
        box(
            metal,
            red,
            2.87 + i * 0.034,
            1.418 + 0.799 * i,
            0.127,
            0.109,
            0.358,
            0.122,
            0,
            0,
            -0.043,
        );
    }

    builder.rod(metal, iron, [-3.272, 1.491, 0], [-3.284, 2.691, 0], 0.07, 0.062, 6);
    builder.orb(metal, red, -3.272, 2.639, 0.062, 0.338, 0.338, 0.036, 17);
    box(metal, white, -3.273, 2.641, 0.107, 0.476, 0.116, 0.025);
};

export const buildBankVehicleYard = builder => {
    const at = ([x, z, a = 0], fn) =>
        builder.pose(x, builder.ground(x, z), z, a, () => fn(builder));

    at(floristRow, stand);
    at(localPress, press);
    at(bankDisplay, () => buildStreetDisplay(builder));

    for (const t of gates) {
        at(t, gate);
    }

    for (let i = 0; i < motorPool.length; i++) {
        at(motorPool[i], () => yellowVan(builder, i));
    }
};
