import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';

const footbridgeTinColor = 0x9a_ad_b7;
const footbridgeBlueColor = 0x34_62_84;
const white = 0xe3_e6_e5;
const footbridgeIronColor = 0x30_41_4d;
const glass = 0x96_ba_cd;
export {footbridgeTinColor, footbridgeBlueColor, footbridgeIronColor};

// glazed elevations can rise at the same gradient as a flight of stairs
export const buildFootbridgeGlassScreen = (
    builder,
    left,
    right,
    bottom,
    top,
    n,
    base = 0,
    frames = 1,
) => {
    const [x, z] = left,
        [u, v] = right;

    const {w, box, metal, level, rod} = builder;
    const a = Math.atan2(v - z, u - x);
    const [h, k] = Array.isArray(bottom) ? bottom : [bottom, bottom];
    const [m, q] = Array.isArray(top) ? top : [top, top];
    const low = t => h + (k - h) * t;
    const high = t => m + (q - m) * t;
    const point = (t, y) => [x + (u - x) * t, y, z + (v - z) * t];
    const pane = getPavilionGlass(w);

    const band = (l, r, b, t, d, e, mat, col) =>
        builder.skin(mat, col, [
            [point(l, b), point(r, d)],
            [point(l, t), point(r, e)],
        ]);

    band(0, 1, h + base, m, k + base, q, pane, glass);

    if (base) {
        band(0, 1, h, h + base, k, k + base, metal, 0x89_9c_a8);
    }

    for (const [b, r] of [
        [h, k],
        [m, q],
    ]) {
        rod(metal, footbridgeTinColor, point(0, b), point(1, r), 0.076, 0.086);
    }

    level(457);

    if (base) {
        rod(metal, white, point(0, h + base), point(1, k + base), 0.049, 0.088);
    }

    for (let i = 1; i <= frames; i++) {
        const f = i / (frames + 1);

        const b = h + base + (m - h - base) * f,
            r = k + base + (q - k - base) * f;

        rod(metal, footbridgeTinColor, point(0, b), point(1, r), 0.053, 0.06);
    }

    for (let i = 0; i <= n; i++) {
        const t = i / n;
        const y = low(t);
        const rise = high(t) - y;
        const jamb = i === 0 || i === n;

        box(
            metal,
            jamb ? footbridgeIronColor : 0x68_82_8d,
            ...point(t, y + rise * 0.5),
            jamb ? 0.131 : 0.052,
            rise + 0.057,
            0.086,
            a,
        );

        if (i > 0 && i < n) {
            box(metal, 0xb6_c4_ca, ...point(t, y + rise * 0.5), 0.035, rise + 0.036, 0.126, a);
        }
    }

    level();
};

export const buildFootbridgeBalustrade = (builder, left, right, depth = 0.038) => {
    const {rod, metal} = builder;

    const [x, y, z] = left,
        [u, h, v] = right;

    const position = (t, r) => [x + (u - x) * t, y + (h - y) * t + r, z + (v - z) * t];
    const n = Math.max(1, Math.ceil(Math.hypot(u - x, v - z) / 1.726));

    for (let i = 0; i <= n; i++) {
        const t = i / n;
        rod(metal, 0xa0_a5_a5, position(t, -0.017), position(t, 1.016), 0.046, 0.046);
    }

    for (const k of [0.261, 0.492, 0.729, 1.016]) {
        const f = k > 1 ? depth * 1.5 : depth;
        rod(metal, 0xb6_bb_bb, position(0, k), position(1, k), f, f);
    }
};

// the slope of each stringer and rail follows the concrete treads
export const buildFootbridgeStairFlight = (builder, x, y, z, end, top, width, count) => {
    const {box, metal, concrete, rod, level} = builder;
    const run = end - x;
    const rise = top - y;
    const d = run / count;
    const h = rise / count;
    const grey = 0xb9_b7_ac;
    const tilt = Math.atan(rise / run);

    box(
        concrete || builder.matte,
        grey,
        (x + end) * 0.5,
        (y + top) * 0.5 - 0.148,
        z,
        Math.hypot(run, rise) + 0.084,
        0.24,
        width,
        0,
        0,
        tilt,
    );

    level(218);

    for (let i = 0; i < count; i++) {
        const next = x + (i + 0.5) * d;

        box(
            builder.matte,
            0xc0_be_ba,
            next,
            y + (i + 0.302) * h,
            z,
            Math.abs(d) + 0.016,
            h * 1.429,
            width + 0.013,
        );

        box(
            metal,
            0x88_8a_82,
            next - d * 0.396,
            y + (i + 1.049) * h,
            z,
            Math.abs(d) * 0.171,
            0.016,
            width + 0.014,
        );
    }

    level(319);

    for (const s of [-1, 1]) {
        const u = z + s * (width * 0.5 - 0.046);
        rod(metal, footbridgeBlueColor, [x, y - 0.208, u], [end, top - 0.208, u], 0.248, 0.152);
        buildFootbridgeBalustrade(builder, [x, y + 0.068, u], [end, top + 0.068, u]);
    }

    level();
};

export const buildFootbridgeLight = (builder, x, y, z, len = 1.918, a = 0) => {
    const {box, metal, lamp, light} = builder;
    box(metal, footbridgeIronColor, x, y + 0.066, z, len + 0.087, 0.124, 0.194, a);
    box(lamp, light(0xff_f0_cc, 1.157), x, y, z, len, 0.095, 0.134, a);
};

export const buildFootbridgeElevatorShaft = (builder, x, z, ground, h, dir = 1) => {
    const {metal, box, matte, level, glass: builderGlass, rod} = builder;
    const half = 1.352;
    const depth = 1.403;
    const mid = (h + ground) * 0.5;
    const y = h + 3.455;
    const height = y - ground;
    box(matte, 0x38_3e_42, x, mid + 1.718, z, 2.369, height + 0.015, 2.475);

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(
                metal,
                footbridgeBlueColor,
                x + s * half,
                ground + height * 0.5,
                z + t * depth,
                0.164,
                height,
                0.146,
            );
        }

        for (let i = 0; i < 5; i++) {
            const lo = ground + (height * i) / 5;
            const hi = lo + height / 5;

            box(
                metal,
                0x74_87_93,
                x + s * half,
                (lo + hi) * 0.5,
                z,
                0.098,
                hi - lo - 0.041,
                depth * 2,
            );

            box(
                metal,
                footbridgeTinColor,
                x,
                (lo + hi) * 0.5,
                z + s * depth,
                half * 2,
                hi - lo - 0.035,
                0.106,
            );
        }
    }

    box(metal, footbridgeIronColor, x, y, z, half * 2 + 0.371, 0.228, depth * 2 + 0.382);
    level(216);

    for (const base of [ground, h]) {
        const u = x - dir * (half + 0.111);
        box(metal, footbridgeIronColor, u, base + 1.217, z, 0.112, 2.51, 1.874);

        for (const s of [-1, 1]) {
            box(
                metal,
                0xbf_c4_c1,
                u - dir * 0.078,
                base + 1.111,
                z + s * 0.386,
                0.029,
                2.188,
                0.747,
            );

            box(
                builderGlass,
                0x1d_34_3f,
                u - dir * 0.099,
                base + 1.42,
                z + s * 0.39,
                0.043,
                1.148,
                0.444,
            );
        }
    }

    for (let i = 0; i <= 4; i++) {
        for (const r of [-1, 1]) {
            const innerY = ground + 0.155 + i * (height - 0.45) * 0.25;

            rod(
                metal,
                footbridgeBlueColor,
                [x - half, innerY, z + r * depth],
                [x + half, innerY, z + r * depth],
                0.098,
                0.177,
            );
        }
    }

    level();
};
