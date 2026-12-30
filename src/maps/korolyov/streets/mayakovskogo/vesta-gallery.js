import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildCondensers,
    buildOfficeLights,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildChainLetters,
    buildAirConditioner,
    buildCargoDoor,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const h = 2.978;
const base = 5.935;
const red = 0xe5_8a_70;
const scarlet = 0xc7_68_50;
const honey = 0xf5_bd_75;
const apricot = 0xe5_b8_98;
const white = 0xe2_dd_d1;
const cream = 0xe5_d3_b5;
const black = 0x30_2b_2f;
const wall = 0x50_57_6b;
const edge = 0x86_92_a3;
const blue = 0x58_67_83;
const zinc = 0x7d_7e_82;

const ledge = (builder, w, y) => {
    builder.box(builder.metal, 0x90_96_99, 0, y, 0.163, w + 0.198, 0.116, 0.382);
};

const flats = (builder, w, rows, k) => {
    const n = Math.max(Math.round(w / 3.743), 1);
    const {box, metal, matte} = builder;
    const top = base + rows * h;
    const step = w / n;
    const broad = w > 19;
    const high = rows > 6;
    const brick = [0xbf_73_52, red, 0xb8_5f_4b, 0xc9_79_57];

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * step;
        const ix = (i + 2 * k) % 9;
        const lodge = broad && (ix === 0 || ix === 3 || ix === 8 || i === n - 1);
        const inset = ix === 4 || ix === 5;

        let tone;

        if (high) {
            if (inset) {
                tone = honey;
            } else if (ix === 1) {
                tone = white;
            } else {
                tone = ix === 7 ? cream : brick[i % 4];
            }
        } else {
            tone = ix % 4 === 0 ? red : apricot;
        }

        const seed = 0.115 + i * 0.97 + k * 2.844;
        let depth;

        if (lodge) {
            depth = 0.762;
        } else {
            depth = inset ? 0.021 : 0.222;
        }

        const bands = high && k === 8 && x < 3;

        for (const [start, count, color] of high
            ? [
                  [0, 2, red],
                  [2, 5, bands ? cream : tone],
                  [7, 4, tone],
                  [11, 4, bands ? honey : tone],
                  [15, rows - 15, red],
              ]
            : [[0, rows, tone]]) {
            if (count < 1) {
                continue;
            }

            let length;

            if (lodge) {
                length = step - 0.232;
            } else if (!broad && n > 1 && i === 0) {
                length = 0;
            } else if (ix === 1) {
                length = 1.717;
            } else {
                length = ix === 2 ? 2.16 : 1.886;
            }

            buildElevation(builder, {
                w: step + 0.009,
                x,
                z: depth,
                rows: count,
                n: 1,
                h,
                base: base + h * start,
                tile: color === red || color === scarlet ? wallFinish.brick : wallFinish.whiteBrick,
                color: lodge ? scarlet : color,
                kind: lodge ? wallStyle.loggia : wallStyle.flat,
                width: Math.min(length, step - 0.243),
                height: 1.692,
                seed: seed + start * 0.059,
            });
        }

        if (!lodge && broad && ix !== 5) {
            builder.level(152);

            for (let j = 0; j < rows; j++) {
                if ((i * 3 + j * 7 + k * 17) % 11 > 1) {
                    continue;
                }

                buildCondenser(
                    builder,
                    x + (j % 2 ? -0.78 : 0.76),
                    base + h * (j + 0.094),
                    depth + 0.072,
                    j % 2 ? -1 : 1,
                );
            }

            builder.level();
        }

        for (const s of [-1, 1]) {
            box(
                matte,
                lodge ? red : tone,
                x + s * step * 0.498,
                base + rows * h * 0.5,
                depth * 0.472,
                0.058,
                rows * h,
                depth + 0.07,
            );
        }

        if (lodge || (broad && !inset && ix !== 1 && ix !== 2)) {
            builder.level(442);

            for (let j = 0; j < rows; j++) {
                const color = j === 0 || j === rows - 1 || lodge || j % 3 === 0 ? scarlet : cream;
                const rise = lodge ? 0.551 : 0.174;
                box(matte, color, x, base + h * j + rise * 0.5, depth + 0.044, step, rise, 0.104);
            }

            builder.level();
        }

        if (inset || ix === 1) {
            box(
                metal,
                0xe6_e1_d6,
                x + step * 0.5,
                base + rows * h * 0.5,
                depth + 0.083,
                0.066,
                rows * h,
                0.077,
            );
        }
    }

    for (const y of [base + 0.11, top - 0.027]) {
        ledge(builder, w, y);
    }

    box(matte, high ? red : apricot, 0, top + 0.318, 0.081, w, 0.871, 0.249);
    ledge(builder, w, top + 0.761);
};

const vestaPanel = (builder, x, y, z, w) => {
    const {box, metal} = builder;
    box(metal, 0xbd_23_27, x - w * 0.433, y, z, w * 0.067, w * 0.124, 0.132);
    box(metal, 0xe0_2e_25, x - w * 0.391, y + w * 0.031, z, w * 0.092, w * 0.063, 0.132);
    box(metal, 0x1f_53_97, x - w * 0.367, y - w * 0.022, z, w * 0.039, w * 0.073, 0.149);

    buildChannelLetters(
        builder,
        'ВЕСТА',
        x + w * 0.069,
        y + w * 0.018,
        z,
        w * 0.724,
        w * 0.121,
        0x21_70_cc,
        0x1b_47_78,
        0.093,
    );

    buildChannelLetters(
        builder,
        'ТОРГОВАЯ ГАЛЕРЕЯ',
        x + w * 0.072,
        y - w * 0.087,
        z,
        w * 0.728,
        w * 0.046,
        white,
        black,
        0.049,
    );
};

const lineShop = (builder, x, w, y, key, door, id) => {
    const {box, metal} = builder;
    buildCladding(builder, x, 0.15, w, y - 0.27, 5.91, wall, 1.103, 0.793, 0x3e_47_5c);
    const opening = w - 1.144;

    if (door) {
        buildShowcaseBay(
            builder,
            x,
            0.295,
            opening,
            y + 0.169,
            id,
            Math.round(opening / 1.26),
            Math.floor((opening / 1.26 - 2) * 0.5),
            edge,
            3.346,
            2,
        );

        buildStoop(builder, x, 0.382, 3.553, y + 0.168, 1, 0.161, 0.836);
    } else {
        buildCladding(
            builder,
            x,
            0.314,
            opening * 0.78,
            y + 0.831,
            3.942,
            0xc2_c0_c1,
            1.53,
            1.283,
            0x88_86_8b,
        );

        buildAirConditioner(builder, x + 0.33, 2.117, 0.488);
    }

    for (const s of [-1, 1]) {
        box(metal, blue, x + s * w * 0.475, 2.813, 0.243, 0.58, 5.899, 0.519);
    }

    box(metal, blue, x, 5.067, 0.208, w + 0.034, 1.856, 0.417);

    if (key === 'vita') {
        const c = x - w * 0.393;
        box(metal, 0x24_95_53, c, 5.013, 0.573, 1.058, 0.384, 0.113);
        box(metal, 0x24_95_53, c, 5.013, 0.573, 0.354, 1.077, 0.113);

        buildChannelLetters(
            builder,
            'АПТЕКА',
            x - w * 0.134,
            5.061,
            0.61,
            w * 0.312,
            0.51,
            white,
            black,
            0.086,
        );

        buildChannelLetters(
            builder,
            'ВИТА',
            x + w * 0.221,
            5.061,
            0.61,
            w * 0.273,
            0.574,
            0xff_84_2a,
            0x48_24_2b,
            0.107,
        );
    } else if (key === 'collect') {
        buildChannelLetters(
            builder,
            'Я Маркет',
            x,
            5.072,
            0.566,
            w * 0.672,
            0.523,
            white,
            black,
            0.074,
        );

        box(metal, 0xff_c1_24, x - w * 0.427, 5.072, 0.586, 0.822, 0.822, 0.118);
    } else {
        buildChainLetters(
            builder,
            key,
            x,
            5.139,
            0.548,
            w * 0.789,
            1.033,
            key === 'vkus' ? '50cd3a' : 'fff8f1',
        );
    }
};

const mayakovsky = (builder, w, y) => {
    const {box, metal, matte} = builder;

    const l = -w * 0.5,
        right = w * 0.5;

    buildCladding(builder, l + 6.254, 0.147, 12.508, y - 0.29, 4.914, 0xb2_87_4a, 0.809, 0.512);
    buildShowcaseBay(builder, l + 5.427, 0.333, 9.371, y + 0.141, 4, 8, 2, black, 3.147);

    buildChannelLetters(
        builder,
        'КОФЕЙНЯ',
        l + 3.243,
        4.131,
        0.524,
        3.716,
        0.414,
        black,
        white,
        0.057,
        1.478,
        false,
    );

    buildChannelLetters(
        builder,
        'МОРЕ ФРУКТОВ',
        l + 8.838,
        4.136,
        0.518,
        5.452,
        0.449,
        white,
        black,
        0.067,
    );

    for (const x of [l + 2.039, l + 5.164]) {
        builder.drum(matte, 0x46_39_37, x, y + 0.737, 2.371, 0.556, 0.08, 0.546, 14);
        box(metal, zinc, x, y + 0.289, 2.371, 0.196, 0.793, 0.172);

        for (const s of [-1, 1]) {
            const u = x + s * 0.746;
            box(matte, 0x7f_52_38, u, y + 0.414, 2.364, 0.426, 0.086, 0.491);
            box(matte, 0x90_61_3a, u + s * 0.196, y + 0.737, 2.364, 0.088, 0.532, 0.485);

            for (const sign of [-1, 1]) {
                box(metal, black, u + sign * 0.146, y + 0.166, 2.358, 0.049, 0.491, 0.472);
            }
        }

        builder.drum(matte, cream, x, y + 2.447, 2.311, 1.374, 0.397, 0.083, 9);
        builder.drum(metal, zinc, x, y + 1.516, 2.311, 0.038, 2.199, 0.035, 7);
    }

    const salon = l + 19.428;
    buildCladding(builder, salon, 0.218, 13.832, y - 0.341, 5.351, 0x42_34_3b, 0.773, 0.883);
    buildShowcaseBay(builder, salon, 0.357, 12.773, y + 0.116, 5, 11, 3, black, 3.354);

    buildChannelLetters(
        builder,
        'PURPLE',
        salon - 2.833,
        4.572,
        0.637,
        4.736,
        0.531,
        0xe4_52_9c,
        black,
        0.071,
    );

    buildChannelLetters(
        builder,
        'территория красоты',
        salon + 2.439,
        4.526,
        0.641,
        5.281,
        0.281,
        white,
        black,
        0.041,
    );

    for (const x of [salon - 2.127, salon + 2.647]) {
        box(metal, black, x, 3.426, 0.817, 5.338, 0.186, 1.169, 0, 0.371);

        for (const s of [-1, 1]) {
            builder.rod(
                metal,
                black,
                [x + s * 2.381, 3.791, 0.394],
                [x + s * 2.381, 3.207, 1.327],
                0.046,
            );
        }
    }

    const start = l + 26.344;
    buildCladding(builder, start + 3.233, 0.212, 6.459, y - 0.296, 5.942, 0x4b_55_65);
    buildCondensers(builder, start + 1.234, 0.384, 3.428, 2);
    buildCargoDoor(builder, start + 2.664, 0.293, 3.114, y + 0.086, 1.878, zinc, false);
    lineShop(builder, start + 10.98, 9.051, y - 0.188, 'vkus', false, 5);
    lineShop(builder, start + 19.806, 8.604, y - 0.316, 'chilled', true, 18);
    lineShop(builder, start + 28.667, 9.118, y - 0.405, 'vita', true, 2);

    const e = start + 33.224,
        u = (right + e) * 0.5;

    buildShowcaseBay(builder, u, 0.35, right - e - 0.227, y + 0.491, 16, 8, 3, edge, 3.306, 2);
    box(metal, blue, u, 4.911, 0.425, right - e + 0.472, 2.036, 1.074);
    buildChainLetters(builder, 'five', u, 4.94, 1.002, right - e - 0.937, 1.24, 'fffefa');
    buildEntryLights(builder, u, 3.913, 1.112, right - e - 0.741);

    for (const x of [e + 0.176, right - 0.126]) {
        box(metal, edge, x, 1.944, 0.838, 0.185, 4.456, 0.213);
    }

    box(matte, 0x72_6f_66, 0, 0.132, 0.086, w, 0.164, 0.186);
};

const lines = (builder, w, y) => {
    const keys = ['vita', 'chilled', 'collect', 'vkus', 'five', 'ozon'];
    const step = w / keys.length;

    for (const [i, key] of keys.entries()) {
        const x = (i + 0.5 - keys.length * 0.5) * step;
        lineShop(builder, x, step, y + 0.059 - x * 0.018, key, false, 6);

        if (i === 3) {
            builder.box(builder.metal, 0x37_66_96, x, 1.873, 1.103, 4.847, 0.133, 1.816, 0, 0.306);
        }
    }

    buildCondensers(builder, w * 0.411, 0.539, 3.68, 5, 1.255);
};

export const buildVestaGallery = (builder, building) => {
    const {box, metal, matte} = builder,
        rows = 16,
        top = base + rows * h;

    buildArcadeShell(builder, corners(building, builder.f), top, red, (k, w, y) => {
        flats(builder, w, rows, k);

        if (k === 3) {
            return;
        }

        if (k === 8) {
            mayakovsky(builder, w, y);
        } else if (k === 7) {
            buildCladding(builder, 0, 0.043, w, y - 0.851, 5.842, wall);
            box(metal, blue, 0, 4.916, 0.992, w + 1.146, 2.134, 2.143);
            vestaPanel(builder, 0, 5.069, 2.114, 7.039);
            buildShowcaseBay(builder, 0, 0.254, w - 0.324, 0.814, 16, 8, 3, blue, 3.116, 2);
            buildStoop(builder, 0, 0.428, w - 0.264, 0.814, 6, 0.17, 1.137, true);

            for (const x of [-3.817, 3.818]) {
                box(metal, edge, x, 2.056, 1.811, 0.182, 3.856, 0.203);
                box(matte, 0x58_61_6e, x, 0.148, 1.811, 0.413, 0.952, 0.432);
            }

            buildEntryLights(builder, 0, 3.862, 1.476, w - 0.488, 6);
        } else if (k === 6) {
            box(metal, blue, 0, 4.925, 0.765, w + 0.122, 2.129, 1.81);
            buildShowcaseBay(builder, 0, 0.306, w - 0.191, y + 0.411, 8, 6, -1, black, 3.641);

            buildChannelLetters(
                builder,
                'ТАБАК',
                -1.016,
                4.988,
                1.704,
                2.901,
                0.409,
                black,
                0x17_17_19,
                0.08,
                1.541,
                false,
            );

            buildChannelLetters(
                builder,
                'ЦВЕТЫ',
                1.748,
                4.982,
                1.718,
                2.234,
                0.348,
                0x28_b2_ab,
                black,
                0.07,
            );
        } else if (k === 4) {
            lines(builder, w, y);
        } else if (k === 9) {
            buildCladding(builder, 0, 0.072, w, y - 0.533, 5.837, 0x82_49_34);
            buildOfficeLights(builder, -2.16, 0.093, 4, y + 1.221, 1.263, 1.64, zinc);
            addAddressPlate(builder, 'Маяковского', '4', w * 0.36, 4.556, 0.174);
        } else {
            buildCladding(
                builder,
                0,
                0.063,
                w,
                y - 0.11,
                5.762,
                0xba_7a_55,
                1.638,
                1.113,
                0x8e_69_5c,
            );

            if (w > 12) {
                for (let i = 0; i < Math.floor(w / 9.493); i++) {
                    buildOfficeLights(
                        builder,
                        (i + 0.5) * 9.493 - w * 0.5,
                        0.144,
                        3,
                        y + 1.471,
                        1.567,
                        1.531,
                        white,
                    );
                }

                buildEntrance(builder, k === 2 ? -3.299 : 2.127, 0.174, y, {
                    color: 0xb7_71_54,
                    index: k === 2 ? 2 : 1,
                    door: 0x5b_3e_37,
                });
            }
        }
    });

    for (const [x, z] of [
        [-19.815, 13.809],
        [-18.1, -15.483],
        [14.056, -19.279],
    ]) {
        box(builder.concrete, 0xa2_76_5b, x, top + 0.981, z, 8.831, 2.361, 5.271);
        box(metal, zinc, x, top + 2.242, z, 9.389, 0.178, 5.755);
    }
};

export const buildLeninskaya11Garage = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), base + h * 5, cream, (k, w, y) => {
        if (k === 8) {
            return;
        }

        flats(builder, w, 5, k);

        if (k === 7) {
            buildCladding(
                builder,
                0,
                0.038,
                w,
                y - 0.693,
                5.825,
                0x36_39_4a,
                1.14,
                0.809,
                0x1f_25_2e,
            );

            buildCargoDoor(builder, 0, 0.291, 5.218, y + 0.013, 3.118, 0x21_25_31, false);
            buildEntryLights(builder, 0, y + 3.343, 0.321, 4.892);
        } else if (w > 8) {
            buildCladding(builder, 0, 0.035, w, y - 0.494, 5.895, 0x88_63_54);
            const n = Math.floor(w / 5.15);

            for (let i = 0; i < n; i++) {
                buildOfficeLights(
                    builder,
                    ((i + 0.5 - n * 0.5) * w) / n,
                    0.079,
                    2,
                    y + 1.154,
                    1.078,
                    1.765,
                    white,
                );
            }

            if (k === 5) {
                buildCargoDoor(
                    builder,
                    w * 0.5 - 5.347,
                    0.157,
                    4.216,
                    y + 0.053,
                    3.227,
                    0x64_41_33,
                );

                box(metal, 0x8f_74_55, w * 0.5 - 5.419, 3.281, 1.047, 6.354, 0.237, 2.518, 0.08);
            }
        }
    });
};
