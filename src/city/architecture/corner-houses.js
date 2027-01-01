const {PI} = Math;
const half = PI * 0.5;
const iron = 0x46_45_41;
const galvanized = 0x7d_84_83;

export const buildCastRailing = (builder, x, z, y, w, shade = iron, oak = false) => {
    const {box, metal} = builder;
    box(metal, shade, x, y + 1.013, z, w + 0.135, 0.074, 0.066);
    box(metal, shade, x, y + 0.157, z, w + 0.11, 0.084, 0.063);

    for (const s of [-1, 1]) {
        box(metal, shade, x + s * w * 0.5, y + 0.583, z, 0.067, 1.015, 0.064);
    }

    builder.level(174);
    const n = Math.max(2, Math.round(w / (oak ? 0.394 : 0.383)));
    const dx = w / n;

    for (let i = 0; i < n; i++) {
        const u = x - w * 0.5 + i * dx,
            v = u + dx * 0.5;

        box(metal, shade, u, y + 0.58, z, 0.037, 0.849, 0.036);

        if (oak) {
            for (const s of [-1, 1]) {
                const b = v + s * dx * 0.286;

                builder.line(
                    builder.matte,
                    shade,
                    [
                        [b, y + 0.164, z],
                        [v + s * 0.057, y + 0.493, z],
                        [b, y + 0.967, z],
                    ],
                    0.071,
                    0.046,
                );
            }
        } else {
            const ring = [];

            for (let j = 0; j <= 8; j++) {
                ring.push([
                    v + Math.cos(j * PI * 0.25) * dx * 0.45,
                    y + 0.564 + 0.328 * Math.sin(j * PI * 0.25),
                    z,
                ]);
            }

            builder.line(metal, shade, ring, 0.023, 0.023);
        }
    }

    builder.level();
};

const maroon = 0x79_3f_3c;

export const buildIronBalcony = (builder, x, w, y, shade, canopy = false, frame = iron) => {
    const {box, metal} = builder;
    const d = 1.054;
    box(builder.concrete, shade, x, y - 0.038, d * 0.483, w + 0.233, 0.213, d + 0.066);
    box(metal, galvanized, x, y + 0.052, d * 0.521, w + 0.341, 0.055, d + 0.153);
    buildCastRailing(builder, x, d, y, w, frame);

    for (const s of [-1, 1]) {
        builder.pose(x + s * w * 0.5, 0, d * 0.5, -s * half, () =>
            buildCastRailing(builder, 0, 0, y, d, frame),
        );

        builder.rod(
            metal,
            frame,
            [x + s * w * 0.339, y - 0.621, 0.031],
            [x + s * w * 0.339, y - 0.119, 0.813],
            0.072,
        );
    }

    if (canopy) {
        box(metal, maroon, x, y + 2.588, 0.548, w + 0.248, 0.116, 1.34, 0, 0.235);
    }
};

export const buildLouveredDormer = (builder, x, z, y, w, d, s = 0) => {
    const {box, metal} = builder;

    builder.pose(x, y, z, s, () => {
        box(metal, galvanized, 0, 0.361, -d * 0.5, w, 0.916, d);
        box(metal, iron, 0, 0.425, -0.012, w * 0.537, 0.708, 0.084);

        for (let i = 0; i < 6; i++) {
            box(metal, galvanized, 0, 0.169 + i * 0.113, 0.046, w * 0.521, 0.047, 0.061);
        }

        for (const t of [-1, 1]) {
            const ends =
                t > 0
                    ? [
                          [0, 1.443],
                          [w * 0.5, 0.774],
                      ]
                    : [
                          [-w * 0.5, 0.774],
                          [0, 1.443],
                      ];

            builder.skin(builder.matte, galvanized, [
                ends.map(([u]) => [u, 0.778, 0.002, 0, 0]),
                ends.map(([u, v]) => [u, v, 0.003, 1, 1]),
            ]);

            box(
                metal,
                0x60_64_68,
                t * w * 0.251,
                1.118,
                -d * 0.5,
                Math.hypot(w * 0.5, 0.682) + 0.329,
                0.134,
                d + 0.527,
                0,
                0,
                -t * Math.atan2(0.684, w * 0.5),
            );
        }
    });
};

// два ската сходятся над внутренним углом дома без сплошной крыши над двором
export const buildCornerRoof = (
    builder,
    w,
    d,
    r,
    baseHeight,
    {
        metalColor = 0x73_71_69,
        flue = 0xbf_97_73,
        flueMaterial = builder.brick,
        hasDormers = true,
    } = {},
) => {
    const {box, metal} = builder;

    const a = -w * 0.5 - 0.526,
        b = w * 0.5 + 0.528,
        c = -d * 0.5 - 0.517,
        e = d * 0.5 + 0.522;

    const left = a + r * 2;
    const back = c + r * 2;
    const high = baseHeight + 2.932;

    const angleRoofCorners = [
        [a, c],
        [b, c],
        [b, back],
        [left, back],
        [left, e],
        [a, e],
    ];

    const partial = [
        [a + r, c + r],
        [b - r, c + r],
        [b - r, c + r],
        [a + r, c + r],
        [a + r, e - r],
        [a + r, e - r],
    ];

    for (let i = 0; i < 6; i++) {
        const j = (i + 1) % 6;

        const [x, z] = angleRoofCorners[i],
            [u, v] = angleRoofCorners[j],
            [x1, z1] = partial[i],
            [x2, z2] = partial[j];

        const len = Math.hypot(u - x, v - z);

        builder.skin(metal, metalColor, [
            [
                [u, baseHeight, v, 0, 0],
                [x, baseHeight, z, len, 0],
            ],
            [
                [x2, high, z2, 0, r],
                [x1, high, z1, len, r],
            ],
        ]);

        box(
            metal,
            galvanized,
            (x + u) * 0.5,
            baseHeight,
            (z + v) * 0.5,
            len + 0.024,
            0.154,
            0.195,
            Math.atan2(v - z, u - x),
        );

        builder.rod(metal, 0x8c_89_82, [x, baseHeight + 0.049, z], [x1, high + 0.044, z1], 0.106);
    }

    box(metal, galvanized, (a + b) * 0.5, high, c + r, b - a - 2 * r, 0.117, 0.11);
    box(metal, galvanized, a + r, high, (c + e) * 0.5, 0.121, 0.113, e - c - 2 * r);

    for (let i = 0; i < 6; i++) {
        const x = i < 3 ? a + r + 2.41 + i * 7.854 : a + r + 0.853;
        const z = i < 3 ? c + r - 0.927 : c + r + 2.54 + (i - 3) * 7.186;
        box(flueMaterial, flue, x, high - 0.61, z, 1.019, 3.541, 0.742);
        box(metal, 0x49_48_48, x, high + 1.223, z, 1.268, 0.167, 1.075);
    }

    if (!hasDormers) {
        return;
    }

    buildLouveredDormer(builder, 1.864, c + 1.775, baseHeight + 0.996, 2.09, 2.285, PI);
    buildLouveredDormer(builder, a + 1.816, 0.653, baseHeight + 0.996, 2.021, 2.396, half);
};
