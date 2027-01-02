import {buildWallMountedAcUnit} from '../../../../../city/architecture/gabled-facades.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {
    buildRoadSignGroup,
    paintAccessibleParkingSymbols,
} from '../../../../../city/roads/restriction-signs.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';

import {terminalOrigin} from './bus-terminal-plan.js';
import {buildBusTerminal} from './bus-terminal.js';
import {buildKofelapka} from './coffee-shop.js';
import {marketYardOrigin} from './market-yard-plan.js';
import {buildMarketYard} from './market-yard.js';
import {forecourtSigns, forecourtRows} from './plan.js';
import {buildBolshevoFruitStand} from './produce.js';
import {buildStationWorkshop, buildStationGardenHouse} from './station-workshop.js';

const graphite = 0x40_3c_3c;
const bronze = 0x5d_48_41;
const metalGrey = 0x8e_8d_8c;

const buildWoodenBooth = (builder, {w, l}) => {
    const {box, matte, metal, level} = builder;
    const z = l * 0.5;
    box(matte, 0x55_41_3c, 0, 1.363, 0, w, 3.015, l);
    box(metal, 0x84_50_3a, 0, 0.041, 0, w + 0.078, 0.197, l + 0.051);
    box(matte, 0xae_61_35, 0, 3.201, 0, w + 0.264, 0.759, l + 0.237);
    box(metal, graphite, 0, 3.572, 0, w - 0.123, 0.051, l - 0.128);

    for (const [u, span] of [
        [-2.376, 2.769],
        [0, 1.31],
        [2.376, 2.769],
    ]) {
        buildShutter(builder, u, z + 0.032, span, 0.144, 2.414, bronze, true);
        box(metal, 0x6a_52_49, u, 2.595, z + 0.089, span + 0.079, 0.134, 0.225);
    }

    for (const x of [-w * 0.5 + 0.194, -0.827, 0.827, w * 0.5 - 0.194]) {
        box(metal, 0x52_3e_39, x, 1.363, z + 0.086, 0.286, 2.917, 0.218);
    }

    box(metal, graphite, -2.671, 3.628, -0.234, 0.858, 0.067, 0.421);
    buildWallMountedAcUnit(builder, -2.671, 3.898, -0.476);
    level(137);

    for (const y of [2.963, 3.116, 3.269, 3.422]) {
        box(matte, 0x9c_52_2b, 0, y, 0, w + 0.271, 0.01, l + 0.247);
    }

    level();
};

const buildRestroomRamp = builder => {
    const {box, matte, metal, rod} = builder;
    box(metal, graphite, 0.862, 0.071, 2.518, 7.535, 0.142, 1.302);
    box(matte, metalGrey, 0, 0.228, 2.483, 9.362, 0.117, 1.408);
    box(matte, 0x85_7e_70, -2.875, 0.046, 3.322, 3.607, 0.207, 0.581);
    box(metal, metalGrey, 3.579, 0.234, 3.841, 2.029, 0.095, 1.413);

    builder.skin(metal, metalGrey, [
        [
            [-0.931, 0.012, 3.161],
            [-0.931, 0.012, 4.542],
        ],
        [
            [2.568, 0.281, 3.161],
            [2.568, 0.281, 4.542],
        ],
    ]);

    for (const z of [3.166, 4.511]) {
        for (const [x, y] of [
            [-0.879, 0.021],
            [0.853, 0.152],
            [2.568, 0.281],
            [4.542, 0.281],
        ]) {
            box(metal, bronze, x, (y + 0.851) * 0.5, z, 0.053, y + 0.964, 0.054);
        }

        for (const y of [0.663, 0.928]) {
            rod(metal, bronze, [-1.126, y, z], [2.57, y + 0.291, z], 0.057);
            rod(metal, 0xeb_b2_32, [-1.253, y - 0.007, z], [-0.807, y + 0.024, z], 0.062);
            rod(metal, bronze, [2.562, y + 0.291, z], [4.545, y + 0.291, z], 0.057);
        }

        rod(metal, 0xeb_b2_32, [-1.246, 0.662, z], [-1.246, 0.927, z], 0.056);
    }

    for (const y of [0.954, 1.219]) {
        rod(metal, bronze, [4.542, y, 3.166], [4.542, y, 4.511], 0.054);
    }
};

const buildBolshevoRestroom = (builder, {w, l}) => {
    const {box, metal, matte, level, panel, letters} = builder;
    const z = l * 0.5;
    box(metal, graphite, 0, 1.661, 0, w, 2.956, l);
    box(metal, 0x32_31_30, 0, 3.158, 0, w + 0.082, 0.104, l + 0.071);

    for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            box(metal, 0x27_28_2c, w * (i / 4 - 0.5), 1.652, z * side, 0.077, 2.94, 0.116);
        }
    }

    level(126);

    for (let i = 1; i < 17; i++) {
        box(metal, 0x36_36_38, 0, 0.186 + 0.17 * i, 0, w + 0.014, 0.02, l + 0.022);
    }

    level();

    for (const x of [-3.69, -2.283, -0.891, 3.439]) {
        const width = x > 0 ? 1.352 : 1.034;
        box(metal, 0x37_38_3a, x, 1.571, z + 0.038, width + 0.117, 2.617, 0.12);
        box(matte, 0x94_97_99, x, 1.499, z + 0.084, width, 2.403, 0.099);
        box(metal, 0xd4_d3_c9, x, 2.787, z + 0.093, width, 0.184, 0.091);
        level(93);
        panel(letters('Туалет'), 0x23_29_27, x - 0.112, 2.79, z + 0.149, 0.612, 0.147);
        box(metal, 0x24_25_26, x - width * 0.5 + 0.098, 1.254, z + 0.174, 0.063, 0.18, 0.089);
        box(metal, 0x27_26_29, x - width * 0.5 + 0.151, 1.292, z + 0.215, 0.137, 0.04, 0.041);
        level();
    }

    box(metal, 0xb3_af_a3, -1.589, 1.601, z + 0.058, 0.165, 0.309, 0.075);
    box(metal, 0x5f_56_4e, 1.649, 1.641, z + 0.089, 0.574, 0.579, 0.154);
    box(metal, 0x2d_2a_2a, 1.649, 1.641, z + 0.175, 0.429, 0.425, 0.057);
    buildRestroomRamp(builder);
};

const buildStationParking = builder => {
    const {f, ground, box, matte, level} = builder;

    buildRoadSignGroup(
        builder,
        forecourtSigns.map(([x, z, a, type]) => [x - f.x, z - f.z, a, type]),
    );

    level(167);

    for (const [x, z, a, step, cars] of forecourtRows) {
        const row = createSiteFrame(x - f.x, z - f.z, a);

        for (let i = 0; i <= cars.length; i++) {
            const [u, v] = row.at((i - cars.length / 2) * step, 0);

            builder.pose(u, ground(u, v) + 0.014, v, a, () => {
                box(matte, 0xcf_cc_bf, 0, 0, 0, 0.086, 0.017, 4.971);

                if (i < cars.length) {
                    box(matte, 0xd5_d2_c8, step * 0.36, 0, -2.452, step * 0.421, 0.019, 0.091);
                }
            });
        }
    }

    level();
    paintAccessibleParkingSymbols(builder, [[-415.318 - f.x, -1397.505 - f.z, -0.092]]);
};

export const registerBolshevoForecourt = (block, site) => {
    site(createSiteFrame(...terminalOrigin), buildBusTerminal, 361, 57);
    site(createSiteFrame(...marketYardOrigin), buildMarketYard, 374, 113);
    block(5730, buildStationGardenHouse, 0, 432);
    block(5739, buildStationWorkshop, Math.PI, 566);
    block(5813, buildKofelapka, 0, 517);
    block(5814, buildWoodenBooth, 0, 489);
    block(5871, buildBolshevoRestroom, 0, 473);
    block(15_193, buildBolshevoFruitStand, 0, 466);
    site(createSiteFrame(-400, -1400, 0), buildStationParking, 292, 52);
};
