import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay, buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const iron = 0x32_38_36;
const rust = 0xa4_49_3f;
const steel = 0xac_ab_aa;
const vanilla = 0xe6_d6_bd;
const white = 0xf2_ee_e6;
const green = 0x19_61_44;

const outline = [
    [-28.86, -2.08],
    [-22.45, -2.21],
    [-19.04, -3.36],
    [-15.81, -5.19],
    [-13.56, -7.82],
    [-11.47, -11.04],
    [-9.87, -14.22],
    [-7.9, -16.62],
    [-5.28, -18.59],
    [-2.4, -19.89],
    [0.65, -20.59],
    [3.86, -20.61],
    [6.94, -20.01],
    [9.67, -18.77],
    [12.26, -17.02],
    [14.3, -14.71],
    [16.79, -10.84],
    [20.23, -7.57],
    [24.06, -6.44],
    [30.01, -6.23],
    [29.76, 1.34],
    [48.82, 1.95],
    [48.16, 20.61],
    [-48.82, 20.61],
    [-48.2, 4.57],
    [-29.14, 5.29],
];

const frieze = (builder, x, w, y) => {
    builder.box(builder.matte, vanilla, x, y, 1.149, w, 0.807, 2.573);
    builder.box(builder.metal, 0xb3_96_78, x, y - 0.382, 2.346, w, 0.18, 0.227);
    builder.box(builder.metal, 0xbb_af_9d, x, y + 0.347, 2.414, w, 0.143, 0.186);
};

const register = (builder, x, y, z, w) => {
    const k = w / 10;

    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.panel(
                builder.letters('ЭГО БИСТРО'),
                builder.light(white),
                0.904,
                0,
                0.132,
                8.097,
                0.888,
            );

            builder.box(builder.matte, white, -3.303, 0, 0.059, 0.054, 0.775, 0.127);

            for (let i = 0; i < 3; i++) {
                builder.box(
                    builder.lamp,
                    builder.light(white),
                    -4.298,
                    i * 0.217 - 0.228,
                    0.071,
                    1.139,
                    0.149,
                    0.143,
                );
            }

            builder.orb(
                builder.lamp,
                builder.light(white),
                -4.298,
                0.229,
                0.059,
                0.599,
                0.187,
                0.079,
                10,
            );

            builder.orb(
                builder.lamp,
                builder.light(white),
                -4.298,
                -0.285,
                0.059,
                0.557,
                0.14,
                0.071,
                10,
            );
        },
        k,
    );
};

export const buildPionerskaya13K2Fitness = builder => {
    const {box, metal} = builder;

    buildArcadeShell(builder, outline, 9.779, vanilla, (i, w, base) => {
        if (i === 22) {
            const x = -19.68;

            for (const [lo, hi] of [
                [-w * 0.5, x - 8.072],
                [x + 8.072, w * 0.5],
            ]) {
                const len = hi - lo,
                    u = (lo + hi) * 0.5;

                buildShopBay(builder, u, 0.085, len, base + 0.061, 3.98, {
                    n: Math.round(len / 2.144),
                    frame: iron,
                    sill: 0.167,
                    transom: 3.162,
                    id: 6,
                    tint: 0x68_7d_8c,
                });

                buildGlassRibbon(
                    builder,
                    [
                        [lo, 2.279],
                        [hi, 2.279],
                    ],
                    4.099,
                    8.162,
                    {rows: 1, step: 2.164, tint: steel, blue: true, unit: 2},
                );

                for (const y of [4.085, 8.457, 9.255]) {
                    frieze(builder, u, len, y);
                }

                for (const l of [lo, hi]) {
                    box(metal, 0xba_9d_76, l, 6.347, 1.187, 0.134, 4.765, 2.472);
                }
            }

            for (const arcadeShellX of [2.979, 12.148, 21.317, 30.486, 39.655]) {
                box(builder.matte, rust, arcadeShellX, 1.724, 0.791, 0.792, 4.848, 1.79);
            }

            box(builder.matte, rust, x, 4.087, 1.089, 16.278, 9.346, 2.394);

            buildShopBay(builder, x, 2.386, 14.265, base + 0.254, 4.04, {
                n: 8,
                door: 2,
                frame: iron,
                leaves: 2,
                id: 19,
                tint: 0x81_b2_cb,
            });

            buildGlassRibbon(
                builder,
                [
                    [x - 7.149, 2.398],
                    [x + 7.149, 2.398],
                ],
                base + 4.282,
                8.24,
                {rows: 1, n: 8, unit: 4, blue: true, tint: iron},
            );

            for (const s of [-1, 1]) {
                box(builder.matte, rust, x + s * 7.639, 3.754, 2.321, 0.943, 9.23, 1.092);
            }

            box(builder.matte, rust, x, 8.719, 2.315, 16.273, 1.157, 1.107);
            register(builder, x, 8.745, 2.931, 9.958);
            buildStoop(builder, x - 3.071, 2.482, 5.967, base + 0.266, 2, 0.143, 1.137);

            for (let j = 0; j < 74; j++) {
                box(metal, 0x64_66_65, -10.481, 0.047 + j * 0.113, 2.495, 1.853, 0.087, 0.19);
            }

            buildEntryLights(builder, x, 8.083, 2.816, 14.707, 7);
            box(builder.matte, 0x63_56_59, x + 7.46, 10.994, -4.033, 16.14, 2.628, 8.751);

            for (let j = 0; j < 11; j++) {
                box(metal, iron, x + 7.447, 9.947 + j * 0.202, 0.399, 16.179, 0.093, 0.256);
            }

            buildChannelLetters(builder, 'ФИТНЕС', 12.398, 10.396, 1.953, 6.259, 0.857, white);

            builder.panel(
                builder.letters('ЭГО'),
                builder.light(white),
                18.183,
                10.731,
                2.052,
                3.883,
                1.97,
            );

            buildChannelLetters(builder, 'ФИТНЕС', 24.093, 10.396, 1.953, 6.251, 0.857, white);

            for (const u of [10.571, 14.241, 19.079, 22.58, 26.217]) {
                box(metal, iron, u, 10.017, 1.788, 0.058, 1.366, 0.091);
            }

            return;
        }

        if (i >= 2 && i < 17) {
            buildGlassRibbon(
                builder,
                [
                    [-w * 0.5, 0.097],
                    [w * 0.5, 0.097],
                ],
                0.943,
                8.297,
                {n: 2, rows: 2, unit: 4, recess: 0.493, tint: steel, blue: true},
            );
        } else {
            buildCladding(builder, 0, 0.037, w, base + 0.22, 9.377, vanilla);

            if (w > 12) {
                for (const u of [-0.268 * w, 0.13 * w]) {
                    buildCargoDoor(builder, u, 0.172, 2.383, base + 0.046, 2.633, iron, false);
                }

                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.462, 0.14],
                        [w * 0.462, 0.14],
                    ],
                    5.29,
                    7.77,
                    {n: 7, rows: 1, tint: steel},
                );
            }
        }
    });

    for (let i = 0; i < 6; i++) {
        buildAirConditioner(builder, -23.741 + i * 1.517, 10.276, -0.48);
    }
};

export const buildPionerskayaPodiumGarage = builder => {
    const {box, metal} = builder,
        y = 3.822;

    const loop = [
        [-45.19, 18.27],
        [-45.2, -18.22],
        [32.82, -18.27],
        [32.81, -11.21],
        [45.2, -11.28],
        [45.13, 18.27],
    ];

    buildArcadeShell(builder, loop, y, 0xb7_a5_86, (i, w, h) => {
        box(metal, iron, 0, 1.662, 0.074, w, 2.444, 0.168);
        box(builder.matte, 0xe3_bd_77, 0, 3.159, 0.169, w + 0.139, 1.074, 0.44);
        const n = Math.ceil(w / 4.284);

        for (let j = 0; j < n; j++) {
            const u = ((j + 0.5 - n * 0.5) * w) / n;
            box(metal, 0x4f_4d_45, u, 1.57, 0.246, 0.115, 3.263, 0.113);
        }

        for (let j = 0; j < 10; j++) {
            box(metal, 0x82_79_65, 0, 0.557 + j * 0.206, 0.174, w, 0.062, 0.068);
        }

        if (i === 0) {
            const x = 2.174;
            buildCargoDoor(builder, x, 0.263, 6.754, h + 0.063, 2.936, 0x50_54_56, false);

            builder.panel(
                builder.letters('P   ПАРКИНГ'),
                builder.light(white),
                x,
                3.418,
                0.447,
                3.734,
                0.398,
            );
        }
    });

    for (const [x, z, w, d] of [
        [-19.76, -3.31, 15.982, 28.976],
        [10.44, -9.13, 11.02, 14.216],
        [10.35, 10.08, 21.083, 15.044],
    ]) {
        const l = x - w * 0.5;
        const r = x + w * 0.5;
        const b = z - d * 0.5;
        const f = z + d * 0.5;

        builder.pose(0, y, 0, 0, () => {
            buildConstructionFence(
                {...builder, ground: () => 0},
                [
                    [l, b],
                    [r, b],
                    [r, f],
                    [l, f],
                    [l, b],
                ],
                {open: true, tint: green, base: 0.021, high: x < 0 ? 3.612 : 1.074},
            );
        });
    }

    for (const s of [-1, 1]) {
        buildShopRails(builder, -44.876, 44.945, y, y, s * 18.123, green, 54);
        box(builder.matte, 0xbd_af_96, 30 * s, y + 0.956, 8.659, 7.309, 1.912, 4.472);
        box(metal, steel, 30 * s, y + 1.972, 8.659, 7.561, 0.138, 4.651);
    }
};
