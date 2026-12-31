import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildArchedDoor} from '../komitetskaya/arched-door.js';
import {
    buildBrickBase,
    buildDiamondGrille,
    buildBrickStairHouse,
    stairHouseWindows as sash,
} from '../komitetskaya/brick-stair-house.js';

import {buildGrabinaFitness} from './fitness-court.js';
import {buildShopCourt} from './house-17-shops.js';
import {getFitnessFrame} from './houses-13-17-plan.js';
import {buildBasementHatch, buildStairFront, buildWindowReveal} from './stair-fronts.js';

const gardenFront = (builder, b) => {
    const step = b.w / 15;
    const y = base + 0.694 + sash.height * 0.5;
    const {box, metal} = builder;
    buildBrickBase(builder, b.w, true);

    for (let i = -7; i <= 7; i++) {
        const x = i * step;
        const seed = 1.192 * i + 0.567;
        const span = {...sash, x, z: 0.024, w: step + 0.001, seed};

        if (i === 0 || i === 3) {
            buildElevation(builder, {...span, width: 0, height: 0});

            buildElevation(builder, {
                ...span,
                z: 0.041,
                rows: 3,
                base: i === 0 ? 4.387 : base + floor,
            });

            const ground = builder.ground(x, b.l * 0.5 + 0.795);

            if (i === 0) {
                buildArchedDoor(builder, 0, ground + 0.034, false, 0);
            } else {
                box(builder.plaster, 0xee_e8_d9, x, ground + 0.813, 0.127, 1.368, 1.781, 0.186);
                box(metal, 0x83_31_21, x, ground + 0.797, 0.233, 1.195, 1.634, 0.104);
            }

            continue;
        }

        buildElevation(builder, span);
        buildWindowReveal(builder, x);

        if (i > 2 || i === 1 || i === -1) {
            buildDiamondGrille(builder, x, y);
        }
    }

    for (const i of [-7.363, -4.417, 2.139, 7.372]) {
        buildRainPipe(builder, step * i, b.height, 0.241);
    }

    for (const h of [base + floor * 3 - 0.176, base + floor * 3 + 0.517]) {
        box(builder.brick, 0xa6_8a_67, 0, h, 0.111, b.w + 0.113, 0.173, 0.183);
        box(metal, 0x8b_78_6f, 0, h + 0.107, 0.179, b.w + 0.203, 0.053, 0.143);
    }

    buildBasementHatch(
        builder,
        b.w * 0.5 - 1.837,
        builder.ground(b.w * 0.5 - 1.837, b.l * 0.5 + 1.069),
    );

    buildCondenser(builder, -step * 1.596, 7.43, 0.235);
};

const paintedEnd = (builder, w, side) => {
    const bottom = base + 0.088;
    const band = side === 1 ? 0x99_a8_b8 : 0xe9_e6_db;

    buildElevation(builder, {
        ...sash,
        base: bottom,
        z: 0.044,
        w,
        h: 1.021,
        color: band,
        width: 0,
        height: 0,
        rows: 1,
    });
};

export const registerGrabinaCourts = (block, site) => {
    block(2626, (builder, b) =>
        buildBrickStairHouse(builder, b, gardenFront, buildStairFront, {
            end: paintedEnd,
            roof: 0x86_84_79,
        }),
    );

    block(2627, (builder, b) =>
        buildBrickStairHouse(builder, b, buildStairFront, buildShopCourt, {
            end: paintedEnd,
            mauve: true,
            roof: 0xa0_9f_97,
        }),
    );

    site(getFitnessFrame(createSiteFrame), buildGrabinaFitness, 306, 18);
};
