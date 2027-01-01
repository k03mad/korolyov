import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {marketYardOrigin, yardPoles} from '../../railway/bolshevo/forecourt/market-yard-plan.js';
import {buildOverheadLightWire} from '../kaliningradskaya/courtyard-lighting.js';

import {buildGardenStore, registerGrazhdanskyHouses} from './garden-houses.js';
import {plotFences, garage11, gardenPole, serviceHut, wicketPositions} from './gardens-plan.js';

const iron = 0x44_40_39;
const silver = 0xd4_d5_cc;
const brown = 0x52_32_2c;
const green = 0x25_74_5d;

const buildGate = (builder, house, w, h) => {
    const {box, metal, matte, panel, letters, level} = builder;
    const narrow = w < 2;
    const rail = house === 11 ? iron : silver;
    const leaf = house === 11 || house === 12 ? brown : green;
    const seam = house === 13 ? 0.193 : 0.059;
    const face = 0.21;

    for (const dir of [-1, 1]) {
        box(metal, rail, dir * w * 0.5, h * 0.477, face, 0.071, h + 0.116, 0.083);
        box(metal, rail, 0, dir > 0 ? h - 0.024 : 0.063, face, w, 0.059, 0.067);
        box(metal, leaf, dir * w * 0.25, h * 0.5, face - 0.042, w * 0.5 - 0.026, h - 0.049, 0.061);
    }

    if (!narrow) {
        box(metal, rail, 0, h * 0.5, face, 0.051, h, 0.07);
    }

    level(184);
    const count = Math.floor(w / 0.121);

    for (let i = 0; i < count; i++) {
        box(
            metal,
            leaf,
            w * ((i + 0.5) / count - 0.5),
            h * 0.5,
            face - 0.014,
            0.044,
            h - 0.082,
            0.027,
        );
    }

    box(metal, silver, narrow ? -w * 0.368 : seam, 1.116, face + 0.075, 0.082, 0.182, 0.098);

    if (narrow) {
        const x = house === 12 ? 1.091 : -0.882;
        const tint = house === 11 ? iron : 0x96_44_32;

        box(metal, house === 9 ? silver : tint, x, 1.342, face, 0.357, 0.413, 0.148);

        box(metal, rail, x, 1.571, face, 0.386, 0.073, 0.207, 0, 0.263);
        box(matte, 0x2d_2c_2a, x, 1.488, face + 0.083, 0.277, 0.023, 0.02);
    }

    if (house === 11 && narrow) {
        const plateX = 1.072;
        box(metal, silver, plateX, 1.515, 0.151, 0.621, 0.314, 0.048);
        box(metal, 0x24_40_6a, plateX, 1.515, 0.179, 0.597, 0.294, 0.033);

        for (const [name, y, width] of [
            ['1-ый Гражданский', 1.597, 0.541],
            ['переулок', 1.513, 0.279],
            ['дом 11/1', 1.425, 0.308],
        ]) {
            panel(letters(name), 0xed_ee_ea, plateX, y, 0.202, width, 0.067);
        }

        // плети дикой лозы над дверью
        const vine = i => [
            2.111 - 0.128 * i,
            h - 0.081 + 0.121 * Math.sin(0.63 * i),
            0.277 + 0.029 * Math.cos(0.26 * i),
        ];

        builder.line(
            matte,
            0x52_51_32,
            Array.from({length: 38}, (_, i) => vine(i)),
            0.035,
            0.032,
        );

        level(181);

        for (let i = 0; i < 38; i++) {
            const [u, v, z] = vine(i);
            const reach = i === 10 || i === 32 ? 6 : 2 + (i % 2);

            if (reach > 3) {
                builder.rod(matte, 0x45_4c_32, [u, v, z], [u + 0.062, v - 0.524, z + 0.075], 0.026);
            }

            for (let j = 0; j < reach; j++) {
                const t = i * 0.646 + j * 1.786,
                    x = u + 0.075 * Math.cos(t),
                    y = v - 0.102 * j + 0.078 * Math.sin(t);

                const depth = z + 0.096 + 0.093 * Math.abs(Math.sin(t));
                const tint = (i + j) % 3 ? 0x24_4a_23 : 0x45_68_2c;

                builder.skin(matte, tint, [
                    [
                        [x + 0.046 * Math.cos(t), y - 0.113, depth + 0.045],
                        [x + 0.046 * Math.cos(t) + 0.005, y - 0.113, depth + 0.045],
                    ],
                    [
                        [x - 0.094, y + 0.013, depth],
                        [x + 0.092, y - 0.006, depth - 0.037],
                    ],
                    [
                        [x - 0.065, y + 0.085, depth - 0.055],
                        [x + 0.05, y + 0.081, depth - 0.062],
                    ],
                ]);
            }
        }
    }

    level();
};

const buildFrontGate = builder => {
    const {box, metal, matte, level} = builder;
    const rust = 0x83_44_38;

    for (const x of [-4.554, -0.362, 1.161, 1.906]) {
        box(builder.brick, 0xe6_aa_84, x, 1.111, 0, 0.417, 2.449, 0.392);
        box(matte, 0xa3_83_67, x, 2.366, 0, 0.504, 0.104, 0.506);
        box(matte, 0x89_60_44, x, 2.446, 0, 0.298, 0.086, 0.311);
    }

    for (const [x, w] of [
        [-3.397, 1.893],
        [-1.498, 1.884],
        [0.419, 1.174],
    ]) {
        box(metal, rust, x, 1.02, 0.049, w, 2.16, 0.124);
        box(metal, 0x98_89_80, x, 1.191, 0.12, w - 0.167, 1.372, 0.043);
        level(166);

        for (let j = 1; j < 6; j++) {
            const p = x + (j / 6 - 0.5) * (w - 0.17);
            box(metal, rust, p, 1.211, 0.154, 0.038, 1.345, 0.032);
            box(metal, rust, p, 1.715, 0.167, 0.126, 0.118, 0.032, 0, 0, 0.777);
        }

        level();
    }

    box(metal, 0x96_6b_60, 1.15, 1.57, 0.246, 0.34, 0.411, 0.159);
};

const buildOverheadLine = builder => {
    const {box, metal, rod, ground} = builder;
    const [x, z, a] = gardenPole;
    const y = ground(x, z);
    box(builder.concrete, 0xa9_a7_9e, x, y + 3.99, z, 0.268, 8.675, 0.274, a);
    rod(metal, 0x68_55_41, [x + 1.543, y - 0.164, z + 0.468], [x, y + 7.928, z], 0.128);
    box(metal, iron, x, y + 8.074, z, 1.411, 0.068, 0.084, a);
    const [p, q] = yardPoles[1];
    const end = ground(p, q);

    for (const dir of [-1, 1]) {
        const u = x + dir * 0.532,
            v = z + dir * 0.162;

        box(metal, iron, u, y + 8.194, v, 0.101, 0.251, 0.112);

        buildOverheadLightWire(
            builder,
            [u, y + 8.236, v],
            [p + dir * 0.451, end + 8.379, q],
            1,
            1.162 + dir * 0.141,
        );
    }

    buildOverheadLightWire(
        builder,
        [x, y + 6.452, z],
        [125.23, ground(125.23, -73.323) + 5.672, -73.323],
        1,
        0.664,
    );
};

const buildGrazhdanskyGardens = builder => {
    const {pose, box, metal, ground} = builder;
    const place = ([x, z, a], draw) => pose(x, ground(x, z), z, a, draw);

    for (const [tint, high, points] of plotFences) {
        buildConstructionFence(builder, points, {tint, high});
    }

    for (const [number, x, z, a, w, h] of wicketPositions) {
        place([x, z, a], () => buildGate(builder, number, w, h));
    }

    place([125.127, -93.282, 1.895], () => buildFrontGate(builder));

    place(garage11, () => {
        buildGardenStore(builder, 6.12, 6.285, 2.573, 0x6a_46_3d, 0x75_74_69);

        for (const x of [-2.145, -0.321, 1.756]) {
            box(metal, brown, x, 1.209, 3.319, 1.788, 2.513, 0.121);
            box(metal, iron, x, 2.491, 3.348, 1.828, 0.076, 0.133);
        }

        box(metal, iron, 0, 2.64, 3.377, 6.394, 0.108, 0.358);
    });

    place(serviceHut, () => buildGardenStore(builder, 3.376, 3.798, 2.296, 0x76_70_60, 0x89_54_3d));
    buildOverheadLine(builder);
};

export const registerGrazhdanskyLane = (block, site, frame) => {
    registerGrazhdanskyHouses(block);
    site(frame(...marketYardOrigin), buildGrazhdanskyGardens, 465, 193);
};
