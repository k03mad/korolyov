import * as T from 'three';

import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildVestaGarden} from './vesta-garden.js';
import {bayOffset, doorOffset} from './vesta-plan.js';

const sand = 0xe6_d2_bc;
const white = 0xeb_e9_e6;
const render = 0xd6_c8_bd;
const edge = 0x5d_51_4b;
const plinth = 0x97_62_51;
const shade = 0xbb_ad_a4;
const steel = 0x5e_67_70;
const slab = 0xcb_b2_99;
const brown = 0x63_3a_2d;
const gold = 0xf5_b3_19;
const iron = 0x3e_36_34;
const sides = [-1, 1];
const top = 10.708;
const floor = 3.083;
const {PI} = Math;

const sign = builder => {
    const {box, metal} = builder;
    box(metal, gold, -5.412, 0, 0.129, 1.012, 1.149, 0.182);
    const stripe = new T.Shape();
    stripe.moveTo(-0.506, -0.574);
    stripe.lineTo(-0.506, -0.046);
    stripe.lineTo(0.116, 0.574);
    stripe.quadraticCurveTo(0.494, 0.574, 0.502, 0.239);
    stripe.quadraticCurveTo(0.509, 0.139, 0.408, 0.037);
    stripe.lineTo(-0.204, -0.574);
    stripe.closePath();

    const monogram = new T.ExtrudeGeometry(stripe, {
        depth: 0.137,
        bevelEnabled: false,
        curveSegments: 5,
    });

    builder.geometry(metal, brown, monogram, -5.412, 0, 0.163);
    monogram.dispose();

    buildChannelLetters(
        builder,
        'ВЕСТА',
        -2.013,
        0,
        0.065,
        5.221,
        1.132,
        brown,
        iron,
        0.179,
        1.39,
        false,
    );

    buildChannelLetters(
        builder,
        'АПАРТ-ОТЕЛЬ',
        3.301,
        0.32,
        0.073,
        4.995,
        0.473,
        0x3a_35_36,
        iron,
        0.129,
        1.268,
        false,
    );

    const points = Array.from({length: 10}, (_, i) => {
        const a = (i * PI) / 5;
        const r = i % 2 ? 0.135 : 0.268;
        return new T.Vector2(Math.sin(a) * r, Math.cos(a) * r);
    });

    const star = new T.ExtrudeGeometry(new T.Shape(points), {depth: 0.113, bevelEnabled: false});

    for (let i = 0; i < 4; i++) {
        builder.geometry(metal, gold, star, 2.117 + i * 0.781, -0.306, 0.064);
    }

    star.dispose();
};

const windowBay = (builder, x, y, split = true) => {
    const {box, glass, metal, matte} = builder;
    const h = split ? 1.626 : 1.381;
    const w = split ? 1.281 : 1.218;
    box(matte, shade, x, y, 0.018, w + 0.18, h + 0.166, 0.051);
    box(matte, white, x, y - 0.038, 0.043, w + 0.027, h + 0.057, 0.083);
    box(glass, split ? 0x65_77_82 : 0x79_87_92, x, y - 0.034, 0.114, w - 0.121, h - 0.083, 0.065);
    box(metal, white, x, y - h * 0.5 - 0.028, 0.147, w + 0.166, 0.078, 0.297);

    if (split) {
        box(matte, white, x + 0.105, y, 0.152, 0.073, h, 0.043);
        builder.level(121);
        box(metal, 0xba_b9_b9, x - 0.208, y + 0.125, 0.161, 0.721, 0.022, 0.023);
        builder.level();
    }
};

const clad = (builder, w, h = top) => {
    const {box, metal, matte, level} = builder;
    box(matte, sand, 0, h * 0.5, -0.076, w, h, 0.155);
    box(matte, plinth, 0, -0.061, 0.014, w + 0.055, 1.335, 0.059);
    box(matte, render, 0, h - 0.633, 0.019, w + 0.053, 1.249, 0.063);
    box(metal, edge, 0, h, 0.046, w + 0.147, 0.128, 0.313);
    level(141);
    const n = Math.ceil(w / 0.818);

    for (let i = 1; i < n; i++) {
        box(matte, 0xca_b9_aa, w * (i / n - 0.5), h * 0.5, 0.014, 0.013, h - 0.026, 0.025);
    }

    for (let j = 1; j <= 14; j++) {
        box(matte, 0xcd_bb_ab, 0, 0.618 + j * 0.671, 0.021, w, 0.016, 0.024);
    }

    level();

    for (let j = 0; j < w - 2; j += 3.721) {
        const x = j + 1.489 - w * 0.5;
        box(metal, steel, x, h + 0.048, 0.124, 1.033, 0.086, 0.146);
        box(builder.lamp, builder.light(0xff_da_ab), x, h - 0.006, 0.139, 0.976, 0.017, 0.089);
    }
};

const porch = (builder, x) => {
    const {box, metal, matte, glass, concrete} = builder;
    box(concrete, plinth, x, 0.022, 0.519, 1.904, 0.691, 1.053);
    box(concrete, slab, x, -0.057, 1.171, 1.902, 0.486, 0.371);
    box(matte, iron, x, 1.525, 0.064, 1.381, 2.361, 0.193);
    box(glass, 0x48_55_5e, x, 1.596, 0.187, 1.206, 2.014, 0.078);
    box(metal, white, x + 0.508, 1.325, 0.312, 0.046, 0.618, 0.068);
    box(builder.lamp, builder.light(0xff_df_ae), x, 2.796, 0.184, 0.517, 0.112, 0.166);
    buildArchedAwning(builder, x, 2.879, 2.317, 1.772, 0.444, 0x8c_57_40);
};

const buildFront = builder => {
    const {box, metal, matte} = builder;
    clad(builder, 31.499);

    for (const s of sides) {
        box(matte, sand, s * bayOffset, 5.516, 0.514, 3.588, 11.225, 1.109);
        box(matte, render, s * bayOffset, 10.503, 0.539, 3.626, 1.343, 1.182);
        box(metal, edge, s * bayOffset, 11.172, 0.586, 3.674, 0.084, 1.313);
        box(matte, plinth, s * bayOffset, -0.019, 0.545, 3.619, 1.283, 1.154);

        builder.pose(s * bayOffset, 0, 1.089, 0, () => {
            clad(builder, 3.576, 11.159);

            for (let j = 0; j < 3; j++) {
                windowBay(builder, 0, 1.891 + j * floor, false);
            }
        });

        porch(builder, s * doorOffset);

        for (let j = 0; j < 3; j++) {
            const y = 2.026 + j * floor;
            windowBay(builder, s * 1.521, y);

            if (j) {
                windowBay(builder, s * 5.042, y);
            }

            windowBay(builder, s * 12.254, y, false);
            windowBay(builder, s * 14.691, y);
            buildCondenser(builder, s * 13.556, y - 0.416, 0.026, s, 0.732);
        }
    }

    for (const x of [-2.771, 0.261]) {
        for (const y of [4.594, 7.901]) {
            buildCondenser(builder, x, y, 0.022, 1, 0.841);
        }
    }

    for (const x of [-3.491, 3.535]) {
        buildCondenser(builder, x, 2.584, 0.026, 1, 0.792);
    }

    builder.pose(0, 6.759, 0.036, 0, () => sign(builder));
};

const buildRear = builder => {
    clad(builder, 31.499);

    for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * 3.015;

        for (let j = 0; j < 3; j++) {
            if (!j && i === 3) {
                continue;
            }

            const y = 1.96 + floor * j;
            windowBay(builder, x, y);

            if (j && i % 2 === 0) {
                buildCondenser(builder, x + 1.167, y - 0.092, 0.023, 1, 0.763);
            }
        }
    }

    porch(builder, -5.346);
};

const buildVesta = (builder, {w, l}) => {
    const {box, matte, metal, pose, level} = builder;
    const d = l * 0.5;
    box(matte, sand, 0, 5.157, 0, w - 0.091, 10.291, l - 0.153);
    box(matte, 0x7d_76_70, 0, 10.366, 0, w - 0.123, 0.291, l - 0.091);
    box(metal, steel, 4.834, 10.562, 0.51, 1.73, 0.131, 9.811);

    for (const s of sides) {
        box(matte, render, 0, 10.407, s * (d - 0.092), w - 0.094, 0.587, 0.161);
        box(matte, render, s * (w * 0.5 - 0.09), 10.404, 0, 0.168, 0.583, l - 0.096);

        pose(s * w * 0.5, 0, 0, (-s * PI) / 2, () => {
            clad(builder, l + 0.041);

            for (let j = 0; j < 3; j++) {
                windowBay(builder, 0.119, 2.04 + j * floor, false);
            }

            if (s > 0) {
                pose(0, 9.943, 0.071, 0, () => sign(builder), 0.782);
            } else {
                for (const j of [1, 2]) {
                    buildCondenser(builder, -1.036, 1.684 + j * floor, 0.026, -1, 0.694);
                }
            }
        });
    }

    pose(0, 0, d, 0, () => buildFront(builder));
    pose(0, 0, -d, PI, () => buildRear(builder));
    level(338);

    for (const u of [-12.678, -8.468, -2.253, 6.842, 12.827]) {
        builder.drum(metal, shade, u, 10.842, -2.424, 0.134, 0.892);
        builder.drum(metal, steel, u, 11.319, -2.424, 0.223, 0.161, 0.071);
    }

    level();
    buildVestaGarden(builder);
};

export const registerVesta = block => block(2346, buildVesta, 0, 1015);
