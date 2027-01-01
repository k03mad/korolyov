import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildPlinth, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';

import {courtDoors} from './house-17-plan.js';
import {buildKominternaShops} from './house-17-shops.js';
import {buildDriveMaster} from './house-17-showroom.js';
import {buildKominternaPlayground} from './house-17-yard.js';
import {buildKominternaMural} from './murals.js';

const brick = 0xd1_bc_9e;
const plum = 0x94_4a_48;
const red = 0x77_26_24;
const zinc = 0x86_85_81;
const chalk = 0xe6_e3_dc;
const charcoal = 0x37_38_39;
const sides = [-1, 1];
const base = 4.404;
const tile = wallFinish.whiteBrick;

const buildOfficeWindow = (builder, x, w, hasGrille, hasFilm = false) => {
    const {box, metal} = builder;
    box(builder.glass, hasFilm ? 0x99_b6_be : 0x42_49_49, x, 1.916, 0.109, w, 2.214, 0.052);

    for (const y of [0.808, 2.531, 3.012]) {
        box(metal, zinc, x, y, 0.15, w + 0.086, 0.072, 0.055);
    }

    for (const dx of [-0.5, 0, 0.5]) {
        box(metal, zinc, x + dx * w, 1.919, 0.153, 0.049, 2.195, 0.053);
    }

    box(builder.granite, 0xb7_b3_ab, x, 3.107, 0.123, w + 0.241, 0.176, 0.093);
    box(metal, 0x68_64_5e, x, 0.774, 0.183, w + 0.127, 0.067, 0.218);

    if (!hasGrille) {
        return;
    }

    builder.level(112);
    const count = Math.ceil(w / 0.165);

    for (let i = 0; i <= count; i++) {
        box(metal, charcoal, x + (i / count - 0.5) * w, 1.918, 0.206, 0.02, 2.243, 0.021);
    }

    for (let i = 0; i < 6; i++) {
        box(metal, charcoal, x, 0.821 + i * 0.437, 0.206, w, 0.023, 0.022);
    }

    builder.level();
};

const buildDoor = (builder, x, ground, i) => {
    const {box, metal} = builder;
    const foot = ground(x, 2.057) + 0.029;
    const y = foot + 0.624;
    box(builder.matte, chalk, x, y + 1.482, 0.102, 2.243, 2.973, 0.099);
    box(metal, red, x, y + 1.097, 0.21, 1.269, 2.245, 0.127);
    box(builder.glass, 0x4c_55_58, x, y + 2.538, 0.189, 1.273, 0.464, 0.048);
    box(metal, charcoal, x + 0.267, y + 1.017, 0.301, 0.068, 0.293, 0.11);
    box(metal, red, x, y + 2.363, 0.776, 2.644, 0.093, 1.598, 0, 0.049);
    box(metal, zinc, x, y + 2.326, 0.851, 2.604, 0.064, 1.538, 0, 0.049);
    box(metal, 0xbf_96_22, x + 0.873, y + 0.766, 0.315, 0.266, 0.254, 0.116);
    box(metal, 0xd3_ab_39, x + 0.887, y + 0.066, 0.312, 0.054, 1.297, 0.059);
    buildStoop(builder, x, 0.178, 2.157, y, 4, 0.156, 0.923, false);
    buildSteelRail(builder, x - 1.026, 0.246, x - 1.026, 1.085, y, y, 0.931, 1.202, red);
    buildSteelRail(builder, x - 1.026, 1.085, x - 1.026, 2.031, y, foot + 0.109, 0.931, 1.202, red);

    if (i < 2) {
        box(metal, plum, x + 2.26, 0.372, 0.385, 1.497, 0.071, 0.694, 0, 0.351);
        box(metal, charcoal, x + 2.26, 0.191, 0.174, 1.362, 0.409, 0.084);
    }
};

const buildRear = (builder, w, ground) => {
    const {box, metal} = builder;
    buildPlinth(builder, w, 0.076, 0.534, -1, plum);

    buildElevation(builder, {
        w,
        z: 0.077,
        base: 0.534,
        h: base - 0.534,
        color: brick,
        tile,
        width: 0,
    });

    for (const [i, x] of courtDoors.entries()) {
        buildDoor(builder, x, ground, i);
    }

    for (const [lo, hi, n] of [
        [-25.141, -9.897, 5],
        [-6.649, 5.067, 4],
        [8.369, 23.91, 5],
        [26.94, 33.354, 2],
    ]) {
        const span = (hi - lo) / n;

        for (let i = 0; i < n; i++) {
            const x = lo + (i + 0.5) * span;

            buildOfficeWindow(
                builder,
                x,
                i % 3 === 0 ? 1.455 : 2.021,
                x > 0.42 || i === 2,
                x < -21 || i === 1,
            );
        }
    }

    for (const [u, v] of [
        [-28.697, 2.444],
        [-25.169, 3.028],
        [-21.974, 2.338],
        [-19.061, 2.979],
        [-13.011, 2.837],
        [-13.011, 2.066],
        [-7.01, 3.127],
        [-6.623, 1.873],
        [-3.88, 2.897],
        [-3.88, 2.17],
        [2.375, 3.349],
        [17.71, 3.494],
        [23.913, 2.612],
    ]) {
        buildAirConditioner(builder, u, v, 0.145);
    }

    for (const x of [-16.871, 1.112, 18.632]) {
        buildRainPipe(builder, x, 16.222, 0.321);
    }

    box(metal, plum, 11.601, 0.314, 1.116, 5.629, 0.854, 2.241);

    for (const side of [0.131, 2.111]) {
        for (let i = 0; i < 17; i++) {
            const h = 0.311 + 0.054 * i;
            box(builder.matte, red, 8.969 + i * 0.329, 0.653 + h * 0.5, side, 0.337, h, 0.165);
        }
    }

    box(metal, 0x58_60_67, 11.598, 1.426, 1.182, 5.912, 0.087, 2.441, 0, 0, 0.163);
    box(metal, 0x87_86_82, 14.36, 1.041, 1.132, 0.089, 1.528, 2.135);
    box(metal, 0x89_48_34, -32.691, 1.081, 1.079, 3.683, 3.116, 2.209);
    box(metal, red, -32.594, 0.773, 2.204, 1.513, 2.298, 0.088);
    box(metal, 0x52_4f_4c, -32.758, 2.689, 1.054, 3.936, 0.105, 2.481, 0, 0.061);
};

const buildLoadingDock = (builder, w) => {
    const {box, metal, matte, rod} = builder;
    buildPlinth(builder, w, 0.076, 0.616, -0.796, plum);

    buildElevation(builder, {
        w,
        z: 0.072,
        base: 0.614,
        h: base - 0.614,
        color: brick,
        tile,
        width: 0,
    });

    buildOfficeWindow(builder, -4.417, 1.485, true);
    buildOfficeWindow(builder, 3.664, 1.512, true);
    box(metal, zinc, 0.121, 1.593, 0.204, 1.818, 2.185, 0.184);
    box(metal, charcoal, 0.162, 1.592, 0.301, 0.024, 2.161, 0.026);
    box(metal, charcoal, 0.244, 1.499, 0.328, 0.116, 0.063, 0.072);
    box(builder.granite, 0x88_83_78, 0.037, 0.276, 1.098, 4.099, 0.517, 2.227);
    box(builder.corrugated, 0x7b_7d_7c, 0.067, 3.492, 1.247, 4.281, 0.093, 2.517, 0, 0.159);

    for (const s of sides) {
        box(metal, zinc, s * 1.874, 1.827, 2.138, 0.081, 3.178, 0.078);
        box(metal, 0x75_61_50, s * 1.884, 3.408, 1.211, 0.116, 0.106, 2.491, 0, 0.158);
        box(metal, zinc, -3.644 + s * 1.523, 1.828, 1.399, 0.079, 3.419, 0.086);
        rod(metal, zinc, [-3.644 + s * 1.523, 1.97, 1.4], [-3.644, 3.386, 1.4], 0.083);
    }

    box(metal, zinc, -3.642, 3.431, 0.793, 3.631, 0.117, 1.372);
    box(matte, 0xc3_be_b0, -3.642, 4.089, 0.871, 3.334, 1.176, 0.971);

    for (const s of sides) {
        builder.pose(-3.643 + s * 0.787, 4.086, 1.389, 0, () => {
            builder.pose(
                0,
                0,
                0,
                0,
                () => builder.drum(metal, charcoal, 0, 0, 0, 0.516, 0.071, 0.516, 16),
                1,
                Math.PI * 0.5,
            );

            for (let i = 0; i < 4; i++) {
                box(metal, 0x54_55_56, 0, 0, 0.041, 0.962, 0.061, 0.023, 0, 0, i * Math.PI * 0.25);
            }
        });
    }

    for (let i = 0; i < 4; i++) {
        box(matte, 0xa9_85_5e, -1.177, 0.609 + i * 0.123, 1.563, 1.174, 0.069, 0.813);

        for (const x of [-1.631, -0.724]) {
            box(matte, 0x97_70_50, x, 0.554 + i * 0.123, 1.563, 0.108, 0.075, 0.809);
        }
    }
};

export const buildKominterna17 = (builder, building) => {
    const {box, metal} = builder;

    const h = 2.849;
    const loop = corners(building, builder.f);
    const top = base + h * 4 + 0.514;

    buildArcadeShell(builder, loop, top, brick, (k, w) => {
        const seed = building.seed + 0.149 * k;
        const [x0, z0] = loop[k];
        const [x1, z1] = loop[(k + 1) % loop.length];
        const c = (x0 - x1) / w;
        const s = (z0 - z1) / w;

        const ground = (i, j) =>
            builder.ground((x0 + x1) * 0.5 + i * c - j * s, (z0 + z1) * 0.5 + i * s + j * c);

        if (k === 0) {
            buildDriveMaster(builder, w, ground);

            buildKominternaMural(
                builder,
                building.id,
                0,
                (4.242 + top - 0.32) * 0.5,
                0.105,
                w - 0.226,
                top - 4.562,
            );
        } else if (k === 2) {
            buildElevation(builder, {
                w,
                n: 2,
                z: 0.068,
                base,
                h,
                rows: 4,
                color: brick,
                tile: wallFinish.silicate,
                width: 1.621,
            });

            buildLoadingDock(builder, w);
        } else {
            const street = k === 1;

            buildElevation(builder, {
                w,
                n: 20,
                z: 0.071,
                base,
                h,
                rows: 4,
                color: brick,
                tile,
                width: 1.594,
                seed,
            });

            for (let j = 1; j < 20; j++) {
                if (j % 5 !== 0 && j % 5 !== 3) {
                    continue;
                }

                const x = w * ((j + 0.5) / 20 - 0.5);

                for (let i = 0; i < 4; i++) {
                    const chance = Math.abs(Math.sin(seed * 17.488 + j * 11.451 + i * 0.949));

                    builder.pose(x, base + h * i, 0.124, 0, () => {
                        let balconyType;

                        if (chance < 0.37) {
                            balconyType = 2;
                        } else {
                            balconyType = chance < 0.849 ? 0 : 1;
                        }

                        return buildLowRiseBalcony(builder, 2.642, h, balconyType, chance, false);
                    });
                }
            }

            buildElevation(builder, {
                w,
                h: 0.513,
                z: 0.078,
                base: top - 0.513,
                width: 0,
                color: 0xc2_a9_84,
                tile,
            });

            box(metal, 0xb5_b0_a1, 0, top - 0.146, 0.135, w + 0.169, 0.195, 0.213);

            if (street) {
                buildKominternaShops(builder, w);
            } else {
                buildRear(builder, w, ground);
            }
        }

        buildRainPipe(builder, w * 0.5 - 0.212, top, 0.131);
    });

    buildKominternaPlayground(builder);

    buildHippedRoof(builder, building.w, building.l, top, {
        hip: 6.389,
        lift: 2.076,
        tint: 0x89_89_81,
        flues: 7,
        flue: 0xa3_60_48,
    });
};
