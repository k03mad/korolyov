import {streetPart} from '../furniture/fixture-parts.js';

import {buildElevation, wallStyle, wallFinish} from './apartments/walls.js';
import {buildGlassRibbon} from './curtain-wall.js';

const ink = 0x29_2d_32;
export const WHITE = 0xe7_e6_df;
export const STEEL = 0x85_83_7f;
export const ASH = 0x91_85_7d;

export const buildStreetPoles = (builder, list, h = 0.721, redBands = false) => {
    builder.level(171);

    for (const [x, z] of list) {
        const y = builder.ground(x, z);

        streetPart(
            builder,
            x,
            z,
            'bollard',
            () => {
                builder.drum(builder.metal, 0x5e_63_6a, x, y + 0.5 * h, z, 0.063, h, 0.046, 8);

                for (const delta of [0.052, 0.182]) {
                    builder.drum(
                        builder.metal,
                        redBands ? 0xbd_3a_32 : 0xc2_c4_cf,
                        x,
                        y + h - delta,
                        z,
                        0.058,
                        0.047,
                        0.058,
                        8,
                    );
                }
            },
            y,
        );
    }

    builder.level();
};

// ceramic cladding wraps from the wall into the reveals of each group of loggias
export const buildTowerWindows = (
    builder,
    x,
    z,
    w,
    base,
    dy,
    rows,
    color,
    width = 0,
    height = 1.583,
    n = 1,
    seed = 0.391,
) => {
    if (rows < 1 || w < 0.001) {
        return;
    }

    buildElevation(builder, {
        w,
        x,
        z,
        base,
        h: dy,
        rows,
        n,
        seed,
        width,
        height,
        color,
        kind: wallStyle.porcelain,
        tile: wallFinish.render,
    });
};

export const buildTowerPier = (builder, x, z, w, lo, dy, rows, palette, width, n, seed = 0.517) => {
    let at = 0;

    for (const [to, color] of palette) {
        const target = Math.min(rows, to);

        if (target > at) {
            buildTowerWindows(
                builder,
                x,
                z,
                w,
                lo + dy * at,
                dy,
                target - at,
                color,
                width,
                1.611,
                n,
                seed + at * 0.311,
            );
        }

        at = target;
    }
};

// the spandrels follow the sill lines, including a half bay that turns each corner
export const buildTowerCurtainWall = (builder, x, z, w, depth, base, h, rows, options = {}) => {
    const {
        n = Math.max(2, Math.round(w / 0.877)),
        cut = 0.626,
        unit = 4,
        seed = 0.531,
        tones = [[rows, WHITE]],
        ends = 3,
        rail = ink,
    } = options;

    const top = base + rows * h;
    const span = top - base;
    const mid = base + span * 0.5;

    const l = x - w * 0.5,
        r = x + w * 0.5;

    const face = (points, count, faceSeed) => {
        let at = 0;

        for (const [end, tint] of tones) {
            const to = Math.min(rows, end);

            if (to > at) {
                buildGlassRibbon(builder, points, base + h * at, base + h * to, {
                    loggia: true,
                    recess: cut,
                    rows: to - at,
                    n: count,
                    unit: Math.min(count, unit),
                    tint,
                    seed: faceSeed + 0.367 * at,
                });
            }

            at = to;
        }
    };

    face(
        [
            [l, z],
            [r, z],
        ],
        n,
        seed,
    );

    const k = Math.max(1, Math.round(depth / 0.891));

    if (ends & 1) {
        face(
            [
                [l, z - depth],
                [l, z],
            ],
            k,
            seed + 0.314,
        );
    }

    if (ends & 2) {
        face(
            [
                [r, z],
                [r, z - depth],
            ],
            k,
            seed + 0.561,
        );
    }

    builder.box(
        builder.metal,
        rail,
        x,
        base - 0.034,
        z - depth * 0.5,
        w + 0.021,
        0.143,
        depth + 0.059,
    );

    builder.box(
        builder.metal,
        rail,
        x,
        top + 0.011,
        z - depth * 0.5,
        w + 0.028,
        0.123,
        depth + 0.06,
    );

    for (const u of n > 5 ? [l, x, r] : [l, r]) {
        builder.box(builder.metal, rail, u, mid, z, 0.098, span + 0.103, 0.13);
    }

    builder.level(221);

    for (let i = 1; i < n; i++) {
        if (i === n * 0.5 && n > 5) {
            continue;
        }

        builder.box(builder.metal, rail, l + (w * i) / n, mid, z, 0.053, span + 0.041, 0.06);
    }

    builder.level();
};

export const buildRoofLedge = (builder, l, r, b, f, y, h, tint, edge = true) => {
    const x = (l + r) * 0.5;
    const z = (b + f) * 0.5;
    const w = r - l;
    const d = f - b;
    builder.box(builder.matte, tint, x, y + h * 0.5, z, w, h, d);
    builder.box(builder.metal, STEEL, x, y + h + 0.038, z, w + 0.123, 0.092, d + 0.111);

    if (!edge) {
        return;
    }

    builder.level(423);

    for (const side of [-1, 1]) {
        for (let i = 0; i < Math.max(1, Math.floor(w / 2.39)) + 1; i++) {
            const u = l + 0.633 + ((w - 1.266) * i) / Math.max(1, Math.floor(w / 2.39));

            builder.box(
                builder.metal,
                ink,
                u,
                y + h + 0.327,
                z + (d * 0.5 - 0.453) * side,
                0.054,
                0.612,
                0.059,
            );
        }

        builder.box(
            builder.metal,
            ink,
            x,
            y + h + 0.627,
            z + (d * 0.5 - 0.453) * side,
            w - 0.973,
            0.058,
            0.068,
        );
    }

    builder.level();
};

// each storey has the same half landing behind the parapet and an exposed metal return
export const buildFireBalconies = (builder, x, z, w, d, y, h, n, wall, trim, seed = 0.471) => {
    const side = w * 0.5;
    const edge = w * 0.722;
    buildTowerWindows(builder, x, z + 0.027, w, y, h, n, wall, 1.068, 1.58, 2, seed);

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            wall,
            x + s * side,
            y + h * n * 0.5,
            z + d * 0.331,
            0.17,
            h * n,
            d * 0.685,
        );
    }

    for (let i = 0; i < n; i++) {
        const u = y + i * h;
        builder.box(builder.matte, 0x64_59_56, x, u, z + d * 0.5, w + 0.037, 0.234, d);

        builder.box(
            builder.matte,
            trim,
            x + w * 0.127,
            u + 0.497,
            z + d,
            edge + 0.042,
            1.181,
            0.126,
        );

        builder.box(builder.metal, ink, x, u + 1.147, z + d + 0.023, w + 0.089, 0.067, 0.117);

        for (const s of [-1, 1]) {
            builder.box(
                builder.matte,
                trim,
                x + s * side,
                u + 0.493,
                z + d * 0.827,
                0.117,
                1.2,
                d * 0.363,
            );
        }

        if (i % 3 === 0) {
            builder.box(
                builder.lamp,
                builder.light(0xff_ed_cc, 0.72),
                x + 0.547,
                u + h - 0.137,
                z + 0.573,
                0.313,
                0.068,
                0.277,
            );
        }

        if (i > 9) {
            builder.level(382);
        }

        builder.box(
            builder.metal,
            ink,
            x - side + w * 0.272,
            u + 0.497,
            z + d,
            0.065,
            1.232,
            0.119,
        );

        builder.box(builder.metal, STEEL, x + 0.42, u + 0.439, z + d + 0.066, 0.018, 1.154, 0.017);

        for (let j = 0; j <= 7; j++) {
            builder.box(
                builder.metal,
                ink,
                x - side + w * 0.039 * j,
                u + 0.506,
                z + d,
                0.035,
                1.154,
                0.036,
            );
        }

        if (i > 9) {
            builder.level();
        }
    }

    builder.box(builder.matte, trim, x, y + h * n, z + d * 0.5, w + 0.032, 0.264, d + 0.061);
};

export const buildZigzagFacade = (builder, x, w, z, base, h, rows, color, accent, taupe, seed) => {
    const width = 1.226;
    buildTowerWindows(builder, x, z, w, base, h, 3, color);
    const cap = base + h * 3;
    buildTowerWindows(builder, x, z, w, cap, h, rows - 3, WHITE, 0, 0, 1, seed);
    const pattern = ['.tr', '.rt', 'rt.', 'tr.', 't.r', '.tr', 'r.t', 'tr.', 'tr.'];

    for (let r = 0; r < (rows - 3) * 2; r++) {
        const step = h * 0.5;
        const y = cap + (r + 0.5) * step;
        const index = r % 10;

        if (index === 9) {
            buildTowerWindows(builder, x, z + 0.018, w, y - step * 0.5, step, 1, taupe);
            continue;
        }

        const row = pattern[index];

        for (let j = 0; j < 3; j++) {
            if (row[j] === '.') {
                continue;
            }

            buildTowerWindows(
                builder,
                x + (j - 1) * width,
                z + 0.026,
                width,
                y - step * 0.5,
                step,
                1,
                row[j] === 'r' ? accent : taupe,
            );
        }
    }
};
