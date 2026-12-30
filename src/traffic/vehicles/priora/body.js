// nominal shell, before the shorter springs and tyre change
import {mix, clamp} from '../../../core/planar.js';

export const axles = [-1.315, 1.177];
export const RUBBER = 0.293;
export const DROP = 0.046;

export const closedStripOutline = rows => {
    const path = rows.map(row => row[0]);

    for (let i = rows.length - 1; i >= 0; i--) {
        path.push(rows[i].at(-1));
    }

    path.push(path[0]);
    return path;
};

const black = 0x14_15_19,
    seal = 0x0b_0c_0f,
    steel = 0x93_95_97;

const paint = 0x10_11_14;

// station, crown of bonnet or boot, height of shoulder, half-width at belt
const body = [
    [-2.034, 0.747, 0.613, 0.771],
    [-1.986, 0.76, 0.674, 0.795],
    [-1.878, 0.784, 0.737, 0.817],
    [-1.731, 0.809, 0.786, 0.828],
    [-1.462, 0.852, 0.824, 0.833],
    [-1.11, 0.911, 0.876, 0.836],
    [-0.981, 0.944, 0.904, 0.838],
    [-0.858, 0.944, 0.921, 0.84],
    [-0.551, 0.958, 0.93, 0.84],
    [-0.258, 0.968, 0.948, 0.84],
    [0.091, 0.976, 0.956, 0.84],
    [0.401, 0.99, 0.961, 0.84],
    [0.774, 0.998, 0.969, 0.84],
    [1.113, 1.002, 0.979, 0.836],
    [1.316, 1.012, 0.98, 0.831],
    [1.5, 1.015, 0.978, 0.825],
    [1.746, 1.011, 0.976, 0.815],
    [1.846, 1.009, 0.974, 0.807],
    [1.967, 1.008, 0.972, 0.797],
    [2.042, 0.998, 0.93, 0.776],
    [2.068, 0.982, 0.912, 0.748],
];

const sample = (list, z) => {
    let high = 1;

    while (high < list.length - 1 && list[high][0] < z) {
        high++;
    }

    const a = list[high - 1],
        b = list[high],
        t = clamp((z - a[0]) / (b[0] - a[0]), 0, 1);

    return [z, ...a.slice(1).map((v, i) => mix(v, b[i + 1], t))];
};

const project = (z, y) => {
    const {2: h, 3: width} = sample(body, z);
    const ht = Math.min(h, 0.949);
    let span;

    if (y < 0.262) {
        span = 0.053;
    } else {
        span = y < 0.55 ? 0.053 * ((0.55 - y) / 0.288) ** 2 : 0;
    }

    const shoulder = clamp((y - (ht - 0.169)) / 0.17, 0, 1);
    const crown = 0.044 * shoulder ** 2;

    const press =
        0.005 * clamp(1 - Math.abs(y - Math.min(ht - 0.049, 0.777 + z * 0.019)) / 0.013, 0, 1);

    const sway =
        0.009 * Math.sin(clamp((y - 0.24) * 6.183, 0, Math.PI)) +
        0.004 * Math.sin(1.71 * z + 0.529);

    return width - crown - span + press + sway;
};

// the two wheel openings have different profiles. The rear wing overlaps the tyre
const arch = z => {
    const front = z < 0;
    const d = Math.abs(z - axles[front ? 0 : 1]);
    const r = front ? 0.364 : 0.354;
    const center = front ? 0.298 : 0.246;

    if (d >= r + 0.017) {
        return (
            0.213 +
            0.138 * clamp((z - 1.553) / 0.52, 0, 1) +
            0.022 * clamp((-z - 1.706) / 0.33, 0, 1)
        );
    }

    if (d > r) {
        return mix(center, 0.213, (d - r) / 0.017);
    }

    return center + (front ? 0.36 : 0.325) * Math.sqrt(1 - (d / r) ** 2);
};

const bonnet = (z, u) => {
    const [, y, h] = sample(body, z),
        x = project(z, h);

    const a = Math.abs(u),
        rib = clamp((a - 0.747) * 4, 0, 1);

    return [u * x, mix(y, h, a ** 2 * 0.48 + rib ** 2 * 0.534), z];
};

const hoodPoint = (z, u) => {
    const q = bonnet(z, u);

    const a = Math.abs(u),
        press = (1 - clamp(Math.abs(a - 0.809) / 0.124, 0, 1)) ** 2;

    q[1] += 0.011 * press;
    return q;
};

const sides = (builder, materials) => {
    const {bodywork, trim, alloy} = materials;
    const steps = body.map(b => b[0]);

    for (const z of axles) {
        const r = z < 0 ? 0.364 : 0.354;
        steps.push(z - r - 0.017, z + r + 0.017);

        for (let i = 0; i <= 24; i++) {
            steps.push(z + r * Math.cos((i * Math.PI) / 24));
        }
    }

    for (const z of [
        -1.734, -0.931, -0.516, -0.183, 0.154, 0.448, 0.656, 0.847, 1.045, 1.672, 1.901,
    ]) {
        steps.push(z);
    }

    steps.sort((a, b) => a - b);

    const bodyPoint = z => {
        const {2: h} = sample(body, z),
            base = arch(z);

        const heights = [
            base,
            base + 0.009,
            base + 0.033,
            mix(base, h, 0.233),
            mix(base, h, 0.376),
            mix(base, h, 0.68),
        ];

        const crease = Math.min(0.777 + z * 0.019, h - 0.064);
        heights.push(crease - 0.011, crease, crease + 0.008, h - 0.024, h - 0.007, h);
        heights.sort((a, b) => a - b);
        const lip = Math.abs(z - (z < 0 ? axles[0] : axles[1])) < 0.38 ? 0.011 : 0;

        return heights.map((y, i) => {
            let offset;

            if (i === 0) {
                offset = -lip;
            } else if (i === 1) {
                offset = lip;
            } else {
                offset = i === 2 ? lip * 0.41 : 0;
            }

            return [project(z, y) + offset, y, z];
        });
    };

    const row = steps.map(z => bodyPoint(z));

    for (const s of [-1, 1]) {
        const edge = row.map(station => station.map(([x, y, z]) => [x * s, y, z]));
        builder.skin(bodywork, paint, edge, s < 0);

        // roll the lower valances under the bumpers at either end
        for (const group of [
            edge.filter(a => a[0][2] < -1.687),
            edge.filter(a => a[0][2] > 1.544),
        ]) {
            builder.skin(
                trim,
                0x15_16_19,
                group.map(pointRow => {
                    const [x, y, z] = pointRow[0];

                    return [
                        [x * 0.934, y - 0.048, z],
                        [x * 0.985, y - 0.031, z],
                        [x + 0.002 * s, y + 0.003, z],
                    ];
                }),
                s < 0,
            );
        }

        builder.skin(
            trim,
            seal,
            edge.map(q => {
                const [x, y, z] = q[0];

                return [
                    [x, y, z],
                    [x * 0.653, y + 0.003, z],
                ];
            }),
            s < 0,
        );

        // return lips and dark wheel wells are behind the actual tyres
        for (const z of axles) {
            const holes = edge.filter(q => Math.abs(q[0][2] - z) < 0.388);

            builder.skin(
                trim,
                black,
                holes.map(q => {
                    const [, y, v] = q[0];

                    return [
                        [s * 0.511, y + 0.011, v],
                        [s * 0.511, 0.181, v],
                    ];
                }),
            );
        }

        const crease = [-0.903, -0.309, 0.155, 0.763, 1.366, 1.83];

        const seam = (points, w = 0.006, col = seal, delta = 0.005) => {
            const path = [];

            for (let i = 1; i < points.length; i++) {
                const [u, v] = points[i - 1],
                    [x, h] = points[i];

                const n = Math.ceil(Math.hypot(x - u, h - v) / 0.047);

                for (let j = i === 1 ? 0 : 1; j <= n; j++) {
                    const z = mix(u, x, j / n);
                    const y = mix(v, h, j / n);
                    path.push([s * (project(z, y) + delta), y, z]);
                }
            }

            builder.line(trim, col, path, w, w, 4);
        };

        seam(
            [
                [-2.029, 0.568],
                [-1.87, 0.565],
                [-1.72, 0.561],
                [-1.631, 0.523],
            ],
            0.005,
        );

        seam(
            [
                [1.321, 0.525],
                [1.564, 0.588],
                [1.824, 0.611],
                [2.067, 0.616],
            ],
            0.006,
        );

        // leading seam, centre pillar, rear door dogleg
        seam(
            [
                [-0.879, 0.926],
                [-0.903, 0.854],
                [-0.926, 0.709],
                [-0.94, 0.557],
                [-0.925, 0.401],
                [-0.884, 0.269],
                [-0.856, 0.209],
            ],
            0.009,
        );

        seam(
            [
                [0.184, 0.958],
                [0.169, 0.801],
                [0.158, 0.546],
                [0.157, 0.316],
                [0.164, 0.211],
            ],
            0.009,
        );

        seam(
            [
                [1.125, 0.976],
                [1.143, 0.878],
                [1.141, 0.804],
                [1.119, 0.755],
                [1.015, 0.629],
                [0.899, 0.471],
                [0.825, 0.32],
                [0.793, 0.211],
            ],
            0.009,
        );

        seam(
            crease.map(z => [z, 0.777 + z * 0.019]),
            0.003,
            0x44_46_4a,
            0.004,
        );

        builder.box(trim, black, s * 0.778, 0.216, -0.064, 0.065, 0.067, 1.726);
        builder.box(bodywork, paint, s * 0.806, 0.248, -0.066, 0.028, 0.031, 1.726);

        for (const z of [0.026, 0.962]) {
            const y = 0.854 + z * 0.023;
            const x = project(z, y);
            builder.orb(trim, 0x11_12_17, s * (x + 0.004), y, z, 0.016, 0.043, 0.105, 12);

            builder.orb(
                bodywork,
                0x27_28_2b,
                s * (x + 0.019),
                y + 0.009,
                z,
                0.022,
                0.023,
                0.103,
                12,
            );

            builder.rod(
                alloy,
                0x74_77_7b,
                [s * (x + 0.037), y + 0.014, z - 0.068],
                [s * (x + 0.037), y + 0.015, z + 0.078],
                0.004,
            );

            builder.rod(
                trim,
                seal,
                [s * (x + 0.031), y - 0.012, z + 0.059],
                [s * (x + 0.031), y + 0.028, z + 0.059],
                0.004,
            );
        }

        builder.orb(alloy, steel, s * 0.842, 0.739, 0.088, 0.006, 0.014, 0.014);
        builder.orb(trim, seal, s * 0.849, 0.739, 0.088, 0.003, 0.008, 0.005);
        builder.orb(alloy, 0xb5_b3_a7, s * 0.839, 0.682, -1.041, 0.009, 0.017, 0.041);
        builder.orb(trim, 0xd7_8f_43, s * 0.845, 0.682, -1.041, 0.007, 0.012, 0.014);

        if (s === 1) {
            const hatch = [];

            for (let i = 0; i <= 28; i++) {
                const a = (2 * Math.PI * i) / 28,
                    c = Math.cos(a),
                    r = Math.sin(a);

                hatch.push([
                    1.54 + 0.108 * Math.sign(c) * Math.sqrt(Math.abs(c)),
                    0.71 + 0.075 * Math.sign(r) * Math.sqrt(Math.abs(r)),
                ]);
            }

            seam(hatch, 0.006);
        }
    }

    builder.box(trim, seal, 0, 0.261, 0, 1.36, 0.134, 4.031);

    // raised pressings on both sides of the bonnet
    const across = [
        -1, -0.971, -0.905, -0.832, -0.809, -0.788, -0.663, -0.448, -0.253, 0, 0.253, 0.448, 0.663,
        0.788, 0.809, 0.832, 0.905, 0.971, 1,
    ];

    const span = body.map(a => a[0]);

    builder.skin(
        bodywork,
        paint,
        span.map(z => across.map(u => hoodPoint(z, u))),
        true,
    );

    for (const s of [-1, 1]) {
        builder.line(
            trim,
            seal,
            span.filter(z => z <= -0.858).map(z => hoodPoint(z, s * 0.827)),
            0.007,
            0.007,
            4,
        );

        builder.line(
            trim,
            seal,
            span.filter(z => z >= 1.316).map(z => hoodPoint(z, s * 0.736)),
            0.006,
            0.006,
            4,
        );
    }
};

// trapezoidal daylight opening, sloped front door frame and separate quarter light
const glasshouse = (builder, materials) => {
    const {bodywork, trim, glass, alloy} = materials;

    const roof = [
        [-0.962, 0.919, 0.934, 0.738],
        [-0.862, 0.949, 0.982, 0.736],
        [-0.723, 1.046, 1.077, 0.714],
        [-0.573, 1.138, 1.175, 0.689],
        [-0.378, 1.257, 1.296, 0.659],
        [-0.284, 1.315, 1.358, 0.64],
        [-0.182, 1.35, 1.394, 0.637],
        [0.056, 1.372, 1.418, 0.628],
        [0.341, 1.377, 1.42, 0.624],
        [0.703, 1.365, 1.41, 0.626],
        [0.842, 1.36, 1.399, 0.633],
        [0.984, 1.321, 1.351, 0.649],
        [1.138, 1.224, 1.253, 0.674],
        [1.312, 1.092, 1.127, 0.701],
        [1.465, 0.981, 1.01, 0.724],
    ];

    const face = (z, t) => {
        const [, rim, crown, width] = sample(roof, z);

        const a = Math.abs(t),
            bend = clamp((a - 0.75) * 4, 0, 1) ** 2;

        return [width * t, mix(crown, rim, 0.461 * a * a + 0.539 * bend), z];
    };

    const steps = [-1, -0.973, -0.906, -0.768, -0.521, -0.3, 0, 0.3, 0.521, 0.768, 0.906, 0.973, 1];

    const cover = (list, mat, col) =>
        builder.skin(
            mat,
            col,
            list.map(z => steps.map(u => face(z, u))),
            true,
        );

    cover(
        roof.slice(0, 6).map(t => t[0]),
        glass,
        0x0f_15_1c,
    );

    cover(
        roof.slice(5, 12).map(t => t[0]),
        bodywork,
        paint,
    );

    cover(
        roof.slice(11).map(t => t[0]),
        glass,
        0x0b_10_14,
    );

    const panePoint = (z, y, d = 0) => {
        const [, h, , x] = sample(roof, z);
        const waist = sample(body, z)[2];
        const r = project(z, waist);
        const t = clamp((y - waist) / Math.max(0.018, h - waist), 0, 1);
        return [mix(r, x, t) + 0.012 * t * (1 - t) + d, y, z];
    };

    for (const s of [-1, 1]) {
        const side = (z, y, d = 0) => {
            const [x, h, v] = panePoint(z, y, d);
            return [s * x, h, v];
        };

        const band = roof.map(([z, h]) => [side(z, sample(body, z)[2] - 0.01), side(z, h)]);
        builder.skin(bodywork, paint, band, s < 0);
        const edge = roof.map(a => face(a[0], s));
        builder.line(bodywork, paint, edge, 0.021, 0.022, 6);

        builder.line(
            trim,
            black,
            roof.slice(5, 12).map(a => face(a[0], s * 0.942)),
            0.012,
            0.012,
        );

        const one = [
            [-0.828, 0.941, 0.948],
            [-0.744, 0.945, 1.011],
            [-0.614, 0.948, 1.088],
            [-0.379, 0.953, 1.232],
            [-0.256, 0.955, 1.296],
            [-0.176, 0.955, 1.324],
            [-0.058, 0.959, 1.341],
            [0.102, 0.962, 1.348],
        ];

        const two = [
            [0.249, 0.968, 1.35],
            [0.449, 0.976, 1.348],
            [0.692, 0.978, 1.343],
            [0.751, 0.98, 1.336],
            [0.828, 0.983, 1.253],
            [0.904, 0.985, 1.161],
            [1.004, 0.989, 1.042],
            [1.016, 0.991, 1.01],
        ];

        const quarter = [
            [0.857, 1.268, 1.309],
            [0.963, 1.133, 1.25],
            [1.076, 0.995, 1.157],
            [1.174, 0.996, 1.086],
            [1.232, 0.998, 1.018],
        ];

        for (const [i, columns] of [one, two, quarter].entries()) {
            const frame = columns.map(([z, lo, hi]) => {
                let sideOffset;

                if (i === 0 && z === 0.102) {
                    sideOffset = 0.163;
                } else {
                    sideOffset = i === 1 && z === 0.249 ? 0.281 : z;
                }

                return [side(z, lo, 0.012), side(sideOffset, hi, 0.012)];
            });

            builder.skin(glass, 0x0a_0c_11, frame, s < 0);

            builder.line(
                trim,
                0x07_0b_0e,
                closedStripOutline(frame),
                i === 2 ? 0.016 : 0.024,
                0.018,
                6,
            );
        }

        builder.line(
            trim,
            seal,
            [
                side(0.184, 0.95, 0.012),
                side(0.201, 1.109, 0.011),
                side(0.236, 1.346, 0.012),
                side(0.239, 1.369, 0.003),
            ],
            0.007,
            0.007,
        );

        builder.line(
            trim,
            seal,
            [
                side(1.125, 0.967, 0.008),
                side(1.068, 1.048, 0.013),
                side(0.841, 1.326, 0.009),
                side(0.819, 1.364, 0.002),
            ],
            0.008,
            0.007,
        );

        builder.line(
            bodywork,
            0x10_11_15,
            roof.slice(1, -2).map(([z]) => side(z, sample(body, z)[2] + 0.003, 0.009)),
            0.018,
            0.021,
            5,
        );

        // short painted mirror caps over a black stalk
        builder.rod(
            trim,
            seal,
            side(-0.616, 0.969, 0.003),
            [s * 0.874, 0.975, -0.584],
            0.061,
            0.059,
            6,
        );

        builder.orb(trim, seal, s * 0.888, 1.007, -0.571, 0.121, 0.071, 0.07, 13);
        builder.orb(bodywork, paint, s * 0.895, 1.021, -0.573, 0.117, 0.063, 0.072, 15);
        builder.orb(alloy, 0x67_6f_79, s * 0.899, 1.014, -0.525, 0.094, 0.051, 0.014, 14);
        builder.rod(alloy, steel, [s * 0.835, 0.99, -0.642], [s * 0.97, 0.99, -0.621], 0.006);

        builder.line(
            trim,
            black,
            [
                [-0.929, s * 0.072],
                [-0.928, s * 0.698],
            ].map(([z, t]) => face(z, t)),
            0.017,
            0.014,
        );
    }

    for (const z of [-0.284, 0.984]) {
        builder.line(
            trim,
            seal,
            steps.map(t => face(z, t)),
            0.008,
            0.009,
        );
    }

    builder.orb(trim, black, 0, 1.372, -0.253, 0.034, 0.027, 0.063);
    builder.rod(trim, black, [0, 1.383, -0.251], [0, 1.658, 0.088], 0.008, 0.008, 6);

    // a narrow spoiler at the rear edge
    builder.line(
        bodywork,
        paint,
        [
            [-0.633, 0.989, 2.025],
            [-0.395, 1.017, 2.072],
            [0, 1.027, 2.104],
            [0.395, 1.017, 2.072],
            [0.633, 0.989, 2.025],
        ],
        0.023,
        0.047,
        6,
    );
};

export const buildPrioraBody = (p, m) => {
    sides(p, m);
    glasshouse(p, m);
};
