import {getCumulativeLengths} from './curtain-wall.js';

// follow the outside of a shopfront, left to right as seen from the street
export const buildMallWall = (builder, [x, z], [u, v], draw) => {
    const w = Math.hypot(u - x, v - z);
    builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(v - z, u - x), () => draw(w));
};

export const buildFascia = (
    builder,
    points,
    y,
    h,
    color,
    thickness = 0.114,
    material = builder.metal,
) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        builder.box(
            material,
            color,
            (x + u) * 0.5,
            y,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z) + 0.032,
            h,
            thickness,
            Math.atan2(v - z, u - x),
        );
    }
};

export const buildCurvedLabel = (builder, points, y, h, mask, tint) => {
    const d = getCumulativeLengths(points),
        w = d.at(-1);

    const strip = t => points.map(([x, z], i) => [x, y + (t - 0.5) * h, z, d[i] / w, t]);

    builder.skin(typeof mask === 'string' ? builder.letters(mask) : mask, tint, [
        strip(0),
        strip(1),
    ]);
};

export const createLetterAtlas = (
    builder,
    key,
    line,
    font = '900 119px Arial',
    tone = '#fff',
    spacing = 0,
) =>
    builder.graphic(
        key,
        Math.min(1904, Math.max(442, line.length * 103)),
        151,
        (ctx, w, h) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = font;
            ctx.fillStyle = tone;

            if (spacing) {
                ctx.letterSpacing = `${spacing}px`;
            }

            const a = ctx.measureText(line).width;
            ctx.translate(w * 0.5, h * 0.536);
            ctx.scale((w - 14) / a, 1);
            ctx.fillText(line, 0, 0);
        },
        true,
    );

export const buildSteelRail = (
    builder,
    x,
    z,
    u,
    v,
    y = 0.014,
    t = y,
    h = 0.934,
    step = 1.311,
    material = 0x9c_a5_a9,
) => {
    const n = Math.max(1, Math.ceil(Math.hypot(u - x, v - z) / step));

    for (let i = 0; i <= n; i++) {
        const f = i / n;
        const a = x + (u - x) * f;
        const b = z + (v - z) * f;

        builder.box(
            builder.metal,
            material,
            a,
            y + (t - y) * f + h * 0.5,
            b,
            0.054,
            h + 0.016,
            0.053,
        );
    }

    for (const height of [0.341, 0.677, 1]) {
        const radius = height === 1 ? 0.061 : 0.027;

        builder.rod(
            builder.metal,
            material,
            [x, y + h * height, z],
            [u, t + h * height, v],
            radius,
            radius,
            6,
        );
    }
};

export const buildFanStairs = (builder, profile, d, count, rise, color = 0x92_8e_87) => {
    const y = rise * count - 0.049;

    for (let i = 0; i < count; i++) {
        const path = profile(d * i + 0.5 * d);

        buildFascia(
            builder,
            path,
            y - i * rise - 0.5 * rise,
            rise + 0.016,
            color,
            d + 0.123,
            builder.concrete,
        );

        buildFascia(builder, profile(d * (i + 1)), y - i * rise - 0.026, 0.055, 0xb7_b5_ac, 0.062);
    }

    return y;
};
