import {buildEntrance} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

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

const buildPharmacy = builder => {
    const {box, metal, matte, light, rod} = builder;
    const white = 0xe6_e3_d8;
    const green = 0x16_5d_39;
    const silver = 0x83_84_79;
    const height = 0.615;

    box(matte, white, 0, 1.763, 0.137, 3.951, 2.964, 0.193);

    for (let j = 0; j < 20; j++) {
        box(metal, 0xd3_d4_ca, 0, 0.689 + j * 0.127, 0.244, 3.922, 0.012, 0.014);
    }

    buildShopBay(builder, 0, 0.283, 1.482, height, 2.117, {
        n: 2,
        id: 2,
        sill: 0.075,
        door: 0,
        leaves: 2,
        frame: white,
    });

    buildAirConditioner(builder, -2.279, 2.873, 0.206);
    lattice(builder, -2.546, 2.013, 0.145, 1.394, 1.446, silver, true);
    lattice(builder, 2.546, 2.013, 0.145, 1.309, 1.456, silver, true);
    box(metal, green, 0.203, 3.061, 0.301, 3.706, 0.56, 0.117);

    buildChannelLetters(
        builder,
        'АПТЕКА',
        -0.866,
        3.056,
        0.396,
        1.421,
        0.378,
        0xd1_d2_38,
        green,
        0.055,
    );

    buildChainLetters(builder, 'planetHealth', 1.101, 3.055, 0.44, 2.045, 0.558, '#badd82');
    box(metal, green, 3.417, 3.106, 0.371, 0.038, 0.082, 0.782);

    for (const [w, h] of [
        [0.188, 0.574],
        [0.577, 0.196],
    ]) {
        box(metal, light(0x04_ba_5a, 0.99), 3.417, 3.106, 0.775, w, h, 0.107);
    }

    buildStoop(builder, 0, 0.198, 2.147, height, 4, 0.151, 1.114, false);
    box(builder.concrete, 0xa5_a2_93, -2.688, 0.174, 0.777, 3.387, 0.332, 1.108, 0, 0, 0.186);

    for (const z of [0.298, 1.303]) {
        for (const x of [-4.259, -2.712, -1.053]) {
            box(metal, silver, x, 0.428 + 0.183 * (x + 4.259), z, 0.041, 0.88, 0.041);
        }

        for (const y of [0.415, 0.849]) {
            rod(metal, silver, [-4.259, y, z], [-1.053, y + 0.585, z], 0.05);
        }
    }

    for (const x of [-1.012, 1.014]) {
        for (const [z, y] of [
            [1.292, 0.615],
            [2.247, 0.085],
        ]) {
            box(metal, silver, x, y + 0.414, z, 0.054, 0.886, 0.054);
        }

        for (const y of [0.506, 0.879]) {
            rod(metal, silver, [x, y + 0.615, 1.292], [x, y + 0.085, 2.247], 0.049);
        }
    }

    for (const z of [0.344, 1.321]) {
        box(metal, silver, 1.015, 1.026, z, 0.052, 0.876, 0.052);
    }

    box(metal, silver, 1.015, 1.474, 0.857, 0.053, 0.058, 1.07);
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
        omitGroundWindow: (x, rearSide) =>
            building.id === 2248 && !rearSide && Math.abs(x - (w * 3) / 16) < 0.16,
        h: height,
        base: 0.713,
        color,
        brick: building.id === 2248 ? wallFinish.silicate : wallFinish.stucco,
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

            if (building.id === 2248) {
                builder.pose((w * 3) / 16, 0, 0, 0, () => buildPharmacy(builder));
            }
        });
    }
};
