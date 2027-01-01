import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {marketDepth as depth, marketWings, marketOrigin} from './block-plan.js';
import {buildMarketRoof} from './market-roof.js';

const green = 0x29_99_4b;
const white = 0xec_ee_ea;
const steel = 0x95_98_9a;
const blue = 0x27_54_8e;
const half = Math.PI * 0.5;

const buildOfficeSigns = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'marks-west', [
        ['Я     Маркет', 'd12929', 'ffffff'],
        ['Диана', 'dadbd7', '199bb6', 'ХИМЧИСТКА', 'italic bold 80px Georgia'],
        ['ТИПОГРАФИЯ', 'd0ccc4', 'ffffff'],
        ['ТКАНИ', 'e1dccd', 'ad343a'],
        ['OZON', '52376d', 'ffffff'],
    ]);

    sign(0, -1.876, 13.859, 1.008, 4.421, 1.037);

    for (const [x, a] of [
        [-3.013, 0.498],
        [-2.747, -0.558],
        [-2.58, 0.574],
    ]) {
        box(metal, 0xff_d4_12, x, 13.865, 1.067, 0.193, 0.568, 0.076, 0, 0, a);
    }

    sign(1, 14.064, 13.872, 0.999, 4.728, 0.989);
    sign(2, 18.047, 10.564, 0.974, 5.571, 0.911);
    sign(3, -4.968, 9.561, 0.404, 1.793, 0.47, 0);
    sign(4, 3.951, 10.631, 0.992, 1.811, 0.486);
    box(metal, 0xae_3d_99, 5.222, 10.648, 0.927, 0.473, 0.537, 0.192);
    box(metal, 0xed_d8_e9, 5.223, 10.649, 1.036, 0.454, 0.064, 0.019, 0, 0, 0.415);

    // белый треугольник над входом поднимается до верхней фермы
    for (const s of [-1, 1]) {
        builder.rod(metal, white, [0, 13.365, 1.105], [s * 3.054, 7.199, 1.105], 0.506, 0.423);
        box(metal, steel, s * 2.091, 9.131, 0.587, 0.226, 0.219, 1.182);
    }
};

const buildPorch = builder => {
    const {box, metal} = builder;
    const width = 7.108;
    box(metal, green, 0, 3.571, 2.185, width, 7.306, 4.421);
    box(metal, steel, 0, 7.271, 3.184, width + 0.168, 0.211, 6.462);
    box(metal, white, 0, 3.743, 3.159, width + 0.176, 0.278, 6.464);
    box(metal, green, 0, 5.449, 4.837, width, 3.153, 1.225);
    buildCladding(builder, 0, 6.362, width + 0.071, 6.113, 7.297, green, 0.72, 0.588, 0x1e_55_39);

    builder.pose(
        0,
        3.911,
        5.602,
        0,
        () => {
            buildOfficeLights(builder, 0, 0.012, 5, 0.039, 1.359, 2.214, steel);
        },
        1,
        0.286,
    );

    for (const s of [-1, 1]) {
        builder.pose(s * 3.537, 0, 3.167, -s * half, () => {
            buildCladding(builder, 0, 0.071, 6.356, 3.935, 7.224, green, 0.744, 0.671, 0x27_65_4d);
            buildOfficeLights(builder, -s * 1.889, 0.152, 2, 4.031, 0.692, 1.929, steel);
            box(metal, steel, -s * 1.019, 5.403, 0.136, 0.122, 3.127, 0.108);
        });

        box(metal, white, s * 3.165, 2.068, 5.899, 0.416, 3.185, 0.443);
        box(metal, steel, s * 3.167, 0.761, 5.898, 0.462, 0.508, 0.489);
        buildShowcaseBay(builder, s * 2.416, 4.452, 1.714, 0.576, 7, 2, -1, white, 2.898);
    }

    buildShowcaseBay(builder, 0, 4.454, 2.909, 0.574, 1, 4, 1, white, 2.876, 2);
    buildEntryLights(builder, 0, 3.593, 5.587, 5.202, 4);
    buildStoop(builder, 0, 4.425, width, 0.571, 4, 0.144, 1.811);
    ramp(builder, -3.546, 5.943, 0.57, 2.532, -1);
};

const buildOptics = (builder, sign, isSide = false) => {
    const width = isSide ? 5.14 : 4.39;
    const count = isSide ? 6 : 5;

    buildShopBay(builder, 0, 0.175, width, 0.252, 2.574, {
        n: count,
        id: 12,
        sill: 0.076,
        frame: white,
    });

    if (!isSide) {
        sign(0, 0, 3.536, 1.061, 3.094, 0.688);
    }

    for (let i = 0; i < count; i++) {
        sign(
            (i % 5) + 1,
            width * ((i + 0.5) / count - 0.5),
            0.738,
            0.319,
            width / count - 0.126,
            0.627,
            0,
        );
    }
};

const buildMarketWing = (builder, isSouth, x, width) => {
    const {box, metal} = builder;
    box(metal, blue, x, 1.821, depth * 0.5, width, 4.483, depth);
    box(metal, steel, x, 4.072, depth * 0.5, width + 0.077, 0.193, depth + 0.076);

    const optics = buildStoreStrips(builder, 'marks-optics', [
        ['ОПТИКА', '165ca5', 'ffffff'],
        ['ОЧКИ', '1868ac', 'ffffff', 'ЗА 30 МИНУТ'],
        ['ПАЙКА', '1868ac', 'ffffff', 'И РЕМОНТ ОЧКОВ'],
        ['ГОТОВЫЕ ОЧКИ', '1868ac', 'ffffff', 'С ДИОПТРИЯМИ'],
        ['КОМПЬЮТЕРНЫЕ', '1868ac', 'ffffff', 'ОЧКИ'],
        ['КОНТАКТНЫЕ', '1868ac', 'ffffff', 'ЛИНЗЫ'],
    ]);

    builder.pose(x, 0, depth, 0, () =>
        buildMarketRoof(builder, width, isSouth ? 0 : 1, isSouth ? 1 : 0),
    );

    builder.pose(
        x + (isSouth ? 1 : -1) * width * 0.5,
        0,
        depth * 0.5,
        isSouth ? -half : half,
        () => {
            buildMarketRoof(builder, depth, isSouth ? 1 : 0, isSouth ? 0 : 1);

            if (isSouth) {
                buildOptics(builder, optics);
            }
        },
    );

    if (isSouth) {
        for (let i = 0; i < 3; i++) {
            const cx = 5.921 + 4.691 * i;

            buildShowcaseBay(
                builder,
                cx,
                depth + 0.089,
                4.551,
                0.254,
                i === 2 ? 12 : 7,
                4,
                i === 2 ? 2 : -1,
                white,
                2.591,
            );
        }

        builder.pose(20.219, 0, depth, 0, () => buildOptics(builder, optics, true));
        buildStoop(builder, 15.884, depth, 2.413, 0.258, 2, 0.127, 0.764);
        return;
    }

    for (let i = 0; i < 3; i++) {
        buildShowcaseBay(
            builder,
            -15.908 + 4.877 * i,
            depth + 0.089,
            4.756,
            0.276,
            17,
            5,
            i === 2 ? 1 : -1,
            steel,
            2.585,
        );
    }

    buildStoop(builder, -7.129, depth, 1.773, 0.268, 2, 0.134, 0.896, true);

    for (let i = 0; i < 3; i++) {
        buildEntryLights(builder, -15.908 + 4.877 * i, 2.864, depth + 0.462, 4.421, 2);
    }

    const z = depth + 1.092;

    buildChannelLetters(
        builder,
        'Улыбка радуги',
        -11.025,
        3.513,
        z,
        7.716,
        0.498,
        0xe3_35_60,
        0x78_2b_47,
    );

    for (const s of [-1, 1]) {
        const u = -11.023 + s * 5.537;

        buildChannelLetters(
            builder,
            s === 1 ? 'ТОВАРЫ ДЛЯ ДОМА' : 'КОСМЕТИКА',
            u,
            3.479,
            z,
            3.029,
            0.21,
            0x97_48_95,
        );

        const bands = [
            0xc4_27_49, 0xe3_6e_29, 0xff_cd_18, 0x74_b9_43, 0x33_b0_da, 0x26_71_c1, 0x6a_3a_91,
        ];

        for (let j = 0; j < bands.length; j++) {
            box(metal, bands[j], u + (j - 3) * 0.419, 3.297, z, 0.382, 0.07, 0.124);
        }
    }
};

export const buildDomBytaEntrance = builder => {
    buildOfficeSigns(builder);
    buildPorch(builder);
};

export const registerMarketWings = block => {
    for (const [id, , l, r] of marketWings) {
        const x = (l + r) * 0.5;

        block(
            id,
            (builder, building) => {
                builder.pose(0, 0, 0, marketOrigin[2] - building.a, () => {
                    builder.pose(-x, 0, -(depth + 0.108) * 0.5, 0, () =>
                        buildMarketWing(builder, l > 0, x, r - l),
                    );
                });
            },
            0,
            925,
        );
    }
};
