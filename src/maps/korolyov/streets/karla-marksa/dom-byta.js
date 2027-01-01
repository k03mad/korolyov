import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildRoadSignGroup,
    paintAccessibleParkingSymbols,
} from '../../../../city/roads/restriction-signs.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawShowcaseImage} from '../../../../city/shops/showcase.js';

import {buildDomBytaEntrance} from './dom-byta-entrance.js';

const ivory = 0xef_e9_dc;
const chrome = 0x93_96_94;
const gun = 0x37_3f_45;
const zinc = 0xd6_d2_c1;
const apple = 0x3d_ac_55;
const leaf = 0x96_c0_84;
const honey = 0xdc_c9_99;
const light = 0xec_ef_e9;

const green = 0x1a_93_5e,
    red = 0xb6_25_2f,
    top = 17.617;

const half = Math.PI * 0.5;

// две пустые наружные фермы от старой рекламы и тонкое ограждение на кровле
const rails = (builder, w, n) => {
    const {box, metal, rod} = builder,
        dx = (w - 0.352) / n;

    for (const [y, h] of [
        [10.257, 0.766],
        [13.486, 0.813],
        [top, 0.668],
    ]) {
        const far = y < top;
        const z = far ? 0.817 : 0.051;
        const color = far ? 0x79_77_64 : gun;

        for (const a of [0, h]) {
            box(metal, color, 0, y + a, z, w - 0.271, 0.053, 0.058);
        }

        builder.level(199);

        for (let i = 0; i <= n; i++) {
            const x = (i - n * 0.5) * dx;
            box(metal, color, x, y + 0.5 * h, z, 0.047, h + 0.029, 0.057);

            if (!far) {
                continue;
            }

            box(metal, color, x, y + 0.044, 0.485, 0.053, 0.061, 0.661);

            if (i < n) {
                rod(
                    metal,
                    color,
                    [x, y + h * (i % 2), z],
                    [x + dx, y + h * (1 - (i % 2)), z],
                    0.052,
                    0.049,
                );
            }
        }

        builder.level();
    }
};

const offices = (builder, w, i, sign) => {
    const {box, metal} = builder;

    const front = i === 1,
        main = i === 2 || front,
        n = front || i === 3 ? 10 : 14,
        step = w / n;

    for (const [y, h, color] of [
        [3.581, 3.376, honey],
        [6.957, 3.563, honey],
        [10.52, 3.444, leaf],
        [13.964, 3.554, apple],
    ]) {
        let claddingColor;

        if (main) {
            claddingColor = i === 2 ? honey : color;
        } else {
            claddingColor = i === 3 ? zinc : ivory;
        }

        buildCladding(builder, 0, 0.125, w + 0.031, y, y + h, claddingColor, 1.012, 0.749, chrome);
    }

    buildCladding(builder, 0, 0.139, w + 0.042, 17.33, 17.699, ivory, 1.474, 0.631);

    for (const s of [-1, 1]) {
        buildCladding(
            builder,
            s * (w * 0.5 - 0.547),
            0.166,
            1.101,
            3.237,
            17.473,
            main ? apple : ivory,
            0.667,
            0.782,
        );
    }

    if (front) {
        buildCladding(
            builder,
            w * 0.5 - 3.418,
            0.149,
            6.884,
            -0.533,
            7.263,
            apple,
            1.041,
            0.787,
            0x29_65_41,
        );
    }

    if (i === 0) {
        buildCladding(builder, -w * 0.5 + 3.156, 0.184, 6.341, -0.546, 7.265, apple, 1.023, 0.791);
    }

    if (main) {
        const f = front ? -3.122 : 0;
        const width = front ? w - 7.369 : w - 1.837;
        const count = Math.floor(width / 5.341);
        buildCladding(builder, f, 0.189, width, 3.473, 6.966, 0xbc_be_ba, 1.241, 1.593);

        for (let j = 0; j < count; j++) {
            const x = ((j + 0.5 - count * 0.5) * width) / count + f;

            buildOfficeLights(
                builder,
                x,
                0.246,
                4,
                4.223,
                (width / count - 0.352) * 0.25,
                2.369,
                ivory,
            );
        }

        if (front) {
            for (const x of [11.314, 14.119]) {
                buildOfficeLights(builder, x, 0.236, 1, 4.557, 1.362, 1.761);
                sign(x < 12 ? 1 : 2, x, 6.05, 0.377, 1.339, 0.498, 0);
            }
        }
    } else {
        for (let j = 0; j < n; j += 2) {
            buildOfficeLights(builder, (j + 1 - n * 0.5) * step, 0.229, 3, 4.027, 1.544, 2.186);
        }
    }

    for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n * 0.5) * step;

        for (const y of [7.941, 11.3]) {
            const mult = i === 0 || i === 2;

            buildOfficeLights(
                builder,
                x,
                0.188,
                mult ? 2 : 1,
                y,
                mult ? 1.483 : 1.588,
                1.893,
                0xd7_d8_d1,
            );
        }

        if (j % 2 === 0) {
            buildOfficeLights(
                builder,
                x + 0.5 * step,
                0.187,
                4,
                14.725,
                (step * 2 - (front ? 0.701 : 1.027)) / 4,
                2.056,
                light,
            );
        }

        if ((i === 2 && j === 5) || (front && j % 3 === 1)) {
            buildAirConditioner(builder, x + 0.423, 7.347, 0.227);
        }

        if (!main && (j + 3 * i) % 4 === 2) {
            buildAirConditioner(builder, x - 0.336, 10.778, 0.232);
        }

        if (i === 0) {
            buildAirConditioner(builder, x + 0.575, 13.783, 0.312);
        }
    }

    if (main) {
        rails(builder, w, n);
    }

    if (front) {
        for (const x of [-13.731, 13.571]) {
            sign(0, x, 10.638, 0.932, 4.702, 0.96);
        }
    }

    if (i === 2) {
        for (let j = 0; j <= n; j += 2) {
            const x = ((j - n * 0.5) * (w - 0.62)) / n;
            box(metal, apple, x, 11.96, 0.388, 0.517, 10.813, 0.11);
        }

        box(metal, apple, 0, 17.14, 0.279, w, 0.538, 0.276);
        box(metal, apple, 0, 6.937, 0.357, w, 0.571, 0.287);
        buildDomBytaEntrance(builder);
    }

    box(metal, 0xb4_b8_b8, 0, 17.627, 0.155, w + 0.059, 0.169, 0.448);
};

const grayStrip = (builder, w, sign) => {
    const {box, metal} = builder;
    buildCladding(builder, -3.579, 0.185, w - 7.041, -0.536, 4.12, 0xca_c9_c3, 1.257, 1.064);

    buildCladding(
        builder,
        -0.613,
        0.334,
        w - 1.236,
        2.798,
        4.039,
        0xb8_b8_b3,
        3.014,
        1.46,
        0x8c_8a_83,
    );

    for (const [x, width, n, door, id] of [
        [-12.056, 6.578, 2, -1, 4],
        [-7.021, 1.547, 1, 0, 16],
        [-1.235, 9.537, 3, -1, 18],
        [5.118, 2.86, 1, -1, 17],
        [7.987, 2.477, 1, -1, 19],
    ]) {
        buildShopBay(builder, x, 0.241, width, 0.126, 2.637, {
            n,
            door,
            id,
            frame: light,
            tint: 0xbb_c5_c6,
            transom: 2.636,
            sill: door >= 0 ? 0.053 : 0.297,
        });
    }

    sign(3, -8.358, 2.146, 0.447, 1.286, 0.825);

    buildChannelLetters(
        builder,
        'БИСТРОВЫПЕЧКА',
        -12.31,
        3.456,
        0.427,
        5.489,
        0.593,
        light,
        0x75_75_79,
        0.114,
    );

    buildChannelLetters(
        builder,
        'КРАСНАЯ ИКРА',
        -5.102,
        3.446,
        0.427,
        4.847,
        0.553,
        0xff_cb_43,
        0x99_3c_25,
        0.117,
    );

    buildChannelLetters(
        builder,
        'МЯСНАЯ ЯРМАРКА',
        -0.541,
        3.459,
        0.427,
        3.207,
        0.291,
        0xc0_64_69,
        0x78_31_36,
        0.074,
    );

    sign(4, 1.674, 3.404, 0.567, 0.835, 0.694);

    buildChannelLetters(
        builder,
        'МЯСНИЦКИЙ',
        3.607,
        3.594,
        0.434,
        2.911,
        0.275,
        red,
        0x73_26_24,
        0.084,
    );

    buildChannelLetters(builder, 'РЯД', 2.583, 3.235, 0.434, 0.851, 0.276, red, 0x73_26_24, 0.084);

    buildChannelLetters(
        builder,
        'СЫР ДА МАСЛО',
        7.797,
        3.446,
        0.434,
        2.504,
        0.279,
        0xec_8b_10,
        0x99_44_26,
        0.073,
    );

    buildChannelLetters(
        builder,
        'АПТЕКИ',
        10.34,
        3.445,
        0.383,
        2.133,
        0.51,
        green,
        0x30_60_48,
        0.123,
    );

    for (const a of [0, half]) {
        box(
            builder.lamp,
            builder.light(0x56_de_60, 0.749),
            11.933,
            3.464,
            0.439,
            0.787,
            0.216,
            0.194,
            0,
            0,
            a,
        );
    }

    buildChannelLetters(
        builder,
        'ГОРЗДРАВ',
        13.986,
        3.432,
        0.382,
        3.05,
        0.528,
        green,
        0x28_58_43,
        0.121,
    );

    builder.level(128);
    box(metal, red, -8.145, 3.387, 0.481, 0.641, 0.497, 0.145);

    for (const x of [-8.349, -8.145, -7.941]) {
        box(
            metal,
            0xff_c7_2a,
            x,
            3.683,
            0.48,
            0.195,
            x === -8.145 ? 0.31 : 0.178,
            0.148,
            0,
            0,
            0.282,
        );
    }

    box(metal, 0x4b_36_2d, -9.225, 3.457, 0.479, 0.416, 0.503, 0.144);
    box(metal, ivory, -9.225, 3.72, 0.48, 0.455, 0.077, 0.169);

    const menu = builder.graphic('marks-bakery', 640, 92, ctx => {
        ctx.fillStyle = '#443d32';
        ctx.fillRect(0, 0, 640, 92);

        for (let i = 0; i < 6; i++) {
            drawShowcaseImage(ctx, builder.w, 10 + (i % 3), i * 106 + 5, 6, 97, 77);
        }
    });

    for (const x of [-13.703, -10.416]) {
        builder.panel(menu, 0xff_ff_ff, x, 2.462, 0.382, 3.141, 0.447);
    }

    for (const [x, base] of [
        [-4.414, 1.061],
        [-1.235, 0.858],
        [1.944, 1.138],
        [5.118, 0.593],
    ]) {
        const width = x > 4 ? 2.708 : 3.039;
        box(metal, 0xa0_b1_ad, x, (base + 2.691) * 0.5, 0.321, width, 2.691 - base, 0.027);

        for (let y = 2.649; y > base; y -= 0.075) {
            box(metal, 0xb6_c1_bf, x, y, 0.344, width, 0.019, 0.019);
        }
    }

    const poster = builder.graphic('marks-armenia', 320, 304, ctx => {
        drawShowcaseImage(ctx, builder.w, 13, 0, 0, 320, 304);
        const sky = ctx.createLinearGradient(0, 0, 0, 162);
        sky.addColorStop(0, '#438bc8');
        sky.addColorStop(0.6, '#8dc6ea');
        sky.addColorStop(1, '#b5d7ee00');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 320, 171);
        ctx.fillStyle = '#edf4f6';
        ctx.textAlign = 'center';
        ctx.font = '44px Arial';
        ctx.fillText('ПРОДУКТЫ', 160, 51, 279);
        ctx.font = '30px Arial';
        ctx.fillText('из Армении', 160, 87);
    });

    builder.panel(poster, 0xff_ff_ff, 7.991, 1.552, 0.327, 2.334, 2.168);
    builder.level();

    builder.pose(
        15.47,
        2.58,
        0.234,
        0,
        () => {
            addAddressPlate(builder, 'Карла Маркса', '1А', 0, 0, 0.113);
        },
        0.431,
    );
};

export const buildKarlaMarksa1A = (builder, building) => {
    const sign = buildStoreStrips(builder, 'dom-byta-marks', [
        ['ФОТОЦЕНТР', 'b9bfca', 'f6f7ff', 'офис 304    3 этаж'],
        ['БАГЕТНАЯ', 'a62d34', 'ffffff', 'МАСТЕРСКАЯ'],
        ['ВЕСЁЛАЯ ЗАТЕЯ', 'af3332', 'fffff8', 'ВСЕ ДЛЯ ПРАЗДНИКА'],
        [
            'АПТЕКИ',
            '198870',
            'ffffff',
            'ГОРЗДРАВ',
            'bold 77px Arial',
            ctx => {
                ctx.fillStyle = '#ecfff9';
                ctx.fillRect(56, 58, 116, 22);
                ctx.fillRect(94, 35, 39, 68);
            },
        ],
        ['МР', 'bc222c', 'ffffff', 'МЯСНИЦКИЙ РЯД'],
        ['ТАБАК', '222835', 'f2f2f1'],
    ]);

    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), top, ivory, (i, w) => {
        offices(builder, w, i, sign);

        if (i === 1) {
            return grayStrip(builder, w, sign);
        }

        if (i === 0) {
            builder.pose(-w * 0.5 + 1.527, 0, 1.452, half, () => {
                box(metal, gun, 0, 1.641, -1.457, 2.832, 3.656, 3.051);
                buildShowcaseBay(builder, 0, 0.139, 2.46, 0.063, 7, 3, 0, gun, 2.587);
                sign(5, 0, 2.976, 0.354, 2.799, 0.696);

                for (const s of [-1, 1]) {
                    box(metal, 0xe5_b3_22, s * 1.324, 1.264, 0.166, 0.096, 2.713, 0.144);

                    for (let stripe = 0; stripe < 13; stripe++) {
                        box(
                            metal,
                            gun,
                            s * 1.326,
                            0.125 + stripe * 0.19,
                            0.242,
                            0.098,
                            0.064,
                            0.009,
                            0,
                            0,
                            -0.43,
                        );
                    }
                }
            });

            for (let j = 0; j < 5; j++) {
                buildShowcaseBay(
                    builder,
                    j * 6.428 - 10.317,
                    0.257,
                    5.951,
                    0.228,
                    6,
                    5,
                    j === 0 ? 2 : -1,
                    chrome,
                    2.622,
                );
            }

            buildCargoDoor(builder, 18.617, 0.164, 4.772, 0.034, 3.285, 0x8a_88_82);
            buildCondensers(builder, 10.428, 0.165, 3.113, 3);
        }

        if (i === 3) {
            buildCladding(builder, 0, 0.118, w, -0.312, 3.762, zinc);

            for (const x of [-9.362, 8.113]) {
                buildCargoDoor(builder, x, 0.163, 4.28, 0.051, 3.41, 0x61_70_78);
            }

            buildOfficeLights(builder, 0, 0.214, 5, 0.874, 1.111, 1.827);
        }
    });

    buildRooftopEquipment(builder, building.w, building.l, top, 4);
    box(builder.matte, ivory, 3.171, top + 0.849, -3.01, 13.468, 1.94, 5.551);
    box(metal, chrome, 3.171, top + 1.835, -3.01, 13.644, 0.107, 5.826);

    buildRoadSignGroup(builder, [[-24.638, 16.129, half, 'access']]);
    paintAccessibleParkingSymbols(builder, [[-26.017, 16.12, half]]);

    // шлагбаум у табачного киоска
    builder.pose(-21.781, 0, 22.921, half, () => {
        box(metal, 0x31_50_84, -3.712, 0.876, 0, 0.687, 1.984, 0.565);

        for (let i = 0; i < 16; i++) {
            box(metal, i % 2 ? red : ivory, -3.463 + i * 0.43, 1.133, 0.044, 0.433, 0.117, 0.143);
        }

        box(metal, gun, 3.038, 0.534, 0.029, 0.087, 1.19, 0.137);

        for (const x of [-3.566, 3.626]) {
            const blue = 0x2a_4b_81;
            box(metal, blue, x, 1.31, 0, 0.186, 2.813, 0.223);
            box(metal, blue, x, 1.036, -1.481, 0.092, 2.19, 2.91);

            for (let i = 0; i < 20; i++) {
                box(metal, blue, x, 1.251, -0.157 - i * 0.142, 0.133, 2.608, 0.031);
            }

            box(metal, blue, x, 2.512, -1.483, 0.135, 0.084, 2.926);
        }
    });
};
