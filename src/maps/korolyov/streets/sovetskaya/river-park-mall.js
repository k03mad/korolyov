import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildRooftopEquipment,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCargoDoor,
    buildEntryLights,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const wall = [
    [44.157, -4.002],
    [-16.087, 20.017],
    [-16.145, 29.077],
    [-40.035, 29.109],
    [-40.044, 18.027],
    [-44.123, 17.965],
    [-44.157, -29.109],
    [44.105, -29.109],
];

const top = 14.686;
const half = Math.PI * 0.5;
const iron = 0x32_35_3a;
const jet = 0x20_27_30;
const cream = 0xe7_e6_dc;
const ash = 0x8c_93_95;
const clay = 0x90_6f_63;

const signs = [
    ['ТЦ  РИВЕР ПАРК', '32333a', 'f4f3e7'],
    ['Все инструменты', 'bc3025', 'fffef8'],
    ['Яндекс   Маркет', 'be3e25', 'fff9ec'],
    ['OTPUSK.PRO', '248789', 'fffefa', 'ТУРАГЕНТСТВО'],
    ['ДВЕРИ', 'c9271a', 'ffebe2'],
    'ozon',
    ['EXTREME KIDS', '4c3a31', 'ffbf4a'],
    ['askona', '169a99', 'f9f8ee'],
    ['АВТОЗАПЧАСТИ', '352f31', 'f7ede8'],
    ['МТС', 'd82336', 'fffff8'],
    ['Synergy   School', '363438', 'ecf1f7'],
    ['COFFEE ZONE', '2a3036', 'e4c59c'],
];

// узкие тёмные переплёты идут через несколько этажей
const heightBay = (builder, x, z, w, y, h, rows = 1, n = 1, seed = 0.216) => {
    builder.box(builder.metal, jet, x, y + h * 0.5, z, w + 0.127, h + 0.217, 0.159);

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z + 0.091],
            [x + w * 0.5, z + 0.091],
        ],
        y,
        y + h,
        {rows, n, seed, split: false, unit: 2, tint: 0xb1_bd_c6, silver: true},
    );

    builder.box(builder.metal, iron, x, y - 0.029, z + 0.135, w + 0.107, 0.084, 0.173);
};

const south = (builder, w) => {
    const {box, metal} = builder;

    for (let i = 0; i < 34; i++) {
        const u = w * 0.5 - 8.461 - i * 2.355;
        const base = builder.ground(-u, -29.097);

        if (i === 5 || i === 13 || i === 21 || i === 30) {
            buildShowcaseBay(builder, u, 0.277, 1.644, base + 0.066, 7, 1, 0, jet, 3.911);
        } else {
            heightBay(builder, u, 0.264, 1.612, base + 0.327, 4.103, 1, 1, 0.022 + i * 0.034);
        }

        if (i < 14 || (i >= 23 && i < 28)) {
            heightBay(builder, u, 0.264, 1.663, 5.74, 3.586, 1, 1, 0.454 + i * 0.01);
            heightBay(builder, u, 0.265, 1.642, 9.994, 4.176, 1, 1, 0.231 + i * 0.19);
        } else {
            heightBay(builder, u, 0.263, 1.697, 5.915, 8.225, 2, 1, i * 0.036);
        }

        if (i % 4 === 0) {
            box(metal, 0x76_58_44, u - 0.935, 7.194, 0.153, 0.104, 14.438, 0.117);
        }
    }

    heightBay(builder, 40.571, 0.229, 6.947, 4.733, 9.633, 2, 4, 0.161);
    heightBay(builder, 40.556, 0.16, 6.807, -0.069, 4.645, 1, 4, 0.159);

    buildChannelLetters(
        builder,
        'АВТОЗАПЧАСТИ',
        31.092,
        5.101,
        0.32,
        6.691,
        0.436,
        cream,
        iron,
        0.116,
    );

    buildChainLetters(builder, 'cosmetic', 31.131, 4.492, 0.325, 6.333, 0.697, '#f1f1ea');
    buildChannelLetters(builder, 'ЗДРАВСИТИ', 23.595, 4.77, 0.326, 5.344, 0.413, 0xbb_d8_e5);
    buildChainLetters(builder, 'cdek', 22.763, 9.656, 0.326, 4.148, 0.624, '#8dc76a');
    buildChannelLetters(builder, 'ВСЕ ИНСТРУМЕНТЫ', 4.221, 5.044, 0.326, 6.676, 0.48, cream);
    buildChannelLetters(builder, 'КАФЕ', -11.764, 4.524, 0.314, 2.597, 0.541, cream);
    buildChainLetters(builder, 'ozon', -19.519, 4.672, 0.351, 3.904, 0.649);

    buildChannelLetters(
        builder,
        'ТЦ РИВЕР ПАРК',
        24.772,
        top + 1.129,
        0.026,
        27.267,
        1.672,
        cream,
        iron,
        0.248,
        1.327,
    );

    for (const s of [-1, 1]) {
        box(metal, iron, 25.282, top + 1.131 + s * 0.337, -0.031, 26.79, 0.084, 0.093);
    }

    builder.level(282);

    for (let i = 0; i < 11; i++) {
        box(metal, iron, 13.312 + i * 2.477, top + 0.866, -0.177, 0.074, 2.221, 0.199);
    }

    builder.level();
};

const terrace = (builder, tag, w) => {
    const {box, metal} = builder;
    // верхний стеклянный объём выступает на всю глубину тротуара
    const dx = -12.911;
    box(metal, jet, dx, 11.754, 1.473, 21.325, 4.234, 2.791);
    box(metal, iron, dx, 9.386, 1.589, 21.327, 0.541, 2.993);
    heightBay(builder, dx, 3.038, 21.184, 9.749, 4.681, 1, 13, 0.629);

    for (const s of [-1, 1]) {
        builder.pose(dx + s * 10.655, 0, 0, -s * half, () => {
            heightBay(builder, -1.424 * s, 0.112, 2.958, 9.722, 4.666, 1, 2, 0.359);
        });

        box(metal, jet, dx, 12.119 + s * 2.428, 1.591, 21.331, 0.162, 3.163);
    }

    for (let i = 0; i < 9; i++) {
        box(metal, 0x4c_50_52, dx + (i - 4) * 2.533, 9.107, 1.691, 0.029, 0.038, 2.739);
    }

    heightBay(builder, -14.476, 0.181, 17.939, 4.805, 4.037, 1, 11, 0.221);
    buildShowcaseBay(builder, -18.958, 0.254, 8.613, -0.099, 7, 7, 1, jet, 4.618, 4);
    buildShowcaseBay(builder, -10.668, 0.242, 7.347, 0.018, 16, 5, 2, jet, 4.579, 1);
    heightBay(builder, -3.993, 0.198, 5.677, 0.25, 4.352, 1, 3, 0.633);
    buildEntryLights(builder, -13.761, 9.048, 1.841, 16.3, 5);
    const right = w * 0.5 - 2;

    for (let j = 0; j < 9; j++) {
        const x = right - j * 2.539;
        const y = builder.ground(-44.15, x - 5.572);

        if (j === 4 || j === 7) {
            buildShowcaseBay(
                builder,
                x,
                0.297,
                1.715,
                y + 0.115,
                j === 4 ? 24 : 6,
                1,
                0,
                iron,
                3.579,
            );
        } else {
            heightBay(builder, x, 0.279, 1.329, y + 0.367, 3.574, 1, 1, 0.356 + j * 0.133);
        }

        if (j % 2 || j === 8) {
            heightBay(builder, x, 0.252, 1.216, 9.845, 4.316, 1, 1, 0.436 + j * 0.086);
        }
    }

    buildChannelLetters(builder, 'ВСЕ ИНСТРУМЕНТЫ', -9.725, 8.293, 0.437, 8.474, 0.497, 0xec_cf_be);

    buildChannelLetters(
        builder,
        'ЗДРАВСИТИ  АПТЕКА',
        -9.952,
        7.121,
        0.427,
        7.333,
        0.517,
        0xdd_f1_fc,
    );

    buildChainLetters(builder, 'magnit', -10.647, 5.652, 0.418, 5.531, 0.916, '#f7f0ee');
    buildChainLetters(builder, 'mobileMts', -5.494, 5.656, 0.429, 2.716, 0.623, '#fff8ed');
    buildChannelLetters(builder, 'МАГНИТ КОСМЕТИК', 9.572, 4.754, 0.43, 6.553, 0.464, cream);
    tag(2, 9.513, 6.042, 0.566, 4.736, 0.659);
    tag(10, 1.711, 5.17, 0.478, 4.132, 0.565);
    tag(11, -15.27, 5.227, 0.514, 4.562, 0.55);
    box(metal, jet, -18.611, 4.321, 1.328, 9.739, 0.224, 2.682);
    buildEntryLights(builder, -18.629, 4.187, 1.582, 9.3);
};

const screen = (builder, x, z, w, d, y, h) => {
    const {box, metal} = builder;
    box(metal, 0x69_6b_6b, x, y + h * 0.5, z, w, h, d);
    const roof = ash;
    box(metal, roof, x, y + h + 0.063, z, w + 0.171, 0.14, d + 0.168);
    builder.level(467);

    for (const s of [-1, 1]) {
        const side = z + d * 0.5 * s;
        box(metal, iron, x, y + h * 0.5, side, w - 0.144, h - 0.229, 0.073);
        const n = Math.floor(w / 0.387);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                0xaf_b1_ac,
                x + w * ((i + 0.5) / n - 0.5),
                y + h * 0.5,
                side + s * 0.063,
                0.076,
                h + 0.064,
                0.24,
            );
        }

        const m = Math.floor(d / 0.407);

        for (let i = 0; i < m; i++) {
            box(
                metal,
                0x97_9e_99,
                x + s * w * 0.5,
                y + h * 0.5,
                z + d * ((i + 0.5) / m - 0.5),
                0.266,
                h + 0.051,
                0.076,
            );
        }
    }

    builder.level();
};

const totem = (builder, tag) => {
    const {box, metal} = builder;

    builder.pose(-52.793, builder.ground(-52.793, -50.163), -50.163, -2.628, () => {
        box(metal, iron, 0, 5.808, 0, 3.314, 8.773, 0.743);

        for (const s of [-1, 1]) {
            box(metal, 0x64_65_65, s * 1.231, 0.918, 0, 0.304, 1.928, 0.4);

            builder.pose(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
                for (let i = 0; i < 8; i++) {
                    tag(i, 0, 9.588 - i * 1.088, 0.486, 3.254, 1.004, 0.095);
                }
            });
        }

        box(builder.concrete, ash, 0, 0.1, 0, 3.489, 0.327, 1.056);
    });
};

export const buildRiverParkMall = builder => {
    const tag = buildStoreStrips(builder, 'soviet-river', signs);

    buildArcadeShell(builder, wall, top, clay, (i, w) => {
        const brick = i === 0 ? 0x71_58_50 : clay;
        builder.box(builder.brick, brick, 0, 6.825, 0.045, w + 0.066, 15.641, 0.197);
        builder.box(builder.metal, 0x56_53_4f, 0, -0.196, 0.128, w, 0.823, 0.096);
        builder.box(builder.metal, iron, 0, top - 0.109, 0.067, w + 0.113, 0.277, 0.321);

        if (i === 6) {
            south(builder, w);
        } else if (i === 5) {
            terrace(builder, tag, w);
        } else if (i === 7) {
            for (let j = 0; j < 4; j++) {
                heightBay(
                    builder,
                    (j - 1.5) * 5.275,
                    0.237,
                    1.931,
                    9.603,
                    4.032,
                    1,
                    1,
                    0.172 + j * 0.238,
                );
            }

            buildCargoDoor(builder, 2.993, 0.157, 4.773, -0.387, 4.035);
        } else {
            const n = Math.floor(w / 4.319);

            for (let j = 0; j < n; j++) {
                const u = ((j + 0.5 - n * 0.5) * w) / n;
                heightBay(builder, u, 0.238, 1.35, 8.274, 4.758, 2, 1, 0.282 + j * 0.118);

                if (i === 0 && j % 5 === 3) {
                    continue;
                }

                heightBay(builder, u, 0.242, 1.418, 1.067, 3.373, 1, 1, 0.531 + j * 0.176);
            }

            if (i === 0) {
                buildCargoDoor(builder, -17.441, 0.165, 4.132, 0.037, 4.462);
                buildCargoDoor(builder, 3.676, 0.165, 4.118, 0.046, 4.421);
                buildCondensers(builder, 12.164, 0.192, 5.357, 5);
            } else if (i === 2) {
                buildCargoDoor(builder, -3.774, 0.179, 4.125, 0.27, 4.424);
            }
        }
    });

    buildRooftopEquipment(builder, 75, 31, top, 17);
    screen(builder, 24.039, -15.767, 34.933, 18.922, top, 4.537);
    screen(builder, 28.943, -15.855, 17.873, 17.047, top + 4.582, 4.195);
    screen(builder, -27.767, 15.655, 23.294, 21.844, top, 3.376);
    builder.box(builder.metal, 0x5c_5b_5e, -0.919, top + 0.565, -21.477, 43.745, 1.474, 1.033);
    builder.box(builder.metal, 0xa9_ab_ab, -0.919, top + 1.329, -21.479, 43.734, 0.052, 1.031);

    for (let i = 0; i < 10; i++) {
        const x = -21.821 + i * 4.388;
        builder.box(builder.metal, ash, x, top + 0.768, -18.875, 1.066, 0.919, 4.614);

        if (i % 3 === 0) {
            builder.drum(builder.metal, ash, x, top + 1.334, -16.016, 0.346, 2.603, 0.377, 9);
        }
    }

    buildSteelRail(builder, -39.331, -28.346, 8.119, -28.346, top, top, 0.737, 2.977, ash);
    totem(builder, tag);
};
