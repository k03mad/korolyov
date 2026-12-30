import {clamp, mix} from '../../../core/planar.js';

export const axle = [-1.345, 1.29];
const offWhite = 0xf5_f6_f7;
const blue = 0x15_56_ab;
const rubber = 0x11_15_1a;

// longitudinal sections, centre crown, width at belt, belt height and roof half-width
const hull = [
    [-2.204, 0.782, 0.517, 0.737, 0],
    [-2.142, 0.824, 0.701, 0.776, 0],
    [-2.021, 0.866, 0.811, 0.866, 0],
    [-1.776, 0.898, 0.867, 0.894, 0],
    [-1.385, 0.95, 0.882, 0.921, 0],
    [-1.125, 0.967, 0.874, 0.947, 0],
    [-1.064, 0.978, 0.864, 0.955, 0.663],
    [-0.926, 1.054, 0.859, 0.959, 0.661],
    [-0.743, 1.176, 0.862, 0.962, 0.64],
    [-0.498, 1.331, 0.862, 0.969, 0.614],
    [-0.323, 1.413, 0.86, 0.974, 0.592],
    [-0.187, 1.453, 0.858, 0.982, 0.589],
    [0.158, 1.497, 0.862, 0.996, 0.584],
    [0.504, 1.491, 0.864, 1.012, 0.584],
    [0.784, 1.459, 0.875, 1.027, 0.585],
    [1.052, 1.392, 0.88, 1.041, 0.58],
    [1.257, 1.298, 0.882, 1.054, 0.579],
    [1.621, 1.122, 0.879, 1.071, 0.633],
    [1.747, 1.089, 0.866, 1.071, 0.65],
    [1.916, 1.081, 0.852, 1.074, 0],
    [2.104, 1.069, 0.794, 1.021, 0],
    [2.167, 1.042, 0.69, 0.981, 0],
    [2.204, 1.026, 0.535, 0.964, 0],
];

const sample = z => {
    let i = 1;

    while (i < hull.length - 1 && hull[i][0] < z) {
        i++;
    }

    const a = hull[i - 1],
        b = hull[i],
        u = clamp((z - a[0]) / (b[0] - a[0]), 0, 1);

    return [z, mix(a[1], b[1], u), mix(a[2], b[2], u), mix(a[3], b[3], u), mix(a[4], b[4], u)];
};

const arch = z => {
    const u = Math.abs(z - axle[z < 0 ? 0 : 1]);

    if (u < 0.374) {
        return 0.329 + Math.sqrt(0.374 ** 2 - u * u);
    }

    if (u < 0.392) {
        return mix(0.329, 0.217, (u - 0.374) / 0.018);
    }

    if (z < -1.73) {
        return 0.21 + 0.142 * (-z - 1.73);
    }

    return z > 1.682 ? 0.23 + 0.131 * (z - 1.682) : 0.217;
};

// two pressed swages turn in opposite directions between the wheel arches
const width = (z, y) => {
    const {2: w, 3: b} = sample(z);
    const flare = Math.max(0, 1 - Math.abs(z - axle[z < 0 ? 0 : 1]) / 0.573);
    const sill = clamp((0.47 - y) / 0.291, 0, 1);

    const recess = (top, depth, lower, back) => {
        const a = clamp((y - lower) / (top - lower), 0, 1);
        const x = a < 0.416 ? (0.416 - a) * 1.587 : (a - 0.416) * 1.833;
        const delta = z - (depth + x * back);
        return clamp(1 - Math.abs(delta) / 0.126, 0, 1) * Math.sin(Math.PI * a) ** 0.84;
    };

    const dent =
        0.045 * (recess(0.876, -0.718, 0.419, -0.761) + recess(1.014, 0.637, 0.336, 0.946));

    const skirt = 0.01 * clamp(1 - Math.abs(y - (0.327 + 0.021 * z)) / 0.022, 0, 1);

    return (
        w +
        0.017 +
        0.006 * flare -
        0.036 * sill -
        0.042 * clamp(1 - (b - y) / 0.079, 0, 1) ** 2 -
        dent +
        skirt
    );
};

export const cap = (z, u) => {
    const [, y, , b] = sample(z);
    return [width(z, b) * u, mix(y, b, u * u) + 0.009 * Math.sin(Math.PI * u * u), z];
};

const sides = (builder, materials) => {
    const {paint, trim, chrome, marks} = materials;
    const keys = new Set(hull.map(row => row[0]));

    for (const z of axle) {
        for (let i = 0; i <= 26; i++) {
            keys.add(z + 0.374 * Math.cos((Math.PI * i) / 26));
        }

        for (const s of [-1, 1]) {
            keys.add(z + 0.392 * s);
        }
    }

    for (let i = -54; i <= 54; i++) {
        keys.add(0.032 * i);
    }

    const stations = [...keys];
    stations.sort((a, b) => a - b);

    const points = stations.map(z => {
        const base = arch(z);
        const b = sample(z)[3];
        const ys = Array.from({length: 24}, (_, j) => mix(base, b, j / 23));

        ys.push(
            base + 0.009,
            base + 0.022,
            b - 0.013,
            b - 0.042,
            b - 0.062,
            clamp(0.318 + 0.021 * z, base, b),
            clamp(0.33 + 0.021 * z, base, b),
        );

        ys.sort((a, itemB) => a - itemB);

        return ys.map((y, i) => {
            let x = width(z, y);

            if (i < 2 && Math.abs(z - axle[z < 0 ? 0 : 1]) < 0.389) {
                x += i === 0 ? -0.011 : 0.007;
            }

            return [x, y, z];
        });
    });

    for (const s of [-1, 1]) {
        const rows = points.map(f => f.map(([x, y, z]) => [x * s, y, z]));
        builder.skin(paint, offWhite, rows, s < 0);

        builder.skin(
            trim,
            rubber,
            rows.map(q => {
                const [x, y, z] = q[0];

                return [
                    [x, y, z],
                    [x * 0.65, y - 0.011, z],
                    [x * 0.65, 0.184, z],
                ];
            }),
            s < 0,
        );

        // printed film wraps around the belt and follows the sheet metal
        const stripe = (z, q, pad = 0.005) => {
            const h = sample(z)[3];
            const a = clamp((z + 2.03) / 0.237, 0, 1) * clamp((2.169 - z) / 0.403, 0, 1);
            const y = h - 0.013 - 0.113 * (1 - q) * a;
            return [s * (width(z, y) + pad), y, z];
        };

        builder.skin(
            paint,
            blue,
            stations
                .filter(z => z > -2.04 && z < 1.918)
                .map(z => [0, 0.4, 0.7, 0.82, 0.955, 1].map(q => stripe(z, q))),
            s < 0,
        );

        const letters = Array.from({length: 15}, (_, j) => {
            const u = j / 14,
                z = mix(-0.756, -0.171, u);

            return Array.from({length: 10}, (_itemValue, i) => {
                const v = i / 9;

                return [
                    ...stripe(z, 0.057 + 0.87 * v, 0.011),
                    s < 0 ? u : 1 - u,
                    0.766 + 0.234 * v,
                ];
            });
        });

        builder.skin(marks, 0xff_ff_ff, letters, s < 0);

        const seal = Array.from({length: 12}, (_, i) => {
            const u = i / 11,
                z = -0.594 + u * 0.284;

            return Array.from({length: 16}, (_itemValue, j) => {
                const v = j / 15,
                    y = 0.427 + v * 0.335;

                return [
                    s * (width(z, y) + 0.006),
                    y,
                    z,
                    s < 0 ? 0.36 * u : 0.36 * (1 - u),
                    0.205 + 0.311 * v,
                ];
            });
        });

        builder.skin(marks, 0xff_ff_ff, seal, s < 0);

        const seam = (path, thickness = 0.007) => {
            const pts = [];

            for (let i = 1; i < path.length; i++) {
                const [u, h] = path[i - 1],
                    [z, y] = path[i],
                    n = Math.ceil(Math.hypot(u - z, h - y) / 0.023);

                for (let j = i > 1 ? 1 : 0; j <= n; j++) {
                    const a = mix(u, z, j / n),
                        b = mix(h, y, j / n);

                    pts.push([s * (width(a, b) + 0.007), b, a]);
                }
            }

            builder.line(trim, 0x30_33_3a, pts, thickness, thickness, 4);
        };

        seam([
            [-0.894, 0.952],
            [-0.922, 0.754],
            [-0.929, 0.379],
            [-0.886, 0.251],
        ]);

        seam([
            [0.179, 0.998],
            [0.153, 0.727],
            [0.146, 0.382],
            [0.141, 0.249],
        ]);

        seam([
            [1.182, 1.042],
            [1.17, 0.927],
            [1.12, 0.803],
            [0.921, 0.544],
            [0.822, 0.331],
            [0.81, 0.251],
        ]);

        seam(
            [
                [-0.883, 0.25],
                [0.819, 0.25],
            ],
            0.004,
        );

        seam(
            [
                [1.447, 0.648],
                [1.816, 0.686],
                [2.104, 0.731],
            ],
            0.005,
        );

        for (const z of [0.027, 0.969]) {
            const y = 0.853 + 0.061 * z;
            const x = width(z, y) + 0.008;
            builder.orb(trim, 0x27_2d_34, s * x, y, z, 0.014, 0.032, 0.091, 10);
            builder.orb(paint, offWhite, s * (x + 0.021), y + 0.009, z, 0.023, 0.02, 0.114, 10);

            builder.rod(
                chrome,
                0xbe_c5_cb,
                [s * (x + 0.044), y + 0.009, z - 0.076],
                [s * (x + 0.044), y + 0.009, z + 0.084],
                0.004,
            );
        }

        builder.box(trim, 0x1e_22_27, s * 0.82, 0.202, -0.027, 0.055, 0.042, 1.831);

        builder.rod(
            trim,
            rubber,
            [s * 0.796, 1.015, -0.791],
            [s * 0.947, 1.006, -0.764],
            0.056,
            0.081,
            6,
        );

        builder.orb(trim, rubber, s * 0.963, 1.04, -0.793, 0.126, 0.069, 0.089, 12, -0.22 * s);
        builder.orb(paint, offWhite, s * 0.965, 1.063, -0.811, 0.123, 0.051, 0.081, 12, -0.22 * s);

        builder.orb(
            materials.glass,
            0x77_84_97,
            s * 0.968,
            1.043,
            -0.726,
            0.103,
            0.049,
            0.008,
            12,
            -0.221 * s,
        );

        builder.line(
            chrome,
            0xd7_d8_dc,
            [
                [s * 1.078, 1.034, -0.781],
                [s * 1.083, 1.034, -0.831],
                [s * 0.997, 1.028, -0.885],
            ],
            0.009,
            0.008,
            4,
        );
    }

    for (const z of [-2.204, 2.204]) {
        const {3: b} = sample(z);

        const rows = Array.from({length: 18}, (_, i) => {
            const t = i / 17;
            const base = arch(z);
            const y = mix(base, b, t);

            return Array.from({length: 23}, (_itemValue, j) => {
                const u = j / 11 - 1;
                const rise = (cap(z, u)[1] - b) * t ** 4;

                return [
                    u * width(z, y),
                    y + rise,
                    z + Math.sign(z) * 0.006 * (1 - u * u) * Math.sin(t * Math.PI),
                ];
            });
        });

        builder.skin(paint, offWhite, rows, z < 0);

        builder.skin(trim, rubber, [
            rows[0],
            rows[0].map(([x, y, u]) => [x, y - 0.027, u * 0.944]),
        ]);
    }

    builder.box(trim, rubber, 0, 0.257, -0.025, 1.212, 0.177, 3.951);

    for (const [a, b] of [
        [-2.204, -1.064],
        [1.747, 2.204],
    ]) {
        const row = hull
            .filter(q => q[0] >= a && q[0] <= b)
            .map(([z]) => Array.from({length: 23}, (_, j) => cap(z, j / 11 - 1)));

        builder.skin(paint, offWhite, row, true);
    }

    for (const s of [-1, 1]) {
        builder.line(
            trim,
            0x40_46_4b,
            [-2.019, -1.776, -1.385, -1.125, -1.065].map(z => {
                const [x, y, v] = cap(z, s * 0.802);
                return [x, y + 0.003, v];
            }),
            0.005,
            0.005,
            4,
        );
    }
};

const windowsTop = (z, u) => {
    const [, h, , b, w] = sample(z);
    const r = clamp((h - b) * 0.167, 0, 0.069);
    return [w * u, h - r * u * u, z];
};

const belt = z => sample(z)[3];

const side = (s, z, y, add = 0) => {
    const [u, h] = windowsTop(z, 1),
        b = belt(z);

    const q = clamp((y - b) / Math.max(0.001, h - b), 0, 1);

    return [s * (mix(width(z, b), u, q) + 0.024 * Math.sin(q * Math.PI) + add), mix(b, h, q), z];
};

const windows = (builder, materials) => {
    const {paint, glass, trim, chrome} = materials;

    // glazing runs uninterrupted from the A pillar to the rear quarter
    const topKeys = hull.filter(([z]) => z >= -1.064 && z <= 1.747).map(q => q[0]);

    for (const [a, b, mat, col] of [
        [-1.064, -0.323, glass, 0x26_33_46],
        [-0.323, 1.052, paint, offWhite],
        [1.052, 1.747, glass, 0x21_2b_39],
    ]) {
        const rows = topKeys
            .filter(z => z >= a && z <= b)
            .map(z => Array.from({length: 19}, (_, j) => windowsTop(z, j / 9 - 1)));

        builder.skin(mat, col, rows, true);

        for (const z of [a, b]) {
            builder.line(
                trim,
                rubber,
                Array.from({length: 19}, (_, j) => windowsTop(z, j / 9 - 1)),
                0.013,
                0.013,
                6,
            );
        }
    }

    for (const s of [-1, 1]) {
        const rim = [
            [-1.064, 0],
            [-0.926, 0.038],
            [-0.743, 0.117],
            [-0.498, 0.231],
            [-0.323, 0.305],
            [-0.187, 0.349],
            [0.158, 0.389],
            [0.504, 0.372],
            [0.784, 0.307],
            [1.052, 0.203],
            [1.257, 0.068],
            [1.319, 0.008],
            [1.349, 0],
            [1.621, 0],
            [1.747, 0],
        ];

        // triangular side frame with a bright cant rail above the glass
        const pane = (z, h) => {
            const y = belt(z) + h;
            return [0, 0.21, 0.53, 0.78, 1].map(t => side(s, z, mix(belt(z), y, t)));
        };

        builder.skin(
            glass,
            0x26_32_42,
            rim.map(q => pane(...q)),
            s < 0,
        );

        const shell = rim.map(([z, h]) => {
            const [x, y] = windowsTop(z, 1),
                base = belt(z) + h;

            return [
                side(s, z, base),
                side(s, z, mix(base, y, 0.48)),
                side(s, z, mix(base, y, 0.85)),
                [s * (x + 0.008), y + 0.007, z],
                [s * (x - 0.024), y + 0.012, z],
                [s * (x - 0.052), y, z],
            ];
        });

        builder.skin(paint, offWhite, shell, s < 0);

        builder.line(
            trim,
            rubber,
            rim.map(([z, h]) => side(s, z, belt(z) + h, 0.002)),
            0.017,
            0.015,
            5,
        );

        builder.line(
            trim,
            rubber,
            topKeys.map(z => side(s, z, belt(z), 0.002)),
            0.018,
            0.021,
            5,
        );

        builder.line(
            chrome,
            0x85_89_95,
            rim.slice(1, -2).map(([z]) => side(s, z, belt(z) - 0.006, 0.009)),
            0.008,
            0.009,
            5,
        );

        for (const [z, h, t] of [
            [0.171, 0.393, 0.123],
            [0.989, 0.229, 0.038],
            [-0.812, 0.111, 0.046],
        ]) {
            const strand = Array.from({length: 11}, (_, i) => {
                const q = i / 10,
                    u = z + q * (z < 0.3 ? 0.064 : 0.069),
                    y = belt(u) + h * q;

                return [[...side(s, u - t * 0.5, y, 0.006)], [...side(s, u + t * 0.5, y, 0.006)]];
            });

            builder.skin(trim, 0x14_18_20, strand);
        }

        builder.line(
            trim,
            0x43_48_4d,
            [-0.323, -0.187, 0.158, 0.504, 0.784, 1.052].map(z => windowsTop(z, s * 0.91)),
            0.009,
            0.009,
            4,
        );
    }

    // close the lower edges at the base of each windscreen
    for (const [z, back] of [
        [-1.064, false],
        [1.747, true],
    ]) {
        const row = Array.from({length: 17}, (_, j) => j / 8 - 1);
        builder.skin(trim, rubber, [row.map(u => cap(z, u)), row.map(u => windowsTop(z, u))], back);
    }

    for (const x of [-0.472, 0.186]) {
        builder.line(
            trim,
            rubber,
            [
                [x - 0.111, 0.983, -1.013],
                [x + 0.304, 0.995, -1.015],
                [x + 0.445, 0.984, -1.023],
            ],
            0.013,
            0.019,
            5,
        );
    }

    builder.orb(trim, 0x12_14_1a, 0, 1.451, -0.286, 0.052, 0.022, 0.064, 8);
    builder.rod(trim, rubber, [0, 1.46, -0.286], [0, 1.754, -0.052], 0.008, 0.008, 6);
};

export const buildVestaShell = (p, m) => {
    sides(p, m);
    windows(p, m);
};
