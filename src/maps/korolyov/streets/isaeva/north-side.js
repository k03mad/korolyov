import {
    annular,
    corners,
    flatCourses,
    floors,
    YELLOW,
} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate, buildEntrance} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChainLetters, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, rampFlight, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {getIsaevaWings, isaevaBridges, isaeva7Entrances} from './north-side-plan.js';

const IVORY = 0xef_ec_e1;
const SAND = 0xd9_c6_a4;
const STONE = 0xa2_91_88;
const GRAPHITE = 0x55_54_52;

export const buildIsaeva7 = (builder, building) => {
    const {box, matte, metal} = builder;
    const top = 51.62;

    tracedWalls(
        builder,
        building,
        top,
        YELLOW,
        (i, w, base) => {
            const entry = isaeva7Entrances.indexOf(i);
            const blank = [1, 3, 5, 7, 9, 11, 13, 15, 17].includes(i);
            const bay = [4.1, IVORY, 2, 1.327, IVORY, 0.811];
            const brick = [5.7, YELLOW, 0, 0.086, YELLOW];
            const pair = [brick, bay, [2.91, YELLOW, 0, 0.085, YELLOW], bay, brick];
            let course = flatCourses(w, YELLOW, IVORY);

            if (blank) {
                course = [[w, YELLOW, -1, 0.08, YELLOW]];
            } else if (i === 0 || i === 2) {
                course = [...pair, ...pair];
            } else if (i === 16 || i === 8) {
                course = pair;
            }

            floors(builder, w, 3.53, 16, course, building.seed + i * 0.56);
            box(metal, 0x82_38_30, 0, top, 0.085, w + 0.07, 0.49, 0.36);

            casements(builder, 0, 0.06, w, 1, {
                base: base + 0.38,
                h: 3.12,
                width: blank || entry !== -1 ? 0 : 1.87,
                cap: 0,
                tint: 0xad_a9_a1,
                seed: i,
                sill: false,
            });

            if (entry !== -1) {
                buildEntrance(builder, 0, 0.17, base, {color: STONE, index: entry + 1});
                box(matte, IVORY, 0, top + 0.97, -4.43, 5.94, 2.44, 5.63);
                box(metal, GRAPHITE, 0, top + 2.24, -4.43, 6.14, 0.16, 5.79);
            }

            if (i === 6 || i === 16) {
                const pharmacy = i === 6;

                buildShopBay(builder, 0, 0.23, 4.7, base + 0.59, 2.36, {
                    door: 1,
                    leaves: 2,
                    id: pharmacy ? 2 : 9,
                });

                buildStoop(builder, 0, 0.35, 3.71, base + 0.59, 4);
                box(metal, pharmacy ? 0x1e_80_4e : 0xe7_9c_29, 0, 3.12, 0.51, 6.48, 0.8, 0.98);

                buildChannelLetters(
                    builder,
                    pharmacy ? 'АПТЕКА' : 'СОЛНЫШКО',
                    0,
                    3.12,
                    1.03,
                    5.1,
                    0.48,
                    IVORY,
                );
            }

            if (i === 2) {
                addAddressPlate(builder, 'улица Исаева', '7', -w / 2 + 1.56, 2.67, 0.28);
            }
        },
        0x91_51_41,
    );
};

const buildTower = (builder, loop, east) => {
    const {box, metal, matte} = builder;
    const front = east ? 14 : 15;
    const top = 47.15;

    buildArcadeShell(builder, loop, top, SAND, (i, w) => {
        const show = i === front;
        const light = i % 3 === 0 ? IVORY : SAND;
        const mid = 10.77;

        if (w > 1.2) {
            casements(builder, 0, 0.068, w, 3, {
                h: 3.39,
                base: 0.57,
                cap: 0,
                tint: STONE,
                width: w < 3 || show ? 0 : 1.79,
                sill: false,
                seed: i,
            });

            if (show) {
                const span = (w - 7.4) / 2;

                for (const sign of [-1, 1]) {
                    casements(builder, (sign * (span + 7.4)) / 2, 0.1, span, 12, {
                        base: mid,
                        plinth: false,
                        h: 2.98,
                        tint: IVORY,
                        cap: 0.55,
                        seed: i + sign,
                        units: 0.11,
                    });

                    casements(builder, (sign * (span + 7.4)) / 2, 0.18, span, 3, {
                        base: 0.58,
                        h: 3.39,
                        tint: STONE,
                        cap: 0,
                        seed: sign,
                    });
                }

                const arc = Array.from({length: 11}, (_, k) => {
                    const t = (k - 5) / 5;
                    return [3.76 * t, 0.18 + 1.23 * (1 - t * t)];
                });

                annular(builder, arc, 4.81, 3.06, 2, SAND, STONE);
                annular(builder, arc, mid, 2.98, 12, 0xc3_aa_84, SAND);

                buildShopBay(builder, 0, 0.28, 4.8, 1.03, 2.85, {
                    door: 1,
                    leaves: 2,
                    frame: IVORY,
                    id: east ? 24 : 7,
                });

                buildStoop(builder, 0, 0.41, 5.59, 1.03, 7, 0.147, 1.18, false);
                rampFlight(builder, 2.78, 1.03, 1, 6.56, 1.03, 1.43, -Math.PI / 2);
                box(metal, GRAPHITE, 0, 4.09, 0.84, 5.86, 0.71, 1.57);

                if (east) {
                    buildChainLetters(builder, 'cdek', 0, 4.11, 1.65, 3.4, 0.63, '#ffffff');
                    box(matte, 0xb6_1c_27, -6.32, 4.2, 0.33, 5.24, 0.93, 0.24);
                    buildChannelLetters(builder, 'АНТАЛИЯ', -6.32, 4.2, 0.47, 4.61, 0.54, IVORY);
                } else {
                    addAddressPlate(builder, 'улица Исаева', '3Б', 4.2, 2.59, 0.28);
                }
            } else {
                casements(builder, 0, 0.064, w, 12, {
                    base: mid,
                    plinth: false,
                    h: 2.98,
                    tint: light,
                    width: w > 2.7 ? 1.61 : 0,
                    cap: 0.55,
                    seed: 0.714 * i,
                    sill: false,
                });
            }
        }

        box(metal, IVORY, 0, mid, 0.074, w + 0.18, 0.32, 0.43);
        box(metal, GRAPHITE, 0, top, 0.064, w + 0.18, 0.16, 0.36);
    });

    const x = east ? 31 : -31;
    const z = east ? 16 : -11;
    box(matte, SAND, x, top + 1.1, z, 10.6, 2.49, 8.53);
    box(metal, GRAPHITE, x, top + 2.43, z, 10.96, 0.21, 8.84);
};

export const buildIsaeva3B = (builder, building) => {
    const {box, matte, metal, pose} = builder;
    const [west, centre, east] = getIsaevaWings(corners(building, builder.f));
    buildTower(builder, west, false);
    buildTower(builder, east, true);

    buildArcadeShell(builder, centre, 11.6, SAND, (i, w) => {
        if (i !== 2) {
            casements(builder, 0, 0.04, w, 3, {tint: STONE, base: 0.71, h: 3.47, seed: i});
            return;
        }

        buildShopBay(builder, 0, 0.14, 10.63, 0.57, 3.04, {
            n: 8,
            id: 7,
            door: 3,
            leaves: 2,
            frame: IVORY,
        });

        buildStoop(builder, 0, 0.24, 5.45, 0.57, 4);

        for (let k = 0; k < 2; k++) {
            buildShopBay(builder, 0, 0.11, 12.64, 4.15 + k * 3.21, 3.14, {
                n: 10,
                id: 7,
                sill: 0.1,
                frame: IVORY,
            });
        }

        box(metal, GRAPHITE, 0, 3.79, 0.47, 13.42, 0.83, 1.28);
        buildChannelLetters(builder, 'ЦЕНТР ТВОРЧЕСТВА', 0, 3.79, 1.14, 9.5, 0.45, IVORY);
        box(metal, IVORY, 0, 10.86, 0.23, w + 0.14, 0.31, 0.81);
    });

    for (const [left, right, back, front] of isaevaBridges) {
        const depth = front - back;
        const mid = (back + front) / 2;
        const w = right - left;
        const x = (left + right) / 2;
        box(matte, STONE, x, 7.96, mid, w, 5.68, depth);
        box(metal, IVORY, x, 10.83, mid, w + 0.12, 0.29, depth + 0.33);

        for (const u of [left + 0.38, right - 0.38]) {
            box(matte, STONE, u, 2.15, mid, 0.76, 6.06, depth);
        }

        for (const side of [-1, 1]) {
            pose(x, 0, mid + (side * depth) / 2, side > 0 ? 0 : Math.PI, () => {
                casements(builder, 0, 0.03, w, 1, {
                    base: 5.79,
                    plinth: false,
                    h: 3.29,
                    n: 5,
                    width: 0.73,
                    height: 1.62,
                    tint: STONE,
                    cap: 0,
                });
            });
        }

        box(builder.lamp, builder.light(0xff_e6_c1), x, 5.09, mid, 1.2, 0.1, 0.43);
    }
};
