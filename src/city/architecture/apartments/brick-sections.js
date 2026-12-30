import {buildGlassRibbon} from '../curtain-wall.js';
import {buildAirConditioner} from '../shopfronts/fixtures.js';

import {buildElevation, wallStyle, wallFinish} from './walls.js';

const ivory = 0xe6_e1_d2,
    white = 0xec_e8_de;

export const YELLOW = 0xd7_98_42;
export const COCOA = 0x87_57_44;
export const CLAY = 0x9d_47_3b;
export const BUTTER = 0xe7_b2_5c;
export const BRICK_FLOOR_HEIGHT = 2.991;

export const corners = (building, frame) =>
    building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => frame.local(x * 0.1, building.loops[0][i * 2 + 1] * 0.1));

const band = (builder, x, w, z, lo, n, col, kind, seed) => {
    const nWindows = Math.max(1, Math.floor(w / (kind === 1 ? 4.015 : 2.739)));
    let gap;

    if (kind === 1) {
        gap = 0.598;
    } else {
        gap = kind === 2 ? 0.265 : Math.max(0.852, (w / nWindows) * 0.346);
    }

    const getSectionWidth = () => {
        if (kind === 1) {
            return 4.344;
        }

        return kind === 2 ? 3.92 : 2.018;
    };

    const width = kind < 0 ? 0 : Math.min(w / nWindows - gap, getSectionWidth());

    buildElevation(builder, {
        w,
        h: BRICK_FLOOR_HEIGHT,
        x,
        z,
        base: lo,
        rows: n,
        width,
        height: kind === 2 ? 1.981 : 1.617,
        n: nWindows,
        color: col,
        kind: kind > 0 ? wallStyle.ribbon : wallStyle.flat,
        tile: wallFinish.whiteBrick,
        seed,
    });
};

// угловые секции в плане выступают вперёд, облицовка продолжается на скошенные щёки
export const floors = (builder, w, lo, n, course, seed = 0.231) => {
    const {box, metal, matte} = builder;

    const stop = lo + n * BRICK_FLOOR_HEIGHT,
        ymid = (lo + stop) * 0.5;

    const scale = w / course.reduce((sum, c) => sum + c[0], 0);
    let u = -w * 0.5;

    for (const [
        k,
        [length, col, kind = 0, d = 0.064, first = COCOA, bevel = 0],
    ] of course.entries()) {
        const width = scale * length,
            x = u + width * 0.5;

        const r = u + width;
        u = r;
        const b = Math.min(bevel, width * 0.32, d - 0.029);
        const s = seed + 0.154 * k;

        if (d > 0.14) {
            box(matte, col, x, ymid, d * 0.5 - 0.066, width - b * 2 - 0.037, stop - lo, d + 0.074);

            box(
                matte,
                first,
                x,
                lo + BRICK_FLOOR_HEIGHT * 0.5,
                d * 0.5 - 0.049,
                width - b * 2 - 0.028,
                BRICK_FLOOR_HEIGHT,
                d + 0.085,
            );

            if (b > 0.035) {
                for (const t of [-1, 1]) {
                    const a = t * Math.atan2(d - 0.054, b);
                    const aW = Math.hypot(d - 0.054, b);

                    builder.pose(x + t * (width - b) * 0.5, 0, (d + 0.054) * 0.5, -a, () => {
                        band(builder, 0, aW + 0.038, 0.011, lo, 1, first, 1, s);

                        band(
                            builder,
                            0,
                            aW + 0.038,
                            0.012,
                            lo + BRICK_FLOOR_HEIGHT,
                            n - 1,
                            col,
                            1,
                            s,
                        );

                        box(matte, ivory, 0, lo - 0.064, -0.037, aW + 0.133, 0.279, 0.283);
                        box(metal, white, 0, stop + 0.007, -0.048, aW + 0.187, 0.153, 0.211);
                    });
                }
            }
        }

        const span = width - 2 * b;

        if (kind === 3) {
            // открытый лестничный балкон с перилами
            box(matte, 0x44_33_2f, x, ymid, 0.116, span, n * BRICK_FLOOR_HEIGHT, 0.089);

            for (let j = 0; j < n; j++) {
                const y = lo + j * BRICK_FLOOR_HEIGHT;
                box(matte, j ? col : first, x, y + 0.084, d * 0.5, span, 0.365, d + 0.243);
                box(metal, 0xb6_b1_a3, x, y + 0.936, d, span + 0.067, 0.091, 0.108);
                builder.level(358);

                for (let l = 0; l <= 10; l++) {
                    box(
                        metal,
                        ivory,
                        x + span * (l * 0.1 - 0.5),
                        y + 0.641,
                        d,
                        0.036,
                        0.823,
                        0.055,
                    );
                }

                builder.level();
            }
        } else {
            band(builder, x, span + 0.025, d + 0.032, lo, 1, first, kind, s);

            band(
                builder,
                x,
                span + 0.026,
                d + 0.034,
                lo + BRICK_FLOOR_HEIGHT,
                n - 1,
                col,
                kind,
                s + 0.066,
            );
        }

        box(matte, ivory, x, lo - 0.058, d * 0.5, span + 0.053, 0.275, d + 0.295);
        box(metal, white, x, stop + 0.012, d * 0.5, span + 0.089, 0.136, d + 0.302);

        if (kind < 0) {
            for (let i = 1; i < n; i += 3) {
                box(metal, white, x, lo + i * BRICK_FLOOR_HEIGHT, d + 0.043, span, 0.087, 0.089);
            }
        }

        if (kind === 0 && span > 1.92) {
            builder.level(271);

            for (let i = 1 + (k % 3); i < Math.min(n, 13); i += 4 + (k % 2)) {
                buildAirConditioner(
                    builder,
                    x + Math.min(1.154, span * 0.343) * (i % 2 ? 1 : -1),
                    lo + i * BRICK_FLOOR_HEIGHT + 0.305,
                    d + 0.094,
                );
            }

            builder.level();
        }
    }
};

export const flatCourses = (w, col, bottom = col) => {
    const groups = Math.max(1, Math.floor(w / 11.433));
    const course = [];

    for (let i = 0; i < groups; i++) {
        course.push(
            [7.24, col, 0, 0.082, bottom],
            [3.61, i % 2 ? col : bottom, 2, 0.921, bottom, 0.279],
        );
    }

    return course;
};

export const annular = (builder, path, y, h, rows, tint, topTint, glass = 0xc0_c6_c7) => {
    buildGlassRibbon(builder, path, y, y + h * rows, {
        rows,
        recess: 0.532,
        loggia: true,
        step: 1.221,
        unit: 4,
        tint: glass,
    });

    for (let i = 0; i <= rows; i++) {
        const yy = y + h * i;
        const hh = i === rows ? 0.578 : 1.087;
        const annularBand = (off, ys) => path.map(([u, v]) => [u, ys, v + off]);

        builder.skin(builder.matte, i === 0 ? topTint : tint, [
            annularBand(0.023, yy - hh * 0.5),
            annularBand(0.023, yy + hh * 0.5),
        ]);

        if (i === rows || i < 2) {
            builder.line(
                builder.metal,
                white,
                path.map(([u, v]) => [u, yy + hh * 0.5, v + 0.027]),
                0.09,
                0.088,
            );
        }
    }
};

export const doorCap = (builder, x, z, w, tint = 0x85_35_2e) => {
    const {metal, box} = builder;

    const ring = dz =>
        Array.from({length: 13}, (_, i) => {
            const t = i / 6 - 1;
            return [x + t * w * 0.5, 2.966 + 0.89 * (1 - t * t), z + dz];
        });

    const rear = ring(0);
    const front = ring(2.517);
    builder.skin(metal, tint, [front, rear]);
    builder.line(metal, tint, front, 0.122, 0.129);
    builder.rod(metal, tint, front[0], front[12], 0.147, 0.169);

    for (const s of [-1, 1]) {
        box(metal, tint, x + s * w * 0.462, 1.441, z + 2.436, 0.185, 3.022, 0.186);
    }

    builder.level(216);

    for (let i = 1; i < 12; i++) {
        builder.rod(metal, tint, front[i], rear[i], 0.069, 0.093);

        builder.rod(
            metal,
            tint,
            front[i],
            [front[i + (i % 2 ? -1 : 1)][0], 2.96, front[i][2]],
            0.071,
        );
    }

    builder.level();
};
