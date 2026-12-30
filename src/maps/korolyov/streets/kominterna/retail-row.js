import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {
    buildLowRiseHouse,
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildPharmacySign,
    buildStoop,
    buildEntryLights,
    buildCladding,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

import {buildKominternaMural} from './murals.js';

const {PI} = Math,
    half = PI * 0.5;

const ink = 0x28_2e_2f,
    maroon = 0x8c_35_30,
    white = 0xe6_e5_de;

const zinc = 0x97_9e_9f;
const brick = 0xd1_b9_95;
const plum = 0x87_43_44;
const green = 0x07_86_3a;

const udarnika = (builder, x, y, j, door) => {
    const u = x - 0.137;
    buildEntrance(builder, u, 0.155, y, {door, color: 0xdb_cc_ba, index: j + 1, posts: false});
    builder.box(builder.metal, 0x71_46_47, u, y + 2.737, 0.731, 2.426, 0.137, 1.426, 0, 0.105);
    builder.box(builder.metal, plum, u, y + 0.111, 0.464, 2.29, 0.311, 0.912);
    builder.box(builder.metal, maroon, u, y + 0.008, 0.97, 2.387, 0.131, 0.526);
};

export const buildKominternaShopRow = (builder, building) => {
    const {box, metal} = builder;
    const rear = building.id === 2247 || building.id === 2245;
    const accent = rear ? 0x99_69_53 : 0x9b_34_40;
    let color;

    if (building.id === 2248) {
        color = 0xf0_dd_a9;
    } else {
        color = rear ? 0xe0_d5_bd : 0xe9_e5_cd;
    }

    const d = building.l,
        {w} = building;

    const height = 2.936;

    buildLowRiseHouse(builder, building, {
        sections: 4,
        h: height,
        base: 0.713,
        color,
        brick: wallFinish.stucco,
        liner: plum,
        door: maroon,
        portal: udarnika,
        backs: rear ? [1] : [],
        fronts: [1, 4],
        paintedRails: [accent, accent, 0xb6_87_73],
        shutters: [
            [2, 1, 2],
            [0, 2, 2],
            [2, 1, 0],
            [1, 2, 2],
        ],
        roof: {hip: 5.257, lift: 1.168, guards: false, tint: 0x75_74_74, flues: 5},
        endWall: (p, side, width, base, top) => {
            buildElevation(p, {
                w: width,
                h: top - base,
                base,
                width: 0,
                tile: wallFinish.painted,
                color,
            });

            if (side === -1 && (building.id === 2246 || building.id === 2241)) {
                buildKominternaMural(
                    p,
                    building.id,
                    0,
                    (top + base) * 0.5,
                    0.054,
                    width - 0.267,
                    top - base - 0.086,
                );

                box(metal, 0xca_c0_a6, 0, top - 0.041, 0.072, width + 0.131, 0.148, 0.247);
            }

            return true;
        },
    });

    // крашеные металлические лотки на узких балконах вдоль Коминтерна
    if (!rear) {
        builder.pose(0, 0, -d * 0.5, PI, () => {
            for (let i = 0; i < 4; i++) {
                const n = w / 4;

                for (const j of [1, 4]) {
                    const x = (i - 1.5 + (j - 2.5) / 6) * n;

                    for (let l = 2; l <= 3; l++) {
                        if ((j + 2 * i + 3 * l) % 5 === 0) {
                            continue;
                        }

                        const y = 0.713 + l * height;
                        box(metal, accent, x, y + 0.551, 1.049, n / 6 - 0.064, 0.982, 0.11);
                        box(metal, 0x7d_31_3e, x, y + 1.052, 1.059, n / 6 - 0.007, 0.061, 0.132);
                    }
                }
            }

            box(metal, 0xb0_91_4f, 0, 3.193, 0.114, w + 0.096, 0.076, 0.087);
        });
    }
};

const strokeAd = (builder, x, n) => {
    const m = builder.graphic(`bonuses-${n}`, 182, 178, ctx => {
        ctx.fillStyle = '#fffbec';
        ctx.beginPath();
        ctx.arc(91, 89, 85, 0, 2 * PI);
        ctx.fill();
        ctx.font = '900 100px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = n === 0 ? '#e49524' : '#d42533';
        ctx.fillText(n === 0 ? '9⁹⁹' : '30', 91, 127, 148);
        ctx.fillStyle = '#554f43';
        ctx.font = 'bold 20px Arial';
        ctx.fillText(n ? 'МИНУТ' : 'РУБЛЕЙ', 91, 150);
    });

    builder.panel(m, 0xee_e7_d6, x, 1.849, 0.296, 1.319, 1.329);
};

const showroom = (builder, x, z) => {
    builder.level(127);

    for (const [i, t] of [-2.57, -0.657, 1.531, 3.468].entries()) {
        let color;

        if (i === 1) {
            color = 0xe9_90_21;
        } else {
            color = i === 2 ? 0x2d_81_92 : ink;
        }

        builder.pose(
            x + t,
            0.54,
            z,
            i % 2 ? half - 0.173 : half + 0.153,
            () => {
                buildBicycle(builder, builder.matte, color, false, true);
                builder.box(builder.metal, 0x26_2b_2c, 0, 0.449, 0.083, 0.167, 0.246, 0.298);
            },
            0.89,
        );
    }

    builder.level();
};

const shopStreet = (builder, w) => {
    const {metal, box} = builder;
    const l = -w * 0.5;
    const divider = 8.084;

    const center = (divider + l) * 0.5,
        width = divider - l;

    box(metal, 0x89_85_7d, 0, 0.256, 0.023, w, 0.839, 0.225);

    buildCladding(
        builder,
        center,
        0.139,
        width,
        0.386,
        3.404,
        0xb9_b9_b8,
        1.182,
        1.077,
        0x70_74_73,
    );

    box(metal, green, center, 3.89, 0.187, width + 0.132, 0.994, 0.507);
    box(metal, 0x99_a1_95, center, 4.432, 0.263, width + 0.269, 0.116, 0.551);

    for (const [x, span, id] of [
        [-25.347, 15.913, 2],
        [-13.674, 6.759, 2],
        [-2.132, 7.263, 16],
        [7.014, 1.764, 16],
    ]) {
        buildShopBay(builder, x, 0.225, span, 0.484, 2.897, {
            id,
            n: Math.round(span / 1.327),
            frame: white,
            sill: 0.231,
            transom: 2.131,
        });
    }

    buildPharmacySign(builder, -2.681, 3.841, 0.463, 0.882, 0.863);

    buildChannelLetters(
        builder,
        'АПТЕКА  ГОРЗДРАВ',
        -10.857,
        3.916,
        0.463,
        9.886,
        0.711,
        0xff_ff_ff,
        0x0a_63_36,
        0.086,
    );

    strokeAd(builder, -3.891, 0);
    strokeAd(builder, -0.681, 1);
    buildShowcaseBay(builder, -7.938, 0.236, 1.917, 0.473, 2, 2, 0, white, 2.797, 2);
    buildStoop(builder, -7.933, 0.261, 2.989, 0.462, 3, 0.161, 1.155);
    box(metal, green, 3.963, 1.919, 0.183, 4.049, 2.974, 0.172);
    buildShowcaseBay(builder, 3.817, 0.272, 2.011, 0.486, 16, 2, 0, green, 2.67, 2);
    buildChainLetters(builder, 'five', 3.688, 3.898, 0.457, 5.048, 0.897);
    buildStoop(builder, 3.833, 0.341, 3.419, 0.486, 3, 0.173, 1.362, 'right');
    ramp(builder, 2.191, 1.173, 0.481, 5.849, -1);

    for (const x of [1.046, 6.387]) {
        buildEntryLights(builder, x, 3.344, 0.382, 1.716, 1);
    }

    box(metal, maroon, 14.344, 1.937, 0.154, 12.473, 3.198, 0.171);
    box(metal, 0xc6_23_20, 14.431, 3.897, 0.199, 12.674, 0.991, 0.473);

    buildChannelLetters(
        builder,
        'Бристоль',
        10.896,
        3.884,
        0.476,
        4.862,
        0.731,
        0xff_ee_e0,
        0x8d_1c_1e,
        0.108,
    );

    buildShowcaseBay(builder, 9.626, 0.281, 2.236, 0.343, 17, 2, 0, white, 2.733, 2);
    buildStoop(builder, 9.626, 0.308, 2.545, 0.343, 3, 0.141, 1.102);
    buildShowcaseBay(builder, 15.742, 0.272, 9.123, 0.54, 17, 7, -1, white, 2.784);
    box(metal, 0xb1_1b_25, 27.343, 1.837, 0.137, 13.395, 3.256, 0.247);
    box(metal, white, 27.341, 3.917, 0.199, 13.394, 0.962, 0.493);
    box(metal, 0xee_1b_27, 22.857, 3.937, 0.444, 1.042, 1.017, 0.09);

    for (const [x, y, t] of [
        [22.69, 4.189, 'М'],
        [23.084, 4.189, 'Т'],
        [23.084, 3.718, 'С'],
    ]) {
        builder.panel(builder.letters(t), builder.light(white), x, y, 0.51, 0.31, 0.267);
    }

    buildShowcaseBay(builder, 22.921, 0.293, 1.478, 0.255, 29, 1, 0, 0xc7_17_24, 2.803);
    buildStoop(builder, 22.919, 0.343, 2.518, 0.249, 3, 0.145, 1.127);
    buildShowcaseBay(builder, 29.042, 0.28, 9.223, 0.382, 29, 6, -1, ink, 2.894);
    showroom(builder, 28.653, 0.624);
    addAddressPlate(builder, 'Коминтерна', '17', -w * 0.5 + 1.553, 4.996, 0.268);
};

const newShop = (builder, w, sign) => {
    const {box, metal} = builder;
    const y = 0.039;
    box(metal, 0xd4_66_21, 0, 1.935, 0.937, w + 0.174, 4.363, 1.975);
    buildShowcaseBay(builder, -2.36, 1.957, 8.48, y, 29, 8, 2, zinc, 3.104);
    buildShowcaseBay(builder, 3.163, 1.97, 2.399, y, 9, 2, 1, white, 3.11);
    buildShowcaseBay(builder, 5.417, 1.974, 1.945, y, 7, 2, 1, white, 3.093);
    sign(0, -2.294, 3.627, 2.159, 8.7, 0.869);
    sign(1, 3.138, 3.637, 2.16, 2.146, 0.773);
    sign(2, 5.411, 3.642, 2.166, 2.065, 0.798);
    buildStoop(builder, 0, 1.95, w + 0.169, y, 3, 0.155, 0.827, false);

    for (const x of [-4.689, -0.52]) {
        builder.pose(
            x,
            y + 0.069,
            2.418,
            half,
            () => buildBicycle(builder, builder.matte, x < -1 ? 0x7e_28_25 : ink, false, true),
            1,
            0,
            0.067,
        );
    }

    builder.pose(-6.803, 0, 1.001, half, () => {
        buildShowcaseBay(builder, 0, 0.08, 1.833, y, 29, 2, -1, zinc, 3.077);
    });

    buildEntryLights(builder, -2.415, 3.095, 2.197, 8.35, 5);
};

export const buildKominterna17 = (builder, building) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'komintern17', [
        ['ДРАЙВ МАСТЕР', 'e55519', 'f4f3e7', '', 'italic 900 106px Arial'],
        ['ШАРЫ', '781e54', 'f4e34c'],
        ['ОДЕЖДА ОБУВЬ', 'f5ca24', 'bd2121'],
    ]);

    const h = 2.849;
    const base = 4.404;
    const top = base + h * 4 + 0.514;

    buildArcadeShell(builder, corners(building, builder.f), top, brick, (k, w) => {
        const seed = building.seed + 0.149 * k;

        if (k === 0) {
            newShop(builder, w, sign);

            buildKominternaMural(
                builder,
                building.id,
                0,
                (4.242 + top - 0.32) * 0.5,
                0.105,
                w - 0.226,
                top - 4.562,
            );
        } else if (k === 2) {
            buildElevation(builder, {
                w,
                n: 2,
                z: 0.068,
                base,
                h,
                rows: 4,
                color: brick,
                tile: wallFinish.silicate,
                width: 1.621,
            });

            box(metal, green, 0, 3.871, 0.146, w, 0.942, 0.353);
            box(metal, 0x9c_9b_95, 0, 1.657, 0.124, w, 3.45, 0.212);
            buildShutter(builder, -2.186, 0.322, 1.596, 0.429, 2.437, 0x81_7e_73);
        } else {
            const street = k === 1;
            const tile = wallFinish.whiteBrick;

            buildElevation(builder, {
                w,
                n: 20,
                z: 0.071,
                base,
                h,
                rows: 4,
                color: brick,
                tile,
                width: 1.594,
                seed,
            });

            for (let j = 1; j < 20; j++) {
                if (j % 5 !== 0 && j % 5 !== 3) {
                    continue;
                }

                const x = w * ((j + 0.5) / 20 - 0.5);

                for (let i = 0; i < 4; i++) {
                    const chance = Math.abs(Math.sin(seed * 17.488 + j * 11.451 + i * 0.949));

                    builder.pose(x, base + h * i, 0.124, 0, () => {
                        let balconyType;

                        if (chance < 0.37) {
                            balconyType = 2;
                        } else {
                            balconyType = chance < 0.849 ? 0 : 1;
                        }

                        return buildLowRiseBalcony(builder, 2.642, h, balconyType, chance, false);
                    });
                }
            }

            buildElevation(builder, {
                w,
                h: 0.513,
                z: 0.078,
                base: top - 0.513,
                width: 0,
                color: 0xc2_a9_84,
                tile,
            });

            box(metal, 0xb5_b0_a1, 0, top - 0.146, 0.135, w + 0.169, 0.195, 0.213);

            if (street) {
                shopStreet(builder, w);
            } else {
                const y = 0.47;
                buildPlinth(builder, w, 0.076, y, -1, plum);

                buildElevation(builder, {
                    w,
                    n: 23,
                    z: 0.086,
                    base: y,
                    h: base - y,
                    color: brick,
                    tile,
                    width: 1.643,
                    height: 1.919,
                    seed,
                });

                for (let i = 0; i < 4; i++) {
                    const x = w * ((i + 0.5) / 4 - 0.5);

                    buildEntrance(builder, x, 0.147, 0, {
                        color: brick,
                        door: 0x66_26_25,
                        index: i + 1,
                        posts: false,
                    });

                    box(metal, maroon, x, 3.052, 0.948, 3.155, 0.162, 1.897, 0, 0.079);

                    if (i !== 0) {
                        buildAirConditioner(builder, x + 2.768, 4.451, 0.114);
                    }
                }
            }
        }

        buildRainPipe(builder, w * 0.5 - 0.212, top, 0.131);
    });

    buildHippedRoof(builder, building.w, building.l, top, {
        hip: 6.389,
        lift: 2.076,
        tint: 0x89_89_81,
        flues: 7,
        flue: 0xa3_60_48,
    });
};
