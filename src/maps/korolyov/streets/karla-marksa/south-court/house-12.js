import {
    buildLandingWindow,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../../city/architecture/low-rise-houses.js';
import {buildDiamondGrille} from '../../komitetskaya/brick-stair-house.js';
import {buildMarksaPorch} from '../brick-porch.js';
import {buildGableLadder} from '../gable-ladder.js';

import {marksa12Steps} from './preschool-plan.js';

const color = 0xc3_74_51;
const ivory = 0xe7_e3_d8;
const base = 1.064;
const floor = 2.79;
const tile = wallFinish.silicate;

const buildEndWall = (builder, side, w, lo, top) => {
    buildElevation(builder, {w, base: lo, h: top - lo, width: 0, tile, color});

    if (side < 0) {
        buildElevation(builder, {
            w,
            base: lo,
            h: 0.938,
            width: 0,
            tile,
            color: 0xdf_d7_d0,
            z: 0.013,
        });
    } else {
        for (const [x, width, h] of [
            [-4.92, 1.958, 1.136],
            [0.993, 0.758, 0.757],
        ]) {
            buildElevation(builder, {
                x,
                w: width,
                base: lo,
                h,
                width: 0,
                tile,
                color: ivory,
                z: 0.013,
            });
        }

        buildGableLadder(builder, 0.394);
    }

    return true;
};

export const buildMarksa12 = (builder, b) => {
    const {w, l} = b;

    buildLowRiseHouse(builder, b, {
        sections: 4,
        base,
        h: floor,
        cornice: 0.329,
        color,
        brick: tile,
        liner: 0x9a_41_49,
        fronts: [1, 4],
        backs: [1],
        wallSign: false,
        shutters: [
            [2, 0, 1, 0],
            [0, 2, 1, 0],
            [1, 2, 0, 0],
            [1, 1, 0, 0],
        ],
        roof: {lift: 1.393, hip: 6.862, flues: 8, flue: 0x99_54_42, tint: 0x6d_71_74},
        portal: (p, x, y, i) =>
            buildMarksaPorch(p, x, y, {
                size: marksa12Steps[i],
                color: 0x60_36_2c,
                hasPipe: i === 0 || i === 3,
            }),
        endWall: buildEndWall,
    });

    builder.pose(0, 0, l * 0.5, 0, () => {
        builder.level(268);

        for (let i = 0; i < 4; i++) {
            const mid = (w * (i - 1.5)) / 4;

            for (let k = 1; k < 5; k++) {
                buildLandingWindow(builder, mid, base + k * floor + 1.123, ivory);
            }
        }

        builder.level();

        for (const i of [1, 2, 17, 23, 25]) {
            buildDiamondGrille(builder, w * ((i + 0.5) / 28 - 0.5), base + 1.484);
        }

        const x = -w / 8 - w / 14;

        builder.box(
            builder.metal,
            0xc0_91_34,
            x,
            base + floor + 0.573,
            1.042,
            w / 28 - 0.085,
            1.062,
            0.058,
        );
    });

    builder.pose(0, 0, -l * 0.5, Math.PI, () => {
        buildRainPipe(builder, w / 2 - 0.173, 15.46, 0.167);

        for (const [x, width] of [
            [w / 2 - 3.159, 2.911],
            [-w / 2 + 6.222, 1.84],
            [-w / 2 + 13.977, 4.995],
        ]) {
            buildElevation(builder, {
                x,
                w: width,
                base,
                h: 0.525,
                width: 0,
                tile,
                color: ivory,
                z: 0.014,
            });
        }
    });
};
