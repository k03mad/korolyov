import * as T from 'three';

import {mix, TAU, clamp} from '../../core/planar.js';
import {
    standard,
    basic,
    mesh,
    surface,
    createCanvasTexture,
} from '../../engine/geometry/primitives.js';
import {line, steps, stations, ease, at, span, strip} from '../exterior/bodywork.js';

// lower and upper cuts of the swept lamp, followed by their distances from the axle midpoint
const lightRails = stations(
    [
        [0.374, 0.916, 0.918, 2.164, 2.163],
        [0.389, 0.914, 0.939, 2.158, 2.148],
        [0.409, 0.913, 0.957, 2.149, 2.126],
        [0.515, 0.912, 0.967, 2.105, 2.065],
        [0.612, 0.911, 0.985, 2.06, 2.007],
        [0.648, 0.909, 0.993, 2.045, 1.98],
        [0.66, 0.896, 0.995, 2.046, 1.972],
        [0.69, 0.894, 1.001, 2.026, 1.954],
        [0.74, 0.895, 1.011, 1.989, 1.919],
        [0.782, 0.902, 1.021, 1.951, 1.889],
        [0.812, 0.916, 1.029, 1.906, 1.855],
        [0.854, 0.943, 1.036, 1.838, 1.816],
        [0.898, 0.97, 1.04, 1.762, 1.768],
        [0.977, 1.002, 1.044, 1.674, 1.679],
        [1.028, 1.03, 1.047, 1.624, 1.625],
        [1.052, 1.046, 1.048, 1.596, 1.596],
    ],
    4,
);

const localF = v => Math.sign(v) * Math.abs(v) ** 0.476;

const lighting = (c, s, {piano, gun, graphite, polish}) => {
    const {body, black, rubber, metal, lens, optic} = c;
    const drl = c.guide[Number(s > 0)];

    const along = (u, y, d = 0) => {
        const v = clamp(
            (y - at(lightRails, u, 1)) / (at(lightRails, u, 2) - at(lightRails, u, 1)),
            0,
            1,
        );

        const z =
            -mix(at(lightRails, u, 3), at(lightRails, u, 4), v) - 0.0037 * Math.sin(Math.PI * v);

        const width = c.width(y, Math.max(c.ends[0], z));
        const turn = clamp((u - 0.778) / 0.096, 0, 1);
        const x = u < 0.778 ? u : width - (width - 0.778) * (1 - turn) ** 1.619;
        const a = 1.5708 * ease((u - 0.713) / 0.184);
        return [s * (x + d * Math.sin(a)), y, z - d * Math.cos(a)];
    };

    const layer = (v, d = 0, b = 0, e = lightRails.length) =>
        lightRails.slice(b, e).map(([u, l, r]) => along(u, mix(l, r, v), d));

    const bank = (m, ...levels) =>
        surface(
            body,
            m,
            levels.map(([v, d]) => layer(v, d)),
        );

    bank(
        piano,
        [0, 0.001],
        [0.053, 0.002],
        [0.17, 0.003],
        [0.46, 0.003],
        [0.77, 0.002],
        [1, 0.001],
    );

    bank(lens, [0.786, 0.003], [0.842, 0.004], [0.96, 0.004]);
    bank(black, [0.066, 0.003], [0.118, 0.004], [0.193, 0.005]);

    // the rubber seal turns behind the rear edge, following the painted wing
    for (const v of [0, 1]) {
        const outer = layer(v, 0.003);

        const seam = outer.map(([x, y, z]) =>
            z < c.ends[0] ? c.front(x, y, -0.002) : c.flank(s, z, y, -0.001),
        );

        if (v) {
            // fold the leading edge of the bonnet down to the top of the lens
            const cut = outer.map(([x, y, z]) =>
                z < c.ends[0] ? c.leadingEdge(x) : c.flank(s, z, y + 0.002, -0.001),
            );

            const hem = outer.map(([x, y, z]) => [x - 0.0008 * s, y + 0.003, z + 0.001]);

            const crease = cut.map(([x, y, z], i) => {
                const p = hem[i];
                return [mix(x, p[0], 0.73), mix(y, p[1], 0.76) + 0.003, mix(z, p[2], 0.815)];
            });

            surface(body, c.paint, [cut, crease, hem]);
            surface(body, rubber, [hem, outer]);
        } else {
            surface(body, rubber, [seam, outer]);
        }

        line(body, black, 0.003, outer);
        line(body, v ? gun : graphite, 0.00161, layer(v ? 0.944 : 0.048, 0.004));
    }

    const glass = (v, d) =>
        lightRails.map(([u, l, r]) => {
            const over = ease((u - 0.374) / 0.061) * ease((1.054 - u) / 0.28);
            return along(u, mix(l, r, v), 0.003 + over * (0.012 + d));
        });

    surface(body, optic, [
        glass(0.004, -0.01),
        glass(0.056, 0),
        glass(0.34, 0.012),
        glass(0.62, 0.016),
        glass(0.929, 0.002),
        glass(0.989, -0.01),
    ]);

    line(body, gun, 0.00104, layer(0.907, 0.007, 13, -8));

    line(
        body,
        black,
        0.00162,
        steps(16, t =>
            c.flank(
                s,
                -1.756 + 0.198 * t,
                0.987 - 0.215 * t + 0.012 * t * t,
                0.002 + 0.003 * t ** 6,
            ),
        ),
    );

    // the aspheric lens has a largely vertical front, behind the rake of the cover
    const lensRing = (k, d) =>
        steps(32, t => {
            const x = 0.7488 + localF(Math.cos(TAU * t)) * 0.033 * k,
                y = 0.961 + localF(Math.sin(TAU * t)) * 0.0263 * k;

            const p = along(x, y, 0.012);
            p[2] = mix(p[2], -1.947 + (x - 0.749) * 0.412 + (y - 0.961) * 0.206, 0.687) - d;
            return p;
        });

    const projector = (m, ...levels) =>
        surface(
            body,
            m,
            levels.map(([k, d]) => lensRing(k, d)),
        );

    projector(black, [1.33, -0.029], [1.29, -0.005], [1.113, -0.001]);
    projector(graphite, [1.115, -0.002], [1.071, 0.003], [0.943, 0.004], [0.903, -0.002]);
    projector(lens, [0.937, 0], [0.844, -0.006], [0.493, -0.006], [0.004, -0.006]);

    for (const [a, b] of [
        [0, 4],
        [12, 18],
        [21, 26],
        [28, 32],
    ]) {
        const patch = (k, d) => lensRing(k, d).slice(a, b + 1);
        surface(body, gun, [patch(1.11, 0.001), patch(1.02, 0.005), patch(0.94, 0.004)]);
    }

    c.projector((r, d) => lensRing(0.908 * r, d), -0.002, 0.0097);
    line(body, gun, 0.00088, lensRing(0.938, 0.004), 4);
    line(body, piano, 0.00146, lensRing(1.133, 0.003), 4);

    for (const t of [-1, 1]) {
        const x = 0.7488 + 0.037 * t;

        for (const dy of [-0.018, -0.003, 0.009, 0.021]) {
            line(
                body,
                gun,
                0.00126,
                [along(x, 0.958 + dy, 0.012), along(x + t * 0.004, 0.96 + dy, 0.013)],
                4,
            );
        }
    }

    // three separate light guides share a running light and indicator driver
    const blade = stations(
        [
            [0.416, 0.943, 0.945],
            [0.425, 0.935, 0.951],
            [0.444, 0.933, 0.952],
            [0.559, 0.934, 0.954],
            [0.626, 0.936, 0.955],
            [0.644, 0.937, 0.954],
            [0.653, 0.942, 0.951],
            [0.657, 0.946, 0.949],
        ],
        4,
    );

    const bar = stations(
        [
            [0.69, 0.919, 0.921],
            [0.695, 0.912, 0.925],
            [0.711, 0.913, 0.9255],
            [0.745, 0.915, 0.926],
            [0.752, 0.916, 0.925],
            [0.756, 0.92, 0.922],
        ],
        3,
    );

    for (const channel of [blade, bar]) {
        const profile = (v, d) => channel.map(([u, b, t]) => along(u, mix(b, t, v), d));

        surface(body, black, [
            profile(-0.43, 0.004),
            profile(-0.23, 0.009),
            profile(1.376, 0.009),
            profile(1.41, 0.006),
        ]);

        surface(body, polish, [
            profile(-0.125, 0.011),
            profile(0.041, 0.016),
            profile(0.761, 0.016),
            profile(1.147, 0.01),
        ]);

        surface(body, drl, [
            profile(0.135, 0.016),
            profile(0.321, 0.018),
            profile(0.701, 0.018),
            profile(0.863, 0.015),
        ]);

        line(body, metal, 0.00085, profile(1.104, 0.013), 4);
        line(body, gun, 0.0011, profile(-0.147, 0.013), 4);
    }

    for (const y of [0.943, 0.958, 0.973, 0.988]) {
        line(body, gun, 0.00109, [along(0.68, y, 0.01), along(0.699, y + 0.002, 0.011)], 4);
    }

    const returnLeg = stations(
        [
            [0.923, 0.799, 0.802],
            [0.927, 0.793, 0.813],
            [0.94, 0.793, 0.819],
            [0.969, 0.795, 0.834],
            [0.984, 0.796, 0.849],
            [0.994, 0.802, 0.879],
            [1.001, 0.846, 0.903],
            [1.008, 0.919, 0.926],
        ],
        4,
    );

    const wing = (v, d) => returnLeg.map(([y, a, b]) => along(mix(a, b, v), y, d));

    surface(body, graphite, [
        wing(-0.08, 0.007),
        wing(0.057, 0.009),
        wing(0.85, 0.01),
        wing(1.118, 0.008),
    ]);

    surface(body, polish, [wing(0.76, 0.011), wing(0.867, 0.016), wing(1, 0.013)]);
    line(body, drl, 0.00132, wing(1, 0.014));
    line(body, polish, 0.00113, wing(0, 0.014));

    for (let i = 0; i < 8; i++) {
        const [y, a, b] = returnLeg[i + 4];
        line(body, gun, 0.00088, [along(a, y, 0.014), along(b, y, 0.014)], 4);
    }

    const stroke = stations(
        [
            [0.925, 0.8, 0.804],
            [0.932, 0.794, 0.807],
            [0.98, 0.797, 0.811],
            [0.99, 0.803, 0.831],
            [0.995, 0.833, 0.839],
        ],
        4,
    );

    const ray = (v, d) => stroke.map(([y, l, r]) => along(mix(l, r, v), y, d));
    surface(body, drl, [ray(0.013, 0.015), ray(0.185, 0.018), ray(0.85, 0.018), ray(0.987, 0.015)]);
    line(body, polish, 0.0015, ray(0.039, 0.015));
    line(body, piano, 0.0029, wing(-0.109, 0.011));
};

const apron = (x, y, d = 0) => [x, y, -2.222 + 0.213 * x * x - d];

const lowerInlet = (c, matrix, {gun, piano, graphite}) => {
    const {body, front: f, black, paint, trim} = c;

    strip(
        body,
        black,
        apron,
        [
            [0.324, -0.649, 0.649, 0.008],
            [0.351, -0.625, 0.625, 0.007],
            [0.402, -0.556, 0.556, 0.006],
            [0.425, -0.514, 0.514, 0.006],
            [0.433, -0.474, 0.474, 0.004],
        ],
        43,
    );

    strip(
        body,
        matrix,
        apron,
        [
            [0.346, -0.604, 0.604, 0.01],
            [0.399, -0.53, 0.53, 0.01],
            [0.426, -0.49, 0.49, 0.01],
        ],
        40,
    );

    const blade = (y, a, d) => span(-a, a, 32).map(x => apron(x, y, d));

    surface(body, gun, [
        blade(0.374, 0.58, 0.012),
        blade(0.382, 0.565, 0.018),
        blade(0.391, 0.553, 0.013),
    ]);

    line(body, graphite, 0.0014, blade(0.388, 0.557, 0.018), 4);

    for (const x of span(-0.331, 0.331, 8)) {
        line(body, trim, 0.0023, [apron(x, 0.343, 0.012), apron(x, 0.425, 0.014)]);
    }

    strip(
        body,
        black,
        apron,
        [
            [0.337, -0.106, 0.106, 0.017],
            [0.431, -0.106, 0.106, 0.02],
        ],
        6,
    );

    strip(
        body,
        trim,
        apron,
        [
            [0.344, -0.091, 0.091, 0.022],
            [0.424, -0.09, 0.09, 0.024],
        ],
        6,
    );

    const chin = (y, a, d, tip = 0) =>
        span(-a, a, 46).map(x =>
            apron(x, y - 0.01 * ease((Math.abs(x) - 0.27) / 0.052), d + tip * x * x),
        );

    surface(body, trim, [
        chin(0.263, 0.615, -0.064),
        chin(0.316, 0.641, -0.018),
        chin(0.332, 0.652, 0.017),
        chin(0.342, 0.631, 0.02),
        chin(0.348, 0.61, 0.006),
    ]);

    line(body, black, 0.0031, chin(0.344, 0.618, 0.017));

    // a body-colour sill divides the two openings
    const ledge = (y, u, d, corner = 0) =>
        span(-u, u, 62).map(x => {
            const fender = ease((Math.abs(x) - 0.514) / 0.289);
            const p = f(x, y + corner * fender);
            p[2] = mix(-2.218 + 0.216 * x * x - d, p[2] - d * 0.741, fender);
            return p;
        });

    surface(body, paint, [
        ledge(0.427, 0.495, -0.03),
        ledge(0.433, 0.54, 0.007),
        ledge(0.442, 0.724, 0.025, -0.012),
        ledge(0.465, 0.833, 0.024, 0.016),
        ledge(0.48, 0.842, 0.023, 0.013),
        ledge(0.49, 0.834, 0.031, 0.011),
    ]);

    line(body, graphite, 0.00145, ledge(0.486, 0.835, 0.028, 0.007));

    surface(body, graphite, [
        ledge(0.487, 0.831, 0.027, 0.014),
        ledge(0.505, 0.841, 0.022, 0.021),
        ledge(0.539, 0.838, 0.025, -0.019),
        ledge(0.556, 0.799, 0.017, -0.016),
    ]);

    surface(body, piano, [
        ledge(0.512, 0.839, 0.031, 0.003),
        ledge(0.536, 0.827, 0.035, 0.01),
        ledge(0.549, 0.794, 0.038, 0.011),
        ledge(0.555, 0.776, 0.017, 0.007),
    ]);

    line(body, black, 0.0037, ledge(0.546, 0.813, 0.035, 0.004));
};

const grille = (x, y, d = 0) => [
    x,
    y,
    -2.216 + (0.244 + 0.154 * (y - 0.55)) * x * x + 0.061 * x ** 4 - d,
];

const radiatorWidth = y => 0.422 + (y - 0.556) * 0.718;

// eleven alternating columns, with a bright dogleg along the lip of each scale
const wide = (n, y) => {
    const t = n / 5.5;
    return radiatorWidth(y) * t * (0.86 + 0.14 * t * t);
};

const radiator = (c, {gun, piano, polish, graphite}) => {
    const {body, front: f, black, rubber, metal} = c;

    const screen = createCanvasTexture(256, 144, ctx => {
        ctx.fillStyle = '#05070b';
        ctx.fillRect(0, 0, 256, 144);
        ctx.lineWidth = 1.86;
        ctx.strokeStyle = '#363635';

        for (let i = 0; i < 32; i++) {
            for (let j = 0; j < 20; j++) {
                const x = 8 * i + (j % 2) * 4,
                    y = j * 7.2;

                ctx.beginPath();
                ctx.moveTo(x - 3.85, y);
                ctx.lineTo(x, y + 3.2);
                ctx.lineTo(x + 3.85, y);
                ctx.stroke();
            }
        }
    });

    screen.wrapT = T.RepeatWrapping;
    screen.wrapS = T.RepeatWrapping;
    screen.repeat.set(3.018, 1.81);

    const matrix = standard(0xb9_c2_c6, 0.238, 0.502, {
        map: screen,
        bumpMap: screen,
        bumpScale: 0.00126,
    });

    strip(
        body,
        matrix,
        grille,
        span(0.555, 0.882, 18).map(y => [y, -radiatorWidth(y), radiatorWidth(y), 0.003]),
        47,
    );

    strip(
        body,
        black,
        grille,
        [
            [0.558, -0.406, 0.406, 0.003],
            [0.576, -0.421, 0.421, 0.005],
            [0.584, -0.421, 0.421, 0.004],
        ],
        32,
    );

    for (const s of [-1, 1]) {
        const edge = (x, d) =>
            span(0.558, 0.88, 17).map(y => grille(s * (radiatorWidth(y) + x), y, d));

        const lower = edge(0.003, 0.002).map(([x, y]) => f(x, y, -0.002));

        surface(body, piano, [
            lower,
            edge(0.002, 0.016),
            edge(0.001, 0.027),
            edge(-0.005, 0.028),
            edge(-0.009, 0.006),
        ]);

        line(body, gun, 0.00158, edge(0.002, 0.027));
    }

    for (let i = -5; i <= 5; i++) {
        const odd = Math.abs(i) % 2;
        const xy = (k, y, d) => grille(wide(i + k * 0.499, y), y, d);

        surface(
            body,
            black,
            [-1, -0.855].map(k => span(0.559, 0.878, 7).map(y => xy(k, y, 0.014))),
        );

        for (let n = 0; n < 6 + odd; n++) {
            const y = 0.5724 + 0.0485 * (n + 0.5 * (1 - odd));
            const edge = Math.abs(i);
            const depth = 0.029 + 0.001 * (n - 2);

            const row = (v, k, d, relief = 0) => {
                const h = y + v;

                return [-1, -0.986, -0.744, -0.543, 0, 0.543, 0.744, 0.986, 1].map(a => {
                    const u = a * (i < 0 ? -1 : 1);
                    let kinkOffset;

                    if (a > 0.55) {
                        kinkOffset = a > 0.74 ? 0.006 : 0.003;
                    } else {
                        kinkOffset = 0;
                    }

                    const kink = relief * kinkOffset;

                    return xy(
                        u * k,
                        h + kink,
                        d - 0.0023 * Math.abs(u) ** 10 + 0.00086 * (1 - u * u),
                    );
                });
            };

            const filled = edge >= 4 || n === 0;
            const shadow = filled ? graphite : piano;

            let bevel;

            if (n === 0 || (n === 1 && edge === 5)) {
                bevel = polish;
            } else if ((n < 2 && edge >= 3) || edge === 5) {
                bevel = gun;
            } else {
                bevel = edge >= 4 ? graphite : piano;
            }

            surface(body, shadow, [
                row(-0.017, 0.942, 0.005),
                row(-0.015, 0.973, depth - 0.004),
                row(-0.01, 0.973, depth),
                row(0.011, 0.982, depth),
                row(0.018, 0.997, 0.012),
                row(0.019, 0.982, 0.005),
            ]);

            surface(body, bevel, [
                row(-0.011, 0.965, depth + 0.0004),
                row(0.009, 0.98, depth + 0.00051),
            ]);

            surface(body, n > 1 && edge < 5 ? polish : metal, [
                row(-0.013, 0.968, depth - 0.0002),
                row(-0.012, 0.979, depth + 0.00098),
                row(-0.008, 0.972, depth + 0.00136, 1),
            ]);

            if (!filled) {
                surface(body, gun, [row(0.016, 0.948, 0.016), row(0.017, 0.954, 0.015)]);
            }
        }
    }

    // the top two ranks are printed under the smoked brow
    const topRows = [
        [0.873, -0.658, 0.658, 0.018],
        [0.88, -0.663, 0.663, 0.031],
        [0.887, -0.665, 0.665, 0.032],
        [0.898, -0.649, 0.649, 0.024],
        [0.91, -0.632, 0.632, 0.019],
        [0.914, -0.394, 0.394, 0.016],
        [0.949, -0.416, 0.416, 0.006],
        [0.956, -0.416, 0.416, 0.002],
    ];

    strip(body, graphite, grille, topRows, 50);

    strip(
        body,
        piano,
        grille,
        topRows.slice(1, 4).map(([y, l, r, d]) => [y, l, r, d + 0.00158]),
        48,
    );

    line(
        body,
        polish,
        0.00112,
        span(-0.661, 0.661, 36).map(x => grille(x, 0.886, 0.034)),
    );

    line(
        body,
        black,
        0.003,
        span(-0.413, 0.413, 32).map(x => grille(x, 0.958, 0.001)),
    );

    const bend = span(-0.414, 0.414, 40);
    const crest = bend.map(x => grille(x, 0.958, 0.001));
    const upper = bend.map(x => c.leadingEdge(x));
    surface(body, black, [crest, upper]);

    surface(body, c.paint, [
        upper,
        crest.map(([x, y, z], i) => [x, y + 0.006, mix(upper[i][2], z, 0.91)]),
        crest.map(([x, y, z]) => [x, y + 0.003, z]),
    ]);

    for (const s of [-1, 1]) {
        const cut = topRows.map(([y, , r, d]) => grille(s * r, y, d));
        const panel = cut.map(([x, y]) => f(x, y, -0.002));
        surface(body, piano, [panel, cut]);

        const leg = (k, d) => [
            grille(s * (0.381 + k), 0.913, d + 0.017),
            grille(s * (0.415 + k), 0.955, d + 0.003),
        ];

        surface(body, piano, [leg(-0.004, 0), leg(0.002, 0.003), leg(0.013, 0.0011)]);
    }

    for (let i = -5; i <= 5; i++) {
        const x = i * 0.101;
        const sign = i < 0 ? -1 : 1;
        const odd = Math.abs(i) % 2;
        const last = Math.abs(i) > 3;

        const make = (y, w) => {
            const bar = (h, d) =>
                [-1, -0.95, 0.685, 0.819, 0.965, 1].map(t => {
                    const yy = y + h + (t > 0.8 && h > 0.002 ? 0.003 : 0);
                    return grille(x + t * sign * w, yy, at(topRows, yy, 3) + d);
                });

            surface(body, polish, [bar(0, 0.0015), bar(0.0025, 0.0018), bar(0.005, 0.0015)]);
            line(body, metal, 0.00086, bar(0.002, 0.0018), 4);
        };

        make(last ? 0.897 + odd * 0.008 : 0.913 - odd * 0.014, 0.047);

        if (!last) {
            make(0.939 - odd * 0.012, 0.048);
        }
    }

    strip(
        body,
        rubber,
        grille,
        [
            [0.724, -0.017, 0.017, 0.031],
            [0.731, -0.028, 0.028, 0.034],
            [0.783, -0.044, 0.044, 0.032],
        ],
        8,
    );

    const socket = grille(0, 0.751, 0.036);

    for (const [m, r, z] of [
        [gun, 0.015, 0.001],
        [black, 0.013, 0.003],
        [c.lens, 0.009, 0.006],
    ]) {
        const lens = mesh(
            body,
            new T.CylinderGeometry(r, r, 0.004, 20),
            m,
            socket[0],
            socket[1],
            socket[2] - z,
        );

        lens.rotation.x = Math.PI * 0.5;
    }

    lowerInlet(c, matrix, {gun, piano, graphite});
};

const vents = (c, s, {piano, graphite, gun, accent}) => {
    const {body, front, paint, black} = c;
    const f = (x, y, d = 0) => front(s * x, y, d);

    const cheek = stations(
        [
            [0.558, 0.424, 0.448, 0.026, 0.031],
            [0.574, 0.436, 0.524, 0.028, 0.041],
            [0.61, 0.462, 0.59, 0.029, 0.035],
            [0.68, 0.511, 0.659, 0.034, 0.029],
            [0.743, 0.556, 0.734, 0.04, 0.019],
            [0.757, 0.567, 0.77, 0.038, 0.014],
            [0.765, 0.572, 0.822, 0.037, 0.014],
            [0.772, 0.577, 0.851, 0.037, 0.009],
            [0.81, 0.604, 0.867, 0.042, 0.002],
            [0.85, 0.632, 0.86, 0.054, 0.001],
            [0.873, 0.65, 0.854, 0.066, 0.002],
            [0.892, 0.664, 0.837, 0.066, 0.003],
            [0.896, 0.655, 0.791, 0.068, 0.011],
            [0.898, 0.674, 0.731, 0.054, 0.007],
        ],
        4,
    );

    surface(
        body,
        paint,
        cheek.map(([y, l, r, d, k]) =>
            steps(23, t => {
                const bend = 0.0038 * Math.sin(t * Math.PI) - 0.004 * t * Math.sin(2 * t * Math.PI);
                return f(mix(l, r, t), y, mix(d, k, t) + bend);
            }),
        ),
    );

    line(
        body,
        piano,
        0.00209,
        cheek.slice(0, 21).map(([y, , r, , k]) => f(r, y, k + 0.001)),
    );

    const pod = stations(
        [
            [0.498, 0.786, 0.838, 0.014],
            [0.51, 0.578, 0.844, 0.017],
            [0.532, 0.43, 0.847, 0.018],
            [0.556, 0.422, 0.848, 0.019],
            [0.58, 0.486, 0.845, 0.014],
            [0.611, 0.578, 0.843, 0.014],
            [0.72, 0.696, 0.828, 0.012],
            [0.751, 0.721, 0.825, 0.015],
            [0.763, 0.755, 0.816, 0.012],
            [0.769, 0.784, 0.801, 0.004],
        ],
        4,
    );

    strip(body, piano, f, pod, 22);

    strip(body, black, f, [
        [0.562, 0.456, 0.816, 0.024],
        [0.588, 0.571, 0.819, 0.016],
        [0.723, 0.718, 0.807, 0.014],
        [0.749, 0.754, 0.793, 0.02],
    ]);

    const wall = stations([
        [0.554, 0.524, 0.817, 0.032],
        [0.572, 0.567, 0.815, 0.027],
        [0.6, 0.595, 0.816, 0.019],
        [0.723, 0.73, 0.808, 0.023],
        [0.739, 0.767, 0.802, 0.023],
    ]);

    strip(body, graphite, f, wall, 13);

    strip(
        body,
        piano,
        f,
        [
            [0.542, 0.443, 0.819, 0.043],
            [0.556, 0.454, 0.823, 0.041],
            [0.568, 0.594, 0.816, 0.031],
            [0.583, 0.622, 0.806, 0.028],
            [0.594, 0.634, 0.781, 0.019],
        ],
        16,
    );

    const eyebrow = stations(
        [
            [0.486, 0.837, 0.024],
            [0.504, 0.836, 0.029],
            [0.601, 0.83, 0.03],
            [0.731, 0.812, 0.029],
            [0.749, 0.81, 0.026],
            [0.756, 0.803, 0.023],
        ],
        4,
    );

    const spline = (u, d) => eyebrow.map(([y, x, z]) => f(x + u, y, z + d));

    surface(body, black, [
        spline(-0.014, 0.002),
        spline(-0.012, 0.003),
        spline(0.009, 0.002),
        spline(0.013, -0.009),
    ]);

    surface(body, accent, [
        spline(-0.008, 0.002),
        spline(-0.006, 0.007),
        spline(0.005, 0.007),
        spline(0.009, 0.002),
    ]);

    line(body, piano, 0.00191, spline(0.011, 0.002));

    for (let i = 0; i < 4; i++) {
        const u = 0.794 - i * 0.0147;
        const base = 0.55 + 0.0077 * i;

        const curve = stations(
            [
                [0, 0.488 + 0.047 * i, 0.545 + 0.003 * i, 0.045],
                [1, 0.68 + 0.012 * i, base, 0.043],
                [1.24, u - 0.009, base + 0.009, 0.04],
                [1.38, u + 0.008, base + 0.022, 0.036],
                [2, u + 0.009, 0.632, 0.032],
                [2.78, u - 0.001, 0.721, 0.032],
                [2.91, u - 0.004, 0.737, 0.027],
                [3, u - 0.009, 0.742, 0.018],
            ],
            4,
        );

        const ridge = (d, w) =>
            curve.map(([k, x, y, z]) => f(x + w * ease(k - 0.419), y - w * ease(1.603 - k), z + d));

        surface(body, piano, [
            ridge(-0.003, -0.006),
            ridge(0.003, -0.002),
            ridge(0.004, 0.001),
            ridge(0.002, 0.003),
            ridge(-0.003, 0.007),
        ]);

        line(body, gun, 0.00109, ridge(0.004, 0.001), 4);
    }

    // facets below the red blade wrap under the chin to meet the wheel arch
    const corner = stations(
        [
            [0.329, 0.626, 0.886, 0.034, 0.003],
            [0.347, 0.614, 0.889, 0.037, 0.003],
            [0.414, 0.527, 0.891, 0.049, 0.002],
            [0.434, 0.495, 0.891, 0.055, 0.001],
            [0.467, 0.573, 0.875, 0.044, 0.001],
            [0.483, 0.766, 0.86, 0.026, 0.002],
            [0.502, 0.831, 0.857, 0.02, 0.004],
        ],
        3,
    );

    surface(
        body,
        paint,
        corner.map(([y, l, r, d, k]) =>
            steps(21, t => f(mix(l, r, t), y, mix(d, k, t) - 0.0037 * Math.sin(t * Math.PI))),
        ),
    );

    line(
        body,
        piano,
        0.002,
        corner.slice(0, 10).map(([y, l, , d]) => f(l, y, d + 0.0015)),
    );

    strip(
        body,
        c.trim,
        f,
        [
            [0.249, 0.633, 0.843, 0.007],
            [0.267, 0.589, 0.874, 0.012],
            [0.321, 0.595, 0.889, 0.023],
            [0.34, 0.619, 0.887, 0.031],
        ],
        19,
    );
};

export const buildUniFront = (c, materials) => {
    c.guide = [basic(0xe4_f6_fd), basic(0xe4_f6_fd)];
    const accent = standard(0xe9_38_23, 0.22, 0.316, {emissive: 0x49_12_03});
    radiator(c, materials);

    for (const s of [-1, 1]) {
        lighting(c, s, materials);
        vents(c, s, {...materials, accent});
    }
};
