import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildBladeSign, buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildChainLetters,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildProduceTable} from '../../../../city/shops/produce-table.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

const iron = 0x40_33_31;
const bronze = 0x74_46_37;
const edge = 0x35_29_29;

const buildSunshade = (builder, x, z, tone) => {
    const {box, metal, matte, drum} = builder;
    drum(metal, 0x6a_6c_69, x, 1.176, z, 0.029, 2.526, 0.031, 7);
    box(matte, 0x7d_7b_78, x, 0.075, z, 0.496, 0.244, 0.496);
    drum(matte, tone, x, 2.351, z, 1.498, 0.514, 0.067, 8);
    drum(matte, tone, x, 2.063, z, 1.493, 0.19, 1.5, 8);
    drum(metal, iron, x, 2.638, z, 0.046, 0.138, 0.042, 7);
};

const buildBicycleRack = builder => {
    const {box, metal, rod} = builder;

    for (const z of [13.931, 14.605]) {
        box(metal, iron, 7.079, 0.092, z, 1.87, 0.064, 0.074);
    }

    for (let i = 0; i < 4; i++) {
        const x = 6.304 + i * 0.513;
        rod(metal, iron, [x, 0.105, 13.933], [x, 0.547, 14.596], 0.042);
        rod(metal, iron, [x, 0.537, 14.596], [x, 0.079, 14.596], 0.042);
    }

    box(metal, iron, 7.079, 0.547, 14.597, 1.723, 0.054, 0.057);
};

const buildPickupWindows = builder => {
    const {box, metal, lamp, light, level} = builder;
    box(metal, iron, 0, 1.917, 10.529, 15.557, 3.271, 0.099);

    buildShopBay(builder, -5.988, 10.622, 3.367, 0.306, 2.732, {
        n: 3,
        id: 3,
        frame: iron,
        sill: 0.159,
    });

    for (const x of [-3.201, -1.082]) {
        buildShopBay(builder, x, 10.628, 2.116, 0.306, 2.686, {
            n: 2,
            id: 24,
            frame: edge,
            door: 0,
            transom: 2.136,
            sill: 0.013,
            leaves: 2,
        });
    }

    buildShopBay(builder, 3.898, 10.616, 7.653, 0.307, 2.647, {
        n: 4,
        id: 24,
        frame: edge,
        sill: 0.537,
        transom: 2.754,
        tint: 0x9a_9f_c8,
    });

    box(metal, 0xe3_d1_ad, 3.897, 0.565, 10.631, 7.671, 0.514, 0.14);
    buildChainLetters(builder, 'ozon', -1.159, 2.735, 10.869, 2.423, 0.577);
    buildChainLetters(builder, 'berries', 6.078, 4.233, 10.657, 3.719, 0.631, 'ff8bdf');

    for (const [x, y, w, colour, brand] of [
        [7.647, 2.733, 0.783, 0x24_4e_bf, 'ozon'],
        [8.295, 4.249, 0.664, 0xac_1c_74, 'berries'],
    ]) {
        buildBladeSign(builder, x, y, 10.611, w, w, colour, (width, h) => {
            buildChainLetters(builder, brand, 0, 0, 0.024, width * 0.971, h * 0.314);
        });
    }

    level(151);

    for (let i = 0; i < 4; i++) {
        const x = 1.028 + 1.913 * i;
        const tint = light(i % 2 ? 0x55_70_ee : 0xe9_5d_cf, 1.249);
        box(lamp, tint, x, 2.878, 10.655, 1.777, 0.036, 0.023);

        for (const s of [-1, 1]) {
            box(lamp, tint, x + s * 0.878, 1.916, 10.66, 0.033, 1.945, 0.042);
        }
    }

    level();
    buildEntryLights(builder, -0.121, 3.091, 11.079, 13.875, 4);
};

const buildPorch = builder => {
    const {box, metal, matte, level, pose, rod} = builder;
    box(matte, 0xb7_ae_9f, 0.724, -0.128, 12.594, 18.614, 0.374, 4.542, 0, -0.002, 0.005);
    box(metal, 0x68_48_37, 0.743, -0.008, 14.751, 18.474, 0.136, 0.248, 0, 0, 0.005);

    for (let i = 0; i < 42; i++) {
        box(
            metal,
            0x33_2b_2a,
            -8.289 + i * 0.441,
            -0.049 + i * 0.00221,
            14.764,
            0.375,
            0.145,
            0.213,
            0,
            0,
            0.005,
        );
    }

    box(metal, bronze, -10.193, 1.396, 12.96, 0.104, 3.291, 0.104);
    box(metal, iron, -10.136, 3.074, 12.063, 0.149, 0.143, 3.571, 0, 0.2);
    buildStoop(builder, 0, 10.399, 16.861, 0.306, 2, 0.148, 0.927);
    buildStoop(builder, -3.015, 11.214, 2.235, 0.336, 2, 0.181, 2.102);

    for (const x of [-4.108, -1.92]) {
        for (const z of [11.197, 13.293]) {
            box(metal, bronze, x, 1.622, z, 0.079, 2.782, 0.087);
        }

        for (const y of [0.521, 1.216]) {
            box(metal, iron, x, y, 12.216, 0.066, 0.059, 2.185);
        }
    }

    box(metal, 0x69_55_4c, -0.091, 3.333, 11.398, 19.914, 0.114, 2.384, 0, 0.138);
    box(metal, 0x72_5b_54, -5.649, 3.114, 13.123, 9.212, 0.105, 1.459, 0, 0.209);
    box(metal, iron, 4.438, 3.109, 12.532, 10.831, 0.131, 0.115);
    box(metal, iron, -5.649, 2.915, 13.849, 9.232, 0.105, 0.118);
    box(metal, bronze, 9.054, 0.129, 12.661, 1.598, 0.158, 0.698);
    box(matte, bronze, 9.134, -0.026, 9.344, 1.42, 0.675, 6.273);
    box(metal, 0x84_6d_64, 9.119, 3.31, 7.214, 2.234, 0.112, 10.645, 0, 0, -0.139);

    for (const z of [2.114, 6.382, 12.398]) {
        box(metal, bronze, 9.985, 1.531, z, 0.105, 3.303, 0.105);
    }

    level(143);

    for (let i = 0; i < 44; i++) {
        box(metal, 0x55_45_43, -9.821 + i * 0.452, 3.394, 11.382, 0.033, 0.036, 2.399, 0, 0.138);
    }

    for (let i = 0; i < 9; i++) {
        box(metal, 0xb3_99_76, 9.169, 0.349, 6.567 + i * 0.702, 1.461, 0.089, 0.639);
    }

    pose(9.836, 0, 8.727, -Math.PI / 2, () => {
        buildShopRails(builder, -2.725, 2.725, 0.389, 0.389, 0, bronze, 6);

        for (let i = 0; i < 6; i++) {
            const x = -2.271 + i * 0.909;

            for (const s of [-1, 1]) {
                rod(metal, bronze, [x, 0.583, 0], [x + s * 0.272, 0.891, 0], 0.024);
                rod(metal, bronze, [x, 1.184, 0], [x + s * 0.272, 0.891, 0], 0.024);
            }
        }
    });

    level();
};

export const buildVodoprovodnayaMarket = builder => {
    const {pose, level, metal, ground} = builder;
    buildPickupWindows(builder);
    buildPorch(builder);
    pose(-7.162, -0.041, 12.139, 0, () => buildProduceTable(builder, 5.623, 1.628, 3));
    buildSunshade(builder, -13.494, 11.747, 0xcc_67_91);
    buildSunshade(builder, -10.575, 11.747, 0x4a_67_d4);
    level(153);
    pose(0, 0.045, 0, 0, () => buildBicycleRack(builder));

    pose(-11.944, ground(-11.944, 13.097), 13.097, 1.362, () =>
        buildBicycle(builder, metal, 0x38_4b_62, false, true),
    );

    level();
};
