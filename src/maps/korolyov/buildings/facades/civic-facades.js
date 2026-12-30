import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';

import {buildCampusFlag} from './campus.js';

const {PI} = Math,
    grey = 0x9a_98_96,
    milk = 0xe7_e6_df;

export const tracedWalls = (builder, building, top, wall, front, trim) => {
    const ring = building.loops[0];
    const local = [];

    for (let i = 0; i < ring.length; i += 2) {
        local.push(builder.f.local(ring[i] * 0.1, ring[i + 1] * 0.1));
    }

    buildArcadeShell(builder, local, top, wall, front, trim);
};

// intervals can share one material while keeping reveals, plinth and flashing in relief
export const casements = (
    builder,
    x,
    z,
    w,
    rows,
    {
        n = Math.max(1, Math.floor(w / 3.18)),
        width = 1.673,
        height = 1.923,
        base = 0.606,
        h = 3.245,
        tint = 0xe9_de_d2,
        tile = wallFinish.whiteBrick,
        kind = wallStyle.transom,
        seed = 0.269,
        cap = 0.44,
        sill = grey,
        plinth = 0x80_75_71,
        pipe = false,
        units = 0,
        posts = 0,
    } = {},
) => {
    const {box, metal, matte} = builder;

    if (w < 0.04) {
        return;
    }

    const step = w / n,
        win = width ? Math.max(0, Math.min(width, step - 0.532)) : 0;

    const top = base + h * rows;

    buildElevation(builder, {
        w,
        n,
        x,
        z,
        base,
        h,
        rows,
        tile,
        kind,
        color: tint,
        width: win,
        height,
        seed,
    });

    if (plinth) {
        box(
            builder.concrete,
            plinth,
            x,
            (base - 1.11) * 0.5,
            z - 0.065,
            w + 0.016,
            base + 1.123,
            0.207,
        );
    }

    if (cap > 0) {
        buildElevation(builder, {
            x,
            z,
            w,
            n,
            base: top,
            h: cap,
            tile,
            color: tint,
            width: 0,
            seed: seed + 0.71,
        });

        box(metal, 0x67_64_63, x, top + cap, z + 0.011, w + 0.062, 0.105, 0.179);
    }

    if (pipe) {
        buildRainPipe(builder, x - w * 0.5 + 0.169, top + cap, z + 0.178, 0.266);
    }

    if (posts) {
        for (let k = 0; k <= n; k++) {
            const u = x - w * 0.5 + step * k;

            box(
                matte,
                posts,
                u,
                (top + cap + base) * 0.5,
                z + 0.105,
                0.258,
                top + cap - base + 0.096,
                0.285,
            );

            box(metal, grey, u, top + cap + 0.123, z + 0.112, 0.322, 0.07, 0.39);
        }
    }

    if (!win) {
        return;
    }

    for (let k = 0; k < n; k++) {
        const u = x - w * 0.5 + step * (k + 0.5);

        if (units) {
            for (let j = 1; j < rows; j++) {
                const flip = (k + j) % 2 ? 1 : -1;

                if (Math.sin(k * 21.43 + j * 14.19 + seed * 3.1) * 0.5 + 0.5 < units) {
                    buildCondenser(
                        builder,
                        u + flip * (step * 0.432),
                        base + j * h - 0.046,
                        z,
                        flip,
                        0.729,
                    );
                }
            }
        }

        if (!sill) {
            continue;
        }

        builder.level(166);

        for (let j = 0; j < rows; j++) {
            box(
                metal,
                sill,
                u,
                base + j * h + (h - height) * 0.5 - 0.062,
                z + 0.088,
                win + 0.134,
                0.074,
                0.196,
                0,
                0.094,
            );
        }

        builder.level();
    }
};

export const buildPorticoFlags = (builder, x, y, z, size = 1) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.pose(0, 0, 0, -0.331, () => buildCampusFlag(builder, 0, 0, 0, 3.966), 0.773);

            for (const s of [-1, 1]) {
                const u = s * 0.612;

                builder.rod(
                    builder.metal,
                    0xa7_a6_a2,
                    [u, -0.232, 0],
                    [u + s * 0.587, 3.031, 0],
                    0.044,
                    0.044,
                    6,
                );

                const rows = [0, 1.228].map(t =>
                    Array.from({length: 9}, (_, i) => [
                        u + s * (0.281 + 0.22 * t + i * 0.123),
                        1.55 + t - i * 0.036,
                        0.158 * Math.cos(i * 0.93),
                    ]),
                );

                builder.skin(builder.matte, s < 0 ? 0xaf_24_2c : 0x27_48_76, rows);

                builder.skin(builder.matte, s < 0 ? 0xaf_24_2c : 0x27_48_76, rows.toReversed());
            }
        },
        size,
    );
};

// build the incline and both handrails between the landing and the footway
export const rampFlight = (builder, x, y, z, length, drop, width = 1.17, angle = 0) => {
    const {box, metal, line} = builder;

    builder.pose(x, y, z, angle, () => {
        const slope = Math.atan2(drop, length);

        box(
            builder.concrete,
            0xa4_a3_a2,
            0,
            -drop * 0.5 - 0.099,
            length * 0.5,
            width,
            0.182,
            Math.hypot(length, drop),
            0,
            slope,
        );

        const n = Math.ceil(length / 1.697);

        for (const s of [-1, 1]) {
            const u = s * width * 0.5;

            for (const h of [0.594, 0.881]) {
                line(
                    metal,
                    0xc0_c0_bc,
                    [
                        [u, h - 0.071, -0.26],
                        [u, h, 0.024],
                        [u, h - drop, length],
                        [u, h - drop - 0.069, length + 0.247],
                    ],
                    0.043,
                    0.044,
                    6,
                );
            }

            for (let j = 0; j <= n; j++) {
                box(
                    metal,
                    0xad_ad_af,
                    u,
                    0.421 - (drop * j) / n,
                    (length * j) / n,
                    0.047,
                    0.971,
                    0.049,
                );
            }

            box(
                metal,
                grey,
                u,
                0.035 - drop * 0.5,
                length * 0.5,
                0.056,
                0.091,
                Math.hypot(length, drop),
                0,
                slope,
            );
        }
    });
};

export const buildOuterLadder = (builder, x, z, top) => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        const a = x + s * 0.378;
        box(metal, 0x47_44_40, a, top * 0.5 + 1.456, z + 0.361, 0.077, top - 0.723, 0.061);

        builder.rod(
            metal,
            0x47_44_40,
            [a, top + 0.959, z + 0.359],
            [a, top + 0.966, z - 0.389],
            0.057,
        );
    }

    builder.level(212);

    for (let y = 2.197; y < top + 0.604; y += 0.33) {
        box(metal, 0x63_57_54, x, y, z + 0.357, 0.792, 0.054, 0.059);
    }

    for (let y = 3.863; y < top + 0.798; y += 1.362) {
        const row = Array.from({length: 9}, (_, i) => [
            x + 0.433 * Math.cos((PI * i) / 8),
            y,
            z + 0.336 + 0.678 * Math.sin((PI * i) / 8),
        ]);

        builder.line(metal, grey, row, 0.047, 0.053);
    }

    builder.level();
};

export const masonryStairs = (builder, x, y, z, steps = 4, w = 3.13) => {
    for (let i = 0; i < steps; i++) {
        const top = y - i * 0.154;

        builder.box(
            builder.concrete,
            grey,
            x,
            top - 0.139,
            z + 0.801 + i * 0.321,
            w + 0.065 * i,
            0.264,
            1.534,
        );

        builder.box(
            builder.metal,
            milk,
            x,
            top - 0.045,
            z + 1.565 + i * 0.321,
            w + 0.044 * i,
            0.024,
            0.041,
        );
    }
};
