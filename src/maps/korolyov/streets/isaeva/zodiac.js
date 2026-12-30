import {buildRainPipe, buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {zodiacFloorOutline, zodiacCornerWindows} from './station-square-plan.js';

const lead = 0x32_35_3a;
const black = 0x1f_22_27;
const ash = 0x66_65_69;
const bronze = 0x6a_48_3d;
const cocoa = 0x4e_34_30;
const ice = 0xe6_e1_d7;
const cream = 0xff_f0_e2;
const smoke = 0xbf_c4_c1;
const silver = 0x87_8a_88;
const green = 0x53_c6_41;

const names = [
    ['АПТЕКА', '186c62', 'efffec'],
    ['ОПТИКА', '306d9b', 'ffffff'],
    ['Ярче!', '4d9b27', 'fffec2'],
    [
        'Белорусский торговый двор',
        'c2bfbb',
        '2c2f2c',
        'СВЕЖИЕ ПРОДУКТЫ КАЖДЫЙ ДЕНЬ',
        'bold 56px Arial',
    ],
    ['КОФЕ', '463533', 'ffffff', 'С СОБОЙ'],
    ['Красная икра', '952c2d', 'ffe3a2', '', 'bold 88px Georgia'],
    ['АВЕРС', '363338', 'ffb964', 'ЮВЕЛИРНАЯ МАСТЕРСКАЯ'],
    ['ОПТИКА', '393934', 'ffffff'],
    ['БЕЛОРУССКИЕ', '156533', 'f7e3a9', 'ПРОДУКТЫ'],
];

const cross = (builder, x, y, z, size) => {
    const light = builder.light(0x43_f5_17, 1.127);

    for (const [w, h] of [
        [size * 0.324, size],
        [size, size * 0.324],
    ]) {
        builder.box(builder.metal, 0x30_77_37, x, y, z - 0.076, w + 0.04, h + 0.04, 0.139);
        builder.box(builder.lamp, light, x, y, z, w, h, 0.025);
    }
};

const pickup = (builder, tag) => {
    const {box, metal, lamp, light, rod} = builder;
    buildCladdingSheets(builder, lead, 13.114, 0.031, 10.356, -0.061, 3.713);
    buildCladdingSheets(builder, smoke, 15.416, 0.227, 14.993, 3.276, 1.479, 1.421, 0.727, silver);

    buildShopBay(builder, 10.607, 0.101, 4.466, 0.252, 2.964, {
        id: 5,
        n: 4,
        sill: 0.854,
        transom: 0,
    });

    buildShopBay(builder, 13.383, 0.129, 1.311, 0.252, 2.982, {id: 2, n: 1, sill: 0, door: 0});

    buildShopBay(builder, 16.536, 0.113, 2.311, 0.252, 2.935, {
        id: 5,
        n: 2,
        door: 0,
        leaves: 2,
        sill: 0,
    });

    box(builder.concrete, ash, 13.137, 0.089, 0.428, 10.412, 0.348, 1.049);
    box(metal, silver, 13.137, 0.269, 0.432, 10.451, 0.049, 1.072);
    box(metal, ash, 13.151, 0.189, 1.163, 10.453, 0.066, 0.401);
    tag(4, 9.023, 1.414, 0.235, 1.122, 0.561, 0.017);
    const letters = 'WILDBERRIES';

    const palette = [
        0xbb_2c_74, 0xcf_3a_78, 0xc5_33_75, 0xb7_34_79, 0x98_34_78, 0x86_33_74, 0x86_39_77,
        0x7d_42_8c, 0x62_48_7e, 0x5b_49_84, 0x54_45_74,
    ];

    for (const [i, t] of [...letters].entries()) {
        let width;

        if (t === 'I') {
            width = 0.136;
        } else {
            width = t === 'W' ? 0.576 : 0.369;
        }

        buildChannelLetters(
            builder,
            t,
            10.675 +
                [0, 0.413, 0.72, 1.147, 1.599, 2.036, 2.463, 2.904, 3.233, 3.527, 3.957][i] -
                2.046,
            4.197,
            0.285,
            width,
            0.506,
            palette[i],
            0x47_42_4b,
            0.112,
            0,
        );
    }

    for (const y of [2.91, 3.246]) {
        box(metal, lead, 14.44, y, y < 3 ? 0.149 : 0.411, 8.086, 0.059, 0.069);
    }

    box(builder.glass, 0x95_af_b7, 14.44, 3.114, 0.798, 8.117, 0.02, 1.139, 0, 0.137);

    for (let i = 0; i < 9; i++) {
        const u = 10.488 + i * 0.976;
        rod(metal, ash, [u, 3.26, 0.196], [u, 3.043, 1.398], 0.056);
        rod(metal, ash, [u, 2.93, 0.183], [u, 3.169, 0.801], 0.033);
    }

    box(metal, lead, 14.44, 3.044, 1.413, 8.079, 0.054, 0.074);
    box(lamp, light(0xff_ef_dc, 0.87), 14.68, 3.023, 0.681, 6.651, 0.028, 0.102);

    buildShopBay(builder, 19.497, 0.117, 2.355, 0.23, 3.086, {
        n: 2,
        id: 0,
        frame: ice,
        transom: 2.386,
    });

    buildShopBay(builder, 22.189, 0.359, 3.124, 0.244, 3.045, {
        n: 3,
        id: 0,
        frame: ice,
        door: 0,
        doorFrame: silver,
    });

    for (const i of [0, 1]) {
        tag(i, 19.537, 2.846 - 0.541 * i, 0.234, 2.171, 0.536, 0.029);
    }

    box(metal, ice, 21.975, 4.009, 0.276, 3.636, 1.472, 0.269);
    cross(builder, 20.62, 4.022, 0.613, 1.014);
    tag(0, 22.296, 4.268, 0.459, 2.156, 0.451, 0.023);
    tag(1, 22.296, 3.815, 0.459, 2.156, 0.451, 0.023);
    cross(builder, 18.922, 1.552, 0.395, 0.817);
};

const dairy = (builder, tag) => {
    const {metal, box} = builder;

    for (let j = 0; j < 6; j++) {
        const [x, z] = zodiacCornerWindows[j],
            [u, v] = zodiacCornerWindows[j + 1];

        const w = Math.hypot(u - x, v - z);

        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(v - z, u - x), () => {
            const door = j === 5;

            buildShopBay(builder, 0, 0.048, w - 0.027, 0.149, 3.18, {
                frame: lead,
                doorFrame: green,
                n: 2,
                transom: 2.42,
                sill: door ? 0 : 0.133,
                id: 2,
                door: door ? 0 : -1,
            });

            if (door) {
                box(metal, green, -w * 0.238, 2.592, 0.247, w * 0.553, 0.11, 0.13);
                box(builder.concrete, silver, 0, -0.071, 0.341, 2.251, 0.426, 0.802);
            }

            buildCladdingSheets(
                builder,
                smoke,
                0,
                0.112,
                w + 0.044,
                3.307,
                1.423,
                2.556,
                1.603,
                silver,
            );

            if (j === 4 || j === 5) {
                if (j === 4) {
                    for (let k = 0; k < 3; k++) {
                        const t = k * 0.319;

                        builder.orb(
                            builder.matte,
                            k === 2 ? 0x2c_ab_54 : 0x46_8f_44,
                            -0.774 + t,
                            3.918 + 0.464 * t,
                            0.302,
                            0.328,
                            0.142,
                            0.08,
                            9,
                        );

                        builder.rod(
                            metal,
                            green,
                            [-0.966, 3.602, 0.235],
                            [-0.385 + t, 4.017 + t * 0.374, 0.235],
                            0.036,
                        );
                    }

                    tag(8, 0.562, 3.943, 0.174, 0.973, 0.489, 0.021);
                } else {
                    tag(3, 0, 3.952, 0.164, w, 0.684, 0.021);
                }
            }

            if (j === 0) {
                tag(6, 0, 4.014, 0.193, w * 0.933, 0.614, 0.056);
            }
        });
    }
};

// the brick entrance to the passage runs underneath a cantilevered ribbon of office windows
const walls = (builder, tag) => {
    const {box, matte} = builder;

    buildArcadeShell(builder, zodiacFloorOutline, 4.512, lead, (i, w, b) => {
        if (i <= 2) {
            if (i === 2) {
                buildRainPipe(builder, 0, 4.312);
            }

            if (i === 0) {
                buildShutter(builder, w * 0.19, 0.093, b, 2.683, silver);

                for (const x of [-7, -2, 1.6]) {
                    buildCondenser(builder, x, 3.661, 0.092);
                }

                for (const x of [-8.315, 7.814]) {
                    buildRainPipe(builder, x, 4.165, 0.143);
                }
            }
        } else if (i === 3) {
            buildCladdingSheets(builder, ash, 0, 0.044, w, b - 0.218, 4.536);
            buildShopBay(builder, 0, 0.128, w - 0.487, b + 0.123, 3.098, {n: 13, id: 4, door: 3});
            tag(7, -3.596, 3.796, 0.19, 4.453, 0.693);
            buildCondenser(builder, 2.743, 3.971, 0.109);
            buildRainPipe(builder, 6.57, 4.63, 0.163);
        } else if (i === 15) {
            buildCladdingSheets(builder, cocoa, 0, 0.064, w, b - 0.167, 4.872);

            for (const [j, key] of [2, 6, 5].entries()) {
                const x = ((j - 1) * w) / 3;

                buildShopBay(builder, x, 0.152, w / 3 - 0.286, b + 0.276, 2.931, {
                    n: 4,
                    door: j === 1 ? -1 : 1,
                    frame: silver,
                    id: 2 + j,
                });

                if (j === 1) {
                    buildChannelLetters(
                        builder,
                        'АВЕРС',
                        x,
                        3.639,
                        0.194,
                        3.41,
                        0.481,
                        0xd1_8c_35,
                        cocoa,
                        0.061,
                    );
                } else {
                    tag(key, x, 3.639, 0.188, 3.492, 0.531);
                }
            }

            box(matte, silver, 0, b + 0.088, 0.537, w, 0.311, 1.139);
            buildCondenser(builder, 4.912, 4.133, 0.203);
            buildRainPipe(builder, -5.552, 4.344, 0.182);
        } else if (i === 13) {
            buildShopBay(builder, 0, 0.097, w - 0.133, b + 0.226, 3.135, {n: 2, door: 0, id: 5});
        }
    });

    pickup(builder, tag);
    dairy(builder, tag);
};

const glazing = [
    [0, -22.134],
    [0, -12.48],
    ...zodiacCornerWindows,
    [10.027, 0],
    [23.43, 0],
    [23.43, -13.962],
    [20.331, -13.962],
    [20.331, -22.134],
    [0, -22.134],
];

const offices = builder => {
    const {box, metal} = builder;
    buildGlassRoof(builder, glazing.slice(1), 4.841, 0.246, lead);
    const options = {split: false, rows: 1, tint: 0xb1_c1_c9, seed: 0.418};
    buildGlassRibbon(builder, glazing.slice(0, 3), 4.893, 7.492, {...options, n: 9});
    buildGlassRibbon(builder, zodiacCornerWindows, 4.817, 7.531, {...options, n: 6, seed: 0.571});
    buildGlassRibbon(builder, glazing.slice(8, 10), 4.876, 7.471, {...options, n: 1});

    for (const [x, z] of zodiacCornerWindows) {
        box(metal, black, x, 6.122, z, 0.192, 2.788, 0.198);
    }

    for (const [i, [x, z]] of glazing.entries()) {
        if (i === glazing.length - 1) {
            break;
        }

        const [u, v] = glazing[i + 1];
        const w = Math.hypot(u - x, v - z);

        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(v - z, u - x), () => {
            box(metal, lead, 0, 6.113, -0.217, w + 0.069, 3.346, 0.285);
            box(metal, black, 0, 4.831, 0.018, w + 0.052, 0.191, 0.111);
            box(metal, black, 0, 7.49, 0.018, w + 0.052, 0.157, 0.114);

            if (i < 2) {
                box(metal, lead, 0, 4.529, 0.041, w + 0.052, 0.673, 0.124);
                box(metal, lead, 0, 4.289, -0.461, w + 0.052, 0.185, 1.128);

                for (let j = 0; j < Math.round(w / 2.5); j++) {
                    box(
                        builder.lamp,
                        builder.light(cream, 0.846),
                        ((j + 0.5) * w) / Math.round(w / 2.5) - w * 0.5,
                        4.18,
                        -0.266,
                        0.235,
                        0.027,
                        0.204,
                    );
                }
            }

            if (i < 9) {
                return;
            }

            buildCladdingSheets(builder, lead, 0, 0.043, w, 4.621, 2.917, 1.261, 1.437, 0x27_27_2c);

            let positions;

            if (i === 9) {
                positions = [-4.519, 1.088];
            } else if (i === 10) {
                positions = [-4.151, 0.818, 3.321];
            } else {
                positions = i === 13 ? [-6, -1.69, 2.532, 6.918] : [];
            }

            for (const innerX of positions) {
                buildShopBay(builder, innerX, 0.092, 1.283, 5.119, 2.089, {
                    id: 5,
                    n: 2,
                    frame: black,
                    transom: 0,
                    tint: 0xac_b9_bc,
                });
            }

            if (i === 10 || i >= 12) {
                for (let k = 0; k < Math.floor(w / 6.777); k++) {
                    buildCondenser(builder, -w * 0.343 + 6.46 * k, 6.37, 0.182);
                }

                buildRainPipe(builder, w * 0.46, 7.403, 0.242);
            }
        });
    }
};

// the swept soffit is ribbed under the rounded corner, with a much shallower return on both wings
const brim = [
    [-1.273, -22.998],
    [-1.273, -11.584],
    [-2.568, -9.843],
    [-3.048, -7.166],
    [-2.829, -4.144],
    [-1.702, -1.621],
    [0.335, 0.289],
    [2.811, 1.341],
    [5.542, 1.586],
    [8.045, 1.192],
    [10.367, 0.693],
    [24.631, 0.778],
    [24.631, -14.643],
    [21.21, -14.643],
    [21.21, -22.998],
    [-1.273, -22.998],
];

const inset = [
    glazing[0],
    glazing[1],
    [0, -10.045],
    glazing[2],
    glazing[3],
    glazing[4],
    glazing[5],
    glazing[6],
    glazing[7],
    glazing[8],
    ...glazing.slice(9),
];

const between = (list, i, r) => list[i].map((v, j) => v + (list[i + 1][j] - v) * r);

const fascia = builder => {
    const {box, metal, matte, level, rod} = builder;

    const lip = brim.map(([x, z], i) => {
        let entryOffset;

        if (i === 1 || i === 10) {
            entryOffset = 9.105;
        } else {
            entryOffset = i >= 2 && i <= 9 ? 9.279 : 9.316;
        }

        return [x, entryOffset, z];
    });

    const base = inset.map(([x, z]) => [x, 7.509, z]);

    const cove = brim.map(([x, z], i) => [
        (x + inset[i][0]) * 0.5,
        i > 1 && i < 10 ? 8.807 : 8.424,
        (z + inset[i][1]) * 0.5,
    ]);

    builder.skin(metal, cocoa, [base, cove, lip]);
    buildGlassRoof(builder, brim.slice(1), 9.679, 0.478, bronze, 0x78_77_77);

    for (let i = 0; i < lip.length - 1; i++) {
        const [x, y, z] = lip[i],
            [u, h, v] = lip[i + 1];

        const span = Math.hypot(u - x, v - z);
        const n = Math.max(2, Math.round(span / 0.327));

        if (i === 0 || i > 9) {
            builder.pose((x + u) * 0.5, 0, (v + z) * 0.5, Math.atan2(v - z, u - x), () => {
                box(metal, bronze, 0, 8.535, -0.162, span + 0.036, 2.173, 0.413);
                box(metal, 0x48_2f_2d, 0, 7.531, -0.37, span + 0.028, 0.194, 0.83);
                level(228);

                for (let j = 1; j <= 9; j++) {
                    box(metal, cocoa, 0, 7.519 + j * 0.216, 0.051, span, 0.021, 0.022);
                }

                level();
            });
        }

        rod(metal, cocoa, [x, y - 0.027, z], [u, h - 0.027, v], 0.117);
        rod(metal, 0x88_67_55, [x, 9.705, z], [u, 9.705, v], 0.107);
        level(226);

        if (i >= 1 && i <= 9) {
            for (let k = 0; k < n; k++) {
                const r = k / n;
                const start = between(base, i, r);
                const middle = between(cove, i, r);
                const end = between(lip, i, r);
                rod(metal, 0x8a_68_52, start, middle, 0.026, 0.057);
                rod(metal, 0x92_6b_51, middle, end, 0.026, 0.057);

                if (i % 2 === 1 && k === 1) {
                    const [fasciaU, fasciaHeight, fasciaV] = middle;

                    builder.drum(
                        metal,
                        lead,
                        fasciaU,
                        fasciaHeight - 0.074,
                        fasciaV,
                        0.119,
                        0.146,
                        0.119,
                        8,
                    );

                    builder.drum(
                        builder.lamp,
                        builder.light(cream, 0.952),
                        fasciaU,
                        fasciaHeight - 0.161,
                        fasciaV,
                        0.081,
                        0.027,
                        0.081,
                        8,
                    );
                }
            }
        }

        level();
    }

    for (const [x, z] of [
        [4.799, -15.86],
        [14.916, -10.576],
        [14.916, -17.214],
    ]) {
        box(matte, silver, x, 10.158, z, 4.793, 1.02, 2.886);
        box(metal, ash, x, 10.691, z, 4.991, 0.097, 3.06);

        for (const s of [-1, 1]) {
            builder.drum(metal, lead, x + s * 1.214, 10.793, z, 0.813, 0.143, 0.854, 16);
        }
    }

    for (let k = -3; k <= 3; k++) {
        const x = 16.714 + 1.062 * k;
        box(metal, ash, x, 10.218, -0.796, 0.052, 1.106, 0.054);
        rod(metal, ash, [x, 9.681, -1.943], [x, 10.639, -0.797], 0.047);
    }

    for (const h of [10.122, 10.596]) {
        box(metal, silver, 16.71, h, -0.722, 6.758, 0.046, 0.071);
    }

    buildChannelLetters(
        builder,
        'ЗОДИАК',
        16.714,
        10.572,
        -0.683,
        6.391,
        0.748,
        cream,
        ash,
        0.139,
        2.107,
    );
};

export const buildZodiacCentre = builder => {
    walls(builder, buildStoreStrips(builder, 'zodiac', names));
    offices(builder);
    fascia(builder);
};
