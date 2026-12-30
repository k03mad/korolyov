import {addAddressPlate} from '../../../../../../city/architecture/apartments/fixtures.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
} from '../../../../../../city/architecture/curtain-wall.js';
import {
    buildMallWall,
    buildFascia,
    buildCurvedLabel,
    createLetterAtlas,
    buildSteelRail,
} from '../../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildCladding,
    buildAirConditioner,
    buildCargoDoor,
} from '../../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../../city/architecture/shopfronts/store-strips.js';
import {buildStreetPoles} from '../../../../../../city/architecture/tower-cladding.js';
import {buildParkingBarrier} from '../../../../../../city/infrastructure/parking-barrier.js';
import {buildShowcase} from '../../../../../../city/shops/showcase.js';

import {prestigeFrontage, prestigeBooths} from './grounds.js';

const {PI} = Math;
const straw = 0xc6_a5_71;
const dark = 0x52_3c_2f;
const bronze = 0x69_51_3d;
const zinc = 0x9a_99_92;
const white = 0xf7_f6_eb;
const blue = 0x23_4f_a4;
const green = 0x14_84_3a;
const ink = 0x23_23_27;
const {at, curve, pose, length} = prestigeFrontage;

const dir = [
    ['zolla', 'c5272d', 'fffdee', '', 'bold 104px Georgia'],
    ['Г Е Р А', '1a2028', 'f9f8f2', 'СТУДИЯ КРАСОТЫ'],
    ['Fitness Formula', '182333', 'f04d3c', 'СПОРТИВНОЕ ПИТАНИЕ', 'italic bold 82px Arial'],
    ['POCHINO         Маэстро', 'f8ecd8', '792632'],
    ['TIVOLI', 'a596b6', 'f9f5fc', 'САЛОН МЕБЕЛИ', '120px Georgia'],
    ['ОНЛИ  КУХНИ', 'b22121', 'fdefcc', 'МЕБЕЛЬ   СВЕТ   АКСЕССУАРЫ'],
    ['АПТЕКА', '214079', 'f3fce8', '24 ЧАСА'],
    ['O’STIN', '1b242c', 'ffffff'],
    ['askona', '2f2c33', 'ffffff', 'СПИ ГДЕ ХОЧЕШЬ', '800 107px Arial'],
    ['ПАРК   РАЗВЛЕЧЕНИЙ', '565594', 'fffaff'],
    ['FUN  FANTASTIC', '594586', 'fff4ea', 'WORLD'],
    ['ЦВЕТЫ & ПОДАРКИ', '26222a', 'ffffff', 'АРТБУКЕТ', 'bold 86px Georgia'],
];

const sign = (builder, lo, hi, y, h, key, line, color, weight, offset = 0.415) => {
    const mask = createLetterAtlas(builder, key, line, weight);
    buildCurvedLabel(builder, curve(lo, hi, offset - 0.053), y - 0.063, h, mask, 0x40_33_2d);
    buildCurvedLabel(builder, curve(lo, hi, offset), y, h, mask, color);
};

const panorama = builder => {
    const top = 14.721;

    // a shallow bronze curve with two square returns and the retail directory inset at its crown
    for (const [a, b, y, n] of [
        [0, 14.159, 13.094, 9],
        [14.159, 49.619, top, 24],
        [49.619, length, 13.094, 10],
    ]) {
        const band = (l, t, col, dep = 0.116) =>
            buildFascia(builder, curve(a, b, -dep * 0.54), 0.5 * (l + t), t - l, col, dep + 0.083);

        band(-0.667, 0.681, zinc, 0.147);
        band(0.653, y, straw, 0.169);
        band(3.616, 3.713, dark);
        band(y - 0.137, y + 0.08, bronze, 0.097);
        builder.level(167);

        for (let i = 1; i < n + 1; i++) {
            pose(builder, a + ((b - a) * i) / (n + 1), 0.064, () => {
                builder.box(builder.metal, bronze, 0, y * 0.5, 0, 0.019, y, 0.028);
            });
        }

        for (let t = 1.03; t < y; t += 1.103) {
            buildFascia(builder, curve(a, b, 0.055), t, 0.019, bronze, 0.021);
        }

        builder.level(0);
    }

    for (const [a, b, panoramaTop, n] of [
        [0.861, 13.417, 11.72, 8],
        [14.92, 27.979, 12.476, 9],
        [36.079, 48.781, 12.442, 9],
        [50.372, length - 0.924, 11.712, 9],
    ]) {
        const points = curve(a, b, 0.118, n);

        buildGlassRibbon(builder, points, 4.432, panoramaTop, {
            n,
            rows: 5,
            split: false,
            amber: true,
            seed: 0.731 + a * 0.071,
        });

        for (const [x, z] of points) {
            builder.box(
                builder.metal,
                bronze,
                x,
                (panoramaTop + 4.41) * 0.5,
                z + 0.02,
                0.046,
                panoramaTop - 4.392,
                0.083,
            );
        }

        for (let j = 0; j <= 5; j++) {
            buildFascia(
                builder,
                points,
                4.429 + j * 0.2 * (panoramaTop - 4.429),
                0.046,
                bronze,
                0.083,
            );
        }
    }

    for (const x of [14.211, 49.584]) {
        pose(builder, x, 0, () => {
            builder.box(builder.metal, straw, 0, 13.823, -0.69, 0.374, 1.816, 1.834);
        });
    }

    buildFascia(builder, curve(14.169, 49.601, 0.219), 14.012, 1.637, blue, 0.442);

    sign(
        builder,
        18.653,
        45.847,
        14.012,
        2.025,
        'prestige-sport',
        'спортмастер',
        white,
        'italic 900 133px Arial',
        0.516,
    );

    pose(builder, 17.35, 0.517, () => {
        builder.box(builder.metal, white, 0, 13.991, 0, 2.351, 0.313, 0.088, 0, 0, 0.236);

        builder.box(
            builder.metal,
            0xd6_46_2a,
            -0.453,
            14.446,
            0.062,
            1.057,
            0.412,
            0.089,
            0,
            0,
            -0.339,
        );

        builder.box(builder.metal, white, 0.299, 13.921, 0.082, 1.012, 0.49, 0.108, 0, 0, -0.534);
    });

    for (let i = 0; i < 13; i++) {
        pose(builder, 17.966 + i * 2.293, 0.021, () => {
            builder.box(builder.metal, bronze, 0, 15.433, -0.117, 0.067, 1.562, 0.067);
            builder.rod(builder.metal, zinc, [0, 15.889, -0.103], [0, 14.623, -1.624], 0.054);
        });
    }

    for (const y of [15.131, 16.068]) {
        buildFascia(builder, curve(17.331, 45.487, -0.041), y, 0.057, bronze, 0.072);
    }

    sign(
        builder,
        21.327,
        46.653,
        15.963,
        2.421,
        'av-wide',
        'АЗБУКА ВКУСА',
        0xee_ea_e0,
        undefined,
        0.133,
    );

    pose(builder, 19.36, 0.137, () => {
        builder.orb(builder.lamp, builder.light(green), 0, 15.76, 0, 1.639, 1.621, 0.281, 19);
        builder.orb(builder.lamp, builder.light(white), 0, 15.76, 0.051, 1.466, 1.462, 0.286, 20);
        builder.orb(builder.lamp, builder.light(green), 0, 15.762, 0.128, 1.402, 1.384, 0.273, 20);

        builder.panel(
            createLetterAtlas(builder, 'av-sign', 'АВ', 'italic bold 143px Georgia'),
            white,
            0,
            15.793,
            0.421,
            2.327,
            1.846,
        );
    });
};

const funSign = (builder, x, y, z, w) => {
    const fun = builder.graphic(
        'fun-in-colour',
        839,
        247,
        (ctx, W) => {
            ctx.textAlign = 'center';
            ctx.font = '900 62px Arial';
            ctx.fillStyle = '#fffbec';
            ctx.lineWidth = 7;
            ctx.strokeStyle = '#353757';
            ctx.strokeText('FUN', W * 0.5, 59);
            ctx.fillText('FUN', W * 0.5, 59);
            ctx.font = '900 106px Arial';

            [...'FANTASTIC'].forEach((a, i) => {
                ctx.fillStyle = ['#fff2a1', '#62b9de', '#ee79ad', '#69c58f'][i % 4];
                ctx.strokeText(a, 0.5 * W + (i - 4) * 79, 158);
                ctx.fillText(a, 0.5 * W + (i - 4) * 79, 158);
            });

            ctx.font = '900 72px Arial';
            ctx.fillStyle = '#fff9dc';
            ctx.strokeText('WORLD', W * 0.5, 228);
            ctx.fillText('WORLD', W * 0.5, 228);
        },
        true,
    );

    builder.panel(fun, white, x, y, z, w, w * 0.296);
};

const billboard = (builder, show) => {
    builder.box(builder.metal, dark, -0.023, 8.782, 14.873, 7.636, 8.529, 0.654);

    for (let j = 0; j < 6; j++) {
        const y = 12.18 - 1.339 * j;
        builder.box(builder.metal, ink, -0.027, y, 15.174, 7.533, 1.39, 0.166);
        show(j, -0.024, y, 15.291, 7.121, 1.19, 0.041);
    }

    // tubular supports for the shop names on the roof
    for (const [s, x] of [
        [-1, -24.355],
        [1, 24.817],
    ]) {
        for (let j = 0; j < 5; j++) {
            const u = x + (j - 2) * 2.481;
            builder.box(builder.metal, bronze, u, 14.194, 9.717, 0.064, 2.462, 0.067);
            builder.rod(builder.metal, bronze, [u, 15.117, 9.719], [u, 12.867, 7.984], 0.078);

            if (j < 4) {
                builder.rod(
                    builder.metal,
                    bronze,
                    [u, 13.169, 9.705],
                    [u + 2.479, 15.093, 9.707],
                    0.053,
                );
            }
        }

        for (const y of [13.445, 15.001]) {
            builder.box(builder.metal, dark, x, y, 9.717, 10.06, 0.062, 0.063);
        }

        if (s > 0) {
            show(8, x, 14.131, 9.962, 10.333, 1.794);
        } else {
            funSign(builder, x, 14.245, 9.996, 9.245);
        }
    }
};

const approach = (builder, show) => {
    for (const [a, b, id] of [
        [0.432, 13.553, 14],
        [14.812, 27.77, 3],
        [36.256, 49.251, 16],
        [49.953, 64.356, 18],
    ]) {
        const n = Math.floor((b - a) / 2.691);

        for (let i = 0; i < n; i++) {
            pose(builder, a + (b - a) * ((i + 0.5) / n), 0.247, () => {
                buildShopBay(builder, 0, 0.142, 1.66, 0.606, 2.921, {
                    id,
                    n: 2,
                    frame: bronze,
                    door: -1,
                    sill: 0.234,
                });
            });
        }
    }

    buildShopBay(builder, -0.034, 14.961, 7.707, 0.581, 3.151, {
        n: 8,
        door: 3,
        leaves: 2,
        frame: bronze,
        id: 16,
        sill: 0.034,
    });

    builder.box(builder.metal, dark, -0.023, 4.104, 15.892, 8.19, 0.318, 2.431);
    buildEntryLights(builder, -0.014, 3.859, 16.317, 7.634, 5);
    buildFascia(builder, curve(35.953, 49.516, 0.514), 3.955, 0.912, 0x53_83_39, 0.687);

    sign(
        builder,
        36.191,
        43.46,
        3.926,
        0.654,
        'av-all',
        '24 ЧАСА   СУПЕРМАРКЕТ',
        white,
        undefined,
        0.937,
    );

    sign(
        builder,
        44.148,
        49.157,
        3.929,
        0.792,
        'av-lower',
        'АЗБУКА ВКУСА',
        white,
        undefined,
        0.941,
    );

    pose(builder, 43.813, 0.929, () => {
        builder.orb(builder.lamp, builder.light(green), 0, 3.942, 0, 0.403, 0.398, 0.087, 16);

        builder.panel(
            createLetterAtlas(builder, 'av-sign', 'АВ', 'italic bold 143px Georgia'),
            white,
            0,
            3.952,
            0.107,
            0.641,
            0.497,
        );
    });

    show.curve(6, curve(21.817, 27.972, 0.665), 3.802, 1.024);
    buildFascia(builder, curve(21.775, 27.988, 0.324), 3.811, 1.051, 0x27_46_82, 0.582);

    pose(builder, 27.201, 0.765, () => {
        builder.orb(builder.lamp, builder.light(white), 0, 3.854, 0, 0.583, 0.579, 0.081, 16);

        for (let i = 0; i < 2; i++) {
            builder.box(
                builder.metal,
                0x1b_8c_5a,
                0,
                3.874,
                0.119,
                i ? 0.254 : 0.681,
                i ? 0.698 : 0.253,
                0.055,
            );
        }
    });

    const stair = (l, r, min, max, count = 8) => [
        ...curve(l, r, min, count),
        ...curve(r, l, max, count),
    ];

    for (let i = 0; i <= 3; i++) {
        const deep = 0.928 + (3 - i) * 0.509;

        buildGlassRoof(
            builder,
            stair(20.418, 38.267, -0.217, deep),
            0.134 + 0.146 * i,
            0.192,
            zinc,
            0xb7_a5_8d,
        );

        buildFascia(
            builder,
            curve(20.416, 38.257, deep + 0.003),
            0.121 + i * 0.146,
            0.053,
            0xe9_c5_41,
            0.126,
        );
    }

    for (const [a, b] of [
        [20.651, 27.717],
        [36.461, 38.278],
    ]) {
        const [x, z] = at(a, 2.097),
            [u, v] = at(b, 2.097);

        buildSteelRail(builder, x, z, u, v, 0.53, 0.527);
    }

    builder.rod(
        builder.concrete,
        0xb4_ab_a1,
        [6.48, 0.448, 15.664],
        [12.443, -0.009, 14.303],
        1.666,
        0.246,
    );

    buildSteelRail(builder, 6.873, 16.467, 12.717, 15.159, 0.563, 0.132);
    addAddressPlate(builder, 'проспект Космонавтов', '4В', -1.024, 3.424, 15.176);
};

const arc = (x, i) => {
    const a = (PI * 0.5 * i) / 12;
    return [x, 3.321 + 0.929 * Math.cos(a), 10.624 + 7.437 * Math.sin(a)];
};

const lattice = builder => {
    builder.box(builder.metal, white, -23.622, 0.633, 14.078, 15.363, 1.405, 7.261);

    const shade = builder.graphic('porch-weave', 1498, 191, (ctx, w, h) => {
        ctx.strokeStyle = '#e7e6df';
        ctx.lineWidth = 4;

        for (let i = -12; i <= 87; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 22, 0);
            ctx.lineTo(i * 22 + h, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(i * 22, 0);
            ctx.lineTo(i * 22 - h, h);
            ctx.stroke();
        }
    });

    for (const [a, b] of [
        [
            [-31.278, 10.681],
            [-31.278, 17.704],
        ],
        [
            [-31.278, 17.704],
            [-15.98, 17.704],
        ],
        [
            [-15.98, 17.704],
            [-15.98, 10.681],
        ],
    ]) {
        buildMallWall(builder, a, b, w => {
            builder.panel(shade, white, 0, 2.144, 0.105, w, 1.632);
            const n = Math.round(w / 2.746);

            for (let j = 0; j <= n; j++) {
                builder.box(
                    builder.metal,
                    dark,
                    -w * 0.5 + (w * j) / n,
                    2.274,
                    0,
                    0.107,
                    2.667,
                    0.131,
                );
            }

            for (const y of [1.32, 2.992, 3.606]) {
                builder.box(builder.metal, white, 0, y, 0, w, 0.073, 0.102);
            }
        });
    }

    const path = Array.from({length: 13}, (_, i) => i);
    const roof = x => path.map(i => arc(x, i));
    builder.skin(builder.metal, 0xca_cb_c6, [roof(-31.352), roof(-15.909)]);

    for (let i = 0; i <= 6; i++) {
        builder.line(builder.metal, bronze, roof(-31.345 + i * 2.569), 0.088, 0.096);
    }
};

export const buildFloristFrontage = (builder, x, y, z, width, height = 3.884, summer = true) => {
    builder.pose(x, y, z, 0, () => {
        buildShopBay(builder, 0, 0.026, width, 0.177, height - 0.752, {
            n: Math.round(width / 1.26),
            id: 10,
            door: Math.floor(width * 0.4),
            frame: dark,
            sill: 0.087,
        });

        const strip = createLetterAtlas(
            builder,
            'floral-type',
            'ЦВЕТЫ & ПОДАРКИ',
            'bold 113px Georgia',
        );

        builder.box(builder.metal, ink, 0, height - 0.412, 0.069, width, 0.934, 0.386);
        builder.panel(strip, white, 0, height - 0.387, 0.293, width * 0.844, 0.752);

        if (summer) {
            const wreath = Array.from({length: 21}, (_, i) => {
                const a = (PI * i) / 20;
                return [1.357 * Math.cos(a), 1.061 + 1.619 * Math.sin(a), 1.653];
            });

            builder.line(builder.metal, 0x65_63_42, wreath, 0.061, 0.071);
            builder.level(169);

            for (const [j, [u, v, t]] of wreath.entries()) {
                builder.orb(builder.matte, 0x6a_87_32, u, v, t, 0.212, 0.177, 0.174, 6);

                for (let i = 0; i < 3; i++) {
                    const a = j * 7 + i * 2.094;

                    builder.orb(
                        builder.matte,
                        [white, 0xff_db_44, 0xff_dc_cb][(i + j) % 3],
                        u + 0.151 * Math.cos(a),
                        v + 0.151 * Math.sin(a),
                        1.849,
                        0.097,
                        0.106,
                        0.094,
                        6,
                    );
                }
            }

            builder.level(0);
        }

        for (const s of [-1, 1]) {
            builder.box(builder.metal, 0x8e_88_82, s * 1.41, 0.532, 1.667, 0.563, 1.021, 0.561);

            builder.orb(
                builder.matte,
                summer ? 0xa9_b6_3b : 0x29_53_44,
                s * 1.405,
                1.012,
                1.673,
                0.375,
                0.264,
                0.344,
                7,
            );

            buildShowcase(builder, 15, s * width * 0.337, 1.538, 0.203, width * 0.176, 1.831);
        }
    });
};

const backs = (builder, show) => {
    const loop = [
        [32.052, 9.996],
        [31.747, -7.973],
        [27.12, -7.983],
        [26.927, -11.683],
        [17.552, -11.891],
        [17.366, -14.587],
        [-16.625, -14.587],
        [-16.475, -11.284],
        [-27.241, -11.344],
        [-27.038, -7.544],
        [-32.052, -7.413],
        [-31.517, 10.833],
    ];

    buildGlassRoof(
        builder,
        [...loop.toReversed(), ...curve(length - 1.412, 1.077, 0, 27)],
        13.19,
        0.283,
        dark,
        0x8a_82_6f,
    );

    buildGlassRoof(
        builder,
        [[-17.348, -14.053], [17.215, -14.053], ...curve(49.61, 14.167, 0.045, 27)],
        14.692,
        0.184,
        bronze,
        0x91_8b_77,
    );

    for (const x of [-17.178, 17.143]) {
        builder.box(builder.metal, straw, x, 13.677, -1.803, 0.159, 1.914, 25.137);
    }

    builder.box(builder.metal, straw, 0, 13.673, -14.016, 34.523, 1.942, 0.106);

    for (let i = 1; i < loop.length; i++) {
        buildMallWall(builder, loop[i - 1], loop[i], w => {
            const cap = i === 6 ? 14.764 : 13.193;
            buildCladding(builder, 0, -0.013, w, -0.782, cap, straw, 1.379, 1.163);

            if (i === 1 || i === 11) {
                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.472, 0.117],
                        [w * 0.47, 0.117],
                    ],
                    4.341,
                    11.38,
                    {n: 12, rows: 5, split: false, amber: true, seed: 0.337 * i},
                );

                if (i === 11) {
                    buildShopBay(builder, 0, 0.231, w - 0.954, 0.386, 3.091, {
                        n: 12,
                        id: 6,
                        door: 2,
                        leaves: 2,
                        frame: bronze,
                    });

                    show(9, -2.889, 3.983, 0.263, w - 6.799, 1.196);
                    funSign(builder, w * 0.312, 4.127, 0.609, 5.635);
                    builder.box(builder.concrete, 0xba_ba_b7, 0, 0.131, 1.137, w, 0.611, 2.218);
                    buildSteelRail(builder, -3.827, 2.111, 8.906, 2.114, 0.443);
                } else {
                    buildCargoDoor(builder, -1.588, 0.137, 3.798, 0.153, 3.131, bronze);

                    for (const x of [-5.063, 4.814]) {
                        buildAirConditioner(builder, x, 3.269, 0.093);
                    }
                }
            } else if (w > 7) {
                for (let j = 0; j < Math.floor(w / 6.92); j++) {
                    const x = -w * 0.5 + 3.46 + j * 6.92;

                    buildGlassRibbon(
                        builder,
                        [
                            [x - 2.734, 0.098],
                            [x + 2.734, 0.098],
                        ],
                        7.767,
                        10.564,
                        {n: 4, rows: 2, amber: true, seed: x * 0.143},
                    );

                    if (j % 2 === 0) {
                        buildCargoDoor(builder, x, 0.053, 3.496, 0.269, 3.256, 0xa5_95_75);
                    }

                    buildAirConditioner(builder, x + 2.141, 4.395, 0.094);
                }
            }
        });
    }

    for (const x of [-14.309, -9.991, -4.41, 7.671, 13.011]) {
        builder.box(builder.metal, zinc, x, 15.382, -5.743, 3.472, 1.651, 2.468);

        for (const s of [-1, 1]) {
            builder.drum(builder.metal, dark, x + s * 0.752, 16.207, -5.743, 0.653, 0.23);
        }
    }
};

export const buildPrestigeCentre = builder => {
    const show = buildStoreStrips(builder, 'prestige', dir);
    backs(builder, show);
    panorama(builder);
    billboard(builder, show);
    approach(builder, show);
    lattice(builder);
    builder.box(builder.metal, straw, 24.351, 2.147, 12.719, 15.031, 4.969, 5.124);
    buildFloristFrontage(builder, 22.605, 0.081, 15.347, 11.397, 4.251, true);

    buildStreetPoles(
        builder,
        Array.from({length: 29}, (_, i) => [-31.454 + 1.973 * i, 22.177 - i * 0.018]),
        0.658,
        true,
    );

    const gates = prestigeBooths.map(([x, z, r]) => buildParkingBarrier(builder, x, z, r, 5.432));

    return (t, car) => {
        for (const gate of gates) {
            gate(t, car);
        }
    };
};
