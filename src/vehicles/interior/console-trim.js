import * as T from 'three';

import {TAU, clamp} from '../../core/planar.js';
import {
    mesh,
    box,
    surface,
    basic,
    standard,
    createCanvasTexture,
} from '../../engine/geometry/primitives.js';
import {steps, span, line, stations} from '../exterior/bodywork.js';

import {textile} from './fabrics.js';

const raised = (a, b) => Math.sign(a) * Math.abs(a) ** b;

const round = (x, y, z, rx, rz, k = 1, n = 36) =>
    steps(n, t => [
        x + rx * raised(Math.cos(t * TAU), k),
        y,
        z + rz * raised(Math.sin(t * TAU), k),
    ]);

export const buildConsoleTrim = (
    {interior: g, h3: h, leather, black, shiny, silver},
    {dark, off, piano, stitch},
) => {
    const addBox = (...v) => box(g, ...v),
        addLine = (m, r, path, n = 6) => line(g, m, r, path, n);

    const metal = textile('alloy', 2.441, 3.124);

    const alloy = standard(h ? 0x77_7b_83 : 0xb6_b0_a7, 0.634, 0.398, {
        map: metal,
        bumpMap: metal,
        bumpScale: 0.00028,
    });

    const lit = basic(0xff_af_32);

    const legend = (x, y, z, w, d, words, size = 39, color = '#d1dae4') => {
        const map = createCanvasTexture(288, 133, ctx => {
            ctx.font = `bold ${size}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillStyle = color;

            words.forEach((v, i) =>
                ctx.fillText(v, 144, 69 + size * 0.35 + (i - (words.length - 1) * 0.5) * size, 269),
            );
        });

        const label = mesh(
            g,
            new T.PlaneGeometry(w, d),
            basic(0xff_ff_ff, {transparent: true, map}),
            x,
            y,
            z,
        );

        label.rotation.x = -Math.PI * 0.5;
        return label;
    };

    const dial = (m, x, y, z, r, d, n = 36) =>
        mesh(g, new T.CylinderGeometry(r, r * 1.013, d, n), m, x, y, z);

    const x = 0.348,
        y = h ? -0.479 : -0.496;

    const sections = stations(
        [
            [-0.86, 0.183, y - 0.01],
            [-0.733, 0.186, y + 0.014],
            [-0.598, 0.176, y + 0.005],
            [-0.472, 0.171, y],
            [-0.283, 0.166, y],
            [-0.048, 0.164, y],
            [0.108, 0.178, y + 0.015],
            [0.279, 0.178, y],
        ],
        4,
    );

    addBox(dark, x, -0.762, -0.244, 0.314, 0.404, 1.091, 0.056);

    for (const s of [-1, 1]) {
        const face = sections.map(([z, w, v]) => {
            const at = (d, k) => [x + s * (w + d), v + k, z];

            return [
                at(-0.048, -0.021),
                at(-0.02, -0.002),
                at(-0.012, 0.003),
                at(-0.006, 0.002),
                at(0, -0.006),
                at(0.003, -0.014),
                at(0.003, -0.034),
                at(0, -0.047),
                at(-0.009, -0.057),
                at(-0.016, -0.143),
                at(-0.027, -0.322),
            ];
        });

        surface(g, leather, face);

        addLine(
            silver,
            0.0032,
            face.map(q => q[2]),
        );

        for (const i of [5, 6]) {
            addLine(
                stitch,
                0.001,
                face.map(q => q[i]),
                4,
            );
        }

        if (!h) {
            const edge = span(-0.638, -0.15, 33).map(z => [
                x + s * 0.173,
                y - 0.098 + 0.012 * Math.sin(13 * z),
                z,
            ]);

            addLine(black, 0.037, edge, 13);

            addLine(
                shiny,
                0.0045,
                edge.map(([u, v, z]) => [u, v + 0.031, z]),
                8,
            );
        }
    }

    // the top skin is built around the wells so a visible wall continues down to the mat
    const plate = (a, b, z0, z1) =>
        surface(
            g,
            alloy,
            [z0, z1].map(z => [
                [a, y, z],
                [b, y, z],
            ]),
        );

    const cup = (u, z, r, a, b, z0, z1, k) => {
        // split each edge at the exact corner to leave no gap between adjoining trays
        const ring = round(0, y, 0, 1, 1, k);

        const frame = ring.map(([dx, t, dz]) => {
            const l = dx > 0 ? b - u : a - u,
                m = dz > 0 ? z1 - z : z0 - z;

            const f = Math.min(dx ? l / dx : Infinity, dz ? m / dz : Infinity);
            return [u + dx * f, t, z + dz * f];
        });

        for (const j of [a, b]) {
            for (const v of [z0, z1]) {
                const nearest = frame.reduce(
                    (best, [itemX, , p], i) =>
                        Math.hypot(j - itemX, v - p) < best.d
                            ? {i, d: Math.hypot(j - itemX, v - p)}
                            : best,
                    {i: 0, d: 1},
                );

                frame[nearest.i] = [j, y, v];
            }
        }

        const rim = (radius, d = 0) =>
            ring.map(([dx, , dz]) => [u + radius * dx, y + d, z + radius * dz]);

        surface(g, alloy, [frame, rim(r + 0.006)]);

        surface(g, silver, [
            rim(r + 0.007, -0.001),
            rim(r + 0.003, 0.0024),
            rim(r - 0.001, 0.0035),
            rim(r - 0.004, 0.001),
            rim(r - 0.005, -0.009),
        ]);

        surface(g, off, [
            rim(r - 0.005, -0.007),
            rim(r - 0.006, -0.013),
            rim(r - 0.009, -0.081),
            rim(0, -0.082),
        ]);

        addLine(dark, 0.0027, rim(r - 0.015, -0.076), 5);
        addLine(black, 0.00154, rim(r - 0.006, -0.008));

        for (const s of [-1, 1]) {
            addBox(black, u + s * (r - 0.009), y - 0.029, z, 0.013, 0.047, 0.022, 0.005);
        }
    };

    const a = x - 0.15,
        b = x + 0.15,
        c = x;

    plate(a, b, -0.744, h ? -0.268 : -0.412);

    if (h) {
        cup(x - 0.067, -0.18, 0.058, a, c, -0.268, -0.067, 0.881);
        cup(x + 0.067, -0.18, 0.058, c, b, -0.268, -0.067, 0.881);
    } else {
        plate(a, c, -0.412, -0.067);
        cup(x + 0.071, -0.326, 0.059, c, b, -0.412, -0.241, 0.89);
        cup(x + 0.071, -0.164, 0.059, c, b, -0.241, -0.067, 0.89);
    }

    plate(a, b, -0.067, 0.145);
    // contoured charging recess and anti-slip ribs
    const tray = (k, d) => round(x, y + d, h ? -0.624 : -0.626, 0.13 * k, 0.095 * k, 0.316);

    surface(g, dark, [
        tray(1, -0.005),
        tray(1, 0.007),
        tray(0.95, 0.018),
        tray(0.924, 0.019),
        tray(0.895, 0.006),
        tray(0.86, 0.003),
        tray(0, 0.0036),
    ]);

    addLine(shiny, 0.00218, tray(0.963, 0.017));

    for (let i = -6; i <= 6; i++) {
        addLine(
            black,
            0.0014,
            [
                [x + i * 0.016, y + 0.004, -0.683],
                [x + i * 0.016, y + 0.004, -0.563],
            ],
            5,
        );
    }

    legend(x, y + 0.006, -0.627, 0.068, 0.035, ['ϟ'], 84, '#525860');

    const rotary = (rotaryX, z, title) => {
        dial(black, rotaryX, y + 0.002, z, 0.046, 0.006);
        dial(silver, rotaryX, y + 0.019, z, 0.038, 0.027, h ? 39 : 8);
        dial(black, rotaryX, y + 0.035, z, 0.033, 0.007);
        addLine(alloy, 0.00165, round(rotaryX, y + 0.039, z, 0.032, 0.032));

        for (let i = 0; i < 34; i++) {
            const t = (TAU * i) / 34;

            const u = rotaryX + 0.038 * Math.cos(t),
                v = z + 0.038 * Math.sin(t);

            addBox(dark, u, y + 0.019, v, 0.0022, 0.018, 0.0021).rotation.y = -t;
        }

        legend(rotaryX, y + 0.0391, z, 0.059, 0.029, [title]);
        addBox(lit, rotaryX, y + 0.04, z - 0.021, 0.002, 0.001, 0.006);
    };

    let cursor;

    if (h) {
        const deck = (k, d) =>
            round(0.326, y + d, -0.419, 0.121 * k, 0.101 * k, 0.403).map(([v, t, j]) => [
                v,
                t,
                j + 0.028 * clamp(1 - Math.abs(v - 0.338) / 0.061, 0, 1),
            ]);

        surface(g, piano, [
            deck(1, -0.002),
            deck(0.961, 0.006),
            deck(0.917, 0.01),
            deck(0.37, 0.011),
            deck(0, 0.011),
        ]);

        addLine(silver, 0.0014, deck(0.963, 0.0063));

        for (let i = 0; i < 8; i++) {
            addLine(shiny, 0.0016, [
                [0.228 + i * 0.009, y + 0.011, -0.489],
                [0.228 + i * 0.009, y + 0.011, -0.336],
            ]);
        }

        dial(black, 0.263, y + 0.012, -0.395, 0.031, 0.009);
        dial(silver, 0.263, y + 0.019, -0.395, 0.023, 0.007);
        legend(0.263, y + 0.023, -0.395, 0.043, 0.023, ['START', 'STOP'], 50, '#171a1f');
        rotary(0.446, -0.304, 'MODE');

        const body = stations(
            [
                [0, 0.031, -0.427, 0.057],
                [0.037, 0.033, -0.453, 0.046],
                [0.058, 0.026, -0.475, 0.043],
                [0.078, 0.037, -0.463, 0.063],
                [0.094, 0.039, -0.464, 0.066],
                [0.114, 0.035, -0.446, 0.057],
                [0.127, 0.032, -0.437, 0.042],
                [0.132, 0.023, -0.448, 0.028],
                [0.133, 0, -0.448, 0],
            ],
            3,
        );

        const shape = body.map(([v, w, z, r]) => round(0.347, y + v, z, w, r, 0.641, 29));
        surface(g, shiny, shape.slice(0, 12));
        surface(g, leather, shape.slice(11));
        addLine(black, 0.00196, shape[12]);
        addLine(stitch, 0.00099, shape[14]);

        for (const s of [-1, 1]) {
            const axle = (m, r, l, u) =>
                (dial(m, 0.347 + s * u, y + 0.089, -0.491, r, l).rotation.z = Math.PI * 0.5);

            axle(silver, 0.031, 0.021, 0.037);
            axle(piano, 0.026, 0.008, 0.047);
            axle(dark, 0.022, 0.009, 0.048);
        }

        const label = legend(0.293, y + 0.091, -0.491, 0.039, 0.017, ['UNLOCK'], 48);
        label.rotation.set(0, -Math.PI * 0.5, 0);
        addBox(piano, 0.347, y + 0.128, -0.485, 0.057, 0.013, 0.067, 0.006).rotation.x = 0.219;
        const cap = legend(0.347, y + 0.1345, -0.486, 0.054, 0.024, ['P  R  N  D'], 53);
        cap.rotation.x += 0.219;
        cursor = addBox(lit, 0.347, y + 0.1337, -0.475, 0.006, 0.003, 0.0019);
        addBox(black, 0.262, y + 0.004, -0.291, 0.081, 0.013, 0.043, 0.004);
        addBox(shiny, 0.262, y + 0.011, -0.29, 0.072, 0.013, 0.036, 0.004);
        legend(0.262, y + 0.019, -0.29, 0.061, 0.027, ['Ⓐ    Ⓟ'], 54);
    } else {
        // floating palm rest, metallic release paddle and faceted drive selector
        const strip = (k, d) => round(0.272, y + d, -0.337, 0.057 * k, 0.22 * k, 0.157);

        surface(g, silver, [
            strip(1, -0.003),
            strip(0.99, 0.004),
            strip(0.946, 0.006),
            strip(0.93, 0.003),
        ]);

        surface(g, black, [strip(0.935, 0.003), strip(0.871, 0.004), strip(0, 0.004)]);
        addBox(shiny, 0.271, y + 0.029, -0.459, 0.066, 0.059, 0.079, 0.019);
        addBox(silver, 0.27, y + 0.066, -0.46, 0.089, 0.036, 0.114, 0.016).rotation.x = 0.119;

        const rows = stations(
            [
                [-0.541, 0.019, 0.073, 0.004],
                [-0.532, 0.049, 0.081, 0.011],
                [-0.502, 0.056, 0.084, 0.016],
                [-0.439, 0.056, 0.079, 0.025],
                [-0.401, 0.052, 0.071, 0.026],
                [-0.384, 0.042, 0.063, 0.022],
                [-0.381, 0, 0.057, 0],
            ],
            4,
        );

        const grip = rows.map(([z, w, v, k]) =>
            steps(25, t => [
                0.27 + w * raised(Math.cos(t * TAU), 0.484),
                y + v + k * raised(Math.sin(t * TAU), 0.721),
                z,
            ]),
        );

        surface(g, leather, grip);

        addLine(
            shiny,
            0.0022,
            grip.map(row => row[1]),
        );

        addLine(
            silver,
            0.00167,
            grip.map(row => row[12]),
        );

        addBox(silver, 0.267, y + 0.068, -0.515, 0.113, 0.017, 0.041, 0.006).rotation.x = 0.263;
        addBox(piano, 0.266, y + 0.01, -0.354, 0.08, 0.011, 0.044, 0.004);
        legend(0.271, y + 0.0165, -0.354, 0.074, 0.035, ['P  R  N  D'], 55);
        cursor = addBox(lit, 0.272, y + 0.0174, -0.342, 0.009, 0.002, 0.003);
        rotary(0.271, -0.266, 'MODE');
        addBox(silver, 0.271, y + 0.013, -0.162, 0.082, 0.021, 0.076, 0.008);
        addBox(black, 0.271, y + 0.02, -0.16, 0.071, 0.017, 0.061, 0.007);
        addBox(alloy, 0.271, y + 0.03, -0.155, 0.059, 0.015, 0.033, 0.004).rotation.x = -0.267;
        legend(0.271, y + 0.04, -0.155, 0.039, 0.021, ['Ⓟ'], 80, '#292929').rotation.x -= 0.267;
        addBox(lit, 0.271, y + 0.039, -0.161, 0.013, 0.002, 0.002);
    }

    addBox(leather, 0.339, y + 0.058, 0.103, 0.31, 0.155, 0.351, 0.052);

    for (const s of [-1, 1]) {
        addLine(dark, 0.00265, [
            [0.336 + s * 0.129, y + 0.086, -0.063],
            [0.336 + s * 0.129, y + 0.125, -0.021],
            [0.336 + s * 0.129, y + 0.125, 0.218],
        ]);

        addLine(stitch, 0.00097, [
            [0.336 + s * 0.126, y + 0.088, -0.063],
            [0.336 + s * 0.126, y + 0.128, -0.021],
            [0.336 + s * 0.126, y + 0.128, 0.218],
        ]);
    }

    cursor.name = 'selector';

    return pose => {
        let gear;

        if (pose.gear < 0) {
            gear = 1;
        } else {
            gear = pose.speed < 0.2 ? 2 : 3;
        }

        cursor.position.x = (h ? 0.347 : 0.271) + (gear - 1.5) * (h ? 0.0123 : 0.0166);
    };
};
