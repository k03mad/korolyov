import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChainLetters, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {arch, roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {
    buildGuletskayaBrickFacade,
    buildGuletskayaEaves,
    getGuletskayaWallHeight,
    GULETSKAYA_FLOOR_HEIGHT,
    GULETSKAYA_SILL_HEIGHT,
} from '../../buildings/facades/guletskaya-facades.js';

import {cornerOpenings, tsiolkovskogoCorners} from './corner-houses-plan.js';

const IVORY = 0xf3_ed_df;
const SAND = 0xd9_b2_69;
const BRICK = 0xc3_a9_87;
const ROOF = 0x6a_6c_6c;
const WALL = getGuletskayaWallHeight(4);
const STEP = GULETSKAYA_FLOOR_HEIGHT;

const buildCornerBay = (builder, x, trim, rows) => {
    const {box, matte} = builder;
    const bottom = GULETSKAYA_SILL_HEIGHT + STEP;
    const w = 3.14;
    box(matte, trim, x, bottom + (STEP * rows) / 2, 0.39, w, STEP * rows, 0.85);

    buildElevation(builder, {
        x,
        z: 0.83,
        base: bottom,
        rows,
        w,
        h: STEP,
        width: 2.19,
        height: 1.94,
        tile: wallFinish.render,
        kind: wallStyle.classical,
        color: trim,
    });

    for (let j = 0; j <= rows; j++) {
        const y = bottom + STEP * j;
        box(matte, trim, x, y, 0.61, w + 0.17, 0.19, 0.67);
        box(matte, trim, x, y + 0.32, 0.85, w, 0.09, 0.13);
    }

    for (const side of [-1, 1]) {
        box(matte, trim, x + side * 1.24, bottom - 0.24, 0.39, 0.32, 0.46, 0.72);
    }

    if (rows === 2) {
        buildClassicBay(builder, x, bottom + STEP * 2, STEP, w, 0, 0.41, trim);
    }
};

const buildCornerShop = (builder, x, base, isPharmacy) => {
    const {box, matte, metal} = builder;
    const trim = isPharmacy ? SAND : IVORY;
    box(matte, trim, x, 1.99, 0.31, 2.56, 4.1, 0.27);

    buildShopBay(builder, x, 0.49, 1.63, 0.43, 2.63, {
        n: 2,
        door: 0,
        leaves: 2,
        sill: 0.04,
        id: isPharmacy ? 2 : 15,
        frame: IVORY,
    });

    buildStoop(builder, x, 0.58, 2.68, 0.43, 3, (0.43 - base) / 3);
    box(metal, 0x52_4a_42, x, 3.55, 0.47, 3.31, 0.66, 0.17);

    if (isPharmacy) {
        buildChainLetters(builder, 'zdravCity', x, 3.55, 0.61, 2.91, 0.5, '#ffffff');
    } else {
        buildChannelLetters(builder, 'МЕХОВОЕ АТЕЛЬЕ', x, 3.56, 0.61, 3.24, 0.34, 0xf9_ba_43);
    }

    buildClassicBay(builder, x, GULETSKAYA_SILL_HEIGHT + STEP * 2, STEP, 2.27, 1, 0.8, trim);
    buildClassicBay(builder, x, GULETSKAYA_SILL_HEIGHT + STEP * 3, STEP, 2.27, 0, 0.41, trim);

    arch(builder, x, WALL + 0.44, 0.57, 2.51, 0.78, {
        fill: BRICK,
        rim: trim,
        top: ROOF,
        rise: 1.86,
        width: 0.22,
    });

    builder.orb(matte, trim, x, WALL + 1.11, 0.32, 0.79, 0.76, 0.29, 24);
    builder.orb(metal, ROOF, x, WALL + 1.11, 0.55, 0.56, 0.53, 0.18, 24);

    for (let i = -2; i <= 2; i++) {
        box(metal, 0xaf_a8_95, x, WALL + 1.11 + 0.156 * i, 0.74, 0.83, 0.052, 0.079);
    }
};

const buildUpperFloor = (builder, w, tone) => {
    buildElevation(builder, {
        w,
        z: 0.03,
        n: Math.round(w / 3.33),
        base: WALL,
        h: 3.14,
        width: 1.41,
        height: 1.52,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.classical,
        color: tone,
    });

    buildGuletskayaEaves(builder, w, WALL + 3.14);
};

export const buildTsiolkovskogoCorner = (builder, building) => {
    const {id} = building;
    const layout = tsiolkovskogoCorners.get(id);
    const isPlastered = id === 2434 || id === 2484;
    const plaster = id === 2434 ? 0xdf_c7_ba : 0xf3_c3_5b;
    const trim = id === 2454 ? SAND : IVORY;
    const tone = isPlastered ? plaster : BRICK;

    tracedWalls(
        builder,
        building,
        WALL,
        tone,
        (i, w, base) => {
            const front = i === layout.front;
            const yard = layout.yards.find(([side]) => side === i);
            const n = front ? layout.count : (yard?.[1] ?? Math.max(1, Math.round(w / 3.34)));
            const entries = front ? layout.entrances : (yard?.[2] ?? []);
            const isShopFront = front && layout.shop !== undefined;
            const arcade = isShopFront || i === layout.side;
            const balconies = [];

            for (let k = 1; k < n - 1; k++) {
                if (front && isPlastered && [1, 7, 15, 21].includes(k)) {
                    continue;
                }

                if (isShopFront && Math.abs(k - layout.shop) <= 1) {
                    continue;
                }

                if (
                    !entries.includes(k) &&
                    (entries.some(t => Math.abs(t - k) === 1) || k % 5 === 2)
                ) {
                    balconies.push(k);
                }
            }

            const tile = isPlastered && !yard ? wallFinish.render : wallFinish.whiteBrick;

            buildGuletskayaBrickFacade(builder, w, n, 4, {
                tile,
                tone: yard ? BRICK : tone,
                balconies,
                entries,
                seed: (id * 0.48 + i * 0.77) % 1,
                washed: false,
                age: Boolean(yard),
                fascia: false,
                arcade,
            });

            buildGuletskayaEaves(builder, w, WALL, trim);

            // stairwell windows sit between the regular apartment floors
            for (const index of entries) {
                buildElevation(builder, {
                    x: cornerOpenings(w, n, index),
                    z: 0.101,
                    w: 2.03,
                    n: 1,
                    width: 0,
                    base: GULETSKAYA_SILL_HEIGHT + STEP,
                    h: STEP,
                    color: yard ? BRICK : tone,
                    tile,
                });
            }

            if (!front) {
                return;
            }

            const at = k => cornerOpenings(w, n, k);

            const label = isShopFront
                ? Math.sign(at(layout.shop)) * (w / 2 - 1.53)
                : at(entries[0]) + 3.18;

            addAddressPlate(builder, 'улица Циолковского', building.number, label, 4.07, 0.23);

            if (isShopFront) {
                const x = at(layout.shop);
                buildCornerShop(builder, x, base, id === 2454);
                buildCornerBay(builder, at(layout.shop - 1), trim, 2);
                buildCornerBay(builder, at(layout.shop + 1), trim, 2);
            }

            if (isPlastered) {
                for (const k of [1, 7, 15, 21]) {
                    buildCornerBay(builder, at(k), IVORY, 3);
                }
            }

            if (isPlastered || isShopFront) {
                for (const index of entries) {
                    for (const row of [2, 3]) {
                        roundLight(builder, at(index), 0.16, 1.09 + STEP * row, 2.34, 1.46, {
                            frame: IVORY,
                        });
                    }
                }
            }
        },
        ROOF,
    );

    for (const [x, z, w, d, a = 0, extra = 0] of layout.roofs) {
        builder.pose(x, 0, z, a, () => {
            if (extra) {
                builder.box(builder.matte, BRICK, 0, WALL + extra / 2, 0, w, extra, d);

                for (const side of [-1, 1]) {
                    builder.pose(0, 0, (side * d) / 2, side > 0 ? 0 : Math.PI, () =>
                        buildUpperFloor(builder, w, BRICK),
                    );

                    builder.pose((side * w) / 2, 0, 0, (-side * Math.PI) / 2, () =>
                        buildUpperFloor(builder, d, BRICK),
                    );
                }
            }

            buildHippedRoof(builder, w, d, WALL + 0.51 + extra, {
                tint: ROOF,
                hip: Math.min(w * 0.41, 5.41),
                lift: 1.66,
                flues: Math.round(w / 17),
            });
        });
    }
};
