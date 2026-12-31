import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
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

const {PI} = Math;
const iron = 0x59_4e_46;
const brick = 0xc6_ba_a4;
const cornice = getGuletskayaWallHeight(4);

export const stairHouseWindows = {
    height: 1.817,
    width: 1.478,
    tile: wallFinish.whiteBrick,
    color: brick,
    h: floor,
    base,
    rows: 4,
    kind: wallStyle.classical,
};

export const buildBrickBase = (builder, w, front, mauve = false) => {
    const {box, concrete, metal} = builder;

    const paint = front
        ? [0x9b_44_32, 0xb1_54_41, 0xbe_65_50]
        : [0x71_3b_38, 0x86_52_4b, 0x9d_70_62];

    const [red, trim, edge] = mauve ? [0x94_75_77, 0xab_91_8c, 0xbd_a3_9d] : paint;
    box(concrete, red, 0, base - 0.778, 0.023, w + 0.117, 1.56, 0.214);

    box(concrete, trim, 0, base - 0.147, 0.128, w + 0.289, 0.091, 0.146);

    box(concrete, red, 0, base - 0.019, 0.135, w + 0.352, 0.139, 0.256);

    box(metal, edge, 0, base + 0.058, 0.164, w + 0.426, 0.041, 0.217);

    for (const [dy, dz, h] of [
        [-0.162, 0.125, 0.11],
        [0.014, 0.176, 0.162],
        [0.144, 0.247, 0.097],
        [0.267, 0.329, 0.123],
    ]) {
        box(builder.matte, brick, 0, cornice + dy, dz * 0.45, w + dz * 2, h, dz + 0.094);
    }
};

export const buildDiamondGrille = (builder, x, y) => {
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

export const buildCourtBalcony = (builder, x, type, seed, cover = 0, row = 2) => {
    const y = base + row * floor;

    builder.pose(x, y, 0.096, 0, () =>
        buildLowRiseBalcony(builder, 2.073, floor, type, seed, false),
    );

    if (cover) {
        buildArchedAwning(builder, x, y + 2.291, 2.266, 1.371, 0.556, cover);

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
};

export const buildBrickStairHouse = (builder, b, east, west, options = {}) => {
    const {box, pose, metal} = builder;
    const {w, l, height} = b;
    box(builder.brick, brick, 0, height * 0.5, 0, w - 0.073, height, l - 0.073);
    pose(0, 0, l * 0.5, 0, () => east(builder, b));
    pose(0, 0, -l * 0.5, PI, () => west(builder, b));

    for (const side of [-1, 1]) {
        pose(side * w * 0.5, 0, 0, -side * PI * 0.5, () => {
            buildElevation(builder, {
                ...stairHouseWindows,
                z: 0.02,
                w: l,
                seed: 1.22,
                height: 0,
                width: 0,
            });

            buildBrickBase(builder, l, false, options.mauve);
            options.end?.(builder, l, side);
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
        tint: options.roof ?? 0x7d_79_72,
        flues: 5,
        flue: brick,
        guards: true,
    });
};
