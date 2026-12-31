import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
    getGuletskayaWallHeight,
} from '../../../buildings/facades/guletskaya-facades.js';

export const eave = getGuletskayaWallHeight(4);
export const belt = base + floor;
export const brick = 0xd0_bc_9e;
export const snow = 0xf2_f0_e6;
export const wine = 0x8e_3c_31;
export const slate = 0x54_50_4c;
const sides = [-1, 1];

export const buildBands = (builder, w, y, paint, depth = 0) => {
    const {box, metal, matte} = builder;
    box(matte, wine, 0, (y + base) * 0.5 - 0.31, 0.036, w + 0.029, base - y + 0.622, 0.123);
    box(matte, paint, 0, belt - 0.181, 0.041, w + 0.124, 0.483, 0.191);
    box(metal, 0x88_82_76, 0, belt + 0.054, 0.12, w + 0.183, 0.063, 0.193);

    for (const [dy, dz] of [
        [-0.092, 0.115],
        [-0.273, 0.064],
        [-0.463, 0.023],
    ]) {
        box(matte, brick, 0, eave + dy, depth + dz, w + 0.196, 0.146, 0.231);
    }

    box(metal, slate, 0, eave + 0.025, depth + 0.193, w + 0.332, 0.077, 0.213);
    box(matte, brick, 0, belt + 2 * floor + 0.298, depth + 0.039, w + 0.068, 0.142, 0.159);
};

export const buildLower = (builder, w, paint, doors, step = 2.432, wide = false) => {
    const {box, matte, metal} = builder;
    const wall = {base, h: floor, w, tile: wallFinish.painted, color: paint, rows: 1, width: 0};
    buildElevation(builder, wall);
    const n = Math.floor(w / step);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);

        if (doors.some(u => Math.abs(u - x) < (wide ? 2.185 : 1.393))) {
            continue;
        }

        const width = wide ? 2.289 : 1.158;

        buildElevation(builder, {
            ...wall,
            x,
            z: 0.018,
            w: w / n,
            width,
            height: 1.639,
            seed: i * 0.181,
            kind: wallStyle.transom,
        });

        box(matte, paint, x, 1.477, 0.059, width + 0.17, 0.182, 0.195);
        box(metal, snow, x, 1.526, 0.117, width + 0.212, 0.088, 0.192);

        if (i % 3 === 0) {
            box(
                matte,
                paint,
                x + (w / n) * 0.462,
                (base + belt) * 0.5,
                0.063,
                0.247,
                floor - 0.242,
                0.141,
            );
        }

        if (i % 2 !== 0) {
            continue;
        }

        box(matte, slate, x, 0.359, 0.112, 0.823, 0.413, 0.041);
        builder.level(131);

        for (let j = 0; j < 5; j++) {
            box(metal, 0x36_36_34, x + (j - 2) * 0.134, 0.361, 0.159, 0.024, 0.433, 0.026);
        }

        builder.level();
    }
};

// the top band has closely spaced single sashes in place of the broad windows below
export const buildUpper = (builder, w, n, z = 0, seed = 0.568) => {
    const wall = {w, n, h: floor, z, base: belt, color: brick, tile: wallFinish.whiteBrick, seed};

    buildElevation(builder, {
        ...wall,
        width: Math.min(2.443, w / n - 0.62),
        height: 1.713,
        kind: wallStyle.transom,
        rows: 2,
    });

    buildElevation(builder, {
        ...wall,
        n: n * 2,
        base: belt + 2 * floor,
        width: Math.min(1.122, w / (n * 2) - 0.48),
        height: 1.728,
    });

    builder.level(362);

    for (let i = 1; i < 2 * n; i++) {
        const x = w * (i / (2 * n) - 0.5);
        builder.box(builder.matte, brick, x, eave - 1.719, z + 0.035, 0.173, 2.664, 0.123);
    }

    builder.level();
};

export const buildEntry = (builder, x, y, count = 2, landing = 0.988, shade = wine) => {
    const {box, metal, matte} = builder;
    const step = y + 0.155 * count;
    buildStoop(builder, x, 0.022, 1.884, step, count, 0.155, landing);
    box(matte, slate, x, step + 1.273, 0.139, 1.404, 2.63, 0.297);
    box(metal, shade, x, step + 1.143, 0.286, 1.309, 2.269, 0.096);
    box(metal, 0x2a_2d_2b, x, step + 2.403, 0.288, 1.221, 0.257, 0.079);
    box(metal, 0xc0_af_8d, x - 0.506, step + 1.133, 0.347, 0.042, 0.244, 0.079);
    box(metal, 0x38_36_36, x - 0.726, step + 1.174, 0.187, 0.134, 0.271, 0.157);
    builder.level(154);

    for (const s of sides) {
        box(
            matte,
            0xb5_83_78,
            x + s * 0.979,
            step - 0.12,
            landing * 0.5,
            0.135,
            0.55,
            landing + 0.159,
        );

        box(metal, slate, x + s * 0.287, step + 2.387, 0.338, 0.035, 0.272, 0.036);
    }

    builder.level();
};

export const buildBalconyRail = (builder, x, y, w, z, tint = slate) => {
    const {box, metal} = builder;

    for (const dy of [0.141, 0.967]) {
        box(metal, tint, x, y + dy, z, w, 0.071, 0.061);
    }

    builder.level(285);
    const n = Math.ceil(w / 0.167);

    for (let i = 0; i <= n; i++) {
        box(metal, tint, x + w * (i / n - 0.5), y + 0.497, z, 0.034, 0.967, 0.034);
    }

    builder.level();
};
