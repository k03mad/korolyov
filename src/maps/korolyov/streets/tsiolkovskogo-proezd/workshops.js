import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {gateFences, panelFenceRuns, fenceLine, workshopReturns} from './canal-plan.js';

const PEARL = 0xe9_e8_e4;
const GRAPHITE = 0x37_38_3e;
const STEEL = 0x9b_9e_9d;
const WOOD = 0xb7_88_72;
const RED = 0xc4_23_21;
const MINT = 0xa2_c6_b5;

const GATES = [
    'ШИНОМОНТАЖ',
    'ДЕТЕЙЛИНГ',
    'МОЙКА',
    'МОЙКА',
    'МОЙКА',
    '',
    'ЭЛЕКТРИКА',
    'КУЗОВНОЙ',
    'МАЛЯРНЫЙ',
    'СЛЕСАРНЫЙ',
    'СХОД-РАЗВАЛ',
];

const buildWorkshopGate = (builder, x, base, title, glazed) => {
    const {box, metal} = builder;
    box(metal, GRAPHITE, x, 4.26, 0.19, 3.94, 1.16, 0.29);

    for (let k = 0; k < 10; k++) {
        box(metal, 0x55_59_5c, x, 3.78 + k * 0.108, 0.36, 3.89, 0.04, 0.061);
    }

    buildChannelLetters(builder, title, x, 4.26, 0.43, 3.67, 0.49, PEARL);

    if (glazed) {
        buildShopBay(builder, x, 0.26, 3.87, base + 0.03, 3.63 - base, {
            n: 2,
            id: 26,
            transom: 2.98,
            frame: GRAPHITE,
            sill: 0.04,
            tint: 0x64_67_70,
        });
    } else {
        buildCargoDoor(builder, x, 0.21, 3.85, base + 0.04, 3.62 - base, 0xb8_b8_b7, false);

        for (const shift of [-1.22, 0, 1.22]) {
            box(metal, GRAPHITE, x + shift, 2.63, 0.42, 1.15, 0.41, 0.07);
        }
    }

    buildEntryLights(builder, x, 3.61, 0.52, 3.84, 1);
};

export const buildCanalWorkshop = (builder, building) => {
    const {box, matte, metal} = builder;

    tracedWalls(
        builder,
        building,
        5.78,
        PEARL,
        (i, w, base) => {
            buildCladding(builder, 0, 0.08, w, base, 5.78, PEARL, 1.33, 1.02, STEEL);
            box(metal, STEEL, 0, 5.81, 0.11, w + 0.32, 0.15, 0.51);

            if (i !== 2) {
                if (!i) {
                    for (const x of [-18.2, 0, 18.2]) {
                        buildCargoDoor(builder, x, 0.2, 3.86, base);
                    }
                }

                return;
            }

            for (const [k, title] of GATES.entries()) {
                if (title) {
                    buildWorkshopGate(
                        builder,
                        (k - 5) * 5,
                        base,
                        title,
                        [0, 1, 3, 7, 9].includes(k),
                    );
                }
            }

            box(matte, WOOD, 0, 2.72, 0.22, 4.96, 6.08, 0.39);
            builder.level(168);

            for (let j = -13; j <= 13; j++) {
                box(metal, 0x91_61_48, j * 0.18, 2.87, 0.45, 0.073, 5.72, 0.094);
            }

            builder.level();

            buildShopBay(builder, 0, 0.58, 2.22, base + 0.05, 2.72, {
                n: 2,
                door: 0,
                leaves: 2,
                id: 26,
                sill: 0.02,
            });

            box(metal, WOOD, 0, 4.06, 1.04, 4.56, 0.19, 1.92);
            buildChannelLetters(builder, 'STAGE', 0, 3.35, 0.63, 3.26, 0.78, PEARL);
            buildChannelLetters(builder, 'АВТОМОЙКА', 0, 5.31, 0.61, 4.01, 0.51, PEARL);
            buildChannelLetters(builder, 'ТЕХЦЕНТР', 0, 4.71, 0.61, 3.76, 0.51, PEARL);
            addAddressPlate(builder, 'проезд Циолковского', '9', -25.97, 5.29, 0.23);
        },
        STEEL,
    );

    box(matte, PEARL, 0, 7.21, -1.32, 35.6, 3.02, 10.96);
    box(metal, STEEL, 0, 8.78, -1.32, 35.91, 0.17, 11.19);

    for (let k = -4; k <= 4; k++) {
        buildShopBay(builder, k * 3.89, 4.25, 3.06, 6.1, 2.13, {
            n: 2,
            id: 7,
            frame: STEEL,
            transom: 1.6,
        });
    }

    for (let k = -6; k <= 6; k++) {
        box(metal, PEARL, 1.68 * k, 7.29, 6.55, 0.13, 2.79, 0.14);
        box(metal, PEARL, 1.68 * k, 8.69, 5.31, 0.13, 0.14, 2.63);
    }

    for (let k = 0; k <= 6; k++) {
        box(metal, PEARL, 0, 8.67, 4.27 + k * 0.4, 20.48, 0.13, 0.11);
    }
};

export const buildCanalGarage = (builder, building) => {
    const {metal, box} = builder;

    tracedWalls(
        builder,
        building,
        3.91,
        RED,
        (i, w, base) => {
            buildCladding(builder, 0, 0.08, w, base, 3.89, RED, 0.31, 3.84, 0x9f_24_22);

            if (!i) {
                buildCargoDoor(builder, 0, 0.17, 4.68, base, 3.31, 0x51_6c_61);
                box(metal, RED, 0, 4.29, 0.14, 7.46, 1.15, 0.24);
                buildChannelLetters(builder, 'АВТОСЕРВИС', 0, 4.33, 0.37, 6.42, 0.63, PEARL);
            }
        },
        RED,
    );

    buildSlateRoof(builder, building.w, building.l, 3.94, 1.54, RED, 0);
};

export const buildWorkshopGatehouse = (builder, building) => {
    const green = 0x28_66_3b;

    tracedWalls(
        builder,
        building,
        3.05,
        green,
        (i, w, base) => {
            buildCladding(builder, 0, 0.015, w, base, 3.05, green, 0.16, 3.22, 0x24_4a_37);

            if (i === 1 || i === 0) {
                buildShopBay(builder, i === 1 ? 1.27 : 0, 0.13, i === 1 ? 1.26 : 2.14, 1.12, 1.14, {
                    n: 2,
                    id: 7,
                    frame: STEEL,
                    sill: 0.03,
                });
            }
        },
        green,
    );

    buildSlateRoof(builder, building.w + 0.5, building.l + 0.47, 3.14, 0.93, 0x96_37_49, 0);

    for (const points of gateFences) {
        buildConstructionFence(builder, points, {tint: MINT, high: 2.35});
    }
};

export const buildCanalFence = builder => {
    const {box, metal, concrete, ground, level} = builder;
    const z = fenceLine;

    for (const [left, right] of panelFenceRuns) {
        const n = Math.round((right - left) / 3.87);
        const w = (right - left) / n;

        for (let j = 0; j < n; j++) {
            const x = left + (j + 0.5) * w;
            const y = ground(x, z);
            const tint = j % 4 ? MINT : 0xb1_c7_b6;
            box(concrete, tint, x, y + 1.13, z, w, 2.49, 0.17);
            box(concrete, 0x82_a0_90, x - w / 2, y + 1.21, z, 0.21, 2.69, 0.31);
            box(metal, GRAPHITE, x, y + 2.72, z, w + 0.06, 0.051, 0.051);
            box(metal, GRAPHITE, x - w / 2, y + 2.55, z, 0.053, 0.63, 0.06);
            level(154);

            for (let row = 0; row < 3; row++) {
                for (let k = 0; k < 5; k++) {
                    box(
                        concrete,
                        tint,
                        x + ((k - 2) * (w - 0.28)) / 5,
                        y + 0.51 + row * 0.72,
                        z + 0.11,
                        0.47,
                        0.47,
                        0.071,
                        0,
                        0,
                        Math.PI / 4,
                    );
                }
            }

            level();
        }
    }

    buildConstructionFence(
        builder,
        [
            [-76, z],
            [-61, z],
        ],
        {tint: STEEL},
    );

    for (const points of workshopReturns) {
        buildConstructionFence(builder, points, {tint: PEARL, high: 2.63});
    }

    for (const x of [129, 141]) {
        buildConstructionFence(
            builder,
            [
                [x, z],
                [x, 6.6],
            ],
            {tint: RED, high: 2.1},
        );
    }
};
