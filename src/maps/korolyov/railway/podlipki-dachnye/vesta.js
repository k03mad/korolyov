import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';
import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {podlipkiVestaWalls, podlipkiVestaPosts} from './station-square-plan.js';

const {PI} = Math;
const blue = 0x15_58_a5;
const cobalt = 0x06_43_83;
const navy = 0x12_37_5a;
const slate = 0x56_59_5f;
const iron = 0x31_34_3c;
const white = 0xff_f9_f0;
const milk = 0xe3_e2_d9;
const pink = 0xd5_1b_68;
const red = 0xe0_18_28;
const cream = 0xff_df_96;
const apricot = 0xf1_5f_1a;
const cafe = 0x47_36_33;
const bark = 0x74_44_26;
const brown = 0x5c_40_2c;

const tenants = [
    ['ВЫДАЧА ЗАКАЗОВ', '1a294c', 'f8f6df'],
    'ozon',
    'magnit',
    'cosmetic',
    ['МТС', 'df0b19', 'f8f4ed'],
    ['ЦВЕТЫ', 'c9236c', 'fff1fe'],
    ['Мясной дом', '0b2f48', 'a9e33f', 'МЯСО И КОЛБАСЫ'],
    ['Ломбард', '117140', 'ffdd5f'],
    ['История со вкусом', '4b3935', 'f5efdd', '', 'normal 83px Georgia'],
    ['Мир посуды', '1c5779', 'efe9e2'],
    ['ЧЕБУРЕЧНАЯ', 'bc2123', 'fff7dd'],
    ['t2', '15151c', 'ffffff'],
    ['ВЫПЕЧКА', '24324b', 'fffbce', 'Пекарня ВЕСТА'],
    ['СВЕЖИЙ ХЛЕБ', '765939', 'f6edce'],
    ['до 20%', '422c24', 'f8f1d7', 'СКИДКА НА ВЫНОС'],
    ['КОМБО', 'e8e2d3', '842122', 'ОБЕДЫ С 12 ДО 16'],
    ['АРЕНДА', 'f6ecda', 'a42121', 'ТОРГОВАЯ ГАЛЕРЕЯ'],
    ['РЕМОНТ', '366392', 'ffffff', 'ТЕЛЕФОНОВ'],
    ['Фото', '202a49', 'ffffe3', 'КСЕРОКОПИЯ'],
];

const nameOnRoof = (builder, x, y, z, w, a = 0) => {
    const {box, metal, lamp} = builder;

    builder.pose(x, y, z, a, () => {
        for (const s of [-1, 1]) {
            const u = s * w * 0.42;
            box(metal, iron, u, 0.912, 0, 0.071, 1.836, 0.068);
            builder.rod(metal, slate, [u, 0, -1.621], [u, 1.822, -0.015], 0.05);

            box(
                lamp,
                builder.light(s > 0 ? blue : 0xd4_3a_32),
                -w * 0.428 + (s > 0 ? 0.258 : 0),
                1.363,
                0.062,
                0.395,
                0.952,
                0.168,
            );
        }

        for (const h of [0.822, 1.529]) {
            box(metal, slate, 0, h, -0.072, w, 0.049, 0.043);
        }

        buildChannelLetters(
            builder,
            'ВЕСТА',
            w * 0.064,
            1.265,
            0.032,
            w * 0.79,
            1.016,
            0x1f_76_b4,
            0x12_37_4b,
            0.215,
        );
    });
};

const vases = (builder, base, width) => {
    const {box, matte, level} = builder;

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const u = s * (width * 0.263 + 0.54 * i);
            box(matte, bark, u, base + 0.244, 1.039, 0.525, 0.518, 0.546);
            level(175);

            for (let k = 0; k < 6; k++) {
                box(
                    matte,
                    k % 2 ? 0xa4_76_4c : 0x9a_6b_45,
                    u - 0.007,
                    base + 0.065 + k * 0.083,
                    1.051,
                    0.543,
                    0.061,
                    0.55,
                );
            }

            level();
            builder.orb(matte, 0x3c_64_2a, u, base + 0.63, 1.044, 0.384, 0.419, 0.377, 9);
        }
    }
};

const villa = (builder, w, base, sign) => {
    const {box, metal, matte} = builder;

    buildShopBay(builder, 0, 0.074, w - 0.121, base + 0.232, 2.994, {
        n: 7,
        door: 3,
        id: 11,
        sill: 0.388,
        doorFrame: bark,
        frame: brown,
    });

    box(metal, cafe, 0, base + 3.696, 0.117, w + 0.33, 1.416, 0.467);
    box(metal, cafe, 0, base + 2.626, 0.281, w - 1.618, 0.639, 0.253);
    sign(8, 0, base + 2.659, 0.427, 4.244, 0.518, 0.01);

    for (const [i, t] of ['ВИЛЛА', 'ПОДЛИПКИ'].entries()) {
        buildChannelLetters(
            builder,
            t,
            0.322,
            base + 3.973 - i * 0.431,
            0.362,
            i ? 2.54 : 1.75,
            0.338,
            white,
            brown,
            0.087,
        );
    }

    for (const x of [-1.849, -1.108]) {
        box(metal, cream, x, base + 3.758, 0.427, 0.118, 0.818, 0.104);
    }

    for (const y of [3.419, 4.097]) {
        box(metal, cream, -1.481, base + y, 0.429, 0.775, 0.135, 0.107);
    }

    box(metal, brown, 0, base + 3.021, 0.651, 2.21, 0.085, 1.335, 0, 0.079);

    for (let i = 0; i < 3; i++) {
        box(
            builder.concrete,
            slate,
            0,
            base - 0.034 + i * 0.119,
            1.046 - 0.313 * i,
            2,
            0.122,
            0.617,
        );
    }

    box(matte, iron, 0, base + 0.052, 0.182, 2.587, 0.148, 0.39);
    vases(builder, base, w);
};

const coffee = 0x38_28_20;

const poster = (builder, sign, key, x, y, z, width = 0.974) => {
    builder.box(builder.metal, navy, x, y, z, width + 0.147, 1.453, 0.047);

    builder.box(
        builder.matte,
        key === 16 ? 0xee_e9_e1 : coffee,
        x,
        y,
        z + 0.035,
        width,
        1.331,
        0.044,
    );

    sign(key, x, y + 0.31, z + 0.069, width, 0.421, 0);

    for (let i = 1; i < 5; i++) {
        builder.box(
            builder.matte,
            key === 16 ? 0x46_61_76 : 0xc2_aa_8d,
            x,
            y + 0.157 - i * 0.129,
            z + 0.071,
            width * (i === 4 ? 0.373 : 0.687),
            i === 4 ? 0.083 : 0.031,
            0.009,
        );
    }
};

const shopGlass = (builder, sign, mid, d, base, id, n, show, door = -1) => {
    const step = d / n;

    buildShopBay(builder, mid, 0.044, d - 0.055, base + 0.204, 2.811, {
        n,
        door,
        id,
        frame: cobalt,
        doorFrame: id === 11 ? brown : navy,
        sill: 0.177,
    });

    for (let j = 0; j < n; j += 2) {
        const x = mid + step * (j + 0.5 - n * 0.5);

        if (j === door) {
            continue;
        }

        builder.box(builder.metal, blue, x, base + 2.71, 0.221, step - 0.076, 0.511, 0.117);

        if (show >= 0) {
            builder.level(195);

            let posterId;

            if (j && show === 16) {
                posterId = 17;
            } else {
                posterId = j && show === 14 ? 15 : show;
            }

            poster(builder, sign, posterId, x, base + 1.611, 0.238, Math.min(1.121, step - 0.13));

            builder.level();
        }
    }
};

const front = (builder, sign, w, base) => {
    const {box, metal, matte, light, lamp} = builder;
    const l = -w * 0.5;
    const at = x => l + x - 4.324;

    const row = [
        [4.324, 17.119, 9, 0x24_5d_70, 25, 10, 9, 5],
        [17.119, 27.15, 13, 0x73_51_38, 4, 8, -1, 2],
        [27.15, 34.668, 18, 0x24_3b_62, 25, 6, 17, 5],
        [34.668, 41.24, 17, 0x36_58_77, 24, 5, 16, 3],
        [41.24, 46.84, 1, 0x15_31_56, 24, 4, 18, 1],
        [46.84, 53.42, 2, red, 16, 5, 16, 2],
        [53.42, 58.951, 3, pink, 6, 4, -1, 2],
        [58.951, 62.851, 4, red, 26, 3, -1, 0],
        [62.851, 68.811, 5, 0xd0_31_73, 19, 5, 14, -1],
    ];

    for (const [a, b, id, tone, room, n, rowPoster, door] of row) {
        const x = at((a + b) * 0.5);
        const d = b - a;
        shopGlass(builder, sign, x, d, base, room, n, rowPoster, door);
        box(metal, tone, x, base + 3.695, 0.122, d + 0.013, 1.434, 0.463);

        if (id === 1) {
            buildChannelLetters(
                builder,
                'OZON',
                x,
                base + 3.661,
                0.397,
                3.717,
                0.63,
                white,
                0x9b_2c_5e,
                0.13,
            );
        } else if (id === 4 || id === 5) {
            buildChannelLetters(
                builder,
                id === 4 ? 'МТС' : 'ЦВЕТЫ',
                x,
                base + 3.666,
                0.369,
                id === 4 ? 2.84 : 3.156,
                id === 4 ? 0.769 : 0.534,
                white,
                cafe,
                0.13,
            );
        } else if (id === 3) {
            box(metal, white, x - 1.947, base + 3.729, 0.374, 0.651, 0.649, 0.117);
            box(metal, pink, x - 1.947, base + 3.729, 0.443, 0.512, 0.51, 0.077);

            buildChannelLetters(
                builder,
                'М',
                x - 1.947,
                base + 3.73,
                0.491,
                0.354,
                0.342,
                white,
                brown,
                0.061,
            );

            buildChannelLetters(
                builder,
                'КОСМЕТИК',
                x + 0.399,
                base + 3.728,
                0.384,
                3.318,
                0.483,
                white,
                brown,
                0.124,
            );
        } else {
            sign(id, x, base + 3.714, 0.374, Math.min(5.714, d - 0.247), 0.977, 0);
        }

        if (door >= 0) {
            const u = x + ((door + 0.5 - n * 0.5) * d) / n;
            box(lamp, light(0xff_ef_d5, 0.978), u, base + 2.948, 0.484, 1.119, 0.053, 0.108);
            box(builder.concrete, 0xa3_9d_8d, u, base + 0.06, 0.454, d / n + 0.42, 0.176, 1.14);
        }
    }

    for (const [a, b, i] of [
        [45.042, 53.284, 11],
        [53.285, 58.774, 6],
        [62.152, 68.518, 7],
    ]) {
        const x = at((a + b) * 0.5);
        sign(i, x, base + 2.62, 0.381, b - a, 0.656);
    }

    for (const x of [at(8.13), at(28.53), at(39.526)]) {
        box(matte, slate, x, base + 1.241, 0.137, 0.69, 2.991, 0.313);
    }
};

const taxiSide = (builder, w, base, sign) => {
    const {box, metal, light, level} = builder;
    const h = base + 3.687;
    const d = w * 0.5;
    buildTowerWindows(builder, 0, 0.115, w, base + 0.146, 3.097, 1, 0x85_8d_94);
    shopGlass(builder, sign, -d + 3.108, 6.218, base, 11, 5, 14);
    box(metal, cafe, -d + 2.241, h, 0.115, 4.496, 1.42, 0.482);
    buildChannelLetters(builder, 'КАФЕ', -d + 2.491, h, 0.393, 1.676, 0.431, white, bark, 0.095);
    const right = d - 6.731;
    box(metal, red, -d + 6.701, h, 0.114, 4.484, 1.417, 0.474);
    sign(2, -d + 6.718, h, 0.374, 4.482, 0.899, 0);
    box(metal, pink, -d + 10.822, h, 0.113, 3.772, 1.418, 0.461);
    sign(3, -d + 10.822, h, 0.376, 3.779, 0.774, 0);
    box(metal, navy, right + 3.373, h, 0.111, 6.778, 1.415, 0.478);

    buildChannelLetters(
        builder,
        'ПЕКАРНЯ ВЕСТА',
        right + 3.451,
        h,
        0.363,
        5.567,
        0.477,
        white,
        iron,
        0.092,
    );

    const window = right + 1.436;
    box(builder.matte, iron, window, base + 1.663, 0.14, 1.796, 1.161, 0.209);
    box(builder.glass, 0x27_3b_4d, window, base + 1.537, 0.252, 1.429, 0.791, 0.112);
    box(metal, blue, window, base + 1.141, 0.471, 2.097, 0.126, 0.754);
    sign(10, window, base + 2.068, 0.308, 1.582, 0.335, 0.043);
    box(metal, iron, window - 2.566, base + 2.173, 0.177, 3.164, 0.387, 0.146);

    builder.panel(
        builder.letters('ЧЕБУРЕКИ • ГОРЯЧИЕ ПИРОЖКИ'),
        light(0xf1_47_10, 1.687),
        window - 2.566,
        base + 2.214,
        0.268,
        3.037,
        0.196,
    );

    for (let i = 0; i < 3; i++) {
        box(
            builder.concrete,
            0x7d_7e_7b,
            window,
            base + 0.041 + i * 0.118,
            1.721 - i * 0.244,
            3.727,
            0.152 - i * 0.059,
            0.683,
        );
    }

    for (let i = 0; i < 6; i++) {
        box(
            metal,
            0xd3_da_db,
            window + i * 1.017,
            base + 2.833,
            0.746,
            1.019,
            0.063,
            1.504,
            0,
            0.173,
        );
    }

    level(167);

    for (let i = 0; i < 4; i++) {
        box(metal, blue, window - 1.394, base + 0.378, 1.519 - i * 0.174, 0.073, 0.751, 0.084);
    }

    box(metal, navy, window - 1.394, base + 0.729, 1.114, 0.078, 0.073, 1.65, 0, 0.226);
    level();
};

const chains = builder => {
    const {metal, rod, drum, level, ground} = builder;
    level(193);

    for (const row of podlipkiVestaPosts) {
        for (const [i, [x, z]] of row.entries()) {
            const y = ground(x, z);

            streetPart(
                builder,
                x,
                z,
                'bollard',
                () => {
                    drum(metal, cobalt, x, y + 0.498, z, 0.054, 1.032, 0.053, 7);

                    for (const h of [0.425, 0.867, 1.012]) {
                        drum(metal, apricot, x, y + h, z, 0.061, 0.037, 0.063, 7);
                    }

                    builder.orb(metal, apricot, x, y + 1.061, z, 0.069, 0.077, 0.069, 6);

                    const half = (to, k) => {
                        if (!to) {
                            return;
                        }

                        const [u, v] = to,
                            b = ground(u, v) - y;

                        let last = [x, y + 0.942, z];

                        for (let j = 1; j <= 4; j++) {
                            const t = j / 8;

                            const next = [
                                x + t * (u - x),
                                y + 0.942 + t * b - t * (1 - t) * k,
                                z + t * (v - z),
                            ];

                            rod(metal, milk, last, next, 0.036, 0.032);
                            last = next;
                        }
                    };

                    half(row[i - 1], 1.103);
                    half(row[i + 1], 1.103);
                },
                y,
            );
        }
    }

    level();
};

export const buildPodlipkiVesta = builder => {
    const {box, metal, ground} = builder;
    const sign = buildStoreStrips(builder, 'grabina-vesta', tenants);
    const base = ground(55, -61.989);

    buildArcadeShell(builder, podlipkiVestaWalls, base + 4.419, 0x84_95_9f, (i, w, floor) => {
        if (i === 1) {
            taxiSide(builder, w, floor, sign);
        } else if (i === 2) {
            villa(builder, w, floor, sign);
        } else if (i === 3) {
            front(builder, sign, w, base);
        } else {
            box(metal, blue, 0, base + 4.11, 0.073, w + 0.011, 0.559, 0.254);

            if (w > 12) {
                for (let x = 3; x < w - 2; x += 6.704) {
                    box(metal, slate, x - w * 0.5, floor + 1.164, 0.097, 1.732, 2.409, 0.17);
                    box(metal, iron, x - w * 0.5, floor + 2.44, 0.43, 2.158, 0.137, 1.278);
                }

                buildRainPipe(builder, w * 0.5 - 0.607, 4.257, 0.161, floor + 0.268);
            }
        }
    });

    nameOnRoof(builder, 56.416, base + 4.421, -62.511, 5.491);

    for (let j = 0; j < 4; j++) {
        box(metal, slate, 15 + j * 7.771, base + 4.574, -69.716, 3.683, 0.396, 2.951);
    }

    chains(builder);
};

// blue cantilever over the two rows of office glazing on the station side
export const buildPodlipkiVestaOffice = builder => {
    const {ground, box, rod, skin, metal, matte, level} = builder;
    const y = ground(39.919, -38.927);

    const sky = 0x5d_a2_c7,
        steelShade = 0x60_5e_58;

    builder.pose(39.981, y, -38.925, -PI * 0.5 - 0.021, () => {
        box(matte, 0xe5_e6_e2, 0, 4.173, -9.207, 17.428, 9.112, 18.308);
        box(metal, 0x73_7e_85, 0, 8.756, -9.08, 17.61, 0.148, 18.481);

        for (const s of [-1, 1]) {
            builder.pose(8.709 * s, 0, -9.193, -PI * 0.5 * s, () => {
                box(metal, sky, 0, 0.587, 0, 18.376, 1.357, 0.132);

                for (let j = 0; j < 2; j++) {
                    buildShopBay(builder, s * 2.7, 0.083, 10.05, 1.197 + j * 3.467, 2.214, {
                        n: 8,
                        frame: slate,
                        id: 6,
                        transom: 1.824,
                    });
                }

                box(metal, sky, 0, 8.534, 0, 18.279, 0.487, 0.236);
            });
        }

        box(matte, sky, 5.639, 4.636, 0.094, 6.311, 9.49, 0.586);
        box(metal, sky, 0, 0.483, 0.01, 17.449, 1.561, 0.159);
        buildTowerWindows(builder, -2.899, 0.092, 11.538, 1.176, 7.372, 1, 0xe6_e5_e3);

        buildShopBay(builder, -2.594, 0.137, 10.121, 4.854, 2.053, {
            n: 10,
            id: 6,
            frame: slate,
            transom: 1.713,
            tint: 0x84_85_82,
        });

        for (let i = 0; i < 10; i++) {
            const x = -7.147 + i * 1.012;

            box(
                matte,
                i % 3 ? 0xb7_b9_b8 : 0x96_94_93,
                x,
                6.127,
                0.211,
                0.886,
                i === 3 ? 0.713 : 1.439,
                0.042,
            );
        }

        buildShopBay(builder, -2.098, 0.124, 7.905, 0.894, 2.337, {
            n: 7,
            id: 6,
            frame: slate,
            door: 6,
        });

        buildShopBay(builder, -7.545, 0.116, 1.602, 0.318, 2.436, {
            n: 1,
            id: 1,
            frame: slate,
            door: 0,
        });

        box(metal, white, 1.842, 1.389, 0.336, 1.46, 2.65, 0.226);
        box(metal, white, 1.842, 1.396, 0.474, 1.249, 2.534, 0.081);

        const ribs = Array.from({length: 13}, (_, i) => [
            -1.576 + 0.889 * i,
            8.666 + 0.548 * Math.sin((PI * i) / 12),
            0.656 + i * 0.046,
        ]);

        for (let i = 1; i < ribs.length; i++) {
            const [x, h, z] = ribs[i - 1],
                [u, k, v] = ribs[i];

            skin(metal, sky, [
                [
                    [x, h, z],
                    [u, k, v],
                ],
                [
                    [x, h + 1.236, z],
                    [u, k + 1.236, v],
                ],
            ]);

            skin(metal, 0x36_79_9e, [
                [
                    [x, h, -0.38],
                    [u, k, -0.38],
                ],
                [
                    [x, h, z],
                    [u, k, v],
                ],
            ]);
        }

        const a = 6.113;

        skin(metal, 0xe0_53_24, [
            [
                [a - 0.083, 1.607, 0.444],
                [a + 0.09, 1.607, 0.444],
            ],
            [
                [a - 1.715, 8.513, 0.444],
                [a + 1.546, 8.513, 0.444],
            ],
        ]);

        box(metal, sky, a, 6.095, 0.513, 2.451, 1.969, 0.151);

        for (const s of [-1, 1]) {
            for (let i = 0; i < 8; i++) {
                const q = (PI * i) / 8,
                    r = (PI * (i + 1)) / 8;

                rod(
                    metal,
                    navy,
                    [a + 1.014 * Math.cos(q), 6.512 + s * 0.892 * Math.sin(q), 0.661],
                    [a + 1.014 * Math.cos(r), 6.512 + s * 0.892 * Math.sin(r), 0.661],
                    0.11,
                    0.141,
                );
            }
        }

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                i === 1 ? navy : 0x9c_a6_aa,
                a,
                5.394 + 0.189 * i,
                0.692,
                2.106,
                0.102,
                0.127,
            );
        }

        for (const [x, w, h] of [
            [-0.613, 8.321, 3.319],
            [-7.591, 3.131, 2.871],
        ]) {
            const samples = Array.from({length: 12}, (_, i) => [
                x + w * (i / 11 - 0.5),
                h + 0.592 * Math.sin((PI * i) / 11),
            ]);

            skin(
                metal,
                0x25_62_82,
                [0.039, 1.623].map(z => samples.map(([u, v]) => [u, v, z])),
                true,
            );

            for (let i = 1; i < samples.length; i++) {
                rod(metal, navy, [...samples[i - 1], 1.611], [...samples[i], 1.611], 0.181, 0.119);
            }
        }

        box(metal, 0x95_6f_4e, -1.496, 0.551, 0.211, 8.85, 0.428, 0.109);
        level(123);

        for (let i = 0; i < 42; i++) {
            box(metal, steelShade, -5.993 + i * 0.155, 1.963, 0.297, 0.018, 2.035, 0.037);
        }

        for (let i = 0; i < 4; i++) {
            box(metal, steelShade, -2.445, 1.019 + i * 0.619, 0.322, 7.19, 0.022, 0.021);
        }

        for (const s of [-1, 1]) {
            const x = -0.412 + s * 2.661;

            for (let j = 0; j < 4; j++) {
                box(metal, slate, x, 0.458 + 0.105 * j, 1.382 - 0.339 * j, 0.043, 1.102, 0.042);
            }

            rod(metal, slate, [x, 0.933, 1.471], [x, 1.307, 0.275], 0.054);
        }

        level();
        nameOnRoof(builder, -4.137, 9.096, -1.233, 8.653);

        for (let i = 0; i < 4; i++) {
            box(
                builder.concrete,
                slate,
                -0.412,
                0.027 + i * 0.138,
                1.236 - i * 0.298,
                6.171,
                0.167,
                0.582,
            );
        }

        level(209);

        for (let i = 0; i < 24; i++) {
            box(metal, 0xb6_b8_b2, -8.517 + i * 0.714, 7.774, 0.041, 0.018, 1.791, 0.077);
        }

        for (const x of [3.856, 8.133]) {
            buildRainPipe(builder, x, 8.804, 0.349);
        }

        level();
    });
};
