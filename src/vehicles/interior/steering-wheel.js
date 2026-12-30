import * as T from 'three';

import {TAU, mix, clamp} from '../../core/planar.js';
import {
    box,
    basic,
    standard,
    mesh,
    surface,
    createCanvasTexture,
    mergeMeshes,
} from '../../engine/geometry/primitives.js';
import {steps, stations, line} from '../exterior/bodywork.js';

import {stitched} from './fabrics.js';

export const getSteeringAngle = car => -car.rack * 13.47;

const badges = h => {
    const map = createCanvasTexture(512, 230, ctx => {
        ctx.translate(256, 116);
        const metal = ctx.createLinearGradient(0, -95, 0, 85);

        for (const [a, b] of [
            [0, '#939fab'],
            [0.32, '#fcffff'],
            [0.48, '#d7e5ef'],
            [0.52, '#696e76'],
            [0.82, '#e1e4e6'],
            [1, '#737983'],
        ]) {
            metal.addColorStop(a, b);
        }

        ctx.beginPath();

        if (h) {
            ctx.roundRect(-226, -48, 452, 96, 10);
        } else {
            ctx.roundRect(-115, -109, 230, 218, 87);
        }

        ctx.fillStyle = '#080b10';
        ctx.fill();
        ctx.strokeStyle = metal;
        ctx.lineWidth = h ? 8 : 13;
        ctx.stroke();

        if (h) {
            ctx.font = '900 81px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = metal;
            ctx.fillText('H A V A L', 0, 30, 407);
        } else {
            ctx.beginPath();
            ctx.roundRect(-99, -93, 198, 186, 72);
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = metal;
            ctx.beginPath();
            ctx.moveTo(-73, -65);
            ctx.lineTo(-38, -73);
            ctx.lineTo(0, 35);
            ctx.lineTo(36, -73);
            ctx.lineTo(74, -65);
            ctx.lineTo(10, 76);
            ctx.lineTo(-10, 76);
            ctx.closePath();
            ctx.fill();
        }
    });

    return basic(0xff_ff_ff, {map, transparent: true, alphaTest: 0.16});
};

// both hands follow the same polar curve that forms the inside and outside wheel models
export const getGripRadius = (h, a) => {
    if (h) {
        return 0.172;
    }

    const y = Math.sin(a);
    const x = Math.cos(a);
    const e = 2.27;

    const d =
        ((Math.abs(x) / 0.175) ** e + (Math.abs(y) / (y > 0 ? 0.166 : 0.172)) ** e) ** (-1 / e);

    const flat = (y > 0 ? 0.136 : 0.143) / Math.max(0.00001, Math.abs(y));
    const blend = 0.031;
    return Math.min(d, flat) - 0.25 * blend * Math.max(0, 1 - Math.abs(d - flat) / blend) ** 2;
};

const leatherRim = (group, h, full, p) => {
    const n = full ? 208 : 72;
    const m = full ? 22 : 10;

    // a deeper section for the heel of each palm and a scallop at ten and two
    const section = (a, v, raise = 0) => {
        const c = Math.cos(a);
        const s = Math.sin(a);
        const r = getGripRadius(h, a);

        const offset = Math.atan(
            (getGripRadius(h, a + 0.003) - getGripRadius(h, a - 0.003)) / (0.006 * r),
        );

        const b = a - offset,
            dx = Math.cos(v),
            dy = Math.sin(v);

        const palm = Math.exp(-((s / 0.407) ** 2)),
            thumb = Math.exp(-(((s - 0.458) / 0.193) ** 2));

        const rib = full && dy < 0 && dx < 0 ? 0.00114 * Math.cos(a * 42) * dx * dy * palm : 0;

        const radius =
            (h ? 0.0179 : 0.0168) + 0.00233 * palm + thumb * (h ? 0.001 : 0.0018) + rib + raise;

        const k = radius * dx - Math.max(0, -dx) * (0.0033 * thumb + 0.0059 * palm);
        return [c * r + k * Math.cos(b), s * r + k * Math.sin(b), radius * dy + 0.0008 * palm];
    };

    const rings = steps(n, t => steps(m, k => section(TAU * t, TAU * k)));
    const shell = surface(group, p.leather, rings);
    // soften the two uv seams without merging their texture coordinates
    const normals = shell.geometry.attributes.normal;

    const join = (i, j) => {
        const v = new T.Vector3()
            .fromBufferAttribute(normals, i)
            .add(new T.Vector3().fromBufferAttribute(normals, j))
            .normalize();

        normals.setXYZ(i, v.x, v.y, v.z);
        normals.setXYZ(j, v.x, v.y, v.z);
    };

    for (let i = 0; i <= n; i++) {
        join(i * (m + 1), i * (m + 1) + m);
    }

    for (let j = 0; j <= m; j++) {
        join(j, n * (m + 1) + j);
    }

    if (!full) {
        return;
    }

    const seam = (localM, v, r) =>
        line(
            group,
            localM,
            r,
            steps(n, t => section(TAU * t, v, 0.00008)),
            5,
        );

    seam(p.shade, 2.77, 0.00093);

    for (const a of h ? [0.767, 2.375, 3.892, 5.532] : [1.024, 2.118, 3.914, 5.51]) {
        line(
            group,
            p.shade,
            0.00079,
            steps(22, t => section(a, TAU * t, 0.00004)),
            5,
        );
    }

    for (let i = 0; i < 152; i++) {
        const a = (TAU * i) / 152,
            b = (TAU * (i + 0.73)) / 152;

        line(group, p.thread, 0.00084, [section(a, 2.703, 0.00031), section(b, 2.955, 0.0004)], 4);
        line(group, p.thread, 0.00067, [section(a, 2.694, 0.0003), section(b, 2.631, 0.00047)], 4);
    }
};

const edge = (row, k) => row.map(([x, y, z]) => [x * k, y, z * k]);

const horn = (group, h, full, p) => {
    // stations give the outline in the steering plane and the curvature of its front face
    const profile = stations(
        h
            ? [
                  [-0.078, 0.047, 0.015, 0.008],
                  [-0.074, 0.061, 0.034, 0.024],
                  [-0.064, 0.074, 0.044, 0.032],
                  [-0.047, 0.082, 0.05, 0.035],
                  [-0.023, 0.085, 0.054, 0.041],
                  [0.03, 0.084, 0.055, 0.041],
                  [0.044, 0.081, 0.052, 0.04],
                  [0.058, 0.071, 0.045, 0.038],
                  [0.065, 0.059, 0.034, 0.025],
                  [0.069, 0.041, 0.016, 0.018],
                  [0.07, 0.024, 0.002, 0.003],
              ]
            : [
                  [-0.081, 0.04, 0.019, 0.013],
                  [-0.077, 0.049, 0.029, 0.031],
                  [-0.069, 0.055, 0.032, 0.033],
                  [-0.044, 0.077, 0.037, 0.036],
                  [-0.038, 0.082, 0.043, 0.039],
                  [-0.03, 0.084, 0.05, 0.043],
                  [0.041, 0.086, 0.051, 0.041],
                  [0.048, 0.084, 0.048, 0.045],
                  [0.059, 0.071, 0.037, 0.042],
                  [0.064, 0.059, 0.032, 0.037],
                  [0.068, 0.048, 0.022, 0.031],
                  [0.069, 0.03, 0.008, 0.015],
              ],
        full ? 3 : 1,
    );

    const point = ([y, width, z, depth], t, extra = 0) => {
        const u = Math.cos(t);
        const v = Math.sin(t);
        const s = Math.sign(u);
        const x = width * Math.sign(u) * Math.abs(u) ** (h ? 0.467 : 0.438);
        const bevel = (h ? 0.004 : 0.01) * clamp((Math.abs(x) - 0.059) / 0.024, 0, 1);
        const fold = h ? 0 : 0.00164 * Math.exp(-(((x - s * 0.061) / 0.0022) ** 2));

        return [
            x,
            y,
            z - depth + depth * Math.sign(v) * Math.abs(v) ** 0.489 - bevel - fold + extra,
        ];
    };

    const patch = profile.map(q => steps(full ? 52 : 24, t => point(q, TAU * t)));
    surface(group, p.pad, patch);

    for (const row of [patch[0], patch.at(-1)]) {
        surface(group, p.shade, [row, edge(row, 0.5), edge(row, 0)]);
    }

    for (const d of [-1, 1]) {
        if (!h) {
            const path = profile.map(row => {
                const w = row[1];
                const u = Math.min(0.718, 0.061 / w);
                return point(row, Math.acos(d * u ** (1 / 0.438)), 0.00046);
            });

            line(group, p.shade, 0.00107, path, 5);

            if (full) {
                for (let i = 1; i < path.length; i++) {
                    const [x, y, z] = path[i],
                        [u, v, t] = path[i - 1];

                    line(
                        group,
                        p.thread,
                        0.00058,
                        [
                            [x - d * 0.0022, y, z],
                            [mix(x, u, 0.57) - d * 0.0022, mix(y, v, 0.57), mix(t, z, 0.43)],
                        ],
                        4,
                    );
                }
            }
        }
    }

    const y = h ? 0.014 : 0.008,
        z = h ? 0.055 : 0.051;

    if (h) {
        box(group, p.shade, 0, y, z - 0.0013, 0.064, 0.015, 0.004, 0.002);
    } else {
        const path = (k, depth) => {
            const scale = a => k * Math.sign(a) * Math.abs(a) ** 0.702;

            return steps(32, t => [
                0.0199 * scale(Math.cos(t * TAU)),
                y + 0.0185 * scale(Math.sin(t * TAU)),
                z + depth,
            ]);
        };

        surface(group, p.shade, [
            path(1.134, -0.005),
            path(1.112, 0.00023),
            path(0.863, 0.0009),
            path(0, 0.0009),
        ]);

        line(group, p.silver, 0.00067, path(1.06, 0.00038), 5);
    }

    mesh(
        group,
        new T.PlaneGeometry(h ? 0.065 : 0.075, h ? 0.029 : 0.036),
        badges(h),
        0,
        y,
        z + 0.0016,
    );

    if (!full) {
        return;
    }

    const map = createCanvasTexture(204, 93, ctx => {
        ctx.textAlign = 'center';

        for (const dy of [3, 0]) {
            ctx.fillStyle = dy ? '#58595b' : '#131519';
            ctx.font = '900 43px Arial';
            ctx.fillText(h ? 'SRS' : 'AIRBAG', 102, 36 + dy);
            ctx.font = 'bold 27px Arial';
            ctx.fillText(h ? 'AIRBAG' : 'SRS', 102, 67 + dy);
        }
    });

    const stamp = mesh(
        group,
        new T.PlaneGeometry(0.032, 0.014),
        basic(0xff_ff_ff, {map, transparent: true}),
        0,
        h ? -0.037 : -0.056,
        h ? 0.053 : 0.0356,
    );

    stamp.rotation.x = h ? -0.163 : -0.175;
};

const keyPad = (h, left) => {
    const map = createCanvasTexture(420, 360, ctx => {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const labels = left ? ['＋', '‹', '◈', '›', '−'] : ['⌃', '‹', 'OK', '›', '⌄'];
        ctx.font = 'bold 34px Arial';
        ctx.fillStyle = '#feffff';

        for (const [i, l] of labels.entries()) {
            ctx.fillText(l, [210, 76, 210, 344, 210][i], [28, 99, 102, 99, 171][i]);
        }

        ctx.fillStyle = h ? '#ddeaf4' : '#282823';
        ctx.font = 'bold 32px Arial';

        let bottom;

        if (h) {
            bottom = left ? ['◀', '♫', '▶'] : ['×', '↶', '☆'];
        } else {
            bottom = left ? ['☎', '♬'] : ['▣', '☆'];
        }

        bottom.forEach((v, i) => ctx.fillText(v, h ? 73 + i * 137 : 110 + i * 190, h ? 229 : 288));
    });

    return basic(0xe2_ec_f5, {transparent: true, map, alphaTest: 0.14});
};

const keys = (group, h, d, full, p) => {
    const base = (...values) => box(group, ...values);

    // each switch pod is a tapered closed casting with a polished chamfer
    const pod = stations(
        h
            ? [
                  [-0.044, 0.086, 0.128],
                  [-0.041, 0.081, 0.141],
                  [-0.034, 0.079, 0.149],
                  [-0.018, 0.078, 0.152],
                  [0.031, 0.08, 0.15],
                  [0.043, 0.081, 0.145],
                  [0.05, 0.085, 0.134],
                  [0.051, 0.095, 0.123],
              ]
            : [
                  [-0.035, 0.069, 0.139],
                  [-0.03, 0.069, 0.147],
                  [-0.018, 0.072, 0.159],
                  [-0.014, 0.073, 0.16],
                  [0.016, 0.073, 0.143],
                  [0.024, 0.072, 0.135],
                  [0.042, 0.067, 0.088],
                  [0.043, 0.071, 0.082],
              ],
        full ? 3 : 1,
    );

    const x = h ? 0.115 : 0.114,
        y = h ? 0.004 : 0.003;

    const at = (u, v, z) => [d * u, v, z - (u - x) * 0.131];

    const drawRow = (s, z) =>
        pod.map(([v, a, b]) => {
            const to = (q, off) => at(mix(x, q, s), mix(y, v, s), z + off);

            return [
                to(a, -0.0017),
                to(a + 0.002, 0),
                to((a + b) * 0.5, 0.0009),
                to(b - 0.002, 0),
                to(b, -0.0017),
            ];
        });

    const draw = (mat, profile) => {
        let last;

        for (const [s, z] of profile) {
            const shape = drawRow(s, z);

            if (last) {
                surface(group, mat, [last[0], shape[0]]);
                surface(group, mat, [last.at(-1), shape.at(-1)]);

                for (const k of [0, -1]) {
                    surface(group, mat, [last.map(r => r.at(k)), shape.map(r => r.at(k))]);
                }
            }

            last = shape;
        }

        return last;
    };

    const cover = draw(p.black, [
        [0.961, -0.025],
        [1.048, -0.008],
        [1, 0.02],
        [0.974, 0.025],
        [0.922, 0.027],
    ]);

    surface(group, p.black, cover);

    const lip = draw(p.silver, [
        [0.929, 0.026],
        [0.901, 0.029],
        [0.853, 0.0295],
        [0.823, 0.0276],
    ]);

    surface(group, p.dark, lip);

    const rocker = (m, u, rockerY, z, w, v, depth, r = 0.0013) => {
        const piece = base(m, ...at(u, rockerY, z), w, v, depth, r);
        piece.rotation.y = d * 0.13;
        return piece;
    };

    rocker(p.black, x, h ? 0.018 : 0.009, 0.031, h ? 0.021 : 0.025, 0.014, 0.006, 0.0037);

    if (!full) {
        return;
    }

    rocker(p.dark, x, h ? 0.018 : 0.009, 0.034, h ? 0.017 : 0.022, 0.011, 0.004, 0.0023);

    if (h) {
        rocker(p.black, x, -0.004, 0.0296, 0.052, 0.0012, 0.0018, 0.00044);
        rocker(p.shade, x, -0.024, 0.0296, 0.052, 0.011, 0.003, 0.0014);

        for (let i = -1; i <= 1; i++) {
            rocker(p.silver, x + i * 0.0167, -0.023, 0.0336, 0.0156, 0.008, 0.006, 0.00145);
        }

        rocker(p.dark, x, -0.022, 0.037, 0.008, 0.0016, 0.001, 0.0004);
    } else {
        surface(group, p.silver, [
            [at(0.077, -0.029, 0.029), at(0.128, -0.029, 0.029), at(0.14, -0.028, 0.029)],
            [at(0.077, -0.026, 0.032), at(0.128, -0.026, 0.032), at(0.142, -0.026, 0.032)],
            [at(0.077, -0.018, 0.032), at(0.128, -0.018, 0.032), at(0.148, -0.018, 0.032)],
            [at(0.077, -0.016, 0.03), at(0.128, -0.016, 0.03), at(0.15, -0.016, 0.03)],
        ]);

        rocker(p.shade, 0.112, -0.015, 0.031, 0.067, 0.001, 0.001, 0.00028);
    }

    const ctrl = mesh(
        group,
        new T.PlaneGeometry(h ? 0.05 : 0.063, h ? 0.053 : 0.055),
        keyPad(h, d < 0),
        ...at(x, h ? 0.006 : -0.004, 0.03629),
    );

    ctrl.rotation.y = d * 0.131;
};

// continuous aluminium yoke with separate inlay, radiused corners and a recessed foot
const spokes = (group, h, full, p) => {
    const arc = (points, level, reach) => {
        const shape = stations(points, full ? 4 : 2);
        const right = shape.map(([y, x, z, w]) => [x, y, z, w]);
        const both = right.toReversed();

        for (const [x, y, z, w] of right.slice(1)) {
            both.push([-x, y, z, w]);
        }

        return both.map(([x, y, z, w], i) => {
            const left = both[Math.max(0, i - 1)],
                next = both[Math.min(i + 1, both.length - 1)];

            const a = Math.atan2(next[1] - left[1], next[0] - left[0]);
            return [x + level * w * Math.sin(a), y - level * w * Math.cos(a), z + reach];
        });
    };

    const path = h
        ? [
              [-0.151, 0, 0.013, 0.008],
              [-0.15, 0.027, 0.014, 0.0095],
              [-0.146, 0.035, 0.014, 0.011],
              [-0.137, 0.041, 0.013, 0.011],
              [-0.106, 0.046, 0.017, 0.011],
              [-0.078, 0.051, 0.021, 0.012],
              [-0.061, 0.054, 0.013, 0.014],
          ]
        : [
              [-0.133, 0, 0.013, 0.0049],
              [-0.132, 0.026, 0.014, 0.0052],
              [-0.13, 0.031, 0.014, 0.0057],
              [-0.124, 0.034, 0.014, 0.0057],
              [-0.094, 0.04, 0.019, 0.0058],
              [-0.073, 0.046, 0.021, 0.0064],
              [-0.051, 0.051, 0.013, 0.009],
          ];

    const loop = (m, ...coords) =>
        surface(
            group,
            m,
            coords.map(([side, deep]) => arc(path, side, deep)),
        );

    loop(
        p.black,
        [-0.93, -0.016],
        [-1.28, -0.006],
        [-1.19, 0.003],
        [1.19, 0.003],
        [1.24, -0.006],
        [0.81, -0.016],
        [-0.93, -0.016],
    );

    loop(
        p.silver,
        [-1.08, -0.003],
        [-1.06, 0.002],
        [-0.868, 0.005],
        [-0.487, 0.0062],
        [0.76, 0.005],
        [0.936, 0.003],
        [1.08, -0.006],
    );

    if (!h) {
        loop(p.black, [-0.481, 0.006], [-0.37, 0.0067], [0.425, 0.0062], [0.548, 0.0059]);
    }

    if (full) {
        line(group, p.shade, h ? 0.0011 : 0.0006, arc(path, 0.992, -0.001), 5);
    }

    for (const d of [-1, 1]) {
        const sections = stations(
            h
                ? [
                      [0.055, -0.052, 0.058, 0.015],
                      [0.101, -0.044, 0.053, 0.014],
                      [0.139, -0.04, 0.05, 0.008],
                      [0.149, -0.04, 0.066, 0.007],
                      [0.158, -0.047, 0.083, 0.002],
                      [0.17, -0.067, 0.065, 0],
                  ]
                : [
                      [0.059, -0.041, 0.052, 0.018],
                      [0.106, -0.037, 0.04, 0.01],
                      [0.139, -0.034, 0.029, 0.008],
                      [0.155, -0.04, 0.039, 0.005],
                      [0.165, -0.062, 0.081, 0.001],
                      [0.17, -0.066, 0.062, 0],
                  ],
            full ? 3 : 1,
        );

        const base = sections.map(([x, v, u, z]) => [
            [d * x, v + 0.013, z - 0.024],
            [d * x, v, z - 0.011],
            [d * x, v + 0.001, z + 0.003],
            [d * x, v + 0.009, z + 0.009],
            [d * x, (v + u) * 0.5, z + 0.013],
            [d * x, u - 0.01, z + 0.009],
            [d * x, u, z - 0.004],
            [d * x, u - 0.004, z - 0.021],
            [d * x, v + 0.013, z - 0.024],
        ]);

        surface(group, p.leather, base);
        keys(group, h, d, full, p);
    }
};

export const buildSteeringWheel = (h, full = true) => {
    const group = new T.Group();

    const p = {
        leather: full
            ? stitched(h ? 0x34_38_3b : 0x2d_30_34, 'grain', 1.16, 7.91, 0.431)
            : standard(0x1b_1e_24, 0.02, 0.582),
        pad: full
            ? stitched(h ? 0x43_45_49 : 0x34_36_3b, 'grain', 5.81, 3.3, 0.539)
            : standard(0x23_25_2a, 0.03, 0.58),
        shade: standard(0x0d_0f_12, 0, 0.623),
        black: standard(0x0e_10_13, 0.269, 0.182),
        silver: standard(0xba_bf_c5, 0.733, 0.225),
        dark: standard(0x30_33_38, 0.217, 0.472),
        thread: standard(h ? 0x88_86_84 : 0xb0_34_22, 0.078, 0.61),
    };

    leatherRim(group, h, full, p);
    spokes(group, h, full, p);
    horn(group, h, full, p);
    mergeMeshes(group);
    return group;
};
