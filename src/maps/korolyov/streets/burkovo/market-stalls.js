import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildChainLetters,
    buildCargoDoor,
    rectangle,
    buildEntryLights,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const iron = 0x32_38_3f;
const ash = 0x5d_5f_61;
const silver = 0xc4_c6_c8;
const white = 0xe6_e5_e3;
const grass = 0x36_90_31;
const deepGreen = 0x23_6e_28;
const coffee = 0x55_40_3a;
const storey = 7.438;

const labels = [
    ['ВИНОТЕКА', '33872b', '142f24'],
    ['ПАРИКМАХЕРСКАЯ', '33872b', 'ffffe6'],
    ['РАЗЛИВНОЕ', '33872b', 'ecd687'],
    ['ФАРМА  Т', '33872b', 'f7f1df', 'АПТЕКА'],
    ['ШAШЛЫК ПЛЮС', '42353a', 'ffffff'],
    ['ТАБАК', '39353e', 'edeae7'],
    ['КРУАССАН   •   КОФЕ', '533931', 'f4b65d'],
    ['СЫР да МАСЛО', '524041', 'f4eddd'],
    ['ОДЕЖДА', '544043', 'eee9e4'],
    ['АРЕНДА', 'ad2727', 'ffffff', 'ПОМЕЩЕНИЯ  ОТ  15 м²'],
    ['ЕРМОЛИНО', '47383d', 'ffffff', 'ФИРМЕННЫЙ МАГАЗИН'],
    ['ДОМ БЫТА', '33872b', 'f3bf60'],
    ['КОСМЕТИКА', '4c3b39', 'ebdfda'],
    ['ЖЕНСКОЕ БЕЛЬЁ', '33872b', 'f0ede6'],
    ['Яндекс   Маркет', '523d37', 'f0c943'],
    ['WILDBERRIES', '523d39', 'f3efe9'],
];

const outerRail = (builder, w) => {
    const n = Math.ceil(w / 2.597);
    builder.level(347);

    for (const y of [0.394, 0.589]) {
        builder.box(builder.metal, ash, 0, storey + y, -0.231, w, 0.031, 0.042);
    }

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            ash,
            w * (i / n - 0.5),
            storey + 0.231,
            -0.227,
            0.047,
            0.692,
            0.047,
        );
    }

    builder.level();
};

const booth = (builder, tag, x, z, w, y, s, id, door = -1) => {
    const d = 2.977,
        roof = y + 3.517;

    builder.box(builder.matte, silver, x, y + 1.49, z - (d - 0.27) * 0.5, w, 3.985, d - 0.026);
    builder.box(builder.metal, coffee, x, roof - 0.282, z + 0.152, w + 0.056, 0.774, 0.316);
    builder.box(builder.metal, ash, x, roof + 0.137, z - d * 0.5, w + 0.128, 0.137, d + 0.631);

    for (const j of [-1, 1]) {
        builder.box(
            builder.metal,
            coffee,
            x + j * w * 0.5,
            roof - 0.273,
            z - d * 0.5,
            0.135,
            0.734,
            d + 0.412,
        );
    }

    const n = Math.max(2, Math.round((w - 0.208) / 1.293));

    buildShowcaseBay(
        builder,
        x,
        z + 0.173,
        w - 0.252,
        y,
        id,
        n,
        door === -1 ? -1 : Math.min(door, n - 1),
        white,
        2.733,
    );

    if (door < 0) {
        builder.box(builder.metal, 0xa6_a7_a5, x, y + 0.504, z + 0.287, w - 0.082, 0.944, 0.11);
    }

    const width = Math.min(w - 0.296, 4.116);

    if (s < 0) {
        buildChainLetters(builder, 'ozon', x, roof - 0.247, z + 0.321, width, 0.609);
    } else {
        tag(s, x, roof - 0.25, z + 0.425, width, 0.682, 0.086);
    }

    if (door >= 0) {
        builder.box(builder.concrete, ash, x, y - 0.057, z + 0.471, w, 0.172, 0.577);

        buildEntryLights(
            builder,
            x,
            roof - 0.694,
            z + 0.218,
            w - 0.628,
            Math.max(1, Math.floor(w / 2.354)),
        );
    }
};

const streamers = builder => {
    const {box, metal} = builder;

    for (let i = 0; i < 3; i++) {
        const x = 27.286 + (i % 2) * 0.747;
        const z = 1.727 + i * 2.59;
        const y = builder.ground(x, z);
        box(builder.concrete, 0xa8_aa_a8, x, y + 0.034, z, 0.696, 0.178, 0.699);

        builder.pose(x, y, z, -0.532 + 0.418 * i, () => {
            builder.rod(metal, 0x93_9e_96, [-0.389, 0, 0], [-0.334, 3.172, 0], 0.035, 0.037, 5);
            const tone = i === 1 ? white : grass;
            const rows = [];

            for (let j = 0; j <= 7; j++) {
                const t = j / 7,
                    u = -0.371 + t * 0.068;

                rows.push([
                    [u, 0.368 + 2.831 * t, 0.096 * Math.sin(5.3 * t)],
                    [0.378 - t * t * 0.169, 0.482 + 2.77 * t, 0.076 * Math.sin(5 * t + 0.472)],
                ]);
            }

            builder.skin(builder.matte, tone, rows);

            builder.skin(
                builder.matte,
                tone,
                rows.map(row => row.toReversed()),
            );

            builder.pose(
                0.016,
                1.91,
                0.158,
                0,
                () =>
                    buildChainLetters(
                        builder,
                        'five',
                        0,
                        0,
                        0,
                        2.023,
                        0.375,
                        i === 1 ? '#ba202b' : '#ffffff',
                    ),
                1,
                0,
                Math.PI * 0.496,
            );
        });
    }
};

// две линии киосков сходятся у входа со стороны Полевой
export const buildBurkovoMarketStalls = builder => {
    const tag = buildStoreStrips(builder, 'burkovo-centre', labels);
    const {box, metal} = builder;

    buildArcadeShell(builder, rectangle(46.234, 43.261), storey, silver, (i, w) => {
        buildCladding(builder, 0, 0.063, w, -0.811, storey, silver, 1.544, 1.067, 0x96_9d_a3);
        box(metal, ash, 0, storey - 0.034, 0.074, w + 0.18, 0.192, 0.317);
        box(metal, 0x77_7e_81, 0, 0.191, 0.067, w, 0.967, 0.158);

        if (i === 2 || i === 1) {
            for (const x of [-14.286, -8.468, 9.743]) {
                buildOfficeLights(builder, x, 0.131, 3, 4.711, 1.234, 1.041);
            }

            if (i === 2) {
                buildCargoDoor(builder, -12.289, 0.085, 4.553, 0.194, 3.855);
                buildCargoDoor(builder, -6.211, 0.085, 4.557, 0.194, 3.855);
                buildCondensers(builder, 9.741, 0.117, 2.775, 4);
                buildShowcaseBay(builder, 15.256, 0.169, 2.477, 0.28, 7, 2, 1, iron, 2.584);
            } else {
                buildShowcaseBay(builder, 0.297, 0.155, 6.771, -0.024, 7, 5, 1, iron, 2.938);
                tag(15, -1.647, 3.322, 0.209, 3.217, 0.57);
                tag(14, 1.636, 3.325, 0.206, 3.272, 0.57);
                buildCondensers(builder, 13.516, 0.127, 2.76, 3);
            }

            outerRail(builder, w);
            return;
        }

        buildCladding(builder, 0, 0.148, w, 5.14, storey, grass, 1.831, 1.114, deepGreen);
        box(metal, deepGreen, 0, 5.137, 0.132, w + 0.127, 0.152, 0.203);
        outerRail(builder, w);

        if (i === 0) {
            for (const x of [-14.388, -8.012, 0, 8.527, 15.93]) {
                buildOfficeLights(builder, x, 0.137, 4, 3.227, 1.28, 1.242, ash);
            }

            for (const [x, key] of [
                [-18.27, 'cosmetic'],
                [-12.195, 'five'],
                [2.512, 'chilled'],
            ]) {
                buildChainLetters(builder, key, x, 6.317, 0.206, 4.816, 0.598, '#f8f6ec');
            }

            for (const [x, j] of [
                [-6.781, 3],
                [-1.987, 2],
                [8.014, 1],
                [13.828, 13],
                [19.192, 3],
            ]) {
                tag(j, x, 6.29, 0.282, 4.476, 0.586);
            }

            tag(9, -10.51, 4.772, 0.257, 5.432, 0.944);

            for (const [x, z, width, j, id, door] of [
                [-19.683, 2.107, 6.259, 5, 25, 1],
                [-13.708, 2.23, 5.554, 8, 15, 2],
                [-7.982, 2.743, 5.663, -1, 24, 1],
                [0.136, 2.759, 10.392, 6, 11, 7],
                [9.384, 2.761, 7.912, 7, 18, 0],
                [17.893, 2.703, 8.939, 4, 23, 6],
            ]) {
                booth(builder, tag, x, z, width, builder.ground(x, 24.535) + 0.132, j, id, door);
            }
        } else {
            const y = builder.ground(23.37, 2.937) + 0.107;

            for (const [x, key] of [
                [-11.861, 'cosmetic'],
                [-5.943, 'five'],
                [0.623, 'wine'],
            ]) {
                buildChainLetters(builder, key, x, 6.313, 0.205, 5.332, 0.68, '#f6efe5');
            }

            tag(3, -19.576, 6.31, 0.267, 3.714, 0.693);
            tag(11, -15.937, 6.305, 0.281, 3.485, 0.669);
            tag(0, 6.417, 6.312, 0.26, 4.584, 0.588);

            buildChannelLetters(
                builder,
                'АПТЕКА',
                13.442,
                6.232,
                0.196,
                5.234,
                0.674,
                0xe9_f3_dd,
                deepGreen,
            );

            for (const x of [1.759, 6.798, 11.816, 16.259]) {
                buildOfficeLights(builder, x, 0.13, 2, y + 2.395, 1.864, 1.729, 0xae_b5_b4);
            }

            buildShowcaseBay(builder, -3.192, 0.165, 2.689, y, 16, 2, 0, ash, 3.077, 2);
            box(builder.metal, 0x16_69_38, -3.192, y + 3.286, 0.177, 2.876, 0.31, 0.123);

            builder.pose(-3.17, y + 2.913, 0.138, 0, () => {
                const color = builder.light(0x43_db_58, 1.366);
                box(builder.lamp, color, 0, 1.137, 0.147, 0.297, 0.961, 0.162);
                box(builder.lamp, color, 0, 1.137, 0.147, 0.996, 0.295, 0.171);
                buildChainLetters(builder, 'five', 0, 0.388, 0.251, 1.887, 0.396);
            });

            box(builder.concrete, 0xb6_ae_a0, -3.175, y - 0.127, 1.484, 4.883, 0.248, 2.731);
            box(builder.concrete, 0xa0_99_8a, -3.175, y - 0.244, 3.113, 2.248, 0.242, 0.659);

            for (const [x, arcadeShellWidth, k, o] of [
                [-16.565, 9.689, 7, 18],
                [-8.932, 5.547, 10, 18],
            ]) {
                booth(
                    builder,
                    tag,
                    x,
                    3.199,
                    arcadeShellWidth,
                    builder.ground(26.431, -x) + 0.144,
                    k,
                    o,
                    Math.round(arcadeShellWidth * 0.46),
                );
            }

            buildAirConditioner(builder, -7.286, 4.131, 0.126);
            box(metal, 0x84_7b_64, -5.151, y + 0.372, 0.921, 0.401, 0.821, 0.417);

            buildSteelRail(
                builder,
                0.167,
                3.235,
                13.602,
                3.284,
                y - 0.11,
                y + 0.097,
                0.614,
                1.882,
                0xa0_ab_a5,
            );
        }
    });

    buildRooftopEquipment(builder, 46.116, 43, storey, 6);
    streamers(builder);
};
