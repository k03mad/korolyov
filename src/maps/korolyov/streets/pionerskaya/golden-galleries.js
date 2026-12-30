import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
    buildKidsSign,
    buildServiceRoof,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildChainLetters,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildRaisedShopSteps} from '../../districts/yubileyny/shops.js';

import {buildLeninaGalleryFootbridge} from './lenina-footbridge.js';

const {PI} = Math,
    half = PI * 0.5,
    ivory = 0xf5_eb_d7,
    shade = 0x9a_95_88,
    teal = 0x35_67_77;

const steel = 0x93_99_98;
const grey = 0x77_77_77;
const sand = 0xec_e2_d2;
const slate = 0x44_46_49;
const clay = 0xbb_60_35;
const stone = 0x67_54_4b;
const iron = 0x2d_35_3d;

const signs = [
    ['ВХОД', '214856', 'eee8d4'],
    ['СУПЕРМАРКЕТ', '466370', 'ffffe3'],
    ['Авторизация', '8a3829', 'f2eddb'],
    ['Детский мир', 'a95332', 'fff8eb'],
    ['ANEX', 'c3312a', 'fdfbda', 'ТУРАГЕНТСТВО'],
    ['АЛБА   ТУР', 'ad5628', 'ffec94'],
    ['РЕМОНТ', 'af5a31', 'f7ede1'],
    ['Цветы', 'ba653b', 'fff1d2', '', 'italic bold 96px Georgia'],
    ['ПАРИКМАХЕРСКАЯ', 'f2e8dd', 'c04434'],
    ['TAKE AND WAKE', '283940', 'fff1ed', 'КОФЕ С СОБОЙ'],
    ['Milar Clinic', 'eeded3', '37637e'],
    ['РУСФИТ', 'b95b2f', 'ffede4', 'ШКОЛА ЕДИНОБОРСТВ'],
    ['FAMILY HOME', 'aa5833', 'fff5f1', 'АГЕНТСТВО НЕДВИЖИМОСТИ'],
    ['DISCOUNT', 'a35934', 'fff6e3', 'АВТОЗАПЧАСТИ'],
    ['КЛИНИКА', 'ae5832', 'f6edda'],
    ['ОКНА', 'a46544', 'f3f5ed'],
    ['МЕДИЦИНА', 'ab6134', 'eee7cf'],
    ['ЦЕНТР АНГЛИЙСКОГО ЯЗЫКА', '4f767d', 'f7f7e4'],
    'ozon',
];

const curve = (w, d, n = 12) =>
    Array.from({length: n + 1}, (_, i) => [w * (i / n - 0.5), d * (1 - ((i / n) * 2 - 1) ** 2)]);

// козырёк в цвет морской волны повторяет дугу второго этажа
const centralDoors = (builder, w) => {
    const {box, metal, matte, rod} = builder;
    const fan = curve(w + 0.287, 1.375, 16);
    const glass = fan.map(([x, z]) => [x, z + 0.32]);

    buildGlassRibbon(builder, glass, 6.273, 9.717, {
        rows: 2,
        n: 26,
        unit: 2,
        seed: 0.641,
        split: false,
        tint: 0xac_bb_cc,
        silver: true,
    });

    for (let i = 0; i < 16; i++) {
        const [x, z] = glass[i],
            [u, v] = glass[i + 1];

        for (const [y, h, c, d] of [
            [5.315, 1.956, teal, 0.449],
            [6.316, 0.099, iron, 0.117],
            [9.741, 0.117, iron, 0.127],
        ]) {
            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () =>
                box(metal, c, 0, y, 0, Math.hypot(u - x, v - z) + 0.054, h, d),
            );
        }

        builder.skin(
            matte,
            0x64_65_60,
            [
                [
                    [x, 4.361, -0.114],
                    [u, 4.361, -0.114],
                ],
                [
                    [x, 4.361, z],
                    [u, 4.361, v],
                ],
            ],
            false,
        );

        builder.skin(
            matte,
            ivory,
            [
                [
                    [x, 9.784, z],
                    [u, 9.784, v],
                ],
                [
                    [x, 9.784, -0.117],
                    [u, 9.784, -0.117],
                ],
            ],
            false,
        );
    }

    buildCladding(builder, 0, 0.235, w + 0.178, 9.863, 14.859, ivory, 2.214, 1.674, 0xc0_bc_b2);

    for (const x of [-9.442, 0, 9.442]) {
        buildOfficeLights(builder, x, 0.417, 6, 11.284, 1.348, 1.915, slate);
    }

    for (const s of [-1, 1]) {
        const x = s * 8.596;
        rod(metal, ivory, [x, 0.14, 1.116], [x, 4.453, 1.116], 0.213, 0.201, 8);

        for (const d of [-1, 1]) {
            rod(metal, ivory, [x, 0.231, 1.116], [x + d * 1.593, 4.446, 1.132], 0.123, 0.125);
        }

        for (const y of [2.67, 4.134]) {
            box(metal, ivory, x, y, 1.118, 2.918, 0.121, 0.113);
        }

        box(metal, teal, s * 5.844, 2.331, 0.596, 0.492, 4.559, 1.258);
        box(matte, sand, s * 10.191, 2.167, 0.183, 2.568, 4.566, 0.298);
        box(metal, slate, s * 10.138, 1.677, 0.341, 1.396, 2.711, 0.093);

        builder.pose(
            s * 10.138,
            2.125,
            0.397,
            0,
            () => builder.drum(metal, 0x1e_2c_34, 0, 0, 0, 0.337, 0.081, 0.337, 12),
            1,
            half,
        );
    }

    const base = buildRaisedShopSteps(builder, 0.391, 0, 8.311, 4, 0.146);
    buildShowcaseBay(builder, 0.269, 0.291, 9.438, base, 6, 9, 3, steel, 3.546, 2);
    box(matte, 0x8e_84_77, -7.226, 0.115, 0.834, 6.697, 0.677, 1.334);
    buildSteelRail(builder, -10.217, 1.51, -3.69, 1.51, 0.445, 0.459, 0.873, 1.163, slate);

    builder.pose(-5.747, 0, 1.937, -0.083, () => {
        buildChannelLetters(builder, 'ЛЕНТА', 0.211, 5.675, 0.107, 5.653, 0.872, 0xff_cb_43);
        buildChannelLetters(builder, 'СУПЕРМАРКЕТ', 0.178, 4.916, 0.103, 5.482, 0.463, ivory);

        for (let i = 0; i < 9; i++) {
            const a = (i * Math.PI * 2) / 9;

            builder.orb(
                metal,
                0xf5_b3_31,
                -3.344 + 0.45 * Math.cos(a),
                5.429 + 0.445 * Math.sin(a),
                0.127,
                0.211,
                0.204,
                0.149,
                6,
            );
        }

        builder.orb(metal, 0x35_30_48, -3.344, 5.429, 0.278, 0.373, 0.387, 0.096, 9);

        for (const s of [-1, 1]) {
            box(
                metal,
                0x39_83_3a,
                -3.344 + s * 0.26,
                4.641,
                0.241,
                0.636,
                0.247,
                0.165,
                0,
                0,
                0.411 * s,
            );
        }
    });

    builder.pose(5.842, 0, 1.949, 0.092, () => buildKidsSign(builder, 0, 5.375, 0.1, 8.649, 1.084));
    buildChainLetters(builder, 'dnsPc', -1.144, 12.328, 0.777, 8.582, 3.366, 'ef5511');
    buildChannelLetters(builder, 'ГИПЕР', 4.379, 12.26, 0.941, 4.429, 1.021, 0xd7_31_60);
};

const serviceFloor = (builder, i, w, y) => {
    const {box, matte} = builder;
    const end = i === 11 || i === 0;

    if (i >= 8 && i <= 10) {
        box(matte, 0x69_65_65, 0, y + 0.391, 0.076, w, 0.948, 0.218);

        if (i === 8) {
            for (const x of [-6.644, 5.565]) {
                buildCargoDoor(builder, x, 0.211, 1.633, y + 0.09, 2.458, 0x78_77_77, false);
            }

            buildCladding(builder, 0, 0.264, w, 4.061, 5.913, ivory, 2.173, 0.093, 0x98_88_75);
        }

        return;
    }

    box(matte, 0x65_5f_59, 0, y + 0.45, 0.137, w, 0.961, 0.23);

    if (w > 7) {
        const n = Math.max(Math.floor(w / 9.432), 1);

        for (let j = 0; j < n; j++) {
            const u = w * ((j + 0.5) / n - 0.5);
            buildOfficeLights(builder, u, 0.188, 6, 10.994, (w / n) * 0.151, 1.366, iron);

            if (!end) {
                buildOfficeLights(builder, u, 0.194, 6, 6.827, (w / n) * 0.147, 1.65, slate);
            }
        }
    }

    if (i === 4) {
        buildShowcaseBay(builder, -0.814, 0.183, 7.931, y + 0.118, 5, 7, 3, 0x74_76_76, 3.739);
        buildServiceRoof(builder, -1.009, 3.736, 0.263, 9.993);
    } else if (i === 0 || i === 11) {
        buildCargoDoor(builder, w * 0.225, 0.172, 1.87, y + 0.123, 2.727, grey, false);
    } else if (i === 2) {
        buildCargoDoor(builder, 0, 0.218, 4.621, y + 0.142, 3.911, slate);
    }
};

const arcade = (builder, tag) => {
    const {box, matte, metal} = builder;

    const x = -29.618,
        z = -20.437;

    // светлая дуга и бирюзовый потолок видны насквозь из двора
    box(matte, ivory, x, 8.536, z, 20.129, 5.218, 10.988);
    box(metal, teal, x, 5.837, z, 20.269, 0.207, 10.374);

    for (let i = 0; i < 4; i++) {
        const arcadeX = -39.466 + 6.611 * i;

        builder.pose(arcadeX, 0, z, half, () => {
            box(matte, ivory, 0, 7.944, 0.163, 10.662, 4.658, 0.561);

            for (const s of [-1, 1]) {
                box(matte, ivory, 4.993 * s, 2.624, 0.193, 0.412, 5.867, 0.557);
            }

            for (let j = 0; j < 12; j++) {
                const a = t => [t * 9.952 - 4.976, 5.311 + 0.568 * Math.sin(t * PI), 0.515];
                builder.rod(matte, ivory, a(j / 12), a((j + 1) / 12), 0.425, 0.516);
            }

            if (i === 0) {
                for (const innerX of [-2.841, 0, 2.841]) {
                    builder.pose(
                        innerX,
                        8.186,
                        0.541,
                        0,
                        () => {
                            builder.drum(metal, slate, 0, 0, 0, 0.597, 0.184, 0.597, 16);

                            builder.drum(
                                builder.glass,
                                0x7f_9c_b4,
                                0,
                                0.145,
                                0,
                                0.491,
                                0.202,
                                0.491,
                                16,
                            );
                        },
                        1,
                        half,
                    );
                }

                tag(8, 0, 6.612, 0.593, 5.878, 0.748);
                tag(18, -4.863, 4.157, 0.654, 0.826, 0.333);
            }
        });
    }

    for (const u of [-36.54, -30.836, -24.571]) {
        box(builder.lamp, builder.light(0xff_eb_c7), u, 5.688, -20.184, 1.697, 0.063, 0.193);
    }
};

const support = (builder, w, i, y, far) => {
    const {box, metal} = builder;

    if (w < 6) {
        return;
    }

    const n = Math.max(Math.round(w / 5.143), 1);

    buildCladding(
        builder,
        0,
        0.101,
        w,
        y - 0.671,
        9.961,
        far ? 0x9b_59_3c : 0xaf_5a_37,
        2.284,
        1.083,
        0x85_48_2f,
    );

    for (let j = 0; j < n; j++) {
        const u = w * ((j + 0.5) / n - 0.5);

        if (i === 12 && far) {
            buildCargoDoor(builder, u, 0.164, 5.944, y + 0.08, 3.985, steel);
        } else if (j === 0 && w > 11) {
            buildCargoDoor(builder, u, 0.169, 2.051, y + 0.08, 3.137, iron, false);
        } else {
            buildOfficeLights(builder, u, 0.254, 2, 1.53, 1.151, 1.549, iron);
        }

        if (j % 2 === 1) {
            buildOfficeLights(builder, u, 0.237, 2, 5.615, 1.217, 1.861, iron);
        }
    }

    box(metal, ivory, 0, 10.611, 0.191, w + 0.516, 1.412, 0.549);

    if (i === 9) {
        buildCondensers(builder, -w * 0.251, 0.236, 4.237, 4);
    }
};

const monitors = (builder, w, sign, n) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.114, w + 0.044, -0.451, 10.148, clay, 3.082, 1.21, 0x88_44_2b);
    box(metal, stone, 0, 0.237, 0.199, w + 0.119, 0.814, 0.37);
    box(metal, ivory, 0, 10.649, 0.257, w + 0.714, 1.253, 0.667);
    box(metal, shade, 0, 11.337, 0.41, w + 0.753, 0.099, 0.599);
    const count = Math.max(1, Math.floor(w / 9.571));

    for (let j = 0; j < count; j++) {
        const x = ((j + 0.5 - count * 0.5) * w) / count;
        buildOfficeLights(builder, x, 0.186, 1, 1.097, 1.846, 8.514, iron);
        builder.level(261);

        for (let k = 0; k < 6; k++) {
            box(metal, iron, x, 2.125 + 1.195 * k, 0.374, 1.874, 0.068, 0.071);
        }

        builder.level();
    }

    if (n >= 0) {
        sign(n, 0, 7.372, 0.556, Math.min(w - 1.715, 7.264), 1.236);
    }

    builder.level(199);

    for (let i = 0; i < Math.floor(w / 3.196); i++) {
        for (let j = 1; j <= 4; j++) {
            box(
                metal,
                stone,
                1.574 + i * 3.196 - w * 0.5,
                0.953 + j * 2.091,
                0.331,
                0.089,
                0.092,
                0.441,
            );
        }
    }

    builder.level();
};

const orangeFront = (builder, w, sign, side) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.101, w + 0.084, -0.438, 10.415, clay, 2.761, 1.162, 0x92_3e_24);
    box(metal, stone, 0, 0.153, 0.176, w + 0.055, 0.841, 0.286);
    box(metal, ivory, 0, 10.632, 0.224, w + 0.736, 1.413, 0.639);
    box(metal, stone, 0, 11.387, 0.335, w + 0.754, 0.109, 0.578);
    const n = side ? 4 : 9;

    for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * w;

        if (i % 3 === 0) {
            buildOfficeLights(builder, x, 0.191, 1, 0.958, 1.709, 8.985, iron);
        }

        if (i % 3 === 1 && n > 4) {
            buildShowcaseBay(builder, x, 0.312, w / n - 0.21, 0.116, 9, 5, 1, slate, 3.966);
        }

        if (i % 3 === 2 && n > 4) {
            buildShowcaseBay(builder, x, 0.312, w / n - 0.21, 0.116, 8, 5, -1, slate, 3.966);
        }

        for (let j = 0; j < 2; j++) {
            box(metal, 0x57_3f_36, x + (j - 0.5) * 2.621, 9.73, 0.421, 0.084, 0.093, 0.632);
        }
    }

    if (side) {
        buildChainLetters(builder, 'dnsPc', 0, 8.151, 0.411, 7.756, 2.73, 'fff4de');
        buildChannelLetters(builder, 'ГИПЕР', 0.543, 6.378, 0.544, 4.238, 0.923, 0xd5_35_55);
        sign(9, 4.199, 4.238, 0.43, 4.121, 0.832);
    } else {
        sign(10, -22.3, 6.256, 0.527, 7.428, 1.221);
        sign(11, 2.717, 7.524, 0.438, 8.073, 1.246);
        sign(8, 21.267, 4.436, 0.477, 7.639, 1.074);
        sign(14, -22.993, 8.013, 0.425, 5.727, 0.987);
    }
};

const businessClub = (builder, w, sign) => {
    const {box, metal, matte} = builder;

    // средняя секция с выгнутым витражом обращена к перекрёстку
    const face = w * 0.676,
        nose = curve(face * 0.682, 1.783);

    const x = -1.375;
    box(matte, sand, x, 5.354, 0.223, face, 11.887, 0.509);

    builder.pose(x, 0, 0.337, 0, () => {
        const glass = nose.map(([u, z]) => [u, z + 0.284]);

        buildGlassRibbon(builder, glass, 5.897, 9.239, {
            rows: 2,
            n: 14,
            split: false,
            unit: 2,
            tint: 0xd9_e4_ed,
            silver: true,
            seed: 0.466,
        });

        for (let j = 0; j < 12; j++) {
            const [innerX, z] = glass[j],
                [u, v] = glass[j + 1];

            const a = Math.atan2(v - z, u - innerX);
            const l = Math.hypot(u - innerX, v - z);

            builder.pose((u + innerX) * 0.5, 0, (z + v) * 0.5, a, () => {
                box(matte, sand, 0, 5.222, -0.248, l + 0.087, 1.357, 0.692);
                box(matte, sand, 0, 10.38, -0.246, l + 0.087, 2.226, 0.712);
                box(metal, shade, 0, 11.548, -0.173, l + 0.108, 0.155, 0.923);
            });
        }

        for (const s of [-1, 1]) {
            const u = s * face * 0.422;
            buildOfficeLights(builder, u, 0.177, 4, 5.622, face * 0.03, 3.75, iron);
            buildShowcaseBay(builder, u, 0.234, face * 0.111, 0.124, 7, 3, 1, iron, 4.021);
            box(metal, teal, face * 0.248 * s, 2.221, 0.393, face * 0.086, 4.562, 0.746);

            builder.drum(
                matte,
                0xe5_dc_cb,
                face * 0.142 * s,
                2.264,
                1.201,
                0.694,
                4.677,
                0.669,
                12,
            );

            buildSteelRail(
                builder,
                s * (face * 0.5 - 0.026),
                1.014,
                s * (face * 0.262 - 0.033),
                1.326,
                0.076,
                0.668,
                0.88,
                1.136,
            );
        }

        const base = buildRaisedShopSteps(builder, 0, 0, 10.561, 4, 0.171);
        buildShowcaseBay(builder, 0, 0.184, face * 0.397, base, 6, 12, 5, 0xa7_a1_9a, 3.861, 2);
    });

    for (const s of [-1, 1]) {
        const u = s * w * 0.42;
        buildCladding(builder, u, 0.147, w * 0.142, 0.652, 9.916, clay, 2.648, 0.872, 0x90_41_2e);
        box(metal, ivory, u, 10.632, 0.223, w * 0.18, 1.297, 0.525);
        sign(s === 1 ? 13 : 16, u, 7.557, 0.557, w * 0.137, 1.219);

        if (s === 1) {
            sign(15, u, 5.875, 0.528, w * 0.129, 1.178);
        }
    }
};

const travelOffice = (builder, sign, w) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.118, w, -0.335, 4.713, 0xa9_50_2a, 2.581, 0.167, 0x89_46_27);
    buildCladding(builder, 0, 0.842, w + 0.168, 4.531, 10.313, clay, 1.97, 0.176, 0x99_48_25);
    box(metal, ivory, 0, 10.661, 0.458, w + 0.254, 1.367, 1.162);
    box(metal, stone, 0, 11.334, 0.553, w + 0.338, 0.156, 1.172);
    box(metal, 0x65_37_24, 0, 4.562, 0.43, w + 0.142, 0.173, 0.993);

    for (const x of [-3.543, 5.473]) {
        buildOfficeLights(builder, x, 0.891, 1, 5.946, 1.546, 3.289, iron);
    }

    for (const x of [-4.629, 3.341]) {
        buildOfficeLights(builder, x, 0.256, 1, 1.213, 1.014, 2.246, iron);
    }

    buildKidsSign(builder, -7.254, 8.716, 1.109, 5.976, 1.647);
    sign(4, -7.198, 6.473, 1.102, 5.957, 1.556);
    sign(6, 0.857, 8.586, 1.077, 5.824, 1.148);
    sign(5, 0.793, 6.663, 1.072, 6.927, 1.328);
    sign(7, 8.594, 7.413, 1.078, 3.878, 1.374);
};

export const buildPionerskayaGoldenGallery = (builder, building) => {
    const {box, metal} = builder;
    const tag = buildStoreStrips(builder, 'golden-centre', signs);

    const loop = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(x * 0.1, building.loops[0][i * 2 + 1] * 0.1));

    const {id} = building;

    if (id === 1656) {
        buildArcadeShell(builder, loop, 14.864, sand, (k, w, base) => {
            if (k === 7) {
                centralDoors(builder, w);
            } else {
                serviceFloor(builder, k, w, base);
            }
        });

        arcade(builder, tag);

        builder.pose(10.811, 0, -6.783, 0, () =>
            buildRooftopEquipment(builder, 39.16, 19.564, building.height, 4),
        );

        builder.pose(-22.621, 0, 3.737, 0, () =>
            buildRooftopEquipment(builder, 23.676, 23.317, building.height, 3),
        );

        return;
    }

    buildArcadeShell(builder, loop, building.height, clay, (k, w, y) => {
        if (id === 1660) {
            if (k === 10) {
                travelOffice(builder, tag, w);
            } else if (k === 11) {
                orangeFront(builder, w, tag, true);
            } else if (k === 12) {
                orangeFront(builder, w, tag, false);
            } else if (k === 13) {
                monitors(builder, w, tag, -1);
            } else if (k === 9 || k === 7 || k === 18) {
                support(builder, w, k, y, false);
            }
        } else if (k === 19) {
            businessClub(builder, w, tag);
        } else if (k === 20 || k === 21 || k === 22 || k === 16) {
            let monitorIndex;

            if (k === 21) {
                monitorIndex = 12;
            } else {
                monitorIndex = k === 16 ? 11 : -1;
            }

            monitors(builder, w, tag, monitorIndex);
        } else if ((k >= 9 && k <= 17) || k === 23 || k === 24 || k === 0) {
            support(builder, w, k, y, true);
        }
    });

    if (id === 1660) {
        builder.pose(-63.43, 0, 33.72, 2.582, () => buildLeninaGalleryFootbridge(builder));

        builder.pose(38.911, 0, -4.421, 0, () =>
            buildRooftopEquipment(builder, 12.153, 8.225, building.height, 1),
        );
    } else {
        builder.pose(-62.214, 0, 5.291, 2.374, () => {
            box(metal, 0x69_75_7c, 0, 6.491, 0.217, 8.328, 4.173, 6.064);
            buildOfficeLights(builder, 0, 3.274, 4, 5.915, 1.71, 1.826, 0x8c_94_9d);
        });
    }
};
