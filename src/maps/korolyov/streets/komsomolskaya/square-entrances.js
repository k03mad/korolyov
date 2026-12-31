import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChainLetters, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {stores} from '../../../../city/shops/catalog.js';
import {buildStorePlate} from '../../../../city/shops/sign-atlas.js';

import {pickupDoor} from './square-plan.js';

const burgundy = 0x82_2e_32;
const steel = 0x71_6e_6b;
const brown = 0x56_33_2d;
const terracotta = 0xc1_6e_47;
const {PI} = Math;

const buildHouseDoor = (builder, x, y) => {
    const {box, metal} = builder;
    box(metal, 0x31_28_2a, x, y + 1.049, 0.093, 1.341, 2.194, 0.118);
    box(metal, brown, x, y + 1.041, 0.17, 1.214, 2.051, 0.059);
    builder.level(118);
    box(metal, 0x46_35_36, x + 0.407, y + 1.021, 0.209, 0.017, 2.026, 0.028);
    box(metal, steel, x + 0.314, y + 1.11, 0.244, 0.056, 0.362, 0.084);
    box(metal, 0x30_31_2f, x + 0.747, y + 1.31, 0.154, 0.172, 0.31, 0.06);
    box(metal, 0xb6_b0_a7, x + 0.746, y + 1.245, 0.19, 0.108, 0.115, 0.014);
    box(metal, 0xe5_de_d3, x - 0.118, y + 1.571, 0.217, 0.207, 0.147, 0.031);
    builder.level();
};

const buildStairwell = (builder, x, base, top) => {
    const {metal, box} = builder;
    const h = (top - base) / 15;

    buildElevation(builder, {
        x,
        z: 0.103,
        w: 1.602,
        h,
        base,
        rows: 15,
        width: 1.534,
        height: h - 0.069,
        tile: wallFinish.whiteBrick,
        color: brown,
        kind: wallStyle.shaft,
        seed: x * 2.15,
    });

    for (const u of [-0.815, -0.237, 0.815]) {
        box(metal, brown, x + u, (base + top) / 2, 0.164, 0.108, top - base, 0.127);
    }

    for (let i = 0; i <= 15; i++) {
        box(metal, brown, x, base + i * h, 0.172, 1.696, 0.081, 0.099);
    }
};

// each canopy has a semicircular corrugated fascia and a central pier with a stepped capital
const buildPorch = (builder, x, y) => {
    const {box, metal, matte, skin, rod} = builder;
    const base = y + 3.066;
    buildHouseDoor(builder, x, y);
    box(matte, terracotta, x, (base + y) * 0.5, 2.06, 0.598, 3.271, 0.601);

    for (let i = 0; i < 4; i++) {
        const w = 0.647 + i * 0.107;
        box(matte, terracotta, x, base - 0.634 + i * 0.168, 2.06, w, 0.161, w);
    }

    const arc = (height, r) =>
        Array.from({length: 25}, (_, i) => {
            const t = (i * PI) / 24;
            return [x - r * Math.cos(t), height, 0.044 + r * Math.sin(t)];
        });

    const rim = arc(base, 2.665);
    const top = arc(base + 0.764, 2.665);
    const edge = (row, tint) => skin(metal, tint, [row, row.map(([u, v]) => [u, v, 0.025])], true);
    edge(rim, 0xaa_95_82);
    edge(top, 0x65_44_3f);
    skin(metal, burgundy, [rim, top], true);
    builder.level(136);

    for (let i = 1; i < 72; i++) {
        const a = (i * PI) / 72;

        box(
            metal,
            0x63_28_2e,
            x - 2.673 * Math.cos(a),
            base + 0.38,
            0.044 + 2.673 * Math.sin(a),
            0.048,
            0.762,
            0.043,
            a,
        );
    }

    const at = (h, z) => [x + 0.309, y + h, z];
    rod(metal, steel, at(0.231, 2.517), at(3.616, 2.517), 0.126, 0.132);
    rod(metal, steel, at(0.231, 2.517), at(0.133, 2.807), 0.134, 0.132);
    box(metal, steel, x + 0.309, base + 0.542, 2.699, 0.196, 0.223, 0.326);
    builder.level();
};

export const buildEntryBays = (builder, north, y, top) => {
    const {box, metal, matte, rod} = builder;

    if (north) {
        const landing = y + 0.974;
        buildStoop(builder, 0, 0.03, 10.43, landing, 6, 0.162, 1.382, false);

        for (const x of [-3.433, -2.868]) {
            rod(metal, steel, [x, landing + 0.039, 1.323], [x, y + 0.067, 3.173], 0.165, 0.068);
        }

        rod(metal, brown, [0, y, 3.012], [0, y + 1.064, 3.012], 0.044, 0.049);
        rod(metal, brown, [0, y + 1.064, 3.012], [0, landing + 0.977, 1.632], 0.051, 0.052);

        box(
            matte,
            terracotta,
            0,
            landing + (4.238 - landing) * 0.5,
            1.716,
            0.724,
            4.238 - landing,
            0.788,
        );

        for (let i = 0; i < 4; i++) {
            box(
                matte,
                terracotta,
                0,
                3.683 + i * 0.136,
                1.717,
                0.776 + i * 0.134,
                0.129,
                0.842 + i * 0.132,
            );
        }

        for (const s of [-1, 1]) {
            buildHouseDoor(builder, s * 1.17, landing);
            buildStairwell(builder, s * 5.373, 4.283, top - 0.642);
        }
    } else {
        for (const s of [-1, 1]) {
            buildPorch(builder, s * 5.017, y);
            buildStairwell(builder, s * 5.017, 3.792, top - 0.624);
        }

        box(metal, 0x8e_40_3a, 0, y + 0.406, 0.677, 2.437, 0.124, 1.499, 0, 0.534);
        box(matte, 0x80_68_60, 0, y + 0.142, 0.415, 2.359, 0.483, 0.664);
        buildRainPipe(builder, 0, top, 1.317, 1.903);
        rod(metal, steel, [0, 1.917, 1.308], [-1.187, 0.17, 1.862], 0.105, 0.111);
    }
};

export const buildPickupEntrance = (builder, y) => {
    const {metal, box, pose} = builder;

    pose(pickupDoor, y, 0, 0, () => {
        buildShopBay(builder, 0, 0.137, 2.837, 0.01, 2.352, {
            door: 1,
            n: 3,
            frame: 0x40_36_35,
            doorFrame: brown,
            id: 24,
            depth: 2.416,
            leaves: 1,
            sill: 0.027,
        });

        for (const s of [-1, 1]) {
            box(builder.concrete, 0xa1_8b_72, s * 1.479, 0.261, 0.62, 0.158, 0.817, 1.227);
        }

        box(metal, 0x7d_63_4e, 0, 2.484, 0.808, 3.613, 0.128, 1.682, 0, 0.178);
        box(metal, 0xc3_a1_7b, 0, 2.359, 1.616, 3.647, 0.189, 0.111);
        box(metal, 0x45_36_36, 0, 2.521, 1.571, 3.224, 0.117, 0.127);
        buildChainLetters(builder, 'ymarket', 0, 2.811, 1.62, 3.145, 0.498, '#ffffff');
        const x = 3.241;
        box(metal, brown, x, 2.94, 0.593, 0.133, 0.123, 1.151);
        box(metal, 0x3e_43_5b, x, 2.939, 1.057, 0.146, 0.809, 0.821);

        for (const s of [-1, 1]) {
            buildStorePlate(
                builder,
                stores.ozon,
                x + s * 0.085,
                2.94,
                1.057,
                0.794,
                0.789,
                (-s * PI) / 2,
                true,
            );
        }

        builder.level(138);
        buildStorePlate(builder, stores.ymarket, 1.69, 1.825, 0.151, 0.407, 0.407, 0, true);
        box(metal, 0x91_b7_79, 1.69, 1.397, 0.144, 0.399, 0.318, 0.041);

        for (let i = 0; i < 4; i++) {
            box(metal, 0xde_db_c8, 1.69, 1.301 + i * 0.062, 0.174, 0.314, 0.02, 0.025);
        }

        builder.level();
    });
};
