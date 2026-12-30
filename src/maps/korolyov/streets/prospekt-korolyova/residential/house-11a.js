import {
    addAddressPlate,
    buildBalconies,
    buildEntrance,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {korolyova11AEntrances} from './house-11a-plan.js';

const IVORY = 0xe7_df_c5;
const OCHRE = 0xda_a3_47;
const RED = 0x9e_41_39;
const FLOOR = 2.824;
const BASE = 3.64;
const TOP = BASE + FLOOR * 8;

const buildLongWall = (builder, z, isYard) => {
    const {box, metal, matte} = builder;

    for (const [i, x] of korolyova11AEntrances.entries()) {
        const seed = i * 0.173 + (isYard ? 0.461 : 0.032);
        const wall = {x, z, w: 20, seed, n: 7, width: 1.57, height: 1.49};

        buildElevation(builder, {
            ...wall,
            base: 0.32,
            h: BASE - 0.32,
            color: RED,
            tile: wallFinish.slab,
        });

        buildElevation(builder, {
            ...wall,
            base: BASE,
            h: FLOOR,
            rows: 8,
            color: IVORY,
            tile: wallFinish.whiteBrick,
        });

        if (isYard) {
            buildElevation(builder, {
                x,
                z: z + 0.041,
                w: 2.81,
                base: BASE,
                h: FLOOR,
                rows: 8,
                color: OCHRE,
                width: 2.12,
                height: 0.93,
                tile: wallFinish.whiteBrick,
                kind: wallStyle.stairs,
            });

            buildEntrance(builder, x, z, builder.ground(x, z), {
                door: 0x79_2c_2e,
                color: RED,
                index: 6 - i,
                posts: false,
            });

            box(matte, OCHRE, x, TOP + 0.54, 2.71, 4.12, 1.86, 4.37);
            box(metal, 0x67_67_62, x, TOP + 1.51, 2.71, 4.36, 0.14, 4.58);
        } else {
            for (const sign of [-1, 1]) {
                buildBalconies(builder, {
                    x: x + sign * 5.71,
                    z,
                    w: 5.52,
                    n: 2,
                    base: BASE,
                    h: FLOOR,
                    rows: 8,
                    tile: wallFinish.rib,
                    color: OCHRE,
                    depth: 1.02,
                    seed: seed + sign * 0.19,
                });
            }
        }

        builder.level(245);

        for (const sign of [-1, 1]) {
            box(metal, 0x4c_42_3b, x + sign * 5.73, 0.54, z + 0.04, 0.86, 0.28, 0.087);
        }

        builder.level();

        if (i > 0) {
            buildRainPipe(builder, x - 10, TOP + 0.52, z + 0.183);
        }
    }

    box(metal, 0xd4_ce_bc, 0, BASE, z + 0.047, 120, 0.091, 0.142);
    box(matte, 0x76_3e_36, 0, -0.162, z, 120, 1.011, 0.175);

    if (isYard) {
        addAddressPlate(builder, 'проспект Королёва', '11А', 57.08, 3.146, z + 0.177);
    }
};

export const buildKorolyova11A = (builder, building) => {
    const {box, matte, metal} = builder;
    const z = building.l / 2;
    box(matte, RED, 0, 1.11, 0, 119.94, 4.91, building.l - 0.09);
    box(matte, IVORY, 0, (TOP + BASE) / 2, 0, 119.94, TOP - BASE + 0.18, building.l - 0.09);
    box(matte, OCHRE, 0, TOP + 0.31, 0, 120.04, 0.58, building.l + 0.04);
    box(metal, 0x74_74_70, 0, TOP + 0.65, 0, 120.26, 0.155, building.l + 0.36);

    buildLongWall(builder, z, true);
    builder.pose(0, 0, 0, Math.PI, () => buildLongWall(builder, z, false));

    for (const sign of [-1, 1]) {
        builder.pose(sign * 60, 0, 0, (-sign * Math.PI) / 2, () => {
            buildElevation(builder, {
                w: building.l,
                h: FLOOR,
                base: BASE,
                rows: 8,
                width: 0,
                color: IVORY,
                tile: wallFinish.whiteBrick,
            });

            box(matte, RED, 0, 1.39, 0, building.l, 4.5, 0.094);
            box(matte, OCHRE, -4.43, (BASE + TOP) / 2, 0.065, 1.32, TOP - BASE, 0.078);

            if (sign > 0) {
                addAddressPlate(builder, 'проспект Королёва', '11А', 3.82, 3.06, 0.173);
            }
        });
    }
};
