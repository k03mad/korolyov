const {PI} = Math;
const ivory = 0xff_fa_f0;

// the sill is the centre of the semi-circle, +z looks out of the doorway
export const arch = (
    builder,
    x,
    y,
    z,
    r,
    depth,
    {
        rise = r,
        fill = ivory,
        rim = ivory,
        width = 0.18,
        top = 0x30_4f_91,
        steps = 16,
        flashing = 0.092,
        underside = 0xd4_d0_c8,
    } = {},
) => {
    const arc = (dz, d) =>
        Array.from({length: steps + 1}, (_, i) => {
            const a = (PI * i) / steps;
            return [x - (r + d) * Math.cos(a), y + (rise + d) * Math.sin(a), z + dz];
        });

    const {skin, metal, porcelain} = builder;

    if (fill) {
        const base = arc(-depth, 0);
        skin(porcelain, fill, [base.map(([a, , b]) => [a, y, b]), base]);
    }

    if (width > 0) {
        skin(porcelain, rim, [arc(0, 0), arc(0, width)]);
        skin(porcelain, underside, [arc(0, 0), arc(-depth, 0)], true);
    }

    if (!top) {
        return;
    }

    const d = width + flashing;
    skin(metal, top, [arc(0.032, width), arc(0.032, d)]);
    skin(metal, top, [arc(0.032, d), arc(-depth, d)]);
};

// arched mullioned lights with a separately inset fanlight
export const roundLight = (
    builder,
    x,
    z,
    base,
    height,
    w,
    {
        rise = w * 0.5,
        bar = 0.084,
        jamb = 0.117,
        frame = 0x60_40_34,
        tint = 0x41_57_67,
        bays = 2,
        lintel = ivory,
        rails = 1,
    } = {},
) => {
    const {box, skin, pose, metal, glass, porcelain, level, rod} = builder;
    const r = w * 0.5;
    const sill = height - rise;

    pose(x, base, z, 0, () => {
        box(porcelain, lintel, 0, sill * 0.5, 0.014, w + jamb * 2, sill, 0.131);
        box(glass, tint, 0, sill * 0.5, 0.096, w, sill, 0.074);

        arch(builder, 0, sill, 0.087, r, 0.069, {
            top: 0,
            width: jamb,
            rim: lintel,
            rise,
            steps: 10,
        });

        const curve = delta =>
            Array.from({length: 11}, (_, i) => [
                -Math.cos((i * PI) / 10) * (r + delta),
                sill + Math.sin((i * PI) / 10) * (rise + delta),
                0.136,
            ]);

        const lights = curve(-bar * 0.5);
        skin(glass, tint, [lights.map(([u, , v]) => [u, sill, v]), lights]);
        skin(metal, frame, [lights, curve(bar * 0.5)]);
        level(326);

        for (let i = 0; i <= bays; i++) {
            box(metal, frame, -r + (w * i) / bays, sill * 0.5, 0.154, bar, sill, 0.059);
        }

        for (let i = 0; i <= rails; i++) {
            box(metal, frame, 0, sill * (rails ? i / rails : 0), 0.155, w, bar, 0.067);
        }

        if (!rails) {
            box(metal, frame, 0, sill, 0.157, w, bar, 0.073);
        }

        if (w > 1.3) {
            for (let i = 1; i < bays; i++) {
                const d = (i / bays - 0.5) * 2;

                rod(
                    metal,
                    frame,
                    [d * r, sill, 0.15],
                    [d * r, sill + rise * Math.sqrt(1 - d * d), 0.15],
                    bar * 0.76,
                    0.052,
                );
            }
        }

        box(porcelain, 0xd3_cf_c5, 0, -0.077, 0.106, w + 2 * jamb, 0.157, 0.334);
        level();
    });
};

// standing seam gable, centred on the ridge line and extruded toward the back
export const gabled = (builder, x, y, z, w, d, h, wall, roof, edge = ivory, over = 0.233) => {
    const {pose, skin, porcelain, box, metal, rod, level} = builder;

    pose(x, y, z, 0, () => {
        const r = w * 0.5;

        for (const s of [-1, 1]) {
            const run = r + over;
            const rise = (h * run) / r;

            const len = Math.hypot(run, rise),
                roll = -s * Math.atan2(h, r);

            const low = h - rise;

            box(
                metal,
                roof,
                s * run * 0.5,
                (low + h) * 0.5,
                -d * 0.5,
                len,
                0.133,
                d + over * 2,
                0,
                0,
                roll,
            );

            for (const b of [0, -d]) {
                const v = b ? b - over : over;

                if (s < 0) {
                    skin(
                        porcelain,
                        wall,
                        [
                            [
                                [-r, 0, b],
                                [0, 0, b],
                                [r, 0, b],
                            ],
                            [
                                [-r, 0, b],
                                [0, h, b],
                                [r, 0, b],
                            ],
                        ],
                        Boolean(b),
                    );
                }

                box(
                    porcelain,
                    edge,
                    s * run * 0.5,
                    (low + h) * 0.5 - 0.173,
                    v,
                    len,
                    0.266,
                    0.165,
                    0,
                    0,
                    roll,
                );
            }

            level(225);

            for (let i = 1; i < d / 0.585; i++) {
                const v = -i * 0.585;
                rod(metal, roof, [0, h + 0.075, v], [s * run, low + 0.075, v], 0.041);
            }

            box(metal, edge, s * run, low - 0.097, -d * 0.5, 0.157, 0.17, d + over * 2);
            level();
        }

        box(metal, roof, 0, h + 0.081, -d * 0.5, 0.203, 0.114, d + over * 2.174);
    });
};
