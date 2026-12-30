import * as T from 'three';

import {TAU, random} from '../../core/planar.js';
import {
    createCanvasTexture,
    standard,
    surface,
    mesh,
    box,
    mergeMeshes,
} from '../../engine/geometry/primitives.js';

import {steps, ease} from './bodywork.js';

// grooves and mould marks share the same cylindrical UV as the rubber relief
const tyres = h => {
    const dirt = random(1818);

    const map = createCanvasTexture(1024, 256, (ctx, w, l) => {
        const rubber = ctx.createImageData(w, l);

        for (let i = 0; i < rubber.data.length; i += 4) {
            const y = Math.abs(Math.trunc(i / (4 * w)) - l / 2);
            const n = (y > 67 ? 25 : 32) + dirt() * 13 - 7;
            rubber.data[i] = n;
            rubber.data[i + 1] = n + 1;
            rubber.data[i + 2] = n + 4;
            rubber.data[i + 3] = 255;
        }

        ctx.putImageData(rubber, 0, 0);

        // the shoulders and the two middle blocks drain towards opposing edges
        for (const s of [-1, 1]) {
            ctx.save();
            ctx.translate(s === 1 ? 0 : w, 128);
            ctx.scale(s, s);

            for (let j = -1; j < 65; j++) {
                const x = j * 16;

                for (const [color, dx] of [
                    ['#323337', 1],
                    ['#09090b', 0],
                ]) {
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.moveTo(x + dx, 35);
                    ctx.lineTo(x + dx + 5, 35);
                    ctx.lineTo(x + dx + 8, 55);
                    ctx.lineTo(x + dx + 7, 72);
                    ctx.lineTo(x + dx + 4, 63);
                    ctx.lineTo(x + dx + 3, 51);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.moveTo(x + dx - 1, 36);
                    ctx.lineTo(x + dx + 2, 36);
                    ctx.lineTo(x + dx + 10, 9);
                    ctx.lineTo(x + dx + 7, 13);
                    ctx.fill();
                }

                ctx.fillStyle = '#141517';
                ctx.fillRect(x + 12, 41, 1.05, 19);
                ctx.fillRect(x + 8, 22, 1.05, 11);
                ctx.fillRect(x, 1, 1.35, 7);
            }

            for (const y of [10, 33]) {
                ctx.fillStyle = '#3a3b3e';
                ctx.fillRect(0, y - 1, w, 1.1);
                ctx.fillStyle = '#09090b';
                ctx.fillRect(0, y, w, 4.6);
            }

            for (const y of [78, 81, 106, 117, 120]) {
                ctx.fillStyle = '#0e1013';
                ctx.fillRect(0, y, w, 1.4);
                ctx.fillStyle = '#2d2e31';
                ctx.fillRect(0, y + 1.4, w, 1.2);
            }

            ctx.translate(0, 128);

            for (let j = 0; j < 4; j++) {
                let marking;

                if (j % 2) {
                    marking = h ? '225/60 R18  100 H' : '225/55 R19  99 V';
                } else {
                    marking = h ? 'T E R R A I N' : 'R O A D    S P O R T';
                }

                const x = (w * (j + 0.5)) / 4;
                ctx.textAlign = 'center';
                ctx.font = '900 11px Arial';
                ctx.fillStyle = '#0c0d0f';
                ctx.fillText(marking, x, -28);
                ctx.fillStyle = '#333438';
                ctx.fillText(marking, x, -29.4);
                ctx.font = '700 5px Arial';
                ctx.fillStyle = '#292a2d';
                ctx.fillText(j % 2 ? 'RADIAL   TUBELESS' : 'OUTSIDE', x, -17.1);
                ctx.fillStyle = '#232428';

                for (let i = 0; i < 26; i++) {
                    ctx.fillRect(x - 127 + i * 1.65, -41, 1, 17);
                }
            }

            ctx.restore();
        }
    });

    map.wrapS = T.RepeatWrapping;

    const rubber = standard(0xd0_d0_d5, 0.13, 0.43, {
        map,
        bumpMap: map,
        bumpScale: 0.00144,
        envMapIntensity: 0.794,
    });

    // shade the upper tread inside the wheel well even while the tyre rotates
    rubber.customProgramCacheKey = () => 'tyre-contact';

    rubber.onBeforeCompile = shader => {
        shader.vertexShader = `varying float tyreHeight;\n${shader.vertexShader.replace(
            '#include <project_vertex>',
            `
      tyreHeight=(modelMatrix*vec4(transformed,0.)).y;
      #include <project_vertex>
    `,
        )}`;

        shader.fragmentShader = `varying float tyreHeight;\n${shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      float cover=smoothstep(.204,.366,tyreHeight);
      float contact=smoothstep(.298,.369,-tyreHeight);
      outgoingLight*=1.-.78*cover-.58*contact;
      #include <opaque_fragment>
    `,
        )}`;
    };

    return rubber;
};

// an annular wear pattern keeps the drillings and the hot face on the same rotating disc
const rotorFace = () => {
    const map = createCanvasTexture(256, 256, (ctx, w) => {
        ctx.translate(w / 2, w / 2);

        const ring = (r, k, color) => {
            ctx.lineWidth = k;
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, TAU);
            ctx.stroke();
        };

        ctx.fillStyle = '#313234';
        ctx.fillRect(-128, -128, 256, 256);
        ring(106, 42, '#838486');
        const noise = random(289);

        for (let i = 85; i < 126; i++) {
            const n = Math.trunc(104 + noise() * 66);
            ring(i, 0.83, `rgb(${n},${n},${n + 2})`);
        }

        ring(125.5, 1.3, '#c7c7c3');
        ring(86.7, 2.1, '#4d4d4c');

        for (let i = 0; i < 21; i++) {
            ctx.rotate(TAU / 21);

            for (let j = 0; j < 3; j++) {
                const x = 94 + j * 11;
                ctx.beginPath();
                ctx.arc(x, 3 * j, 1.83, 0, TAU);
                ctx.fillStyle = '#1a1b1c';
                ctx.fill();
            }
        }
    });

    return standard(0xb9_b9_ba, 0.66, 0.36, {map});
};

export const buildWheelAssembly = c => {
    const {h, root, axis, radius} = c;
    const sidewall = tyres(h);
    c.tyre = sidewall;

    const brushed = standard(h ? 0xc0_c0_bf : 0xc2_c4_c6, 0.742, 0.193, {
        envMapIntensity: h ? 1.39 : 1.75,
    });

    const alloy = standard(h ? 0x0b_0c_10 : 0x10_12_17, h ? 0.43 : 0.37, h ? 0.167 : 0.228, {
        envMapIntensity: h ? 1.065 : 0.96,
    });

    const insert = h ? null : alloy.clone();
    c.rimInsert = insert;

    const machined = standard(h ? 0x1e_20_25 : 0x41_43_48, 0.723, 0.205, {
        envMapIntensity: h ? 1.108 : 1.195,
    });

    const black = standard(0x09_0b_0f, 0.19, 0.516, {envMapIntensity: 0.47});
    const brake = rotorFace();
    c.frontRotor = brake;
    const rear = brake.clone();
    c.rearRotor = rear;
    const caliper = standard(h ? 0x66_68_69 : 0x6d_6a_69, 0.48, 0.41);
    const wheels = [];
    const rim = h ? 0.233 : 0.256;

    const make = s => {
        const disk = new T.Group();

        const revolve = (mat, profile, n = 64, cy = 0, cz = 0) => {
            const rows = profile.map(([x, r]) =>
                steps(n, t => [s * x, cy + Math.sin(t * TAU) * r, cz + s * Math.cos(t * TAU) * r]),
            );

            const {normal} = surface(disk, mat, rows).geometry.attributes;
            // close the UV seam without leaving a hard crease
            const v = new T.Vector3();
            const u = new T.Vector3();

            for (let j = 0; j < rows.length; j++) {
                const i = j * (n + 1);

                v.fromBufferAttribute(normal, i)
                    .add(u.fromBufferAttribute(normal, i + n))
                    .normalize();

                normal.setXYZ(i, v.x, v.y, v.z);
                normal.setXYZ(i + n, v.x, v.y, v.z);
            }
        };

        const circle = (m, x, r, n = 32, y = 0, z = 0) => {
            mesh(disk, new T.CircleGeometry(r, n), m, x * s, y, z).rotation.y = (s * Math.PI) / 2;
        };

        revolve(
            sidewall,
            [
                [0.096, rim - 0.005],
                [0.104, rim + 0.006],
                [0.112, rim + 0.044],
                [0.1125, radius - 0.026],
                [0.105, radius - 0.009],
                [0.092, radius - 0.001],
                [0.074, radius],
                [0.042, radius],
                [0, radius],
                [-0.046, radius],
                [-0.083, radius],
                [-0.102, radius - 0.007],
                [-0.112, radius - 0.031],
                [-0.111, rim + 0.04],
                [-0.104, rim],
                [-0.09, rim - 0.009],
            ],
            72,
        );

        revolve(alloy, [
            [0.045, rim - 0.011],
            [0.112, rim - 0.014],
            [0.115, rim - 0.01],
            [0.112, rim - 0.004],
            [0.105, rim + 0.004],
            [-0.104, rim + 0.004],
            [-0.101, rim - 0.009],
            [0.045, rim - 0.011],
        ]);

        revolve(h ? machined : brushed, [
            [0.114, rim - 0.007],
            [0.117, rim - 0.004],
            [0.116, rim],
            [0.109, rim + 0.002],
        ]);

        circle(black, -0.049, rim - 0.008, 48);

        revolve(
            machined,
            [
                [0.039, 0.174],
                [0.016, 0.174],
                [0.016, 0.158],
            ],
            48,
        );

        circle(brake, 0.039, 0.174, 48);

        revolve(
            black,
            [
                [0.039, 0.106],
                [0.064, 0.099],
                [0.069, 0.071],
                [0.101, 0.071],
            ],
            32,
        );

        revolve(
            alloy,
            [
                [0.088, 0.071],
                [0.117, 0.072],
                [0.119, 0.064],
                [0.12, 0.025],
            ],
            32,
        );

        revolve(
            h ? machined : brushed,
            [
                [0.118, 0.029],
                [0.125, 0.028],
                [0.127, 0.026],
                [0.127, 0.023],
            ],
            28,
        );

        circle(alloy, 0.126, 0.0245, 28);

        const logo = (y, z, Y, Z, w) => {
            const dy = Y - y,
                dz = z - Z,
                l = Math.hypot(dy, dz);

            box(
                disk,
                brushed,
                0.127 * s,
                (y + Y) / 2,
                (-s * (z + Z)) / 2,
                0.0019,
                w,
                l + w * 0.37,
            ).rotation.x = -s * Math.atan2(dy, dz);
        };

        if (h) {
            const letter = (i, j, k, n) =>
                logo(
                    0.003 - i * 0.003,
                    -0.017 + j * 0.0035,
                    0.003 - k * 0.003,
                    -0.017 + n * 0.0035,
                    0.0012,
                );

            letter(0, 0, 2, 0);
            letter(1, 0, 1, 1.22);
            letter(0, 1.22, 2, 1.22);

            for (const a of [2, 6]) {
                letter(2, a, 0, a + 0.75);
                letter(0, a + 0.75, 2, a + 1.5);
                letter(1.3, a + 0.26, 1.3, a + 1.24);
            }

            letter(0, 4, 2, 4.76);
            letter(2, 4.76, 0, 5.5);
            letter(0, 8.35, 2, 8.35);
            letter(2, 8.35, 2, 9.7);
        } else {
            for (const d of [-1, 1]) {
                logo(0.011, 0.013 * d, -0.013, 0, 0.0029);
                logo(0.01, 0.012 * d, 0.006, 0.007 * d, 0.0026);
            }
        }

        const pt = (a, x, r, k = 0) => [
            s * x,
            r * Math.cos(a) - k * Math.sin(a),
            r * Math.sin(a) + k * Math.cos(a),
        ];

        if (h) {
            // six open, chamfered sockets around a five-bolt hub
            for (let j = 0; j < 6; j++) {
                const a = (TAU * j) / 6;

                const rect = (r, l, w, x, lean = 0.005) =>
                    steps(20, t => {
                        const v = t * TAU;

                        const t0 = Math.cos(v),
                            t1 = Math.sin(v);

                        const u = Math.sign(t0) * Math.abs(t0) ** 0.432;
                        const k = Math.sign(t1) * Math.abs(t1) ** 0.432;
                        return pt(a, x - lean * u, r + l * u, k * w * (1 + 0.08 * u));
                    });

                const throat = rect(0.163, 0.036, 0.034, 0.127);
                const bevel = rect(0.163, 0.055, 0.057, 0.127);

                surface(disk, alloy, [
                    rect(0.163, 0.052, 0.054, 0.072),
                    rect(0.163, 0.059, 0.063, 0.12),
                    bevel,
                    throat,
                    rect(0.163, 0.036, 0.035, 0.119),
                    rect(0.163, 0.031, 0.034, 0.069),
                ]);

                const stem = [
                    [0.039, 0.02, 0.114],
                    [0.056, 0.022, 0.119],
                    [0.089, 0.031, 0.127],
                    [0.119, 0.046, 0.128],
                    [0.124, 0.043, 0.126],
                ];

                surface(
                    disk,
                    alloy,
                    stem.map(([r, k, x]) =>
                        [
                            [-k, x - 0.045],
                            [-k, x - 0.005],
                            [-k + 0.003, x],
                            [k - 0.003, x],
                            [k, x - 0.005],
                            [k, x - 0.045],
                        ].map(([u, b]) => pt(a, b, r, u)),
                    ),
                );

                for (const dir of [-1, 1]) {
                    surface(
                        disk,
                        machined,
                        stem
                            .slice(1)
                            .map(([r, k, x]) => [
                                pt(a, x - 0.004, r, dir * k),
                                pt(a, x + 0.001, r, dir * (k - 0.005)),
                            ]),
                    );

                    const ridge = [
                        [0.12, 0.042],
                        [0.132, 0.051],
                        [0.151, 0.053],
                        [0.197, 0.057],
                        [0.209, 0.055],
                    ];

                    surface(
                        disk,
                        machined,
                        ridge.map(([r, k]) => [
                            pt(a, 0.127 - 0.087 * (r - 0.161), r, dir * (k + 0.004)),
                            pt(a, 0.128 - 0.087 * (r - 0.161), r, dir * (k - 0.002)),
                        ]),
                    );
                }

                surface(
                    disk,
                    machined,
                    [
                        [0.12, 0.032],
                        [0.123, 0.028],
                    ].map(([r, k]) => [pt(a, 0.132, r, -k), pt(a, 0.133, r, k)]),
                );

                for (let l = 0; l < 6; l++) {
                    const bolt = mesh(
                        disk,
                        new T.CircleGeometry(0.0025, 6),
                        machined,
                        ...pt(a + (l - 2.5) * 0.084 + TAU / 12, 0.115, rim - 0.012),
                    );

                    bolt.rotation.y = (s * Math.PI) / 2;
                }
            }
        } else {
            // five open spokes with a polished edge, over narrower cast ribs
            revolve(
                brushed,
                [
                    [0.124, 0.026],
                    [0.126, 0.034],
                    [0.122, 0.043],
                ],
                32,
            );

            for (let j = 0; j < 5; j++) {
                const a = (TAU * j) / 5;

                const plan = [
                    [0.031, 0, 0.022, 0.124],
                    [0.037, 0.005, 0.025, 0.125],
                    [0.042, 0.012, 0.026, 0.125],
                    [0.057, 0.016, 0.026, 0.126],
                    [0.079, 0.016, 0.027, 0.125],
                    [0.195, 0.021, 0.033, 0.12],
                    [0.23, 0.022, 0.036, 0.118],
                    [0.235, 0.019, 0.036, 0.117],
                    [0.238, 0.015, 0.035, 0.116],
                    [0.24, 0, 0.035, 0.117],
                    [0.247, 0, 0.034, 0.118],
                    [0.252, 0, 0.029, 0.117],
                ];

                for (const d of [-1, 1]) {
                    const face = (x, r, k) => pt(a, x, r, d * k);

                    surface(
                        disk,
                        brushed,
                        plan.map(([r, l, k, x]) => [
                            face(x - 0.002, r, l),
                            face(x + 0.0005, r, l + 0.002),
                            face(x + 0.0013, r, k - 0.002),
                            face(x, r, k),
                        ]),
                    );

                    surface(
                        disk,
                        alloy,
                        plan.map(([r, , k, x]) => [
                            face(x - 0.001, r, k - 0.002),
                            face(x - 0.004, r, k + 0.002),
                            face(x - 0.04, r, k + 0.007),
                        ]),
                    );

                    surface(
                        disk,
                        j ? alloy : insert,
                        plan
                            .slice(0, 10)
                            .map(([r, l, , x]) => [
                                face(x - 0.001, r, l),
                                face(x - 0.009, r, l - 0.001),
                                face(x - 0.04, r, l - 0.004),
                            ]),
                    );

                    const rib = [
                        [0.066, 0.006, 0.094],
                        [0.09, 0.008, 0.091],
                        [0.137, 0.013, 0.089],
                        [0.206, 0.021, 0.083],
                        [0.234, 0.022, 0.061],
                        [0.243, 0.018, 0.048],
                    ];

                    const at = (x, r, t) => pt(a + TAU / 10, x, r, d * t);

                    surface(
                        disk,
                        alloy,
                        rib.map(([r, k, x]) => [
                            at(x - 0.04, r, k + 0.009),
                            at(x - 0.005, r, k),
                            at(x, r, k - 0.004),
                            at(x - 0.006, r, 0.003),
                            at(x - 0.018, r, 0),
                        ]),
                    );

                    surface(
                        disk,
                        machined,
                        rib.map(([r, k, x]) => [at(x - 0.003, r, k), at(x + 0.0007, r, k - 0.004)]),
                    );
                }
            }
        }

        for (let j = 0; j < 5; j++) {
            const a = (TAU * (j + (h ? 0.16 : 0))) / 5;
            const [, y, z] = pt(a, 0.127, 0.05715);

            revolve(
                black,
                [
                    [0.117, 0.0129],
                    [0.125, 0.0137],
                    [0.128, 0.011],
                    [0.12, 0.0089],
                ],
                12,
                y,
                z,
            );

            revolve(
                h ? machined : brushed,
                [
                    [0.12, 0.0088],
                    [0.13, 0.0088],
                    [0.133, 0.0064],
                ],
                6,
                y,
                z,
            );

            circle(machined, 0.133, 0.00641, 6, y, z);
        }

        mesh(
            disk,
            new T.CylinderGeometry(0.0036, 0.005, 0.021, 7),
            black,
            ...pt(0.322, 0.091, rim - 0.023),
        ).rotation.x = 0.322;

        mesh(
            disk,
            new T.CylinderGeometry(0.0036, 0.0036, 0.005, 7),
            machined,
            ...pt(0.322, 0.091, rim - 0.036),
        ).rotation.x = 0.322;

        mergeMeshes(disk);

        if (!h) {
            // a dished hub and spoke roots, with the rim still seated on the tyre
            for (const part of disk.children) {
                if (part.material === sidewall) {
                    continue;
                }

                const {position: p} = part.geometry.attributes;

                for (let i = 0; i < p.count; i++) {
                    const r = Math.hypot(p.getY(i), p.getZ(i)),
                        x = s * p.getX(i);

                    const cup = ease((x - 0.045) / 0.049) * ease((0.245 - r) / 0.154);
                    p.setX(i, s * (x - 0.027 * cup));
                }

                part.geometry.computeVertexNormals();
            }
        }

        return disk;
    };

    for (const s of [-1, 1]) {
        const shape = make(s);

        for (const front of [true, false]) {
            const pivot = new T.Group(),
                rotor = front ? shape : shape.clone();

            if (!front) {
                for (const part of rotor.children) {
                    if (part.material === brake) {
                        part.material = rear;
                    }
                }
            }

            let factor;

            if (h) {
                factor = front ? 0.7915 : 0.7965;
            } else {
                factor = 0.794;
            }

            pivot.position.set(s * factor, radius, axis * (front ? -1 : 1));

            pivot.rotation.order = 'YZX';
            // the caliper stays fixed to the steering knuckle
            const mount = new T.Group();
            const k = front ? 1 : 0.86;
            box(mount, caliper, s * 0.046, 0, 0, 0.03, 0.146 * k, 0.076, 0.014);

            for (const d of [-1, 1]) {
                box(mount, caliper, s * 0.061, d * 0.041 * k, 0.003, 0.016, 0.031, 0.072, 0.005);
                box(mount, caliper, s * 0.064, d * 0.024 * k, -0.007, 0.014, 0.024, 0.02, 0.005);
            }

            box(mount, caliper, s * 0.064, 0, 0.021, 0.024, 0.107 * k, 0.021, 0.005);
            mergeMeshes(mount);
            mount.position.set(0, 0.039, -0.149);
            mount.rotation.x = 0.248;
            pivot.add(mount, rotor);
            root.add(pivot);
            wheels.push({pivot, rotor, front});
        }
    }

    return wheels;
};
