import {
    YELLOW,
    CLAY,
    COCOA,
    corners,
    BRICK_FLOOR_HEIGHT,
    floors,
    flatCourses,
    doorCap,
    annular,
} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildRooftopEquipment,
    buildServiceRoof,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildCargoDoor,
    buildStoop,
    buildAirConditioner,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const white = 0xee_ea_e3;
const alloy = 0x94_9e_9d;
const wood = 0x7d_30_32;
const gray = 0x88_87_83;
const iron = 0x32_33_36;

const fiveEntrance = builder => {
    const {box, metal, matte} = builder;
    const orange = 0xf0_84_1c;
    const green = 0x16_90_48;

    const sign = buildStoreStrips(builder, 'lenina25b', [
        'five',
        'berries',
        ['СТОМАТОЛОГИЧЕСКАЯ КЛИНИКА', '814849', 'fffdf2'],
        ['ЧЕБОКСАРСКИЕ ДВЕРИ', 'efe4de', '1b3270'],
        ['ЭраДентал', '8b4b42', 'fffdf4'],
    ]);

    box(matte, YELLOW, 4.244, 3.519, 0.094, 16.936, 7.44, 0.151);
    fanlight(builder, 4.312, 0.187, 6.795, 2.77, 3.882, {edge: white, base: 0.267, n: 6, rail: 0});

    for (const s of [-1, 1]) {
        buildOfficeLights(builder, 4.24 + 5.539 * s, 0.212, 3, 4.53, 1.148, 1.994);
        box(metal, orange, 4.237 + 6.734 * s, 1.754, 1.528, 1.562, 4.003, 2.915);

        buildCladding(
            builder,
            4.238 + 6.74 * s,
            3.011,
            1.563,
            -0.036,
            3.696,
            orange,
            0.784,
            0.814,
            0xab_55_30,
        );

        box(metal, green, 4.248 + 7.449 * s, 4.066, 1.466, 0.214, 1.575, 3.139);
    }

    box(metal, green, 4.244, 4.066, 1.58, 15.175, 1.578, 3.214);
    buildCladding(builder, 4.244, 3.198, 15.173, 3.281, 4.872, green, 1, 0.787, 0x23_62_3c);
    buildShowcaseBay(builder, 4.234, 2.917, 11.947, 0.11, 16, 10, 5, white, 3.257, 2);
    buildStoop(builder, 4.238, 2.966, 12.455, 0.132, 2, 0.119, 0.441);
    buildChainLetters(builder, 'five', 4.24, 4.052, 3.252, 6.48, 1.167);

    for (const [k, x, w] of [
        [1, 15.164, 5.439],
        [2, 24.047, 10.766],
        [3, -12.734, 8.453],
    ]) {
        box(matte, CLAY, x, 1.714, 0.073, w + 0.366, 3.913, 0.164);

        let shopId;

        if (k === 1) {
            shopId = 24;
        } else {
            shopId = k === 2 ? 25 : 6;
        }

        buildShowcaseBay(builder, x, 0.203, w * 0.663, 0.215, shopId, 5, 2, white, 2.616);

        buildStoop(builder, x, 0.338, w * 0.689, 0.26);
        sign(k, x, 3.524, 0.314, w, 0.685);
    }

    buildServiceRoof(builder, 24.053, 2.979, 0.308, 5.264, 3);
    sign(4, 24.06, 2.98, 1.646, 3.797, 0.492);

    for (const x of [-23.23, -4.331, 29.921]) {
        buildAirConditioner(builder, x, 3.156, 0.139);
    }
};

export const buildLenina25B = (builder, building) => {
    const {box, matte} = builder,
        base = 7.351,
        top = base + 20 * BRICK_FLOOR_HEIGHT;

    buildArcadeShell(builder, corners(building, builder.f), top, CLAY, (k, w) => {
        const blank = k % 2;
        box(matte, CLAY, 0, base * 0.5 - 0.24, 0.014, w, base + 0.433, 0.113);
        box(builder.concrete, 0xa9_a5_9b, 0, 0.187, 0.119, w, 0.624, 0.185);

        for (const y of [3.538, base]) {
            box(matte, white, 0, y, 0.098, w + 0.131, 0.214, 0.214);
        }

        if (k === 2) {
            const parts = [
                [3.54, COCOA, 0, 0.35],
                [6.79, YELLOW, 1, 1.451, YELLOW, 1.013],
                [2.256, COCOA, 0, 0.468],
                [7.417, YELLOW, 1, 1.41, YELLOW, 0.949],
                [2.308, COCOA, 0, 0.483],
                [4.981, YELLOW, 1, 0.919, COCOA, 0.726],
                [5.586, YELLOW, 2, 0.078],
                [2.127, YELLOW, 0, 0.111],
                [6.773, YELLOW, 1, 0.096],
                [2.488, COCOA, 0, 0.633],
                [6.446, YELLOW, 2, 1.196, YELLOW, 0.864],
                [2.438, COCOA, 0, 0.419],
                [6.731, YELLOW, 1, 0.074],
                [5.751, COCOA, 1, 0.812, COCOA, 0.631],
            ];

            floors(builder, w, base, 20, parts);

            for (let j = 0; j < 20; j++) {
                const x = ((j - 9.5) * w) / 20;

                if (Math.abs(x - 4.238) < 8.7) {
                    continue;
                }

                fanlight(builder, x, 0.096, 1.577, 4.382, 1.898, {
                    id: 6,
                    n: 2,
                    base: 0.435,
                    edge: 0xe1_e0_df,
                    rail: 0.683,
                });

                buildOfficeLights(builder, x, 0.086, 2, 0.814, 0.777, 1.74, white);
            }

            fiveEntrance(builder);
        } else if (blank) {
            floors(builder, w, base, 20, [
                [14.916, 0x83_50_44, -1, 0.067],
                [3.731, YELLOW, 0, 0.072],
                [4.411, COCOA, 3, 1.053],
            ]);

            buildOfficeLights(builder, -4, 0.145, 2, 4.26, 0.934, 1.759);
            buildShowcaseBay(builder, -3, 0.198, 2.054, 0.253, 6, 2, 0, white, 2.488);
            buildServiceRoof(builder, -3.39, 2.984, 0.21, 3.213);
        } else {
            floors(builder, w, base, 20, flatCourses(w, 0xd1_8d_35, COCOA), 0.258);

            buildElevation(builder, {
                w,
                n: 22,
                width: 1.474,
                h: 3.47,
                rows: 2,
                z: 0.193,
                color: CLAY,
                base: 0.19,
                tile: wallFinish.brick,
            });

            for (const x of [-19.335, 0.371, 20.103]) {
                box(matte, wood, x, 1.516, 0.189, 3.597, 3.312, 0.443);
                buildShowcaseBay(builder, x, 0.458, 2.719, 0.232, 6, 3, 1, white, 2.57);
                buildServiceRoof(builder, x, 3.031, 0.393, 4.432);
                buildStoop(builder, x, 0.453, 4.047, 0.236);
            }
        }
    });

    buildRooftopEquipment(builder, 61, 21, top, 4);
};

const bow = (builder, x, w, base, rows, col) => {
    const path = [];

    for (let i = 0; i <= 12; i++) {
        const u = i / 6 - 1;
        path.push([x + w * 0.5 * u, 0.131 + 2.012 * (1 - u * u)]);
    }

    annular(builder, path, base, BRICK_FLOOR_HEIGHT, rows, col, white);

    for (const i of [0, rows]) {
        const y = base + i * BRICK_FLOOR_HEIGHT;

        for (let k = 0; k < 12; k++) {
            const left = path[k],
                right = path[k + 1];

            builder.box(
                builder.matte,
                white,
                (left[0] + right[0]) * 0.5,
                y,
                0.5 * (left[1] + right[1]) * 0.5,
                w / 12 + 0.039,
                0.25,
                (left[1] + right[1]) * 0.5 + 0.108,
            );
        }
    }
};

export const buildLenina25A = (builder, building) => {
    const {box, metal} = builder;
    const lower = 5.978;
    const top = BRICK_FLOOR_HEIGHT * 17;
    const orange = 0xc5_5c_38;
    const red = 0xa2_44_33;

    buildArcadeShell(builder, corners(building, builder.f), top, red, (k, w) => {
        buildElevation(builder, {
            w,
            n: Math.round(w / 3.519),
            h: BRICK_FLOOR_HEIGHT,
            rows: 2,
            width: 1.984,
            z: 0.138,
            tile: wallFinish.whiteBrick,
            color: red,
        });

        if (k % 2 === 1) {
            const parts = [
                [3.674, orange, 0, 0.101],
                [14.191, orange, 0, 0.066],
                [3.92, orange, 0, 1.49],
                [11.662, 0xc4_5c_38, 0, 1.956],
                [4.283, orange, 0, 1.375],
                [14.191, orange, 0, 0.067],
                [3.674, orange, 0, 0.107],
            ];

            floors(builder, w, lower, 15, parts, 0.655);

            for (const s of [-1, 1]) {
                const x = 16.95 * s;
                bow(builder, x, 14.18, lower + 0.173, 15, 0xc6_98_57);
                box(metal, red, x, 1.601, 0.236, 5.657, 3.338, 0.286);
                buildShowcaseBay(builder, x, 0.421, 3.266, 0.214, 6, 3, 1, white, 2.501);
                doorCap(builder, x, 0.351, 6.323, 0x76_32_30);
                buildStoop(builder, x, 0.474, 5.497, 0.251);
            }
        } else {
            floors(builder, w, lower, 15, [
                [1.962, orange, 0, 0.097],
                [6.461, orange, 0, 0.286],
                [6.381, orange, 1, 0.072],
                [3.182, red, 0, 1.066],
            ]);

            for (let i = 0; i < 5; i++) {
                buildAirConditioner(builder, -1.23, 1.823 + i * 2.941, 0.219);
            }
        }
    });

    buildRooftopEquipment(builder, 44, 15, top, 3);
};

export const buildLenina25Auchan = (builder, building) => {
    const {box, metal} = builder;
    const red = 0xee_55_38;
    const stone = 0xd6_c6_b5;
    const silver = 0xab_a8_ac;

    const sign = buildStoreStrips(builder, 'ashan25', [
        ['суши  ◆  роллы  ◆  вок  ◆  лапша', '2e292c', 'f8f6ea', '', 'bold 81px Arial'],
        ['NEБО', '201d1f', 'fff6e8'],
        ['к а ф е', '3a3131', 'fcf7ed'],
        ['TAKE & WAKE', '66362f', 'f7e9d4'],
    ]);

    const top = 12.78;

    buildArcadeShell(builder, corners(building, builder.f), top, stone, (k, w) => {
        if (k === 2) {
            const redW = 7.491;

            buildCladding(
                builder,
                -w * 0.5 + redW * 0.5,
                0.544,
                redW,
                4.376,
                top,
                red,
                1.37,
                1.282,
                0xbb_49_39,
            );

            buildCladding(
                builder,
                0.5 * redW,
                0.552,
                w - redW,
                4.376,
                top,
                stone,
                1.273,
                1.285,
                0xa5_99_91,
            );

            for (let j = 0; j < 8; j++) {
                const x = j < 3 ? -10.381 + j * 2.516 : -2.215 + (j - 3) * 2.733;
                buildOfficeLights(builder, x, 0.596, 1, 10.033, 1.224, 1.884, iron);

                if (j >= 3) {
                    buildOfficeLights(builder, x, 0.601, 1, 6.179, 1.26, 2.076, iron);
                }
            }

            box(metal, iron, 0, 4.506, 0.517, w, 1.717, 0.606);
            sign(0, -6.997, 4.538, 0.862, 8.762, 1.146);
            box(metal, 0x98_26_30, -1.742, 4.511, 0.885, 1.609, 1.593, 0.187);

            for (const [i, text] of ['NE', 'БО'].entries()) {
                builder.panel(
                    builder.letters(text),
                    white,
                    -1.742,
                    4.832 - i * 0.643,
                    0.995,
                    1.302,
                    0.61,
                );
            }

            sign(2, 0.812, 4.554, 0.905, 3.174, 0.868);
            buildCladding(builder, 6.998, 0.908, 9.117, 3.649, 5.428, silver);

            buildChannelLetters(
                builder,
                'АШАН',
                5.239,
                4.542,
                0.994,
                3.782,
                0.942,
                0xd6_1a_2a,
                0x85_35_2e,
                0.191,
                1.146,
            );

            buildChannelLetters(
                builder,
                'СУПЕРМАРКЕТ',
                9.186,
                4.436,
                0.968,
                3.676,
                0.295,
                0xc6_1d_2d,
            );

            buildShowcaseBay(builder, 5.921, 0.276, 10.417, 0.141, 16, 9, 3, alloy, 3.495, 2);
            buildShowcaseBay(builder, -1.743, 0.238, 4.256, 0.169, 23, 4, 1, iron, 3.12);
            sign(1, -1.78, 3.504, 0.516, 4.507, 0.737);
            buildCargoDoor(builder, -8.301, 0.308, 4.681, 0.073, 3.539, 0x62_5e_60, false);

            for (let loopOffset = 0; loopOffset < 5; loopOffset++) {
                box(
                    metal,
                    0xf8_c2_41,
                    -10.761 + loopOffset * 0.082,
                    0.734,
                    0.487,
                    0.262,
                    1.311,
                    0.36,
                );
            }

            sign(3, 9.413, 2.856, 0.561, 2.603, 0.43);

            for (const s of [-1, 1]) {
                const x = 1.327 + s * 1.437;
                box(metal, iron, x, 8.893, 0.762, 0.093, 7.769, 0.062);
            }

            box(metal, iron, 1.164, 9.267, 0.832, 1.875, 5.789, 0.281);

            for (let loopOffset = 0; loopOffset < 4; loopOffset++) {
                builder.panel(
                    builder.letters('NEБО'[loopOffset]),
                    white,
                    1.155,
                    11.061 - loopOffset * 1.227,
                    1.005,
                    1.029,
                    0.927,
                );
            }
        } else if (k === 1) {
            buildCladding(builder, -4.91, 0.132, 21.242, 0.234, top, silver, 1.395, 1.303, gray);
            buildCladding(builder, 10.686, 0.177, 9.847, 0.211, top, stone, 1.32, 1.303, gray);
            buildOfficeLights(builder, 10.711, 0.249, 5, 5.511, 1.116, 2.58, iron);
            buildOfficeLights(builder, 10.711, 0.227, 5, 9.418, 1.113, 2.337, iron);
            buildChainLetters(builder, 'auchan', 9.367, 4.238, 0.314, 7.852, 1.016);
            buildShowcaseBay(builder, 9.754, 0.267, 6.437, 0.039, 16, 6, 1, alloy, 3.561);
            buildCondensers(builder, -8.773, 0.31, 3.457, 4);
        } else if (k === 3) {
            buildCladding(builder, -12.817, 0.359, 5.406, 4.234, top, red, 1.341, 1.33);
            buildCladding(builder, 2.722, 0.158, w - 5.428, 0.032, top, stone, 1.317, 1.33);
            buildOfficeLights(builder, -13.172, 0.424, 1, 10.07, 1.51, 1.868, iron);
            box(metal, iron, -11.237, 4.498, 0.263, 8.627, 1.67, 0.497);
            sign(2, -13.564, 4.573, 0.571, 3.211, 0.833);
            sign(0, -8.902, 4.575, 0.561, 5.812, 0.784);
            buildCargoDoor(builder, 7.023, 0.211, 4.133);
        } else {
            buildCladding(builder, 0, 0.147, w, 0.061, top, 0x9d_97_98);

            for (const x of [-6.3, 1.18, 6.311]) {
                buildOfficeLights(builder, x, 0.219, 2, 9.441, 0.849, 1.492, iron);
            }

            buildCargoDoor(builder, -4.281, 0.22, 4.133, 0.096, 3.216, alloy, false);
            buildShowcaseBay(builder, 4.389, 0.225, 1.211, 0.163, 1, 1, 0, iron, 2.336);
            buildServiceRoof(builder, 4.427, 2.738, 0.257, 2.717, 1);
        }
    });

    buildRooftopEquipment(builder, 28, 21, top, 4);
    box(metal, iron, 6.212, 13.314, -6.8, 14.159, 1.489, 6.729);
    box(metal, gray, 6.219, 14.111, -6.795, 14.681, 0.161, 7.258);
};
