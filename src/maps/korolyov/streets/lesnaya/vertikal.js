import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildCondensers,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCargoDoor,
    buildAirConditioner,
    buildCladding,
    buildChainLetters,
    rectangle,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerWindows,
    buildTowerPier,
    buildRoofLedge,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math;
const blue = 0x75_b1_d6;
const cream = 0xf2_e5_bf;
const copper = 0x8c_51_41;
const white = 0xf6_f2_e9;
const silver = 0xa9_b1_b8;
const slate = 0x46_48_46;
const jet = 0x29_2f_33;
const brown = 0x6d_41_34;
const top = 14.317;

const directory = [
    ['ВЕРТИКАЛЬ', '8c2c2d', 'fff5f1', 'ТОРГОВО-РАЗВЛЕКАТЕЛЬНЫЙ ЦЕНТР'],
    ['GSM', '1675ae', 'fafbf4', 'РЕМОНТ   ТЕЛЕФОНОВ'],
    ['ПАРИКМАХЕРСКАЯ', '38312f', 'f5ece1'],
    ['АТЕЛЬЕ', 'e9e9dc', '413331'],
    ['ХИМЧИСТКА', 'edebe7', '215666'],
    ['КЛЮЧИ', 'eca434', '363430'],
    ['Булочная', '814831', 'f3ecd9', '', 'italic bold 102px Georgia'],
    ['МЯСНИЦКИЙ РЯД', '813b32', 'f9e3ce'],
    ['ЦВЕТЫ & ПОДАРКИ', '323236', 'f4f2e6'],
    ['HARD GYM', '45372f', 'f2edda'],
    ['САЛОН СВЯЗИ', '375e43', 'f3e5b3'],
    ['салон  красоты', '76584e', 'f2cead'],
    ['ХАВАС', '2d7256', 'fff8ee'],
    ['ГРИЛЬНАЯ', '487547', 'ffffef', 'ШАУРМА  •  ГРИЛЬ  •  КОФЕ'],
    ['ИЛЬ ПАТИО', '802b22', 'f6edda'],
    ['ПЛАНЕТА СУШИ', '35363a', 'eee8d2'],
    ['ОПТИКА', 'f5ece4', '1b8796'],
    ['ПРАВИЛЬНЫЙ КОФЕ', '6d4635', 'f5f2ee'],
    ['РУССАН', '902e27', 'fffaf1', 'АВТОМАРКЕТ'],
    ['ламода', '343137', 'fff9f3'],
    ['ТРИКОТАЖ', '315181', 'ffffff'],
    ['ОКНА', '437d8a', 'f6f7ed'],
];

const fascia = (builder, w, y, main, k) => {
    const n = Math.max(Math.round(w / (main ? 4.196 : 5.186)), 1);

    buildCladding(
        builder,
        0,
        0.146,
        w + 0.114,
        y - 0.021,
        y + 2.581,
        blue,
        1.203,
        1.291,
        0x55_79_92,
    );

    for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5);

        buildOfficeLights(
            builder,
            u,
            0.228,
            main ? 3 : 2,
            y + 0.417,
            (w / n - (main ? 0.607 : 2.044)) / (main ? 3 : 2),
            1.693,
            0x66_84_9a,
        );

        if ((k === 6 && i === 2) || (k === 1 && i === 1)) {
            buildAirConditioner(builder, u, y + 0.343, 0.267);
        }
    }
};

const tradeWing = (builder, tag, k, w) => {
    const left = k === 10 || k === 11;
    const side = k === 10 || k === 8;
    const {box, metal} = builder;

    if (k === 11) {
        box(metal, 0xa8_51_23, 0, 2.079, 1.724, w + 1.031, 4.677, 3.454);

        for (let i = 0; i < 4; i++) {
            const u = w * ((i + 0.5) / 4 - 0.5);

            buildShowcaseBay(
                builder,
                u,
                3.538,
                w * 0.25 - 0.823,
                0.071,
                7 + i,
                4,
                i === 1 || i === 3 ? 1 : -1,
                slate,
                3.212,
            );

            box(metal, 0x99_53_29, u - w * 0.125, 1.763, 3.628, 0.456, 3.696, 0.393);
        }

        box(metal, brown, 0, 3.875, 3.531, w + 1.275, 1.242, 0.388);
        tag(6, 1.362, 3.891, 3.754, 5.194, 1.092);
        tag(7, 7.621, 3.904, 3.761, 5.726, 0.834);
        buildChannelLetters(builder, 'ОВОЩИ И ФРУКТЫ', -6.522, 3.904, 3.778, 5.487, 0.411, white);
        buildChainLetters(builder, 'cosmetic', -7.623, 11.44, 0.407, 5.268, 1.788, 'd4296a');
        buildChainLetters(builder, 'dnsPc', -0.769, 11.617, 0.433, 6.236, 2.788, 'ff641b');
        buildChannelLetters(builder, 'ЦИФРОВАЯ И', 5.258, 12.019, 0.452, 5.388, 0.527, 0xe7_58_24);

        buildChannelLetters(
            builder,
            'БЫТОВАЯ ТЕХНИКА',
            6.232,
            11.347,
            0.462,
            7.167,
            0.531,
            0xdb_4d_1f,
        );

        buildChannelLetters(builder, 'АПТЕКА', -7.862, 7.52, 0.451, 3.717, 0.656, 0x30_7b_34);
        buildChannelLetters(builder, 'РИГЛА', -3.559, 7.52, 0.451, 3.177, 0.664, 0x30_7b_34);

        for (const [x, y, tint] of [
            [-0.19, 0, 0x19_55_a3],
            [0.164, 0, 0xe3_39_36],
            [0, 0.187, 0x13_85_46],
            [0, -0.178, 0x13_85_46],
        ]) {
            builder.orb(metal, tint, x - 5.62, y + 7.496, 0.536, 0.186, 0.211, 0.119, 10);
        }

        buildChainLetters(builder, 'vkus', 6.429, 7.423, 0.462, 7.576, 1.917, '08833d');
    } else if (k === 10) {
        buildShowcaseBay(builder, 0, 0.148, w - 0.227, 0.089, 10, 7, 3, silver, 4.26);
        tag(8, -0.491, 3.787, 0.499, 7.593, 0.891);
        buildChainLetters(builder, 'crossMarket', 0, 11.999, 0.487, w + 1.142, 2.614, '136637');
        buildChainLetters(builder, 'ozon', 1.944, 8.118, 0.489, 4.131, 1.378);
        builder.drum(metal, 0xc4_5c_80, -3.93, 0.36, 1.081, 0.453, 0.793, 0.616, 12);
        builder.orb(builder.matte, 0xe2_7a_a2, -3.924, 1.363, 1.087, 0.775, 0.822, 0.774, 10);
        builder.level(136);

        for (let i = 0; i < 17; i++) {
            const a = i * 2.39;

            builder.orb(
                builder.matte,
                i % 3 ? 0xff_af_c1 : 0xef_43_62,
                -3.924 + 0.724 * Math.cos(a),
                1.083 + i * 0.056,
                1.087 + 0.724 * Math.sin(a),
                0.177,
                0.206,
                0.184,
                6,
            );
        }

        builder.level();
    } else if (k === 8) {
        buildShowcaseBay(builder, 0, 0.152, w - 0.139, 0.064, 6, 9, 2, silver, 4.24, 2);
        buildChannelLetters(builder, 'ЧАЙХОНА', 0, 12.704, 0.42, w - 0.36, 0.971, 0xf2_ef_e5);
        tag(12, 1.525, 11.125, 0.495, 4.274, 0.892);
        tag(13, 0.784, 9.556, 0.481, 4.863, 1.756);

        for (const x of [-3.16, 4.2]) {
            buildAirConditioner(builder, x, 4.764, 0.375);
        }
    } else {
        for (let j = 0; j < 4; j++) {
            buildShowcaseBay(
                builder,
                ((j - 1.5) * w) / 4,
                0.207,
                w / 4 - 0.124,
                0.063,
                5 + j,
                4,
                j === 0 ? 1 : -1,
                silver,
                3.671,
            );
        }

        box(metal, 0xe9_e0_ca, 1.049, 3.879, 1.391, w - 1.049, 0.212, 3.101, 0, 0.04);

        for (const x of [-8.341, -3.127, 3.158, 9.768]) {
            box(metal, slate, x, 1.744, 2.744, 0.133, 4.171, 0.143);
        }

        builder.level(247);

        for (let i = 0; i < 4; i++) {
            const x = -6.099 + i * 5.264;
            box(builder.matte, brown, x, 0.836, 1.545, 4.073, 0.081, 1.411);

            for (const s of [-1, 1]) {
                box(metal, slate, x + s * 1.418, 0.347, 1.552, 0.107, 0.844, 0.672);
            }

            for (let j = 0; j < 4; j++) {
                box(builder.matte, brown, x + (j - 1.5) * 0.961, 0.39, 2.619, 0.538, 0.693, 0.518);
            }
        }

        builder.level();
        tag(14, -4.801, 11.961, 0.489, 6.443, 1.168);
        tag(15, 4.113, 11.931, 0.484, 6.968, 1.12);
        buildChannelLetters(builder, 'МАСТЕРА ТЕРРИТОРИИ', -1.71, 7.502, 0.456, 11.149, 0.692, jet);
    }

    buildCladding(builder, 0, 0.053, w + 0.087, 4.117, top, cream, 1.322, 1.287, 0xb6_ab_8e);
    fascia(builder, w, 4.756, true, k);

    if (!side) {
        fascia(builder, w, 8.474, true, k);
    }

    if (!left) {
        box(metal, silver, 0, top - 0.036, 0.122, w + 0.146, 0.144, 0.186);
    }
};

const skylight = (builder, tag) => {
    const {box, metal, rod} = builder;
    const points = [];

    for (let i = 0; i <= 12; i++) {
        const u = (i - 6) * 0.211;
        points.push([5.361 * Math.sin(u), 0.872 - 2.436 * (1 - Math.cos(u))]);
    }

    const glass = points.map(([x, z]) => [x, z * 0.343 + 0.213]);

    buildGlassRibbon(builder, glass, 4.173, 14.357, {
        rows: 5,
        n: 7,
        split: false,
        seed: 0.184,
        unit: 2,
        tint: 0xbf_c6_bf,
        silver: true,
    });

    for (const [i, [x, z]] of glass.entries()) {
        if (i === 12) {
            continue;
        }

        const [u, v] = glass[i + 1];

        for (const y of [4.127, 8.249, 12.393, 14.391]) {
            rod(metal, silver, [x, y, z + 0.065], [u, y, v + 0.065], 0.085, 0.106);
        }

        rod(metal, 0xb3_3e_42, [x, 14.834, z - 0.114], [u, 14.834, v - 0.114], 0.844, 0.506);
    }

    for (const x of [-1, 1]) {
        buildShowcaseBay(builder, x * 3.189, 0.127, 3.537, 0.092, 2, 3, 1, silver, 3.965);
    }

    buildShowcaseBay(builder, 0, 0.447, 3.926, 0.116, 0, 4, 1, silver, 3.773, 2);
    box(metal, silver, 0, 4.113, 0.611, 10.48, 0.204, 0.871);

    for (let i = 0; i < 4; i++) {
        tag(i + 1, (i - 1.5) * 1.954, 7.281, 0.931, 1.943, 1.752);
    }

    box(metal, 0xaa_35_36, 0, 14.832, 0.906, 10.627, 0.816, 0.465);

    buildChannelLetters(
        builder,
        'ТОРГОВО РАЗВЛЕКАТЕЛЬНЫЙ ЦЕНТР',
        0,
        14.843,
        1.159,
        9.942,
        0.302,
        white,
    );

    buildChannelLetters(builder, 'ВЕРТИК', -1.737, 15.879, 0.758, 6.828, 1.308, white);
    buildChannelLetters(builder, 'А', 2.419, 15.943, 0.764, 1.511, 1.578, 0xd7_31_32);
    buildChannelLetters(builder, 'ЛЬ', 4.388, 15.909, 0.765, 2.274, 1.264, white);
    builder.drum(builder.glass, 0x84_9e_ae, 0, 17.245, -3.713, 5.049, 6.589, 0.057, 16);

    for (let i = 0; i < 16; i++) {
        const a = (PI * i) / 8;

        rod(
            metal,
            0x98_a0_a5,
            [Math.cos(a) * 5.048, 14.321, -3.713 + Math.sin(a) * 5.048],
            [0, 20.624, -3.713],
            0.082,
            0.088,
        );
    }
};

const stairLoggia = (builder, from, h, floors) => {
    const {box, metal, matte} = builder;
    const stop = from + h * floors;
    box(matte, 0xca_78_55, 0, (from + stop) * 0.5, 0.072, 6.657, stop - from, 0.126);

    for (const s of [-1, 1]) {
        buildGlassRibbon(
            builder,
            [
                [s * 5.104 - 1.742, 0.34],
                [s * 5.104 + 1.742, 0.34],
            ],
            from,
            stop,
            {n: 4, rows: floors, unit: 2, seed: 0.161 + s * 0.226, tint: 0xba_ca_d6, silver: true},
        );

        box(metal, white, s * 3.411, (stop + from) * 0.5, 0.281, 0.274, stop - from, 0.328);
    }

    buildElevation(builder, {
        w: 6.644,
        z: 0.159,
        n: 1,
        base: from,
        rows: floors,
        h,
        width: 1.591,
        height: 1.978,
        tile: wallFinish.render,
        color: 0xca_82_5f,
        kind: wallStyle.return,
        seed: 0.116,
    });

    for (let j = 0; j < floors; j++) {
        const y = from + j * h;
        box(matte, white, 0, y, 0.647, 6.994, 0.192, 1.227);
        builder.level(582);
        box(metal, white, 0, y + 0.975, 1.228, 6.822, 0.071, 0.084);
        builder.level(249);

        for (let i = 0; i < 19; i++) {
            box(metal, white, (i - 9) * 0.345, y + 0.541, 1.212, 0.027, 0.875, 0.033);
        }

        builder.level();

        if (j % 3 === 0) {
            buildAirConditioner(builder, 2.284, y + 1.611, 0.224);
        }
    }
};

const tower = builder => {
    const {box, metal} = builder;
    const h = 3.012;
    const from = 14.274;
    const n = 19;
    const stop = from + h * n;
    const walls = rectangle(24.67, 28.157);
    const tint = 0xee_e9_da;
    const taupe = 0xde_d1_b6;

    buildArcadeShell(builder, walls, stop + 0.561, tint, (k, w) => {
        if (k === 2) {
            buildCladding(builder, 0, 0.131, w, 4.121, top, cream);
            buildCladding(builder, 0, 0.171, w, 10.994, 14.279, blue);
            stairLoggia(builder, 4.424, (stop - 4.424) / 22, 22);

            for (const s of [-1, 1]) {
                const rows = 22;

                buildTowerPier(
                    builder,
                    s * 9.543,
                    0.178,
                    5.638,
                    4.493,
                    (stop - 4.493) / rows,
                    rows,
                    [
                        [2, taupe],
                        [3, blue],
                        [9, white],
                        [17, tint],
                        [22, white],
                    ],
                    1.638,
                    2,
                    0.831 + 0.073 * s,
                );
            }

            return;
        }

        const half = w * 0.5;
        let strip;

        if (k === 3) {
            strip = 5.622;
        } else {
            strip = k === 1 ? 4.774 : 4.646;
        }

        const width = half - strip * 0.5;

        buildGlassRibbon(
            builder,
            [
                [-strip * 0.5, 0.168],
                [strip * 0.5, 0.168],
            ],
            from,
            stop,
            {n: 5, rows: n, unit: 3, seed: 0.287 * k + 0.022, tint: 0x9c_ad_bd, silver: true},
        );

        for (const s of [-1, 1]) {
            const x = half - width * 0.5;

            const palette = [
                [2, tint],
                [6, taupe],
                [13, 0xe3_9c_7c],
                [15, 0xe7_be_96],
                [18, 0xe2_9d_7e],
                [19, white],
            ];

            const u = x - width * 0.34;
            const a = s < 0 ? 0.035 : 0.449;

            buildTowerWindows(
                builder,
                u * s,
                0.112,
                width * 0.32,
                from,
                h,
                n,
                tint,
                1.596,
                1.608,
                1,
                a + 0.416,
            );

            buildTowerPier(
                builder,
                (x - 0.054 * width) * s,
                0.112,
                width * 0.255,
                from,
                h,
                n,
                palette,
                1.477,
                1,
                a + 0.413,
            );

            buildTowerPier(
                builder,
                (x + 0.234 * width) * s,
                0.112,
                width * 0.324,
                from,
                h,
                n,
                [
                    [7, taupe],
                    [16, tint],
                    [19, blue],
                ],
                1.588,
                1,
                a - 0.091,
            );

            buildTowerWindows(
                builder,
                s * (half - 0.052 * width),
                0.111,
                width * 0.107,
                from,
                h,
                n,
                white,
            );

            if (k !== 3 && k !== 0) {
                continue;
            }

            box(metal, 0x40_59_64, s * (half - 2.432), stop + 0.744, 0.142, 7.27, 0.495, 2.073);
        }
    });

    buildRoofLedge(builder, -12.616, 12.614, -14.265, 14.234, stop + 0.325, 0.612, 0x4e_75_86);
    buildRooftopEquipment(builder, 22.69, 23.745, stop + 1.038, 6);
};

const serviceYard = (builder, k, w, base, tag) => {
    const {box, metal} = builder;
    const gym = k === 6 && w > 16;

    buildCladding(
        builder,
        0,
        0.096,
        w + 0.058,
        base - 0.278,
        4.098,
        copper,
        1.506,
        1.38,
        0x62_40_3b,
    );

    buildCladding(builder, 0, 0.087, w + 0.086, 4.108, top, cream, 1.524, 1.307, 0x98_8a_74);

    if (w > 7) {
        for (let j = 0; j < 2; j++) {
            fascia(builder, w, 5.317 + 4.275 * j, k === 6, k);
        }
    }

    if (k === 12) {
        for (let j = 0; j < 7; j++) {
            buildOfficeLights(builder, (j - 3) * 6.745, 0.127, 2, 1.446, 1.213, 1.851, silver);
        }

        buildCargoDoor(builder, 18.742, 0.271, 3.713, 0.043, 3.527, 0x17_7d_b3);

        for (const x of [12.294, 6.884, -4.167]) {
            buildCondensers(builder, x, 0.362, 3.123, 3, 1.266);
            buildCondensers(builder, x, 0.362, 1.751, 3, 1.266);
        }
    }

    if (k === 1 || k === 2) {
        for (const x of [-w * 0.241, 0, w * 0.241]) {
            if (k === 1) {
                buildOfficeLights(builder, x, 0.129, 2, 1.446, 1.213, 1.851, silver);
            } else {
                buildCargoDoor(
                    builder,
                    x,
                    0.233,
                    4.084,
                    base + 0.075,
                    3.663,
                    x === 0 ? 0x52_3c_37 : 0x6e_5c_4d,
                    false,
                );
            }
        }
    }

    if (gym) {
        for (const x of [-6.598, -4.324, 5.313, 7.767]) {
            buildOfficeLights(builder, x, 0.201, 1, 1.14, 1.143, 1.727, silver);
        }

        box(metal, 0x47_36_35, 0, 1.98, 0.231, 8.984, 4.571, 0.135);
        tag(9, 0, 3.435, 0.477, 7.652, 0.929);

        for (let j = 0; j < 6; j++) {
            const u = -2.345 + j * 0.85;

            builder.line(
                metal,
                silver,
                [
                    [u, 0, 1.466],
                    [u, 0.854, 1.206],
                    [u, 0.854, 0.875],
                    [u, 0, 0.687],
                ],
                0.047,
                0.049,
            );
        }

        buildCondensers(builder, 1.934, 0.334, 5.715, 2, 4.803);
    }

    if (k === 3 || k === 4) {
        const wash = k === 4;

        if (wash) {
            buildChannelLetters(builder, 'МОЙКА', 0, 4.574, 0.518, 5.923, 0.873, 0xc5_33_2c);
        }

        const n = wash ? 2 : 6;

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);

            buildCargoDoor(
                builder,
                x,
                0.21,
                w / n - 0.687,
                0.071,
                3.735,
                j % 3 ? 0x63_50_43 : 0x47_3d_35,
                false,
            );

            const u = x - (w / n) * 0.5 + 0.32;
            box(metal, white, u, 2.015, 0.412, 0.666, 4.259, 0.642);

            for (let m = 0; m < 5; m++) {
                for (const s of [-1, 1]) {
                    const y = 0.213 + m * 0.521;

                    builder.rod(
                        metal,
                        m % 2 ? 0x25_23_26 : 0xe9_bb_2b,
                        [u + s * 0.347, y, 0.738],
                        [u, y + 0.317, 0.738],
                        0.367,
                        0.062,
                    );
                }
            }
        }
    }
};

export const buildVertikalCentre = (builder, building) => {
    const tag = buildStoreStrips(builder, 'vertikal', directory);

    const loop = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(0.1 * x, 0.1 * building.loops[0][i * 2 + 1]));

    buildArcadeShell(builder, loop, top, cream, (k, w, y) => {
        if (k === 9) {
            skylight(builder, tag);
        } else if (k >= 7 && k <= 11) {
            tradeWing(builder, tag, k, w);
        } else if (k !== 0 && k !== 13) {
            serviceYard(builder, k, w, y, tag);
        }
    });

    builder.pose(28.469, 0, -18.512, 0, () => tower(builder));

    for (const z of [-19.784, 17.274]) {
        builder.pose(-20.114, 0, z, 0, () => buildRooftopEquipment(builder, 21, 17, top, 3));
    }
};

// угловая кофейня на Лесной, 14А
export const buildLesnaya14ACafe = (builder, building) => {
    const tag = buildStoreStrips(builder, 'vertikal', directory);
    const {box, metal} = builder;

    const loop = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(0.1 * x, 0.1 * building.loops[0][i * 2 + 1]));

    buildArcadeShell(builder, loop, 14.663, 0xde_da_cc, (k, w, base) => {
        const main = k === 5,
            n = Math.round(w / 4.274);

        buildTowerWindows(
            builder,
            0,
            0.063,
            w,
            3.737,
            3.331,
            3,
            0xe4_e1_d7,
            1.803,
            1.798,
            n,
            0.119 * k + 0.027,
        );

        buildCladding(builder, 0, 0.143, w + 0.074, base - 0.481, 3.763, 0x80_64_54);
        box(metal, 0x4c_49_46, 0, 14.663, 0.199, w + 0.467, 0.323, 0.551);

        if (main) {
            for (let j = 0; j < 4; j++) {
                let displayIndex;

                if (j === 0) {
                    displayIndex = 2;
                } else {
                    displayIndex = j === 2 ? 3 : -1;
                }

                buildShowcaseBay(
                    builder,
                    (j - 1.5) * 7.849,
                    0.318,
                    7.764,
                    base + 0.137,
                    6 + j,
                    7,
                    displayIndex,
                    slate,
                    3.279,
                );
            }

            box(metal, 0x62_48_38, 1.877, 3.617, 1.217, w - 3.591, 0.815, 2.241);
            tag(17, -4.392, 3.816, 2.398, 8.925, 0.971);
            tag(20, -10.936, 4.198, 0.61, 3.777, 0.714);
            tag(19, -4.226, 6.911, 0.354, 4.822, 0.673);
            tag(21, 8.914, 3.758, 2.391, 4.097, 0.75);

            for (let j = 0; j < 4; j++) {
                const x = -8.442 + j * 2.821;
                builder.drum(builder.matte, 0x5c_48_36, x, 1.019, 2.241, 0.521, 0.096, 0.521, 12);
                builder.drum(metal, slate, x, 0.49, 2.241, 0.074, 1.105, 0.075, 8);

                for (const s of [-1, 1]) {
                    box(metal, slate, x + s * 0.718, 0.233, 2.291, 0.42, 0.49, 0.468);

                    box(
                        builder.matte,
                        0x9a_70_46,
                        x + s * 0.917,
                        0.728,
                        2.293,
                        0.074,
                        0.623,
                        0.469,
                    );
                }
            }
        } else if (k === 0) {
            tag(18, 5.495, 3.816, 0.544, 6.843, 1.374);
            buildShowcaseBay(builder, 4.79, 0.357, 7.486, base + 0.079, 6, 6, 3, silver, 3.009);
            buildCargoDoor(builder, -4.018, 0.244, 3.992, 0.064, 3.026, 0x59_60_68);
        } else {
            for (let i = 0; i < n; i++) {
                buildOfficeLights(
                    builder,
                    ((i + 0.5 - n * 0.5) * w) / n,
                    0.323,
                    2,
                    1.249,
                    1.19,
                    1.517,
                    silver,
                );
            }

            if (k === 4) {
                buildCondensers(builder, -8.76, 0.433, 3.618, 7, 1.287);
            }
        }
    });

    builder.pose(3.811, 0, -6.756, 0, () => buildRooftopEquipment(builder, 21, 13.329, 14.72, 2));
};

export const buildAmberHouse = (builder, building) => {
    const {box, metal, matte} = builder;
    const levels = 16;
    const base = 4.251;
    const floor = 2.972;
    const stop = base + floor * levels;

    const tag = buildStoreStrips(builder, 'pushkin-dental', [
        ['MRT', '353231', 'e3e1dc'],
        [
            'Жемчуг',
            '19777d',
            'fff7ec',
            'СТОМАТОЛОГИЯ  •  МЕДИЦИНСКИЙ ЦЕНТР',
            'italic bold 96px Georgia',
        ],
    ]);

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        stop + 0.561,
        0xbf_81_57,
        (k, w, y) => {
            const long = w > 36,
                n = long ? 12 : 3,
                pitch = w / n;

            for (let i = 0; i < n; i++) {
                const x = w * ((i + 0.5) / n - 0.5);

                const reach = long && [0, 2, 3, 4, 7, 8, 9, 11].includes(i),
                    z = reach ? 0.776 : 0.171;

                const color = long && [1, 5, 6, 10].includes(i) ? 0xd2_98_64 : 0xe9_aa_6a;

                if (reach) {
                    box(matte, 0xc6_80_4e, x, stop * 0.5, 0.373, pitch + 0.019, stop, 0.753);
                }

                const balcony = i % 3 === 0 || i % 4 === 1;

                buildElevation(builder, {
                    w: pitch,
                    x,
                    z,
                    base,
                    h: floor,
                    n: 1,
                    rows: levels,
                    width: balcony ? pitch - 0.403 : pitch - 0.961,
                    height: balcony ? 1.812 : 1.591,
                    tile: wallFinish.whiteBrick,
                    kind: balcony ? wallStyle.loggia : wallStyle.flat,
                    color,
                    seed: i * 0.047 + k * 0.28,
                });

                for (let j = 0; j < levels; j++) {
                    let shade;

                    if (j % 3 === 2 && reach) {
                        shade = 0xc4_77_55;
                    } else {
                        shade = j % 3 === 2 ? 0xa6_59_3d : 0xf5_c5_80;
                    }

                    const dy = base + j * floor;

                    box(
                        matte,
                        shade,
                        x,
                        dy + 0.056,
                        z + 0.015,
                        pitch + 0.023,
                        j % 3 === 2 ? 0.989 : 0.126,
                        0.063,
                    );

                    if ((i * 3 + j * 5 + k * 3) % 13 === 3) {
                        buildAirConditioner(builder, x + 0.581, dy + 0.211, z + 0.057, 0xbb_b9_b6);
                    }
                }

                if (k === 0 && i >= 4 && i < 11) {
                    buildShowcaseBay(
                        builder,
                        x,
                        z + 0.154,
                        pitch - 0.135,
                        0.109 + y,
                        5,
                        4,
                        i === 4 || i === 8 ? 1 : -1,
                        silver,
                        3.15,
                    );
                } else {
                    buildOfficeLights(builder, x, z + 0.087, 3, y + 0.966, 0.894, 1.786, white);
                }

                box(metal, brown, x, stop + 0.388, z, pitch + 0.079, 0.143, 0.174);
            }

            if (k === 0) {
                box(matte, 0xc6_7e_55, 4.434, 3.673, 0.897, 29.674, 1.208, 0.627);
                tag(0, -6.598, 3.632, 1.271, 3.934, 1.016);
                tag(1, 11.419, 3.719, 1.269, 11.839, 1.343);
            }
        },
    );

    buildRoofLedge(
        builder,
        -building.w * 0.5,
        building.w * 0.5,
        -building.l * 0.5,
        building.l * 0.5,
        stop + 0.517,
        0.415,
        0xc8_7e_5c,
    );

    buildRooftopEquipment(builder, 47, 14, stop + 1.013, 5);
};
