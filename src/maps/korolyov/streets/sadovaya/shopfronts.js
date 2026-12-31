import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildChainLetters,
    buildAirConditioner,
    buildStoop,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {stores} from '../../../../city/shops/catalog.js';
import {buildStorePlate} from '../../../../city/shops/sign-atlas.js';

const red = 0xc6_27_29;
const grey = 0x9b_9d_96;
const chalk = 0xe7_e5_dd;
const graphite = 0x37_32_31;
const clinker = 0x43_32_2e;
const lemon = 0xf5_bf_1c;
const cream = 0xee_c6_69;

const entrance = (builder, x, z, w, y, id, frame = chalk) => {
    buildShopBay(builder, x, z, w, y, 2.38, {
        n: 2,
        id,
        frame,
        door: 0,
        leaves: 2,
        sill: 0.038,
        transom: 2.22,
        depth: 2.306,
    });

    buildEntryLights(builder, x, y + 2.436, z + 0.173, w * 0.751, 1);
};

const buildSteps = (builder, x, z, w, y, landing, paint) => {
    buildStoop(builder, x, z, w, y, 3, 0.154, landing);

    if (paint) {
        for (let i = 0; i < 3; i++) {
            const edge = z + landing + 0.326 * i;

            builder.box(
                builder.metal,
                paint,
                x,
                y - i * 0.154 - 0.045,
                edge + 0.006,
                w - 0.033,
                0.096,
                0.012,
            );
        }
    }
};

const buildDixy = (builder, b) => {
    const {box, metal, matte} = builder;
    const x = -20.695;
    const y = builder.ground(x, b.l * 0.5 + 2.654) + 0.462;
    box(matte, 0x88_62_5c, -31.481, 0.227, 0.089, 31.346, 1.235, 0.175);
    box(matte, 0x9c_a7_94, -31.481, 2.251, 0.039, 31.341, 2.858, 0.207);

    buildCladding(
        builder,
        -32.35,
        0.332,
        29.027,
        3.019,
        3.719,
        0xf1_5f_17,
        1.384,
        0.711,
        0xb4_4c_1e,
    );

    for (const u of [
        -48.354, -45.176, -42.01, -38.85, -35.721, -32.542, -29.419, -23.526, -17.721,
    ]) {
        buildShopBay(builder, u, 0.175, 1.982, 0.641, 2.297, {
            n: 2,
            id: 17,
            sill: 0.267,
            transom: 1.824,
            frame: 0x91_9a_91,
            tint: 0xdc_e3_ca,
        });
    }

    const service = builder.ground(-26.25, b.l * 0.5 + 1.246) + 0.456;
    buildStoop(builder, -26.25, 0.147, 2.001, service, 3, 0.152, 0.617);
    box(metal, 0x56_5f_57, -26.25, service + 1.293, 0.171, 1.987, 2.657, 0.16);

    for (const i of [-1, 1]) {
        box(metal, 0x81_8d_83, -26.25 + i * 0.455, service + 1.132, 0.268, 0.899, 2.316, 0.087);
    }

    entrance(builder, x, 0.224, 1.908, y, 17, 0x48_4c_4b);
    buildSteps(builder, x, 0.117, 4.173, y, 1.956);
    box(metal, 0x66_5a_60, x, 2.926, 1.444, 4.486, 0.097, 2.885, 0, 0.132);
    box(metal, grey, x, 2.734, 2.847, 4.504, 0.145, 0.066);

    for (const s of [-1, 1]) {
        box(metal, grey, x + s * 1.951, 1.428, 2.038, 0.065, 2.897, 0.066);

        for (const h of [0.554, 0.907]) {
            builder.line(
                metal,
                grey,
                [
                    [x + s * 1.936, y + h, 0.236],
                    [x + s * 1.936, y + h, 2.009],
                    [x + s * 1.936, y + h - 0.325, 2.729],
                ],
                0.052,
            );
        }
    }

    buildChainLetters(builder, 'dixy', -22.872, 3.364, 0.409, 3.62, 0.618, 'ffffff');
    buildStorePlate(builder, stores.dixy, -18.298, 3.364, 0.434, 0.656, 0.647, 0, true);
    buildAirConditioner(builder, -22.274, 2.66, 0.328);
};

const buildPickup = (builder, b, signs) => {
    const {metal, box, matte} = builder;
    const y = builder.ground(-1.527, b.l * 0.5 + 4.25) + 0.462;
    const x = -14.742;
    const beer = builder.ground(x, b.l * 0.5 + 1.583) + 0.446;
    box(matte, clinker, x, 1.477, 0.053, 2.862, 3.748, 0.139);
    entrance(builder, x, 0.179, 1.49, beer, 17, graphite);
    buildSteps(builder, x, 0.078, 2.287, beer, 0.918);
    signs(0, x, 2.994, 0.226, 2.447, 0.377);
    box(metal, graphite, x, 3.275, 0.547, 3.438, 0.099, 1.211, 0, 0.096);
    box(matte, clinker, -5.593, 1.421, 1.067, 14.655, 3.922, 2.213);
    box(metal, clinker, -13.043, 1.471, 1.146, 0.488, 3.891, 2.376);
    buildCladding(builder, -8.512, 2.214, 8.084, 0.46, 2.885, cream, 0.636, 0.636, 0xbc_8f_47);
    buildCladding(builder, -1.529, 2.203, 5.106, 0.087, 2.869, cream, 0.625, 0.614);
    box(metal, 0x52_3e_36, -5.54, 3.739, 1.243, 15.876, 0.14, 2.811, 0, 0.252);
    box(metal, 0xe7_d7_b9, -5.527, 3.442, 2.579, 15.834, 0.397, 0.154);

    for (let i = 0; i < 21; i++) {
        box(metal, graphite, -13.117 + i * 0.744, 3.833, 1.226, 0.038, 0.079, 2.747, 0, 0.252);
    }

    buildAirConditioner(builder, -4.634, 2.955, 2.184);
    box(metal, clinker, -1.411, 2.906, 2.263, 5.238, 0.702, 0.193);
    entrance(builder, -2.462, 2.246, 1.983, y, 24, 0x8b_8c_88);
    entrance(builder, 0.021, 2.246, 1.784, y, 24);

    for (const s of [-1, 1]) {
        const u = 0.021 + s * 0.427;
        box(matte, chalk, u, y + 0.527, 2.447, 0.849, 0.542, 0.041);
        box(matte, 0x18_78_41, u, y + 1.273, 2.447, 0.764, 0.862, 0.027);

        for (let i = 0; i < 3; i++) {
            box(matte, chalk, u, y + 1.344 - i * 0.087, 2.469, 0.413 - 0.06 * i, 0.023, 0.013);
        }
    }

    buildStorePlate(builder, stores.ozon, -3.813, 1.966, 2.379, 0.427, 0.399, 0, true);
    buildSteps(builder, -1.527, 2.132, 5.896, y, 1.519, lemon);
    ramp(builder, -4.477, 3.062, y, 3.395, -1, lemon);
    buildChainLetters(builder, 'formatDrug', -2.598, 3.471, 2.711, 4.646, 0.494, '439332');
    buildChainLetters(builder, 'ozon', -2.601, 2.998, 2.412, 1.737, 0.393, 'fffcfa');
    buildStorePlate(builder, stores.ozon, -1.469, 2.994, 2.473, 0.452, 0.434, 0, true);
    buildChainLetters(builder, 'cdek', 0.008, 2.998, 2.417, 1.919, 0.397, '39ae58');
    signs(1, 0.994, 3.446, 2.713, 2.308, 0.364);
    // the water dispenser stands at the blind end of the yellow wall
    const base = builder.ground(-11.958, b.l * 0.5 + 2.574);
    box(matte, chalk, -11.958, base + 0.914, 2.571, 0.748, 1.836, 0.726);
    box(metal, 0x46_67_72, -11.927, base + 1.104, 2.961, 0.463, 0.917, 0.064);
    box(metal, 0x8d_af_c4, -11.902, base + 1.04, 3.014, 0.336, 0.567, 0.048);
    box(metal, 0x28_72_8e, -11.951, base + 1.737, 2.96, 0.637, 0.157, 0.069);

    for (let i = 0; i < 7; i++) {
        box(metal, 0x97_ad_b5, -11.92, base + 0.167 + i * 0.055, 2.967, 0.495, 0.02, 0.027);
    }
};

const buildMagnit = (builder, b) => {
    const {box, metal, matte} = builder;
    const x = 6.462;
    const y = builder.ground(x, b.l * 0.5 + 3.803) + 0.462;
    const z = 1.741;
    box(matte, 0x92_91_87, 23.619, 0.193, 0.801, 43.798, 1.117, 1.876);
    box(builder.corrugated, chalk, 23.619, 1.884, 0.815, 43.824, 3.134, 1.863);
    box(metal, red, 23.619, 0.745, 1.761, 43.822, 0.512, 0.091);
    box(builder.corrugated, 0x2d_4d_41, 23.685, 3.862, 0.958, 44.097, 0.137, 2.269, 0, 0.285);
    box(metal, red, 23.687, 3.254, 1.945, 44.129, 0.598, 0.213);
    box(metal, chalk, 23.687, 2.926, 2.051, 44.107, 0.067, 0.106);

    for (const [i, t] of [
        3.692, 9.663, 12.668, 15.692, 18.733, 21.729, 24.76, 27.285, 33.268, 36.188, 39.172, 42.136,
        44.23,
    ].entries()) {
        buildShopBay(builder, t, z + 0.031, i === 12 ? 1.194 : 2.023, 0.594, 2.265, {
            n: 1,
            id: i === 0 ? 3 : 16,
            frame: chalk,
            transom: 1.317,
            sill: 0.418,
            tint: 0xec_e4_da,
        });
    }

    entrance(builder, x, z + 0.053, 1.872, y, 16);
    buildSteps(builder, x, z, 3.672, y, 1.461, lemon);
    ramp(builder, 8.302, 2.661, y, 7.008, 1, 0x74_7d_7a);
    buildStorePlate(builder, stores.magnit, x, 3.235, 2.171, 0.568, 0.519, 0, true);
    buildChainLetters(builder, 'magnit', 12.797, 3.24, 2.139, 4.042, 0.575);

    for (const s of [-1, 1]) {
        const u = x + s * 1.975;
        box(metal, 0x4c_50_4c, u, y - 0.167, 3.803, 0.292, 0.839, 0.314);
        box(metal, chalk, u, y + 0.095, 3.803, 0.308, 0.424, 0.318);
    }

    const service = builder.ground(30.218, b.l * 0.5 + 3.158) + 0.297;
    entrance(builder, 30.218, 1.813, 1.433, service, 16);
    box(metal, chalk, 30.218, service + 0.535, 1.961, 1.373, 1.071, 0.067);
    buildStoop(builder, 30.218, 1.667, 3.266, service, 2, 0.149, 1.157);
    buildAirConditioner(builder, 32.114, 1.542, 1.912);
    box(matte, chalk, 48.437, 1.843, 0.026, 5.934, 3.741, 0.192);

    for (const h of [0.886, 3.478]) {
        box(metal, red, 48.448, h, 0.106, 6.072, 0.539, 0.096);
    }

    box(metal, grey, 47.104, 2.795, 0.817, 2.979, 0.097, 1.884, 0, 0.112);

    for (const side of [-1, 1]) {
        box(metal, grey, 47.11 + side * 1.261, 1.456, 1.637, 0.07, 2.749, 0.071);
        buildAirConditioner(builder, 47.11 + side * 0.555, 2.028, 0.767);
    }

    box(metal, 0xa3_a5_9a, 47.113, 0.923, 0.821, 2.171, 0.996, 1.087);
    builder.level(129);

    for (let i = 0; i <= 18; i++) {
        box(metal, grey, 45.85 + i * 0.14, 1.458, 1.623, 0.023, 2.677, 0.03);
    }

    for (let i = 0; i < 7; i++) {
        box(metal, grey, 47.102, 0.325 + i * 0.375, 1.634, 2.566, 0.026, 0.031);
    }

    builder.level();
};

export const buildSadovayaShops = (builder, b) => {
    const signs = buildStoreStrips(builder, 'sadovaya-6', [
        'beerHere',
        ['Служба доставки', 'e6ddc9', '227539'],
    ]);

    buildElevation(builder, {
        x: -33.82,
        w: 35.29,
        base: 0.548,
        h: 3.532,
        width: 0,
        tile: wallFinish.silicate,
        color: 0xcd_c0_a8,
    });

    buildDixy(builder, b);
    buildPickup(builder, b, signs);
    buildMagnit(builder, b);
};
