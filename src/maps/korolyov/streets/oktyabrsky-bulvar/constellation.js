import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildChainLetters,
    buildEntryLights,
    buildStoop,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildHandrail, buildClinicSteps} from '../../buildings/facades/hospital.js';

const grass = 0x5d_92_3d;
const chartreuse = 0xaa_c5_3f;
const moss = 0x40_5e_39;
const teal = 0x52_76_52;
const cream = 0xde_db_cf;
const steel = 0x9c_a4_a7;
const iron = 0x33_39_43;
const coal = 0x30_33_39;
const ivory = 0xf5_f2_e7;
const cement = 0x95_8e_83;

const base = 5.284,
    dy = 3.294,
    shoulder = base + 2 * dy,
    top = base + 16 * dy;

const wall = [
    [-28.37, -18.08],
    [1.89, -34.78],
    [15.16, -41.37],
    [24.92, -22.01],
    [26.52, -13.43],
    [26.45, 1.4],
    [32.48, 1.42],
    [32.45, 15.83],
    [19.39, 15.84],
    [19.41, 18.04],
    [-14.3, 18.05],
    [-14.25, 15.78],
    [-29.29, 15.76],
    [-29.18, 1.3],
];

const panels = [
    'fix',
    ['ВИНЛАБ', '30333b', 'fffefa'],
    ['ВЕЛОСИПЕДЫ', '2f323f', 'ffffff'],
    ['emex  АВТОЗАПЧАСТИ', '343c43', 'fbeace'],
    ['WILDBERRIES', '424552', 'd166ac'],
    ['ПЛИТКА   ОБОИ   KERAMA MARAZZI   САНТЕХНИКА', '3e424b', 'ffffff'],
    ['ПОСТИРАЙКА', '333844', 'ffffff', 'ПРАЧЕЧНАЯ САМООБСЛУЖИВАНИЯ'],
    ['МЕДСИ', '3a424c', 'b7eee8'],
    ['ОЗОН', '37424c', 'eeeafa'],
    ['ТАБАК', '393841', 'fffef6'],
    ['МЕБЕЛЬ И КРЕСЛА', '333843', 'ff9319'],
    ['СТУДИЯ ТАНЦЕВ', '446b39', 'fff8dc'],
    ['НОТАРИУС', '507834', 'ffffff'],
    ['Я на Пляже', '28435e', 'f2f4ff', 'СТУДИЯ  ЗАГАРА'],
    ['Хмель', '14251f', 'b2bb43', 'МАГАЗИН НАПИТКОВ'],
    ['БЮРО ПРОПУСКОВ', '35404a', 'f6eddb'],
    ['ВЕЛОСИПЕДЫ', 'eeeeec', '8e3043', 'КАРТЫ   РАССРОЧКИ'],
];

const soffit = (builder, x, z, w, d, columns = []) => {
    const {box} = builder;
    box(builder.metal, 0xb9_b7_ac, x, 3.862, z + d * 0.5, w, 0.313, d + 0.038);
    box(builder.metal, iron, x, 4.026, z + d, w + 0.099, 0.816, 0.143);

    for (const s of [-1, 1]) {
        box(builder.metal, iron, x + s * w * 0.5, 4.031, z + d * 0.5, 0.087, 0.787, d);
    }

    buildEntryLights(builder, x, 3.682, z + d * 0.623, w, Math.ceil(w / 3.672));

    for (const u of columns) {
        builder.drum(builder.metal, iron, u, 1.621, z + d - 0.219, 0.151, 4.385, 0.145, 9);
        builder.drum(builder.metal, steel, u, 0.19, z + d - 0.219, 0.172, 0.177, 0.176, 10);
    }

    builder.level(173);

    for (let i = 0; i < Math.floor(w / 1.22); i++) {
        box(builder.metal, 0x7d_7e_7b, x - w * 0.5 + i * 1.22, 3.701, z + d * 0.5, 0.023, 0.022, d);
    }

    builder.level();
};

const windows = (builder, x, z, width, n, room = 7, h = 2.118, start = 0.843) => {
    const step = width / n;

    for (let i = 0; i < n; i++) {
        const u = x + step * (i + 0.5 - n * 0.5);

        buildShopBay(builder, u, z, Math.min(1.922, step * 0.657), start, h, {
            n: 1,
            id: room,
            transom: h * 0.813,
            frame: iron,
            sill: 0.051,
            tint: 0xb8_cd_da,
        });
    }
};

const door = (builder, u, z = 0.089, y = 0.087, id = 6, w = 1.473) => {
    buildShopBay(builder, u, z, w, y, 2.973, {
        door: 0,
        leaves: 1,
        n: 1,
        id,
        frame: iron,
        sill: 0.033,
        transom: 2.271,
    });

    builder.box(builder.metal, 0x4a_4b_4d, u, 3.353, z - 0.009, w + 0.141, 0.81, 0.149);
    builder.box(builder.lamp, builder.light(0xff_ef_d7), u, 3.176, z + 0.112, 0.383, 0.082, 0.069);
};

const avenue = (builder, i, w, tag) => {
    const {box, matte} = builder;

    if (i === 11) {
        soffit(builder, 0, 0.066, w + 0.119, 1.795);
        tag(1, -4.527, 4.05, 1.963, 4.83, 0.636);
        tag(2, 0.665, 4.048, 1.967, 5.035, 0.662);
        tag(0, 5.347, 4.046, 1.969, 3.823, 0.683);

        for (const [x, id] of [
            [-5.078, 17],
            [0.474, 6],
        ]) {
            buildShopBay(builder, x, 0.089, 3.433, 0.818, 2.307, {
                id,
                n: 3,
                frame: iron,
                sill: 0.037,
                transom: 1.689,
            });
        }

        door(builder, 4.759, 0.098, -0.072);
        windows(builder, 6.544, 0.073, 1.508, 1);
    } else if (i === 9) {
        soffit(builder, 0, 0.025, w + 0.046, 1.495);
        tag(3, -14.327, 4.035, 1.619, 4.246, 0.662);
        tag(4, -9.479, 4.035, 1.619, 5.279, 0.662);
        tag(5, 6.074, 4.045, 1.619, 18.791, 0.677);

        for (const u of [-13.466, -3.123, 7.615, 14.616]) {
            door(builder, u, 0.099, -0.006, u < 0 ? 7 : 5, 1.736);
        }

        for (const u of [-8.282, 2.364, 11.347]) {
            buildShopBay(builder, u, 0.107, 3.523, 0.817, 2.447, {
                id: 5,
                n: 3,
                frame: iron,
                sill: 0.035,
                transom: 1.826,
            });
        }

        buildStoop(builder, -3.121, 0.151, 3.262, -0.143, 1, 0.153, 1.133);

        buildChannelLetters(
            builder,
            'СОЗВЕЗДИЕ',
            -0.471,
            5.392,
            0.166,
            19.624,
            1.322,
            ivory,
            0x39_42_44,
            0.171,
            5.816,
        );

        buildChannelLetters(
            builder,
            'МНОГОФУНКЦИОНАЛЬНЫЙ    КОМПЛЕКС',
            -0.471,
            8.448,
            0.167,
            21.368,
            0.591,
            ivory,
            iron,
            0.107,
            1.132,
        );

        for (const x of [-14.018, 12.827]) {
            buildShopBay(builder, x, 0.126, 1.631, 5.197, 0.829, {
                id: 6,
                n: 2,
                frame: iron,
                sill: 0.042,
            });
        }

        for (const x of [-11.735, -4.713, 6.516, 10.643]) {
            builder.drum(matte, 0x46_58_4c, x, 0.21, 1.494, 0.31, 0.681, 0.362, 12);
        }
    } else if (i === 7) {
        soffit(builder, 0, 0.036, w, 2.756, [-5.223, -1.621, 3.884]);
        tag(6, -2.681, 4.041, 2.898, 4.739, 0.659);
        tag(7, 3.816, 4.051, 2.898, 4.331, 0.665);
        door(builder, -3.355, 0.092, 0.03, 7);
        door(builder, 2.517, 0.092, 0.056, 6);
        windows(builder, 0.137, 0.074, 2.417, 1);
        windows(builder, 5.122, 0.074, 2.243, 1, 6);
        addAddressPlate(builder, 'Октябрьский бульвар', '26', -5.197, 2.914, 0.091);

        buildHandrail(
            builder,
            [
                [-5.763, 0.084, 2.342],
                [0.418, 0.084, 2.342],
            ],
            0.822,
            steel,
        );

        box(builder.concrete, cement, -1.95, -0.097, 1.427, 8.834, 0.391, 2.696);
    }
};

const lowerShops = (builder, w, tag) => {
    const {box, metal, matte, concrete, rod, line} = builder;
    const gate = 1.169;

    // витрина с велосипедами выходит на угол, над въездом в подвал висит общая полоса козырька
    builder.pose(-4.961, 0, -0.046, 0, () => {
        soffit(
            builder,
            0,
            0.079,
            w + 9.966,
            2.573,
            [-10.752, -7.83, -5.51, -1.233, 1.141, 4.413, 7.962, 11.377],
        );

        box(matte, moss, -7.159, 2.624, -0.542, 9.995, 5.319, 1.135);
        box(concrete, cement, -7.159, 0.163, -0.025, 10.019, 0.476, 0.165);
        buildChainLetters(builder, 'fix', -8.097, 4.026, 2.767, 4.088, 0.775, '#eff2ee');
        tag(2, 10.129, 4.066, 2.766, 3.988, 0.691);
        door(builder, -10.029, 0.131, 0.171, 7);
        door(builder, -7.434, 0.159, 0.149, 6);
        door(builder, -2.323, 0.132, 0.179, 7);
        windows(builder, -0.054, 0.095, 2.789, 1, 6, 0.79, 0.799);
        windows(builder, -0.054, 0.076, 2.789, 1, 6, 0.766, 2.496);
        buildAirConditioner(builder, -0.55, 0.521, 0.076);

        for (const s of [-1, 1]) {
            box(concrete, 0x69_6b_6b, -8.553, 0, 2.476 + s * 0.876, 6.235, 0.658, 0.171);

            buildHandrail(
                builder,
                [
                    [-11.663, 0.295, 2.476 + s * 0.876],
                    [-5.459, 0.292, 2.476 + s * 0.876],
                ],
                0.923,
                iron,
            );
        }

        tag(13, -9.769, 0.768, 3.432, 3.584, 0.762, 0.069);
        tag(14, -6.695, 0.78, 3.435, 2.321, 0.842, 0.06);
        box(matte, coal, -8.613, 0.078, 2.459, 5.822, 0.151, 1.623);
        buildClinicSteps(builder, -5.013, 0.161, 1.633, 0.107, 0.391, 3, 0.329);

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                0x46_47_4c,
                -5.914 + i * 0.213,
                0.271 - 0.039 * i,
                2.429,
                0.236,
                0.123,
                1.531,
            );
        }

        door(builder, 10.936, 0.088, 0.14, 5, 1.498);

        buildShopBay(builder, 9.032, 0.121, 1.801, 0.846, 2.195, {
            id: 5,
            n: 2,
            frame: iron,
            sill: 0.075,
            transom: 1.757,
        });

        buildHandrail(
            builder,
            [
                [8.225, 0.195, 2.891],
                [11.995, 0.195, 2.899],
            ],
            0.994,
            iron,
        );

        tag(16, 10.161, 0.809, 2.957, 3.603, 0.726, 0.043);

        // низкая стойка на шесть велосипедов
        for (let i = 0; i <= 12; i++) {
            const u = 8.474 + Math.floor(i * 0.5) * 0.51 + (i % 2 ? 0.159 : 0);

            line(
                metal,
                0x2c_36_3d,
                [
                    [u, 0.083, 3.112],
                    [u, 0.385, 3.491],
                    [u, 0.382, 3.626],
                    [u, 0.092, 3.832],
                ],
                0.043,
                0.038,
                5,
            );
        }

        for (const z of [3.116, 3.832]) {
            box(metal, iron, 10.013, 0.079, z, 3.382, 0.083, 0.061);
        }
    });

    // стены пандуса постепенно расходятся по дуге, с тёмными ступенями и отбойниками в створе ворот
    box(metal, 0x20_24_26, gate, 0.996, 0.087, 3.922, 2.539, 0.213);
    box(metal, 0x32_60_3c, gate, 2.268, 0.265, 4.132, 0.135, 0.487);

    for (let i = 0; i < 7; i++) {
        box(metal, 0x44_48_4a, gate, 0.143 + i * 0.316, 0.209, 3.717, 0.297, 0.082);
    }

    for (const u of [-1, 0, 1]) {
        box(metal, 0x15_1f_26, gate + u * 1.063, 1.471, 0.266, 0.649, 0.351, 0.044);
        box(builder.glass, 0x77_83_87, gate + u * 1.063, 1.455, 0.304, 0.573, 0.271, 0.042);
    }

    for (const s of [-1, 1]) {
        const q = gate + s * 2.087;

        buildHandrail(
            builder,
            [
                [q, 0.747, 0.222],
                [q, 0.727, 1.454],
                [q, 0.714, 2.636],
            ],
            0.805,
            steel,
        );

        let last;

        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const phase = 1.047 * t;

            const x = q + s * 4.226 * (1 - Math.cos(phase)),
                z = 2.107 + 4.516 * Math.sin(phase);

            const h = 0.779 - 0.597 * t;
            const prev = last || [x, h, 0.04];
            const cx = (x + prev[0]) * 0.5;
            const cz = (z + prev[2]) * 0.5;

            box(
                concrete,
                0x53_59_60,
                cx,
                h * 0.5 - 0.093,
                cz,
                0.223,
                h + 0.212,
                Math.hypot(x - prev[0], z - prev[2]) + 0.116,
                Math.atan2(prev[0] - x, z - prev[2]),
            );

            rod(concrete, 0xa7_ab_b0, prev, [x, h, z], 0.241, 0.077);
            last = [x, h, z];
        }

        for (let i = 0; i < 2; i++) {
            const x = gate + s * (3.174 + i * 2.09);
            builder.orb(matte, 0xe9_bc_37, x, 0.072, 6.189, 0.288, 0.241, 0.287, 9);
        }
    }

    for (let i = 0; i < 10; i++) {
        const c = 0x20_23_24 + 0x05_05_05 * i;

        box(
            matte,
            c,
            gate,
            0.094,
            0.524 + i * 0.56,
            4.018 + 0.056 * Math.max(0, i - 3) ** 2,
            0.039,
            0.563,
        );
    }
};

const easternWing = (builder, i, w, tag) => {
    if (i === 4) {
        soffit(builder, 0, 0.094, w, 1.989, [-5.971, -1.94, 1.817, 6.273]);
        buildChainLetters(builder, 'ozon', -4.92, 4.032, 2.211, 3.308, 0.649, '#ede8fa');
        tag(9, -1.821, 4.031, 2.218, 2.331, 0.681);
        tag(10, 2.876, 4.021, 2.217, 5.511, 0.681);

        for (const u of [-4.396, -1.091, 1.345]) {
            door(builder, u, 0.139, 0.118, 5);
        }

        buildShopBay(builder, 4.653, 0.088, 3.191, 0.822, 2.241, {
            id: 7,
            n: 3,
            frame: iron,
            transom: 1.727,
        });

        buildHandrail(
            builder,
            [
                [-0.064, 0.177, 2.421],
                [5.256, 0.177, 2.421],
            ],
            0.847,
            steel,
        );

        builder.box(builder.concrete, cement, 2.351, 0.044, 1.366, 5.948, 0.319, 2.449);
    } else if (i === 3) {
        tag(12, -2.109, 3.898, 0.171, 3.15, 0.473);
        door(builder, -2.802, 0.101, 0.224, 6);
        windows(builder, 1.067, 0.095, 5.655, 2);
    } else if (i === 2) {
        buildChainLetters(builder, 'five', -6.553, 3.977, 0.218, 4.553, 0.726, '#ffffff');
        tag(11, -0.378, 3.883, 0.194, 4.734, 0.533);
        door(builder, -7.589, 0.131, 0.34, 16, 1.668);
        windows(builder, 3.274, 0.079, 15.25, 6, 16);
        windows(builder, -5.461, 0.079, 2.571, 1, 16);

        for (const [x, k] of [
            [-5.479, 13],
            [1.977, 12],
        ]) {
            buildShowcase(builder, k, x, 1.942, 0.241, 1.029, 1.419);
        }

        for (const x of [-8.774, 4.291]) {
            buildShopBay(builder, x, 0.073, 1.968, 5.802, 0.836, {
                n: 2,
                id: 7,
                sill: 0.029,
                frame: iron,
            });
        }
    } else {
        windows(builder, 0, 0.089, w - 0.194, Math.floor(w / 3.427));

        if (i === 6) {
            soffit(builder, 0, 0.087, w, 2.187, [-5.112, 1.452, 5.906]);
            door(builder, 0, 0.127, 0.132, 7);
        }
    }
};

const firstFloors = (builder, tag) => {
    buildArcadeShell(builder, wall, base, grass, (i, w) => {
        let claddingColor;

        if (i === 2 || i === 3 || i === 4) {
            claddingColor = grass;
        } else {
            claddingColor = i === 0 ? teal : moss;
        }

        buildCladding(builder, 0, 0.006, w, -0.063, base, claddingColor, 1.233, 0.524, 0x57_69_53);

        if (i === 11 || i === 9 || i === 7) {
            avenue(builder, i, w, tag);
        } else if (i === 12) {
            lowerShops(builder, w, tag);
        } else if (i >= 2 && i <= 6) {
            easternWing(builder, i, w, tag);
        } else if (i === 0 || i === 1) {
            soffit(
                builder,
                0,
                0.047,
                w,
                1.322,
                [-12.424, -6.078, 0, 6.225, 12.371].filter(x => Math.abs(x) < w * 0.5),
            );

            for (let j = 0; j < Math.ceil(w / 6.414); j++) {
                const u = ((j + 0.5) * w) / Math.ceil(w / 6.414) - w * 0.5;

                if (j % 2 === 1) {
                    door(builder, u, 0.146, 0.489, 7);
                } else {
                    windows(builder, u, 0.081, 2.059, 1, 6, 1.027, 1.377);
                }

                buildAirConditioner(builder, u - 1.446, 1.011, 0.088);
            }
        } else if (i === 13) {
            windows(builder, -5.178, 0.111, 7.863, 2);
            door(builder, -1.268, 0.159, 0.217);
        }
    });
};

const glazed = (builder, points, y, n, tint, seed) => {
    buildGlassRibbon(builder, points, y, y + n * dy, {
        rows: n,
        recess: 0.794,
        tint,
        step: 1.524,
        unit: 4,
        seed,
        silver: true,
    });
};

// the stem curls towards the residential quarter while the street wing stays straight
const curve = [
    [15.16, -41.37],
    [18.073, -36.513],
    [20.449, -31.961],
    [22.596, -27.223],
    [24.523, -22.373],
    [25.652, -18.022],
    [26.417, -13.404],
    [26.563, -8.178],
    [26.417, -3.083],
    [26.45, 1.4],
];

const returnWall = [
    [8.703, 1.393],
    [8.501, -6.733],
    [7.814, -14.116],
    [6.217, -20.559],
    [4.081, -26.097],
    [1.233, -31.571],
    [-0.424, -33.538],
];

const reversedWall = returnWall.toReversed();
const wing = [curve.toReversed(), reversedWall, [returnWall.at(-1), curve[0]]];

const rearWing = builder => {
    const {box, metal} = builder;

    for (const [i, face] of wing.entries()) {
        if (i === 2) {
            const [x, z] = face[0],
                [u, v] = face[1],
                w = Math.hypot(u - x, v - z);

            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
                buildCladding(builder, 0, 0.033, w, base, shoulder, grass, 1.257, 1.088);
                buildCladding(builder, 0, 0.028, w, shoulder, top, cream, 1.426, 1.162);

                for (const innerX of [-5.967, 0.944]) {
                    buildGlassRibbon(
                        builder,
                        [
                            [innerX - 0.673, 0.113],
                            [innerX + 0.673, 0.113],
                        ],
                        base,
                        top,
                        {
                            n: 1,
                            rows: 16,
                            step: 1.353,
                            recess: 0.294,
                            silver: true,
                            tint: 0x62_65_68,
                            seed: 0.851 + innerX,
                        },
                    );
                }
            });
        } else {
            glazed(builder, face, base, 2, grass, 0.438 + i);
            glazed(builder, face, shoulder, 14, cream, 0.392 + i);
        }
    }

    for (const j of [1, 3, 7, 10, 13, 16]) {
        builder.line(
            metal,
            0x64_64_5e,
            curve.map(([x, z]) => [x, base + j * dy, z]),
            0.101,
            0.086,
        );
    }

    buildGlassRoof(builder, [...curve, ...returnWall], top + 0.29, 0.358, 0x92_98_96, 0x7d_81_7d);
    box(metal, 0x89_92_8d, 13.417, top + 1.182, -18.368, 7.344, 2.127, 9.475, -0.24);

    for (const [x, z] of [
        [11.642, -30.584],
        [18.127, -5.954],
        [19.288, -24.822],
    ]) {
        box(metal, iron, x, top + 0.865, z, 1.611, 1.242, 1.117);
        box(metal, cream, x, top + 1.498, z, 1.841, 0.134, 1.368);
    }

    for (const [id, y] of [
        [1, 6],
        [3, 12],
        [4, 2],
        [5, 4],
        [7, 10],
        [8, 6],
    ]) {
        const [x, z] = curve[id],
            [u, v] = curve[id + 1];

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () =>
            buildCondenser(builder, 0, base + y * dy, 0.139),
        );
    }
};

const offices = builder => {
    const {box, metal, matte} = builder;

    const main = [
        [-29.179, 1.299],
        [-29.292, 15.77],
        [-14.241, 15.78],
        [-14.314, 18.05],
        [19.398, 18.05],
        [19.396, 15.836],
        [32.421, 15.837],
        [32.478, 1.407],
    ];

    const back = [
        [32.477, 1.402],
        [26.457, 1.401],
    ];

    const rear = [
        [8.709, 1.399],
        [-29.191, 1.301],
    ];

    for (let i = 1; i < main.length; i++) {
        const [x, z] = main[i - 1],
            [u, v] = main[i],
            l = Math.hypot(u - x, v - z);

        const right = i > 5;

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            buildCladding(builder, 0, -0.071, l, base, shoulder, grass, 1.22, 0.656);

            buildCladding(
                builder,
                0,
                -0.061,
                l,
                shoulder,
                top,
                right ? chartreuse : cream,
                1.541,
                0.993,
            );

            if (i === 3 || i === 5) {
                if (i === 3) {
                    glazed(
                        builder,
                        [
                            [-1.064, 0.091],
                            [1.091, 0.091],
                        ],
                        base,
                        16,
                        0x47_51_59,
                        0.359,
                    );
                }

                return;
            }

            let inset;

            if (i === 1) {
                inset = 2.447;
            } else {
                inset = i === 4 ? 0.702 : 0.226;
            }

            const path = [
                [-l * 0.5 + inset, 0],
                [l * 0.5 - inset, 0],
            ];

            glazed(builder, path, base, 2, grass, 0.726 + i);
            glazed(builder, path, shoulder, 14, right ? chartreuse : cream, 0.627 + i * 0.671);

            if (right) {
                for (let j = 2; j < 16; j++) {
                    const w = Math.min(l, 2.561 + Math.sin(j) * 1.739);

                    box(
                        matte,
                        j % 2 ? 0x84_a8_3d : 0x76_93_34,
                        Math.sin(j * 3.67) * (l - w) * 0.426,
                        base + dy * j - 0.294,
                        0.042,
                        w,
                        0.439,
                        0.079,
                    );
                }
            }

            if (i === 4) {
                box(metal, iron, 0, shoulder + 0.128, 0.067, l, 0.362, 0.298);

                for (let j = 1; j <= 6; j++) {
                    buildCondenser(
                        builder,
                        Math.sin(j * 2.757) * (l * 0.47),
                        base + dy * (j * 2 + 0.01),
                        0.132,
                    );
                }
            }

            if (i !== 6) {
                box(metal, 0xd1_cd_bf, 0, top - 0.069, 0.029, l + 0.097, 0.194, 0.298);
            }
        });
    }

    for (const [face, tint] of [
        [back, chartreuse],
        [rear, cream],
    ]) {
        glazed(builder, face, base, 2, grass, 0.47);
        glazed(builder, face, shoulder, 14, tint, 0.247);
    }

    const plinth = [
        [-29.173, 1.304],
        [-28.372, -18.076],
        [-0.419, -33.54],
        ...reversedWall.slice(1),
    ];

    for (let i = 1; i <= 2; i++) {
        const [x, z] = plinth[i - 1],
            [u, v] = plinth[i],
            w = Math.hypot(u - x, v - z);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            buildCladding(builder, 0, 0.036, w, base, shoulder, teal, 1.243, 0.808);
            const n = Math.floor(w / 4.573);

            for (let j = 0; j < n; j++) {
                const a = w * ((j + 0.5) / n - 0.5);

                buildGlassRibbon(
                    builder,
                    [
                        [a - 1.153, 0.144],
                        [a + 1.153, 0.144],
                    ],
                    base + 0.413,
                    shoulder - 0.417,
                    {rows: 2, n: 2, tint: iron, recess: 0.263},
                );
            }

            box(metal, 0x8e_96_9c, 0, shoulder + 0.799, 0, w, 0.087, 0.094);

            for (let j = 0; j <= n * 2; j++) {
                box(
                    metal,
                    0x8e_96_9c,
                    w * (j / (n * 2) - 0.5),
                    shoulder + 0.316,
                    0,
                    0.061,
                    1.014,
                    0.078,
                );
            }
        });
    }

    buildGlassRoof(builder, plinth, shoulder + 0.069, 0.256, 0x8e_96_9c, 0x89_7d_72);
    buildGlassRoof(builder, main, top + 0.307, 0.416, 0x8e_96_9c, 0x71_77_72);
    box(metal, 0x8c_91_8d, 1.834, top + 1.285, 9.377, 18.363, 2.592, 7.661);
    box(metal, iron, 1.835, top + 2.688, 9.377, 18.621, 0.214, 7.913);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            box(metal, 0x8f_8b_86, s * 17.872, top + 1.023, 5.318 + i * 3.468, 3.717, 1.519, 1.414);
        }

        builder.rod(
            metal,
            0x8e_92_8c,
            [s * 7, top + 2.715, 9.361],
            [s * 7, top + 7.128, 9.361],
            0.076,
            0.072,
        );
    }
};

export const buildOktyabrskiy26Constellation = builder => {
    const tag = buildStoreStrips(builder, 'sozvezdie', panels);
    firstFloors(builder, tag);
    rearWing(builder);
    offices(builder);
};
