import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {buildGatePainting, buildShopName} from './garage-mural.js';

const green = 0x25_75_61;
const iron = 0x33_3d_3e;
const zinc = 0xb3_b6_b1;
const {PI} = Math;

const buildEndWall = (builder, isSouth) => {
    const {box, metal, skin, level} = builder;
    const h = x => 3.041 + x * (isSouth ? 1 : -1) * 0.09;

    const wall = (x, u, color) => {
        const high = h(u),
            low = h(x);

        skin(metal, color, [
            [
                [x, -0.251, 0],
                [u, -0.251, 0],
            ],
            [
                [x, low, 0],
                [u, high, 0],
            ],
        ]);

        level(186);

        for (let v = x + 0.055; v < u; v += 0.111) {
            box(metal, color, v, h(v) * 0.5 - 0.053, 0.019, 0.042, h(v) + 0.095, 0.053);
        }

        level();
    };

    if (isSouth) {
        wall(-4.57, -1.139, zinc);
        wall(-1.139, 4.57, green);
        box(metal, 0xb7_b9_b7, -2.962, 1.173, 0.063, 3.073, 2.4, 0.046);
        box(metal, 0x93_96_95, -2.962, 2.451, 0.199, 3.272, 0.083, 0.526, 0, 0.123);

        for (const x of [-4.431, -3.65, -2.96, -1.426]) {
            box(metal, iron, x, 1.157, 0.092, 0.03, 2.421, 0.032);
        }

        box(metal, iron, -4.034, 2.117, 0.102, 0.794, 0.031, 0.041);
    } else {
        wall(-4.57, 4.57, green);
    }

    box(metal, 0x39_45_3f, 0, 1.292, 0.041, 9.152, 0.025, 0.02);
};

const buildGates = builder => {
    const {box, metal, level} = builder;
    box(metal, iron, -3.619, 1.284, 4.596, 10.06, 2.773, 0.125);
    buildGatePainting(builder);

    for (const x of [-8.593, -6.945, -5.339, -3.722, -2.107, -0.343, 1.391]) {
        box(metal, iron, x, 1.34, 4.688, 0.023, 2.649, 0.029);
    }

    const bays = [1.428, 2.963, 4.501, 6.575, 8.576];

    for (let i = 1; i < bays.length; i++) {
        const w = bays[i] - bays[i - 1];
        const x = bays[i] - 0.5 * w;
        box(metal, 0x18_4b_41, x, 1.269, 4.589, w, 2.715, 0.047);

        buildElevation(builder, {
            x,
            z: 4.635,
            w: w - 0.04,
            base: 0.019,
            h: 2.584,
            width: 0,
            tile: wallFinish.metal,
            color: i < 3 ? 0x27_70_5a : green,
        });

        level(196);

        for (let v = bays[i - 1] + 0.05; v < bays[i]; v += 0.115) {
            box(metal, green, v, 1.306, 4.656, 0.041, 2.556, 0.056);
        }

        level();
    }

    box(metal, zinc, -2.057, 2.784, 4.656, 13.119, 0.095, 0.493, 0, 0.093);
    box(metal, iron, -5.338, 3.144, 4.669, 3.838, 0.357, 0.14);
    buildShopName(builder);
    level(162);

    for (const x of [-4.888, -1.693, 1.919]) {
        for (const y of [1.052, 2.124]) {
            box(metal, iron, x, y, 4.706, 0.879, 0.022, 0.03);
        }

        for (const u of [x - 0.433, x + 0.433]) {
            box(metal, iron, u, 1.061, 4.705, 0.026, 2.127, 0.031);
        }

        box(metal, zinc, x + 0.322, 1.039, 4.732, 0.041, 0.203, 0.083);
    }

    for (const x of [-8.54, -5.355, -2.105, 1.394, 4.466]) {
        for (const y of [0.301, 2.31]) {
            box(metal, iron, x, y, 4.722, 0.067, 0.199, 0.073);
        }
    }

    box(metal, zinc, -4.896, 3.127, 4.879, 0.174, 0.144, 0.069, 0, 0.264);
    box(metal, iron, -4.896, 3.114, 4.803, 0.05, 0.058, 0.118);
    level();
};

export const buildPaintShop = builder => {
    const {box, metal, pose, level, drum} = builder;
    box(builder.concrete, 0x76_73_65, 0, -0.091, 0, 17.332, 0.399, 9.083);
    box(metal, green, 0, 1.256, 0, 17.342, 2.689, 9.096);

    buildElevation(builder, {
        z: 4.57,
        w: 17.376,
        base: -0.131,
        h: 3.58,
        width: 0,
        tile: wallFinish.metal,
        color: green,
    });

    pose(0, 0, -4.57, PI, () =>
        buildElevation(builder, {
            w: 17.376,
            h: 2.639,
            width: 0,
            tile: wallFinish.metal,
            color: green,
        }),
    );

    for (const s of [-1, 1]) {
        pose(8.688 * s, 0, 0, -s * PI * 0.5, () => buildEndWall(builder, s === -1));
    }

    const pitch = -Math.atan(0.09);
    box(metal, 0x9b_9d_96, 0, 3.059, 0, 17.558, 0.094, 9.553, 0, pitch);
    level(212);

    for (let i = 0; i < 101; i++) {
        box(metal, zinc, -8.712 + i * 0.174, 3.127, 0, 0.051, 0.056, 9.597, 0, pitch);
    }

    for (let i = 0; i < 152; i++) {
        box(metal, green, -8.637 + i * 0.114, 3.023, 4.582, 0.048, 0.813, 0.073);
    }

    level();
    buildGates(builder);

    for (const [x, z, r, h] of [
        [-5.599, 1.629, 0.104, 4.774],
        [-4.791, 1.808, 0.071, 4.222],
        [3.214, -0.299, 0.133, 5.052],
    ]) {
        drum(metal, r > 0.114 ? 0x83_4c_36 : 0x9c_9b_95, x, (h + 3.031) * 0.5, z, r, h - 3.031);
        drum(metal, r > 0.114 ? 0x63_47_37 : zinc, x, h, z, r * 1.632, r > 0.098 ? 0.393 : 0.092);
    }
};
