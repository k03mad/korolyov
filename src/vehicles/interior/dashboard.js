import * as T from 'three';

import {TAU, clamp} from '../../core/planar.js';
import {
    basic,
    mesh,
    standard,
    box,
    surface,
    createCanvasTexture,
    mergeMeshes,
} from '../../engine/geometry/primitives.js';
import {steps, span, line, stations} from '../exterior/bodywork.js';

import {buildConsoleTrim} from './console-trim.js';
import {textile, stitched} from './fabrics.js';

const round = (a, k) => Math.sign(a) * Math.abs(a) ** k;
const along = (u, fn) => steps(u, t => fn(Math.cos(t * TAU), Math.sin(t * TAU)));

const label = (g, map, x, y, z, width, height) =>
    mesh(
        g,
        new T.PlaneGeometry(width, height),
        basic(0xff_ff_ff, {map, transparent: true, alphaTest: 0.087}),
        x,
        y,
        z,
    );

const display = (g, map, x, y, z, width, height) =>
    mesh(g, new T.PlaneGeometry(width, height), basic(0xff_ff_ff, {map}), x, y, z);

const upperPad = ({h3: h, interior: g, leather, black, shiny, silver, base: addBox}, p) => {
    const level = h ? -0.189 : -0.187;

    const sill = (x, y, z) => {
        const u = x - 0.31;
        const a = u * u;
        const lens = Math.exp(-((x + 0.015) ** 2) / 0.051);
        return [x, level + y - 0.028 * a + (h ? 0.019 : -0.033) * lens, z - 0.078 * a];
    };

    const course = (y, z) => span(-0.462, 1.121, 72).map(x => sill(x, y, z));

    const profile = [
        [-0.133, -1.185],
        [-0.061, -1.124],
        [-0.018, -1.069],
        [0.011, -1.011],
        [0.015, -0.89],
        [0.011, -0.817],
        [0.007, -0.791],
        [0, -0.771],
        [-0.014, -0.759],
        [-0.027, -0.755],
        [-0.06, -0.751],
        [-0.109, -0.757],
    ];

    const rows = profile.map(([y, z]) => course(y, z));
    surface(g, h ? p.lid : leather, rows);
    line(g, p.dark, 0.0023, course(0.015, -0.86));
    line(g, p.stitch, 0.00094, course(0.015, -0.854));
    line(g, p.stitch, 0.00084, course(0.014, -0.849));

    for (const s of [-1, 1]) {
        const x = 0.322 + 0.626 * s;
        const at = (u, v, t) => sill(x + u, 0.017 + t, -0.934 + v);

        const ring = (r, k) =>
            along(38, (u, v) =>
                at(0.049 * r * round(u, 0.583) - 0.029 * s * v * r, 0.061 * r * round(v, 0.584), k),
            );

        surface(g, black, [
            ring(1.13, -0.014),
            ring(1.098, 0.004),
            ring(1, 0.007),
            ring(0.92, 0.003),
            ring(0.75, 0.003),
            ring(0.26, 0.003),
            ring(0, 0.003),
        ]);

        line(g, shiny, 0.002, ring(1, 0.006));

        for (const t of [-2, -1, 0, 1, 2]) {
            const z = t * 0.0199;
            const d = 0.037 - 0.0035 * Math.abs(t);

            line(g, p.dark, 0.004, [
                at(-d - 0.655 * s * z, z, 0.006),
                at(d - 0.428 * s * z, z, 0.006),
            ]);

            line(g, silver, 0.00072, [
                at(-d - 0.655 * s * z, z, 0.009),
                at(d - 0.428 * s * z, z, 0.009),
            ]);
        }

        const airway = span(0.036, 0.608, 24).map(u =>
            sill(0.322 + s * u, 0.011, -1.018 + 0.12 * u * u),
        );

        line(g, black, 0.012, airway, 8);

        for (const row of airway) {
            addBox(p.dark, row[0], row[1] + 0.01, row[2], 0.004, 0.003, 0.016, 0.001);
        }
    }

    // an inset tweeter and light sensor sit above the central screen
    const contour = along(52, (a, b) =>
        sill(0.349 + 0.148 * round(a, 0.59), 0.022, -0.952 + 0.068 * round(b, 0.637)),
    );

    surface(g, p.dark, [contour.map(([x, y, z]) => [x, y - 0.023, z]), contour]);
    line(g, black, 0.0023, contour);

    surface(
        g,
        p.speaker,
        span(-0.057, 0.057, 19).map(z =>
            span(-0.13, 0.13, 30).map(x => sill(0.349 + x, 0.022, -0.952 + z)),
        ),
    );

    addBox(black, 0.349, -0.173, -0.956, 0.299, 0.023, 0.139, 0.011);
    addBox(shiny, 0.318, -0.176, -1.032, 0.032, 0.018, 0.027, 0.008);
    const bridge = h ? -0.306 : -0.341;

    surface(g, leather, [
        course(-0.104, -0.75),
        course(-0.12, -0.726),
        course(-0.138, -0.719),
        course(-0.156, -0.733),
        course(-0.228, -0.735),
        course(-0.259, -0.754),
        course(-0.344, -0.834),
    ]);

    addBox(p.dark, 0.319, -0.565, -0.866, 1.59, 0.396, 0.226, 0.069);

    // separate glove box perimeter, pull and lower moulding
    const glove = along(46, (a, b) => [
        0.804 + 0.274 * round(a, 0.277),
        bridge - 0.108 + 0.073 * round(b, 0.287),
        -0.746 - 0.043 * a - 0.019 * b * b,
    ]);

    surface(g, black, [glove, glove.map(([x, y, z]) => [x, y, z - 0.063])]);
    line(g, p.off, 0.0044, glove);
    addBox(leather, 0.801, bridge - 0.111, -0.784, 0.55, 0.152, 0.085, 0.026).rotation.y = 0.161;
    addBox(black, 0.788, bridge - 0.067, -0.734, 0.098, 0.019, 0.016, 0.006).rotation.y = 0.161;
    addBox(shiny, 0.788, bridge - 0.064, -0.729, 0.082, 0.009, 0.021, 0.004).rotation.y = 0.161;

    for (const x of [-0.463, 1.117]) {
        addBox(p.dark, x, -0.454, -0.831, 0.077, 0.472, 0.19, 0.037);
    }
};

const instruments = ({h3: h, interior: g, base: addBox, leather, black, shiny, screen1}, p) => {
    const x = -0.015,
        y = h ? -0.189 : -0.132,
        z = h ? -0.732 : -0.951;

    // a deeply recessed rounded binnacle on H3, a raised octagonal visor on UNI-S
    const form = h
        ? [
              [-0.09, 0.147, 0.024],
              [-0.086, 0.176, 0.022],
              [-0.073, 0.194, 0.021],
              [-0.055, 0.199, 0.018],
              [0.042, 0.2, 0.015],
              [0.07, 0.19, 0.02],
              [0.084, 0.163, 0.027],
              [0.091, 0.119, 0.032],
              [0.096, 0.037, 0.034],
              [0.0965, 0, 0.034],
          ]
        : [
              [-0.082, 0.139, 0.046],
              [-0.075, 0.169, 0.045],
              [-0.055, 0.194, 0.043],
              [-0.046, 0.201, 0.042],
              [0.021, 0.199, 0.04],
              [0.03, 0.188, 0.041],
              [0.064, 0.132, 0.047],
              [0.07, 0.113, 0.048],
              [0.071, 0, 0.048],
          ];

    const path = stations(form, 4);

    const edge = [...path];

    for (let i = path.length - 2; i >= 0; i--) {
        const [v, u, d] = path[i];
        edge.push([v, -u, d]);
    }

    edge.push(path[0]);

    const cut = (s, dy, dz, k = 1) =>
        edge.map(([v, u, d]) => [
            x + u * s,
            y + v * s + dy,
            z + d * k + dz - (0.013 * u * u) / 0.04,
        ]);

    const low = h ? -0.068 : -0.091;

    surface(g, h ? p.lid : leather, [
        cut(1.105, low, -0.271),
        cut(1.09, low * 0.33, -0.177),
        cut(1.069, 0.004, -0.055),
        cut(1.058, 0.003, -0.014),
        cut(1.043, 0.003, -0.004),
        cut(1.029, 0.001, 0.001),
    ]);

    surface(g, shiny, [
        cut(1.029, 0.001, 0.001),
        cut(1.015, 0, 0.002),
        cut(1, 0, 0.002),
        cut(0.992, 0, 0),
    ]);

    line(g, h ? p.dark : shiny, 0.0028, cut(1.021, 0.001, 0.002));

    surface(g, black, [
        cut(0.994, 0, 0.001),
        cut(0.954, -0.004, -0.004),
        cut(0.941, -0.004, -0.012),
        cut(0.917, -0.004, -0.006, 0.03),
    ]);

    addBox(black, x, y, z - 0.023, h ? 0.399 : 0.381, h ? 0.151 : 0.137, 0.043, 0.018);
    display(g, screen1.map, x, y - 0.002, z, h ? 0.333 : 0.334, h ? 0.111 : 0.101);

    if (h) {
        const brim = span(-0.216, 0.216, 42).map(u => [
            x + u,
            y + 0.113 - 0.042 * (u / 0.219) ** 4,
            z + 0.042 - 0.039 * (u / 0.212) ** 2,
        ]);

        surface(g, leather, [
            brim.map(([u, v, pointZ]) => [u, v - 0.041, pointZ - 0.154]),
            brim.map(([u, v, pointZ]) => [u, v - 0.008, pointZ - 0.028]),
            brim,
            brim.map(([u, v, pointZ]) => [u, v - 0.006, pointZ + 0.008]),
            brim.map(([u, v, pointZ]) => [u, v - 0.013, pointZ + 0.008]),
            brim.map(([u, v, pointZ]) => [u, v - 0.027, pointZ - 0.039]),
        ]);

        line(g, p.stitch, 0.001, brim, 5);
    } else {
        addBox(black, -0.016, -0.21, -0.972, 0.383, 0.025, 0.127, 0.01);

        const instrumentsEdge = span(-0.185, 0.185, 40).map(pointX => [
            pointX - 0.014,
            -0.193 - 0.021 * Math.cos(pointX * 7),
            -0.885 - 0.48 * pointX * pointX,
        ]);

        line(g, shiny, 0.0031, instrumentsEdge);
    }
};

const fascia = (parts, p) => {
    const {h3: h, interior: g, base: addBox, leather, black, shiny, silver} = parts;

    const vent = (x, y, z, width, height, count, side = 0) => {
        const border = (size, d) =>
            along(38, (u, v) => {
                const x0 = width * size * 0.5 * round(u, 0.456),
                    y0 = height * size * 0.5 * round(v, 0.472);

                const alongSpan = 1 - 0.187 * clamp(y0 / height + 0.21, 0, 1) * Math.abs(side);
                return [x + x0 * alongSpan + side * y0 * 0.283, y + y0, z + d - 0.051 * side * x0];
            });

        surface(g, black, [
            border(1.34, -0.067),
            border(1.219, -0.024),
            border(1.151, -0.001),
            border(1.064, 0.004),
            border(0.997, 0.002),
            border(0.933, -0.007),
            border(0.914, -0.025),
        ]);

        surface(g, p.off, [border(0.916, -0.023), border(0.44, -0.0235), border(0, -0.024)]);
        line(g, shiny, 0.0021, border(1.026, 0.004));

        if (side) {
            line(g, silver, 0.00112, border(1.219, -0.012));
        }

        for (let i = 0; i < 5; i++) {
            const dx = width * (i - 2) * 0.154;

            addBox(p.dark, x + dx, y, z - 0.018, 0.0027, height * 0.843, 0.019, 0.0009).rotation.z =
                side * -0.201;
        }

        for (let i = 0; i < count; i++) {
            const d = (i + 0.5) / count - 0.5;
            const w = width * (0.896 - 0.061 * Math.abs(d) - Math.abs(side) * 0.192 * d);

            addBox(
                p.dark,
                x + side * height * d * 0.267,
                y + d * height * 0.904,
                z - 0.007,
                w,
                0.004,
                0.024,
                0.001,
            ).rotation.y = side * 0.059;

            if (i === 1) {
                addBox(
                    silver,
                    x + side * height * d * 0.267,
                    y + d * height * 0.904,
                    z + 0.006,
                    w,
                    0.0036,
                    0.003,
                    0.0012,
                ).rotation.y = side * 0.059;
            }
        }

        const l = y + (1.5 / count - 0.5) * height * 0.904;
        addBox(shiny, x, l, z + 0.007, 0.041, 0.013, 0.012, 0.004);
        addBox(silver, x, l + 0.002, z + 0.011, 0.04, 0.007, 0.011, 0.0023);
        addBox(black, x, l - 0.002, z + 0.016, 0.031, 0.0044, 0.003, 0.001);

        for (let j = 0; j < 4; j++) {
            addBox(p.dark, x + (j - 1.5) * 0.006, l - 0.002, z + 0.0177, 0.002, 0.003, 0.001);
        }
    };

    if (h) {
        const blade = stations(
            [
                [0.488, -0.215, -0.253, -0.736],
                [0.622, -0.214, -0.255, -0.709],
                [0.794, -0.217, -0.259, -0.729],
                [0.824, -0.206, -0.265, -0.731],
                [0.872, -0.161, -0.271, -0.733],
                [0.893, -0.146, -0.272, -0.738],
                [1.052, -0.15, -0.272, -0.741],
                [1.09, -0.179, -0.271, -0.746],
                [1.111, -0.225, -0.27, -0.773],
            ],
            5,
        ).map(([x, y0, y1, z]) => [
            [x, y0 + 0.003, z - 0.021],
            [x, y0, z],
            [x, y0 - 0.003, z + 0.009],
            [x, y0 - 0.011, z + 0.012],
            [x, y1 + 0.004, z + 0.008],
            [x, y1, z - 0.007],
            [x, y1 - 0.023, z - 0.009],
        ]);

        surface(g, p.piano, blade);

        line(
            g,
            silver,
            0.0023,
            blade.map(row => row[2]),
        );

        line(
            g,
            p.off,
            0.0015,
            blade.map(row => row[1]),
        );

        const rail = span(-0.433, 1.121, 55).map(x => {
            const z = -0.693 - 0.068 * (x - 0.3) ** 2;
            const y = -0.29 - 0.007 * Math.sin(x * 5);

            return [
                [x, y + 0.032, z - 0.047],
                [x, y + 0.03, z - 0.02],
                [x, y + 0.023, z - 0.004],
                [x, y + 0.015, z],
                [x, y - 0.012, z],
                [x, y - 0.018, z - 0.005],
                [x, y - 0.025, z - 0.023],
                [x, y - 0.028, z - 0.041],
            ];
        });

        surface(g, p.grain, rail);

        line(
            g,
            shiny,
            0.0031,
            rail.map(q => q[5]),
        );

        line(
            g,
            p.blue,
            0.00145,
            rail.slice(30).map(q => q[5].map((x, i) => (i === 2 ? x + 0.0033 : x))),
        );

        vent(-0.292, -0.209, -0.746, 0.121, 0.092, 4, -1);
        vent(0.944, -0.213, -0.713, 0.122, 0.091, 4, 1);

        for (const x of [0.267, 0.437]) {
            vent(x, -0.345, -0.708, 0.142, 0.051, 3);
        }

        addBox(shiny, 0.353, -0.347, -0.711, 0.04, 0.052, 0.049, 0.008);
        addBox(black, 0.353, -0.346, -0.687, 0.032, 0.04, 0.014, 0.006);
        // rocker under the outboard vent
        addBox(black, -0.286, -0.362, -0.723, 0.132, 0.066, 0.037, 0.014);

        for (let i = -1; i <= 1; i++) {
            addBox(p.dark, -0.285 + i * 0.038, -0.361, -0.703, 0.036, 0.034, 0.009, 0.005);
        }

        addBox(silver, -0.323, -0.362, -0.697, 0.014, 0.002, 0.003);
    } else {
        const levels = span(-0.34, 0.996, 53).map(x => [
            x,
            -0.289,
            -0.74 - 0.093 * (x - 0.321) ** 2,
        ]);

        const level = (a, d) => levels.map(([x, y, z]) => [x, y + a, z + d]);

        surface(g, p.piano, [
            level(0.047, -0.034),
            level(0.043, 0.008),
            level(0.031, 0.024),
            level(-0.019, 0.024),
            level(-0.032, 0.008),
            level(-0.034, -0.012),
        ]);

        line(g, p.off, 0.004, level(0.042, 0.008));
        line(g, p.accent, 0.00126, level(0.031, 0.025));

        for (let i = 0; i < 4; i++) {
            line(g, p.dark, 0.00277, level(0.019 - 0.012 * i, 0.031));
        }

        line(g, silver, 0.00246, level(-0.005, 0.034));

        for (const x of [-0.292, 0.254, 0.442, 0.922]) {
            const z = -0.705 - 0.093 * (x - 0.321) ** 2;
            addBox(shiny, x, -0.294, z, 0.042, 0.013, 0.019, 0.003);
            addBox(silver, x, -0.293, z + 0.009, 0.032, 0.005, 0.006, 0.0016);
        }

        surface(g, leather, [
            level(-0.026, 0.001),
            level(-0.034, 0.023),
            level(-0.041, 0.066),
            level(-0.047, 0.082),
            level(-0.053, 0.086),
            level(-0.058, 0.074),
            level(-0.069, 0.005),
        ]);

        const panel = (m, x, y, z, w, d, a) =>
            (addBox(m, x, y, z, w, 0.005, d, 0.0018).rotation.x = a);

        for (let i = 0; i < 10; i++) {
            const x = 0.191 + i * 0.0362,
                z = -0.668 - 0.093 * (x - 0.321) ** 2;

            panel(black, x, -0.328, z - 0.014, 0.0316, 0.028, 0.137);
            panel(shiny, x, -0.325, z - 0.013, 0.03, 0.021, 0.127);

            if (i === 1 || i === 4 || i === 6) {
                panel(p.blue, x, -0.321, z - 0.021, 0.017, 0.002, 0.13);
            }
        }

        const letters = createCanvasTexture(1024, 65, ctx => {
            ctx.textAlign = 'center';
            ctx.font = 'bold 30px Arial';
            ctx.fillStyle = '#d8dee8';

            ['−', '+', 'AUTO', 'A/C', '◩', '☀', '↶', '◇', '−', '+'].forEach((a, i) =>
                ctx.fillText(a, 50 + i * 102.4, 49),
            );
        });

        label(g, letters, 0.355, -0.325, -0.681, 0.357, 0.021).rotation.x = -1.349;
        line(g, silver, 0.0021, level(-0.055, 0.084));
        addBox(black, 0.346, -0.273, -0.705, 0.035, 0.029, 0.03, 0.006);
    }

    const x = h ? 0.353 : 0.346,
        y = h ? -0.345 : -0.273,
        z = h ? -0.678 : -0.689;

    line(
        g,
        p.red,
        0.00182,
        [
            [x - 0.008, y - 0.005, z],
            [x, y + 0.008, z],
            [x + 0.008, y - 0.005, z],
            [x - 0.008, y - 0.005, z],
        ],
        6,
    );

    line(
        g,
        p.red,
        0.00061,
        [
            [x - 0.0034, y - 0.002, z],
            [x, y + 0.003, z],
            [x + 0.0034, y - 0.002, z],
            [x - 0.0034, y - 0.002, z],
        ],
        5,
    );
};

const column = ({interior: g, h3: h, base: addBox, black, shiny, silver}, p) => {
    const y = h ? -0.26 : -0.276;

    const path = stations(
        [
            [-0.854, 0.113, 0.061, -0.076],
            [-0.762, 0.119, 0.052, -0.038],
            [-0.716, 0.105, 0.052, -0.016],
            [-0.695, 0.091, 0.051, -0.003],
            [-0.666, 0.072, 0.045, 0.009],
            [-0.636, 0.059, 0.043, 0.007],
            [-0.61, 0.043, 0.039, 0.004],
        ],
        4,
    );

    const collar = path.map(([z, w, d, dy]) =>
        along(32, (u, v) => [w * round(u, 0.637) - 0.015, y + dy + d * round(v, 0.73), z]),
    );

    surface(g, p.dark, collar);
    line(g, black, 0.003, collar[8]);
    line(g, black, 0.0018, collar[13]);

    const codes = createCanvasTexture(512, 96, ctx => {
        ctx.font = 'bold 34px Arial';
        ctx.fillStyle = '#f4f3fa';
        ctx.fillText('◉   ◌   AUTO   ⇆      ↶', 8, 65, 461);
    });

    const wiper = createCanvasTexture(512, 96, ctx => {
        ctx.font = 'bold 35px Arial';
        ctx.fillStyle = '#e2e8fa';
        ctx.fillText('MIST     INT    HI    ◭', 11, 66, 469);
    });

    for (const s of [-1, 1]) {
        const radius = stations(
            [
                [0.077, 0.011],
                [0.14, 0.011],
                [0.154, 0.013],
                [0.176, 0.016],
                [0.18, 0.016],
                [0.184, 0.015],
                [0.197, 0.016],
                [0.208, 0.015],
                [0.213, 0.011],
                [0.214, 0],
            ],
            2,
        );

        const stalk = radius.map(([u, r]) =>
            along(15, (a, b) => [
                s * u - 0.015,
                y - 0.007 + 0.238 * (u - 0.075) + r * a,
                -0.704 + r * b + 0.171 * (u - 0.08),
            ]),
        );

        surface(g, p.dark, stalk);

        for (const i of [3, 7, 9, 12, 16]) {
            line(g, i === 12 ? silver : black, i === 12 ? 0.0012 : 0.00081, stalk[i]);
        }

        label(
            g,
            s < 0 ? codes : wiper,
            s * 0.168 - 0.015,
            y + 0.021,
            -0.673,
            0.074,
            0.013,
        ).rotation.z = s * 0.189;

        if (h) {
            addBox(
                silver,
                s * 0.135 - 0.015,
                -0.189,
                -0.673,
                0.034,
                0.082,
                0.014,
                0.006,
            ).rotation.z = s * 0.345;

            addBox(shiny, s * 0.132 - 0.015, -0.169, -0.665, 0.019, 0.003, 0.004);

            if (s > 0) {
                addBox(shiny, s * 0.132 - 0.015, -0.169, -0.664, 0.003, 0.019, 0.004);
            }
        }
    }
};

const centreScreenEdge = (u, v, r1, r2, z) =>
    along(52, (a, b) => [u * round(a, r1), v * round(b, r2), z]);

const centreScreen = ({interior: g, h3: h, black, shiny, screen2}, p) => {
    const nav = new T.Group();
    nav.position.set(h ? 0.377 : 0.347, h ? -0.176 : -0.174, h ? -0.724 : -0.695);
    nav.scale.setScalar(h ? 0.925 : 0.888);
    nav.rotation.set(-0.088, h ? -0.185 : -0.141, 0, 'YXZ');
    g.add(nav);
    const card = (...v) => box(nav, ...v);

    if (h) {
        card(black, 0, 0, 0, 0.427, 0.194, 0.044, 0.017);
        card(p.piano, 0, 0, 0.022, 0.415, 0.187, 0.007, 0.003);
        display(nav, screen2.map, -0.009, 0.002, 0.0256, 0.35, 0.167);
        line(nav, shiny, 0.00225, centreScreenEdge(0.211, 0.096, 0.237, 0.212, 0.021));

        for (const s of [-1, 1]) {
            card(
                p.speaker,
                s < 0 ? -0.195 : 0.186,
                0,
                0.026,
                s < 0 ? 0.016 : 0.033,
                0.169,
                0.003,
                0.0014,
            );
        }

        card(black, 0, -0.071, -0.034, 0.374, 0.071, 0.04, 0.019);
    } else {
        card(black, -0.001, 0, 0, 0.355, 0.17, 0.034, 0.014);
        display(nav, screen2.map, -0.005, 0, 0.018, 0.315, 0.145);

        const ribs = span(0, 1, 16).map(t => [
            [0.152 + 0.021 * t, 0.078 - 0.011 * t, 0.011 + 0.006 * t],
            [0.151 + 0.083 * t, -0.078, 0.011 + 0.007 * t],
        ]);

        surface(nav, p.grain, ribs);

        for (const [a, b] of ribs) {
            line(nav, shiny, 0.0012, [
                [a[0], a[1], a[2] + 0.002],
                [b[0], b[1], b[2] + 0.002],
            ]);
        }

        line(nav, p.piano, 0.0042, ribs.at(-1));
        line(nav, shiny, 0.00176, centreScreenEdge(0.176, 0.084, 0.162, 0.237, 0.014));
        card(p.accent, 0.196, -0.072, 0.022, 0.054, 0.002, 0.003);
    }

    mergeMeshes(nav);
};

export const buildDashboard = parts => {
    const stripes = textile('weave', 8.9, 0.45);
    const grid = textile('perforated', 1.479, 1.3);

    const p = {
        dark: standard(0x17_1b_1f, 0.113, 0.55),
        lid: stitched(0x39_3b_3e, 'grain', 5, 1.71, 0.557),
        piano: standard(0x0b_12_1a, 0.49, 0.128),
        grain: standard(0x72_78_7c, 0.337, 0.313, {
            map: stripes,
            bumpMap: stripes,
            bumpScale: 0.000263,
        }),
        speaker: standard(0x6c_70_76, 0.467, 0.388, {map: grid, bumpMap: grid, bumpScale: 0.00045}),
        stitch: standard(parts.h3 ? 0x65_5f_57 : 0x76_27_1c, 0.011, 0.635),
        off: standard(0x04_06_08, 0.214, 0.532),
        red: basic(0xff_28_3a),
        accent: basic(0xa3_2a_22),
        blue: basic(0x72_9b_d4),
    };

    upperPad(parts, p);
    instruments(parts, p);
    fascia(parts, p);
    column(parts, p);
    centreScreen(parts, p);
    return buildConsoleTrim(parts, p);
};
