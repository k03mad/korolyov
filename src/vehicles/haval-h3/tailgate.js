import {mix, TAU} from '../../core/planar.js';
import {surface, standard} from '../../engine/geometry/primitives.js';
import {drawVehicleBadge} from '../exterior/badges.js';
import {line, steps, span, strip, outline, stations} from '../exterior/bodywork.js';

// sweep the rounded shoulder of the body-colour pressing into its four shallow facets
const pressing = c => {
    const {body, paint, trim, black} = c;
    const centre = 0.961;

    const rim = (w, h, cutX, cutY, depth) => {
        const row = [];

        for (const dir of [1, -1]) {
            const vertex = (x, y) =>
                row.push([
                    x * dir,
                    centre + dir * y * 0.938,
                    depth - 0.025 * x * x - 0.013 * y * y,
                ]);

            for (const x of span(-w + cutX, w - cutX, 22)) {
                vertex(x, h);
            }

            for (const [x, y] of [
                [0.132, 0.014],
                [0.246, 0.065],
                [0.697, 0.515],
                [0.9, 0.755],
                [0.977, 0.87],
                [1, 1],
            ]) {
                vertex(w - (1 - x) * cutX, h - y * cutY);
            }

            for (const y of span(h - cutY, -h + cutY, 13).slice(1)) {
                vertex(w, y);
            }

            for (const [x, y] of [
                [0.982, 0.892],
                [0.91, 0.735],
                [0.702, 0.473],
                [0.398, 0.176],
                [0.214, 0.062],
                [0.089, 0.013],
            ]) {
                vertex(w - (1 - x) * cutX, -h + y * cutY);
            }
        }

        return [...row, row[0]];
    };

    const rings = [
        [0.561, 0.353, 0.153, 0.108, 1.966],
        [0.559, 0.352, 0.151, 0.105, 2.053],
        [0.546, 0.342, 0.148, 0.104, 2.089],
        [0.519, 0.323, 0.142, 0.094, 2.135],
        [0.513, 0.318, 0.133, 0.093, 2.177],
        [0.509, 0.315, 0.13, 0.091, 2.183],
        [0.501, 0.307, 0.127, 0.089, 2.182],
        [0.49, 0.298, 0.124, 0.088, 2.185],
        [0.478, 0.291, 0.118, 0.083, 2.187],
        [0.412, 0.282, 0.043, 0.039, 2.189],
        [0.404, 0.278, 0.033, 0.031, 2.19],
        [0.342, 0.144, 0.011, 0.015, 2.232],
        [0.337, 0.136, 0.011, 0.012, 2.233],
        [0.326, 0.13, 0.012, 0.014, 2.234],
        [0.216, 0.084, 0.007, 0.008, 2.234],
        [0.108, 0.042, 0.005, 0.006, 2.234],
        [0.044, 0.017, 0.002, 0.003, 2.234],
    ].map(args => rim(...args));

    const flat = rings.at(-1).map(() => [0, centre, 2.234]);
    const shield = surface(body, paint, [...rings, flat]);
    const {position, normal} = shield.geometry.attributes;
    const width = flat.length;
    const sign = Math.sign(normal.getZ(14 * width + 5));

    for (let i = 13 * width; i < normal.count; i++) {
        normal.setXYZ(
            i,
            position.getX(i) * 0.05 * sign,
            (position.getY(i) - centre) * 0.026 * sign,
            sign,
        );
    }

    // same normal either side of the wraparound joint on the top edge
    for (let j = 0; j < 13; j++) {
        const a = width * j,
            b = a + width - 1;

        const x = (normal.getX(a) + normal.getX(b)) * 0.5,
            y = (normal.getY(a) + normal.getY(b)) * 0.5,
            z = (normal.getZ(a) + normal.getZ(b)) * 0.5;

        normal.setXYZ(a, x, y, z);
        normal.setXYZ(b, x, y, z);
    }

    line(body, trim, 0.00214, rings[1]);
    line(body, paint, 0.0021, rings[6]);

    drawVehicleBadge(
        c,
        'HAVAL',
        (x, y, d) => [x, centre + 0.024 + y, 2.235 - 0.025 * x * x + d],
        0.59,
        0.044,
        0.948,
    );

    const eye = (r, d) =>
        steps(18, t => [r * Math.cos(t * TAU), centre - 0.151 + r * Math.sin(t * TAU), 2.225 + d]);

    surface(body, paint, [eye(0.011, 0), eye(0.01, 0.004), eye(0, 0.004)]);
    line(body, trim, 0.001, eye(0.008, 0.003));
    line(body, black, 0.0012, eye(0.004, 0.004));
};

const crossLamps = (c, s, crystal) => {
    const {body, black, rubber, red, led, rear} = c;
    const shoulder = c.ends[1];

    const lens = (u, y, d = 0) => {
        const t = Math.max(0, Math.min(1, (u - 0.736) / 0.158));
        const x = mix(0.733, c.width(y, shoulder), 0.61 * t + 0.39 * Math.sin(t * Math.PI * 0.5));
        const p = rear(s * x, y);
        const a = 1.570796 * t * t;
        p[0] += s * Math.sin(a) * d * 0.738;
        p[2] += Math.cos(a) * d;
        return p;
    };

    const fixture = stations(
        [
            [0.657, 0.743, 0.768, 0.012],
            [0.666, 0.737, 0.847, 0.016],
            [0.684, 0.737, 0.873, 0.023],
            [0.724, 0.737, 0.883, 0.028],
            [0.821, 0.737, 0.889, 0.03],
            [0.984, 0.737, 0.885, 0.03],
            [1.032, 0.737, 0.871, 0.029],
            [1.061, 0.737, 0.84, 0.026],
            [1.094, 0.738, 0.783, 0.021],
            [1.102, 0.742, 0.755, 0.014],
        ],
        4,
    );

    const layers = (scale, d) =>
        fixture.map(([y, u, v, k]) => [
            0.879 + (y - 0.879) * scale,
            u + 0.074 * (1 - scale),
            v - 0.155 * (1 - scale),
            k + d,
        ]);

    const [a, b] = strip(body, black, lens, fixture, 24);

    for (const [path, i] of [
        [a, 1],
        [b, 2],
    ]) {
        surface(body, black, [path, fixture.map(p => lens(p[i], p[0], -0.014))]);
    }

    strip(body, rubber, lens, layers(0.968, 0.006), 24);
    strip(body, crystal, lens, layers(0.935, 0.01), 24);
    const ruby = (u, y, d) => lens(u, y, d - 0.011 * ((y - 0.88) / 0.21) ** 2);

    for (const [y, h] of [
        [0.785, 0.083],
        [0.96, 0.081],
    ]) {
        const lower = y - h,
            upper = y + h;

        const channel = [
            [lower, 0.759, 0.845, 0.045],
            [lower + 0.022, 0.752, 0.857, 0.047],
            [y, 0.75, 0.858, 0.048],
            [upper - 0.02, 0.751, 0.854, 0.047],
            [upper, 0.756, 0.835, 0.045],
        ];

        strip(body, black, ruby, channel);

        for (const dir of [-1, 1]) {
            const cell = [
                [0, 0.755, 0.856, 0.051],
                [0.049, 0.753, 0.854, 0.054],
                [0.068, 0.757, 0.844, 0.053],
                [0.073, 0.769, 0.837, 0.049],
            ];

            const points = cell.map(([v, x, k, d]) => [y + v * dir, x, k, d]);
            strip(body, crystal, ruby, points);

            for (let j = 0; j < 2; j++) {
                const x = 0.768 + j * 0.052;
                const base = (u, v, d) => ruby(x + u, y + dir * v, d);

                strip(
                    body,
                    c.reflectingLens,
                    base,
                    [
                        [0.025, -0.009, 0.017, 0.056],
                        [0.058, -0.009, 0.017, 0.057],
                        [0.068, -0.006, 0.012, 0.055],
                    ],
                    5,
                );

                for (const z of [-0.006, 0.002, 0.01]) {
                    line(
                        body,
                        red,
                        0.0015,
                        [base(z, 0.024, 0.059), base(z - 0.002, 0.063, 0.057)],
                        4,
                    );
                }
            }
        }

        const bar = (vertical, t, d, width) => {
            const x = 0.801;

            return steps(14, stepsAngle => {
                const v = stepsAngle * 2 - 1,
                    w = t * (1 + 0.432 * Math.abs(v) ** 5) * width;

                return ruby(
                    x + (vertical ? w : v * 0.057),
                    y + (vertical ? v * h * 0.914 : w),
                    d - v * v * 0.006,
                );
            });
        };

        for (const axis of [0, 1]) {
            const guide = (t, d) => bar(axis, t, d + axis * 0.0013, axis ? 0.014 : 0.016);

            surface(body, red, [
                guide(-1.36, 0.055),
                guide(-1, 0.064),
                guide(1, 0.064),
                guide(1.36, 0.055),
            ]);

            surface(body, c.reflectingLens, [
                guide(-0.93, 0.066),
                guide(0, 0.068),
                guide(0.93, 0.066),
            ]);

            surface(body, led, [guide(-0.44, 0.07), guide(0, 0.071), guide(0.44, 0.07)]);

            for (const dir of [-1, 1]) {
                line(body, red, 0.00146, guide(dir * 0.76, 0.068));
            }
        }

        line(
            body,
            red,
            0.0028,
            span(0.756, 0.847, 13).map(x => ruby(x, y - 0.07, 0.058)),
        );
    }

    const signal = c.tailSignal[s > 0 ? 1 : 0];

    strip(body, red, lens, [
        [0.866, 0.754, 0.854, 0.069],
        [0.879, 0.753, 0.855, 0.069],
    ]);

    line(
        body,
        signal,
        0.0045,
        span(0.757, 0.853, 14).map(x => lens(x, 0.872, 0.072)),
    );

    line(
        body,
        red,
        0.0037,
        span(0.699, 1.063, 27).map(y => ruby(0.748, y, 0.053)),
    );

    surface(
        body,
        c.optic,
        fixture.map(([y, u, v]) =>
            steps(22, t => {
                const f = Math.sin(t * Math.PI) * Math.max(0, 1 - ((y - 0.877) / 0.22) ** 2);
                return lens(mix(u, v, t), y, 0.055 + 0.031 * f);
            }),
        ),
    );

    line(
        body,
        black,
        0.003,
        fixture.map(([y, u, , d]) => lens(u, y, d + 0.01)),
    );
};

const rearApron = (c, {satin, graphite, darkChrome}) => {
    const {body, black, rubber, trim, rear: b} = c;

    const sill = stations(
        [
            [0.221, -0.668, 0.668, 0.005],
            [0.259, -0.746, 0.746, 0.019],
            [0.31, -0.824, 0.824, 0.022],
            [0.394, -0.853, 0.853, 0.024],
            [0.467, -0.858, 0.858, 0.021],
            [0.492, -0.853, 0.853, 0.019],
            [0.512, -0.838, 0.838, 0.008],
        ],
        3,
    );

    strip(body, graphite, b, sill, 64);

    line(
        body,
        black,
        0.0087,
        span(-0.861, 0.861, 54).map(x => b(x, 0.532 - 0.017 * x * x, 0.013)),
    );

    line(
        body,
        trim,
        0.0049,
        span(-0.81, 0.81, 47).map(x => b(x, 0.544 - 0.016 * x * x, 0.014)),
    );

    line(
        body,
        rubber,
        0.0058,
        span(-0.732, 0.732, 48).map(x => b(x, 0.577, 0.008)),
    );

    strip(
        body,
        rubber,
        b,
        [
            [0.247, -0.511, 0.511, 0.03],
            [0.269, -0.494, 0.494, 0.032],
            [0.405, -0.417, 0.417, 0.031],
            [0.438, -0.376, 0.376, 0.029],
            [0.451, -0.328, 0.328, 0.024],
        ],
        26,
    );

    strip(
        body,
        darkChrome,
        b,
        [
            [0.284, -0.464, 0.464, 0.033],
            [0.311, -0.455, 0.455, 0.034],
            [0.395, -0.402, 0.402, 0.034],
            [0.421, -0.378, 0.378, 0.033],
            [0.434, -0.32, 0.32, 0.029],
        ],
        31,
    );

    line(
        body,
        satin,
        0.0021,
        span(-0.457, 0.457, 26).map(x => b(x, 0.285, 0.035)),
    );

    strip(
        body,
        trim,
        b,
        [
            [0.229, -0.538, 0.538, 0.019],
            [0.263, -0.53, 0.53, 0.031],
            [0.276, -0.486, 0.486, 0.039],
        ],
        21,
    );

    strip(
        body,
        c.reflectingLens,
        b,
        [
            [0.239, -0.111, 0.111, 0.032],
            [0.247, -0.126, 0.126, 0.041],
            [0.258, -0.127, 0.127, 0.04],
        ],
        13,
    );

    strip(
        body,
        rubber,
        b,
        [
            [0.566, -0.074, 0.074, 0.019],
            [0.586, -0.072, 0.072, 0.014],
        ],
        8,
    );

    for (const s of [-1, 1]) {
        const rear = (x, y, d = 0) => b(x * s, y, d);

        const panel = (x, y, d = 0) =>
            rear(x, y, d + 0.02 * Math.max(0, 1 - Math.abs(x - 0.729) * 8.71));

        strip(
            body,
            graphite,
            panel,
            [
                [0.25, 0.573, 0.653, 0.03],
                [0.277, 0.579, 0.792, 0.027],
                [0.353, 0.599, 0.842, 0.027],
                [0.482, 0.608, 0.852, 0.026],
                [0.508, 0.621, 0.851, 0.021],
            ],
            28,
        );

        outline(
            body,
            trim,
            panel,
            [
                [0.568, 0.252, 0.03],
                [0.593, 0.376, 0.029],
                [0.606, 0.507, 0.024],
            ],
            0.0033,
        );

        outline(
            body,
            black,
            panel,
            [
                [0.696, 0.269, 0.03],
                [0.715, 0.335, 0.027],
                [0.764, 0.338, 0.028],
                [0.848, 0.35, 0.027],
            ],
            0.0028,
        );

        strip(body, black, panel, [
            [0.333, 0.783, 0.841, 0.03],
            [0.351, 0.786, 0.846, 0.032],
            [0.487, 0.79, 0.85, 0.033],
            [0.501, 0.791, 0.846, 0.027],
        ]);

        strip(body, c.reflectingLens, panel, [
            [0.347, 0.79, 0.836, 0.034],
            [0.37, 0.793, 0.84, 0.036],
            [0.445, 0.794, 0.842, 0.036],
            [0.456, 0.794, 0.841, 0.035],
        ]);

        strip(body, c.whiteLens, panel, [
            [0.459, 0.795, 0.84, 0.036],
            [0.491, 0.796, 0.839, 0.034],
        ]);

        line(
            body,
            trim,
            0.002,
            span(0.786, 0.845, 9).map(x => panel(x, 0.457, 0.037)),
        );

        const circle = (r, d) =>
            steps(18, t => panel(0.666 + r * Math.cos(t * TAU), 0.442 + r * Math.sin(t * TAU), d));

        surface(body, trim, [circle(0.012, 0.029), circle(0.01, 0.031), circle(0, 0.031)]);
        line(body, satin, 0.0013, circle(0.009, 0.031));

        if (s > 0) {
            line(
                body,
                trim,
                0.0016,
                steps(24, t =>
                    rear(
                        0.498 + 0.034 * Math.cos(t * TAU),
                        0.425 + 0.034 * Math.sin(t * TAU),
                        0.025,
                    ),
                ),
            );
        }
    }
};

export const buildH3Tailgate = (c, alloys) => {
    const {body, rear: b, black, paint} = c;
    const crystal = standard(0x57_10_19, 0.512, 0.163, {emissive: 0x0d_00_01});
    pressing(c);
    rearApron(c, alloys);

    for (const s of [-1, 1]) {
        const rear = (x, y, d = 0) => b(x * s, y, d);
        crossLamps(c, s, crystal);

        line(
            body,
            black,
            0.00279,
            steps(42, t => rear(0.716 + 0.014 * Math.sin(Math.PI * t), 0.588 + t * 0.548, 0.004)),
        );

        strip(
            body,
            paint,
            rear,
            [
                [0.595, 0.508, 0.711, 0.002],
                [0.608, 0.52, 0.716, 0.005],
                [0.636, 0.551, 0.718, 0.006],
                [0.655, 0.584, 0.719, 0.003],
                [0.658, 0.631, 0.722, 0.0015],
            ],
            14,
        );

        drawVehicleBadge(
            c,
            s < 0 ? 'H3' : '4WD',
            (x, y, d) => b(x + s * 0.636, 0.708 + y, d + 0.005),
            s < 0 ? 0.069 : 0.097,
            s < 0 ? 0.027 : 0.025,
            0.158,
            false,
            s < 0 ? 0 : 0.26,
        );
    }
};
