import {buildChainLetters} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {stores} from '../../../../../city/shops/catalog.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildStorePlate} from '../../../../../city/shops/sign-atlas.js';
import {buildVanChassis} from '../../../../../traffic/vehicles/delivery-van.js';
import {buildShopEntranceSteps} from '../../../buildings/shops/storefronts.js';

import {basement, cream} from './glazed-balconies.js';

const zinc = 0xb6_b9_b7;
const enamel = 0xe6_e3_dc;
const blue = 0x13_69_c4;
const pink = 0xd4_21_64;

export const buildPickupEntrance = builder => {
    const {box, metal, matte, glass, level} = builder;
    box(matte, cream, 0, 2.079, 0.067, 3.126, 3.653, 0.18);
    box(matte, basement, 0, 0.443, 0.158, 3.122, 1.165, 0.127);
    box(metal, enamel, 0, 2.158, 0.258, 2.67, 2.315, 0.167);

    for (let i = 0; i < 4; i++) {
        box(glass, 0x43_4d_54, (i - 1.5) * 0.626, 2.337, 0.348, 0.539, 1.563, 0.043);
    }

    const floor = 1.054;
    buildShopEntranceSteps(builder, 0, floor, 2.306, 1.068, 7, {porch: 2.891});

    for (const s of [-1, 1]) {
        const x = 1.097 * s;

        builder.line(
            metal,
            zinc,
            [
                [x, floor, 3.012],
                [x, 1.955, 3.012],
                [x, 0.926, 5.208],
                [x, -0.063, 5.208],
            ],
            0.064,
        );

        if (s === 1) {
            builder.line(
                metal,
                zinc,
                [
                    [x, 1.955, 3.012],
                    [x, 1.955, 0.496],
                    [x, floor, 0.496],
                ],
                0.064,
            );
        }
    }

    // площадка соединяется с пандусом у опущенных рольставней
    builder.pose(0, 0, 1.603, 0, () =>
        buildShopEntranceSteps(builder, -1.215, floor, 0.413, 1.066, 0, {
            porch: 1.324,
            ramp: -7.812,
        }),
    );

    box(metal, 0x93_98_9f, 0, 3.536, 1.165, 3.164, 0.542, 2.417);
    box(metal, zinc, 1.459, 1.674, 2.221, 0.096, 3.465, 0.092);
    box(metal, enamel, 1.44, 2.612, 1.058, 0.13, 1.335, 0.626);
    level(242);
    buildChainLetters(builder, 'ozon', -0.049, 3.556, 2.395, 1.694, 0.384, 'fffcfa');
    buildStorePlate(builder, stores.ozon, 1.168, 3.556, 2.409, 0.434, 0.424, 0, true);
    buildStorePlate(builder, stores.ozon, -0.937, 2.362, 0.395, 0.428, 0.421, 0, true);
    buildStorePlate(builder, stores.ozon, 0.92, 2.377, 0.396, 0.423, 0.431, 0, true);
    level(91);
    box(metal, zinc, -0.074, 2.168, 0.397, 0.047, 0.761, 0.073);
    box(metal, zinc, -1.465, 2.322, 0.398, 0.127, 0.275, 0.104);
    level();
};

export const buildDeliveryVan = builder => {
    const {box, pose, metal, matte, level} = builder;
    buildVanChassis(builder, blue, 0.439);
    box(metal, 0x41_42_49, 0, 0.798, -1.165, 2.149, 0.134, 4.27);
    box(metal, blue, 0, 2.013, -1.023, 2.119, 2.337, 3.817);
    box(metal, zinc, 0, 3.176, -1.183, 2.217, 0.099, 4.348);
    box(matte, 0x26_2a_2d, 0, 1.992, -2.974, 2.112, 2.206, 0.118);

    for (const s of [-1, 1]) {
        box(metal, blue, 1.056 * s, 2.017, -1.178, 0.064, 2.293, 4.315);
        box(metal, zinc, 1.071 * s, 1.995, -3.333, 0.083, 2.381, 0.09);

        pose(s * 1.092, 2.022, -1.171, (-s * Math.PI) / 2, () => {
            // края диагоналей срезаны по внутреннему контуру рамы
            for (let i = -3; i <= 3; i++) {
                const offset = i * 0.671;

                const end = (side, t) => {
                    const x = offset + side * 0.151;
                    const u = Math.min(2.093, Math.max(-2.093, x + t * 0.57));
                    return [u, (u - x) * 1.95, 0.011];
                };

                builder.skin(matte, pink, [
                    [end(-1, -1), end(1, -1)],
                    [end(-1, 1), end(1, 1)],
                ]);
            }

            level(182);

            pose(
                0,
                0,
                0.042,
                0,
                () =>
                    buildChannelLetters(
                        builder,
                        'OZON',
                        0,
                        0,
                        0,
                        3.77,
                        0.906,
                        enamel,
                        blue,
                        0.015,
                        1.18,
                        false,
                    ),
                1,
                0,
                0.192,
            );

            level();

            for (const k of [-1, 1]) {
                box(metal, zinc, 0, k * 1.112, 0.02, 4.271, 0.073, 0.065);
                box(metal, zinc, k * 2.114, 0, 0.02, 0.076, 2.286, 0.067);
            }
        });

        box(metal, 0xa9_2c_2e, s * 0.748, 0.654, -3.31, 0.461, 0.179, 0.086);
        box(matte, 0xb6_8a_60, s * 0.457, 1.274, -3.168, 0.817, 0.818, 0.291);
        box(matte, 0xdb_c1_95, s * 0.457, 1.274, -3.321, 0.081, 0.815, 0.03);
    }
};
