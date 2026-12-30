import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {ramp, buildCashPoint} from '../../../../../city/architecture/bank-facade.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildCondensers,
    buildTimberDeck,
} from '../../../../../city/architecture/shopfronts/buildings.js';
import {
    buildEntryLights,
    buildStoop,
    buildAirConditioner,
    buildCladding,
    buildCloverSign,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildKosmonavtovArchedHouse} from '../residential/arched-houses.js';

const both = [-1, 1];
const silver = 0xd6_d7_d4;
const bone = 0xf5_f2_e7;
const cream = 0xe0_d5_bf;
const ash = 0x9e_a0_a1;
const lead = 0x60_63_67;
const zinc = 0x71_77_7a;
const ink = 0x35_36_39;
const black = 0x20_23_2b;
const red = 0xe0_24_31;
const orange = 0xe8_59_28;
const navy = 0x24_3b_80;
const stone = 0xaf_af_a9;
const sea = 0x31_4a_50;
const green = 0x17_65_5d;
const turquoise = 0x23_82_7d;
const walnut = 0x7d_50_37;

const band = (builder, x, w, c, y = 4.271, height = 1.164, depth = 0.678) => {
    const {box, metal} = builder;
    box(metal, c, x, y, depth * 0.5, w, height, depth + 0.037);
    box(metal, zinc, x, y + 0.51 * height, depth * 0.5, w + 0.08, 0.074, depth + 0.091);
    box(metal, ash, x, y - 0.505 * height, depth * 0.5, w + 0.019, 0.061, depth + 0.126);
};

const vizus = (builder, width, sign, left) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.065, width, 0.426, 3.966, silver, 1.376, 0.891, ash);
    band(builder, 0, width + 0.225, navy, 4.236, 1.376, 1.034);
    box(builder.granite, lead, 0, 0.247, 0.057, width, 0.994, 0.194);

    if (left) {
        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * width * 0.193;
            const door = i === 2;

            if (i !== 0) {
                box(metal, lead, u - width * 0.093, 1.848, 0.246, 0.276, 3.666, 0.508);
            }

            if (i === 1) {
                buildCargoDoor(builder, u, 0.087, 4.199, 0.566, 2.966, 0xb7_b9_b8, false);
            } else {
                buildShowcaseBay(
                    builder,
                    u,
                    0.19,
                    width * 0.163,
                    0.486,
                    2,
                    4,
                    door ? 1 : -1,
                    0x93_99_9b,
                    3.078,
                    2,
                );
            }

            if (door) {
                buildStoop(builder, u, 0.109, 4.881, 0.487, 4, 0.159, 1.334, true);
                buildEntryLights(builder, u, 3.511, 0.693, 4.692);
            }
        }

        for (const [x, w, k] of [
            [-0.419, 3.806, 1],
            [-0.186, 5.973, 2],
            [0.195, 12.213, 3],
        ]) {
            sign(k, x * width, 4.223, 1.136, w, 1.197);
        }
    } else {
        for (let i = 0; i < 4; i++) {
            const u = (i - 1.5) * width * 0.244;

            buildShowcaseBay(
                builder,
                u,
                0.185,
                width * 0.213,
                0.476,
                2,
                4,
                i === 1 ? 1 : -1,
                zinc,
                3.073,
                2,
            );

            box(metal, ink, u + width * 0.112, 1.967, 0.385, 0.316, 3.671, 0.767);
        }

        buildStoop(builder, -width * 0.122, 0.174, 4.259, 0.476, 4, 0.149, 1.305, true);
        buildChannelLetters(builder, 'ГЛАЗА', -7.119, 4.26, 1.102, 3.538, 0.592, bone, ink, 0.121);
        sign(4, 1.514, 4.212, 1.145, 8.851, 1.128);
        sign(1, 8.317, 4.241, 1.149, 3.472, 1.117);
    }
};

const vinlab = (builder, sign) => {
    const {box, metal} = builder;
    band(builder, 0, 9.779, 0x46_35_44, 4.176, 1.163, 1.024);
    sign(5, 0, 4.186, 1.11, 8.882, 1.106);
    box(metal, ink, 0, 1.516, 0.064, 9.597, 4.192, 0.234);

    for (const s of both) {
        buildShowcaseBay(builder, s * 3.3, 0.28, 2.468, 0.822, 17, 2, -1, black, 2.657);
    }

    buildShowcaseBay(builder, 0, 0.27, 3.802, 0.693, 17, 4, 1, black, 2.841, 2);
    buildStoop(builder, 0, 0.072, 4.411, 0.693, 6, 0.157, 1.094, true);
    buildEntryLights(builder, 0, 3.524, 0.671, 4.883);
};

const shopsThirtyThree = (builder, sign) => {
    const {box, pose, metal, matte} = builder;
    pose(-20.211, 0, 0, 0, () => vizus(builder, 21.041, sign, false));
    buildCladding(builder, 0, 0.083, 19.354, -0.246, 3.741, ink, 1.15, 0.824);
    band(builder, -1.991, 14.921, silver, 4.229, 1.156, 1.106);
    buildShowcaseBay(builder, -4.24, 0.232, 6.879, 0.489, 6, 6, 1, 0x50_54_58, 3.029, 2);
    buildStoop(builder, -5.353, 0.117, 3.911, 0.489, 5, 0.145, 1.185, true);
    sign(6, -3.343, 4.217, 1.216, 7.137, 1.098);
    box(metal, black, 2.814, 1.814, 0.228, 4.893, 3.619, 0.243);
    buildCashPoint(builder, 1.729, 0.415, 0.212, red);
    buildCashPoint(builder, 3.298, 0.415, 0.212, red);
    buildStoop(builder, 2.681, 0.061, 3.717, 0.214, 3, 0.157, 1.223);

    for (const s of both) {
        box(metal, ink, 2.487 + s * 1.819, 1.69, 0.776, 0.257, 3.753, 1.624);
    }

    pose(9.766, 0, 0, 0, () => vinlab(builder, sign));
    // общий навес, но под ним отдельная лестница в каждый из двух тамбуров
    buildCladding(builder, 19.703, 0.043, 10.289, -0.381, 3.594, 0x4c_49_46);
    band(builder, 19.87, 10.856, silver, 4.194, 1.287, 1.543);

    for (const [x, j, w] of [
        [16.403, 7, 3.794],
        [19.89, 8, 2.978],
        [23.379, 9, 3.855],
    ]) {
        sign(j, x, 4.174, 1.624, w, 0.977);
    }

    for (const x of [14.803, 17.146, 19.164]) {
        box(matte, 0xca_9a_70, x, 2.047, 1.037, 0.497, 3.229, 0.636);
        box(metal, ink, x, 0.329, 1.036, 0.55, 1.223, 0.667);
    }

    buildShowcaseBay(builder, 16.081, 0.146, 2.878, 0.594, 20, 3, 1, ink, 2.871);
    buildShowcaseBay(builder, 21.774, 0.147, 3.999, 0.623, 3, 4, 1, walnut, 2.853, 2);
    buildStoop(builder, 16.082, 0.086, 2.865, 0.594, 5, 0.17, 1.704, true);
    buildStoop(builder, 21.631, 0.114, 3.998, 0.623, 6, 0.151, 1.591, true);
    buildEntryLights(builder, 20.724, 3.473, 1.274, 7.598, 4);
    buildTimberDeck(builder, 28.021, 0.067, 5.945, 1.796, 4.379, 0x68_53_4c);
    band(builder, 28.068, 5.896, 0x63_4d_46, 4.194, 1.197, 1.08);
    sign(10, 28.191, 4.183, 1.153, 5.469, 1.101);
    buildShowcaseBay(builder, 27.319, 0.345, 3.991, 0.377, 0, 3, 1, ink, 3.071);
    buildStoop(builder, 27.318, 0.214, 3.834, 0.377, 5, 0.145, 1.33, true);

    for (const q of both) {
        box(metal, 0x94_53_34, 28.074 + q * 2.788, 1.797, 0.394, 0.153, 4.268, 0.181);
    }
};

export const buildKosmonavtov33K1 = (builder, building) => {
    const {box, metal, pose} = builder;

    const sign = buildStoreStrips(builder, 'cosmonauts33', [
        'dixy',
        ['ВИЗУС', '213d79', 'ffffff', '∞'],
        ['КЛИНИКА', '213d79', 'ffffff'],
        ['МИКРОХИРУРГИИ', '213d79', 'ffffff'],
        ['ЦЕНТР ЗРЕНИЯ', '213d79', 'ffffff'],
        ['W+ ВИНЛАБ', '453241', 'fdf7f0'],
        ['Альфа-Банк', 'd7d8d6', 'cf1e2b'],
        ['Кондитерский дом', 'dedfdb', '9e283b', '', 'italic 700 88px Georgia'],
        ['У ПАЛЫЧА', 'dedfdb', '961d2c'],
        'vkus',
        ['Пивная №1', '614f46', 'fff9ec', 'СЕТЬ ПИВНЫХ МАГАЗИНОВ'],
    ]);

    buildArcadeShell(builder, corners(building, builder.f), 5.039, lead, (i, w, y) => {
        if (i === 5) {
            shopsThirtyThree(builder, sign);
        } else if (i === 6) {
            vizus(builder, w, sign, true);
        } else if (i === 7 || i === 8 || i === 9 || i === 10) {
            buildCladding(builder, 0, 0.047, w, 0.024, 3.626, 0xd1_d3_d5, 2.093, 0.439, ash);
            band(builder, 0, w + 0.341, orange, 4.233, 1.136, 0.604);
            const n = Math.max(Math.floor(w / 2.565), 1);

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);
                box(metal, ink, x, 1.983, 0.114, 1.879, 3.315, 0.17);
                box(metal, silver, x, 2.043, 0.239, 1.553, 2.966, 0.047);

                for (const hh of [0.76, 3.265]) {
                    box(metal, orange, x, hh, 0.27, 1.554, 0.412, 0.048);
                }
            }

            if (i === 8 || i === 10) {
                return;
            }

            if (i === 7) {
                buildShowcaseBay(builder, 0.179, 0.344, 3.496, 0.29, 17, 3, 1, lead, 3.214);
                buildStoop(builder, 0.179, 0.14, 4.838, 0.291, 3, 0.152, 1.617, true);
                sign(0, -0.078, 4.232, 0.721, 5.146, 1.19);
            } else {
                band(builder, 0.632, 3.048, orange, 2.701, 5.856, 1.099);
                sign(0, 0.622, 5.03, 1.238, 3.198, 1.064);
            }
        } else if (i === 4) {
            buildTimberDeck(builder, 0, 0.011, w, 1.991, 4.704, 0x68_53_4c);
            band(builder, 0, w + 0.071, 0x4c_42_3e, 4.391, 0.509, 0.31);

            for (const x of [-4.711, 3.816]) {
                buildCondensers(builder, x, 0.426, 3.675, 3, 1.054);
            }
        } else if (w > 6.946) {
            buildCargoDoor(builder, 0, 0.107, 3.516, y, 2.918, zinc, false);
        }
    });

    pose(-48.933, 0, 3.442, 0.836, () => {
        box(metal, orange, 0, 2.416, 0, 2.363, 5.434, 1.074);
        sign(0, 0, 4.654, 0.667, 2.626, 1.05);
        buildStoop(builder, 2.775, 0.02, 3.104, 0.263, 3, 0.144, 1.217);
    });
};

const marketSign = (builder, x, y, z, w, sign) => {
    const {box, metal} = builder;
    buildCloverSign(builder, x - w * 0.202, y, z, w * 0.563, 1.063, true);

    buildChannelLetters(
        builder,
        'СУПЕРМАРКЕТ',
        x + w * 0.242,
        y,
        z,
        w * 0.293,
        0.779,
        0x6a_b2_35,
        0x29_3d_32,
        0.119,
    );

    sign(0, x + w * 0.457, y, z + 0.118, 1.428, 1.277);
    box(metal, sea, x, y, z - 0.124, w + 0.332, 1.594, 0.137);
};

const virtus = (builder, w, sign) => {
    buildCladding(builder, 0, 0.066, w, -0.219, 3.718, cream, 1.269, 1.07, ash);
    band(builder, 0, w + 0.397, sea, 4.386, 1.691, 1.052);
    sign(1, -2.131, 4.392, 1.167, 6.071, 1.268);
    sign(2, 4.531, 4.397, 1.173, 6.915, 1.253);
    sign(3, -3.665, 2.98, 0.314, 3.542, 0.484);
    sign(4, -0.314, 2.962, 0.316, 2.568, 0.504);
    sign(5, -0.4, 2.349, 0.318, 2.632, 0.392);
    sign(6, -3.577, 2.379, 0.31, 3.013, 0.44);
    buildAirConditioner(builder, -6.564, 2.801, 0.191);
    buildShowcaseBay(builder, 5.304, 0.193, 5.371, 0.322, 6, 5, 1, ink, 2.95, 2);

    buildChannelLetters(
        builder,
        'ВИРТУС',
        5.186,
        3.157,
        0.422,
        3.756,
        0.583,
        0xd6_a8_52,
        ink,
        0.121,
    );

    buildEntryLights(builder, 5.164, 3.407, 0.836, 6.321, 5);
    buildStoop(builder, 4.891, 0.105, 4.734, 0.324, 4, 0.154, 1.486, 'right');
    builder.pose(2.517, -0.203, 0.922, 0, () => ramp(builder, 0, 0, 0.527, 7.486, -1, turquoise));
};

export const buildKosmonavtov41K1Virtus = (builder, building) => {
    const {box, metal, pose} = builder;

    const sign = buildStoreStrips(builder, 'cosmonauts41', [
        ['◔ 24', '2d424a', 'ffffff'],
        ['САЛОН ДЛЯ СОБАК', '33464e', 'f4f4ee', 'МИЛОРД'],
        ['ВИРТУС', '33464e', 'f6f7fa', 'ТОРГОВЫЙ ЦЕНТР'],
        ['WILDBERRIES', 'c7beb0', 'ece5ff'],
        ['OZON', 'c7beb0', 'ffffff'],
        'ymarket',
        ['← Ремонт часов', 'c7beb0', 'f6f5f2'],
        'fourPaws',
        ['ветеринарный центр', '0b5950', 'ffffff', 'ВЕТАПТЕКА'],
        ['ТЦ ВИРТУС', '23366e', 'ffffff'],
        'ozon',
        'berries',
        ['ФОТО', 'db3129', 'ffffff'],
        ['АТЕЛЬЕ', 'f3cd46', '222329'],
        ['ОПТИКА', '616980', 'ffffff'],
        ['СТРИЖКА', 'efedf4', '2b3c70'],
    ]);

    buildArcadeShell(builder, corners(building, builder.f), 5.347, cream, (i, w, y) => {
        if (i === 5) {
            virtus(builder, w, sign);
            return;
        }

        if (i === 4) {
            const offset = w * 0.5;
            buildCladding(builder, 0, 0.047, w, -0.349, 4.984, 0xeb_e6_d9, 1.316, 0.967, silver);

            for (let j = 0; j < 7; j++) {
                const x = -offset + 2.129 + j * 3.526;

                buildShowcaseBay(
                    builder,
                    x,
                    0.244,
                    1.469,
                    0.351,
                    19,
                    j === 0 ? 2 : 1,
                    j === 0 ? 0 : -1,
                    bone,
                    2.856,
                );

                if (!j) {
                    buildStoop(builder, x, 0.15, 3.195, 0.352, 4, 0.149, 1.512, true);
                }
            }

            band(builder, -offset + 4.909, 10.417, green, 4.268, 1.704, 1.93);
            sign(7, -offset + 2.07, 4.283, 2.041, 4.312, 1.212);
            sign(8, -offset + 7.109, 4.24, 2.05, 5.201, 1.224);
            buildEntryLights(builder, -offset + 4.291, 3.356, 1.356, 8.717, 5);
            return;
        }

        if (i === 13 || i === 14) {
            if (i === 14) {
                buildCladding(builder, 0, 0.094, w, 0, 4.844, ash);
                buildCondensers(builder, 0.081, 0.224, 3.743, 6, 1.765);
            } else {
                const x = -2.51;
                box(metal, ash, x, 3.617, 0.106, 6.724, 5.687, 0.387);
                sign(9, x, 4.682, 0.413, 6.251, 1.064);

                for (let j = 0; j < 6; j++) {
                    sign(
                        j + 10,
                        x + ((j % 3) - 1) * 2.107,
                        3.689 - 0.844 * Math.floor(j / 3),
                        0.409,
                        2.046,
                        0.762,
                    );
                }

                for (const s of both) {
                    box(metal, ink, x + 3.379 * s, 3.297, 0.14, 0.123, 6.457, 0.114);
                }

                for (const s of both) {
                    box(metal, ash, x + s * 2.896, 5.741, 0.177, 0.084, 1.114, 0.149);
                }

                buildCargoDoor(builder, 3.093, 0.236, 3.59, y + 0.083, 3.095, lead, false);
            }

            return;
        }

        if (i >= 6 && i <= 12) {
            buildCladding(builder, 0, 0.06, w, -0.274, 3.717, cream, 1.42, 0.887, ash);
            band(builder, 0, w + 0.211, sea, 4.354, 1.714, 1.161);
            const n = Math.ceil(w / 6.948);

            for (let j = 0; j < n; j++) {
                const x = -w * 0.5 + ((j + 0.024) * w) / n;
                box(metal, sea, x, 1.659, 0.188, 0.243, 4.139, 0.409);
                box(builder.granite, stone, x, 0.025, 0.176, 0.468, 0.86, 0.521);
            }

            box(builder.granite, zinc, 0, -0.069, 0.18, w, 0.913, 0.167);

            if (i === 7) {
                buildCondensers(builder, 2.723, 0.221, 3.076, 4, 1.062);
                marketSign(builder, -1.519, 4.363, 1.347, 24.241, sign);
                buildShowcaseBay(builder, 9.69, 0.271, 6.303, 0.515, 16, 6, 2, sea, 2.846, 2);
                buildStoop(builder, 9.69, 0.272, 6.74, 0.515, 5, 0.144, 1.395, 'left');
                buildEntryLights(builder, 9.676, 3.441, 0.873, 6.891, 4);
            } else if (i === 10 || i === 11) {
                buildShowcaseBay(
                    builder,
                    i === 10 ? 1.629 : 0,
                    0.281,
                    4.275,
                    0.524,
                    16,
                    4,
                    -1,
                    ash,
                    2.763,
                );
            } else if (i === 12) {
                buildCondensers(builder, 1.291, 0.221, 2.848, 3, 1.217);
            }
        }
    });

    pose(-25.643, 0, 14.879, 0.076, () => {
        band(builder, 0, 25.104, sea, 4.357, 1.724, 1.424);
        marketSign(builder, 0, 4.361, 1.591, 23.684, sign);
    });

    buildKosmonavtovArchedHouse(builder, building);
};
