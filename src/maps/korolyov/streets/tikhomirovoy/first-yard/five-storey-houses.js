import {buildWindowGrille} from '../../../../../city/architecture/apartments/compact-panel-block.js';
import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../../city/architecture/apartments/walls.js';

import {buildBalconyStack} from './balconies.js';
import {buildEnd} from './ends.js';
import {buildStairWindows, paintWallBase, panelFinish, sealJoints} from './painted-panels.js';
import {buildRoof} from './roofs.js';
import {getHouseLayout, yardOrigin} from './sections.js';
import {buildVestibule} from './vestibules.js';
import {buildYardFurniture} from './yard-furniture.js';

const {PI} = Math;

const buildLongSide = (builder, b, layout, court) => {
    const {base, bay, entries, offset, floor, isCorner} = layout;
    const {box, metal, matte, level} = builder;
    paintWallBase(builder, layout, b.w, b.height);

    const stacks = court
        ? [0, 4, 5, 9, 10, 14, 15, 19, 20, 24]
        : [1, 3, 6, 8, 11, 13, 16, 18, 21, 23];

    for (let i = 0; i < 25; i++) {
        const x = offset(i);
        const face = {...panelFinish(layout, b.seed + i * 0.0542 + (court ? 0 : 0.253)), w: bay, x};
        const entry = court ? entries.indexOf(i) : -1;

        if (entry !== -1) {
            buildStairWindows(builder, face);
            buildVestibule(builder, layout, entry, builder.ground(x, b.l * 0.5 + 1.178));
            continue;
        }

        buildElevation(builder, face);
        const j = stacks.indexOf(i);

        if (j !== -1) {
            buildBalconyStack(builder, layout, i, j, court);
        }

        if (court && !isCorner && [15, 16, 23, 24].includes(i)) {
            buildWindowGrille(builder, x, face.width, base + 1.538);
        }

        if ((court && Math.abs((i % 5) - 2) === 1) || (!court && i % 3 === 0)) {
            level(151);
            box(matte, 0x3f_2a_24, x, base - 0.454, 0.026, 0.612, 0.292, 0.04);

            for (const u of [-0.198, 0, 0.198]) {
                box(metal, 0x6a_3a_31, x + u, base - 0.454, 0.054, 0.022, 0.318, 0.028);
            }

            level();
        }
    }

    sealJoints(builder, layout, court);

    if (court) {
        if (isCorner) {
            buildCondenser(builder, offset(13) + 0.932, base + floor * 3 + 0.542, 0.071, 1, 0.756);
            buildCondenser(builder, offset(11) - 1.217, base + floor * 4 + 0.461, 0.066, 1, 0.748);
        } else {
            box(
                matte,
                0x5c_d1_cf,
                offset(24) - bay * 0.5,
                base + 0.287,
                0.036,
                bay * 2,
                0.58,
                0.02,
            );

            box(
                matte,
                0xdb_ce_c4,
                offset(21) - bay * 0.5,
                base + 0.288,
                0.036,
                bay * 2,
                0.58,
                0.02,
            );
        }
    }
};

const buildHouse = (builder, b) => {
    const layout = getHouseLayout(b);
    buildRoof(builder, b, layout);

    for (const s of [-1, 1]) {
        builder.pose(s * b.w * 0.5, 0, 0, -s * PI * 0.5, () => buildEnd(builder, b, layout, s));

        builder.pose(0, 0, s * b.l * 0.5, s > 0 ? 0 : PI, () =>
            buildLongSide(builder, b, layout, s === 1),
        );
    }
};

export const registerFirstYard = (block, site, frame) => {
    block(3272, buildHouse);
    block(3271, buildHouse);
    site(frame(...yardOrigin), buildYardFurniture, 428, 83);
};
