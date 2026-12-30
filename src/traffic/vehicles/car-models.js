import * as T from 'three';

import {clamp, mix} from '../../core/planar.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {mesh, box, surface, tube, mergeMeshes} from '../../engine/geometry/primitives.js';

import {carLengths} from './passenger-cars.js';

// lower corners, upper corners and crowns of six different greenhouses
const profiles = [
    [-1.21, -0.475, 0.86, 1.767, 0.903, 1.457, 0.674],
    [-1.22, -0.418, 1.361, 1.936, 0.924, 1.527, 0.681],
    [-1.241, -0.58, 1.617, 2.079, 0.998, 1.715, 0.733],
    [-0.982, -0.535, 1.042, 1.557, 0.883, 1.48, 0.726],
    [-1.373, -0.544, 1.097, 1.859, 0.936, 1.502, 0.647],
    [-1.021, -0.782, 1.812, 2.015, 1.044, 1.811, 0.775],
];

export const buildCarSilhouette = p => {
    if (p.kind > 2 || p.taxi) {
        return p.kind;
    }

    const hash = (p.id * 29 + (p.id >> 2) * 7 + p.kind * 11) % 23;
    let offset;

    if (p.kind === 0) {
        offset = 5;
    } else {
        offset = p.kind === 1 ? 10 : 8;
    }

    return p.kind + (hash < offset ? 3 : 0);
};

export const lampLevel = [0.717, 0.689, 0.828, 0.72, 0.74, 0.848];
export const tailLevel = [0.794, 0.836, 0.884, 0.706, 0.841, 0.789];
const span = (n, f) => Array.from({length: n + 1}, (_, i) => f(i / n, i));
const edge = (v, lo, hi) => clamp((v - lo) / (hi - lo), 0, 1);
const square = n => n * n;

// the low resolution passes need a solid roof, wheels, windscreen and boot
// the six profiles and the instance matrix are shared with the detailed cars
export const buildCarHull = (style, m) => {
    const k = style % 3;
    const large = k === 2;
    const classic = style === 3;
    const jeep = style === 5;
    const e = carLengths[k] * 0.5;
    const r = large ? 0.359 : 0.328;
    const axle = [1.364, 1.276, 1.355][k];
    const [base, a, b, tail, sill, h, roofW] = profiles[style];
    const tidy = jeep || classic;
    const compact = style === 4;
    let w;

    if (classic) {
        w = 0.87;
    } else {
        w = compact ? 0.884 : 0.916;
    }

    let low;

    if (large) {
        low = 0.252;
    } else {
        low = classic ? 0.24 : 0.171;
    }

    const group = new T.Group();
    const builder = createGeometryBuilder(group);
    const paint = 0xff_ff_ff;
    const black = 0x17_18_20;
    const glass = 0x25_34_49;
    const silver = 0x9e_a5_ae;
    const end = tidy ? 0.08 : 0.226;

    const ring = (y, u, front, rear, flank = 0, peak = 0) => {
        const line = (x, z, t) => [x, y + (tidy ? 0 : flank * t) + peak, z];
        const shoulder = (x, z, t) => [x, y + (tidy ? 0 : flank * t), z];
        const nose = u - end;
        const hip = u - end * 0.791;

        return [
            line(-nose, front, 0),
            line(0, front - 0.023, 0),
            line(nose, front, 0),
            shoulder(u - 0.043, front + end * 0.467, 0.022),
            shoulder(u, front + end * 1.35, 0.04),
            shoulder(u, rear - end * 1.33, 0.96),
            shoulder(u - 0.034, rear - end * 0.41, 0.98),
            line(hip, rear, 1),
            line(0, rear + 0.014, 1),
            line(-hip, rear, 1),
            shoulder(-u + 0.034, rear - end * 0.41, 0.98),
            shoulder(-u, rear - end * 1.33, 0.96),
            shoulder(-u, front + end * 1.35, 0.04),
            shoulder(-u + 0.043, front + end * 0.467, 0.022),
            line(-nose, front, 0),
        ];
    };

    const nose = ring(sill - 0.064, w - 0.027, -e + 0.126, e - 0.101, 0.142, -0.037);
    const deck = ring(sill + 0.024, w - 0.084, base, tail, 0.094, 0.048);
    const window = ring(h - 0.071, roofW + 0.014, a, b, 0, 0.029);
    const top = ring(h, roofW - 0.12, a + 0.13, b - 0.089, 0, 0.011);

    builder.skin(
        m,
        paint,
        [
            ring(low, w - 0.092, -e + 0.067, e - 0.061),
            ring(0.334, w, -e, e),
            ring(0.436, w - 0.02, -e + 0.023, e - 0.022),
            ring(sill - 0.214, w, -e, e, 0.157),
            nose,
            deck,
        ],
        true,
    );

    builder.skin(m, glass, [deck, window], true);
    builder.skin(m, paint, [window, top, top.map(() => [0, h + 0.029, (a + b) * 0.5])], true);
    builder.box(m, black, 0, low + 0.031, 0, w * 1.77, 0.124, e * 1.84);
    let grille;

    if (classic) {
        grille = 1.077;
    } else if (compact) {
        grille = 0.701;
    } else {
        grille = large ? 1.272 : 1.021;
    }

    let mouth;

    if (classic) {
        mouth = 0.21;
    } else if (large) {
        mouth = 0.321;
    } else {
        mouth = style === 1 ? 0.222 : 0.265;
    }

    let y;

    if (jeep) {
        y = 0.716;
    } else {
        y = classic ? 0.69 : 0.58;
    }

    builder.box(m, black, 0, y, -e - 0.03, grille, mouth, 0.044);

    if (jeep) {
        for (let i = 0; i < 7; i++) {
            builder.box(m, paint, (i - 3) * 0.153, y, -e - 0.059, 0.055, mouth, 0.026);
        }
    } else {
        for (const carHullTop of [-1, 1]) {
            builder.box(
                m,
                silver,
                0,
                y + mouth * 0.413 * carHullTop,
                -e - 0.057,
                grille,
                0.023,
                0.011,
            );
        }
    }

    for (const s of [-1, 1]) {
        const z = s * (e + (tidy ? 0.065 : 0.024));
        const carHullTail = s > 0;

        let carHullHeight;

        if (carHullTail) {
            if (jeep) {
                carHullHeight = 0.367;
            } else if (classic) {
                carHullHeight = 0.684;
            } else {
                carHullHeight = large ? 0.609 : 0.566;
            }
        } else {
            carHullHeight = tidy ? 0.491 : 0.529;
        }

        builder.box(m, black, 0, low + 0.109, z, 1.496, tidy ? 0.103 : 0.077, 0.081);
        builder.box(m, silver, 0, low + 0.084, z + s * 0.037, 1.449, 0.029, 0.026);
        builder.box(m, black, 0, carHullHeight, z + s * 0.033, 0.583, 0.174, 0.059);
        builder.box(m, 0xcc_cf_d6, 0, carHullHeight, z + s * 0.067, 0.523, 0.106, 0.019);

        if (!jeep) {
            builder.box(
                m,
                silver,
                0,
                carHullTail ? 0.767 : 0.681,
                z + s * 0.047,
                0.104,
                0.087,
                0.038,
            );
        }
    }

    const tyre = new T.CylinderGeometry(1, 1, 1, 12);
    const rim = new T.CircleGeometry(1, 9);

    for (const s of [-1, 1]) {
        for (const z of [-axle, axle]) {
            builder.geometry(
                m,
                black,
                tyre,
                s * (w - 0.094),
                r,
                z,
                r,
                0.252,
                r,
                0,
                0,
                Math.PI * 0.5,
            );

            builder.geometry(
                m,
                silver,
                rim,
                s * (w + 0.034),
                r,
                z,
                r * 0.656,
                r * 0.656,
                1,
                -s * Math.PI * 0.5,
            );

            builder.geometry(
                m,
                0x53_59_60,
                rim,
                s * (w + 0.036),
                r,
                z,
                r * 0.446,
                r * 0.446,
                1,
                -s * Math.PI * 0.5,
            );
        }

        const post = (z, v, c, d = 0.084) => {
            let rodOffset;

            if (tidy) {
                rodOffset = 0.012;
            } else {
                rodOffset = z > 1 ? 0.126 : 0.059;
            }

            return builder.rod(
                m,
                c,
                [s * (w - 0.079), sill + rodOffset, z],
                [s * (roofW + 0.004), h - 0.05, v],
                d,
            );
        };

        post(base + 0.09, a + 0.041, paint);
        post(0.206, 0.269, classic ? paint : black, 0.123);

        if (large || k === 1) {
            post(1.11, 1.024, black, 0.058);
        }

        post(tail - 0.085, b - 0.059, paint, large ? 0.166 : 0.127);

        builder.box(
            m,
            tidy ? black : paint,
            s * (w + 0.052),
            sill + 0.127,
            base + 0.334,
            0.194,
            0.117,
            0.176,
        );

        builder.box(
            m,
            tidy ? silver : 0x65_69_74,
            s * (w + 0.002),
            low + 0.09,
            0,
            0.026,
            0.057,
            1.944,
        );

        if (tidy && !jeep) {
            continue;
        }

        for (const sign of [-1, 1]) {
            const head = sign < 0;
            const carHullY = head ? lampLevel[style] : tailLevel[style];

            const tint = head ? 0xc0_ca_cf : 0xb1_0f_16;
            const level = head ? 0.176 : 0.147;

            if (jeep) {
                builder.box(
                    m,
                    head ? black : tint,
                    s * (head ? 0.72 : 0.736),
                    carHullY,
                    sign * (e + 0.041),
                    head ? 0.231 : 0.164,
                    0.286,
                    0.054,
                );
            } else {
                builder.box(
                    m,
                    tint,
                    s * 0.602,
                    carHullY - 0.012,
                    sign * (e + 0.018),
                    0.322,
                    level * 0.77,
                    0.097,
                );

                builder.box(
                    m,
                    tint,
                    s * 0.779,
                    carHullY + 0.021,
                    sign * (e - 0.114),
                    0.114,
                    level * 0.702,
                    0.327,
                    s * sign * 0.52,
                );
            }
        }
    }

    if (jeep) {
        builder.geometry(
            m,
            black,
            tyre,
            0,
            1.053,
            e + 0.118,
            0.339,
            0.251,
            0.339,
            0,
            Math.PI * 0.5,
        );
    }

    builder.finish();
    return group.children[0].children[0].geometry;
};

const runningGear = (g, axis, r, opening, flank) => {
    const {group, m: materials, large, jeep, sphere, cube, strip, w0, low} = g;
    const {trim, chrome, paint, rim} = materials;

    for (const s of [-1, 1]) {
        for (const z of [-axis, axis]) {
            const arch = span(17, t => {
                const a = t * Math.PI;
                const y = r + opening * Math.sin(a);
                const v = z + opening * Math.cos(a);
                return [s * (flank(y, v) + 0.004), y, v];
            });

            strip(large ? trim : paint, arch, large ? 0.032 : 0.015);

            const tire = mesh(
                group,
                new T.CylinderGeometry(r, r, 0.219, 26),
                trim,
                s * (w0 - 0.115),
                r,
                z,
            );

            tire.rotation.z = Math.PI * 0.5;
            const at = s * (w0 - 0.004);

            mesh(
                group,
                new T.TorusGeometry(r * 0.872, r * 0.116, 5, 24),
                trim,
                at,
                r,
                z,
            ).rotation.y = Math.PI * 0.5;

            const face = mesh(
                group,
                new T.CircleGeometry(r * (jeep ? 0.659 : 0.774), 24),
                rim,
                at + s * 0.016,
                r,
                z,
            );

            face.rotation.y = s * Math.PI * 0.5;

            mesh(
                group,
                new T.TorusGeometry(r * (jeep ? 0.662 : 0.77), 0.008, 4, 24),
                chrome,
                at + s * 0.016,
                r,
                z,
            ).rotation.y = Math.PI * 0.5;

            sphere(chrome, at + s * 0.026, r, z, 0.021, 0.044, 0.044, 6, 5);
        }

        const l = 2 * (axis - opening);
        cube(trim, s * (w0 - 0.067), low + 0.026, 0, 0.115, 0.122, l);

        let bodyMaterial;

        if (jeep) {
            bodyMaterial = chrome;
        } else {
            bodyMaterial = large ? trim : paint;
        }

        cube(bodyMaterial, s * (w0 - 0.015), low + 0.077, 0, jeep ? 0.134 : 0.065, 0.072, l);
    }
};

const furniture = (g, steps, sill, h) => {
    const {m: materials, strip, cube, sphere} = g;
    const {trim, chrome} = materials;
    // a shallow dark tub, raised headrests, a steering wheel and a dashboard behind smoked glass
    cube(trim, 0, sill + 0.062, 0.352, 1.598, 0.096, 2.447);

    const roof = steps.at(-1),
        v = steps[0] - 0.126;

    cube(trim, 0, sill + 0.116, v, 1.556, 0.138, 0.416);
    cube(trim, 0, sill + 0.136, roof + 0.004, 1.391, 0.174, 0.431);

    for (const sign of [-1, 1]) {
        sphere(trim, sign * 0.391, sill + 0.179, 0.186, 0.234, 0.176, 0.129);
        cube(trim, sign * 0.398, sill + 0.144, 0.186, 0.374, 0.221, 0.173).rotation.x = 0.132;

        for (const z of [0.206, roof - 0.044]) {
            const y = h - (z === 0.206 ? 0.233 : 0.271);
            sphere(trim, sign * 0.392, y, z, 0.139, 0.121, 0.092, 8, 6);
            cube(trim, sign * 0.388, y - 0.124, z, 0.173, 0.11, 0.057);
        }
    }

    if (materials.driver) {
        const y = h - 0.197;
        const x = -0.391;
        sphere(materials.driver, x, y, -0.009, 0.095, 0.134, 0.112, 9, 7);
        sphere(materials.driver, x, y - 0.201, 0.024, 0.226, 0.173, 0.124, 10, 6);
        cube(materials.driver, x, y - 0.131, 0.013, 0.142, 0.144, 0.146);

        for (const sign of [-1, 1]) {
            strip(
                materials.driver,
                [
                    [x + sign * 0.169, y - 0.179, 0.004],
                    [x + sign * 0.226, y - 0.311, -0.212],
                    [x + sign * 0.131, sill + 0.167, v + 0.272],
                ],
                0.055,
                6,
            );
        }
    }

    strip(
        trim,
        span(13, t => [
            -0.393 + 0.182 * Math.sin(t * 6.283),
            sill + 0.135 + 0.182 * Math.cos(t * 6.283),
            v + 0.25 + 0.072 * Math.cos(t * 6.283),
        ]),
        0.024,
    );

    cube(trim, 0, h - 0.196, steps[0] - 0.107, 0.237, 0.066, 0.059);

    strip(
        chrome,
        [
            [0, h - 0.159, steps[0] - 0.12],
            [0, h - 0.055, steps[0] + 0.018],
        ],
        0.012,
    );
};

const fascias = g => {
    const {
        group,
        m: materials,
        e,
        large,
        jeep,
        classic,
        compact,
        tight,
        w0,
        style,
        low,
        strip,
        cube,
        sphere,
        cylinder,
    } = g;

    const {trim, chrome, paint, front, rear, plate, running = front, stop = rear} = materials;
    const line = lampLevel[style];
    const back = tailLevel[style];
    let grille;

    if (classic) {
        grille = 1.077;
    } else if (compact) {
        grille = 0.701;
    } else {
        grille = large ? 1.272 : 1.021;
    }

    let mouth;

    if (classic) {
        mouth = 0.21;
    } else if (large) {
        mouth = 0.321;
    } else {
        mouth = style === 1 ? 0.222 : 0.265;
    }

    const lip = low + 0.117;
    let centre;

    if (jeep) {
        centre = 0.716;
    } else {
        centre = classic ? 0.69 : 0.58;
    }

    cube(trim, 0, centre, -e - 0.03, grille, mouth, 0.044);

    if (jeep) {
        for (let i = 0; i < 8; i++) {
            const x = 0.141 * (i - 3.5);
            cube(paint, x, 0.718, -e - 0.055, 0.051, 0.324, 0.039);
            cube(chrome, x - 0.019, 0.707, -e - 0.076, 0.014, 0.275, 0.023);
        }
    } else if (compact) {
        cube(chrome, 0, 0.746, -e - 0.046, 1.331, 0.022, 0.021);
    } else {
        const count = classic ? 7 : 4;

        for (let i = 0; i < count; i++) {
            const y = centre + mouth * (i / (count - 1) - 0.5) * 0.913;
            cube(chrome, 0, y, -e - 0.058, grille - 0.02, i === count - 1 ? 0.023 : 0.011, 0.016);
        }
    }

    const width = large ? 1.552 : 1.441;
    const bump = tight ? 0.108 : 0.038;

    for (const s of [-1, 1]) {
        if (tight) {
            cube(trim, 0, 0.411, s * (e + 0.021), w0 * 1.974, 0.135, 0.126);
            cube(classic ? chrome : paint, 0, 0.429, s * (e + 0.082), w0 * 1.786, 0.076, 0.022);
        } else {
            const ducts = span(12, t => {
                const x = (t - 0.5) * width;
                return [x, lip - 0.023 * Math.sin(t * 3.14), s * (e + 0.053 - square(x) * 0.111)];
            });

            strip(trim, ducts, s < 0 ? 0.069 : 0.056, 6);

            strip(
                chrome,
                ducts.map(([x, y, z]) => [x, y - 0.053, z + s * 0.038]),
                0.011,
            );
        }

        let y;

        if (s === -1) {
            y = tight ? 0.491 : 0.529;
        } else if (jeep) {
            y = 0.367;
        } else if (classic) {
            y = 0.684;
        } else {
            y = large ? 0.609 : 0.566;
        }

        const z = s * (e + bump + 0.039);
        cube(trim, 0, y, z, 0.568, 0.148, 0.031);
        const face = mesh(group, new T.PlaneGeometry(0.525, 0.113), plate, 0, y, z + s * 0.02);

        if (s < 0) {
            face.rotation.y = Math.PI;
        }

        if (!jeep) {
            const rearBadgeHeight = classic ? 0.711 : 0.69;
            const badgeHeight = s === 1 ? 0.777 : rearBadgeHeight;
            sphere(chrome, 0, badgeHeight, s * (e + 0.066), 0.064, 0.052, 0.017, 7, 5);
            sphere(trim, 0, badgeHeight, s * (e + 0.078), 0.047, 0.029, 0.015, 7, 5);
        }
    }

    const corner = (s, v, y, rise, round) => {
        const dir = v > 0 ? 1 : -1;

        return [
            [s * (w0 - 0.445), y - 0.014, v + dir * 0.046],
            [s * (w0 - 0.214), y, v + dir * 0.041],
            [s * (w0 - 0.144), y + rise * 0.31, v - dir * round * 0.341],
            [s * (w0 - 0.094), y + rise * 0.72, v - dir * round * 0.725],
            [s * (w0 - 0.053), y + rise, v - dir * round],
        ];
    };

    for (const s of [-1, 1]) {
        if (tight) {
            const x = s * (w0 - 0.201);

            if (jeep) {
                cylinder(trim, x, line, -e - 0.033, 0.125, 0.061);
                cylinder(chrome, x, line, -e - 0.062, 0.105, 0.023);
                cylinder(running, x, line, -e - 0.079, 0.081, 0.013);
            } else {
                cube(trim, x, line, -e - 0.021, 0.338, 0.196, 0.079);

                for (const t of [-1, 1]) {
                    cylinder(chrome, x + 0.076 * t, line, -e - 0.063, 0.076, 0.031);
                    cylinder(running, x + 0.076 * t, line, -e - 0.082, 0.062, 0.015);
                }
            }

            const taillightWidth = jeep ? 0.153 : 0.393;
            const tailX = jeep ? s * 0.736 : s * 0.533;
            cube(trim, tailX, back, e + 0.043, taillightWidth + 0.047, jeep ? 0.337 : 0.163, 0.042);
            cube(stop, tailX, back, e + 0.068, taillightWidth, jeep ? 0.284 : 0.135, 0.026);
            cube(front, tailX, back - 0.032, e + 0.084, taillightWidth - 0.029, 0.038, 0.012);
            cube(trim, tailX, back + 0.023, e + 0.084, taillightWidth - 0.019, 0.011, 0.014);
        } else {
            const lamp = corner(s, -e, line, compact ? 0.087 : 0.074, 0.328);
            const bar = corner(s, e, back, large ? 0.082 : 0.044, 0.337);
            strip(trim, lamp, compact ? 0.073 : 0.059, 6);

            strip(
                chrome,
                lamp.map(([x, y, z]) => [x + s * 0.017, y - 0.024, z - 0.022]),
                0.036,
                6,
            );

            strip(
                running,
                lamp.map(([x, y, z]) => [x + s * 0.033, y + 0.018, z - 0.047]),
                0.016,
            );

            strip(rear, bar, 0.066, 6);

            strip(
                trim,
                bar.map(([x, y, z]) => [x + s * 0.028, y + 0.012, z + 0.037]),
                0.031,
            );

            strip(
                stop,
                bar.map(([x, y, z]) => [x + s * 0.051, y + 0.027, z + 0.054]),
                0.017,
            );

            if (compact || style === 2) {
                strip(
                    stop,
                    [
                        [s * 0.576, back, e + 0.079],
                        [0, back - 0.021, e + 0.082],
                    ],
                    0.025,
                );
            }

            if (style === 1 || large) {
                const [, y, z] = bar[3];

                strip(
                    stop,
                    [
                        [s * (w0 - 0.048), y, z],
                        [s * (w0 - 0.049), y + 0.172, z - 0.112],
                    ],
                    0.031,
                );
            }

            const grilleEdge = s * 0.639;

            const scoop = [
                [-0.077, 0.051],
                [-0.058, 0.082],
                [0.076, 0.071],
                [0.096, -0.071],
                [0.052, -0.099],
                [-0.018, -0.091],
                [-0.077, 0.051],
            ];

            const intake = scoop.map(([u, t]) => [
                grilleEdge + u * s,
                low + 0.224 + t,
                -e - 0.019 + u * 0.36,
            ]);

            surface(group, trim, [intake, intake.map(() => [grilleEdge, low + 0.224, -e - 0.028])]);
            strip(trim, intake, 0.014);

            strip(
                front,
                [
                    [grilleEdge - s * 0.046, low + 0.236, -e - 0.048],
                    [grilleEdge + s * 0.055, low + 0.236, -e - 0.012],
                ],
                0.011,
            );

            strip(
                trim,
                [
                    [s * 0.589, back - 0.032, e + 0.065],
                    [s * 0.576, back - 0.114, e + 0.026],
                    [s * 0.577, low + 0.224, e + 0.021],
                    [s * 0.461, low + 0.209, e + 0.043],
                ],
                0.006,
            );
        }

        cube(rear, s * (w0 - 0.298), low + 0.151, e + 0.021, 0.178, 0.034, 0.023);

        if (s < 0 || style === 2 || style === 0) {
            cylinder(chrome, s * 0.538, low + 0.043, e + 0.041, 0.055, 0.149, 10);
            cylinder(trim, s * 0.538, low + 0.043, e + 0.119, 0.046, 0.017, 10);
        }
    }

    if (!tight) {
        strip(
            chrome,
            [
                [-0.725, back - 0.116, e + 0.011],
                [0, back - 0.12, e + 0.045],
                [0.725, back - 0.116, e + 0.011],
            ],
            0.014,
        );
    }
};

const expeditionKit = (g, h) => {
    const {m: materials, e, cube, strip, cylinder, group} = g;
    const {trim, paint, chrome} = materials;
    cube(trim, 0, 0.987, e + 0.068, 0.524, 0.456, 0.129);
    cylinder(trim, 0, 1.062, e + 0.168, 0.349, 0.212, 28);
    cylinder(paint, 0, 1.062, e + 0.281, 0.274, 0.021, 24);
    mesh(group, new T.TorusGeometry(0.267, 0.017, 5, 24), chrome, 0, 1.062, e + 0.302);

    for (const s of [-1, 1]) {
        const x = s * 0.682;

        strip(
            trim,
            [
                [x, h + 0.01, -0.565],
                [x, h + 0.173, -0.565],
                [x, h + 0.173, 1.463],
                [x, h + 0.012, 1.463],
            ],
            0.028,
        );

        cube(trim, x, h + 0.112, 0.424, 0.028, 0.113, 2.037);

        for (let j = 0; j < 4; j++) {
            cube(trim, x, h + 0.129, j * 0.421 - 0.114, 0.026, 0.153, 0.035);
        }
    }

    for (let j = 0; j < 6; j++) {
        cube(trim, 0, h + 0.089, 0.399 * j - 0.545, 1.397, 0.038, 0.066);
    }
};

const skiBox = (g, h) => {
    const {m, cube, strip, group} = g;
    const luggage = m.cargo || m.trim;

    for (const at of [0.024, 1.141]) {
        cube(luggage, 0, h + 0.102, at, 1.309, 0.047, 0.09);
    }

    const heights = [
        [-0.566, 0.05, 0.015],
        [-0.475, 0.301, 0.067],
        [-0.27, 0.392, 0.136],
        [0.09, 0.425, 0.174],
        [0.68, 0.434, 0.196],
        [1.26, 0.406, 0.163],
        [1.501, 0.31, 0.122],
        [1.591, 0.092, 0.047],
    ];

    const rows = heights.map(([z, w, d]) =>
        span(12, t => [
            w * Math.sin(Math.PI * 2 * t),
            h + 0.22 + d * (Math.cos(Math.PI * 2 * t) * 0.81 + 0.14),
            z,
        ]),
    );

    surface(group, luggage, rows, true);

    for (const s of [-1, 1]) {
        strip(
            luggage,
            heights.map(([z, w]) => [s * w, h + 0.224, z]),
            0.009,
        );
    }
};

const bicyclePart = (o, color) => {
    o.userData.col = color;
    return o;
};

const bicycle = (group, mat, h) => {
    const rig = new T.Group();
    const origin = h + 0.102;
    const cx = 0.11;
    const cz = 0.503;
    const rubber = 0x17_18_1c;
    const steel = 0xab_b4_be;
    const frame = 0xec_55_27;

    const link = (col, r, ...points) => bicyclePart(tube(rig, mat, points, r, 5), col);
    const point = (z, y, x = 0) => [cx + x, origin + y, cz + z];

    const ring = (x, y, z, rad, width, col) => {
        const g = new T.TorusGeometry(rad, width, 4, 19);
        bicyclePart(mesh(rig, g, mat, x, y, z), col).rotation.y = Math.PI / 2;
    };

    for (const z of [-0.04, 1.14]) {
        bicyclePart(box(rig, mat, 0, origin, z, 1.321, 0.051, 0.081), rubber);
    }

    bicyclePart(box(rig, mat, ...point(0, 0.028), 0.132, 0.061, 2.073), steel);
    const rear = point(0.542, 0.394);
    const hub = point(0.093, 0.401);
    const saddle = point(0.214, 0.886);
    const front = point(-0.556, 0.394);

    for (const [x, y, z] of [rear, front]) {
        ring(x, y, z, 0.328, 0.031, rubber);
        ring(x, y, z, 0.293, 0.012, steel);

        for (let i = 0; i < 9; i++) {
            const a = (i / 9) * Math.PI * 2;
            link(steel, 0.004, [x, y, z], [x, y + 0.294 * Math.cos(a), z + 0.294 * Math.sin(a)]);
        }
    }

    link(frame, 0.021, hub, point(-0.357, 0.791), point(0.193, 0.759), hub);

    for (const sign of [-1, 1]) {
        const x = sign * 0.045;
        link(rubber, 0.018, point(-0.556, 0.394, x), point(-0.381, 0.747, x * 0.37));
        link(frame, 0.013, point(0.193, 0.759), point(0.542, 0.394, x), point(0.093, 0.401, x));
    }

    link(rubber, 0.017, point(0.182, 0.75), saddle);
    bicyclePart(box(rig, mat, ...saddle, 0.142, 0.043, 0.245), rubber);
    const stem = point(-0.407, 0.952);
    link(rubber, 0.018, point(-0.363, 0.79), stem);
    link(steel, 0.017, point(-0.362, 0.993, -0.331), stem, point(-0.362, 0.993, 0.331));
    link(rubber, 0.019, point(-0.312, 0.067), point(-0.149, 0.604));
    ring(cx + 0.071, origin + 0.403, cz + 0.092, 0.094, 0.01, rubber);

    for (const s of [-1, 1]) {
        link(
            steel,
            0.013,
            point(0.093, 0.401, 0.063 * s),
            point(0.227 * s, 0.388, 0.096 * s),
            point(0.227 * s, 0.388, 0.182 * s),
        );
    }

    const colors = [];

    for (const obj of rig.children) {
        const c = new T.Color(obj.userData.col);

        for (let k = 0; k < obj.geometry.attributes.position.count; k++) {
            colors.push(c.r, c.g, c.b);
        }
    }

    mergeMeshes(rig);
    const model = rig.children[0];
    model.geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    group.add(model);
};

export const buildDetailedCar = (style, materials) => {
    const k = style % 3;
    const large = k === 2;
    const classic = style === 3;
    const jeep = style === 5;
    const compact = style === 4;
    const {paint, glass, trim, chrome, rear, shade} = materials;
    const group = new T.Group();

    const e = carLengths[k] * 0.5,
        r = large ? 0.359 : 0.328;

    const axle = [1.364, 1.276, 1.355][k];
    const [base, a, b, tail, sill, h, roofW] = profiles[style];
    const tight = classic || jeep;
    let low;

    if (large) {
        low = 0.252;
    } else {
        low = classic ? 0.24 : 0.171;
    }

    let w0;

    if (classic) {
        w0 = 0.87;
    } else {
        w0 = compact ? 0.884 : 0.916;
    }

    const bezel = large ? 0.056 : 0.039;
    const radius = r + bezel;
    const strip = (mat, pts, width = 0.01, n = 4) => tube(group, mat, pts, width, n);
    const cube = (mat, ...dimensions) => box(group, mat, ...dimensions);

    const sphere = (mat, x, y, z, width, height, depth, n = 9, rings = 6) => {
        const part = mesh(group, new T.SphereGeometry(1, n, rings), mat, x, y, z);
        part.scale.set(width, height, depth);
        return part;
    };

    const cylinder = (mat, x, y, z, cylinderRadius, depth, n = 18) => {
        const part = mesh(
            group,
            new T.CylinderGeometry(cylinderRadius, cylinderRadius, depth, n),
            mat,
            x,
            y,
            z,
        );

        part.rotation.x = Math.PI * 0.5;
        return part;
    };

    const middle = z => sill + (tight ? 0 : (0.104 * (z - base)) / (tail - base));

    const standardDrop = large ? 0.098 : 0.148;
    const frontDrop = tight ? 0.043 : standardDrop;
    const rearDrop = tight ? 0.046 : 0.072;

    const crown = z => {
        const height = middle(clamp(z, base, tail));

        if (z < base) {
            return height - frontDrop * edge(z, base, -e) ** 1.89;
        }

        return z > tail ? height - rearDrop * edge(z, tail, e) ** 1.54 : height;
    };

    let rearReach;

    if (classic) {
        rearReach = 0.172;
    } else if (jeep) {
        rearReach = 0.201;
    } else if (large) {
        rearReach = 0.208;
    } else {
        rearReach = compact ? 0.272 : 0.136;
    }

    const radiusZ = tight ? 0.202 : 0.408;
    const inset = tight ? 0.114 : 0.219;

    const width = z =>
        w0 +
        (tight ? 0.009 : 0.019) * Math.exp(-square((Math.abs(z) - axle) / 0.46)) -
        inset * square(edge(Math.abs(z), e - radiusZ, e));

    const flank = (y, z) => {
        const t = clamp((y - low) / (crown(z) - low), 0, 1);

        return (
            width(z) -
            (0.061 * square(edge(t, 0.33, 0)) +
                0.016 * square(edge(t, 0.12, 0.43)) +
                0.063 * square(edge(t, 0.884, 1)))
        );
    };

    const sliceZ = [];

    for (const s of [-1, 1]) {
        for (const z of [
            e,
            e - 0.044,
            e - 0.108,
            e - 0.213,
            e - 0.375,
            e - 0.52,
            0.81,
            0.56,
            0.297,
            0.049,
        ]) {
            sliceZ.push(z * s);
        }

        sliceZ.push(s * (axle - radius - 0.004), s * (axle + radius + 0.004));

        for (let i = 0; i < 17; i++) {
            sliceZ.push(s * axle + Math.cos((Math.PI * i) / 16) * radius);
        }
    }

    sliceZ.push(a, b, base, tail);
    sliceZ.sort((x, y) => x - y);
    const cuts = sliceZ.filter((z, i, l) => !i || z > l[i - 1] + 0.0001);

    const shoulder = z => {
        const high = crown(z);
        const gap = Math.abs(Math.abs(z) - axle);
        const hole = gap <= radius + 0.0001;
        const cut = hole ? r + Math.sqrt(Math.max(0, radius * radius - gap * gap)) : low;

        return [cut, 0, 0.112, 0.41, 0.61, 0.787, 0.866, 0.924, 0.976, 1].map((t, j) => {
            const y = j ? Math.max(cut, mix(low, high, t)) : cut;
            const x = flank(y, z);
            return [x - (j ? 0 : 0.094), y, z];
        });
    };

    const ridge = tight ? 0.012 : 0.051;
    const top = (x, z) => crown(z) + ridge * (1 - square(x / (width(z) - 0.062))) + 0.012;

    const section = z => {
        const right = shoulder(z);

        const centre = [-0.82, -0.702, -0.58, 0, 0.58, 0.702, 0.82].map(t => {
            const x = t * (width(z) - 0.062);
            const y = top(x, z) - (Math.abs(t) === 0.702 && !tight ? 0.019 : 0);
            return [x, y, z];
        });

        const left = right.map(([x, y, pointZ]) => [-x, y, pointZ]);
        right.reverse();
        return [...left, ...centre, ...right];
    };

    surface(
        group,
        paint,
        cuts.map(z => section(z)),
        true,
    );

    for (const sign of [-1, 1]) {
        const z = sign * e;
        const shell = section(z).slice(1, -1);
        shell.push(shell[0]);

        const cap = shell.map(([x, y, pointZ]) => [
            x * 0.811,
            mix(y, 0.541, 0.87),
            pointZ + sign * 0.026,
        ]);

        surface(
            group,
            paint,
            [shell, cap, cap.map(({2: pointZ}) => [0, 0.542, pointZ + sign * 0.012])],
            sign < 0,
        );
    }

    cube(trim, 0, low + 0.031, 0, 1.216, 0.124, 2 * e - 0.307);

    const geometries = {
        group,
        m: materials,
        e,
        large,
        jeep,
        classic,
        compact,
        tight,
        w0,
        style,
        low,
        strip,
        cube,
        sphere,
        cylinder,
    };

    runningGear(geometries, axle, r, radius, flank);

    const windows = z => {
        let f;

        if (z < a) {
            f = edge(z, base, a);
        } else {
            f = z > b ? edge(z, tail, b) : 1;
        }

        const n = edge(z, a, b);
        const bottom = crown(z) + 0.014;
        const height = bottom + f * (h - bottom - (tight ? 0.036 : 0.069) * square(n * 2 - 1));

        return {
            f,
            bottom,
            height,
            side: width(z) - 0.041,
            upper: mix(width(z) - 0.059, roofW + 0.032 * square(n * 2 - 1), f),
        };
    };

    const cornice = (u, z) => {
        const {upper, height} = windows(z);
        return [upper * u, height + (tight ? 0.028 : 0.041) * (1 - u * u), z];
    };

    const roofZ = span(tight ? 4 : 8, t => mix(a, b, t));
    const rows = [base, mix(base, a, 0.51), ...roofZ, mix(b, tail, 0.48), tail];

    const panes = rows.map(z => {
        const {height, bottom, side, upper} = windows(z);
        const waist = sign => [sign * side, bottom, z];

        const innerShoulder = sign => [
            sign * (mix(side, upper, 0.53) + 0.017),
            mix(bottom, height, 0.53),
            z,
        ];

        return [
            waist(-1),
            innerShoulder(-1),
            ...[-1, -0.74, 0, 0.74, 1].map(u => cornice(u, z)),
            innerShoulder(1),
            waist(1),
        ];
    });

    for (const part of [panes.slice(0, 3), panes.slice(-3)]) {
        surface(
            group,
            glass,
            part.map(pointRadius => pointRadius.slice(2, -2)),
            true,
        );
    }

    for (const s of [-1, 1]) {
        const side =
            s < 0
                ? panes.map(pointRadius => pointRadius.slice(0, 3))
                : panes.map(pointRadius => pointRadius.slice(-3));

        surface(group, glass, side, true);
        const pillar = s < 0 ? 2 : 6;

        for (const front of [true, false]) {
            const pts = front ? panes.slice(0, 3) : panes.slice(-3);

            if (!front) {
                pts.reverse();
            }

            const trimColor = (front && compact) || jeep ? trim : paint;
            const dir = front ? 1 : -1;

            const frame = pts.map((row, i) => {
                const [x, y, z] = row[pillar],
                    end = i === 0;

                const reach = front ? 0.057 : rearReach * (end ? 1.189 : 0.854);

                const dz = end ? -0.038 : 0.03;

                return [
                    [x - s * 0.079, y + dz * 0.46, z - dir * 0.018],
                    [x - s * 0.049, y + dz, z - dir * 0.039],
                    [x + s * 0.004, y + dz, z - dir * 0.038],
                    [x + s * 0.032, y + dz * 0.85, z - dir * 0.003],
                    [x + s * 0.028, y + dz * 0.69, z + dir * (reach - 0.027)],
                    [x + s * 0.016, y + dz * 0.55, z + dir * reach],
                    [x - s * 0.017, y - 0.021, z + dir * (reach + 0.018)],
                ];
            });

            surface(group, trimColor, frame);

            strip(
                trim,
                frame.map(row => row[0]),
                0.012,
            );

            strip(
                tight ? chrome : trim,
                frame.map(row => row[5]),
                0.012,
            );
        }

        strip(
            trim,
            roofZ.map(z => {
                const [x, y, v] = cornice(s, z);
                return [x + s * 0.018, y - 0.035, v];
            }),
            0.014,
        );

        const rail = rows.map(z => [s * (width(z) - 0.036), crown(z) + 0.018, z]);
        strip(tight ? chrome : trim, rail, 0.019);

        if (!compact) {
            strip(
                chrome,
                rail.map(([x, y, z]) => [x + s * 0.004, y - 0.012, z]),
                0.009,
            );
        }

        const post = (z, d, mat, rad) => {
            const lo = windows(z);
            const hi = windows(z + d);

            const path = [
                [s * lo.side, lo.bottom, z],
                [
                    s * (mix(lo.side, hi.upper, 0.52) + 0.018),
                    mix(lo.bottom, hi.height, 0.52),
                    z + d * 0.52,
                ],
                [s * hi.upper, hi.height - 0.014, z + d],
            ];

            surface(
                group,
                mat,
                path.map(([x, y, pointZ]) =>
                    [
                        [-0.016, -1],
                        [-0.004, -1],
                        [0.009, -0.82],
                        [0.009, 0.82],
                        [-0.004, 1],
                        [-0.019, 1],
                    ].map(([u, v]) => [x + s * u, y, pointZ + rad * v]),
                ),
            );
        };

        const split = classic ? 0.132 : 0.221;
        post(split, 0.043, classic ? paint : trim, 0.059);

        if (large || k === 1) {
            post(
                large ? 1.175 : 0.963,
                jeep ? 0.041 : -0.137,
                jeep ? paint : trim,
                jeep ? 0.068 : 0.035,
            );
        }

        if (large || classic) {
            const o = large ? 0.642 : 0.539;

            strip(
                jeep ? trim : chrome,
                [
                    [s * o, h - 0.021, a + 0.039],
                    [s * o, h + 0.077, a + 0.261],
                    [s * o, h + 0.077, b - 0.19],
                    [s * o, h - 0.019, b],
                ],
                0.028,
            );
        }

        // door cuts follow the stamped panels and the rear arch
        const seam = (pos, y) => [s * (flank(y, pos) + 0.004), y, pos];

        for (const z of [base + 0.201, split, axle - 0.135]) {
            const door = span(7, t => {
                const back = z > 1;

                const u =
                    z + (back ? -edge(t, 0.067, 0.496) * 0.361 : t * t * (z < 0 ? 0.069 : -0.01));

                return seam(u, mix(crown(z) - 0.01, low + 0.096, t));
            });

            strip(trim, door, 0.005);
        }

        for (const t of [split - 0.145, axle - 0.407]) {
            const y = crown(t) - 0.101;
            const x = s * flank(y, t);
            cube(trim, x, y, t, 0.027, 0.039, 0.191);

            cube(
                large || classic ? chrome : paint,
                x + s * 0.021,
                y + 0.006,
                t,
                0.036,
                0.034,
                0.164,
            );
        }

        const y = sill + 0.123,
            z = base + 0.31;

        strip(
            trim,
            [
                [s * (w0 - 0.056), y - 0.098, z - 0.047],
                [s * (w0 + 0.026), y - 0.038, z],
            ],
            0.039,
        );

        sphere(trim, s * (w0 + 0.075), y, z, 0.146, 0.069, 0.092);
        sphere(compact ? trim : paint, s * (w0 + 0.075), y + 0.025, z - 0.014, 0.149, 0.061, 0.092);
        sphere(chrome, s * (w0 + 0.069), y, z + 0.079, 0.12, 0.053, 0.017);

        for (const line of [0.267, 0.832]) {
            if (line < 0.5 && !classic && !large) {
                continue;
            }

            const run = span(12, t => {
                const spanZ = mix(-axle + r + 0.104, axle - r - 0.087, t);
                return seam(spanZ, mix(low, crown(spanZ), line));
            });

            let stripMaterial;

            if (line > 0.5) {
                stripMaterial = paint;
            } else {
                stripMaterial = classic ? chrome : trim;
            }

            strip(stripMaterial, run, line > 0.5 ? 0.009 : 0.022);
        }
    }

    const roof = compact || jeep ? trim : paint;

    const canopy = roofZ.map(z => {
        const row = [-1, -0.964, -0.89, -0.64, 0, 0.64, 0.89, 0.964, 1];

        return row.map(u => {
            const [x, y] = cornice(u, z);
            let dy;

            if (Math.abs(u) === 1) {
                dy = -0.036;
            } else {
                dy = Math.abs(u) > 0.96 ? 0.009 : 0.041;
            }

            return [x + u * 0.026, y + dy, z];
        });
    });

    surface(group, roof, canopy, true);

    for (const [row, sign] of [
        [canopy[0], -1],
        [canopy.at(-1), 1],
    ]) {
        const detailedCarEdge = row.map(([x, y, z]) => [x, y - 0.053, z + sign * 0.024]);
        surface(group, roof, [row, detailedCarEdge]);
        strip(trim, detailedCarEdge, 0.016);

        strip(
            trim,
            row.map(([x, y, z]) => [x, y - 0.081, z + sign * 0.054]),
            0.012,
        );
    }

    furniture(geometries, roofZ, sill, h);
    fascias(geometries);

    if (jeep) {
        expeditionKit(geometries, h);
    }

    if (style === 2) {
        skiBox(geometries, h);

        if (materials.bike) {
            bicycle(group, materials.bike, h);
        }
    }

    if (style === 4 || style === 2 || style === 1) {
        cube(roof, 0, h - 0.046, b + 0.077, roofW * 2, 0.067, 0.258);
    }

    if (!jeep) {
        cube(materials.stop || rear, 0, h - 0.054, b + 0.116, 0.414, 0.026, 0.057);
    }

    const ao = mesh(group, new T.PlaneGeometry(3.43, (6 * axle) / 1.35), shade, 0, 0.034, 0);
    ao.rotation.x = -Math.PI * 0.5;
    mergeMeshes(group);
    return group;
};
