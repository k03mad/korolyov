import {
    buildLandingWindow,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildDiamondGrille} from '../komitetskaya/brick-stair-house.js';

import {buildAgency} from './agency.js';
import {buildMarksaPorch} from './brick-porch.js';
import {agencyX, marksaSteps, northPorch, porchSizes, sideLanding} from './north-plan.js';
import {stationYard} from './station-yard-plan.js';

const {PI} = Math;
const ivory = 0xdf_df_d1;
const base = 1.177;
const floor = 2.794;
const plinth = 0x91_41_39;
const steel = 0x71_48_3a;

// лестницы у двух северных подъездов идут вдоль фасада
const buildSideLanding = (builder, h, n, both) => {
    const {box, metal, granite} = builder;
    const run = (n - 1) * 0.317;
    const color = both ? 0x3c_76_8e : 0x65_45_43;
    box(granite, 0x9c_63_55, 0, h / 2 - 0.113, 0.802, 2.094, h + 0.226, 1.603);
    box(granite, 0xbb_88_72, 0, h - 0.054, 0.821, 2.117, 0.115, 1.627);
    buildShopRails(builder, -1.047, 1.047, h, h, 1.56, color, 3);

    for (const dir of both ? [-1, 1] : [-1]) {
        for (let i = 0; i < n - 1; i++) {
            const mid = dir * (1.047 + (i + 0.5) * 0.317);
            const top = (n - i - 1) * 0.143;
            box(granite, 0x99_62_51, mid, top * 0.5 - 0.163, 0.794, 0.317, top + 0.326, 1.584);
            box(granite, 0xb7_88_76, mid, top - 0.029, 0.811, 0.343, 0.061, 1.613);
        }

        buildShopRails(builder, dir * 1.047, dir * (0.953 + run), h, 0.156, 1.56, color, 2);
    }

    if (!both) {
        builder.rod(metal, color, [1.047, h + 0.92, 1.56], [1.047, h + 0.92, 0.082], 0.048);
    }
};

const buildGable = (builder, side, w, top, red, color, brick) => {
    const {box, metal} = builder;
    buildElevation(builder, {w, base, h: top - base, width: 0, tile: brick, color});
    const paint = side === 1 ? 0xe2_df_d0 : 0xc2_83_83;

    if (red || side === 1) {
        buildElevation(builder, {w, base, h: 1.482, width: 0, tile: brick, color: paint, z: 0.012});

        if (red && side === -1) {
            buildElevation(builder, {
                w: 3.475,
                base: base + 0.117,
                h: 0.548,
                x: -4.527,
                width: 0,
                tile: brick,
                color: ivory,
                z: 0.021,
            });
        }
    }

    if (red && side === 1) {
        const x = -3.522;

        for (const dir of [-1, 1]) {
            box(metal, 0x40_3c_36, x + dir * 0.306, 9.096, 0.427, 0.041, 13.701, 0.059);

            for (let i = 0; i < 5; i++) {
                box(metal, steel, x + dir * 0.306, 2.859 + i * 2.932, 0.216, 0.045, 0.072, 0.454);
            }
        }

        builder.level(245);

        for (let j = 0; j < 39; j++) {
            box(metal, 0x4c_42_3b, x, 2.454 + j * 0.349, 0.413, 0.643, 0.038, 0.045);
        }

        builder.level();
    }

    return true;
};

const buildNorthFlat = (builder, b) => {
    const {id, w, l} = b;
    const red = id === 2410;
    const color = red ? 0xc0_79_53 : 0xc3_ae_8c;
    const brick = wallFinish.silicate;
    const liner = red ? plinth : 0x9e_49_54;

    const shutters = red
        ? [
              [0, 2, 0, 1],
              [0, 2, 0, 0],
              [1, 0, 2, 0],
              [0, 2, 2, 0],
              [0, 0, 1, 0],
              [0, 0, 2, 1],
          ]
        : [
              [0, 0, 2, 0],
              [2, 1, 0, 0],
              [0, 2, 1, 0],
              [0, 0, 0, 2],
              [0, 2, 0, 1],
              [0, 0, 1, 2],
          ];

    builder.box(builder.concrete, liner, 0, -1.227, 0, w - 0.018, 1.06, l - 0.013);

    buildLowRiseHouse(builder, b, {
        sections: 6,
        base,
        h: floor,
        cornice: 0.334,
        wallSign: false,
        color,
        brick,
        liner,
        fronts: [1, 4],
        omitGroundWindow: (x, rear) => !rear && !red && Math.abs(x - agencyX) < 2.06,
        backs: red ? [5] : [1],
        shutters,
        roof: {
            lift: 1.348,
            hip: 6.847,
            flues: 10,
            flue: red ? 0x9f_56_41 : 0x89_60_55,
            tint: 0x73_75_77,
            guards: false,
        },
        portal(p, x, y, i) {
            const size = northPorch(id, i);

            buildMarksaPorch(p, x, y, {
                size,
                color: red ? 0x51_2e_2b : 0x62_3a_2d,
                sideSteps: sideLanding(id, i)
                    ? (g, h) => buildSideLanding(g, h, size[0], i === 1)
                    : undefined,
            });
        },
        endWall: (p, side, width, _, top) => buildGable(p, side, width, top, red, color, brick),
    });

    builder.pose(0, 0, l * 0.5, 0, () => {
        builder.level(271);

        for (let j = 0; j < 6; j++) {
            const x = (w * (j - 2.5)) / 6;

            for (let k = 1; k < 5; k++) {
                buildLandingWindow(builder, x, base + k * floor + 1.128, ivory);
            }
        }

        builder.level();

        if (!red) {
            const x = (-w * 2.5) / 6 - w / 21;

            builder.box(
                builder.metal,
                0xbe_87_25,
                x,
                base + floor + 0.58,
                1.023,
                w / 42 - 0.058,
                1.038,
                0.047,
            );

            buildDiamondGrille(builder, (w * 2.5) / 6 + w / 42, base + 1.476);
        }
    });

    if (red) {
        builder.pose(0, 0, -l / 2, PI, () => {
            for (const i of [35, 34, 32, 31, 29, 25, 24, 17, 11, 6, 5]) {
                buildDiamondGrille(builder, w * ((i + 0.5) / 36 - 0.5), base + 1.471);
            }

            buildRainPipe(builder, w / 2 - 0.211, 15.557, 0.178, -0.913);
        });
    } else {
        buildAgency(builder, b);
    }
};

const buildWalkSteps = builder => {
    const {box, rod, metal, concrete, ground} = builder;
    const bottom = ground(0, -1.449);
    const top = ground(0, 1.577) + 0.029;
    const rise = (top - bottom) / 5;

    for (let i = 0; i < 5; i++) {
        const level = bottom + (i + 1) * rise;
        const front = -0.813 + i * 0.334;
        const end = i === 4 ? 1.528 : front + 0.351;

        box(
            concrete,
            0xa3_9d_92,
            0,
            (level + bottom) / 2 - 0.056,
            (front + end) * 0.5,
            2.117,
            level - bottom + 0.112,
            end - front,
        );

        box(concrete, 0xcb_c1_b2, 0, level - 0.027, front, 2.122, 0.054, 0.106);
    }

    for (const [z, y] of [
        [-0.722, bottom + rise],
        [0.552, top],
        [1.524, top],
    ]) {
        rod(metal, steel, [1.016, y - 0.065, z], [1.016, y + 0.917, z], 0.05);
    }

    builder.line(
        metal,
        steel,
        [
            [1.016, bottom + rise + 0.917, -0.722],
            [1.016, top + 0.917, 0.552],
            [1.016, top + 0.917, 1.524],
        ],
        0.057,
        0.055,
        8,
    );
};

export const registerMarksaNorth = (block, site, frame) => {
    for (const id of porchSizes.keys()) {
        block(id, buildNorthFlat, PI, 1293);
    }

    const f = frame(...stationYard);
    const [u, v, a] = marksaSteps;
    site(frame(...f.at(u, v), a + f.a), buildWalkSteps, 233, 3);
};
