import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {PIONERSKAYA_6_END_PORCH, pionerskaya6Entrances} from './pionerskaya-6-plan.js';

const BRICK = 0xd5_c9_ba;
const SAND = 0xde_b4_86;
const IRON = 0x54_50_4e;
const RED = 0x93_44_35;
const STEP = 2.81;
const BASE = 0.79;

const buildPorch = (builder, x, top) => {
    const {box, matte, metal} = builder;
    box(matte, SAND, x, 1.38, 1.17, 5.86, 3.43, 2.34);
    box(metal, IRON, x, 3.17, 1.18, 6.14, 0.18, 2.63);
    box(metal, RED, x + 1.35, 1.49, 2.37, 1.62, 2.51, 0.12);
    box(metal, IRON, x - 1.94, 1.29, 2.37, 0.99, 2.26, 0.13);
    box(metal, 0xde_d7_c6, x + 0.72, 1.49, 2.46, 0.09, 0.34, 0.08);
    box(builder.concrete, IRON, x + 1.35, 0.08, 2.59, 2.01, 0.32, 0.66);
    box(matte, BRICK, x, top + 0.94, -4.55, 6.71, 2.46, 4.19);
    box(metal, IRON, x, top + 2.21, -4.55, 6.96, 0.19, 4.47);
};

const buildLoggia = (builder, x, width) => {
    const {box, matte, metal} = builder;
    box(matte, BRICK, x, 13.46, 0.32, width, 25.48, 0.71);

    for (let k = 0; k < 9; k++) {
        const y = BASE + k * STEP;

        buildElevation(builder, {
            x,
            z: 0.72,
            base: y,
            w: width,
            h: STEP,
            n: 1,
            rows: 1,
            width: width - 0.47,
            height: 1.55,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.retrofit,
            color: BRICK,
            seed: Math.abs(Math.sin(k + x)),
        });

        box(metal, IRON, x, y + STEP - 0.08, 0.76, width, 0.074, 0.19);
    }
};

export const buildPionerskaya6 = (builder, building) => {
    const top = building.height;
    const {box, matte, metal} = builder;

    tracedWalls(
        builder,
        building,
        top,
        BRICK,
        (i, w) => {
            const run = (x, span, n, width = 1.74, height = 1.54) => {
                casements(builder, x, 0.08, span, 9, {
                    base: BASE,
                    cap: 1.29,
                    h: STEP,
                    width,
                    height,
                    n,
                    tint: BRICK,
                    plinth: RED,
                    seed: Math.abs(Math.sin(x + i)),
                });
            };

            if (i === 0) {
                for (const x of pionerskaya6Entrances) {
                    run(x, 5.73, 2, 1.31, 0.73);

                    for (const side of [-1, 1]) {
                        run(x + side * 8.63, 11.53, 4, 2.14);
                        buildCondenser(builder, x + side * 5.31, 9.34 + side * STEP, 0.17);
                    }

                    buildPorch(builder, x, top);
                    buildRainPipe(builder, x + 3.24, top);
                }
            } else if (i === 6) {
                run(0, w, 42);

                for (let j = 0; j < 5; j++) {
                    const x = ((j - 2) * w) / 5;
                    buildLoggia(builder, x - 4.49, 6.01);
                    buildLoggia(builder, x + 4.49, 6.01);
                    buildRainPipe(builder, x, top);
                }

                addAddressPlate(builder, 'Пионерская улица', '6', w / 2 - 2, 3.58, 0.22);
            } else {
                run(0, w, Math.max(1, Math.round(w / 3.04)), w > 8 ? 1.62 : 0);

                if (i === 1) {
                    buildPorch(builder, PIONERSKAYA_6_END_PORCH, top);
                } else if (i === 3) {
                    buildLoggia(builder, -9.48, 8.73);
                    buildLoggia(builder, 9.48, 8.73);
                }
            }

            for (const k of [3, 6]) {
                box(matte, RED, 0, BASE + k * STEP, 0.13, w, 0.13, 0.074);
            }

            box(metal, IRON, 0, top, 0.05, w + 0.38, 0.21, 0.57);
        },
        IRON,
    );
};
