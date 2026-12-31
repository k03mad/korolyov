import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    buildStoop,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, rampFlight, tracedWalls} from '../../buildings/facades/civic-facades.js';

const CLAY = 0xc3_82_47;
const SAND = 0xec_cf_8a;
const COFFEE = 0x68_42_35;
const BRONZE = 0x41_32_2b;
const IVORY = 0xff_f2_d8;
const RUBY = 0xa5_28_31;
const HEIGHT = 14.91;

// alternating rings give the roof its triangular facets
const buildSofiaDome = builder => {
    const {metal, drum, skin} = builder;

    const ring = (k, j) => {
        const angle = ((j + (k % 2) * 0.5) * Math.PI) / 8;
        const radius = 7.61 * Math.cos((k * Math.PI) / 10);

        return [
            16.21 + Math.sin(angle) * radius,
            HEIGHT + 0.42 + 4.61 * Math.sin((k * Math.PI) / 10),
            Math.cos(angle) * radius,
        ];
    };

    const colors = [0xe8_db_bf, 0xd9_c8_ac, 0xf2_e7_cf, 0xd1_c2_ab];
    drum(metal, COFFEE, 16.21, HEIGHT + 0.24, 0, 7.73, 0.55, 7.73, 32);

    for (let k = 0; k < 5; k++) {
        for (let j = 0; j < 16; j++) {
            const a = ring(k, j);
            const b = ring(k, j + 1);
            const c = ring(k + 1, j + (k % 2));
            const d = ring(k + 1, j + 1 + (k % 2));

            skin(metal, colors[(j + k) % 4], [
                [a, b],
                [c, c],
            ]);

            if (k < 4) {
                skin(metal, colors[(j + 3 * k + 1) % 4], [
                    [b, b],
                    [c, d],
                ]);
            }
        }
    }

    drum(metal, BRONZE, 16.21, HEIGHT + 5.26, 0, 0.43, 0.61, 0.43, 12);
    drum(metal, COFFEE, 16.21, HEIGHT + 5.69, 0, 0.68, 0.31, 0.05, 12);
};

const sign = (builder, text, x, y, z, w, color, ink = IVORY) => {
    builder.box(builder.metal, color, x, y, z, w, 0.87, 0.19);
    buildChannelLetters(builder, text, x, y, z + 0.11, w - 0.38, 0.49, ink);
};

const buildRestaurantSign = (builder, x, y, z, w) => {
    builder.box(builder.metal, 0xc0_64_43, x, y, z, w, 0.89, 0.187);

    for (const s of [-1, 1]) {
        buildChannelLetters(
            builder,
            s < 0 ? 'ЯП' : 'ША',
            x + s * w * 0.287,
            y,
            z + 0.125,
            w * 0.363,
            0.632,
            0xfc_e7_c1,
            RUBY,
            0.071,
        );
    }

    builder.orb(builder.matte, 0xc1_16_27, x, y, z + 0.171, 0.412, 0.412, 0.077, 20);
};

const buildSofiaFront = (builder, w, base) => {
    const {box, metal, matte} = builder;
    const step = (w / 2 - 7) / 3;
    const sill = 0.94;
    const wing = (side, i) => side * (7 + (i + 0.5) * step);

    for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const x = wing(side, i);
            buildCladding(builder, x, 0.24, step - 0.77, 0.41, 13.82, SAND, 1.26, 1.02, 0xba_9b_61);

            for (let j = 0; j < 3; j++) {
                const y = sill + j * 4.28;
                const groundRoom = side < 0 ? 23 : 17;
                const id = j ? 15 : groundRoom;

                buildShopBay(builder, x, 0.3, step - 1.96, y, 3.42, {
                    n: 4,
                    frame: BRONZE,
                    tint: 0x8e_9d_a6,
                    transom: 2.74,
                    id,
                    sill: 0.05,
                });

                box(metal, COFFEE, x, y, 0.35, step - 1.71, 0.13, 0.52);
            }

            box(matte, CLAY, x + (side * step) / 2, 7.21, 0.27, 0.83, 13.43, 0.53);
        }

        for (const [x, span] of [
            [4.83, 2.42],
            [6.63, 0.83],
        ]) {
            box(matte, SAND, x * side, 7.19, 0.43, span + 0.25, 13.32, 0.93);

            if (span > 1) {
                buildShopBay(builder, x * side, 0.94, span, 0.81, 12.39, {
                    n: 2,
                    transom: 6.66,
                    frame: BRONZE,
                    tint: 0x78_82_93,
                    id: 7,
                });
            }
        }

        for (const x of [3.15, 6.49]) {
            box(matte, CLAY, x * side, 7.3, 0.68, 0.66, 13.72, 1.39);
        }
    }

    buildShopBay(builder, 0, 0.95, 5.79, 0.84, 3.67, {
        n: 6,
        door: 2,
        leaves: 2,
        frame: BRONZE,
        id: 7,
    });

    buildShopBay(builder, 0, 0.73, 5.79, 5.19, 8.19, {
        n: 3,
        transom: 4.11,
        frame: BRONZE,
        id: 7,
        tint: 0x76_83_98,
    });

    box(metal, COFFEE, 0, 4.91, 1.14, 6.59, 0.96, 1.67);
    buildChannelLetters(builder, 'ТОРГОВЫЙ ЦЕНТР', 0, 4.91, 2.01, 5.94, 0.52, IVORY);
    buildEntryLights(builder, 0, 4.39, 1.72, 5.64);
    buildStoop(builder, 0, 1.08, 6.29, 0.84, 6, (0.84 - base) / 6, 1.58, false);
    rampFlight(builder, -3.12, 0.84, 1.85, 7.39, 0.84 - base, 1.36, Math.PI / 2);
    box(metal, CLAY, 0, 14.12, 0.66, w + 0.39, 1.22, 1.41);
    buildChannelLetters(builder, 'СОФИЯ', 0, 14.16, 1.41, 6.67, 1.02, IVORY);

    for (const i of [1, 2]) {
        buildRestaurantSign(builder, wing(-1, i), 4.78, 0.51, 4.51);
    }

    sign(builder, 'РЕМОНТ ТЕЛЕФОНОВ', wing(-1, 2), 9.02, 0.5, 5.18, BRONZE, 0xd6_37_29);
    sign(builder, 'SAHAR & VOSK', wing(-1, 0), 9.02, 0.5, 5.18, IVORY, BRONZE);
    sign(builder, 'МУЖСКАЯ ОДЕЖДА', wing(1, 1), 9.02, 0.5, 5.21, BRONZE);
    sign(builder, 'БРИСТОЛЬ', wing(1, 2), 4.78, 0.5, 5.19, RUBY);
    sign(builder, 'WILDBERRIES', wing(1, 2), 9.02, 0.5, 5.16, IVORY, 0x97_29_80);
    sign(builder, 'СТУДИЯ ЗАГАРА', wing(1, 0), 9.02, 0.5, 5.24, 0x35_97_a3);
    addAddressPlate(builder, 'Октябрьский бульвар', '22', -w / 2 + 0.6, 3.36, 0.63);
};

export const buildSofia = (builder, building) => {
    const {box, metal, matte, pose} = builder;

    tracedWalls(
        builder,
        building,
        HEIGHT,
        CLAY,
        (i, w, base) => {
            buildCladding(builder, 0, 0.08, w, base, HEIGHT, CLAY, 1.31, 1.04, 0x9b_69_45);
            box(metal, COFFEE, 0, 0.24, 0.11, w + 0.2, 0.61, 0.39);
            box(metal, COFFEE, 0, HEIGHT, 0.14, w + 0.7, 0.24, 0.89);

            if (!i) {
                buildSofiaFront(builder, w, base);
                box(metal, COFFEE, 0, HEIGHT, 1.01, w + 0.76, 0.27, 1.31);
            } else if (i === 1) {
                for (let k = 0; k < 3; k++) {
                    buildShopBay(builder, 0.5, 0.42, 6.42, 0.52 + k * 4.32, 3.74, {
                        n: 4,
                        id: 23,
                        frame: BRONZE,
                        door: k ? -1 : 1,
                        leaves: 2,
                    });
                }

                buildRestaurantSign(builder, 0.5, 4.69, 0.64, 5.64);
                buildStoop(builder, 0.5, 0.54, 4.83, 0.52, 4);
                sign(builder, 'БАРБЕРШОП', 6.48, 9.09, 0.28, 4.67, BRONZE);
                box(metal, 0x8b_2a_8e, 6.48, 7.96, 0.31, 4.67, 0.97, 0.27);
                buildChainLetters(builder, 'ozon', 6.48, 7.96, 0.49, 3.56, 0.77);
                sign(builder, 'ТУРАГЕНТСТВО', 6.48, 6.81, 0.28, 4.67, 0x2a_51_92);
                sign(builder, 'ПЛАНЕТА ЮВЕЛИР', 6.48, 5.64, 0.28, 4.67, COFFEE);
            } else if (i === 2) {
                casements(builder, 0, 0.18, w, 2, {
                    base: 5.03,
                    plinth: false,
                    cap: 0,
                    h: 4.32,
                    height: 1.31,
                    width: 0.94,
                    n: 16,
                    tint: CLAY,
                    sill: false,
                    seed: 1.57,
                });

                buildCargoDoor(builder, 8.61, 0.16, 3.04, base);
            } else {
                for (const y of [5.12, 9.37]) {
                    buildShopBay(builder, 0, 0.17, 7.4, y, 3.27, {n: 5, id: 15, frame: BRONZE});
                }
            }
        },
        COFFEE,
    );

    box(matte, CLAY, 0, HEIGHT + 1.16, -1.02, 16.3, 2.81, 16.1);
    box(metal, COFFEE, 0, HEIGHT + 2.67, -1.02, 16.93, 0.24, 16.69);

    pose(0, HEIGHT, -9.1, Math.PI, () => {
        for (const x of [-5.64, 0, 5.64]) {
            buildShopBay(builder, x, 0.08, 4.41, 0, 2.17, {n: 3, id: 7, frame: BRONZE});
        }
    });

    buildSofiaDome(builder);
};
