import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {rampFlight, tracedWalls} from '../../../buildings/facades/civic-facades.js';

const BLUE = 0x24_58_a9;
const WHITE = 0xef_ef_eb;
const STEEL = 0x42_40_40;
const BRONZE = 0x64_48_41;
const ORANGE = [0xed_53_1e, 0xfd_8a_16, 0xe9_3e_1b, 0xff_ac_17, 0xef_68_22];

export const buildKosmonavtov16V = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        WHITE,
        (i, w, base) => {
            buildCladding(builder, 0, 0.06, w, base + 0.11, top, 0xd5_d9_d9, 1.03, 0.79);
            box(metal, BLUE, 0, top - 0.55, 0.11, w + 0.19, 1.15, 0.34);
            box(metal, STEEL, 0, top + 0.08, 0.03, w + 0.23, 0.12, 0.5);

            if (i === 7) {
                box(metal, WHITE, 0, top - 0.56, 0.29, w, 1.21, 0.09);

                buildChannelLetters(
                    builder,
                    'ОРТЕКА',
                    -4.58,
                    top - 0.58,
                    0.35,
                    5.37,
                    0.74,
                    0xe8_4b_20,
                );

                buildChannelLetters(
                    builder,
                    'ортопедический салон',
                    2.92,
                    top - 0.57,
                    0.35,
                    8.19,
                    0.36,
                    0x1e_86_83,
                );

                buildShopBay(builder, -3.76, 0.11, 6.85, base + 0.28, 2.86, {
                    n: 5,
                    door: 2,
                    frame: WHITE,
                    id: 2,
                });

                buildStoop(builder, -3.76, 0.24, 3.49, base + 0.28);

                for (const x of [1.32, 4.12, 6.55]) {
                    buildShopBay(builder, x, 0.11, 1.69, base + 0.83, 2.11, {
                        n: 2,
                        frame: WHITE,
                        id: 2,
                    });
                }
            } else if (i >= 2 && i <= 6) {
                buildShopBay(builder, 0, 0.1, w - 0.36, base + 0.27, 2.75, {
                    n: 2,
                    door: i === 4 ? 0 : -1,
                    leaves: 2,
                    frame: WHITE,
                    id: 2,
                });

                if (i === 4) {
                    buildStoop(builder, 0, 0.24, 2.67, base + 0.27);
                    box(metal, WHITE, 0, top - 0.56, 0.3, w, 1.05, 0.1);

                    buildChannelLetters(
                        builder,
                        'АПТЕКА',
                        0,
                        top - 0.56,
                        0.39,
                        w - 0.21,
                        0.47,
                        BLUE,
                    );
                }
            } else if (i === 8) {
                addAddressPlate(builder, 'проспект Космонавтов', '16В', -3.28, 2.49, 0.14);
            }
        },
        STEEL,
    );
};

// the coloured metal courses wrap the two glazed stairwells on the avenue
const clinicPanels = (builder, w, edge) => {
    const {box, metal} = builder;

    for (let row = 0; row < 10; row++) {
        const y = 0.92 + row * 1.26;
        let x = -w / 2;

        for (let col = 0; x < w / 2; col++) {
            const k = edge + row * 3 + col * 2;
            const size = Math.min(w / 2 - x, 2.34 + 1.1 * (k % 4));

            box(
                metal,
                ORANGE[k % 5],
                x + size / 2,
                y,
                0.06,
                Math.max(0.01, size - 0.012),
                1.247,
                0.16,
            );

            x += size;
        }
    }
};

export const buildKosmonavtov48 = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        ORANGE[0],
        (i, w, base) => {
            clinicPanels(builder, w, i);
            box(metal, STEEL, 0, top, 0.14, w + 0.28, 0.19, 0.52);

            if (i === 1) {
                for (const [x, width] of [
                    [-5.67, 6.21],
                    [4.47, 7.61],
                ]) {
                    box(metal, BRONZE, x, 6.4, 0.28, width + 0.77, 12.36, 0.63);

                    for (let j = 0; j < 3; j++) {
                        const entry = j === 0 && x > 0;

                        buildShopBay(
                            builder,
                            x,
                            0.64,
                            width,
                            j ? 4.51 + 3.85 * (j - 1) : base + 0.42,
                            j ? 3.71 : 3.83,
                            {
                                n: 6,
                                door: entry ? 2 : -1,
                                leaves: 2,
                                transom: j ? 1.9 : 2.53,
                                frame: STEEL,
                                id: 25,
                                tint: 0x98_a7_ab,
                            },
                        );
                    }
                }

                buildStoop(builder, 4.47, 0.77, 4.92, base + 0.42, 3);
                rampFlight(builder, 2.03, base + 0.42, 1.46, 5.34, 0.42, 1.37, Math.PI / 2);
                box(metal, BRONZE, 4.47, 4.32, 1.36, 8.46, 0.29, 2.43);
                buildEntryLights(builder, 4.47, 4.13, 2.18, 7.15);
                buildChannelLetters(builder, 'ЗДОРОВЬЕ', 4.47, 12.95, 0.69, 7.38, 0.69, WHITE);
                addAddressPlate(builder, 'проспект Космонавтов', '48', -0.75, 2.8, 0.26);
            } else if (i === 0 || i === 2) {
                const end = i === 0 ? -1 : 1;
                const span = i === 0 ? 9.11 : w - 3.33;
                const x = (end * (w - span - 2.21)) / 2;
                box(metal, BRONZE, x, 8.19, 0.34, span, 8.02, 0.68);

                for (let j = 0; j < 2; j++) {
                    buildShopBay(builder, x, 0.71, span - 0.76, 4.49 + j * 3.8, 3.56, {
                        n: Math.round(span / 1.42),
                        frame: STEEL,
                        id: 25,
                        tint: 0x92_9e_ae,
                    });
                }

                if (i === 2) {
                    buildShopBay(builder, 2.6, 0.21, 6.32, base + 0.11, 3.68, {
                        door: 2,
                        leaves: 2,
                        n: 6,
                        id: 25,
                    });
                }
            } else {
                buildCargoDoor(builder, 3.2, 0.17, 3.24, base);

                for (let j = 0; j < 5; j++) {
                    buildAirConditioner(builder, -8 + j * 1.78, 4.66, 0.3);
                }
            }
        },
        STEEL,
    );

    for (const x of [-7, 0, 7]) {
        box(metal, 0x8e_8e_8c, x, top + 0.58, -1.3, 4.52, 1.14, 2.68);
        box(metal, STEEL, x, top + 1.17, -1.3, 4.61, 0.13, 2.71);
    }
};

export const buildKosmonavtov50 = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    tracedWalls(
        builder,
        building,
        top,
        WHITE,
        (i, w, base) => {
            buildCladding(builder, 0, 0.04, w, base + 0.21, top, 0xb9_bf_c4);
            box(metal, STEEL, 0, top, 0.07, w + 0.32, 0.2, 0.42);

            if (i === 3) {
                for (let k = 0; k < 6; k++) {
                    const x = -11.71 + k * 4.64;
                    const door = k === 4;

                    buildShopBay(
                        builder,
                        x,
                        0.13,
                        door ? 3.87 : 2.72,
                        base + (door ? 0.1 : 1.13),
                        door ? 2.76 : 1.55,
                        {n: door ? 3 : 2, door: door ? 1 : -1, frame: STEEL, id: 26},
                    );
                }

                for (const [y, color] of [
                    [4.66, BLUE],
                    [4.12, 0xd5_45_29],
                ]) {
                    box(metal, color, -9.74, y, 0.14, 9.21, 0.48, 0.11);

                    builder.rod(
                        metal,
                        color,
                        [-5.16, y, 0.14],
                        [-3.76, y + 1.41, 0.14],
                        0.49,
                        0.12,
                    );

                    box(metal, color, 5.21, y + 1.41, 0.14, 18.06, 0.48, 0.11);
                }

                buildShopBay(builder, 4.89, 0.21, 17.68, 4.76, 1.57, {
                    n: 10,
                    sill: 0,
                    frame: WHITE,
                    id: 26,
                });

                addAddressPlate(builder, 'проспект Космонавтов', '50/7', 11.57, 3.21, 0.17);
            } else if (i === 4 || i === 0) {
                const wash = i === 0;
                const count = wash ? 3 : 4;
                const step = w / count;

                for (let j = 0; j < count; j++) {
                    const x = (j + 0.5 - count / 2) * step;
                    buildCargoDoor(builder, x, 0.12, 4.36, base + 0.06, 3.59, 0x46_49_49, false);
                    box(metal, 0xb8_33_21, x - step / 2 + 0.47, 1.99, 0.16, 0.84, 4.3, 0.49);
                }

                box(metal, wash ? 0xd2_4d_29 : 0xe8_79_35, 0, 4.91, 0.23, w, 1.61, 0.51);

                buildChannelLetters(
                    builder,
                    wash ? 'АВТОМОЙКА' : 'ШИНОМОНТАЖ',
                    0,
                    4.9,
                    0.52,
                    12.67,
                    0.94,
                    wash ? WHITE : STEEL,
                );

                box(metal, STEEL, 0, 4.04, 1.41, w + 0.17, 0.16, 3.18);
                buildEntryLights(builder, 0, 3.93, 2.49, w - 3.1, count);
            }
        },
        STEEL,
    );
};
