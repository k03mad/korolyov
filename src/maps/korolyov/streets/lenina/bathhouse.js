import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildGardenTable,
    buildParasol,
    buildFlowerPot,
} from '../../../../city/shops/summer-terrace.js';

const {PI} = Math,
    sides = [-1, 1];

const straw = 0xeb_d8_af;
const cream = 0xe6_d6_bc;
const plaster = 0xdc_ce_a9;
const wood = 0x9b_57_35;
const mahogany = 0x75_3a_22;
const roof = 0x61_36_32;
const warm = 0xea_de_d2;
const iron = 0x39_38_39;
const steel = 0x6a_65_61;
const maroon = 0x97_47_37;
const amber = 0xf5_c6_79;

const tiles = (builder, x, z, w, base, top, color, tile) => {
    if (tile !== wallFinish.siding) {
        return buildElevation(builder, {
            w,
            n: 1,
            x,
            z,
            base,
            h: top - base,
            rows: 1,
            width: 0,
            tile,
            color,
        });
    }

    builder.box(builder.matte, color, x, (base + top) * 0.5, z, w, top - base, 0.097);
    builder.level(106);

    for (let y = base + 0.157; y < top; y += 0.155) {
        builder.box(builder.matte, 0xae_9e_87, x, y, z + 0.056, w, 0.014, 0.013);
    }

    builder.level();
};

const banner = (builder, x, z) => {
    const {metal, rod} = builder;
    rod(metal, 0xda_c7_a0, [x, 3.994, z], [x, 4.988, z + 1.191], 0.046, 0.044, 8);

    for (const [i, t] of [0xf8_f8_ed, 0x22_4b_af, 0xe9_21_27].entries()) {
        const row = y =>
            Array.from({length: 10}, (_, k) => {
                const u = k / 9;

                return [
                    x - u * 1.126,
                    4.99 - y * 0.294 - u * 0.597 + 0.078 * Math.sin(u * 6 + y * 0.29),
                    z + 1.191 - y * 0.346 + u * 0.14 * Math.cos(u * 11),
                ];
            });

        builder.skin(builder.matte, t, [row(i + 1), row(i)]);
    }
};

const door = (builder, x, y, z, sign, i) => {
    const {box, metal} = builder;
    box(metal, 0x59_3e_32, x, y + 1.106, z, 1.142, 2.231, 0.129);

    for (const s of sides) {
        box(metal, warm, x + s * 0.56, y + 1.107, z + 0.097, 0.076, 2.197, 0.088);
    }

    box(metal, steel, x + 0.401, y + 1.048, z + 0.129, 0.052, 0.223, 0.068);
    box(metal, 0x51_2d_28, x, y + 2.34, z + 0.421, 4.673, 0.129, 1.046, 0, 0.298);
    box(metal, 0x73_43_42, x, y + 2.217, z + 0.912, 4.731, 0.189, 0.107);

    box(
        builder.lamp,
        builder.light(0xff_ec_c8, 0.83),
        x,
        y + 2.276,
        z + 0.388,
        0.536,
        0.036,
        0.089,
    );

    for (const s of sides) {
        builder.rod(
            metal,
            iron,
            [x + s * 1.873, y + 1.665, z],
            [x + s * 1.873, y + 2.255, z + 0.774],
            0.033,
        );

        sign(i + (s > 0 ? 1 : 0), x + s * 1.124, y + 1.434, z + 0.129, 0.741, 0.669, 0.037);
    }

    builder.level(145);

    for (let j = 0; j < 20; j++) {
        box(
            metal,
            roof,
            x - 2.214 + j * 0.233,
            y + 2.417,
            z + 0.411,
            0.037,
            0.036,
            1.049,
            0,
            0.298,
        );
    }

    builder.level();
};

const wingWall = (builder, w, k) => {
    const {box, matte} = builder;
    tiles(builder, 0, 0.044, w, -0.377, 4.934, cream, wallFinish.squares);
    box(matte, maroon, 0, 0.154, 0.087, w + 0.036, 1.458, 0.098);
    box(matte, roof, 0, 4.9, 0.126, w + 0.092, 0.134, 0.227);

    for (const x of k === 1 ? [-2.556, 0.154, 2.817] : [-2.241, 1.196, 4.633]) {
        box(matte, 0xe9_e9_de, x, 1.697, 0.147, 1.966, 1.271, 0.077);
        box(builder.glass, 0x7d_8c_88, x, 1.72, 0.218, 1.819, 1.059, 0.076);
        box(matte, warm, x, 1.857, 0.286, 1.813, 0.063, 0.071);
        box(matte, warm, x, 1.037, 0.313, 2.113, 0.09, 0.323);
    }
};

export const buildLenina12Bathhouse = builder => {
    const {box, matte, metal} = builder;

    const ad = buildStoreStrips(builder, 'baths', [
        ['БАНИ', '7f9d55', 'faf2cb', 'РЕЖИМ РАБОТЫ'],
        ['ПАРНАЯ', 'fbecce', '8c3a2c', 'ДОБРО ПОЖАЛОВАТЬ'],
        ['БИЛЕТЫ', 'd3c290', '58301e', 'В КАССЕ'],
        ['КАССА', 'efe7d8', '8b382b', 'БАНИ НА ЛЕНИНА'],
    ]);

    const cap = steel;
    box(matte, straw, 2.679, 3.481, 0, 55.409, 7.833, 20.18);
    box(metal, cap, 2.719, 7.386, 0, 55.587, 0.179, 20.533);

    const sections = [
        [-0.112, 60.301, 10.163],
        [-0.112, 60.171, -10.193],
    ];

    for (const [x, w, z] of sections) {
        builder.pose(x, 0, z, z > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                x: z > 0 ? 6.44 : 1.824,
                z: 0.047,
                w: 46.712,
                base: 0.556,
                h: 3.344,
                n: 13,
                width: 1.074,
                height: 1.522,
                rows: 2,
                kind: wallStyle.flat,
                color: straw,
                tile: wallFinish.render,
            });

            tiles(
                builder,
                z > 0 ? -21.061 : 25.604,
                0.053,
                8.796,
                0.57,
                7.338,
                straw,
                wallFinish.siding,
            );

            box(matte, maroon, 0, 0.062, 0.083, w, 1.224, 0.134);

            for (const a of [-23.746, -15.521, 2.321, 16.891, 29.469]) {
                buildRainPipe(builder, a, 7.299, 0.159);
            }
        });
    }

    builder.pose(30.419, 0, 0, -PI * 0.5, () => {
        buildElevation(builder, {
            w: 20.261,
            n: 5,
            rows: 2,
            z: 0.035,
            width: 1.204,
            height: 1.566,
            base: 0.479,
            h: 3.377,
            tile: wallFinish.render,
            color: straw,
        });

        box(matte, maroon, 0, 0.141, 0.066, 20.205, 1.113, 0.127);
    });

    box(matte, straw, -16.977, 6.509, -0.77, 16.827, 13.744, 17.933);

    builder.pose(-16.977, 0, -0.771, 0, () =>
        buildGabledRoof(builder, 17.255, 18.547, 13.313, 15.041, roof, roof),
    );

    for (const s of sides) {
        builder.pose(-16.97 + s * 8.456, 0, -0.772, -PI * 0.5 * s, () => {
            buildElevation(builder, {
                w: 17.915,
                n: 3,
                rows: 2,
                base: 7.341,
                h: 2.926,
                z: 0.047,
                width: 1.141,
                height: 1.604,
                tile: wallFinish.render,
                color: straw,
            });
        });

        builder.pose(-16.974, 0, -0.761 + s * 9.011, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: 16.707,
                n: 6,
                rows: 2,
                z: 0.032,
                base: 7.359,
                h: 2.951,
                width: 1.347,
                height: 1.442,
                color: straw,
                tile: wallFinish.render,
            });
        });
    }

    // the single storey tiled entrance follows the side facing Gagarina
    box(matte, plaster, -27.72, 2.203, 0, 5.196, 5.189, 20.367);

    builder.pose(-30.457, 0, 0, PI * 0.5, () => {
        wingWall(builder, 20.418, 1);
        door(builder, 6.292, 0.063, 0.235, ad, 0);
        door(builder, -7.814, 0.122, 0.234, ad, 2);

        buildChannelLetters(
            builder,
            'КОРОЛЁВСКИЕ БАНИ',
            5.762,
            3.901,
            0.119,
            7.166,
            0.386,
            warm,
            roof,
            0.145,
            1.219,
        );

        banner(builder, -1.89, 0.104);

        for (let i = 0; i < 3; i++) {
            const x = -2.796 + i * 2.589;

            for (const s of sides) {
                box(metal, iron, x + s * 0.797, 0.337, 0.967, 0.079, 0.724, 0.07);
                box(metal, iron, x + s * 0.797, 0.489, 1.136, 0.081, 0.064, 0.466);
            }

            box(matte, wood, x, 0.465, 1.183, 1.973, 0.087, 0.451);
            box(matte, wood, x, 0.722, 0.943, 1.971, 0.309, 0.083, 0, -0.094);
        }
    });

    box(matte, cream, -21.219, 1.347, 9.507, 18.324, 3.291, 3.132);

    builder.pose(-21.186, 0, 11.132, 0, () => {
        wingWall(builder, 18.455, 0);
        box(metal, cap, 0, 4.963, -0.796, 18.523, 0.183, 2.148);
    });

    box(metal, cap, -27.68, 4.978, -0.048, 5.787, 0.168, 20.615);
    box(metal, 0x98_84_42, 13.051, 1.184, 10.232, 3.428, 2.354, 0.206);
    box(metal, roof, 13.041, 2.473, 10.661, 4.146, 0.092, 1.211, 0, 0.21);
    box(matte, warm, 13.081, 1.247, 10.379, 0.343, 0.337, 0.071);
    const v = 11.721;
    box(matte, maroon, 10.812, 0.434, v, 4.5, 1.227, 1.32);
    box(metal, roof, 10.806, 1.298, v, 4.484, 0.117, 1.632, 0, 0, 0.226);
};

export const buildLeninaBathhouseYard = builder => {
    const {box, matte, metal} = builder;
    const roofTop = 0x78_77_77;

    for (const [x, z, w, d] of [
        [-0.016, 6.335, 49.188, 10.668],
        [-19.557, -5.455, 10.112, 12.681],
    ]) {
        box(matte, 0xb7_ae_9c, x, 1.653, z, w, 4.231, d);
        box(metal, roofTop, x, 3.781, z, w + 0.228, 0.145, d + 0.247);

        builder.pose(x, 0, z + d * 0.5 + 0.047, 0, () => {
            buildElevation(builder, {
                w,
                h: 3.577,
                n: Math.round(w / 3.857),
                rows: 1,
                base: 0.218,
                width: 1.297,
                height: 1.329,
                tile: wallFinish.silicate,
                color: 0xd9_cd_b5,
            });

            box(matte, 0x90_46_37, 0, 0.319, 0.091, w, 1.119, 0.089);
        });
    }

    for (const x of [-21.721, -18.119, -14.5, 21.417]) {
        box(metal, 0x57_4a_40, x, 1.418, 11.728, 2.811, 2.964, 0.212);
        box(metal, 0x42_37_32, x, 1.467, 11.888, 0.084, 2.882, 0.099);
        box(metal, 0x88_63_54, x, 2.946, 11.967, 3.131, 0.111, 0.679);
    }

    for (let j = 0; j < 6; j++) {
        box(
            metal,
            j % 2 ? 0x9f_95_7b : 0x96_84_69,
            2.959 + j * 3.149,
            1.116,
            11.824,
            3.006,
            2.932,
            0.107,
        );
    }
};

const tilesSide = (builder, s) => {
    builder.pose(0.842 + s * 9.884, 0, 17.612, -s * PI * 0.5, () => {
        tiles(builder, 0, 0.111, 12.351, 0.121, 4.831, straw, wallFinish.siding);
        builder.box(builder.matte, mahogany, 0, 0.366, 0.136, 12.361, 0.798, 0.143);
    });
};

export const buildLenina10ATerrace = builder => {
    const {box, matte, metal} = builder;
    const cap = iron;

    const sign = buildStoreStrips(builder, 'lenina-tavern', [
        ['Джузеппе  Сизый Нос', '23484a', 'fff4d8', 'РАЗЛИВНЫЕ НАПИТКИ', 'bold 71px Georgia'],
        ['ШАШЛЫК', '6d4631', 'ffe5ae', 'УГЛИ  •  МАНГАЛ'],
        ['БАР', '503728', 'fff4db', 'НА ВТОРОМ ЭТАЖЕ'],
    ]);

    box(matte, 0xa9_9e_8d, 0, 2.693, 0, 26.843, 6.177, 22.882);

    builder.pose(0, 0, 0, 0, () =>
        buildGabledRoof(builder, 27.291, 23.361, 5.719, 7.247, 0x8e_8f_91, steel),
    );

    for (const s of sides) {
        builder.pose(13.477 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 22.829,
                x: 0,
                z: 0.061,
                base: 0.033,
                h: 5.689,
                n: 5,
                rows: 1,
                width: 1.493,
                height: 1.461,
                tile: wallFinish.render,
                color: 0xd4_cd_ba,
            });

            box(matte, 0x74_68_55, 0, 0.071, 0.069, 22.763, 1.449, 0.179);
        });
    }

    const x = 0.841,
        z = 23.79;

    box(matte, straw, x, 2.286, 17.601, 19.623, 5.203, 12.41);
    box(metal, cap, x, 4.963, 17.631, 19.908, 0.147, 12.667);

    builder.pose(x, 0, z, 0, () => {
        tiles(builder, 0, 0.079, 19.786, 0.171, 4.987, straw, wallFinish.siding);
        tiles(builder, -1.591, 0.124, 10.087, 0.26, 4.839, mahogany, wallFinish.timber);
        box(metal, cap, 0, 4.933, 0.188, 20.037, 0.118, 0.328);
        box(matte, warm, 0, 4.346, 0.125, 19.792, 1.027, 0.151);

        buildShopBay(builder, -1.263, 0.271, 6.873, 0.502, 2.518, {
            n: 8,
            door: 3,
            leaves: 2,
            frame: iron,
            sill: 0,
            transom: 2.077,
            id: 3,
        });

        sign(0, -1.31, 3.192, 0.474, 5.149, 0.791);
        sign(2, 2.587, 1.713, 0.327, 1.018, 0.801);
        box(metal, 0x6c_36_27, -1.298, 3.661, 0.812, 7.443, 0.093, 1.393, 0, 0.175);
        buildCondenser(builder, -6.822, 3.258, 0.114);

        buildChannelLetters(
            builder,
            'ШАШЛЫК',
            6.475,
            3.338,
            0.171,
            4.286,
            0.391,
            0xd6_39_21,
            iron,
            0.114,
        );

        sign(1, 6.476, 2.942, 0.302, 4.251, 0.328);

        buildShopBay(builder, 7.627, 0.193, 1.671, 0.626, 2.334, {
            n: 2,
            door: 0,
            frame: warm,
            sill: 0,
            transom: 1.901,
            id: 6,
        });

        box(metal, 0x69_46_2c, 7.643, 2.935, 0.573, 2.615, 0.134, 0.878, 0, 0.226);
        buildStoop(builder, 7.632, 0.23, 1.944, 0.676, 2, 0.156, 0.512);
        box(matte, 0xe9_df_ca, 5.186, 1.487, 0.127, 2.659, 1.736, 0.214);

        for (const s of sides) {
            box(metal, iron, 5.162 + s * 1.359, 1.388, 0.277, 0.072, 1.911, 0.076);
        }
    });

    for (const s of sides) {
        tilesSide(builder, s);
    }

    const y = builder.ground(0, 30) + 0.186;
    box(builder.concrete, 0xa2_99_87, x, y - 0.227, 28.234, 19.708, 0.451, 8.885);
    box(matte, 0xb6_8b_6d, x, y - 0.041, 28.236, 19.526, 0.117, 8.689);

    for (const [u, v, w, a] of [
        [-0.414, 32.512, 16.772, 0],
        [-8.754, 28.244, 8.619, PI * 0.5],
        [10.272, 27.924, 7.883, PI * 0.5],
    ]) {
        builder.pose(u, y, v, a, () => {
            for (let j = 0; j < 4; j++) {
                box(matte, j % 2 ? wood : mahogany, 0, 0.211 + j * 0.122, 0, w, 0.108, 0.103);
            }

            box(metal, iron, 0, 1.051, 0, w, 0.059, 0.059);
            const n = Math.ceil(w / 2.126);

            for (let j = 0; j <= n; j++) {
                const innerAngle = w * (j / n - 0.5);
                box(metal, iron, innerAngle, 0.591, 0, 0.07, 1.206, 0.071);

                if (!v || v < 30 || j % 2) {
                    continue;
                }

                box(metal, 0x57_48_37, innerAngle, 1.429, 0, 0.072, 2.897, 0.075);

                builder.orb(
                    builder.lamp,
                    builder.light(amber, 0.721),
                    innerAngle,
                    2.965,
                    0,
                    0.203,
                    0.212,
                    0.211,
                );
            }
        });
    }

    for (let j = 0; j < 5; j++) {
        const u = -6.827 + j * 3.263;

        for (const v of [26.334, 30.028]) {
            buildGardenTable(builder, u, v, y, {
                tone: iron,
                seat: 0xb5_79_3c,
                oval: true,
                at: v > 27 ? 0.09 : -0.129,
            });

            if (v > 27 && j < 4) {
                buildParasol(builder, u, v, y, {sign: '', cover: 0xf0_d4_a0, edge: iron, r: 1.616});
            }
        }
    }

    for (const innerX of [-7.244, -0.75, 4.018]) {
        buildFlowerPot(builder, innerX, 31.826, y, 0, 1.165, 0xbb_96_6c);
    }

    box(metal, iron, 6.967, y + 1.518, 30.718, 0.043, 2.995, 0.047);
    builder.drum(matte, 0xe9_c6_90, 6.967, y + 2.17, 30.718, 0.211, 1.579, 0.089, 8);
};
