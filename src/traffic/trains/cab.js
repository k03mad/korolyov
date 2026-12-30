const {PI} = Math,
    shadow = 0x11_15_1c,
    silver = 0x9e_a5_ab,
    steel = 0x5d_66_70;

const mix = (a, b, t) => a + (b - a) * t;
const clamp = x => Math.max(0, Math.min(x, 1));

// cross-sections start at the coupler plane, positive z points back along the car
// the corner changes depth as well as radius, keeping the glazing in the same curved surface
export const buildTrainFront = (builder, profile, seam) => {
    const {paint, skin, rod, box, level} = builder;

    const section = y => {
        let i = 1;

        while (i < profile.length - 1 && profile[i][0] < y) {
            i++;
        }

        const a = profile[i - 1],
            b = profile[i],
            t = clamp((y - a[0]) / (b[0] - a[0]));

        return b.map((q, k) => mix(a[k], q, t));
    };

    const point = (t, y, off = 0) => {
        const [, w, z, rx, rz, bow] = section(y);

        const s = t < 0 ? -1 : 1,
            u = Math.abs(t);

        const f = Math.min(1, u / 0.68);
        const a = (Math.max(0, u - 0.68) * PI) / 0.64;

        return [
            s * ((w - rx) * f + (rx + off) * Math.sin(a)),
            y,
            z + bow * f * f + rz - (rz + off) * Math.cos(a),
        ];
    };

    // include profile creases between any two edges of a colour or glass band
    const slices = rows => {
        const list = [rows[0]];

        for (let i = 1; i < rows.length; i++) {
            const a = rows[i - 1],
                b = rows[i];

            for (const [y] of profile) {
                if (y <= a[0] + 0.001 || y >= b[0] - 0.001) {
                    continue;
                }

                list.push(b.map((v, k) => mix(a[k], v, (y - a[0]) / (b[0] - a[0]))));
            }

            list.push(b);
        }

        return list;
    };

    const band = (mat, col, rows, off = 0, n = 28, uv = null) => {
        const bottom = rows[0][0],
            height = rows.at(-1)[0] - bottom;

        const steps = uv ? Math.max(n, 16) : n;
        const stops = slices(rows);
        const rings = [];

        for (let k = 0; k < stops.length; k++) {
            if (k) {
                const prev = stops[k - 1];
                const next = stops[k];

                const bandCount = Math.ceil(
                    Math.max(Math.abs(prev[1] - next[1]), Math.abs(prev[2] - next[2])) / 0.097,
                );

                for (let i = 1; i < bandCount; i++) {
                    rings.push(next.map((v, j) => mix(prev[j], v, i / bandCount)));
                }
            }

            rings.push(stops[k]);
        }

        skin(
            mat,
            col,
            rings.map(([y, l, r]) =>
                Array.from({length: steps + 1}, (_, i) => {
                    const v = i / steps;
                    const q = point(mix(l, r, v), y, off);

                    if (uv) {
                        q.push(uv[0] + uv[2] * (1 - v), uv[1] + (uv[3] * (y - bottom)) / height);
                    }

                    return q;
                }),
            ),
            true,
        );
    };

    const pair = (mat, col, rows, off, n = 9) => {
        for (const s of [-1, 1]) {
            band(
                mat,
                col,
                rows.map(([y, l, r]) => (s > 0 ? [y, l, r] : [y, -r, -l])),
                off,
                n,
            );
        }
    };

    const windshield = (rows, off) => {
        if (rows[0][1] < 0) {
            band(builder.cabin, 0xff_ff_ff, rows, off, 24, [0.004, 0.005, 0.992, 0.99]);
        } else {
            band(builder.cabin, 0xff_ff_ff, rows, off, 12, [0.004, 0.005, 0.492, 0.99]);

            band(
                builder.cabin,
                0xff_ff_ff,
                rows.map(([h, l, r]) => [h, -r, -l]),
                off,
                12,
                [0.504, 0.005, 0.492, 0.99],
            );
        }
    };

    const stamp = (mat, i, t, y, w, h, off, tint = 0xff_ff_ff) => {
        const [u, v, a, b] = mat.userData.areas[i];
        const {width: W, height: H} = mat.map.image;

        band(
            mat,
            tint,
            [
                [y - h * 0.5, t - w * 0.5, t + w * 0.5],
                [y + h * 0.5, t - w * 0.5, t + w * 0.5],
            ],
            off,
            14,
            [u / W, 1 - (v + b) / H, a / W, b / H],
        );
    };

    const side = (mat, col, rows, off = 0) => {
        for (const s of [-1, 1]) {
            skin(
                mat,
                col,
                slices(rows).map(([y, l, r]) => {
                    const x = s * (section(y)[1] + off);

                    return [
                        [x, y, l],
                        [x, y, r],
                    ];
                }),
                s > 0,
            );
        }
    };

    const coat = parts => {
        let y = profile[0][0];

        for (const [top, col, sideTint = col] of parts) {
            band(paint, col, [
                [y, -1, 1],
                [top, -1, 1],
            ]);

            side(
                paint,
                sideTint,
                slices([[y], [top]]).map(([h]) => [h, point(1, h)[2], seam]),
            );

            y = top;
        }

        const last = profile.at(-1)[0];

        skin(
            paint,
            parts.at(-1)[1],
            [
                Array.from({length: 29}, (_, i) => point(i / 14 - 1, last)),
                Array.from({length: 29}, (_, i) => [point(i / 14 - 1, last)[0], last, seam]),
            ],
            true,
        );

        const bottom = profile[0][0];

        skin(paint, shadow, [
            Array.from({length: 29}, (_, i) => point(i / 14 - 1, bottom)),
            Array.from({length: 29}, (_, i) => [point(i / 14 - 1, bottom)[0], bottom, seam]),
        ]);
    };

    const wiper = (s, t, y, dt, dy, b, h, u, v) => {
        const origin = point(s * t, y, 0.125);
        const link = point(s * dt, dy, 0.137);
        rod(paint, 0x15_18_1c, origin, link, 0.034);
        rod(paint, 0x12_16_1a, point(s * b, h, 0.115), point(s * u, v, 0.115), 0.044, 0.034);
        box(paint, shadow, ...origin, 0.107, 0.079, 0.127);
        level(108);

        rod(
            paint,
            steel,
            point(s * t + 0.026, y + 0.014, 0.131),
            point(s * dt + 0.026, dy + 0.005, 0.136),
            0.011,
        );

        level();
    };

    return {point, band, pair, side, stamp, coat, wiper, section, windshield};
};

export const buildDriverDoor = (builder, x, z, c, iv = false) => {
    const {paint, window, box, rod, level} = builder;

    for (const s of [-1, 1]) {
        const a = -s * PI * 0.5;

        builder.pose(s * x, 0, z, a, () => {
            box(paint, shadow, 0, 2.407, 0.032, 0.846, 2.419, 0.02);
            box(paint, c, 0, 2.407, 0.045, 0.803, 2.36, 0.021);

            if (iv) {
                box(paint, 0x19_23_31, 0, 2.961, 0.059, 0.819, 1.301, 0.023);
            }

            box(paint, shadow, 0, 2.95, 0.079, 0.481, 0.955, 0.042);
            box(window, 0x28_43_59, 0, 2.95, 0.101, 0.416, 0.881, 0.019);
            level(108);

            for (const u of [-1, 1]) {
                const v = u * 0.493;
                rod(paint, silver, [v, 1.418, 0.099], [v, 2.491, 0.099], 0.038);

                for (const y of [1.414, 2.489]) {
                    box(paint, steel, v, y, 0.079, 0.039, 0.037, 0.157);
                }
            }

            box(paint, silver, 0.323 * s, 2.365, 0.068, 0.071, 0.173, 0.088);
            box(paint, silver, 0.261 * s, 2.387, 0.125, 0.176, 0.041, 0.052);

            for (let i = 0; i < 3; i++) {
                box(paint, steel, 0, 1.219 - i * 0.216, 0.017, 0.693, 0.071, 0.159);
            }

            level();
        });
    }
};

// the same compressed buffer and hose mountings have different ploughs on the two shells
export const buildCoupler = (builder, ep = false) => {
    const {paint, box, rod, skin, level} = builder;
    const red = ep ? 0x7d_77_74 : 0xd4_3a_25;
    const z = ep ? 0.784 : 0.458;
    box(paint, shadow, 0, 1.098, z + 0.236, 1.723, 0.648, 0.523);
    box(paint, 0x38_34_35, 0, 1.032, z - 0.06, 0.314, 0.298, 0.631);
    box(paint, 0x53_3e_33, 0.068, 1.047, 0.139, 0.345, 0.317, 0.234);
    box(paint, 0x46_36_2f, -0.161, 1.034, 0.215, 0.157, 0.396, 0.38);
    box(paint, 0x89_6a_55, -0.176, 1.178, 0.047, 0.127, 0.144, 0.103);
    box(paint, 0x49_37_33, 0.192, 1.068, 0.071, 0.102, 0.259, 0.131);

    const rows = ep
        ? [
              [0.156, 1.07, 0.714],
              [0.477, 1.311, 0.97],
              [0.713, 1.327, 1.127],
          ]
        : [
              [0.172, 1.201, 0.513],
              [0.394, 1.227, 0.491],
              [0.715, 1.44, 0.582],
              [1.274, 1.527, 0.697],
          ];

    const lip = rows[0];

    skin(
        paint,
        red,
        rows.map(([y, w, d]) => [-1, -0.737, 0, 0.737, 1].map(t => [w * t, y, d + t * t * 0.201])),
        true,
    );

    for (const s of [-1, 1]) {
        skin(
            paint,
            red,
            rows.map(([y, w, d]) => [
                [s * w, y, d + 0.198],
                [s * (w + 0.068), y, 1.702],
            ]),
            s > 0,
        );

        box(paint, shadow, s * 0.568, 1.086, z + 0.104, 0.317, 0.216, 0.239);
    }

    level(108);

    for (const s of [-1, 1]) {
        const k = ep ? 0.857 : 0.721;

        builder.line(
            paint,
            0x1d_1b_19,
            [
                [s * 0.531, 1.151, k],
                [s * 0.463, 0.923, k - 0.347],
                [s * 0.344, 0.69, k - 0.416],
                [s * 0.202, 0.711, k - 0.247],
                [s * 0.12, 0.922, k - 0.149],
            ],
            0.072,
            0.072,
            7,
        );

        box(paint, 0x88_47_35, s * 0.531, 1.154, k - 0.091, 0.134, 0.143, 0.16);

        if (!ep) {
            box(paint, shadow, s * 0.823, 0.56, 0.597, 0.222, 0.102, 0.059);
        }
    }

    for (let i = -4; i <= 4; i++) {
        const t = i * 0.21;

        rod(
            paint,
            ep ? steel : 0x9f_2d_1f,
            [lip[1] * t, lip[0], lip[2] + t * t * 0.204],
            [lip[1] * t, lip[0] + 0.122, lip[2] + t * t * 0.192],
            0.025,
            0.036,
        );
    }

    level();
};
