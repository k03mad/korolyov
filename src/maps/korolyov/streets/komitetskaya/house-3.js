import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
    getGuletskayaWallHeight,
} from '../../buildings/facades/guletskaya-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildKomitetskayaPlate} from './address-plate.js';
import {buildArchedDoor} from './arched-door.js';
import {collectionPoint} from './house-3-plan.js';
import {buildRecyclingCabinets} from './recycling-cabinets.js';

const {PI} = Math;
const iron = 0x59_4e_46;
const pale = 0xdd_d2_bb;
const brick = 0xc6_ba_a4;
const cornice = getGuletskayaWallHeight(4);

const sash = {
    height: 1.817,
    width: 1.478,
    tile: wallFinish.whiteBrick,
    color: brick,
    h: floor,
    base,
    rows: 4,
    kind: wallStyle.classical,
};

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

const wallBase = (builder, w, front) => {
    const {box, concrete, metal} = builder;
    const red = front ? 0x9b_44_32 : 0x71_3b_38;
    box(concrete, red, 0, base - 0.778, 0.023, w + 0.117, 1.56, 0.214);
    box(concrete, front ? 0xb1_54_41 : 0x86_52_4b, 0, base - 0.147, 0.128, w + 0.289, 0.091, 0.146);
    box(concrete, red, 0, base - 0.019, 0.135, w + 0.352, 0.139, 0.256);
    box(metal, front ? 0xbe_65_50 : 0x9d_70_62, 0, base + 0.058, 0.164, w + 0.426, 0.041, 0.217);

    for (const [dy, dz, h] of [
        [-0.162, 0.125, 0.11],
        [0.014, 0.176, 0.162],
        [0.144, 0.247, 0.097],
        [0.267, 0.329, 0.123],
    ]) {
        box(builder.matte, brick, 0, cornice + dy, dz * 0.45, w + dz * 2, h, dz + 0.094);
    }
};

const ironGrille = (builder, x, y) => {
    const {metal, rod} = builder;
    builder.level(97);

    for (const dir of [-1, 1]) {
        for (let n = -6; n <= 6; n++) {
            const u = n * 0.224;
            const a = Math.max(-0.71, u - 0.867);
            const b = Math.min(0.71, u + 0.867);

            rod(
                metal,
                iron,
                [x + a, y + (a - u) * dir, 0.118],
                [x + b, y + (b - u) * dir, 0.118],
                0.019,
                0.02,
            );
        }
    }

    builder.level();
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
            ironGrille(builder, x, base + 0.694 + sash.height * 0.5);
        }
    }

    wallBase(builder, b.w, true);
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
            const y = base + 2 * floor;

            builder.pose(x, y, 0.096, 0, () =>
                buildLowRiseBalcony(
                    builder,
                    2.073,
                    floor,
                    types[which],
                    0.12 + 0.107 * which,
                    false,
                ),
            );

            if (types[which] === 3) {
                buildArchedAwning(
                    builder,
                    x,
                    y + 2.291,
                    2.266,
                    1.371,
                    0.556,
                    i === 1 ? 0x50_77_64 : 0x49_52_55,
                );

                for (const side of [-1, 1]) {
                    builder.box(
                        builder.metal,
                        iron,
                        x + side * 1.026,
                        y + 1.516,
                        1.082,
                        0.041,
                        1.623,
                        0.039,
                    );
                }
            }
        }
    }

    wallBase(builder, w, false);
    buildKomitetskayaPlate(builder, '3', w * 0.5 - 0.714);

    for (const x of [-step * 4.514, step * 2.519]) {
        buildRainPipe(builder, x, b.height, 0.241);
    }

    buildCondenser(builder, 1.158, 6.712, 0.145);
    ironGrille(builder, step * 6, base + 0.694 + sash.height * 0.5);
};

const buildHouse = (builder, b) => {
    const {box, pose, metal} = builder;
    const {w, l, height} = b;
    box(builder.brick, brick, 0, height * 0.5, 0, w - 0.073, height, l - 0.073);
    pose(0, 0, l * 0.5, 0, () => street(builder, b));
    pose(0, 0, -l * 0.5, PI, () => court(builder, b));

    for (const side of [-1, 1]) {
        pose(side * w * 0.5, 0, 0, -side * PI * 0.5, () => {
            buildElevation(builder, {...sash, z: 0.02, w: l, seed: 1.22, height: 0, width: 0});
            wallBase(builder, l, false);
            buildRainPipe(builder, -l * 0.5 + 0.734, height, 0.276);

            if (side < 0) {
                for (const s of [-1, 1]) {
                    box(metal, iron, s * 0.283, 7.919, 0.502, 0.058, 11.947, 0.058);

                    for (let j = 0; j < 5; j++) {
                        box(metal, iron, s * 0.283, 2.481 + j * 2.635, 0.237, 0.051, 0.056, 0.552);
                    }
                }

                builder.level(193);

                for (let j = 0; j < 36; j++) {
                    box(metal, iron, 0, 2.051 + j * 0.334, 0.509, 0.633, 0.032, 0.039);
                }

                builder.level();
            }
        });
    }

    buildHippedRoof(builder, w, l, height, {
        hip: 0.646,
        lift: 1.397,
        tint: 0x7d_79_72,
        flues: 5,
        flue: brick,
        guards: true,
    });
};

export const registerKomitetskaya3 = (block, site) => {
    block(2629, buildHouse);
    site(createSiteFrame(...collectionPoint), buildRecyclingCabinets, 329, 6);
};
