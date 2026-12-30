import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildMallWall, buildSteelRail} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
    buildStoop,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

import {starCentreOutline} from './star-centre-plan.js';

const wood = 0x87_51_37;
const {PI} = Math;
const sand = 0xca_bd_a6;
const stone = 0xbc_b4_a7;
const sky = 0x5d_89_c2;
const ink = 0x2a_34_44;
const steel = 0xab_af_b2;
const cobalt = 0x25_46_78;
const tin = 0x8e_96_9c;
const azure = 0x30_67_a9;
const white = 0xf6_f3_eb;
const iron = 0x4d_52_5a;
const orange = 0xf1_5f_1a;
const berry = 0xab_28_5d;
const plum = 0xae_2c_51;
const red = 0xc4_2f_27;
const gold = 0xf0_b5_26;
const ice = 0xe6_e5_de;
const top = 23.962;
const base = 1.092;
const z = 23.533;

const starLogos = [
    ['В Х О Д', '253b55', 'ffffff'],
    ['Городская', '872835', 'fff8ed', 'БАЗА ЦВЕТОВ'],
    ['Арабеска', 'efe8e0', '825773', 'САЛОН ЦВЕТОВ', 'italic bold 96px Georgia'],
    ['Галерея', 'bd4c23', 'ffffff', 'СТРОЙ ДОМ'],
    ['I   Э   Т   А   Ж', 'ce5d29', 'fff5e3'],
    ['Mr. DOORS', 'c2cecc', '244068', 'АТЕЛЬЕ МЕБЕЛИ'],
    ['АТЕЛЬЕ', '102e53', 'f6f7ee', 'РЕМОНТ ОДЕЖДЫ'],
    ['ТВОЙ ДОМ', 'a73923', 'f8eee3', 'ТОРГОВАЯ ГАЛЕРЕЯ, ЦОКОЛЬНЫЙ ЭТАЖ'],
    ['ТАБАК', 'b7ada0', 'ac2b21'],
    ['ОПТИКА', 'b5b4b1', '302148'],
    ['ВИНЛАБ', 'aaa693', 'f9f8ee'],
    ['MOON', 'c2b9ae', 'ffffff'],
    ['КЛИНИКА', 'ecdcd8', 'a7321f', 'ЗДОРОВЬЕ'],
    ['СТОМАТОЛОГИЯ', 'f5ede6', '573b38'],
    ['ANREX', '447499', 'ffeded', 'МЕБЕЛЬНЫЙ САЛОН'],
    ['Мир лестниц', 'eccf9e', '685442'],
    ['ПЛАНЕТА РЕМОНТА', 'd63223', 'fffbfa'],
    ['ДИВАНЫ', 'afaaa1', '675232'],
    ['База цветов', '253758', 'dd3a1c', 'СВЕЖИЕ БУКЕТЫ'],
    ['ПАРИКМАХЕРСКАЯ', '6d2c21', 'eeeeee'],
];

const glazing = (builder, x, v, w, lo, hi, n = 5, rows = 3, seed = 0.273) => {
    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, v],
            [x + w * 0.5, v],
        ],
        lo,
        hi,
        {n, rows, seed, split: false, unit: n},
    );

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            cobalt,
            x + s * w * 0.5,
            (lo + hi) * 0.5,
            v,
            0.131,
            hi - lo + 0.057,
            0.176,
        );

        builder.box(builder.metal, ink, x, s === 1 ? hi : lo, v, w + 0.113, 0.098, 0.213);
    }

    for (let i = 1; i < n; i++) {
        builder.box(
            builder.metal,
            cobalt,
            x + w * (i / n - 0.5),
            (hi + lo) * 0.5,
            v + 0.024,
            0.081,
            hi - lo,
            0.077,
        );
    }

    for (let j = 1; j < rows; j++) {
        builder.box(
            builder.metal,
            cobalt,
            x,
            lo + ((hi - lo) * j) / rows,
            v + 0.026,
            w,
            0.081,
            0.088,
        );
    }
};

// depth behind the blue blades stays visible from an oblique view down the street
const levels = (builder, x, v, w, y, n, tone, first = n) => {
    const step = (top - y) / n,
        unit = Math.max(2, Math.round(w / 5.38));

    const {box, metal, matte} = builder;
    box(matte, 0x22_29_37, x, (y + top) * 0.5, v - 0.372, w, top - y, 0.252);

    for (let i = 0; i < n; i++) {
        const lo = y + step * i;

        const h = step * 0.685,
            tint = i < first ? tone : sky;

        box(metal, tint, x, lo + (step + h) * 0.5, v, w, step - h, 0.174);

        for (let k = 1; k < unit; k++) {
            box(
                metal,
                0x42_52_6a,
                x + w * (k / unit - 0.5),
                lo + h * 0.5,
                v - 0.166,
                0.149,
                h,
                0.157,
            );
        }

        for (let j = 0; j < 7; j++) {
            box(
                metal,
                j % 2 === 0 ? 0x2c_48_73 : 0x27_3c_62,
                x,
                lo + (h * (j + 0.5)) / 7,
                v - 0.012,
                w + 0.021,
                0.124,
                0.197,
                0,
                0.276,
            );
        }

        builder.level(331);

        for (let k = 1; k <= unit * 4; k++) {
            box(
                metal,
                tint === sand ? 0x81_7d_76 : 0x39_5b_83,
                x + w * (k / (unit * 4) - 0.5),
                lo + (step + h) * 0.5,
                v + 0.083,
                0.021,
                step - h,
                0.027,
            );
        }

        for (let j = 0; j < unit; j++) {
            if ((j + 3 * i) % 3 === 0) {
                box(
                    builder.lamp,
                    builder.light(0xff_e6_c6, 0.711),
                    x + w * ((j + 0.42) / unit - 0.5),
                    lo + h - 0.292,
                    v - 0.222,
                    1.914,
                    0.049,
                    0.043,
                );
            }
        }

        builder.level();
    }
};

const furniture = (builder, index, x, w, lo, hi, v) => {
    const material = builder.graphic('star-exhibits', 1536, 1024, (ctx, canvasWidth, h) =>
        ctx.drawImage(builder.w.furniture, 0, 0, canvasWidth, h),
    );

    const left = x - w * 0.5,
        right = x + w * 0.5;

    const a = ((index % 4) + 0.009) * 0.25,
        b = 1 - (Math.floor(index / 4) + 0.011) * 0.25;

    const row = (y, t) => [
        [left, y, v, a, t],
        [right, y, v, a + 0.245, t],
    ];

    builder.skin(material, 0xf5_eb_df, [row(lo, b - 0.244), row(hi, b)]);

    for (let i = 0; i <= 4; i++) {
        builder.box(
            builder.metal,
            cobalt,
            left + w * i * 0.25,
            (hi + lo) * 0.5,
            v + 0.067,
            0.099,
            hi - lo,
            0.127,
        );
    }

    for (const y of [lo, lo + (hi - lo) * 0.633, hi]) {
        builder.box(builder.metal, ink, x, y, v + 0.061, w, 0.091, 0.153);
    }
};

const parkingWing = (builder, show) => {
    builder.box(builder.metal, sand, -50.412, 2.067, z - 0.187, 30.689, 5.218, 0.324);
    levels(builder, -57.462, z + 0.104, 16.532, 4.797, 6, sand);
    levels(builder, -44.409, z - 0.063, 9.592, 4.797, 6, sky);
    buildCladding(builder, -37.381, z + 0.123, 4.471, 4.731, top, sand, 1.484, 1.079);

    for (let j = 0; j < 6; j++) {
        glazing(
            builder,
            -37.334,
            z + 0.216,
            2.211,
            5.443 + j * 3.188,
            6.884 + j * 3.188,
            2,
            1,
            0.43 + j,
        );
    }

    buildShopBay(builder, -57.348, z + 0.062, 16.524, 0.617, 2.417, {
        n: 11,
        id: 0,
        door: 9,
        frame: azure,
        sill: 0.114,
    });

    for (let j = 0; j < 27; j++) {
        builder.box(
            builder.metal,
            iron,
            -65.449 + j * 0.619,
            3.951,
            z + 0.041,
            0.047,
            1.179,
            0.092,
        );
    }

    builder.box(builder.metal, iron, -57.429, 3.211, z + 0.124, 16.477, 0.098, 0.288);

    buildChannelLetters(
        builder,
        'АВТОМОЙКА',
        -61.811,
        3.971,
        z + 0.172,
        6.981,
        0.567,
        red,
        0x48_1e_19,
        0.188,
    );

    buildChannelLetters(
        builder,
        'КАФЕ ВЕЛЬВЕТ',
        -51.793,
        3.983,
        z + 0.178,
        4.741,
        0.481,
        gold,
        iron,
        0.147,
    );

    builder.pose(-49.793, 0, z + 0.118, 0, () => {
        builder.box(builder.metal, ink, 0, 2.856, 0.461, 2.576, 0.191, 1.147);

        for (const s of [-1, 1]) {
            builder.box(builder.metal, ink, 1.194 * s, 1.475, 0.827, 0.076, 2.939, 0.077);
        }

        for (let j = 0; j < 24; j++) {
            const x = (j % 2 ? 1.196 : -1.196) + Math.sin(j * 2.7) * 0.127;

            builder.orb(
                builder.matte,
                j % 4 ? 0xf0_de_db : 0x8c_64_71,
                x,
                0.228 + j * 0.106,
                0.887,
                0.171,
                0.171,
                0.173,
                6,
            );
        }
    });

    buildShopBay(builder, -44.294, z + 0.083, 8.398, 0.559, 2.564, {
        n: 8,
        id: 8,
        door: 3,
        leaves: 2,
        frame: cobalt,
        sill: 0.095,
    });

    show(18, -43.719, 4.058, z + 0.181, 8.213, 1.103);
    show(0, -45.006, 2.923, z + 0.258, 3.381, 0.815);

    for (const x of [-47.236, -42.434]) {
        buildShowcase(builder, 15, x, 1.748, z + 0.186, 1.037, 1.438);
    }

    buildStoop(builder, -40.612, z + 0.124, 4.046, 0.552, 4, 0.151, 0.702);

    buildShopBay(builder, -37.33, z + 0.071, 2.054, 0.155, 2.711, {
        n: 2,
        id: 2,
        sill: 0.117,
        door: 1,
        frame: cobalt,
    });

    for (const x of [-35.981, -48.837]) {
        builder.orb(builder.lamp, builder.light(orange), x, 3.559, z + 0.259, 0.389, 0.39, 0.166);
    }

    buildEntryLights(builder, -48.581, 3.143, z + 0.293, 9.63, 4);
};

const furnitureHall = (builder, show) => {
    const w = 40.248;
    const cx = -15.029;
    buildCladding(builder, cx, z - 0.063, w, -0.561, 9.621, sand, 1.126, 1.21);
    levels(builder, cx, z - 0.011, w, 9.621, 4, sand);

    for (let j = 0; j < 6; j++) {
        const x = -35.153 + ((j + 0.5) * w) / 6;
        const v = z + 0.035;
        const span = w / 6 - 1.026;
        glazing(builder, x, v, span, 1.134, 5.614, 5, 3, j * 0.149 + 0.13);
        furniture(builder, [0, 1, 2, 3, 5, 6][j], x, span, 5.628, 8.746, v + 0.059);

        if (j < 4) {
            builder.box(builder.metal, azure, x, 5.164, v + 0.078, span, 0.891, 0.097);
        }

        if (j === 2) {
            show(2, x, 4.651, v + 0.209, span, 1.051);
        }

        if (j === 5) {
            builder.box(builder.metal, 0x98_44_22, x, 3.169, v + 0.072, span, 4.217, 0.131);
            show(3, x - 0.381, 4.727, v + 0.216, span - 0.765, 1.114);

            for (let k = 0; k < 6; k++) {
                builder.box(
                    builder.metal,
                    k % 2 ? 0xb1_43_21 : 0xf4_93_25,
                    x + (k - 2.5) * 0.833,
                    2.614,
                    v + 0.143,
                    0.796,
                    2.975,
                    0.073,
                );
            }

            buildShopBay(builder, x + 0.547, v + 0.182, 2.387, base, 2.593, {
                n: 2,
                door: 0,
                id: 24,
                frame: azure,
            });
        }
    }

    buildCladding(builder, 14.652, z + 0.149, 19.132, -0.537, 9.629, sky, 1.411, 1.27);
    levels(builder, 14.652, z + 0.181, 19.141, 9.626, 4, sky);
    builder.box(builder.metal, sand, 14.65, 5.573, z + 0.241, 19.19, 1.64, 0.211);
    builder.box(builder.metal, sand, 14.675, 0.31, z + 0.259, 19.179, 1.741, 0.187);
    glazing(builder, 14.672, z + 0.211, 16.071, 5.773, 8.803, 12, 3, 0.41);
    show(5, 19.453, 7.248, z + 0.303, 6.231, 2.884, 0.056);

    for (let j = 0; j < 3; j++) {
        const x = 8.034 + 6.524 * j;
        glazing(builder, x, z + 0.227, 5.739, 1.13, 4.784, 4, 3, j * 0.461);

        if (j === 0) {
            builder.box(builder.metal, orange, x, 3.041, z + 0.324, 5.691, 3.787, 0.082);
            show(4, x, 4.288, z + 0.417, 5.753, 1.159, 0.062);

            buildShopBay(builder, x + 0.446, z + 0.394, 2.881, base, 2.519, {
                n: 3,
                door: 0,
                leaves: 2,
                frame: ink,
                id: 6,
                sill: 0.094,
            });
        }
    }
};

const starEntrance = (builder, show) => {
    const {box, metal, matte} = builder;
    buildCladding(builder, 39.178, z - 0.041, 29.921, -0.572, 9.606, sand, 1.012, 1.017);
    levels(builder, 40.93, z + 0.063, 26.463, 9.604, 4, sand, 3);
    buildCladding(builder, 25.923, z + 0.108, 3.664, 9.624, top, sky, 1.19, 1.138);

    for (let i = 0; i < 4; i++) {
        glazing(
            builder,
            25.913,
            z + 0.208,
            1.813,
            10.06 + 3.46 * i,
            11.741 + 3.46 * i,
            2,
            1,
            i * 0.81,
        );
    }

    for (let i = 0; i < 42; i++) {
        box(metal, 0x64_5f_56, 24.34 + i * 0.716, 8.981, z + 0.07, 0.056, 1.122, 0.094);
    }

    for (let i = 0; i < 5; i++) {
        const x = 27.429 + 5.921 * i;
        furniture(builder, [9, 7, 8, 11, 12][i], x, 5.021, 5.443, 8.373, z + 0.083);

        if (i === 3) {
            continue;
        }

        glazing(builder, x, z + 0.174, 5.027, 1.173, 5.266, 4, 3, i * 0.673 + 0.22);

        if (i === 0 || i === 1) {
            show(i === 0 ? 6 : 7, x - 0.349, 3.019, z + 0.273, 4.173, 3.668, 0.056);

            buildShopBay(builder, x + 1.684, z + 0.327, 1.184, base, 2.638, {
                n: 1,
                id: 29,
                door: 0,
                sill: 0.07,
                frame: cobalt,
            });
        }
    }

    buildChannelLetters(
        builder,
        'OZON',
        33.728,
        8.995,
        z + 0.186,
        3.417,
        0.476,
        white,
        berry,
        0.148,
        1.15,
    );

    buildChannelLetters(
        builder,
        'ДИКСИ',
        33.063,
        5.043,
        z + 0.277,
        4.383,
        0.714,
        orange,
        0x78_2d_16,
        0.144,
    );

    buildChannelLetters(builder, 'WB', 26.151, 5.227, z + 0.281, 1.223, 0.397, white, berry, 0.086);
    box(metal, berry, 26.161, 5.193, z + 0.192, 1.56, 0.711, 0.157);

    buildChannelLetters(
        builder,
        'САДОВОД',
        43.722,
        8.961,
        z + 0.154,
        4.916,
        0.62,
        0x4a_9f_49,
        0x23_44_22,
        0.122,
    );

    buildChannelLetters(
        builder,
        'ЧАЙХАНА АЗИЯ',
        50.19,
        8.952,
        z + 0.157,
        7.166,
        0.578,
        0x44_84_57,
        0x2a_38_2d,
        0.123,
    );

    const x = 45.142;
    box(matte, 0x26_2b_30, x, 3.035, z + 0.094, 5.87, 4.249, 0.14);

    buildShopBay(builder, x, z + 0.164, 5.047, base, 3.077, {
        n: 5,
        id: 16,
        door: 1,
        leaves: 2,
        frame: cobalt,
        sill: 0.183,
    });

    for (const s of [-1, 1]) {
        box(metal, sand, x + 2.898 * s, 3.036, z + 0.667, 0.664, 3.993, 1.355);
    }

    box(metal, 0xb7_bd_c1, 49.29, 5.188, z + 0.761, 14.427, 1.333, 1.769);
    box(metal, iron, 49.287, 4.526, z + 0.747, 14.512, 0.073, 1.833);

    buildChannelLetters(
        builder,
        'МАГНИТ',
        44.312,
        5.191,
        z + 1.651,
        3.986,
        0.549,
        plum,
        0x69_1b_3a,
        0.119,
    );

    box(metal, plum, 46.881, 5.179, z + 1.718, 0.853, 0.796, 0.168);
    buildChannelLetters(builder, 'М', 46.881, 5.189, z + 1.809, 0.586, 0.513, white, plum, 0.086);

    buildChannelLetters(
        builder,
        'КОСМЕТИК',
        49.812,
        5.169,
        z + 1.653,
        4.551,
        0.538,
        plum,
        0x63_1c_31,
        0.113,
    );

    show(8, 54.079, 5.179, z + 1.735, 2.993, 0.953, 0.064);
    buildEntryLights(builder, x, 4.434, z + 1.297, 4.629, 3);
    const width = 61.308;
    box(builder.concrete, 0x76_76_76, 4.817 + width * 0.5, 0.249, 24.776, width, 1.686, 2.878);
    box(metal, steel, 4.817 + width * 0.5, 1.084, 24.959, width, 0.089, 2.643);
    buildStoop(builder, 44.218, 25.643, 6.422, base, 7, 0.16, 0.717, false);

    for (const [a, b] of [
        [4.943, 40.971],
        [47.411, 65.824],
    ]) {
        buildSteelRail(builder, a, 26.177, b, 26.177, base);
    }

    buildSteelRail(builder, 40.971, 26.226, 40.971, 28.435, base, 0.081);
    buildSteelRail(builder, 47.411, 26.226, 47.411, 28.435, base, 0.081);

    builder.rod(
        builder.concrete,
        tin,
        [-3.468, -0.163, 24.947],
        [4.83, base - 0.157, 24.947],
        0.291,
        2.679,
    );

    buildSteelRail(builder, -3.491, 26.196, 4.981, 26.196, 0.036, base);
    buildCladding(builder, 57.247, z + 0.163, 6.261, -0.589, top, sand, 1.182, 1.063);
    buildCladding(builder, 63.051, z + 0.203, 5.388, -0.533, top, sky, 1.104, 0.879);

    for (let i = 0; i < 4; i++) {
        const y = 10.486 + 3.482 * i;
        glazing(builder, 57.5, z + 0.251, 1.331, y, y + 1.671, 1, 1);
        glazing(builder, 62.931, z + 0.298, 3.351, y, y + 1.696, 3, 1);
    }

    for (const [index, u, y, w, h] of [
        [10, 57.514, 13.43, 5.66, 1.381],
        [11, 57.421, 16.801, 4.669, 1.028],
        [14, 63.148, 14.313, 4.658, 1.392],
        [15, 63.044, 18.963, 4.825, 1.103],
        [16, 57.531, 19.201, 5.58, 0.963],
    ]) {
        show(index, u, y, z + 0.414, w, h);
    }

    buildChannelLetters(
        builder,
        'СТОЛПЛИТ',
        57.381,
        21.766,
        z + 0.394,
        4.814,
        0.538,
        0xb5_b2_5e,
        ink,
        0.12,
    );

    for (const starEntranceX of [57.681, 63.096]) {
        glazing(builder, starEntranceX, z + 0.311, 4.481, 1.136, 4.62, 4, 3, 0.439 + starEntranceX);
    }

    furniture(builder, 13, 63.112, 4.749, 5.817, 9.966, z + 0.294);
    show(9, 57.732, 5.128, z + 0.551, 4.948, 0.912);
    show(13, 63.023, 5.111, z + 0.548, 5.502, 1.116);
    addAddressPlate(builder, 'проспект Космонавтов', '47/16', 65.078, 3.685, z + 0.573);

    // raised names are supported on the roof, with gaps under the letters
    for (const [title, starEntranceX, w, tint] of [
        ['ДИКСИ', 14.566, 10.171, orange],
        ['ДОМ МЕБЕЛИ', 41.109, 21.614, 0xd9_47_22],
        ['ЗВЁЗДНЫЙ', 60.147, 10.845, cobalt],
    ]) {
        for (let i = -2; i <= 2; i++) {
            box(metal, iron, starEntranceX + w * 0.201 * i, 24.276, z - 0.76, 0.085, 1.864, 0.111);
        }

        buildChannelLetters(
            builder,
            title,
            starEntranceX,
            24.862,
            z - 0.481,
            w,
            1.338,
            tint,
            iron,
            0.221,
            1.767,
        );
    }
};

const clinic = (builder, show) => {
    const {box} = builder;
    buildCladding(builder, 0, -0.071, 28.861, -0.537, top, sky, 1.239, 1.086);
    buildCladding(builder, -7.449, 0.061, 14.117, 5.688, top, sand, 1.241, 1.093);

    for (let i = 0; i < 4; i++) {
        const y = 11.138 + i * 3.329;

        for (let j = 0; j < 9; j++) {
            const x = -12.837 + j * 3.179;
            glazing(builder, x, 0.139, 1.472, y, y + 1.543, 2, 1, i * 0.36 + j * 0.23);
        }
    }

    for (let i = 0; i < 2; i++) {
        furniture(builder, [4, 5][i], -10.912 + i * 6.717, 5.647, 5.895, 9.828, 0.133);
    }

    buildChannelLetters(
        builder,
        'ЧАЙХАНА АЗИЯ',
        -7.28,
        10.496,
        0.201,
        8.311,
        0.679,
        0x36_77_57,
        ink,
        0.14,
    );

    show(12, -11.996, 5.063, 0.319, 4.368, 1.184);
    show(13, -6.137, 5.07, 0.317, 7.067, 1.176);

    for (const x of [-10.932, -2.919, 3.814, 9.497]) {
        buildShopBay(builder, x, 0.174, 4.363, base, 3.351, {
            n: 4,
            door: x === -2.919 ? 1 : -1,
            id: 25,
            leaves: 2,
            frame: cobalt,
            sill: 0.214,
        });
    }

    box(builder.concrete, 0x82_80_77, -1.842, 0.294, 1.605, 25.233, 1.643, 3.166);

    for (const [x, u] of [
        [-14.418, -6.126],
        [-1.701, 10.739],
    ]) {
        buildSteelRail(builder, x, 3.096, u, 3.096, base);
    }

    buildStoop(builder, -3.931, 2.448, 4.582, base, 7, 0.164, 0.646, true);
    buildEntryLights(builder, -4.071, 4.321, 0.672, 6.178, 4);
};

const serviceYard = builder => {
    const {box, metal} = builder;

    const rear = [
        starCentreOutline[9],
        ...starCentreOutline.slice(10),
        ...starCentreOutline.slice(0, 7),
    ];

    const ring = [[-65.69, -12.666], [37.602, -12.657], ...starCentreOutline.slice(1, 9)];
    buildGlassRoof(builder, ring, top, 0.121, steel, 0x83_84_84);

    const offices = [
        [-35.017, -23.517],
        [-6.93, -23.518],
        [-6.94, -18.111],
        [19.329, -18.091],
        [19.282, -15.683],
        [24.567, -15.663],
        [24.528, -11.34],
        [-35.007, -11.34],
    ];

    buildGlassRoof(builder, offices, 8.031, 0.163, tin, 0x7f_7c_74);

    buildMallWall(builder, ring[1], ring[0], w => {
        buildCladding(builder, 0, 0, w, -0.524, 10.511, sand, 1.477, 1.163);

        for (const [x, size] of [
            [-37.7, 23.575],
            [-5.336, 25.67],
            [34, 33.695],
        ]) {
            levels(builder, x, 0, size, 10.011, 4, sand);
        }

        for (const x of [-20.721, 12.319]) {
            buildCladding(builder, x, 0.2, 9.924, 9.996, top, sand, 1.248, 1.221);

            for (let j = 0; j < 4; j++) {
                glazing(builder, x, 0.252, 1.21, 11.441 + j * 3.344, 12.534 + j * 3.344, 1, 1);
            }
        }

        for (let j = 0; j < 6; j++) {
            const x = -24.774 + j * 4.477;

            if (j % 2 === 0) {
                buildAirConditioner(builder, x, 9.278, 0.113);
            }
        }
    });

    for (let i = 1; i < rear.length; i++) {
        buildMallWall(builder, rear[i], rear[i - 1], w => {
            const garage = i >= 8;
            buildCladding(builder, 0, 0.068, w, -0.714, garage ? top : 8.008, sand, 1.821, 1.013);

            if (garage && w > 4.5) {
                levels(builder, 0, 0.174, w, 10.008, 4, sand);
            }

            if (w < 6.324) {
                return;
            }

            const n = Math.floor(w / 4.362);

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);
                glazing(builder, x, 0.139, 1.957, 4.712, 6.626, 2, 1, x * 0.12);

                if (j % 3 === 0) {
                    buildCargoDoor(builder, x, 0.199, 3.156, 0.128, 3.116, iron, i < 7);
                }

                if (j % 2 === 1) {
                    buildAirConditioner(builder, x, 3.56, 0.221);
                }
            }
        });
    }

    builder.pose(-65.726, 0, 5.441, PI * 0.5, () => {
        buildCladding(builder, 0, -0.081, 36.307, -0.773, top, sand, 1.384, 1.189);

        for (const x of [-11.739, 12.616]) {
            levels(builder, x, 0.064, 11.272, 4.783, 6, sand);
        }

        for (const x of [7.174, 12.019]) {
            buildCargoDoor(builder, x, 0.163, 4.517, 0.037, 3.157, ink, false);
        }

        for (const x of [6.943, 11.725]) {
            builder.orb(builder.metal, red, x, 3.691, 0.133, 0.366, 0.366, 0.082, 21);
            box(metal, white, x, 3.691, 0.223, 0.519, 0.096, 0.038);
        }
    });

    box(metal, sand, 30.612, 23.936, -8.836, 5.868, 4.128, 7.334);
    box(metal, tin, 30.612, 26.039, -8.836, 6.116, 0.18, 7.533);

    for (let i = 0; i < 5; i++) {
        box(metal, tin, 21.434 * i - 42.318, 24.481, 5, 4.206, 1.113, 3.62);
    }
};

export const buildStarCentre = builder => {
    const show = buildStoreStrips(builder, 'star-gallery', starLogos);
    serviceYard(builder);
    parkingWing(builder, show);
    furnitureHall(builder, show);
    starEntrance(builder, show);
    builder.pose(65.732, 0, 9.135, -PI * 0.5, () => clinic(builder, show));
};

export const buildKosmonavtov43BOffice = (builder, building) => {
    const ring = [
        [5.35, -9.01],
        [9.06, -3.41],
        [9.18, 5.91],
        [7.14, 9.01],
        [-7.61, 9.01],
        [-9.18, 6.03],
        [-8.98, -4.22],
        [-5.48, -8.85],
    ];

    for (let i = 0; i < ring.length; i++) {
        buildMallWall(builder, ring[(i + 1) % ring.length], ring[i], w => {
            let n;

            if (w >= 13) {
                n = 5;
            } else if (w >= 8) {
                n = 3;
            } else {
                n = w > 5.3 ? 2 : 1;
            }

            const step = w / n;

            buildCladding(
                builder,
                0,
                0,
                w,
                -0.473,
                11.337,
                i === 2 || i === 4 ? 0x92_9d_a9 : 0xb6_b8_bf,
                1.135,
                0.967,
            );

            for (let j = 0; j < n; j++) {
                const x = step * (j + 0.5 - n * 0.5);
                const burgundy = i === 3 && (j === 1 || j === 3);

                if (burgundy) {
                    builder.box(builder.metal, 0xa1_26_2d, x, 6.848, 0.102, 1.582, 6.958, 0.113);
                    continue;
                }

                for (const y of [0.643, 4.963, 8.615]) {
                    if (i === 1 && j === 1 && y < 1) {
                        continue;
                    }

                    const width = y < 1 ? step - 0.243 : Math.min(step - 0.492, 2.123);

                    glazing(
                        builder,
                        x,
                        0.087,
                        width,
                        y,
                        y + (y < 1 ? 2.585 : 1.757),
                        2,
                        2,
                        x * 0.241,
                    );
                }

                builder.box(
                    builder.metal,
                    iron,
                    x + step * 0.5,
                    5.622,
                    0.043,
                    0.039,
                    11.179,
                    0.053,
                );
            }

            if (i !== 1) {
                return;
            }

            builder.box(builder.metal, iron, 0.954, 1.718, 0.272, 3.686, 3.648, 0.682);

            buildShopBay(builder, 0.937, 0.582, 3.522, 0.369, 3.01, {
                n: 4,
                door: 1,
                leaves: 2,
                id: 6,
                sill: 0.169,
                frame: ink,
            });

            builder.box(builder.metal, steel, 0.933, 4.072, 1.189, 5.619, 1.15, 2.44);

            for (let j = -2; j <= 2; j++) {
                builder.box(
                    builder.metal,
                    tin,
                    0.933 + j * 1.118,
                    4.074,
                    2.411,
                    0.024,
                    1.143,
                    0.044,
                );
            }

            buildEntryLights(builder, 0.883, 3.459, 1.932, 3.791, 3);
            buildStoop(builder, 0.908, 0.698, 3.63, 0.357, 3, 0.143, 0.837);
            addAddressPlate(builder, building.street, '43Б', -2.389, 3.154, 0.159);
        });
    }

    buildGlassRoof(builder, ring, 11.384, 0.166, tin, 0x69_6b_6b);
};

export const buildKosmonavtovGreenShopRow = builder => {
    const {box, metal, matte} = builder;

    const mall = [
        [-7.18, -13.45],
        [-6.24, -8.93],
        [-11.27, -7.95],
        [-8.07, 8],
        [17.72, 8.01],
        [17.67, 13.45],
        [-12.7, 13.45],
        [-17.72, -11.35],
    ];

    buildGlassRoof(builder, mall, 4.081, 0.18, 0x33_6a_55, 0x57_59_55);

    const show = buildStoreStrips(builder, 'green-corner', [
        ['МЯСНОЙ ДОМ', '1f4a38', 'fdf3dd'],
        ['ОВОЩИ • ФРУКТЫ', '1e4a39', 'faf8e8'],
        ['КАФЕ • ПЕКАРНЯ', '214637', 'f7e6c6'],
        ['РАЗЛИВНОЕ', '19763e', 'fceccc'],
        ['ТАБАК', '288147', 'b93024'],
        ['ДОСТАВКА ЕДЫ', '262425', 'f3f2ea', 'ЕДА НА УГЛЯХ'],
        ['АЛАДДИН', '277e43', 'f5ad25', 'КУХНЯ НА УГЛЯХ'],
    ]);

    for (let i = 0; i < mall.length; i++) {
        buildMallWall(builder, mall[(i + 1) % mall.length], mall[i], w => {
            const tint = i < 5 ? 0x23_59_43 : 0x23_81_49;
            buildCladding(builder, 0, 0.012, w, -0.424, 4.012, 0xb7_bb_b4, 1.149, 0.851);
            box(metal, tint, 0, 3.393, 0.143, w + 0.191, 1.038, 0.392);

            for (const s of [-1, 1]) {
                box(metal, 0x7d_9e_91, 0, 3.396 + s * 0.295, 0.348, w, 0.064, 0.043);
            }

            if (i === 6 || i === 3 || i === 7 || i === 2) {
                let n;

                if (i === 6) {
                    n = 4;
                } else if (i === 7) {
                    n = 2;
                } else {
                    n = i === 2 ? 3 : 4;
                }

                for (let j = 0; j < n; j++) {
                    const x = w * ((j + 0.5) / n - 0.5);

                    let selectedId;

                    if (i === 2) {
                        selectedId = 18;
                    } else {
                        selectedId = j % 2 ? 3 : 0;
                    }

                    buildShopBay(builder, x, 0.063, w / n - 0.174, 0.116, 2.739, {
                        n: 5,
                        id: selectedId,
                        door: j === 1 || j === 3 ? 1 : -1,
                        frame: ink,
                        sill: 0.158,
                    });

                    let brand;

                    if (i === 7) {
                        brand = j === 0 ? 4 : 3;
                    } else if (i === 6) {
                        brand = j === 2 ? 5 : 6;
                    } else {
                        brand = [1, 0, 2, 1][j];
                    }

                    show(brand, x, 3.419, 0.396, w / n - 0.351, 0.632, 0.039);
                }
            }

            if (i !== 6) {
                return;
            }

            box(metal, ice, 0, 2.936, 2.011, 18.632, 0.121, 4.193, 0, 0.084);

            for (let loopIndex = 0; loopIndex < 8; loopIndex++) {
                const x = (loopIndex - 3.5) * 2.437;
                box(metal, wood, x, 1.373, 4.04, 0.134, 2.797, 0.139);

                if (loopIndex === 7) {
                    continue;
                }

                box(metal, wood, x + 1.219, 0.944, 4.035, 2.442, 0.101, 0.117);

                for (const s of [-1, 1]) {
                    builder.rod(
                        metal,
                        wood,
                        [x, 0.063 + (s + 1) * 0.435, 4.061],
                        [x + 2.436, 0.063 + (1 - s) * 0.435, 4.061],
                        0.065,
                        0.069,
                    );
                }

                box(matte, 0x79_41_33, x + 1.214, 0.824, 2.27, 1.256, 0.112, 1.041);
                box(metal, iron, x + 1.214, 0.431, 2.27, 0.152, 0.817, 0.144);
                builder.orb(matte, 0x47_70_2e, x + 1.161, 2.324, 3.969, 0.297, 0.318, 0.286, 8);

                if (loopIndex % 2 === 0) {
                    builder.orb(matte, 0xc3_36_37, x + 1.292, 2.309, 4.133, 0.118, 0.116, 0.135, 7);
                }
            }

            buildEntryLights(builder, 0, 2.522, 2.662, 17.146, 7);
        });
    }
};

export const buildStalingradskoyBitvy18 = builder => {
    const {box, metal, matte} = builder;

    for (const [x, w, innerZ, d] of [
        [0, 45.149, -0.166, 14.467],
        [0, 19.86, 8.417, 4.426],
        [0, 12.979, -8.566, 4.12],
    ]) {
        box(matte, stone, x, 2.317, innerZ, w, 5.916, d);
        box(metal, iron, x, 5.338, innerZ, w + 0.284, 0.143, d + 0.294);
        box(metal, tin, x, 5.367, innerZ, w - 0.129, 0.155, d - 0.121);
    }

    for (const s of [-1, 1]) {
        buildElevation(builder, {
            w: 12.548,
            x: 16.308 * s,
            z: 7.131,
            n: 4,
            width: 1.173,
            height: 0.737,
            base: -0.587,
            h: 5.742,
            rows: 1,
            color: 0xbb_ba_b2,
            tile: wallFinish.tile,
            kind: wallStyle.flat,
        });

        buildElevation(builder, {
            w: 7.18,
            x: 6.277 * s,
            z: 10.705,
            n: 2,
            width: 1.124,
            height: 1.296,
            base: 0,
            h: 5.338,
            rows: 1,
            color: 0xb7_ba_b6,
            tile: wallFinish.tile,
        });

        box(matte, 0xaa_a9_a1, s * 2.412, 3.377, 11.073, 0.951, 7.276, 1.087);
        box(metal, iron, s * 2.421, 6.996, 11.084, 1.097, 0.157, 1.136);
        box(metal, iron, s * 6.765, 1.231, 17.619, 8.168, 0.078, 0.073);

        if (s === 1) {
            continue;
        }

        for (const u of [-1, 1]) {
            for (let i = 0; i < 33; i++) {
                box(metal, 0xc6_c7_bc, u * (2.782 + i * 0.244), 0.673, 17.618, 0.034, 1.539, 0.034);
            }
        }
    }

    box(matte, iron, 0, 2.56, 10.698, 3.972, 5.263, 0.193);

    buildShopBay(builder, 0, 10.849, 2.766, 0.673, 2.604, {
        id: 5,
        n: 2,
        door: 0,
        leaves: 2,
        frame: iron,
        sill: 0.151,
    });

    builder.orb(metal, 0xcd_ab_5e, 0, 4.284, 10.813, 0.487, 0.553, 0.047, 21);
    builder.orb(metal, iron, 0, 4.302, 10.851, 0.423, 0.455, 0.027, 21);
    buildStoop(builder, 0, 10.941, 6.278, 0.656, 4, 0.171, 1.485);
};
