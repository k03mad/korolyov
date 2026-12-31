import {buildPlinth, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildChainLetters,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {buildShopGable} from './shop-canopies.js';

const red = 0xd8_0b_20;
const white = 0xef_ec_e7;
const metalGray = 0x50_52_57;
const brick = 0xdd_93_72;

export const buildStationMagnit = (builder, b) => {
    const {metal, box} = builder;

    tracedWalls(builder, b, b.height, white, (i, w) => {
        buildPlinth(builder, w, 0.076, 0.422, -0.634, metalGray);

        if (i !== 4 && i !== 3) {
            return;
        }

        buildCladding(builder, 0, 0.076, w, 0.393, b.height, white, 1.44, 0.863);
        const run = i === 4 ? w + 0.356 : 3.765;
        const x = i === 4 ? 0.02 : w * 0.5 - run * 0.5;
        box(metal, red, x, 3.966, 0.22, run, 1.309, 0.27);

        if (i === 3) {
            buildShopBay(builder, -5.7, 0.156, 3.289, 0.021, 2.619, {
                id: 16,
                n: 3,
                door: 1,
                frame: metalGray,
            });

            return;
        }

        buildShopBay(builder, -2.729, 0.139, 11.741, 0.152, 3.126, {
            n: 7,
            frame: white,
            sill: 0.217,
            transom: 2.536,
            id: 16,
        });

        buildChainLetters(builder, 'magnit', -3.119, 3.964, 0.414, 5.319, 0.951);

        for (const s of [-1, 1]) {
            box(metal, red, 6.795 + s * 1.229, 1.667, 0.213, 0.264, 3.363, 0.257);
        }

        box(metal, white, 6.795, 3.557, 0.367, 2.185, 0.537, 0.159);

        buildShopBay(builder, 6.795, 0.155, 2.112, 0.01, 3.324, {
            id: 16,
            n: 2,
            door: 0,
            leaves: 2,
            frame: white,
            sill: 0,
        });

        buildEntryLights(builder, 6.795, 3.196, 0.397, 1.842, 2);
        box(metal, red, 8.739, 1.556, 0.191, 0.553, 0.407, 0.084);
    });
};

export const buildClothingKiosk = (builder, b) => {
    const {metal, matte, box} = builder;

    tracedWalls(builder, b, b.height, 0x92_87_7b, (i, w) => {
        if (i !== 2) {
            return;
        }

        buildShopBay(builder, 0, 0.041, w - 0.163, 0.006, 2.63, {
            id: 24,
            n: 3,
            door: 1,
            sill: 0.166,
        });

        box(metal, 0x76_77_7a, 0, 2.904, 1.715, w, 0.099, 3.711);

        for (const s of [-1, 1]) {
            box(metal, 0x63_63_60, 1.456 * s, 1.435, 3.293, 0.084, 2.959, 0.084);
            box(metal, 0x91_93_95, s * 0.866, 1.824, 2.09, 0.049, 0.079, 2.718);

            for (let j = 0; j < 8; j++) {
                const dy = (j % 3) * 0.152;

                const color = [0x15_39_61, 0xf2_bc_18, 0xed_ed_e1, 0x35_89_78, 0xf0_5a_89][
                    (j + 2 + s) % 5
                ];

                box(
                    matte,
                    color,
                    0.916 * s,
                    1.139 + dy * 0.5,
                    1.043 + j * 0.318,
                    0.628,
                    1.234 - dy,
                    0.191,
                );
            }
        }
    });
};

export const buildElectricalShop = (builder, b) => {
    const {metal, matte, box} = builder;

    const sign = buildStoreStrips(builder, 'kalinina-electrics', [
        ['ЭЛЕКТРИКА', 'c0562a', 'fff4a8'],
        ['САНТЕХНИКА', '077f8d', 'ffffff'],
        ['СВЕТ', '49999b', 'ffe9ac'],
    ]);

    tracedWalls(builder, b, b.height, brick, (i, w) => {
        buildPlinth(builder, w, 0.051, 0.435, -0.795, 0x79_69_61);

        if (i === 2) {
            box(matte, 0xce_e1_ee, 0, 3.166, 0.021, w, 1.543, 0.086);

            for (let j = 0; j < 7; j++) {
                const x = -8.029 + 2.644 * j;

                for (const y of [3.217, 7.281]) {
                    box(metal, white, x, y, 0.109, 0.59, 0.471, 0.069);
                    box(metal, metalGray, x, y, 0.157, 0.438, 0.328, 0.059);
                }
            }
        }

        if (i !== 3) {
            return;
        }

        casements(builder, 0, 0.045, w - 0.342, 1, {
            n: 2,
            width: 2.186,
            height: 1.462,
            base: 4.052,
            plinth: null,
            h: 3.514,
            tint: brick,
        });

        buildShopGable(builder, 0, b.height + 0.185, 0.16, w, 20.44, 1.533, brick, 0x31_51_92);
        const front = 3.393;
        box(matte, 0x9b_54_3d, 0, 1.412, front * 0.5, 7.995, 3.306, front);

        buildShopGable(
            builder,
            0,
            3.008,
            front + 0.029,
            7.991,
            front,
            1.061,
            0x1f_71_52,
            0x79_47_36,
        );

        buildShopBay(builder, 0, front + 0.041, 1.922, 0.054, 2.238, {
            n: 2,
            id: 3,
            door: 0,
            sill: 0,
            frame: 0x64_3a_28,
        });

        sign(0, 0, 3.209, front + 0.094, 2.709, 0.556);
        sign(1, 0, 2.641, front + 0.096, 2.696, 0.552);
        sign(2, -2.62, 1.806, front + 0.038, 1.731, 0.648);
        box(matte, white, 2.425, 1.343, front + 0.045, 1.352, 1.601, 0.091);
        addAddressPlate(builder, 'Дзержинского', '1Б', -3.597, 3.656, 0.17);
    });
};

export const buildCornerCoffee = (builder, b) => {
    const {box, metal, matte, rod} = builder;
    const cream = 0xf5_e2_c1;

    tracedWalls(builder, b, b.height, cream, (i, w) => {
        casements(builder, 0, 0.046, w - 0.219, 2, {
            base: 3.862,
            plinth: null,
            h: 3.391,
            n: i % 2 ? 3 : 5,
            tint: cream,
            width: 1.654,
            height: 1.663,
            pipe: true,
        });

        buildPlinth(builder, w, 0.101, 0.683, -0.833, 0x86_7b_71);

        if (i === 0) {
            buildChannelLetters(
                builder,
                'КОФЕЙНЯ',
                9.932,
                2.912,
                0.186,
                3.529,
                0.562,
                0xed_c8_39,
                0x67_3e_14,
                0.089,
            );

            for (const u of [-1.684, 3.151, 7.646]) {
                buildShopBay(builder, u, 0.104, 2.093, 0.41, 2.141, {
                    n: 2,
                    id: 11,
                    sill: 0.388,
                    frame: 0x68_46_39,
                });
            }

            buildShopBay(builder, -6.069, 0.113, 2.117, 0.02, 2.403, {
                n: 2,
                door: 1,
                frame: 0x60_3e_30,
                id: 3,
            });

            box(metal, 0x97_48_33, -6.047, 2.717, 1.207, 5.31, 0.205, 2.36);

            for (const s of [-1, 1]) {
                box(matte, cream, -6.047 + s * 2.319, 1.363, 1.97, 0.425, 2.813, 0.396);
            }
        }

        if (i === 1) {
            box(matte, 0x84_79_70, -2.61, 1.241, 1.458, 6.374, 3.348, 2.946);
            box(metal, 0x48_44_41, -2.518, 2.968, 1.717, 7.011, 0.211, 3.531);

            buildShopBay(builder, -0.904, 3.009, 1.183, 0.067, 2.213, {
                n: 1,
                id: 2,
                sill: 0,
                door: 0,
            });

            addAddressPlate(builder, 'Калинина', '1', 4.861, 2.494, 0.09);
        }

        if (i !== 3) {
            return;
        }

        buildShopBay(builder, -4.704, 0.153, 2.223, 0.01, 2.468, {
            n: 2,
            door: 1,
            frame: 0x56_37_2a,
            id: 11,
            sill: 0.046,
        });

        buildShopBay(builder, -0.325, 0.162, 2.143, 0.01, 2.468, {
            n: 2,
            door: 0,
            frame: white,
            id: 17,
        });

        builder.pose(
            -0.325,
            2.782,
            1.12,
            0,
            () => box(metal, 0xa5_4a_39, 0, 0, 0, 3.329, 0.122, 2.239),
            1,
            0.226,
        );

        for (const x of [-1.821, 1.172]) {
            box(metal, 0x74_44_33, x, 1.251, 2.024, 0.075, 2.561, 0.079);
        }

        buildChannelLetters(
            builder,
            'КОФЕ',
            -4.704,
            2.917,
            0.139,
            2.046,
            0.447,
            0xef_af_17,
            0x72_51_1b,
            0.074,
        );

        const signs = buildStoreStrips(builder, 'kalinina-coffee', ['ymarket']);
        signs(0, -4.704, 3.456, 0.14, 2.582, 0.416);

        for (const y of [3.594, 7.188]) {
            box(metal, 0x71_46_35, 0.103, y + 1.062, 0.194, 1.269, 2.136, 0.119);
            box(matte, 0x99_a9_b5, 0.103, y + 1.337, 0.279, 1.042, 1.302, 0.067);
        }

        const steel = 0x9b_9e_9c;

        for (let j = 0; j <= 2; j++) {
            const x = j === 1 ? 4.387 : 0.103;
            const z = 0.981 + 1.251 * j;
            const y = 7.188 - 2.396 * j;
            box(metal, steel, x, y, z, 1.988, 0.147, 1.324);
            box(metal, steel, x, y + 0.976, z + 0.621, 2.051, 0.059, 0.044);

            for (let t = -4; t < 5; t++) {
                box(metal, steel, x + 0.235 * t, y + 0.519, z + 0.616, 0.036, 1.019, 0.037);
            }

            const s = j === 1 ? -1 : 1;

            for (let t = 1; t <= 14; t++) {
                const u = x + s * (1 + (t - 0.5) * 0.242);
                const v = y - t * 0.1711;
                box(metal, steel, u, v, z, 0.253, 0.057, 1.131);
                box(metal, steel, u, v + 0.532, z + 0.58, 0.03, 1.095, 0.035);
            }

            rod(
                metal,
                steel,
                [x + s * 0.91, y + 1.071, z + 0.58],
                [x + s * 4.449, y - 1.397, z + 0.58],
                0.044,
            );
        }

        for (const x of [3.619, 5.193]) {
            box(metal, steel, x, 2.417, 2.243, 0.087, 4.876, 0.088);
        }

        box(metal, steel, 0.091, 1.233, 3.539, 0.079, 2.54, 0.074);
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.213, {
        lift: 2.761,
        hip: 5.623,
        tint: 0x9b_44_3a,
        flues: 1,
        guards: false,
    });
};
