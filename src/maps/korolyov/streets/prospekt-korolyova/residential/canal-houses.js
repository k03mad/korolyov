import {
    addAddressPlate,
    buildBalconies,
    buildCondenser,
    buildEntrance,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {getSectionCentres, canalSlabs} from './canal-houses-plan.js';

const BRICK = 0xc5_71_4c,
    CREAM = 0xd9_ab_88,
    PLUM = 0x8e_33_31;

const TRIM = 0x61_58_55;
const STEP = 2.812;
const SILL = 0.82;

const buildCellar = (builder, x, y) => {
    const {box, metal, matte} = builder;
    box(matte, PLUM, x, y + 0.31, 1.14, 2.14, 1.03, 2.32);
    box(metal, TRIM, x, y + 1.18, 1.17, 2.26, 0.12, 2.64, 0, 0.36);
    box(metal, 0x68_64_61, x, y + 1.23, 1.18, 0.071, 0.09, 2.62, 0, 0.36);
};

export const buildCanalHouse = (builder, building) => {
    const {box, matte, metal} = builder;
    const {id, height} = building;
    const [, count] = canalSlabs.find(([key]) => key === id);
    const isBrick = id === 2668;
    const tint = isBrick ? BRICK : CREAM;
    const tile = isBrick ? wallFinish.brick : wallFinish.tile;
    const plinth = isBrick ? PLUM : 0x55_41_40;

    tracedWalls(
        builder,
        building,
        height,
        tint,
        (i, w, base) => {
            const run = (x, span, n, width = 1.58, windowHeight = 1.48) => {
                casements(builder, x, 0.08, span, 9, {
                    base: SILL,
                    h: STEP,
                    cap: height - SILL - 9 * STEP,
                    n,
                    width,
                    height: windowHeight,
                    tint,
                    tile,
                    plinth,
                    kind: wallStyle.flat,
                    seed: Math.abs(Math.sin(x + i + 0.53)),
                });
            };

            const balcony = (x, span, first = 1, n = 1) => {
                buildBalconies(builder, {
                    x,
                    z: 0.14,
                    w: span,
                    base: SILL + first * STEP,
                    h: STEP,
                    rows: 9 - first,
                    n,
                    depth: isBrick ? 1.09 : 1.28,
                    color: isBrick ? 0xc0_ba_af : 0xda_d1_c6,
                    seed: Math.abs(Math.cos(x + i)),
                    kind: isBrick ? wallStyle.balcony : wallStyle.retrofit,
                });
            };

            if (i % 2) {
                if (isBrick) {
                    run(0, w, 3, 0);

                    if (i === 1) {
                        addAddressPlate(
                            builder,
                            building.street,
                            building.number,
                            5.51,
                            3.54,
                            0.17,
                        );
                    }
                } else {
                    run(0, w, 4, 0);
                    balcony(-3.16, 6.12, 0, 2);
                    balcony(3.16, 6.12, 0, 2);
                }

                return;
            }

            const pitch = w / count;

            for (const [k, x] of getSectionCentres(w, count).entries()) {
                if (i === 0) {
                    run(x, 3.36, 1, isBrick ? 1.61 : 2.33, isBrick ? 1.24 : 0.66);

                    for (const sign of [-1, 1]) {
                        const side = (pitch - 3.36) * 0.5;

                        run(
                            x + sign * (1.68 + side / 2),
                            side,
                            isBrick ? 4 : 3,
                            isBrick ? 1.78 : 1.51,
                        );

                        balcony(
                            x + sign * (isBrick ? 3.37 : 9.04),
                            isBrick ? 3.07 : 5.97,
                            isBrick ? 1 : 0,
                            isBrick ? 1 : 2,
                        );
                    }

                    if (isBrick) {
                        buildEntrance(builder, x, 0.13, base, {
                            color: tint,
                            door: 0x64_31_2a,
                            index: count - k,
                            posts: false,
                        });

                        buildCellar(builder, x + 7.61, base);
                    } else {
                        box(matte, tint, x - 0.64, base + 1.23, 1.13, 3.21, 3.41, 2.36);
                        box(metal, TRIM, x, base + 3.04, 1.39, 4.52, 0.22, 3.07);
                        box(metal, 0x6b_38_30, x + 1.44, base + 1.44, 1.94, 1.12, 2.52, 0.18);
                        box(builder.concrete, PLUM, x + 1.36, base + 0.04, 2.46, 1.56, 0.44, 1.19);
                    }

                    box(matte, tint, x, height + 0.84, -5.68, 5.45, 2.04, 4.32);
                    box(metal, TRIM, x, height + 1.91, -5.68, 5.77, 0.19, 4.64);
                } else {
                    run(x, pitch, isBrick ? 9 : 8, 1.74);

                    for (const sign of [-1, 1]) {
                        balcony(x + sign * pitch * 0.28, isBrick ? 5.86 : 5.37, 1, 2);
                    }
                }

                buildRainPipe(builder, x - pitch * 0.5 + 0.23, height, 0.27);
                buildCondenser(builder, x + 5.23, 5.34 + STEP * ((k * 3 + i) % 7), 0.17);
            }

            if (!i) {
                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    -w / 2 + 1.53,
                    3.32,
                    0.26,
                );
            }
        },
        TRIM,
    );
};
