import * as T from 'three';

const {PI} = Math;
const offWhite = 0xff_fa_ed;
const cream = 0xee_d4_b7;

export const crown = new T.LatheGeometry(
    [
        [0.985, 0],
        [1, 0.104],
        [0.932, 0.352],
        [0.772, 0.582],
        [0.518, 0.752],
        [0.224, 0.851],
        [0.122, 0.909],
        [0.067, 1.043],
        [0.016, 1.107],
    ].map(([r, h]) => new T.Vector2(r, h)),
    21,
);

const bulb = new T.LatheGeometry(
    [
        [0.65, 0],
        [0.892, 0.237],
        [0.99, 0.494],
        [0.987, 0.702],
        [0.926, 0.905],
        [0.723, 1.104],
        [0.385, 1.312],
        [0.149, 1.508],
        [0.041, 1.735],
        [0, 1.868],
    ].map(([r, h]) => new T.Vector2(r, h)),
    18,
);

export const cross = (builder, x, y, z, size, a = 0) => {
    const {rod, box, gold, orb} = builder;
    const tone = 0xf5_c2_42;
    orb(gold, tone, x, y + 0.138 * size, z, size * 0.154, size * 0.19, size * 0.154, 8);
    box(gold, tone, x, y + size * 0.773, z, size * 0.057, size * 1.411, size * 0.06, a);
    box(gold, tone, x, y + size * 0.996, z, size * 0.866, size * 0.076, size * 0.065, a);
    box(gold, tone, x, y + size * 1.268, z, size * 0.342, size * 0.056, size * 0.055, a);

    rod(
        gold,
        tone,
        [x - 0.244 * size * Math.cos(a), y + 0.699 * size, z - 0.244 * size * Math.sin(a)],
        [x + 0.244 * size * Math.cos(a), y + size * 0.542, z + 0.244 * size * Math.sin(a)],
        0.074 * size,
    );
};

export const dome = (
    builder,
    x,
    y,
    z,
    r,
    h,
    colour,
    cap,
    gilded = false,
    round = false,
    crossSize = Math.max(0.617, 0.403 * r),
) => {
    const {drum, metal, gold, porcelain, geometry, box, glass, level} = builder;
    const chapel = round ? builder.brick : porcelain;

    const p1 = y + h,
        span = r * 0.884;

    drum(chapel, colour, x, y + h * 0.5, z, span, h, span, 16);

    drum(
        porcelain,
        round ? 0xce_84_62 : cream,
        x,
        y + r * 0.091,
        z,
        r * 0.928,
        r * 0.216,
        r * 0.928,
        16,
    );

    drum(chapel, colour, x, p1 - r * 0.123, z, r * 0.943, r * 0.24, r * 0.967, 16);
    drum(metal, 0x94_84_69, x, p1, z, r * 0.988, r * 0.056, r, 20);

    geometry(
        gilded ? gold : metal,
        gilded ? 0xff_d0_70 : cap,
        round ? crown : bulb,
        x,
        p1,
        z,
        r,
        r,
        r,
    );

    cross(builder, x, p1 + r * (round ? 0.94 : 1.55), z, crossSize);
    level(492);

    for (let i = 0; i < 8; i++) {
        const a = PI * 0.25 * i + PI / 16;
        const s = -Math.sin(a);
        const c = Math.cos(a);
        const high = round ? h * 0.62 : h * 0.555;
        const d = r * 0.887;
        const w = r * 0.244;

        box(
            porcelain,
            offWhite,
            x + s * d,
            y + h * 0.49,
            z + c * d,
            w * 1.22,
            high + 0.169,
            0.16,
            a,
        );

        box(
            glass,
            0x29_41_58,
            x + s * (d + 0.074),
            y + h * 0.49,
            z + c * (d + 0.074),
            w,
            high,
            0.104,
            a,
        );

        if (r > 2.1) {
            box(
                porcelain,
                cream,
                x + s * (d + 0.118),
                y + h * 0.618,
                z + c * (d + 0.118),
                w,
                0.083,
                0.086,
                a,
            );
        }
    }

    level();
};
