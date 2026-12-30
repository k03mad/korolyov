import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildRecessedEntry,
    buildStoreStrips,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {handDisplay} from '../../../../city/shops/window-displays.js';
import {buildShopEntranceSteps, buildShopWindowDisplay} from '../../buildings/shops/storefronts.js';

import {buildKorolyova24Facade} from './library-house.js';

const {PI} = Math;
const zinc = 0xb1_b1_aa;
const iron = 0x49_41_38;
const cream = 0xed_e4_d9;
const oak = 0x69_37_2b;
const red = 0xf0_2a_3b;
const blue = 0x40_72_aa;
const body = 11.653;
const top = 10.724;
const front = 77.662;
const rear = 50.551;
const middle = 0.117;

const tiles = (builder, w, h, x = 0, y = 0, z = 0, color = cream) => {
    buildElevation(builder, {
        w,
        h,
        x,
        z,
        base: y,
        color,
        width: 0,
        tile: wallFinish.painted,
        kind: wallStyle.porcelain,
    });
};

const timber = (builder, w, h, x = 0, y = 0, z = 0, color = oak) => {
    buildElevation(builder, {
        w,
        h,
        x,
        z,
        base: y,
        color,
        width: 0,
        tile: wallFinish.timber,
        kind: wallStyle.boards,
    });
};

// both sides of each angled buttress return to the window plane
const pier = (builder, x, u, peak, reach) => {
    const {box, metal} = builder;

    const lines = [
        [x, -0.781],
        [x, peak ? 0.029 : 0.011],
        [(u + x) * 0.5, reach],
        [u, 0.011],
        [u, -0.781],
    ];

    for (let i = 1; i < lines.length; i++) {
        const [a, b] = lines[i - 1],
            [c, d] = lines[i],
            w = Math.hypot(a - c, b - d);

        builder.pose((a + c) * 0.5, 0, (b + d) * 0.5, Math.atan2(d - b, c - a), () => {
            tiles(builder, w + 0.006, body - 0.377, 0, 0.377);
            box(builder.concrete, iron, 0, -0.153, -0.046, w, 1.087, 0.122);
            box(metal, zinc, 0, body + 0.009, -0.097, w + 0.049, 0.146, 0.264);
        });
    }

    box(metal, 0x9e_9d_99, (x + u) * 0.5, body - 0.041, -0.38, u - x, 0.081, 0.778);

    if (peak) {
        builder.skin(
            metal,
            zinc,
            [
                [
                    [x, body, 0.01],
                    [u, body, 0.01],
                ],
                [
                    [(x + u) * 0.5, body, reach],
                    [(x + u) * 0.5, body, reach],
                ],
            ],
            true,
        );
    }
};

const readingRoom = (builder, x, w, slim = 0, offset = 0) => {
    const {box, metal} = builder;

    builder.pose(x, 0, -0.723, 0, () => {
        const r = 3.449;
        const sash = 0xc6_c7_bd;
        box(builder.concrete, iron, 0, -0.063, -0.042, w, 1.243, 0.17);

        for (let i = 0; i < 3; i++) {
            const b = 0.553 + i * r,
                h = 2.173;

            const high = b + h;

            if (slim) {
                box(builder.matte, slim, 0, b + 1.6, -0.089, w, 3.376, 0.057);
            } else {
                buildShopInterior(
                    builder,
                    i === 0 || !(offset % 2) ? 10 : 1,
                    0,
                    b + h * 0.5,
                    -0.047,
                    w,
                    h,
                    0,
                    0,
                    2.597,
                    0xdb_da_d2,
                );

                timber(builder, w, r - h + 0.063, 0, high, 0.077);
                box(metal, 0x4f_39_32, 0, high, 0.086, w, 0.067, 0.182);
                box(metal, 0x62_54_4b, 0, b, 0.074, w, 0.083, 0.194);
            }

            box(metal, sash, 0, high - 0.527, 0.01, w, 0.045, 0.089);

            for (let j = 0; j < (slim ? 2 : 4); j++) {
                const a = w * (j / (slim ? 1 : 3) - 0.5);
                box(metal, sash, a, b + (slim ? 1.688 : 1.077), 0.013, 0.071, slim ? r : h, 0.102);
            }

            if (slim) {
                box(metal, zinc, 0, b, 0.016, w, 0.075, 0.104);
            }

            if (!slim && i === 0 && offset % 2) {
                builder.level(94);

                for (let l = 0; l < 3; l++) {
                    box(
                        builder.matte,
                        0xca_cb_c3,
                        -w * 0.5 + 0.1 * (l + 1),
                        b + 0.878,
                        -0.013,
                        0.112,
                        1.667,
                        0.021,
                        0.424,
                    );
                }

                builder.level();
            }
        }

        box(metal, zinc, 0, top + 0.182, 0.054, w + 0.077, 0.163, 0.384);
    });
};

const hall = builder => {
    const {box, metal, lamp} = builder;
    const w = 3.676;
    buildShopInterior(builder, 1, 0, 7.416, -0.784, w, 6.821, 0, 0, 2.451, 0xd4_dd_df);

    for (const a of [-1.5, -0.5, 0.5, 1.5]) {
        box(metal, zinc, (a * w) / 3, 7.322, -0.715, 0.057, 7.218, 0.098);
    }

    for (let j = 0; j <= 5; j++) {
        box(metal, zinc, 0, 4.114 + 1.292 * j, -0.708, w, 0.054, 0.084);
    }

    buildShopInterior(builder, 6, 0, 1.625, -0.717, w, 2.762, 0, 0, 2.371, 0xd7_e9_e9);
    buildRecessedEntry(builder, 0, 0.243, -0.633, 1.58, 2.267, 0xcd_d1_d3);

    for (const s of [-1, 1]) {
        box(metal, 0xbd_c7_c7, 1.217 * s, 1.637, -0.599, 0.064, 2.761, 0.118);
        box(metal, 0xbd_c7_c7, s * 0.988, 1.013, -0.608, 0.476, 0.078, 0.147);
        builder.pose(s * 1.526, 0, -0.489, 0, () => tiles(builder, 0.63, 2.978, 0, 0.021));

        builder.pose(s * 1.204, 0, -0.606, -s * PI * 0.5, () =>
            tiles(builder, 0.232, 2.978, 0, 0.021),
        );

        builder.orb(
            lamp,
            builder.light(0xff_cf_38),
            s * 0.39,
            1.613,
            -0.496,
            0.084,
            0.084,
            0.007,
            8,
        );
    }

    box(metal, 0xf2_f1_e7, -1.01, 1.573, -0.557, 0.307, 0.426, 0.022);
    box(metal, zinc, 0, 2.509, -0.609, 2.396, 0.061, 0.118);
    const plaque = builder.letters('БИБЛИОТЕКА');
    box(builder.matte, 0xd0_c2_9f, 1.51, 1.904, -0.442, 0.508, 0.594, 0.043);
    builder.panel(plaque, 0x5e_44_33, 1.51, 1.939, -0.415, 0.45, 0.057);
    box(metal, 0x92_54_52, 1.51, 1.739, -0.416, 0.398, 0.039, 0.023);
    box(metal, 0x54_3a_2f, 0, 3.651, 0.86, 4.361, 1.348, 3.392);
    tiles(builder, 4.371, 1.329, 0, 2.992, 2.565);

    for (const s of [-1, 1]) {
        builder.pose(2.19 * s, 0, 0.859, -PI * 0.5 * s, () =>
            tiles(builder, 3.407, 1.331, 0, 2.992),
        );
    }

    box(metal, iron, 0, 4.33, 0.86, 4.446, 0.066, 3.432);
    box(metal, iron, 0, 10.64, 0.772, 4.45, 0.342, 3.428);
    tiles(builder, 4.472, 0.333, 0, 10.481, 2.491);
    box(metal, zinc, 0, 10.806, 0.769, 4.519, 0.105, 3.554);

    for (const h of [3.36, 3.674, 3.959, 4.572]) {
        box(metal, iron, 0, h, h > 4 ? 2.104 : 2.626, h > 4 ? 3.341 : 3.88, 0.038, 0.057);
    }

    for (const s of [-1, 1]) {
        box(metal, iron, 1.628 * s, 4.435, 2.104, 0.036, 0.281, 0.048);
        box(metal, iron, 1.628 * s, 4.571, 1.244, 0.035, 0.038, 1.767);
    }

    for (const [text, y] of [
        ['ГУБЕРНСКАЯ', 3.905],
        ['БИБЛИОТЕКА', 3.371],
    ]) {
        buildChannelLetters(
            builder,
            text,
            0.645,
            y,
            2.651,
            2.653,
            0.297,
            red,
            0x86_23_35,
            0.091,
            1.362,
        );
    }

    for (const [u, height, paint] of [
        [-1.686, 0.798, red],
        [-1.307, 0.798, red],
        [-1.022, 0.395, blue],
    ]) {
        box(metal, iron, u, height * 0.44 + 3.281, 2.643, 0.251, height, 0.147, 0, 0, -0.389);

        box(
            lamp,
            builder.light(paint, 1.312),
            u,
            height * 0.44 + 3.281,
            2.733,
            0.244,
            height - 0.014,
            0.045,
            0,
            0,
            -0.389,
        );
    }

    builder.pose(0, 0, -0.584, 0, () => {
        buildShopEntranceSteps(builder, 0, 0.237, 3.318, 0.34, 1, {
            red: true,
            ramp: 7.424,
            porch: 2.857,
        });

        for (const high of [0.672, 1.11]) {
            box(metal, zinc, -1.55, high, 1.613, 0.057, 0.046, 2.632);
        }

        for (const z of [0.342, 1.575, 2.885]) {
            box(metal, zinc, -1.55, 0.673, z, 0.052, 0.924, 0.049);
        }

        box(metal, iron, -2.066, 0.333, 2.941, 0.334, 0.733, 0.377);
        box(builder.matte, 0x19_1f_1e, -2.066, 0.689, 2.941, 0.279, 0.024, 0.314);
    });

    builder.drum(lamp, builder.light(0xc9_f5_ff, 1.45), 0, 2.952, 1.565, 0.139, 0.034, 0.146);
    builder.level(153);

    for (let a = -12; a <= 12; a++) {
        box(metal, 0x59_46_38, a * 0.167, 2.972, 0.88, 0.154, 0.023, 3.299);
    }

    for (let i = 0; i < 5; i++) {
        box(builder.matte, 0x38_65_81, -1.012, 1.66 - i * 0.051, -0.539, 0.224, 0.019, 0.016);
    }

    builder.level();
};

// a small freestanding deli occupies the eastern half of the library apron
const delicatessen = builder => {
    const {box, metal, matte} = builder;
    const width = 11.812;

    const logo = buildStoreStrips(builder, 'library-kiosk', [
        ['Рыба', '793421', 'ffdda4', '', 'italic bold 78px Georgia'],
        ['Сыры', '793421', 'ffdda4', '', 'italic bold 78px Georgia'],
        ['Колбасы', '793421', 'ffdda4', '', 'italic bold 78px Georgia'],
        ['ВЕЛИКАТЕС', 'ac432e', 'f7e9b0', '', 'bold 83px Georgia'],
    ]);

    const {poster} = handDisplay(builder);
    box(metal, 0x60_61_5e, 0, 1.527, 1.742, width, 4.342, 3.529);

    for (const s of [-1, 1]) {
        builder.pose((width * 0.5 + 0.005) * s, 0, 1.778, -PI * 0.5 * s, () => {
            buildElevation(builder, {
                w: 3.514,
                h: 3.313,
                base: -0.245,
                color: 0xab_b3_b4,
                tile: wallFinish.metal,
                width: 0,
            });

            box(metal, 0x82_51_32, 0, 3.389, 0.092, 3.728, 0.841, 0.266);
            box(metal, 0xa8_a7_a4, 0, 0.07, 0.092, 3.588, 0.171, 0.187);

            if (s === -1) {
                builder.orb(metal, 0xe5_b5_59, 0, 2.187, 0.129, 0.794, 0.794, 0.119, 24);
                logo(3, 0, 2.176, 0.273, 1.133, 0.396);
            }
        });
    }

    builder.pose(0, 0, 3.507, 0, () => {
        buildShopWindowDisplay(builder, null, width, {
            id: 20,
            frame: 0xb4_bb_bc,
            paint: 0x76_42_25,
            tone: 0xd9_d3_ba,
            inset: 0.261,
            y: 0.111,
            top: 2.938,
            sill: 0.512,
            door: 0.5,
            step: 1.69,
            entrance: 2.46,
            rise: 0.205,
            count: 1,
            depth: 0.494,
            awning: 3.779,
        });

        for (const s of [-1, 1]) {
            for (let i = 0; i < 3; i++) {
                const x = s * (i + 1) * 1.612;
                box(matte, 0xe4_cf_71, x, 1.047, 0.236, 1.47, 0.621, 0.038);
                logo(i, x, 1.087, 0.275, 1.431, 0.328, 0.017);
                box(metal, 0xee_cc_55, s * (3.074 + i * 0.653), 3.351, 0.524, 0.456, 0.307, 0.057);

                box(
                    metal,
                    i === 1 ? 0x79_32_22 : 0x9a_81_3e,
                    s * (3.073 + i * 0.653),
                    3.349,
                    0.557,
                    0.218,
                    0.173,
                    0.027,
                    0,
                    0,
                    s * 0.512,
                );

                if (i === 2 || (!i && s < 0)) {
                    box(matte, 0xef_ed_e3, x, 1.892, 0.214, 0.941, 1.029, 0.056);
                    poster(i ? 1 : 6, x, 1.917, 0.253, 0.852, 0.934);
                }
            }

            box(metal, 0x71_44_2b, s * 5.783, 1.493, 0.253, 0.27, 2.952, 0.344);
        }

        buildChannelLetters(builder, 'ВЕЛИКАТЕС', 0.363, 3.357, 0.541, 2.667, 0.455, 0xf5_eb_ca);
        builder.orb(metal, 0xc4_4a_2b, -1.754, 3.357, 0.562, 0.607, 0.267, 0.098, 16);
        logo(3, -1.754, 3.357, 0.681, 0.977, 0.212, 0.025);
    });
};

const basement = builder => {
    const {box, metal} = builder;

    const h = 2.735,
        span = 5.716;

    const steps = 17;
    const b = span / steps;
    box(builder.concrete, 0x68_54_4d, 0, 0.147, 0.891, 5.891, 0.431, 1.867);

    for (let j = 0; j < steps; j++) {
        const high = (h * (j + 1)) / steps;

        box(
            metal,
            0x4c_30_25,
            (j + 0.5) * b - span * 0.5,
            0.34 + high * 0.5,
            0.864,
            b + 0.009,
            high,
            1.577,
        );
    }

    const pitch = Math.atan2(h, span);
    box(metal, 0x3e_30_2c, 0, h * 0.5 + 0.491, 0.926, 6.848, 0.157, 1.954, 0, 0, pitch);
    box(metal, 0x43_2f_21, span * 0.5, 0.163 + h * 0.5, 0.831, 0.143, h, 1.54);

    for (let j = 0; j < 20; j++) {
        const size = span * (1 - j / 20);
        box(metal, 0x75_48_36, (span - size) * 0.5, 0.37 + (h * j) / 20, 1.686, size, 0.116, 0.052);
    }
};

const readingWing = builder => {
    const {box, metal} = builder;
    const half = (front - rear) * 0.5;
    const x0 = rear + half;
    box(builder.concrete, 0x5e_4d_44, x0, 4.868, middle, 2 * half - 1.782, 11.368, 30.23);
    box(metal, 0x5b_57_54, x0, top - 0.041, middle, 2 * half - 1.438, 0.277, 30.491);

    builder.pose(front, 0, middle, -PI * 0.5, () => {
        const ranges = [
            [-15.98, -13.534],
            [-10.721, -8.311],
            [-5.563, -4.514],
            [-3.457, -2.588],
            [1.088, 2.046],
            [3.135, 5.446],
            [8.204, 10.541],
            [13.351, 15.945],
        ];

        for (const [i, [x, u]] of ranges.entries()) {
            pier(builder, x, u, i > 0 && i < 7, i === 0 || i === 7 ? 0.011 : 0.694);

            if (!i) {
                continue;
            }

            const a = ranges[i - 1][1];

            if (i === 4) {
                builder.pose((x + a) * 0.5, 0, 0, 0, () => hall(builder));
            } else {
                let roomColor;

                if (i === 3) {
                    roomColor = 0xe9_9d_43;
                } else {
                    roomColor = i === 5 ? 0x9f_30_5e : 0;
                }

                readingRoom(builder, (x + a) * 0.5, x - a, roomColor, i);
            }
        }

        builder.pose(-10.013, 0, 0, 0, () => delicatessen(builder));
    });

    for (const s of [-1, 1]) {
        builder.pose(x0, 0, middle + s * (s > 0 ? 15.98 : 15.945), s === 1 ? 0 : PI, () => {
            const dx = (2 * half) / 5;

            for (let i = 0; i <= 5; i++) {
                const x = (i - 2.5) * dx;

                const u = Math.max(-half, x - 1.304),
                    v = Math.min(half, x + 1.304);

                pier(builder, u, v, i > 0 && i < 5, i === 0 || i === 5 ? 0.011 : 0.728);

                if (i < 5) {
                    readingRoom(builder, x + dx * 0.5, dx - 2.608, 0, i);
                }
            }

            if (s < 0) {
                builder.pose(-9.113, 0, 0, 0, () => basement(builder));

                builder.pose(-2.688, 0, 0.823, 0, () => {
                    box(metal, 0xa5_25_24, 0, 4.277, 0.044, 1.542, 2.299, 0.173);
                    handDisplay(builder).poster(6, 0, 4.277, 0.137, 1.474, 2.199);
                });
            }
        });
    }

    builder.pose(rear, 0, middle, PI * 0.5, () => {
        tiles(builder, 31.942, top + 0.218, 0, 0);
        box(builder.concrete, iron, 0, -0.321, -0.074, 31.976, 0.731, 0.193);

        for (const [a, w] of [
            [-9.468, 12.611],
            [12.776, 6.178],
        ]) {
            for (const row of [1, 2]) {
                buildShopInterior(builder, 10, a, 1.634 + row * 3.449, 0.134, w - 1.227, 1.847);
            }

            box(metal, zinc, a, top + 0.216, 0.045, w, 0.23, 0.197);
        }
    });
};

export const buildKrupskayaLibrary = builder => {
    buildKorolyova24Facade(builder);
    builder.pose(0, builder.ground(78, 0.42) + 0.026, 0, 0, () => readingWing(builder));
};
