import {buildWindowGrille} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {stroiteleyFlats} from './apartment-courts-plan.js';

const iron = 0x45_49_47;
const sill = 0xb7_b5_a6;
const grey = 0x87_90_8f;
const redPlinth = 0x98_4f_44;
const floorHeight = 2.814;

// узкие окна лестниц набраны из отдельных стёкол в металлических рамах
const buildLanding = (builder, x, y) => {
    const {box, metal, glass, level} = builder;
    box(metal, iron, x, y, 0.045, 1.409, 2.157, 0.107);
    box(glass, 0x5e_72_70, x, y, 0.108, 1.308, 2.048, 0.049);
    box(metal, grey, x, y - 1.071, 0.117, 1.54, 0.075, 0.234);
    level(195);
    box(metal, grey, x, y, 0.139, 0.043, 2.11, 0.047);

    for (const dy of [-0.517, 0, 0.517]) {
        box(metal, grey, x, y + dy, 0.141, 1.347, 0.042, 0.051);
    }

    level();
};

const buildPorch = (builder, x, y, index, paint) => {
    const {box, matte, metal, level} = builder;
    box(matte, 0x64_5b_50, x, 1.376 + y, 0.044, 1.828, 2.687, 0.144);
    box(metal, paint, x, y + 1.412, 0.132, 1.338, 2.248, 0.089);
    buildArchedAwning(builder, x, y + 2.691, 2.776, 1.957, 0.312, 0x64_4d_43);
    buildStoop(builder, x, 0.031, 2.403, y + 0.314, 2, 0.153, 1.344);

    for (let i = 0; i < 4; i++) {
        buildLanding(builder, x, 4.527 + i * floorHeight);
    }

    level(169);
    box(metal, iron, x + 0.247, y + 1.435, 0.188, 0.039, 2.191, 0.052);
    box(metal, sill, x + 0.118, y + 1.432, 0.23, 0.038, 0.31, 0.077);
    box(metal, iron, x + 0.474, y + 1.453, 0.19, 0.161, 0.353, 0.042);
    box(metal, grey, x + 0.473, y + 1.422, 0.223, 0.086, 0.142, 0.026);
    box(builder.lamp, builder.light(0xff_e6_c6), x, y + 2.661, 0.36, 0.287, 0.1, 0.166);

    for (const s of [-1, 1]) {
        box(matte, 0x84_73_61, x + 0.791 * s, y + 1.497, 0.106, 0.134, 2.363, 0.137);
    }

    level();
};

const buildBrickFlats = (builder, building) => {
    const east = building.id === 5667;
    const west = building.id === 5669;
    const warm = west ? 0xd1_c7_b2 : 0xc5_b9_9f;
    const brick = east ? 0xcb_bf_a6 : warm;
    const liner = west ? 0x50_65_57 : redPlinth;
    const base = west ? 0.716 : 0.824;
    const {w, l} = building;
    const north = building.id === 5668 ? -1 : 1;
    const {box, metal, matte, level, pose} = builder;

    buildLowRiseHouse(builder, building, {
        sections: 4,
        base,
        h: floorHeight,
        brick: wallFinish.whiteBrick,
        color: brick,
        liner,
        fronts: [1, 4],
        backs: [0, 6],
        wallSign: false,
        roof: {
            hip: 1.817,
            lift: 0.694,
            guards: false,
            tint: west ? 0x76_78_78 : 0x84_85_82,
            flues: 4,
            flue: brick,
        },
        door: west ? 0x35_53_4b : 0x51_3f_38,
        portal: buildPorch,
        paintedRails: west
            ? [0x65_92_9b, 0x65_83_87, 0x6a_93_7d]
            : [0x87_47_37, 0xa0_ae_92, 0x56_82_70],
        endWall: (b, side, d, lo, top) => {
            // на торце у Полевого проезда нижний ряд кирпича закрашен серым
            const stripe = east && side === north;

            const face = {
                w: d,
                n: 2,
                seed: building.seed + side * 0.193,
                tile: wallFinish.whiteBrick,
            };

            if (stripe) {
                buildElevation(b, {...face, base: lo, h: 1.142, width: 0, color: 0x99_9b_98});
            }

            const bottom = lo + (stripe ? 1.142 : 0);

            buildElevation(b, {
                ...face,
                base: bottom,
                h: lo + floorHeight - bottom,
                rows: 1,
                width: 1.184,
                height: stripe ? 1.227 : 1.496,
                color: brick,
            });

            buildElevation(b, {
                ...face,
                base: lo + floorHeight,
                h: floorHeight,
                rows: 4,
                width: 1.207,
                height: 1.497,
                color: brick,
            });

            buildElevation(b, {
                ...face,
                base: lo + 5 * floorHeight,
                h: top - lo - 5 * floorHeight,
                width: 0,
                color: brick,
            });

            if (stripe) {
                buildWindowGrille(b, -d * 0.25, 1.241, 2.585);
                box(metal, iron, -4.002, 4.261, 0.069, 0.051, 2.843, 0.085);
                box(metal, iron, -2.433, 4.261, 0.069, 0.051, 2.843, 0.085);

                for (const y of [3.592, 4.344, 5.107]) {
                    box(metal, iron, -3.22, y, 0.077, 1.611, 0.034, 0.085);
                }
            }

            return true;
        },
    });

    const depth = l / 2;

    pose(0, 0, -depth, Math.PI, () => {
        if (east) {
            for (const i of [1, 2, 5, 7, 10, 14, 16, 19, 21]) {
                buildWindowGrille(builder, w * ((i + 0.5) / 24 - 0.5), 1.528, 2.198);
            }
        }

        // цветные щиты на нижних балконах вдоль ограды центра
        for (const [bay, paint] of east
            ? [
                  [1, 0x65_79_61],
                  [4, 0x81_35_43],
                  [16, 0x48_70_5c],
                  [19, 0xa6_a8_83],
              ]
            : [
                  [7, 0x79_94_98],
                  [13, 0x88_55_42],
              ]) {
            const x = w * ((bay + 0.5) / 24 - 0.5);
            box(matte, paint, x, base + floorHeight + 0.536, 1.031, 2.797, 0.891, 0.061);
            level(147);

            for (let k = -8; k <= 8; k++) {
                box(
                    metal,
                    paint,
                    x + k * 0.151,
                    base + floorHeight + 0.532,
                    1.071,
                    0.024,
                    0.893,
                    0.033,
                );
            }

            level();
        }
    });

    for (const s of [-1, 1]) {
        box(matte, liner, 0, base - 0.039, s * (depth + 0.036), w + 0.077, 0.144, 0.159);
        box(matte, liner, s * (w * 0.5 + 0.036), base - 0.039, 0, 0.159, 0.144, l + 0.013);
    }
};

export const registerStroiteleyFlats = block => {
    for (const [id, turn] of stroiteleyFlats) {
        block(id, buildBrickFlats, turn, 956);
    }
};
