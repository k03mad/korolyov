import * as T from 'three';

import {mix, TAU, clamp} from '../../core/planar.js';
import {
    box,
    surface,
    mesh,
    decal,
    createCanvasTexture,
    standard,
} from '../../engine/geometry/primitives.js';
import {buildUniFront} from '../changan-uni-s/front.js';
import {buildUniRear} from '../changan-uni-s/rear.js';
import {buildH3Tailgate} from '../haval-h3/tailgate.js';

import {drawVehicleBadge} from './badges.js';
import {steps, span, line, outline, strip, stations} from './bodywork.js';
import {buildProjectors, buildTailLights} from './headlights.js';

export const licensePlates = ['А 003 АА', 'А 007 АА'];

const registration = (ctx, label, w, h, ink) => {
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 12);
    ctx.stroke();
    ctx.fillRect(565, 0, 5, h);
    ctx.lineJoin = 'round';

    // lettering with narrow uprights, a shared baseline and smaller series letters
    const glyphs = {
        'А': 'M0 98 L27 4 L34 4 L61 98 M10 68 H51',
        '0': 'M22 0 H39 Q58 0 58 21 V77 Q58 98 39 98 H22 Q3 98 3 77 V21 Q3 0 22 0 Z',
        '3': 'M3 19 Q4 0 23 0 H39 Q58 0 58 18 V30 Q58 47 39 47 H24 H39 Q58 47 58 66 V78 Q58 98 39 98 H23 Q3 98 3 78',
        '7': 'M2 14 V0 H59 L17 98',
    };

    const letter = (t, x, y, width, height) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(width / 61, height / 98);
        ctx.lineWidth = t === 'А' ? 14 : 15;
        ctx.stroke(new Path2D(glyphs[t]));
        ctx.restore();
    };

    const digits = label.slice(2, 5);
    letter('А', 31, 46, 57, 73);

    for (let i = 0; i < 3; i++) {
        letter(digits[i], 121 + 92 * i, 24, 64, 95);
        letter('7', 589 + 56 * i, 21, 42, 58);
    }

    letter('А', 398, 46, 57, 73);
    letter('А', 478, 46, 57, 73);
    ctx.font = 'bold 41px Arial';
    ctx.fillText('RUS', 626, 114, 80);

    for (const [i, col] of ['#fff', '#1653b0', '#df3024'].entries()) {
        ctx.fillStyle = col;
        ctx.fillRect(676, 97 + i * 10, 66, 10);
    }

    ctx.lineWidth = 2;
    ctx.strokeRect(676, 97, 66, 30);
};

const textMap = (label, color, background, plate = false) =>
    createCanvasTexture(768, 144, (ctx, w, h) => {
        if (background) {
            ctx.fillStyle = background;
            ctx.fillRect(0, 0, w, h);
        }

        ctx.fillStyle = color;
        ctx.font = '900 110px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (plate) {
            registration(ctx, label, w, h, color);
        } else {
            ctx.strokeStyle = 'rgba(15,18,22,.95)';
            ctx.lineWidth = 8;
            ctx.font = '900 106px Arial';
            ctx.strokeText(label, w / 2, h * 0.54, w - 20);
            ctx.fillText(label, w / 2, h * 0.54, w - 20);
        }
    });

const badge = (c, y, front, r) => {
    const {body, metal, black, lens} = c;
    const p = front ? c.front : c.rear;
    const sign = front ? -1 : 1;
    const face = p(0, y)[2] + sign * (front ? 0.052 : 0.025);

    const ring = (k, d) =>
        steps(44, t => {
            const a = TAU * t,
                co = Math.cos(a),
                si = Math.sin(a);

            const x = r * k * Math.sign(co) * Math.abs(co) ** 0.728;

            return [
                x,
                y + r * k * 0.914 * Math.sign(si) * Math.abs(si) ** 0.744,
                face + sign * (d - 0.002 * co * co),
            ];
        });

    const frame = (m, ...levels) =>
        surface(
            body,
            m,
            levels.map(([k, d]) => ring(k, d)),
        );

    frame(
        black,
        [1.077, -0.044],
        [1.086, -0.007],
        [1.027, -0.002],
        [0.814, -0.006],
        [0.45, -0.005],
        [0, -0.004],
    );

    frame(
        metal,
        [1.026, -0.006],
        [1.032, -0.002],
        [1.006, 0.002],
        [0.951, 0.004],
        [0.921, 0.003],
        [0.904, 0.001],
        [0.906, -0.006],
    );

    frame(lens, [0.909, 0.001], [0.881, 0.0005], [0.847, 0.001]);
    frame(metal, [0.854, 0.001], [0.82, 0.0016], [0.799, 0.0007], [0.801, -0.006]);

    const cut = (s, rows, d = 0) =>
        rows.map(([u, v, k]) => [s * u * r, y + v * r, face + sign * (k * 0.001 + d)]);

    for (const s of [-1, 1]) {
        const a = cut(s, [
            [0.549, 0.568, -0.3],
            [0.568, 0.29, 0.83],
            [0.4, -0.14, 1.3],
            [0.108, -0.673, -1.7],
            [0, -0.746, -1.8],
        ]);

        const edge = cut(s, [
            [0.537, 0.58, 0.7],
            [0.375, 0.278, 3.8],
            [0.226, 0.016, 5.3],
            [0.024, -0.437, 5.8],
            [0, -0.718, 0.9],
        ]);

        const b = cut(s, [
            [0.497, 0.55, -1.2],
            [0.163, 0.165, 1.4],
            [0, -0.037, 1.6],
            [0, -0.443, 5.5],
            [0, -0.733, 0.1],
        ]);

        surface(body, metal, [a, edge, b]);
        surface(body, lens, [a, a.map(([x, v]) => [x, v, face - 0.004 * sign])]);
        line(body, metal, 0.00121, edge, 5);
    }
};

// the centre of the grille sits behind the rolled edge of the bonnet
const crossbars = (c, {satin, graphite, darkChrome}) => {
    const {body, front: f, trim, black, rubber, metal, lens} = c;

    const grid = stations(
        [
            [0.657, -0.549, 0.549, 0.005],
            [0.664, -0.767, 0.767, 0.01],
            [0.695, -0.839, 0.839, 0.016],
            [0.762, -0.868, 0.868, 0.019],
            [0.856, -0.879, 0.879, 0.018],
            [0.974, -0.857, 0.857, 0.013],
            [1, -0.833, 0.833, 0.009],
        ],
        4,
    );

    const pane = (x, y, d) => {
        const z = clamp((Math.abs(x) - 0.572) / 0.228, 0, 1);
        return f(x, y + z * (y > 0.87 ? 0.023 : 0.007), d);
    };

    strip(
        body,
        trim,
        pane,
        grid.map(([y, l, r, d]) => [0.837 + (y - 0.837) * 1.054, l - 0.008, r + 0.008, d - 0.001]),
        66,
    );

    strip(body, black, pane, grid, 66);

    strip(
        body,
        trim,
        pane,
        [
            [0.655, -0.564, 0.564, 0.013],
            [0.672, -0.844, 0.844, 0.017],
            [0.702, -0.847, 0.847, 0.027],
            [0.71, -0.802, 0.802, 0.024],
        ],
        54,
    );

    line(
        body,
        graphite,
        0.0032,
        span(-0.819, 0.819, 50).map(x => pane(x, 0.697, 0.025)),
    );

    strip(
        body,
        black,
        pane,
        [
            [0.96, -0.603, 0.603, 0.023],
            [0.99, -0.834, 0.834, 0.025],
            [1.012, -0.816, 0.816, 0.013],
            [1.014, -0.774, 0.774, 0.003],
        ],
        62,
    );

    line(
        body,
        rubber,
        0.0036,
        span(-0.811, 0.811, 50).map(x => pane(x, 1.012, 0.013)),
    );

    // the vane end caps slope into the outer light bezels
    for (const z of [0.709, 0.846]) {
        for (let i = 0; i < 7; i++) {
            const y = z + 0.008 + 0.017 * i;

            strip(
                body,
                rubber,
                f,
                [
                    [y, -0.601, 0.601, 0.015],
                    [y + 0.008, -0.601, 0.601, 0.022],
                    [y + 0.012, -0.601, 0.601, 0.017],
                ],
                23,
            );
        }

        strip(
            body,
            trim,
            f,
            [
                [z + 0.034, -0.621, 0.621, 0.022],
                [z + 0.041, -0.601, 0.601, 0.039],
                [z + 0.069, -0.591, 0.591, 0.039],
                [z + 0.076, -0.625, 0.625, 0.021],
            ],
            40,
        );

        strip(
            body,
            graphite,
            f,
            [
                [z + 0.047, -0.599, 0.599, 0.04],
                [z + 0.058, -0.6, 0.6, 0.043],
                [z + 0.065, -0.607, 0.607, 0.04],
            ],
            32,
        );

        line(
            body,
            black,
            0.003,
            span(-0.598, 0.598, 29).map(x => f(x, z + 0.049, 0.043)),
        );
    }

    for (const y of [0.7, 0.828, 0.971]) {
        strip(
            body,
            black,
            f,
            [
                [y - 0.01, -0.614, 0.614, 0.016],
                [y - 0.007, -0.591, 0.591, 0.05],
                [y + 0.006, -0.593, 0.593, 0.052],
                [y + 0.012, -0.608, 0.608, 0.02],
            ],
            32,
        );

        line(
            body,
            trim,
            0.0027,
            span(-0.591, 0.591, 33).map(x => f(x, y + 0.008, 0.051)),
        );
    }

    for (let j = 0; j < 8; j++) {
        const x = (j - 3.5) * 0.155;

        for (const y of [0.714, 0.852]) {
            if (y > 0.8 && Math.abs(x) < 0.16) {
                continue;
            }

            const blade = [
                [-0.009, 0.013, 0.024],
                [0.007, 0.019, 0.042],
                [0.021, 0.02, 0.055],
                [0.033, 0.02, 0.058],
                [0.084, 0.019, 0.059],
                [0.099, 0.018, 0.056],
                [0.108, 0.014, 0.042],
                [0.116, 0.013, 0.025],
            ];

            const fin = (q, d) => blade.map(([dy, r, a]) => f(x + q * r, y + dy, d + a));

            surface(body, darkChrome, [
                fin(-1, -0.027),
                fin(-1, -0.009),
                fin(-0.9, -0.002),
                fin(0.9, -0.002),
                fin(1, -0.009),
                fin(1, -0.027),
            ]);

            surface(body, metal, [
                fin(-0.84, -0.001),
                fin(-0.71, 0.002),
                fin(0, 0.0036),
                fin(0.71, 0.002),
                fin(0.84, -0.001),
            ]);

            for (const [dy, d] of [
                [0.031, 0.062],
                [0.074, 0.063],
            ]) {
                line(body, satin, 0.00097, [f(x - 0.014, y + dy, d), f(x + 0.014, y + dy, d)]);
            }
        }
    }

    box(body, darkChrome, 0, 0.898, -2.208, 0.338, 0.081, 0.026, 0.008);
    box(body, black, 0, 0.898, -2.221, 0.326, 0.071, 0.006, 0.003);

    drawVehicleBadge(
        c,
        'HAVAL',
        (x, y, d) => [x, y + 0.898, -2.225 - d],
        0.297,
        0.036,
        0.089,
        true,
        0.092,
    );

    box(body, trim, 0, 0.797, -2.207, 0.056, 0.055, 0.038, 0.007);

    for (const [m, r, d] of [
        [black, 0.018, -2.227],
        [lens, 0.013, -2.23],
        [darkChrome, 0.008, -2.233],
    ]) {
        mesh(body, new T.CylinderGeometry(r, r, 0.004, 16), m, 0, 0.797, d).rotation.x =
            Math.PI / 2;
    }

    // opening between grille and impact beam
    strip(
        body,
        black,
        f,
        [
            [0.622, -0.518, 0.518, 0.009],
            [0.631, -0.548, 0.548, 0.02],
            [0.666, -0.581, 0.581, 0.027],
            [0.679, -0.555, 0.555, 0.008],
        ],
        32,
    );

    for (const x of span(-0.39, 0.39, 4)) {
        line(body, trim, 0.006, [f(x, 0.626, 0.024), f(x, 0.671, 0.028)]);
    }

    for (const y of [0.638, 0.654]) {
        line(
            body,
            rubber,
            0.002,
            span(-0.536, 0.536, 22).map(x => f(x, y, 0.023)),
        );
    }
};

const fourBeams = (c, s, {satin, darkChrome}) => {
    const {body, front: f, black, trim, metal, optic, light} = c;

    const centre = 0.727,
        mid = 0.839;

    const lens = (u, v, d) => {
        // the housing wraps the corner while the optical axes stay parallel
        const x = centre + u,
            y = mid + v;

        const z = f(x, y)[2];
        const flat = f(centre, y)[2] + u * 0.24;
        return [s * x, y, mix(z, flat, 0.72) - d];
    };

    const circle = (r, d) => steps(48, t => lens(r * Math.cos(t * TAU), r * Math.sin(t * TAU), d));
    const seal = circle(0.128, 0.032);

    surface(body, trim, [
        seal,
        steps(48, t =>
            f(s * (centre + 0.134 * Math.cos(t * TAU)), mid + 0.134 * Math.sin(t * TAU), 0.017),
        ),
    ]);

    surface(body, darkChrome, [
        seal,
        circle(0.123, 0.038),
        circle(0.12, 0.046),
        circle(0.115, 0.046),
        circle(0.109, 0.033),
        circle(0.102, 0.024),
    ]);

    surface(body, black, [
        circle(0.106, 0.025),
        circle(0.098, 0.02),
        circle(0.042, 0.023),
        circle(0, 0.024),
    ]);

    line(body, black, 0.0031, circle(0.124, 0.041));
    line(body, satin, 0.0011, circle(0.12, 0.046));

    for (const v of [-1, 1]) {
        for (const u of [-1, 1]) {
            const px = u * 0.051,
                py = v * 0.047;

            const lamp = (r, d, roundness = 0.448) =>
                steps(17, t => {
                    const a = t * TAU,
                        b = Math.cos(a),
                        q = Math.sin(a);

                    const x = Math.sign(b) * Math.abs(b) ** roundness,
                        y = Math.sign(q) * Math.abs(q) ** roundness;

                    const taper = 1 - 0.19 * Math.max(0, y * v) * Math.max(0, x * u);
                    return lens(px + r * x * taper, py + 0.738 * r * y * taper, d);
                });

            surface(body, trim, [
                lamp(0.043, 0.02),
                lamp(0.042, 0.027),
                lamp(0.038, 0.031),
                lamp(0.032, 0.026),
            ]);

            surface(body, darkChrome, [
                lamp(0.035, 0.026),
                lamp(0.032, 0.036),
                lamp(0.03, 0.033),
                lamp(0.022, 0.031),
            ]);

            line(body, metal, 0.00088, lamp(0.031, 0.035));
            c.projector((r, d) => lamp(0.0297 * r, d, 0.565 + r * 0.014), 0.035, 0.0104);

            for (let j = 0; j < 4; j++) {
                const x = px + (j - 1.5) * 0.012;

                line(
                    body,
                    satin,
                    0.0013,
                    [lens(x, py - 0.024 * v, 0.034), lens(x + 0.007 * u, py - 0.031 * v, 0.036)],
                    4,
                );
            }
        }
    }

    // two crossed light guides share one bevel in the centre
    for (const axis of [0, 1]) {
        const beam = (u, v, d) => lens(axis ? v : u, axis ? u : v, d + (axis ? 0.002 : 0));

        const path = (w, d) =>
            steps(16, t => {
                const stepsSpan = t * 2 - 1;

                return beam(
                    stepsSpan * 0.114,
                    w * (0.9 + 0.225 * stepsSpan ** 2),
                    d - 0.01 * stepsSpan ** 2,
                );
            });

        surface(body, trim, [
            path(-0.014, 0.034),
            path(-0.013, 0.051),
            path(0.013, 0.051),
            path(0.014, 0.034),
        ]);

        surface(body, metal, [
            path(-0.012, 0.05),
            path(-0.008, 0.057),
            path(0.008, 0.057),
            path(0.012, 0.05),
        ]);

        surface(body, light, [path(-0.006, 0.058), path(0.006, 0.058)]);

        for (const dir of [-1, 1]) {
            line(body, darkChrome, 0.00091, path(0.01 * dir, 0.054));

            for (let j = 0; j < 12; j++) {
                const fourBeamsSpan = dir * (0.017 + j * 0.0079);
                const d = 0.058 - 0.01 * (fourBeamsSpan / 0.114) ** 2;

                line(
                    body,
                    metal,
                    0.00055,
                    [beam(fourBeamsSpan, -0.006, d), beam(fourBeamsSpan, 0.006, d)],
                    4,
                );
            }
        }
    }

    for (const dir of [-1, 1]) {
        line(
            body,
            satin,
            0.0012,
            steps(18, t => lens(0.009 * dir, 0.108 * (t * 2 - 1), 0.061 - 0.01 * (t * 2 - 1) ** 2)),
        );
    }

    line(
        body,
        c.signal[s > 0 ? 1 : 0],
        0.0042,
        steps(24, t =>
            lens(0.114 * Math.cos((t - 0.5) * 2.2), 0.114 * Math.sin((t - 0.5) * 2.2), 0.048),
        ),
    );

    surface(
        body,
        optic,
        steps(8, k => circle(0.119 * (1 - k), 0.048 + 0.025 * Math.sin(k * 1.571))),
    );
};

const impactBeam = (c, {satin, graphite, darkChrome}) => {
    const {body, front: f, black, trim, metal, rubber} = c;

    const apron = stations(
        [
            [0.241, -0.699, 0.699, 0.006],
            [0.299, -0.793, 0.793, 0.02],
            [0.384, -0.851, 0.851, 0.029],
            [0.494, -0.862, 0.862, 0.031],
            [0.59, -0.868, 0.868, 0.024],
            [0.613, -0.856, 0.856, 0.022],
            [0.63, -0.788, 0.788, 0.012],
        ],
        3,
    );

    strip(body, graphite, f, apron, 64);

    strip(
        body,
        black,
        f,
        [
            [0.302, -0.604, 0.604, 0.03],
            [0.372, -0.551, 0.551, 0.033],
            [0.387, -0.523, 0.523, 0.034],
            [0.396, -0.47, 0.47, 0.032],
        ],
        32,
    );

    for (const y of span(0.326, 0.382, 5)) {
        line(
            body,
            trim,
            0.0025,
            span(-0.536, 0.536, 25).map(x => f(x, y, 0.035)),
            5,
        );
    }

    for (const x of [-0.38, -0.217, 0, 0.217, 0.38]) {
        line(body, rubber, 0.006, [f(x, 0.312, 0.04), f(x, 0.393, 0.039)]);
    }

    const guard = (x, y, d) => {
        // three shallow stampings pressed into the skid plate
        const u = Math.abs(x - 0.36 * Math.round(x / 0.36));
        const dx = Math.min(1, Math.max(0, (0.101 - u + 0.32 * (y - 0.264)) / 0.024));
        const dy = Math.min(1, Math.max(0, Math.min(y - 0.217, 0.296 - y) * 41));
        return f(x, y, d - 0.019 * dx * dy);
    };

    const sill = [
        [0.213, -0.588, 0.588, 0.019],
        [0.221, -0.595, 0.595, 0.033],
        [0.233, -0.591, 0.591, 0.039],
        [0.252, -0.584, 0.584, 0.043],
        [0.275, -0.579, 0.579, 0.045],
        [0.292, -0.574, 0.574, 0.045],
        [0.302, -0.568, 0.568, 0.046],
        [0.313, -0.565, 0.565, 0.044],
        [0.321, -0.555, 0.555, 0.035],
    ];

    strip(body, metal, guard, sill, 120);

    line(
        body,
        darkChrome,
        0.0034,
        span(-0.569, 0.569, 47).map(x => guard(x, 0.301, 0.046)),
    );

    strip(
        body,
        rubber,
        f,
        [
            [0.524, -0.422, 0.422, 0.04],
            [0.529, -0.492, 0.492, 0.04],
            [0.565, -0.537, 0.537, 0.033],
            [0.571, -0.531, 0.531, 0.035],
        ],
        27,
    );

    for (const x of span(-0.394, 0.394, 4)) {
        line(body, trim, 0.004, [f(x, 0.529, 0.042), f(x, 0.566, 0.038)]);
    }

    line(
        body,
        black,
        0.0065,
        span(-0.849, 0.849, 60).map(x => f(x, 0.562 + 0.046 * (x / 0.85) ** 4, 0.031)),
    );

    const tow = steps(24, t =>
        f(0.542 + 0.034 * Math.cos(t * TAU), 0.484 + 0.034 * Math.sin(t * TAU), 0.032),
    );

    line(body, trim, 0.00184, tow);

    for (const dir of [-1, 1]) {
        const front = (x, y, d) => f(x * dir, y, d);

        const panel = stations(
            [
                [0.311, 0.689, 0.72, 0.034],
                [0.379, 0.681, 0.845, 0.037],
                [0.486, 0.679, 0.851, 0.038],
                [0.56, 0.683, 0.842, 0.037],
                [0.565, 0.717, 0.811, 0.034],
            ],
            3,
        );

        const pad = (x, y, d) => front(x, y, d + (0.017 * Math.max(0, 0.837 - x)) / 0.163);
        strip(body, rubber, front, panel, 15);

        strip(
            body,
            graphite,
            pad,
            panel.map(([y, a, b, d]) => [
                0.47 + (y - 0.47) * 0.953,
                a + 0.003,
                b - 0.004,
                d + 0.003,
            ]),
            15,
        );

        strip(
            body,
            trim,
            pad,
            [
                [0.39, 0.678, 0.825, 0.039],
                [0.404, 0.674, 0.828, 0.042],
                [0.532, 0.678, 0.829, 0.042],
                [0.545, 0.714, 0.821, 0.04],
            ],
            13,
        );

        for (const y of [0.435, 0.49]) {
            strip(
                body,
                graphite,
                pad,
                [
                    [y - 0.011, 0.8, 0.844, 0.046],
                    [y + 0.008, 0.8, 0.844, 0.045],
                    [y + 0.017, 0.796, 0.844, 0.043],
                ],
                5,
            );

            line(
                body,
                satin,
                0.0021,
                span(0.8, 0.838, 5).map(x => pad(x, y - 0.009, 0.048)),
                5,
            );
        }

        const cut = [
            [0.653, 0.252, 0.023],
            [0.673, 0.318, 0.041],
            [0.68, 0.383, 0.059],
            [0.699, 0.386, 0.057],
            [0.775, 0.399, 0.052],
            [0.831, 0.415, 0.046],
            [0.842, 0.424, 0.044],
            [0.845, 0.55, 0.039],
            [0.838, 0.566, 0.039],
            [0.762, 0.573, 0.035],
            [0.624, 0.579, 0.031],
        ];

        outline(body, black, front, cut, 0.0042);

        for (const [x, y, d] of [
            [0.752, 0.375, 0.047],
            [0.372, 0.472, 0.033],
        ]) {
            const ring = (r, k) =>
                steps(14, t => front(x + r * Math.cos(TAU * t), y + r * Math.sin(TAU * t), d + k));

            surface(body, trim, [ring(0.012, 0), ring(0.011, 0.001), ring(0, 0.001)]);
            line(body, satin, 0.0011, ring(0.008, 0.002), 4);
        }
    }
};

const haval = c => {
    const satin = standard(0x76_7a_80, 0.63, 0.36);
    const graphite = standard(0x40_45_47, 0.36, 0.33);
    const darkChrome = standard(0x57_61_6a, 0.87, 0.209);
    const alloys = {satin, graphite, darkChrome};
    crossbars(c, alloys);
    fourBeams(c, 1, alloys);
    fourBeams(c, -1, alloys);
    impactBeam(c, alloys);
    buildH3Tailgate(c, alloys);
};

export const buildExteriorFittings = c => {
    const {h, body, black, rubber, front: f, rear: b} = c;
    buildProjectors(c);
    buildTailLights(c);

    c.optic = standard(0x84_95_9a, 0.711, 0.064, {
        transparent: true,
        opacity: 0.182,
        depthWrite: false,
        envMapIntensity: 1.923,
        forceSinglePass: true,
    });

    const map = textMap(licensePlates[Number(h)], '#080b10', '#fafbf9', true);
    map.anisotropy = 8;

    for (const isFront of [false, true]) {
        let y;

        if (isFront) {
            y = h ? 0.479 : 0.558;
        } else {
            y = h ? 0.348 : 0.928;
        }

        let depthOffset;

        if (isFront) {
            depthOffset = h ? 0.045 : 0.063;
        } else {
            depthOffset = h ? 0.052 : 0.05;
        }

        const z = (isFront ? f : b)(0, y, depthOffset)[2];
        const s = isFront ? -1 : 1;

        if (!h) {
            // follow the curved grille and the stamped recess behind the flat plate frame
            const skin = isFront ? f : b;

            const cross = (u, d) =>
                span(-0.276, 0.276, 18).map(x => {
                    const level = y + 0.065 * u;
                    return [x, level, mix(skin(x, level, -0.002)[2], z - s * 0.014, d)];
                });

            for (const edge of [-1, 1]) {
                surface(body, black, [cross(edge, 0), cross(edge, 1)]);
            }

            for (const side of [0, 18]) {
                surface(
                    body,
                    black,
                    [0, 1].map(d => [-1, 0, 1].map(u => cross(u, d)[side])),
                );
            }
        }

        box(body, black, 0, y, z - s * 0.016, 0.56, 0.14, 0.037, 0.016);
        const plate = decal(body, map, 0, y, z + s * 0.006, 0.52, 0.112, isFront ? Math.PI : 0);
        plate.material.transparent = false;
        plate.material.depthWrite = true;
        (c.plates ??= []).push(plate.material);

        for (const dir of [-1, 1]) {
            box(body, rubber, 0.245 * dir, y + 0.034, z + s * 0.007, 0.006, 0.006, 0.003);

            if (!isFront) {
                box(body, c.light, 0.175 * dir, y + 0.066, z - 0.003, 0.052, 0.007, 0.015);
            }
        }

        if (!isFront) {
            box(body, black, 0, y + 0.078, z - 0.012, 0.067, 0.028, 0.034, 0.011);

            mesh(
                body,
                new T.CylinderGeometry(0.009, 0.009, 0.009, 14),
                c.lens,
                0,
                y + 0.075,
                z + 0.007,
            ).rotation.x = Math.PI * 0.5;
        }
    }

    if (h) {
        haval(c);
    } else {
        const materials = {
            gun: standard(0x3f_44_4c, 0.56, 0.248),
            polish: standard(0x9c_a1_aa, 0.853, 0.147, {envMapIntensity: 1.381}),
            graphite: standard(0x28_2e_36, 0.592, 0.19),
            piano: standard(0x08_0a_0d, 0.23, 0.157, {envMapIntensity: 0.755}),
        };

        buildUniFront(c, materials);
        buildUniRear(c, materials);
        badge(c, 0.834, true, 0.068);
        badge(c, 1.146, false, 0.068);
    }
};
