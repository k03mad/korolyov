import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {buildSidingDoors, buildTurnSign} from './garage-fronts.js';
import {groveRow, stationRow} from './rows-plan.js';

const cream = 0xc6_bd_a8;
const whitewash = 0xd4_d3_c7;
const felt = [0x43_40_3e, 0x51_4f_4b, 0x52_53_4e, 0x48_47_42, 0x59_4a_44];
const steel = 0x5c_59_52;

const buildBrick = (builder, w, base, top, color) => {
    buildElevation(builder, {
        w,
        z: 0.013,
        base,
        h: top - base,
        color,
        width: 0,
        tile: wallFinish.silicate,
    });
};

const buildChimney = ({metal, drum, level}, x, y, z, i) => {
    const h = 0.376 + 0.228 * (1 + Math.sin(i * 1.613));
    drum(metal, i % 5 === 3 ? 0x51_4c_45 : 0x89_89_83, x, y + h * 0.5, z, 0.081, h, 0.081, 8);
    level(213);
    drum(metal, steel, x, y + 0.059, z, 0.125, 0.18, 0.107, 8);

    if (i % 3 !== 2) {
        drum(metal, 0x38_36_30, x, y + h + 0.021, z, 0.085, 0.073, 0.085, 8);
        drum(metal, 0x98_98_93, x, y + h + 0.084, z, 0.141, 0.064, 0.043, 8);
    }

    level();
};

// со стороны путей ряд на Комитетской, 4 имеет второй скат и собственные ворота
const buildSidingRow = (builder, row) => {
    const {box, matte, metal, pose, ground} = builder;
    const {width, depth, count, height} = row;
    const hasRear = row === stationRow;
    const front = -depth * 0.5;
    const step = width / count;

    for (let i = 0; i < count; i++) {
        const x = width * 0.5 - (i + 0.5) * step;
        const y = ground(x, 0);
        const h = height + 0.049 * Math.sin(i * 1.321) + (hasRear && i === 15 ? 0.617 : 0);
        const tint = hasRear && i > 10 && i < 43 ? cream : whitewash;

        pose(x, y, 0, 0, () => {
            box(matte, tint, 0, h * 0.5 - 0.169, 0, step, h + 0.338, depth);

            for (const side of [-1, 1]) {
                const z = side * depth * 0.5;
                const base = ground(x, z) - y - 0.039;

                pose(0, 0, z, side === -1 ? Math.PI : 0, () => {
                    buildBrick(builder, step, -0.275, h, tint);
                    box(matte, 0x8c_86_7b, 0, base + 0.075, 0.021, step, 0.244, 0.034);

                    if (side < 0 || hasRear) {
                        pose(0, base, 0, 0, () =>
                            buildSidingDoors(builder, i, step, h - base, hasRear, side > 0),
                        );
                    }
                });

                box(metal, steel, 0, h + 0.016, z + side * 0.096, step, 0.111, 0.094);

                if (hasRear || side === -1) {
                    const span = hasRear ? depth * 0.5 : depth;

                    box(
                        metal,
                        felt[(i + (side > 0 ? 2 : 0)) % felt.length],
                        0,
                        h + 0.111,
                        side * (depth - span) * 0.5,
                        step + 0.016,
                        0.149,
                        span + 0.244,
                        0,
                        side * 0.018,
                    );
                }
            }

            if (i % 4 !== 2) {
                buildChimney(builder, 0.892, h + 0.137, front + 1.174, i);
            }

            if (hasRear && i % 3 !== 0) {
                buildChimney(builder, -0.949, h + 0.119, -front - 1.715, i + 6);
            }
        });
    }

    for (const side of [-1, 1]) {
        const x = side * width * 0.5;
        const base = ground(x, 0);

        pose(x, base, 0, -side * Math.PI * 0.5, () => {
            buildBrick(builder, depth, -0.346, height, whitewash);
            box(matte, 0x95_90_85, 0, -0.015, 0.034, depth, 0.457, 0.049);
            box(metal, steel, 0, height + 0.053, 0.047, depth + 0.183, 0.134, 0.126);
        });
    }

    if (hasRear) {
        const x = width * 0.5 - 12.412 * step;
        pose(x, ground(x, front), front, Math.PI, () => buildTurnSign(builder));
    }
};

export const registerSidingGarages = (site, frame) => {
    for (const row of [groveRow, stationRow]) {
        site(
            frame(...row.origin),
            builder => buildSidingRow(builder, row),
            707,
            row.width * 0.5 + 4.167,
        );
    }
};
