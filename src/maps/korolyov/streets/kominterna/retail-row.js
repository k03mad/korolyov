import {buildEntrance} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';

import {buildKominternaMural} from './murals.js';

const {PI} = Math;
const maroon = 0x8c_35_30;
const plum = 0x87_43_44;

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
