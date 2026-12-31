import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildKomitetskayaPlate} from './address-plate.js';
import {buildArchedDoor} from './arched-door.js';
import {
    stairHouseWindows as sash,
    buildCourtBalcony,
    buildBrickBase,
    buildDiamondGrille,
    buildBrickStairHouse,
} from './brick-stair-house.js';
import {collectionPoint} from './house-3-plan.js';
import {buildRecyclingCabinets} from './recycling-cabinets.js';

const pale = 0xdd_d2_bb;

const lintel = (builder, x, y, z, width) => {
    const w = width * 0.5;
    const pts = [-1, -0.401, 0.401, 1];

    for (let i = 0; i < 3; i++) {
        const a = pts[i] + 0.014;
        const b = pts[i + 1] - 0.014;
        const h = i === 1 ? 0.527 : 0.465;

        builder.skin(builder.plaster, i === 1 ? 0xe0_d5_be : 0xd9_cc_b1, [
            [
                [x + w * a, y, z],
                [x + w * b, y, z],
            ],
            [
                [x + (w + 0.393) * a, y + h, z],
                [x + (w + 0.393) * b, y + h, z],
            ],
        ]);
    }

    builder.box(builder.plaster, pale, x, y - 0.016, z - 0.074, width + 0.083, 0.086, 0.213);
};

const street = (builder, b) => {
    const {box, metal} = builder;
    const step = b.w / 15;
    const opening = base + 0.694 + sash.height;

    for (let k = -7; k <= 7; k++) {
        const x = k * step;
        const seed = 1.693 * k + 3.312;

        if (!k) {
            buildElevation(builder, {...sash, x, z: 0.027, w: step, seed, width: 0, height: 0});

            for (const y of [4.656, base + floor * 3]) {
                buildElevation(builder, {...sash, x, z: 0.057, w: step, seed, base: y, rows: 1});
            }

            lintel(builder, x, 4.656 + 0.694 + sash.height, 0.195, 1.649);
            continue;
        }

        buildElevation(builder, {...sash, x, z: 0.027, w: step + 0.001, seed});
        lintel(builder, x, opening, 0.217, 1.658);

        if (Math.abs(k) <= 2) {
            buildDiamondGrille(builder, x, base + 0.694 + sash.height * 0.5);
        }
    }

    buildBrickBase(builder, b.w, true);
    buildArchedDoor(builder, 0, builder.ground(0, b.l * 0.5 + 0.819) + 0.034, true);

    for (const y of [base + floor * 3 - 0.09, base + floor * 3 + 0.68]) {
        box(builder.matte, 0x95_63_52, 0, y, 0.098, b.w + 0.167, 0.102, 0.164);
        box(metal, 0x75_48_3b, 0, y + 0.045, 0.161, b.w + 0.229, 0.038, 0.153);
    }

    for (const s of [-1, 1]) {
        buildRainPipe(builder, step * (s === 1 ? 2.505 : -1.505), b.height, 0.286);
        buildRainPipe(builder, s * (b.w * 0.5 - 0.484), b.height, 0.274);
    }

    buildCondenser(builder, -step - 1.159, base + floor * 3 + 0.378, 0.357);
};

const court = (builder, b) => {
    const {w} = b;
    const step = w / 15;
    const openings = [1, 3, 5, 6, 8, 9, 11, 13];
    const types = [3, 0, 0, 3, 1, 0, 1, 3];

    for (let i = 0; i < 15; i++) {
        const x = (i - 7) * step;
        const seed = i * 1.4437 + 4.179;

        if (i % 5 === 2) {
            buildElevation(builder, {...sash, x, z: 0.026, w: step, seed, width: 0, height: 0});

            buildElevation(builder, {
                ...sash,
                x,
                z: 0.044,
                w: step,
                base: 4.109,
                rows: 3,
                seed,
                width: 1.192,
                height: 1.446,
            });

            const y = builder.ground(-x, -b.l * 0.5 - 1.632);
            buildArchedDoor(builder, x, y + 0.015, false, Math.floor(i / 5) + 1);
            continue;
        }

        const end = i === 14;

        buildElevation(builder, {
            ...sash,
            x: x - (end ? 0.4445 : 0),
            z: 0.026,
            w: step - (end ? 0.889 : 0),
            seed,
        });

        if (end) {
            buildElevation(builder, {
                ...sash,
                x: w * 0.5 - 0.4445,
                z: 0.026,
                w: 0.889,
                width: 0,
                height: 0,
            });
        }

        const which = openings.indexOf(i);

        if (which !== -1) {
            const cover = i === 1 ? 0x50_77_64 : 0x49_52_55;

            buildCourtBalcony(
                builder,
                x,
                types[which],
                0.12 + 0.107 * which,
                types[which] === 3 ? cover : 0,
            );
        }
    }

    buildBrickBase(builder, w, false);
    buildKomitetskayaPlate(builder, '3', w * 0.5 - 0.714);

    for (const x of [-step * 4.514, step * 2.519]) {
        buildRainPipe(builder, x, b.height, 0.241);
    }

    buildCondenser(builder, 1.158, 6.712, 0.145);
    buildDiamondGrille(builder, step * 6, base + 0.694 + sash.height * 0.5);
};

export const registerKomitetskaya3 = (block, site) => {
    block(2629, (builder, b) => buildBrickStairHouse(builder, b, street, court));
    site(createSiteFrame(...collectionPoint), buildRecyclingCabinets, 329, 6);
};
