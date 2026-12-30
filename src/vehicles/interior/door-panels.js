import * as T from 'three';

import {TAU} from '../../core/planar.js';
import {mesh, box, surface, basic, standard} from '../../engine/geometry/primitives.js';
import {steps, span, line, stations} from '../exterior/bodywork.js';

import {buildPassengerSeat} from './cabin.js';
import {stitched, textile} from './fabrics.js';

const diamond = (v, e) => Math.sign(v) * Math.abs(v) ** e;

// folded visors, retaining clips and the overhead map lights sit above the frit
const pod = (k, y) =>
    steps(44, t => {
        const a = TAU * t;

        return [
            0.311 + 0.128 * diamond(Math.cos(a), 0.628) * k,
            y,
            -0.395 + 0.105 * diamond(Math.sin(a), 0.523) * k,
        ];
    });

export const buildDoorPanels = (group, palette, h) => {
    const {pad, punch, stripe, tin, cloth, plastic} = palette;
    const headliner = stitched(h ? 0x89_87_83 : 0x9c_9b_97, 'grain', 6.3, 6.1, 0.867);

    const black = standard(0x07_0b_0e, 0.174, 0.323),
        metal = standard(0x93_98_9b, 0.648, 0.226);

    const carbon = standard(0x68_70_78, 0.344, 0.415, {map: textile('weave', 3, 0.46)});
    const meshwork = textile('perforated', 0.82, 0.74);

    const alloy = standard(0xb7_b5_ae, 0.485, 0.391, {
        map: meshwork,
        bumpMap: meshwork,
        bumpScale: 0.00043,
    });

    const symbol = basic(0xe4_f0_f3);
    const strip = basic(h ? 0x74_b0_e5 : 0xcf_2e_24);

    const sideGlass = standard(0x6f_80_88, 0.36, 0.15, {
        transparent: true,
        opacity: 0.073,
        depthWrite: false,
        forceSinglePass: true,
    });

    const addBox = (...v) => box(group, ...v);
    const addLine = (m, r, points, n = 6) => line(group, m, r, points, n);

    const pillar = s => {
        const paths = h
            ? [
                  [-0.231, 0.799, -0.859, 0.058],
                  [-0.172, 0.777, -0.822, 0.05],
                  [-0.074, 0.744, -0.724, 0.035],
                  [0.195, 0.686, -0.489, 0.029],
                  [0.332, 0.664, -0.326, 0.039],
                  [0.349, 0.654, -0.182, 0.04],
              ]
            : [
                  [-0.234, 0.794, -0.942, 0.056],
                  [-0.172, 0.784, -0.882, 0.046],
                  [-0.074, 0.759, -0.765, 0.035],
                  [0.195, 0.691, -0.476, 0.028],
                  [0.323, 0.663, -0.301, 0.037],
                  [0.338, 0.648, -0.147, 0.041],
              ];

        const section = stations(paths, 4).map(([v, u, z, r]) => {
            const x = 0.334 + u * s;

            return [
                [x + s * r, v, z + 0.014],
                [x + s * r, v, z + 0.043],
                [x + s * (r - 0.004), v, z + 0.048],
                [x - s * (r - 0.012), v, z + 0.049],
                [x - s * r, v, z + 0.042],
                [x - s * r, v, z - 0.011],
                [x + s * r, v, z - 0.014],
            ];
        });

        surface(group, headliner, section);

        addLine(
            cloth,
            0.006,
            section.map(q => q[0]),
        );

        addLine(
            black,
            0.012,
            section.map(q => q[5]),
        );

        addLine(
            cloth,
            0.0034,
            section.map(q => q[6]),
        );

        const root = section[3][4];

        const speaker = mesh(
            group,
            new T.CylinderGeometry(0.026, 0.028, 0.011, 24),
            punch,
            root[0] + s * 0.012,
            root[1],
            root[2] + 0.016,
        );

        speaker.rotation.set(1.11, 0, s * 0.412);

        mesh(
            group,
            new T.TorusGeometry(0.025, 0.0018, 4, 24),
            metal,
            speaker.position.x,
            speaker.position.y + 0.003,
            speaker.position.z + 0.006,
        ).rotation.y = -s * 0.443;

        surface(group, sideGlass, [
            section.map(q => q[0]),
            section.map(([p]) => [p[0], p[1], 0.107]),
        ]);

        const x = 0.33 + s * 0.785;
        addBox(cloth, x, -0.565, -0.255, 0.148, 0.81, 1.632, 0.028);
        addBox(headliner, x - 0.124 * s, 0.342, -0.191, 0.12, 0.068, 0.828, 0.03);
        addBox(black, x - 0.058 * s, 0.009, 0.156, 0.089, 0.659, 0.145, 0.041);
        addBox(headliner, x - 0.084 * s, 0.152, 0.176, 0.059, 0.394, 0.124, 0.028);

        addLine(headliner, 0.011, [
            [x - 0.123 * s, 0.323, -0.179],
            [x - 0.155 * s, 0.293, -0.166],
            [x - 0.158 * s, 0.291, -0.047],
            [x - 0.124 * s, 0.331, -0.036],
        ]);
    };

    for (const s of [-1, 1]) {
        pillar(s);
        const x = 0.334 + s * 0.789;
        const base = (z, y, d = 0) => [x - s * d, y, z];

        const belt = stations(
            [
                [-0.971, -0.156, 0.027],
                [-0.862, -0.161, 0.052],
                [-0.643, -0.172, 0.078],
                [-0.406, -0.171, 0.082],
                [-0.128, -0.167, 0.083],
                [0.196, -0.152, 0.073],
            ],
            5,
        );

        const profile = belt.map(([z, y, d]) => [
            base(z, y - 0.021),
            base(z, y - 0.002, 0.027),
            base(z, y + 0.004, 0.04),
            base(z, y + 0.003, d - 0.018),
            base(z, y - 0.001, d - 0.009),
            base(z, y - 0.017, d),
            base(z, y - 0.065, d + 0.008),
            base(z, y - 0.098, d + 0.011),
            base(z, y - 0.11, d - 0.005),
        ]);

        surface(group, pad, profile);

        addLine(
            cloth,
            0.0062,
            profile.map(q => q[1]),
        );

        addBox(black, x - s * 0.043, -0.206, -0.768, 0.082, 0.059, 0.213, 0.019);

        addBox(plastic, x - s * 0.034, -0.157, -0.81, 0.087, 0.115, 0.118, 0.019).rotation.x =
            0.293;

        addLine(
            black,
            0.004,
            profile.map(q => q.at(-2)),
        );

        addLine(
            plastic,
            0.0011,
            profile.map(q => q[4]),
        );

        const contour = stations(
            [
                [-0.924, -0.234, 0.065],
                [-0.802, -0.249, 0.039],
                [-0.66, -0.274, 0.074],
                [-0.391, -0.291, 0.095],
                [-0.124, -0.295, 0.091],
                [0.142, -0.271, 0.084],
            ],
            5,
        );

        surface(
            group,
            h ? carbon : plastic,
            contour.map(([z, y, d]) => [
                base(z, -0.211, d - 0.019),
                base(z, y + 0.016, d + 0.004),
                base(z, y, d + 0.006),
                base(z, y - 0.007, d),
            ]),
        );

        addLine(
            black,
            0.0047,
            contour.map(([z, y, d]) => base(z, y - 0.006, d + 0.005)),
        );

        addLine(
            strip,
            0.0015,
            contour.map(([z, y, d]) => base(z, y - 0.009, d + 0.004)),
        );

        const card = contour.map(([z, y, d]) => [
            base(z, y - 0.007, d - 0.009),
            base(z, y - 0.032, d + 0.008),
            base(z, y - 0.093, d + 0.019),
            base(z, y - 0.141, d + 0.033),
            base(z, -0.532, d - 0.012),
        ]);

        surface(group, h ? punch : stripe, card);

        const socket = (k, d) =>
            steps(28, t => {
                const a = t * TAU;
                const rear = diamond(Math.cos(a), h ? 0.492 : 0.621);
                const elev = diamond(Math.sin(a), h ? 0.68 : 0.521);
                const z = -0.511 + k * 0.073 * rear - k * 0.014 * elev;

                return base(
                    z,
                    -0.226 + elev * k * 0.034 - 0.005 * rear,
                    0.101 + d - 0.014 * rear * rear,
                );
            });

        surface(group, black, [
            socket(1.474, -0.021),
            socket(1.29, -0.008),
            socket(1.13, -0.003),
            socket(0.2, -0.005),
            socket(0, -0.004),
        ]);

        surface(group, metal, [
            socket(1.099, -0.008),
            socket(1.069, 0.003),
            socket(1, 0.006),
            socket(0.816, 0.004),
            socket(0.741, 0.001),
            socket(0.701, -0.004),
        ]);

        surface(group, black, [socket(0.744, 0.003), socket(0.642, -0.002), socket(0.18, -0.004)]);

        surface(
            group,
            tin,
            span(-0.571, -0.467, 14).map(z => {
                const y = -0.217 - 0.086 * (z + 0.514);
                const depth = 0.102 + 0.005 * Math.sin((z + 0.571) * 29);

                return [
                    base(z, y - 0.005, depth - 0.008),
                    base(z, y - 0.007, depth),
                    base(z, y + 0.002, depth + 0.003),
                    base(z, y + 0.008, depth - 0.001),
                ];
            }),
        );

        const mode = h ? 0.384 : 0.397;
        const boxRail = (z, y, d) => base(z, y - 0.021 * Math.sin(z * 3 - 0.19), d);
        const length = s < 0 ? 0.246 : 0.121;
        const bracket = s < 0 ? 0.445 : 0.451;

        // the armrest wraps under the door pull, the passenger only has one rocker
        const lip = stations(
            [
                [-0.625, 0.084, -0.046],
                [-0.59, 0.131, 0.011],
                [-0.558, 0.171, 0.025],
                [-0.317, 0.18, 0.018],
                [-0.24, 0.185, 0.021],
                [-0.141, 0.186, 0.018],
                [0.071, 0.177, 0.009],
                [0.158, 0.143, 0.001],
            ],
            4,
        );

        const padRows = lip.map(([z, d, e]) =>
            [
                [0.085, e - 0.006],
                [0.112, e],
                [d - 0.015, e - 0.003],
                [d, e - 0.009],
                [d + 0.006, e - 0.022],
                [d + 0.005, e - 0.056],
                [d - 0.002, e - 0.066],
                [0.102, -0.082],
            ].map(([u, v]) => boxRail(z, v - mode, u)),
        );

        surface(group, pad, padRows);

        addLine(
            cloth,
            0.0027,
            padRows.map(r => r[4]),
        );

        addLine(
            palette.piping,
            0.00091,
            padRows.map(r => r[5]),
        );

        const [u, v, z] = boxRail(-bracket, -mode + 0.025, 0.132);
        addBox(black, u, v, z, 0.079, 0.014, length, 0.006).rotation.x = 0.039;

        for (const dir of [-1, 1]) {
            addLine(
                metal,
                0.00132,
                span(z - length * 0.462, z + length * 0.462, 12).map(k =>
                    boxRail(k, -mode + 0.032, 0.132 + 0.036 * dir),
                ),
            );
        }

        const key = (keyX, y, keyZ) => {
            addBox(plastic, keyX, y, keyZ, 0.027, 0.014, 0.049, 0.004).rotation.x = -0.113;
            addBox(black, keyX, y + 0.002, keyZ + 0.011, 0.024, 0.006, 0.02, 0.002);
            addBox(metal, keyX, y + 0.007, keyZ + 0.018, 0.025, 0.005, 0.009, 0.002);

            addLine(
                symbol,
                0.0006,
                [
                    [keyX - 0.005, y + 0.009, keyZ - 0.012],
                    [keyX + 0.003, y + 0.009, keyZ - 0.012],
                    [keyX + 0.006, y + 0.009, keyZ - 0.007],
                    [keyX - 0.005, y + 0.009, keyZ - 0.007],
                    [keyX - 0.005, y + 0.009, keyZ - 0.012],
                ],
                4,
            );
        };

        if (s < 0) {
            for (const dir of [-1, 1]) {
                for (const i of [0, 1]) {
                    key(u + dir * 0.016, v + 0.013 - i * 0.002, z - 0.016 + 0.065 * i);
                }
            }

            for (const dir of [-1, 1]) {
                addBox(plastic, u + dir * 0.016, v + 0.009, z + 0.096, 0.028, 0.009, 0.02, 0.003);

                addBox(
                    dir < 0 ? symbol : strip,
                    u + dir * 0.016,
                    v + 0.014,
                    z + 0.096,
                    0.007,
                    0.001,
                    0.002,
                );
            }

            mesh(
                group,
                new T.CylinderGeometry(0.026, 0.028, 0.008, 26),
                metal,
                u,
                v + 0.014,
                z - 0.08,
            );

            mesh(
                group,
                new T.CylinderGeometry(0.023, 0.024, 0.008, 26),
                black,
                u,
                v + 0.018,
                z - 0.08,
            );

            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * TAU;

                addBox(
                    i % 2 ? plastic : symbol,
                    u + 0.016 * Math.cos(a),
                    v + 0.022,
                    z - 0.08 + 0.016 * Math.sin(a),
                    0.0025,
                    0.001,
                    0.0025,
                ).rotation.y = -a;
            }

            mesh(
                group,
                new T.CylinderGeometry(0.01, 0.01, 0.004, 16),
                plastic,
                u,
                v + 0.023,
                z - 0.08,
            );
        } else {
            key(u, v + 0.011, z - 0.014);
            addBox(plastic, u, v + 0.008, z + 0.034, 0.032, 0.006, 0.022, 0.003);
            addBox(symbol, u, v + 0.0114, z + 0.034, 0.008, 0.001, 0.003);
        }

        // brushed speaker grille with recessed driver
        const liner = span(-0.778, 0.098, 23).map(pointZ => [
            base(pointZ, -0.388, 0.069),
            base(pointZ, -0.436, 0.096),
            base(pointZ, -0.565, 0.119),
            base(pointZ, -0.871, 0.102),
        ]);

        surface(group, cloth, liner);

        addBox(
            black,
            ...base(-0.601, h ? -0.394 : -0.554, 0.086),
            0.117,
            0.166,
            0.207,
            0.043,
        ).rotation.x = 0.116;

        const grille = (r, p) =>
            steps(42, t => {
                const a = TAU * t;
                const horiz = diamond(Math.cos(a), 0.67);
                const elev = diamond(Math.sin(a), 0.72);

                return base(
                    -0.608 + horiz * 0.083 * r - elev * 0.013 * r,
                    (h ? -0.39 : -0.55) + 0.069 * elev * r + 0.008 * horiz * r,
                    0.149 + p - 0.003 * horiz * horiz,
                );
            });

        surface(group, black, [
            grille(1.11, -0.01),
            grille(1.073, 0.005),
            grille(0.998, 0.007),
            grille(0.96, 0.002),
        ]);

        const cone = surface(group, h ? alloy : punch, [
            grille(1, 0.004),
            grille(0.956, 0.006),
            grille(0.73, 0.006),
            grille(0.39, 0.005),
            grille(0.11, 0.005),
            grille(0, 0.0054),
        ]);

        const {position, uv} = cone.geometry.attributes;

        for (let i = 0; i < position.count; i++) {
            uv.setXY(i, position.getZ(i) * 4.81, position.getY(i) * 5.51);
        }

        addLine(h ? metal : plastic, 0.0016, grille(0.986, 0.006));

        const handrest = padRows
            .slice(16)
            .map(row => row.map(([pointX, y, pointZ]) => [pointX - 0.003 * s, y + 0.003, pointZ]));

        surface(group, h ? pad : stripe, handrest);

        surface(group, cloth, [
            padRows[0],
            padRows[0].map(([pointX, y, pointZ]) => [pointX, y - 0.007, pointZ + 0.017]),
        ]);

        addLine(
            h ? punch : palette.piping,
            0.0015,
            handrest.map(q => q[2]),
        );

        addLine(
            h ? punch : palette.piping,
            0.001,
            handrest.map(q => q[4]),
        );

        // rear side glazing, seat belt and lower door continue beyond the B pillar
        addBox(cloth, x, -0.533, 0.77, 0.162, 0.713, 1.202, 0.037);
        addBox(pad, x - 0.021 * s, -0.199, 0.772, 0.167, 0.089, 1.091, 0.028);
        addBox(punch, x - 0.068 * s, -0.32, 0.757, 0.107, 0.173, 0.942, 0.043);
        addBox(cloth, x - 0.067 * s, -0.287, 0.199, 0.139, 1.198, 0.154, 0.041);
        addBox(headliner, x - 0.098 * s, 0.119, 0.182, 0.111, 0.434, 0.126, 0.024);
        addBox(black, x - 0.137 * s, 0.089, 0.15, 0.051, 0.096, 0.073, 0.02);
        addBox(metal, x - 0.153 * s, 0.086, 0.128, 0.03, 0.021, 0.061, 0.007);

        addLine(cloth, 0.006, [
            base(0.13, 0.096, 0.164),
            base(0.11, 0.076, 0.157),
            base(0.096, -0.467, 0.144),
            base(0.127, -0.79, 0.139),
        ]);

        surface(
            group,
            cloth,
            [
                base(0.122, 0.091, 0.169),
                base(0.115, 0.058, 0.158),
                base(0.112, -0.56, 0.149),
                base(0.132, -0.798, 0.14),
            ].map(([pointX, y, pointZ]) => [
                [pointX, y, pointZ],
                [pointX, y, pointZ + 0.046],
            ]),
        );

        surface(
            group,
            sideGlass,
            [
                [-0.169, 0.019],
                [0.328, 0.107],
            ].map(([y, d]) => [base(0.157, y, d), base(1.219, y, d)]),
        );

        addBox(headliner, x - 0.089 * s, 0.314, 0.694, 0.169, 0.131, 1.286, 0.048);
        addBox(headliner, x - 0.073 * s, 0.069, 1.18, 0.181, 0.688, 0.259, 0.062);
        addBox(black, x - 0.12 * s, 0.031, 0.738, 0.064, 0.532, 0.035, 0.01);
        addBox(plastic, x - 0.144 * s, -0.487, 0.685, 0.167, 0.101, 0.836, 0.037);
        addBox(h ? pad : stripe, x - 0.116 * s, -0.362, 0.701, 0.074, 0.148, 0.81, 0.053);
    }

    addBox(headliner, 0.335, 0.402, 0.411, 1.547, 0.124, 1.948, 0.051);
    addBox(cloth, 0.302, -0.986, 0.046, 1.802, 0.097, 2.677, 0.017);
    addBox(cloth, 0.335, -0.618, 1.114, 1.521, 0.716, 0.333, 0.053);
    addBox(pad, 0.335, -0.322, 1.111, 1.4, 0.258, 0.25, 0.074);
    addBox(punch, 0.303, -0.47, 0.951, 1.194, 0.621, 0.28, 0.119).rotation.x = 0.226;
    addBox(pad, 0.335, -0.73, 0.776, 1.361, 0.193, 0.499, 0.077);

    for (const s of [-1, 1]) {
        addBox(pad, 0.334 + s * 0.456, -0.125, 1.065, 0.233, 0.177, 0.165, 0.053);
    }

    addBox(cloth, 0.334, 0.306, 1.304, 1.538, 0.132, 0.179, 0.046);
    addBox(black, 0.334, -0.201, 1.317, 1.538, 0.176, 0.179, 0.043);
    addBox(sideGlass, 0.334, 0.053, 1.367, 1.463, 0.5, 0.036);
    addBox(black, 0.344, 0.408, -0.732, 0.143, 0.125, 0.089, 0.024).rotation.x = 0.401;
    addBox(cloth, 0.344, 0.388, -0.741, 0.074, 0.082, 0.041, 0.016).rotation.x = 0.401;

    addLine(cloth, 0.011, [
        [-0.39, 0.318, -0.42],
        [-0.225, 0.351, -0.495],
        [0.21, 0.366, -0.528],
        [0.553, 0.365, -0.521],
        [0.897, 0.347, -0.485],
        [1.04, 0.318, -0.418],
    ]);

    surface(group, headliner, [
        pod(1.11, 0.351),
        pod(1.041, 0.329),
        pod(0.968, 0.322),
        pod(0.75, 0.314),
        pod(0, 0.317),
    ]);

    surface(group, plastic, [
        pod(0.931, 0.326),
        pod(0.903, 0.32),
        pod(0.81, 0.314),
        pod(0.55, 0.311),
        pod(0, 0.311),
    ]);

    addLine(black, 0.00154, pod(0.931, 0.317));
    addBox(black, 0.311, 0.314, -0.419, 0.085, 0.011, 0.044, 0.005);

    for (const s of [-1, 1]) {
        const x = 0.317 + 0.362 * s;
        const light = 0.311 + s * 0.074;
        addBox(headliner, x, 0.347, -0.389, 0.436, 0.041, 0.19, 0.016);
        addBox(cloth, x, 0.327, -0.37, 0.234, 0.004, 0.119, 0.002);
        addBox(headliner, x, 0.325, -0.37, 0.228, 0.006, 0.113, 0.002);
        addBox(headliner, x, 0.322, -0.412, 0.069, 0.006, 0.014, 0.002);
        addBox(plastic, x - 0.181 * s, 0.329, -0.468, 0.021, 0.014, 0.033, 0.005);
        addBox(headliner, x + 0.181 * s, 0.335, -0.469, 0.052, 0.03, 0.046, 0.014);
        addBox(black, light, 0.314, -0.402, 0.052, 0.019, 0.095, 0.009);
        addBox(alloy, light, 0.305, -0.403, 0.043, 0.01, 0.075, 0.005);
        addBox(metal, light, 0.302, -0.413, 0.028, 0.007, 0.039, 0.003);

        for (let i = 0; i < 5; i++) {
            addBox(tin, light, 0.3, -0.438 + i * 0.013, 0.029, 0.004, 0.002, 0.001);
        }

        for (let i = 0; i < 6; i++) {
            addBox(black, 0.311 + s * 0.034, 0.303, -0.372 + i * 0.004, 0.023, 0.003, 0.0016);
        }

        addBox(black, 0.311 + s * 0.022, 0.307, -0.417, 0.035, 0.01, 0.035, 0.004);
        addBox(tin, 0.311 + s * 0.022, 0.301, -0.424, 0.011, 0.002, 0.002);
    }

    addBox(black, 0.311, 0.309, -0.377, 0.028, 0.006, 0.026, 0.002);
    addBox(headliner, 0.313, 0.349, -0.172, 0.268, 0.044, 0.194, 0.022);
    addBox(headliner, 0.311, 0.327, -0.239, 0.091, 0.012, 0.021, 0.006);
    addBox(black, 0.344, 0.446, -0.74, 0.239, 0.094, 0.084, 0.026).rotation.x = 0.455;

    for (let i = 0; i < 7; i++) {
        addBox(plastic, 0.344, 0.426 + i * 0.005, -0.694 + i * 0.002, 0.099, 0.0024, 0.006, 0.001);
    }

    const passengers = new T.Group();
    passengers.position.set(0.35, h ? -1.41 : -1.361, -0.078);
    buildPassengerSeat(passengers, palette, h, 1);

    group.add(
        ...[...passengers.children].map(o => {
            o.position.add(passengers.position);
            return o;
        }),
    );
};
