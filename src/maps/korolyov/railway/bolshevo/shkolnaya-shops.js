import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {buildBolshevoMarketWing} from './forecourt/market-wing.js';
import {buildSquareLetters, buildShopSteps, buildFlowerCart} from './forecourt/shop-fittings.js';
import {marketWingId} from './forecourt/shop-rows-plan.js';
import {buildStationArcade} from './forecourt/station-arcade.js';
import {bolshevoSquareMasts} from './station-square-plan.js';

const iron = 0x34_3b_3c;
const grey = 0x7e_81_80;
const milk = 0xe6_e1_d7;
const white = 0xf5_f2_e7;
const tin = 0xb3_b6_b3;
const chestnut = 0x59_33_29;
const grape = 0x4c_3a_39;
const green = 0x18_57_45;
const ochre = 0xb8_76_34;
const brick = 0xb6_58_35;
const red = 0xcd_25_31;
const lemon = 0xff_ce_39;

const buildPawnShop = (builder, w, base) => {
    const {box, metal, panel, letters} = builder;
    buildCladdingSheets(builder, 0xc3_9d_66, 0, 0.198, w, 0.102, 4.447, 1.081, 1.616);
    box(metal, iron, 0, 3.988, 0.372, w + 0.248, 1.171, 0.337);
    buildSquareLetters(builder, 'КОМОК', white, -1.839, 4.014, 0.576, 2.793, 0.728);
    buildSquareLetters(builder, 'СКУПКА', milk, 1.392, 4.175, 0.573, 1.566, 0.352);
    buildSquareLetters(builder, 'ПРОДАЖА', milk, 1.392, 3.803, 0.573, 1.991, 0.35);

    const x = -1.647;

    buildShopBay(builder, x, 0.31, 2.996, base + 0.473, 2.812, {
        id: 7,
        n: 3,
        frame: milk,
        sill: 0.069,
    });

    buildShutter(builder, x, 0.421, 3.099, base + 1.191, 2.021, milk, true);
    buildShopSteps(builder, x, 0.298, 4.023, 0.473, base, 0x83_67_48, true);
    box(metal, tin, 0.563, 1.783, 0.364, 0.103, 3.547, 0.143);

    const poster = 2.197;

    buildShopBay(builder, poster, 0.302, 1.923, base + 0.732, 2.251, {
        id: 7,
        n: 1,
        sill: 0.108,
        frame: milk,
    });

    box(metal, lemon, poster, 1.856, 0.385, 1.187, 1.729, 0.031);

    for (const [i, t] of ['СКУПКА', 'ЛОМБАРД', 'ДИСКОНТ'].entries()) {
        panel(letters(t), iron, poster, 2.245 - 0.297 * i, 0.407, 0.859, 0.193);
    }

    panel(letters('➜'), red, poster, 1.249, 0.407, 0.56, 0.331);
};

const serviceWall = (builder, w, base, shade = chestnut) => {
    const {box, metal} = builder;

    if (w > 6.382) {
        for (let i = 0; i < Math.floor(w / 6); i++) {
            const x = -w * 0.5 + 3.455 + i * 6;
            buildShutter(builder, x, 0.131, 1.382, base + 0.161, 2.411, shade);
            box(metal, shade, x, base + 2.759, 0.661, 2.189, 0.085, 1.156, 0, 0.181);
            buildCondenser(builder, x - 1.534, base + 2.354, 0.166);
        }
    }

    if (w > 3.562) {
        buildRainPipe(builder, w * 0.5 - 0.186, 3.456, 0.194, base + 0.143);
    }
};

const buildBreadShop = (builder, y) => {
    const {box, metal, matte, level} = builder;

    buildCladdingSheets(
        builder,
        0xcc_80_3d,
        -5.875,
        0.285,
        2.638,
        y - 0.087,
        3.126,
        2.738,
        0.181,
        0x93_5e_32,
    );

    buildShopBay(builder, -6.636, 0.315, 0.919, y + 0.396, 2.282, {
        n: 1,
        id: 4,
        door: 0,
        sill: 0.169,
        frame: milk,
    });

    buildShopBay(builder, -5.273, 0.307, 1.219, y + 0.437, 2.375, {
        n: 2,
        id: 4,
        sill: 0.635,
        frame: milk,
    });

    box(matte, 0xca_c8_be, -5.266, y + 1.689, 0.497, 1.226, 0.457, 0.067);
    level(137);

    for (let i = 0; i < 11; i++) {
        box(metal, 0xb0_ad_9d, -5.829 + 0.112 * i, y + 2.331, 0.489, 0.021, 0.871, 0.029);
    }

    level();
    box(metal, 0xf2_c8_18, -5.263, y + 1.241, 0.532, 1.216, 0.513, 0.067);
    builder.panel(builder.letters('ХЛЕБ'), 0x75_4e_12, -5.263, y + 1.25, 0.573, 1.055, 0.416);
    box(metal, white, -6.645, y + 2.742, 0.433, 0.878, 0.167, 0.11);
    builder.panel(builder.letters('СВЕЖИЙ ХЛЕБ'), ochre, -6.645, y + 2.757, 0.503, 0.806, 0.133);
    box(metal, white, -5.853, 3.381, 0.651, 2.761, 0.842, 0.184);

    for (const [h, col] of [
        [3.744, red],
        [3.015, green],
    ]) {
        box(metal, col, -5.853, h, 0.746, 2.753, 0.088, 0.045);
    }

    buildSquareLetters(builder, 'БЕЛОРУССКИЕ', 0x1d_78_39, -5.697, 3.533, 0.765, 2.221, 0.351);
    buildSquareLetters(builder, 'ПРОДУКТЫ', 0x1d_78_39, -5.81, 3.215, 0.765, 1.993, 0.346);
    builder.orb(metal, green, -7.026, 3.396, 0.777, 0.219, 0.223, 0.037, 16);
    builder.orb(matte, milk, -7.048, 3.426, 0.808, 0.192, 0.196, 0.03, 16);
};

const buildMobileShop = (builder, y) => {
    const {metal, box} = builder;

    buildShopBay(builder, -3.212, 0.341, 2.514, y + 0.327, 2.492, {
        id: 29,
        n: 1,
        sill: 0.44,
        frame: red,
        transom: 2.178,
    });

    buildShopBay(builder, -0.867, 0.341, 0.937, y + 0.392, 2.187, {
        id: 29,
        n: 1,
        door: 0,
        sill: 0.134,
        frame: white,
    });

    buildShopBay(builder, 0.78, 0.344, 0.938, y + 0.392, 2.187, {
        id: 7,
        n: 1,
        door: 0,
        sill: 0.126,
        frame: milk,
    });

    buildShopSteps(builder, -0.772, 0.381, 1.826, 0.396, y, brick, true);
    buildShopSteps(builder, 0.946, 0.381, 1.526, 0.392, y, grey);
    box(metal, red, -2.681, 3.389, 0.793, 3.83, 0.749, 0.137);
    builder.orb(metal, white, -3.531, 3.371, 0.894, 0.151, 0.22, 0.076, 12);
    buildChannelLetters(builder, 'МТС', -2.484, 3.374, 0.885, 1.391, 0.441, white, iron, 0.059);
};

const lowRow = (builder, w, base) => {
    const {box, metal, matte, level} = builder;
    const sections = [-w * 0.5, -7.226, -4.556, 1.498, 3.415, 8.314, w * 0.5];

    for (let i = 0; i < sections.length - 1; i++) {
        const left = sections[i],
            span = sections[i + 1] - left;

        const x = left + span * 0.5;

        box(
            matte,
            [0xcf_99_58, ochre, 0xc0_a6_81, 0xd1_bc_98, 0xb8_89_57, 0xbe_8c_5b][i],
            x,
            1.821,
            0.142,
            span,
            3.907,
            0.272,
        );

        const tone = [iron, white, green, green, grape, grape][i];
        const high = i === 0 ? 4.391 : 3.794;
        const tilt = i === 2 ? -0.013 : -0.298;
        box(metal, tone, x, high - 0.448, 0.391, span + 0.036, 0.939, 0.477, 0, tilt);

        if (i === 2 || i === 3) {
            level(183);

            for (let u = left + 0.044; u < left + span; u += 0.122) {
                box(metal, 0x31_70_60, u, high - 0.466, 0.64, 0.04, 0.912, 0.054, 0, tilt);
            }

            level();
        }
    }

    const y = base - 0.069;

    buildShopBay(builder, -10.511, 0.337, 2.688, y + 0.366, 2.578, {
        id: 7,
        n: 2,
        sill: 0.552,
        frame: milk,
        transom: 2.571,
    });

    buildShopBay(builder, -8.059, 0.358, 1.119, y + 0.366, 2.39, {
        id: 7,
        n: 1,
        door: 0,
        frame: milk,
    });

    buildShopSteps(builder, -7.93, 0.366, 2.785, 0.395, y, grey, true);
    box(metal, iron, -9.843, 3.811, 0.599, 5.374, 1.192, 0.361);
    buildSquareLetters(builder, 'ЛОМБАРД-ДИСКОНТ', white, -9.839, 4.007, 0.805, 4.975, 0.611);

    buildSquareLetters(
        builder,
        'залог • скупка • обмен • продажа',
        lemon,
        -9.839,
        3.577,
        0.805,
        4.644,
        0.269,
    );

    buildBreadShop(builder, y);
    buildMobileShop(builder, base - 0.037);
    buildShutter(builder, 2.455, 0.341, 1.761, base + 0.213, 2.522, tin, true);
    const step = base + 0.056;

    buildShopBay(builder, 5.239, 0.326, 3.124, step + 0.393, 2.384, {
        id: 17,
        n: 2,
        sill: 0.429,
        frame: milk,
    });

    buildShutter(builder, 5.233, 0.491, 3.147, step + 1.35, 1.366, grape, true);

    for (const [x, id] of [
        [7.554, 17],
        [8.95, 8],
    ]) {
        buildShopBay(builder, x, 0.328, 0.934, step + 0.393, 2.312, {
            n: 1,
            id,
            door: 0,
            frame: milk,
            sill: 0.142,
        });
    }

    buildShopSteps(builder, 8.129, 0.374, 2.944, 0.389, step, ochre, true);
    box(metal, 0x43_2d_23, 5.859, 3.344, 0.702, 4.952, 1.013, 0.152);
    buildChannelLetters(builder, 'ПИВО', 4.643, 3.351, 0.822, 1.416, 0.376, lemon, iron, 0.078);
    buildChannelLetters(builder, 'ЗДЕСЬ', 7.016, 3.351, 0.822, 1.651, 0.376, lemon, iron, 0.078);
    box(metal, 0xe5_6d_41, 5.722, 3.426, 0.826, 0.489, 0.596, 0.078);

    builder.skin(metal, 0xe5_6d_41, [
        [
            [5.693, 2.89, 0.864],
            [5.733, 2.89, 0.864],
        ],
        [
            [5.326, 3.212, 0.864],
            [6.077, 3.212, 0.864],
        ],
    ]);

    builder.orb(matte, milk, 5.713, 3.455, 0.889, 0.172, 0.177, 0.024, 16);

    buildShopBay(builder, 10.965, 0.357, 2.563, step + 0.326, 2.509, {
        n: 2,
        id: 8,
        frame: milk,
        sill: 0.139,
        transom: 2.487,
    });

    box(metal, red, 9.847, 3.239, 0.709, 2.954, 0.621, 0.127);
    buildSquareLetters(builder, 'ЦВЕТЫ', 0xff_ae_aa, 9.864, 3.239, 0.794, 2.561, 0.604);
    buildFlowerCart(builder, 11.362, 1.407, step, 4);
    buildFlowerCart(builder, 13.053, 1.407, step, 3);
};

const schoolStreet = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 1) {
                return lowRow(builder, w, base);
            }

            if (i === 2) {
                buildPawnShop(builder, w, base);
                return;
            }

            if (i === 0) {
                buildRainPipe(builder, -w * 0.5 + 0.32, 3.682, 0.098, base);
            }
        },
        0x93_79_61,
        iron,
        3.8,
    );
};

const buildShopEaves = (builder, w) => {
    const shingles = builder.graphic('square-shingles', 1024, 128, ctx => {
        ctx.fillStyle = '#653a31';
        ctx.fillRect(0, 0, 1024, 128);
        const tones = ['#88513e', '#8d5741', '#885540', '#80503e', '#8a5946', '#945e4c'];

        for (let i = 0; i < 6; i++) {
            const y = i * 23;

            for (let j = -1; j < 24; j++) {
                const x = (j + (i % 2) * 0.5) * 43;
                const end = y + 20 + ((j * 7 + i * 13 + 15) % 5);
                ctx.fillStyle = tones[(i * 9 + j * 5 + Math.floor(j / 3) + 13) % tones.length];
                ctx.fillRect(x, y, 42, end - y);
                ctx.fillStyle = '#623a2b';
                ctx.fillRect(x, end, 42, 2);
            }
        }
    });

    builder.pose(
        0,
        4.291,
        0.242,
        0,
        () => {
            builder.box(builder.metal, 0x8d_59_46, 0, 0, 0, w + 0.129, 1.454, 0.294);

            const n = Math.ceil(w / 12),
                step = (w + 0.123) / n;

            for (let i = 0; i < n; i++) {
                builder.panel(shingles, white, (i - (n - 1) * 0.5) * step, 0, 0.151, step, 1.453);
            }
        },
        1,
        -0.417,
    );
};

const buildGroceryFacade = (builder, w, base) => {
    const {box, metal, matte, level, rod} = builder;
    box(matte, 0x88_51_41, 0, base + 0.114, 0.193, w, 1.203, 0.292);

    buildCladdingSheets(
        builder,
        0xd4_d5_d6,
        0,
        0.252,
        w,
        base + 0.644,
        3.088,
        1.646,
        0.212,
        0x86_8c_8e,
    );

    buildShopEaves(builder, w);
    box(metal, 0xbc_b6_ad, 0, 3.664, 0.481, w + 0.263, 0.104, 0.136);

    for (const x of [-9.091, -2.614]) {
        buildShopBay(builder, x, 0.351, x < -8 ? 3.523 : 2.983, base + 0.615, 2.447, {
            id: 0,
            n: 3,
            frame: milk,
            sill: 0.384,
            transom: 2.01,
        });
    }

    buildShopBay(builder, -5.447, 0.387, 1.445, base + 0.613, 2.252, {
        n: 2,
        id: 0,
        leaves: 2,
        door: 0,
        sill: 0.139,
        frame: milk,
    });

    buildShopSteps(builder, -5.133, 0.405, 4.323, 0.617, base, 0x57_8a_29, true);

    buildSquareLetters(
        builder,
        'ДАГЕСТАНСКАЯ КУХНЯ',
        0x14_61_35,
        -5.29,
        3.289,
        0.351,
        4.917,
        0.438,
    );

    box(matte, 0xb7_34_27, -5.403, 3.016, 0.399, 1.898, 0.316, 0.044);
    builder.panel(builder.letters('МЫ ОТКРЫЛИСЬ!'), white, -5.403, 3.02, 0.428, 1.814, 0.227);

    for (const [x, width] of [
        [-0.216, 1.161],
        [4.269, 3.096],
        [10.078, 1.821],
    ]) {
        buildShopBay(builder, x, 0.348, width, base + 0.616, 2.481, {
            n: width > 2 ? 3 : 2,
            id: 16,
            frame: iron,
            sill: 0.191,
            transom: 2.074,
            tint: 0x9c_93_87,
        });
    }

    buildShopSteps(builder, 1.573, 0.392, 3.211, 0.613, base, 0xa8_88_68, true);
    buildShopSteps(builder, 7.862, 0.395, 3.727, 0.614, base, 0xa8_88_68, true);
    box(metal, milk, 1.554, base + 1.79, 0.366, 1.638, 2.381, 0.147);
    box(matte, red, 1.554, base + 1.797, 0.447, 1.504, 2.224, 0.073);

    const icons = builder.graphic('economica-door', 264, 416, ctx => {
        ctx.fillStyle = '#bf2328';
        ctx.fillRect(0, 0, 264, 416);
        ctx.fillStyle = '#fff8ef';

        const shape = coords => {
            ctx.beginPath();

            for (const [x, y] of coords) {
                ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.fill();
        };

        shape([
            [36, 81],
            [66, 81],
            [76, 129],
            [24, 129],
        ]);

        shape([
            [22, 149],
            [27, 142],
            [49, 161],
            [73, 169],
            [76, 179],
            [47, 179],
            [29, 164],
            [28, 181],
            [23, 181],
        ]);

        shape([
            [121, 23],
            [142, 12],
            [154, 12],
            [174, 24],
            [187, 48],
            [175, 67],
            [165, 61],
            [173, 45],
            [166, 39],
            [166, 82],
            [126, 82],
            [126, 39],
            [119, 46],
            [126, 61],
            [116, 68],
            [106, 47],
        ]);

        shape([
            [192, 15],
            [202, 10],
            [212, 21],
            [224, 10],
            [233, 16],
            [224, 55],
            [232, 88],
            [236, 166],
            [185, 166],
            [189, 87],
            [198, 57],
        ]);

        shape([
            [120, 106],
            [171, 106],
            [176, 132],
            [114, 132],
        ]);

        for (const [x, y, r] of [
            [37, 26, 10],
            [64, 26, 10],
            [51, 36, 16],
            [50, 60, 14],
            [35, 66, 8],
            [65, 66, 8],
            [142, 105, 6],
        ]) {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * Math.PI);
            ctx.fill();
        }

        ctx.fillStyle = '#bd1e28';

        shape([
            [141, 13],
            [152, 13],
            [150, 57],
            [146, 63],
            [142, 57],
        ]);

        ctx.fillStyle = '#fff9ed';

        for (const [x, y] of [
            [46, 222],
            [146, 195],
            [218, 249],
            [51, 347],
            [143, 322],
            [215, 363],
        ]) {
            shape([
                [x - 28, y - 33],
                [x - 11, y - 39],
                [x, y - 28],
                [x + 11, y - 39],
                [x + 28, y - 33],
                [x + 29, y + 32],
                [x + 19, y + 32],
                [x + 15, y + 6],
                [x + 15, y + 41],
                [x - 15, y + 41],
                [x - 15, y + 6],
                [x - 18, y + 32],
                [x - 28, y + 32],
            ]);
        }

        ctx.fillStyle = '#d3cfc6';
        ctx.fillRect(89, 0, 17, 416);
    });

    builder.panel(icons, white, 1.554, base + 1.794, 0.49, 1.485, 2.214);
    box(metal, milk, 1.488, base + 1.693, 0.587, 0.036, 0.416, 0.038);

    for (const dy of [-0.189, 0.189]) {
        box(metal, milk, 1.488, base + 1.693 + dy, 0.539, 0.038, 0.038, 0.11);
    }

    buildShopBay(builder, 7.844, 0.348, 1.726, base + 0.611, 2.363, {
        n: 2,
        id: 16,
        door: 0,
        leaves: 2,
        frame: milk,
        sill: 0.122,
    });

    box(metal, 0x33_49_7d, 9.391, 3.382, 0.311, 1.463, 0.312, 0.046);
    box(metal, white, 9.876, 3.379, 0.338, 0.459, 0.278, 0.021);
    builder.panel(builder.letters('улица'), white, 9.461, 3.448, 0.347, 0.333, 0.089);
    builder.panel(builder.letters('Железнодорожная'), white, 8.981, 3.338, 0.347, 0.906, 0.128);
    builder.panel(builder.letters('1/23А'), 0x23_3a_72, 9.875, 3.382, 0.36, 0.404, 0.234);

    for (const [x, label, width] of [
        [1.483, 'ЭКОНОМИКА', 5.988],
        [7.841, 'ПРОДУКТЫ', 5.482],
    ]) {
        for (const shift of [-0.357, 0, 0.357]) {
            box(metal, chestnut, x + shift * width, 4.049, 0.547, 0.067, 0.856, 0.063);

            rod(
                metal,
                chestnut,
                [x + shift * width, 3.688, 0.354],
                [x + shift * width, 4.26, 0.601],
                0.049,
            );
        }

        box(metal, 0xaf_1b_1e, x, 4.831, 0.623, width, 1.046, 0.164);

        buildChannelLetters(
            builder,
            label,
            x,
            4.862,
            0.734,
            width - 0.413,
            0.585,
            0xfc_e3_ab,
            0x8f_5e_41,
            0.109,
        );
    }

    box(metal, red, 10.407, base + 0.979, 0.66, 0.879, 1.975, 0.698);
    box(matte, iron, 10.399, base + 1.216, 1.026, 0.683, 0.986, 0.049);
    box(metal, red, 10.41, base + 1.981, 0.952, 0.949, 0.291, 1.287);
    box(metal, white, 10.407, base + 1.986, 1.599, 0.927, 0.187, 0.041);

    builder.panel(
        builder.letters('ROCKY BOXER'),
        0x21_31_61,
        10.407,
        base + 1.983,
        1.632,
        0.789,
        0.147,
    );

    builder.drum(metal, iron, 10.407, base + 1.767, 1.371, 0.053, 0.186, 0.058, 8);
    builder.orb(matte, 0x3e_2c_25, 10.407, base + 1.637, 1.371, 0.135, 0.158, 0.138, 12);
    level(129);

    for (let i = 0; i < 4; i++) {
        box(metal, grey, 10.326, base + 0.752 + i * 0.217, 1.062, 0.573, 0.018, 0.036);
    }

    level();
};

const buildGroceryAndCafe = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 1) {
                buildGroceryFacade(builder, w, base);
                return;
            }

            if (i === 0) {
                buildCladdingSheets(
                    builder,
                    0xcd_d1_d4,
                    0,
                    0.174,
                    w,
                    base + 0.525,
                    3.161,
                    1.35,
                    0.221,
                    0x97_9c_a1,
                );

                buildShopEaves(builder, w);
                buildShopSteps(builder, 0.153, 0.283, 4.582, 0.568, base, 0xac_97_7c);

                for (const x of [-1.079, 1.457]) {
                    buildShutter(builder, x, 0.214, 1.062, base + 0.562, 2.376, 0x68_56_50);
                }

                buildCondenser(builder, 5.013, base + 2.688, 0.214);

                return;
            }

            if (i === 3) {
                serviceWall(builder, w, base);
            }
        },
        0x9a_91_82,
        grape,
        4.932,
    );
};

// dockless scooters line the pointed kerb at the entrance to the station
const rental = (builder, x, z, a, shade) => {
    const {rod, metal, matte} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        for (const u of [-0.479, 0.479]) {
            rod(matte, iron, [u, 0.128, -0.048], [u, 0.128, 0.048], 0.247, 0.247, 12);
            rod(metal, grey, [u, 0.128, -0.052], [u, 0.128, 0.052], 0.139, 0.139, 10);
        }

        builder.box(metal, shade, 0, 0.127, 0, 0.721, 0.078, 0.152);
        builder.box(matte, iron, 0, 0.167, 0, 0.65, 0.025, 0.146);
        rod(metal, shade, [0.477, 0.123, 0], [0.318, 1.194, 0], 0.075, 0.075, 8);
        rod(metal, iron, [0.321, 1.163, -0.276], [0.321, 1.163, 0.276], 0.046, 0.044, 8);
        rod(metal, iron, [-0.193, 0.139, 0], [-0.275, 0.006, 0.136], 0.027);
        builder.box(metal, iron, 0.396, 0.89, 0, 0.152, 0.277, 0.106);
    });
};

export const buildBolshevoMarketLights = p => {
    const lights = bolshevoSquareMasts.map(([x, z, a]) => [x - p.f.x, z - p.f.z, a]);

    for (const [k, v] of lights.entries()) {
        buildCourtyardLightMast(p, k + 4, v);

        if (k && k !== 5) {
            buildOverheadLightWire(p, k - 1, k, 2, 0.847, lights);
        }
    }
};

export const buildShkolnayaShops = (builder, building) => {
    if (building.id === 120) {
        buildStationArcade(builder, building);
        const {x, z} = building;

        for (let i = 0; i < 5; i++) {
            rental(
                builder,
                -467.11 - x - 0.732 * i,
                -1391.878 - z + 0.368 * i,
                -1.517 + i * 0.072,
                i === 3 ? 0x98_5c_ae : lemon,
            );
        }
    } else if (building.id === marketWingId) {
        buildBolshevoMarketWing(builder, building);
    } else if (building.id === 5782) {
        schoolStreet(builder, building);
    } else {
        buildGroceryAndCafe(builder, building);
    }
};
