import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, buildElevation} from '../../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {drawPyaterochkaLogo} from '../../../../../city/shops/retail-logos.js';
import {buildShopWindowDisplay} from '../../../buildings/shops/storefronts.js';
import {buildKomokKiosk} from '../komok-kiosk.js';
import {buildProspektSteppedApartments} from '../residential/stepped-apartments.js';
import {steppedBlockShops} from '../residential/stepped-block-shops.js';
import {buildProspektCafeVeranda} from '../residential/stepped-block-veranda.js';
import {steppedBlocksById, STEPPED_BLOCK_BASE_HEIGHT} from '../residential/stepped-blocks-plan.js';

import {buildArcadeBankCorner} from './arcade-bank.js';
import {buildArcadeGroceryYard} from './arcade-grocery-yard.js';

const {PI} = Math;
const street = 'проспект Королёва';
const iron = 0x5b_57_54;
const zinc = 0x9d_9f_9e;

const blue = 0x50_a7_c7,
    white = 0xee_ea_e6;

const serif = 'bold 80px Georgia';
const italic = 'italic bold 83px Georgia';

const financial = ctx => {
    ctx.save();
    ctx.translate(56, 24);
    ctx.transform(1, 0, -0.377, 1, 0, 0);
    ctx.fillStyle = '#22a1f2';

    for (let i = 0; i < 3; i++) {
        ctx.fillRect(0, i * 31, 95, 21);
    }

    ctx.restore();
};

const pet = ctx => {
    ctx.save();
    ctx.fillStyle = '#326344';
    ctx.beginPath();
    ctx.arc(93, 70, 53, 0, 2 * PI);
    ctx.fill();
    ctx.fillStyle = '#fff';

    for (const [x, z, r] of [
        [91, 83, 21],
        [128, 61, 9],
        [56, 61, 9],
        [78, 43, 9],
        [105, 43, 9],
        [108, 90, 12],
        [74, 90, 12],
    ]) {
        ctx.beginPath();
        ctx.arc(x, z, r, 0, 2 * PI);
        ctx.fill();
    }

    ctx.restore();
};

const print = [
    ['ВТБ  БАНК', '53585e', 'edf7ff', '', 'bold 91px Arial', financial],
    ['WILDBERRIES', '28292d', 'f7e5ef', 'пункт выдачи заказов'],
    ['СРОЧНЫЙ РЕМОНТ', '34343b', 'f9e8d1', 'телефоны  ·  планшеты'],
    ['ОТП БАНК', '265dab', 'ffffff'],
    ['ЧЕТЫРЕ ЛАПЫ', 'eb6828', 'fffdf3', '', '900 89px Arial', pet],
    ['Квартира 22а', '34363c', 'fff1cd', '', italic],
    ['max   ШУБЫ  |  КУРТКИ', '3a393c', 'ffe2df', '', 'bold 73px Arial'],
    ['Арт Букеты', '493e40', 'ffeddd', 'студия цветов', italic],
    ['САЛОН ОБУВИ', '26262b', 'efe9df', '', serif],
    ['MAKFINE', '26262b', 'ffffff', '', 'bold 67px Arial'],
    ['МКБ', '94989b', 'ffffff', '', 'bold 77px Arial'],
    ['GLANCE', 'e6e3de', '383336', 'коллекция женской одежды', serif],
    ['Д И К С И', 'ee6b13', 'fffdf3', '', '900 106px Arial'],
    ['lamoda', 'efecea', '26242b', 'пункт выдачи', '900 111px Arial'],
    ['КАРАНДАШ', 'f1eeec', 'bb2829', 'канцелярские товары'],
    ['ПЛАНЕТА ЗДОРОВЬЯ', 'dee4df', '207941', 'аптека'],
    ['ОВОЩИ ФРУКТЫ', 'bcb09d', '23802e'],
    ['OZON', '38477f', 'fff6fd', '', 'italic 900 111px Arial'],
    ['Пятёрочка', '156736', 'f2f7e9', '', '900 98px Arial', drawPyaterochkaLogo],
    ['МИР СЕРЕБРА', '422321', 'fffbea', 'ЮВЕЛИРНЫЙ САЛОН'],
    ['ЕРМОЛИНО', 'b6272b', 'fffdf2', 'НАТУРАЛЬНЫЕ ПРОДУКТЫ'],
    ['РУССКИЙ СТАНДАРТ БАНК', 'bf2229', 'fff8ef', '', 'bold 78px Arial'],
    ['ОБУВЬ   Rieker   ОБУВЬ', '19437b', 'ffffff'],
    ['ПОЧТА БАНК', '941e2b', 'faf4ed'],
    ['КОФЕЙНЯ', '383132', 'fffdf2', 'кофе с собой'],
    ['ВКУСВИЛЛ Кафе', '114337', '5ce17c'],
    ['Аптека   Живика', '12684c', 'fff2e1'],
    ['РоссельхозБанк', '13524c', 'ffffff'],
    ['Ёпонский городовой', '2c2627', 'ffead8', 'суши-бар', italic],
    ['t2    связь', '232222', 'f8f6f7'],
    ['МТС    ЦИФРОВАЯ ЭКОСИСТЕМА', '455a92', 'ffffff'],
    ['Uno Momento', '5f4032', 'f9ead8', 'пиццерия', italic],
    ['ПИЦЦЕРИЯ', '74583e', 'f7eacd', '', serif],
    ['КОМОК', 'd9d5bf', '32452c', 'кафе'],
    ['ОПТИКА', 'edede9', 'cd1521', 'ПОДБОР ОЧКОВ'],
    ['ОПТИКА', '989c77', 'f4e7cd'],
    ['ТАБАК', '362a25', 'fce5a2', '', serif],
    ['СДАЁТСЯ', '354181', 'f9e3bf', 'ПОМЕЩЕНИЕ В АРЕНДУ'],
    ['Ортокрафт', 'fbfbf9', '128344', 'ОРТОПЕДИЧЕСКИЙ ЦЕНТР'],
    ['МЕГАФОН', '147742', 'ffffff'],
    ['YOTA', '159dd4', 'ffffff'],
    ['BADEN', '26262b', 'ffffff', '', 'bold 70px Georgia'],
];

const basework = (builder, house) => {
    const {box, metal} = builder;

    for (const [x, u, z, v] of house.arcade) {
        const w = u - x;
        const a = (x + u) * 0.5;
        const b = (z + v) * 0.5;

        box(
            builder.concrete,
            0xcc_c6_bc,
            a,
            (STEPPED_BLOCK_BASE_HEIGHT - 2.287) * 0.5,
            b,
            w - 0.016,
            STEPPED_BLOCK_BASE_HEIGHT + 2.287,
            v - z - 0.073,
        );

        box(
            metal,
            0x59_56_55,
            a,
            STEPPED_BLOCK_BASE_HEIGHT - 0.023,
            b,
            w + 0.072,
            0.079,
            v - z + 0.122,
        );

        box(metal, iron, a, STEPPED_BLOCK_BASE_HEIGHT - 0.037, v, w, 0.095, 0.193);

        if (u < house.arcade.at(-1)[1] - 0.12) {
            const next = house.arcade.find(t => t[0] === u);

            if (next[2] !== z || next[3] !== v) {
                box(
                    metal,
                    zinc,
                    u,
                    STEPPED_BLOCK_BASE_HEIGHT - 0.068,
                    b,
                    0.146,
                    0.119,
                    v - z + 0.068,
                );
            }
        }
    }
};

const loading = (builder, house) => {
    const {box, metal, matte} = builder;
    const west = house.id === 64;
    const tile = 0xe0_bd_87;
    const [left, right, , end] = house.arcade[0];

    const append = west ? 50.631 : 49.834,
        w = right - left;

    const x = (left + right) * 0.5,
        z = (append + end) * 0.5;

    const high = west ? 6.24 : 6.496;

    builder.pose(x, 0, z, 0, () => {
        box(matte, tile, 0, (high - 2.165) * 0.5, 0, w, high + 2.165, end - append);
        box(metal, 0x52_4e_4b, 0, high + 0.022, 0, w + 0.123, 0.128, end - append + 0.137);

        for (const s of [-1, 1]) {
            const depth = end - append;

            builder.pose(s * w * 0.5, 0, 0, -PI * 0.5 * s, () => {
                buildElevation(builder, {
                    w: depth,
                    z: 0.048,
                    width: 0,
                    tile: wallFinish.tile,
                    color: tile,
                    base: -2.287,
                    h: high + 2.287,
                });

                box(builder.concrete, 0x8c_7c_75, 0, -0.817, 0.063, depth, 2.489, 0.206);
            });
        }

        builder.pose(0, 0, (end - append) * 0.5, 0, () => {
            buildElevation(builder, {
                w,
                z: 0.042,
                width: 0,
                tile: wallFinish.tile,
                color: tile,
                base: -2.03,
                h: high + 2.024,
            });

            box(matte, 0xca_95_62, 0, 0.151, 0.078, w, 2.943, 0.088);
            box(builder.concrete, 0x84_6e_63, 0, -0.864, 0.123, w, 2.441, 0.183);
            buildCondenser(builder, 0.176, 2.334, 0.206, 1, 1.076);
            buildCondenser(builder, 3.98, 2.334, 0.206, 1, 1.076);
        });
    });
};

// the artwork is fired into the small square tiles above the granite base of the atelier
const atelier = (builder, sign) => {
    const {box, metal, matte} = builder;

    const painting = builder.graphic('У ателье', 1024, 1024, (ctx, w, h) =>
        ctx.drawImage(builder.w.salon, 0, 0, w, h),
    );

    painting.map.anisotropy = 6;
    painting.bumpMap = painting.map;
    painting.bumpScale = 0.046;
    painting.emissiveIntensity = 0.013;

    builder.pose(-139.126, 0, 0, PI * 0.5, () => {
        builder.panel(painting, 0xff_fc_f6, 57.556, 2.387, 0.18, 5.313, 4.582);
        box(matte, 0x87_83_7c, 57.556, -0.199, 0.204, 5.376, 0.622, 0.14);
        box(metal, iron, 57.556, 4.747, 0.143, 5.474, 0.096, 0.268);
        box(builder.plaster, 0xca_c9_c4, 38.125, 1.573, 0.089, 13.218, 6.182, 0.227);
        box(builder.concrete, 0x84_87_86, 38.229, -0.141, 0.249, 13.366, 0.826, 0.189);

        for (const [x, y, w, h] of [
            [36.434, 2.725, 2.184, 0.694],
            [41.679, 2.826, 2.756, 0.613],
        ]) {
            box(metal, 0x8e_92_8c, x, y, 0.286, w + 0.147, h + 0.118, 0.183);
            box(builder.glass, 0x30_41_4d, x, y, 0.402, w, h, 0.064);
        }

        for (const [x, y] of [
            [39.08, 3.407],
            [39.18, 2.281],
            [40.204, 3.321],
            [43.51, 3.258],
            [43.558, 2.135],
        ]) {
            buildCondenser(builder, x, y, 0.191, x > 40 ? -1 : 1, 0.866);
        }

        box(matte, white, 33.722, 4.395, 0.28, 4.214, 1.453, 0.213);
        sign(34, 33.722, 4.469, 0.434, 4.135, 1.218, 0.06);

        builder.pose(32.665, 3.217, 0.655, -PI * 0.5, () => {
            sign(17, 0, 0, 0.085, 1.08, 0.621);
            builder.pose(0, 0, 0, PI, () => sign(17, 0, 0, 0.086, 1.08, 0.621));
        });

        box(metal, 0x72_49_4a, 54.412, 2.361, 0.193, 0.661, 4.756, 0.124);
        sign(17, 54.399, 2.525, 0.302, 0.688, 0.476);
        box(builder.matte, 0xf5_c8_34, 49.34, 3.174, 0.334, 5.875, 0.563, 0.082);

        for (let i = 0; i < 5; i++) {
            const u = 47.027 + i * 1.12;
            box(metal, white, u - 0.501, 3.158, 0.408, 0.076, 0.601, 0.04);

            builder.line(
                matte,
                0x4d_40_2b,
                [
                    [u - 0.185, 3.174, 0.399],
                    [u, 3.34, 0.399],
                    [u + 0.18, 3.188, 0.399],
                    [u, 3.014, 0.399],
                    [u - 0.185, 3.174, 0.399],
                ],
                0.037,
            );
        }
    });

    // aqua paint on the service wall by the passage to the library
    builder.pose(45.492, 0, -0.245, -PI * 0.5, () => {
        box(builder.plaster, blue, 0, 1.797, 0.053, 15.157, 5.782, 0.111);
        box(matte, 0x58_b8_b6, 0.487, 1.625, 0.119, 11.488, 1.561, 0.044);
        box(builder.concrete, 0x7d_8f_8e, 0, 0.033, 0.135, 15.101, 0.751, 0.12);

        for (const [x, w] of [
            [-5.649, 0.629],
            [3.418, 1.996],
        ]) {
            box(metal, 0x89_a4_af, x, 2.859, 0.198, w + 0.164, 0.614, 0.157);
            box(builder.glass, 0x34_55_61, x, 2.861, 0.292, w, 0.439, 0.132);
        }
    });

    builder.pose(45.507, 0, -19.958, -PI * 0.5, () => {
        box(metal, 0x17_66_41, 0, 4.126, 0.809, 0.416, 1.17, 0.142);
        box(metal, 0x17_66_41, 0, 4.126, 0.803, 1.172, 0.407, 0.132);
        box(builder.lamp, builder.light(0x20_bd_4a), 0, 4.126, 0.894, 0.343, 1.112, 0.053);
        box(builder.lamp, builder.light(0x20_bd_4a), 0, 4.126, 0.897, 1.109, 0.303, 0.053);
    });

    builder.pose(-29.982, 0, 7.072, PI, () =>
        addAddressPlate(builder, street, '22', -6.64, 4.823, 0.989),
    );
};

const backyard = (builder, house) => {
    const {box, metal} = builder;
    const west = house.id === 64;

    const runs = west
        ? [
              [-127.326, -79.819, 50.631],
              [-79.819, -47.127, 32.915],
              [-47.127, 5.208, 20.335],
              [5.208, 46.619, 7.849],
          ]
        : [
              [-126.345, -86.326, 49.834],
              [-86.326, -46.078, 31.107],
              [-46.078, 2.127, 19.612],
              [2.127, 45.492, 7.336],
          ];

    const paint = west ? 0xe5_bd_80 : 0xf2_d9_99;

    for (const [j, [x, u, v]] of runs.entries()) {
        const color = (j + Number(west)) % 2 === 0 ? paint : 0xe9_df_ca;

        const a = (x + u) * 0.5,
            span = u - x;

        builder.pose(a, 0, v, 0, () => {
            buildElevation(builder, {
                w: span,
                h: STEPPED_BLOCK_BASE_HEIGHT + 2.24,
                base: -2.24,
                z: 0.028,
                width: 0,
                tile: wallFinish.tile,
                color,
            });

            box(builder.concrete, 0x8a_6e_60, 0, -0.793, 0.152, span, 2.126, 0.255);

            for (const s of [-1, 1]) {
                const mid = (span * 0.5 - 1.771) * s;

                if (s < 0 && j === 1) {
                    continue;
                }

                box(metal, zinc, mid, 2.749, 0.121, 1.803, 0.653, 0.181);
                box(builder.glass, 0x35_41_4b, mid, 2.731, 0.218, 1.649, 0.501, 0.073);

                if (s > 0) {
                    buildCondenser(builder, mid - 2.321, 3.422, 0.038, -1, 0.961);
                }
            }

            for (const k of [-1, 1]) {
                buildRainPipe(builder, span * 0.475 * k, STEPPED_BLOCK_BASE_HEIGHT, 0.336, -0.632);
            }

            const band = j === 3 ? 0xc2_a1_58 : 0xe5_b5_37;
            const y = 3.817;

            builder.line(
                metal,
                band,
                [
                    [-span * 0.5, y + 0.212, 0.236],
                    [-span * 0.37, y + 0.212, 0.236],
                    [-span * 0.356, y, 0.236],
                    [span * 0.5, y, 0.236],
                ],
                0.107,
                0.11,
                6,
            );

            for (let i = 0; i < 6; i++) {
                box(metal, iron, ((i - 2.5) * span) / 6, y + 0.083, 0.157, 0.058, 0.311, 0.191);
            }
        });

        if (j) {
            const z = runs[j - 1][2];
            const d = z - v;

            builder.pose(x, 0, (z + v) * 0.5, -PI * 0.5, () => {
                buildElevation(builder, {
                    w: d,
                    z: 0.018,
                    h: STEPPED_BLOCK_BASE_HEIGHT + 2.334,
                    base: -2.334,
                    width: 0,
                    tile: wallFinish.squares,
                    color,
                });

                box(builder.concrete, 0x87_74_69, 0, -0.788, 0.124, d, 2.112, 0.178);

                for (const [k, h] of [
                    [-1, 2.988],
                    [1, 2.596],
                ]) {
                    const innerU = (d * 0.5 - 2.907) * k;

                    if (d < 6) {
                        continue;
                    }

                    box(metal, zinc, innerU, h, 0.068, 1.89, 0.632, 0.058);
                    box(builder.glass, 0x22_37_3b, innerU, h, 0.109, 1.793, 0.521, 0.02);
                    buildCondenser(builder, innerU - 1.664, h + 0.068, 0.1, -1, 0.851);
                }
            });
        }
    }

    for (const [i, [x, z]] of house.entries.entries()) {
        const y = builder.ground(x, z + 1.822);

        buildEntrance(builder, x, z + 0.211, y, {
            color: 0xd9_c6_99,
            door: i % 3 === 2 ? 0x22_4b_62 : 0x59_4a_42,
            index: i + 1,
            posts: false,
        });

        builder.pose(x, y, z, 0, () => {
            if (i % 2 === 0) {
                addAddressPlate(builder, street, house.number, 3.713, 2.941, 0.154);
            }

            box(metal, iron, 0, 3.322, 0.844, 4.128, 0.206, 1.643);
            box(metal, zinc, 0, 3.501, 0.845, 4.307, 0.188, 1.847, 0, 0.144);
        });
    }
};

const eastEnd = (builder, sign) => {
    buildArcadeBankCorner(builder);
    buildProspektCafeVeranda(builder);
    const {box, metal, matte} = builder;

    builder.pose(46.619, 0, -6.439, -PI * 0.5, () => {
        box(builder.plaster, 0xe3_dd_d7, 0, 1.648, 0.018, 28.432, 5.898, 0.123);
        box(builder.concrete, 0x8c_8a_83, 0, 0.072, 0.118, 28.422, 1.036, 0.159);

        for (const [j, x] of [1.874, 6.191, 10.451].entries()) {
            box(metal, iron, x, 1.831, 0.191, 4.186, 3.248, 0.226);
            box(metal, 0xf4_ee_e2, x, 1.761, 0.308, 3.914, 3.078, 0.158);
            builder.level(188);

            for (let i = 0; i < 17; i++) {
                box(metal, 0xc2_bd_b1, x, 0.453 + i * 0.171, 0.402, 3.865, 0.021, 0.029);
            }

            builder.level();

            if (j === 0) {
                box(matte, 0xa3_36_2a, x, 1.827, 0.431, 0.594, 0.212, 0.078);
            }
        }

        for (const s of [-1, 1]) {
            buildRainPipe(builder, s * 13.612, 4.662, 0.327, 0.218);
        }
    });

    builder.pose(-140.137, 0, 49.7925, PI * 0.5, () => {
        buildElevation(builder, {
            w: 22.709,
            h: 6.898,
            base: -2.222,
            z: 0.152,
            tile: wallFinish.tile,
            width: 0,
            color: 0xdf_be_83,
        });

        addAddressPlate(builder, street, '20', -9.647, 2.892, 0.267);
    });

    buildArcadeGroceryYard(builder, sign);
    buildKomokKiosk(builder);
};

export const buildKorolyova20And22Arcades = (builder, building) => {
    const house = steppedBlocksById.get(building.id);
    const sign = buildStoreStrips(builder, 'проспект 20–22', print);
    buildProspektSteppedApartments(builder, house);
    basework(builder, house);
    loading(builder, house);

    for (const bay of steppedBlockShops.get(building.id)) {
        builder.pose(bay.x, 0, bay.z, bay.a, () =>
            buildShopWindowDisplay(builder, sign, bay.w, bay),
        );
    }

    backyard(builder, house);

    if (building.id === 59) {
        atelier(builder, sign);
    } else {
        eastEnd(builder, sign);
    }
};
