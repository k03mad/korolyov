import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {vec} from '../../engine/geometry/primitives.js';

const iron = 0x34_36_3a;
const track = 0x4c_48_41;
const dark = 0x16_1b_22;
const steel = 0x85_88_89;
const chrome = 0xc0_c6_c8;
const glass = 0x2d_45_56;
const white = 0xe7_e6_da;
const safety = 0xf5_c8_13;
const {PI} = Math;
const shells = new Map();

const soft = (p, mat, col, x, y, z, w, h, d, r = 0.054, a = 0, tilt = 0, roll = 0) => {
    const key = [w, h, d, r].join();

    if (!shells.has(key)) {
        shells.set(key, new RoundedBoxGeometry(w, h, d, 2, r));
    }

    p.geometry(mat, col, shells.get(key), x, y, z, 1, 1, 1, a, tilt, roll);
};

const die = (p, mat, col, z, outline, width, bevel = 0.024) => {
    const id = [width, bevel, ...outline.flat()].join();

    if (!shells.has(id)) {
        const path = new T.Shape();

        for (const [i, t] of outline.entries()) {
            if (!i) {
                path.moveTo(...t);
            } else if (t.length === 2) {
                path.lineTo(...t);
            } else {
                path.bezierCurveTo(...t);
            }
        }

        path.closePath();

        const g = new T.ExtrudeGeometry(path, {
            depth: width - 2 * bevel,
            bevelSegments: 1,
            bevelSize: bevel,
            bevelThickness: bevel,
            curveSegments: 6,
        });

        g.translate(0, 0, bevel - width * 0.5);
        shells.set(id, g);
    }

    p.geometry(mat, col, shells.get(id), 0, 0, z);
};

const cap = new T.CircleGeometry(1, 16);

const hub = (builder, col, x, y, z, width, r, count = 14) => {
    builder.rod(
        builder.metal,
        col,
        [x, y, z - width * 0.5],
        [x, y, z + width * 0.5],
        2 * r,
        2 * r,
        count,
    );

    for (const s of [-1, 1]) {
        builder.geometry(
            builder.metal,
            col,
            cap,
            x,
            y,
            z + s * width * 0.5,
            r,
            r,
            1,
            s < 0 ? PI : 0,
        );
    }
};

const carriage = builder => {
    const {box, metal, matte, drum, level} = builder;
    box(matte, dark, 0, 0.531, 0, 2.966, 0.32, 2.317);
    drum(metal, iron, 0, 0.759, 0, 0.957, 0.369, 0.851, 24);
    drum(metal, dark, 0, 0.921, 0, 0.927, 0.176, 0.929, 24);
    drum(metal, steel, 0, 0.976, 0, 0.94, 0.068, 0.938, 24);
    const n = 21;
    const r = 0.402;
    const b = 1.636;
    const h = 0.464;

    for (const s of [-1, 1]) {
        const z = s * 1.135;
        box(matte, iron, 0, h, z, 3.376, 0.337, 0.349);

        for (const x of [-b, b]) {
            hub(builder, track, x, h, z, 0.48, 0.416, 20);
            hub(builder, 0x77_6b_59, x, h, z + s * 0.243, 0.098, 0.307);
            hub(builder, iron, x, h, z + s * 0.304, 0.085, 0.181);
            level(112);

            for (let j = 0; j < 10; j++) {
                const a = j * PI * 0.2;

                hub(
                    builder,
                    0x53_46_3c,
                    x + 0.244 * Math.cos(a),
                    h + 0.244 * Math.sin(a),
                    z + s * 0.308,
                    0.038,
                    0.023,
                    6,
                );
            }

            level();
        }

        for (let i = 0; i < 8; i++) {
            const x = (i - 3.5) * 0.381;
            hub(builder, 0x39_36_31, x, 0.27, z, 0.365, 0.168, 10);

            if (i % 2 === 0) {
                hub(builder, 0x58_51_43, x, 0.706, z, 0.346, 0.107, 9);
            }
        }

        const tread = (x, y, a, i) => {
            box(metal, i % 3 ? track : 0x5a_54_48, x, y, z, 0.17, 0.109, 0.621, 0, 0, a);
            level(191);

            box(
                matte,
                0x75_6e_62,
                x + 0.065 * Math.sin(a),
                y - 0.065 * Math.cos(a),
                z,
                0.041,
                0.039,
                0.614,
                0,
                0,
                a,
            );

            level();
        };

        for (const d of [-1, 1]) {
            for (let j = 0; j < n; j++) {
                const x = ((j - (n - 1) * 0.5) * 2 * b) / n;
                tread(x, h + r * d, d > 0 ? PI : 0, j);
            }

            for (let j = 0; j < 8; j++) {
                const a = (PI * (j + 0.5)) / 8;
                tread(d * (b + r * Math.sin(a)), h - r * Math.cos(a), d * a, j);
            }
        }
    }
};

const counterweight = (builder, c) => {
    const {box, metal, matte, lamp, glass: glaze, light, rod, line, level} = builder;
    soft(builder, matte, iron, -0.363, 1.083, 0, 3.928, 0.284, 2.723, 0.118);
    soft(builder, metal, c, -0.571, 1.318, 0, 3.658, 0.476, 2.802, 0.132);
    soft(builder, matte, c, -1.739, 1.736, 0, 1.656, 1.355, 2.878, 0.251);
    soft(builder, matte, c, -0.401, 1.834, 0, 1.448, 1.351, 2.822, 0.122);
    soft(builder, matte, c, 0.802, 1.576, 0.911, 1.496, 0.914, 1.026, 0.117);
    soft(builder, matte, 0x24_29_2c, -1.014, 2.427, 0.191, 1.332, 0.323, 1.299, 0.137);
    box(metal, iron, -2.564, 1.941, 0, 0.056, 0.257, 2.176);

    for (const s of [-1, 1]) {
        const z = s * 1.446;
        box(metal, c, -1.627, 1.864, z, 1.293, 0.878, 0.03);
        box(matte, iron, -1.864, 2.012, z + s * 0.023, 0.574, 0.154, 0.038);
        box(matte, dark, -2.519, 1.338, s * 1.126, 0.154, 0.203, 0.264);
        box(lamp, 0xb5_1b_10, -2.601, 1.379, s * 1.126, 0.033, 0.077, 0.219);
        box(lamp, 0xfa_6f_22, -2.602, 1.297, s * 1.126, 0.033, 0.047, 0.209);
        box(matte, 0xf5_be_2e, -2.536, 2.048, s * 1.125, 0.077, 0.174, 0.198);
        level(192);

        for (let i = 0; i < 7; i++) {
            box(
                matte,
                iron,
                -0.783 + i * 0.088,
                1.933,
                z - 0.025 * s,
                0.057,
                0.571,
                0.028,
                0,
                0,
                -0.183,
            );
        }

        box(matte, safety, -1.126, 1.512, z + s * 0.023, 0.149, 0.167, 0.017);

        for (let i = 0; i < 5; i++) {
            const x = -2.242 + i * 0.182;

            box(
                matte,
                i < 2 ? white : 0x61_7c_94,
                x,
                1.681 + 0.043 * i,
                z + s * 0.021,
                0.195,
                0.133,
                0.029,
                0,
                0,
                0.268,
            );
        }

        level();
    }

    rod(metal, iron, [-1.535, 2.18, 0.814], [-1.535, 2.758, 0.814], 0.133, 0.133, 10);
    rod(metal, track, [-1.535, 2.718, 0.814], [-1.724, 2.868, 0.814], 0.134, 0.134, 10);
    // forward-sloping windscreen and the split window below the left door
    soft(builder, matte, dark, 0.735, 2.176, -0.883, 1.655, 1.931, 1.091, 0.191);
    soft(builder, glaze, glass, 0.829, 2.482, -0.889, 1.586, 1.191, 1.123, 0.191, 0, 0, -0.085);
    soft(builder, glaze, 0x26_37_3e, 1.615, 2.24, -0.876, 0.197, 1.408, 0.972, 0.068, 0, 0, 0.196);
    soft(builder, matte, iron, 0.697, 3.087, -0.907, 1.647, 0.163, 1.139, 0.077);

    const o = [
        [-0.077, 1.226],
        [1.703, 1.226],
        [1.694, 1.566],
        [1.604, 1.808],
        [1.345, 1.823],
        [1.094, 1.573],
        [0.489, 1.598],
        [0.072, 2.052],
        [-0.077, 2.1],
    ];

    die(builder, matte, c, -1.445, o, 0.064, 0.021);

    for (const s of [-1, 1]) {
        const z = -0.873 + s * 0.551;

        line(
            matte,
            dark,
            [
                [1.693, 1.46, z],
                [1.724, 1.884, z],
                [1.524, 2.987, z],
                [1.454, 3.082, z],
            ],
            0.092,
            0.079,
            6,
        );

        box(matte, dark, 0.729, 2.103, z, 1.796, 0.088, 0.096);
        box(matte, iron, 0.176, 2.226, z, 0.106, 1.612, 0.098);
        box(matte, dark, 1.035, 2.355, z, 0.058, 1.369, 0.097, 0, 0, 0.03);
        box(metal, steel, 0.341, 1.941, z, 0.168, 0.042, 0.111);
        box(lamp, light(0xff_ef_d7, 0.345), 1.542, 3.092, z - 0.178 * s, 0.126, 0.127, 0.208);
    }

    box(matte, iron, 1.739, 1.947, -0.88, 0.085, 0.104, 1.044, 0, 0, 0.207);
    box(metal, c, 1.731, 1.446, -0.876, 0.197, 0.379, 1.11, 0, 0, 0.111);

    line(
        metal,
        iron,
        [
            [1.057, 2.786, -1.418],
            [1.554, 2.842, -1.693],
            [1.692, 2.848, -1.769],
        ],
        0.041,
        0.041,
        6,
    );

    soft(builder, metal, dark, 1.668, 2.746, -1.786, 0.099, 0.399, 0.214, 0.042);
    box(glaze, chrome, 1.609, 2.752, -1.789, 0.018, 0.349, 0.184);

    for (const z of [-1.427, -0.324]) {
        rod(matte, dark, [1.757, 1.818, z], [1.45, 3.111, z], 0.081, 0.089, 6);
    }

    for (const z of [-1.142, -0.787]) {
        rod(matte, dark, [1.79, 1.976, z], [1.544, 2.935, z - 0.062], 0.029, 0.026, 5);
    }

    for (const s of [-1, 1]) {
        box(metal, c, 0.54, 1.37, s * 0.306, 1.382, 0.618, 0.161);
    }

    level(211);

    for (const h of [0.981, 1.176]) {
        box(metal, track, 0.849, h, -1.481, 1.057, 0.039, 0.217);
    }

    for (const z of [0.62, 1.224]) {
        line(
            metal,
            iron,
            [
                [1.391, 1.879, z],
                [1.387, 2.526, z],
                [1.091, 2.68, z],
                [0.121, 2.681, z],
                [0.115, 2.441, z],
            ],
            0.059,
            0.059,
            6,
        );
    }

    for (let i = 0; i < 6; i++) {
        box(metal, iron, 0.741 + i * 0.102, 1.679, 1.424, 0.049, 0.424, 0.033);
    }

    box(matte, safety, 1.326, 1.757, 1.433, 0.1, 0.132, 0.029);
    level();
};

const boom = (builder, c) => {
    const {metal, matte, line, box} = builder;

    die(
        builder,
        metal,
        c,
        0,
        [
            [-0.204, -0.147],
            [-0.194, 0.197],
            [0.468, 0.887, 1.121, 1.354, 1.984, 1.32],
            [2.364, 1.311, 2.597, 1.284, 2.898, 1.189],
            [5.074, 0.607],
            [5.69, 0.418, 6.077, 0.274, 6.226, 0.164],
            [6.284, -0.058],
            [6.073, -0.236],
            [2.614, 0.486],
            [1.271, 0.707, 0.746, -0.312, 0.224, -0.291],
        ],
        0.423,
        0.04,
    );

    for (const z of [-0.227, 0.227]) {
        line(
            matte,
            iron,
            [
                [0.247, 0.521, z],
                [0.63, 0.992, z],
                [1.413, 1.386, z],
                [2.466, 1.402, z],
                [2.924, 1.284, z],
                [3.77, 1.073, z],
            ],
            0.039,
            0.042,
            6,
        );

        line(
            matte,
            track,
            [
                [4.76, 0.753, z],
                [5.948, 0.351, z],
                [6.264, 0.363, z],
                [6.33, 0.092, z],
            ],
            0.04,
            0.04,
            6,
        );

        box(matte, safety, 5.442, 0.159, z, 0.181, 0.166, 0.013, 0, 0, -0.262);

        for (let i = 0; i < 5; i++) {
            const x = 3.246 + 0.212 * i;
            box(matte, iron, x, 1.303 - 0.239 * x, z, 0.121, 0.324, 0.015, 0, 0, -0.141);
        }

        for (const x of [3.465, 4.876]) {
            box(metal, c, x, 1.566 - 0.237 * x, z, 0.074, 0.292, 0.039, 0, 0, -0.244);
        }
    }

    hub(builder, c, 0, 0, 0, 0.561, 0.277);
    hub(builder, iron, 0, 0, 0, 0.722, 0.096);
    hub(builder, c, 1.822, 0.681, 0, 0.801, 0.233);
    hub(builder, steel, 1.822, 0.681, 0, 0.931, 0.08);
    hub(builder, c, 3.257, 1.23, 0, 0.364, 0.195);
    hub(builder, steel, 3.257, 1.23, 0, 0.461, 0.083);
    hub(builder, c, 6.121, 0, 0, 0.572, 0.248);
    hub(builder, iron, 6.121, 0, 0, 0.714, 0.118);
};

const stick = (builder, c) => {
    const {metal, matte, line} = builder;

    die(
        builder,
        metal,
        c,
        0,
        [
            [-0.893, 0.142],
            [-0.731, 0.382],
            [0.304, 0.41],
            [2.533, 0.189],
            [3.373, 0.133],
            [3.488, -0.053],
            [3.277, -0.176],
            [0.184, -0.318],
            [-0.354, -0.315],
            [-0.951, -0.119],
        ],
        0.291,
        0.031,
    );

    for (const z of [-0.174, 0.174]) {
        line(
            matte,
            dark,
            [
                [0.228, 0.327, z],
                [0.763, 0.393, z],
                [1.852, 0.29, z],
                [2.846, 0.175, z],
                [3.057, 0.196, z],
                [3.403, 0.274, z],
            ],
            0.034,
            0.037,
            5,
        );

        line(
            matte,
            iron,
            [
                [3.153, 0.111, z],
                [3.382, 0.53, z],
                [3.661, 0.394, z],
                [3.91, 0.198, z],
            ],
            0.044,
            0.044,
            6,
        );

        builder.box(metal, 0x53_50_4b, 2.716, -0.019, z, 0.119, 0.426, 0.029);
    }

    for (const [x, y, r] of [
        [-0.783, 0.156, 0.186],
        [1.073, 0.365, 0.129],
        [2.759, 0.044, 0.154],
        [3.426, 0, 0.187],
    ]) {
        hub(builder, c, x, y, 0, 0.357, r);
        hub(builder, iron, x, y, 0, 0.479, r * 0.485);
    }

    builder.rod(metal, c, [1.073, 0.377, 0], [1.911, 0.417, 0], 0.173, 0.173, 10);
    builder.rod(metal, chrome, [1.892, 0.417, 0], [3.181, 0.472, 0], 0.098, 0.089, 8);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            iron,
            [2.759, 0.044, s * 0.141],
            [3.181, 0.472, s * 0.141],
            0.083,
            0.081,
        );
    }
};

const hammer = builder => {
    const {metal, matte, box, rod, drum} = builder;
    hub(builder, track, 0.017, 0, 0, 0.647, 0.143);

    for (const s of [-1, 1]) {
        const z = s * 0.218;

        die(
            builder,
            metal,
            track,
            z,
            [
                [-0.347, -0.263],
                [-0.31, 0.102],
                [-0.114, 0.242],
                [0.247, 0.216],
                [0.382, -0.271],
            ],
            0.069,
            0.016,
        );

        box(metal, iron, 0.015, -0.886, z, 0.375, 1.312, 0.066);
        rod(matte, dark, [0.286, 0.151, z], [0.36, -0.79, z], 0.081, 0.078, 6);

        for (const h of [-0.354, -1.421]) {
            for (let j = 0; j < 3; j++) {
                hub(builder, steel, -0.186 + 0.181 * j, h, z, 0.129, 0.03, 8);
            }
        }
    }

    for (const y of [-0.267, -1.417]) {
        box(metal, track, 0.04, y, 0, 0.655, 0.228, 0.535);
    }

    drum(metal, iron, 0, -0.847, 0, 0.216, 1.139, 0.273, 10);
    drum(metal, track, 0, -1.523, 0, 0.156, 0.335, 0.207, 8);
    drum(metal, steel, 0, -1.976, 0, 0.069, 0.654, 0.078, 8);
    drum(metal, iron, 0, -2.337, 0, 0.021, 0.156, 0.076, 8);
};

const bucket = builder => {
    const {metal, box} = builder;

    const rim = [
        [-0.48, 0.21],
        [0.531, 0.218],
        [0.726, -0.171],
        [0.417, -0.868],
        [-0.132, -1.316],
        [-0.82, -1.528],
        [-1.171, -1.429],
        [-1.137, -1.237],
        [-0.827, -0.978],
    ];

    hub(builder, track, 0.03, 0, 0, 0.717, 0.162);

    for (const s of [-1, 1]) {
        die(builder, metal, track, s * 0.754, rim, 0.118, 0.032);
    }

    for (let i = 0; i < 6; i++) {
        box(metal, steel, -1.136, -1.456, i * 0.285 - 0.712, 0.632, 0.149, 0.112, 0, 0, 0.233);
    }

    builder.skin(
        metal,
        0x62_58_4a,
        [-0.726, 0.726].map(z => rim.slice(0, 8).map(([x, y]) => [x, y, z])),
    );

    for (const i of [-1, 0, 1]) {
        builder.line(
            metal,
            iron,
            rim.slice(2, 7).map(([x, y]) => [x, y, i * 0.519]),
            0.127,
        );
    }
};

// a piston has a fixed length sleeve and a slender sliding rod
const cylinder = (parent, builder, depth, baseLength, r) => {
    const g = new T.Group(),
        tip = new T.Group();

    parent.add(g);
    g.add(tip);
    const base = createGeometryBuilder(g);
    const bar = createGeometryBuilder(tip);

    for (const z of depth) {
        const l = baseLength;
        base.rod(builder.metal, builder.color, [0, 0, z], [l, 0, z], r * 2, r * 2, 9);
        base.rod(builder.metal, iron, [l - 0.15, 0, z], [l + 0.036, 0, z], r * 2.114, r * 2.114, 9);
        bar.rod(builder.metal, chrome, [0, 0, z], [1, 0, z], r * 1.164, r * 1.164, 9);
    }

    base.finish();
    bar.finish();

    return (x, y, u, v) => {
        const dx = u - x,
            dy = v - y;

        g.position.set(x, y, 0);
        g.rotation.z = Math.atan2(dy, dx);
        tip.position.x = baseLength;
        tip.scale.x = Math.max(Math.hypot(dx, dy) - baseLength, 0.005);
    };
};

const chips = (p, g) => {
    const count = 21;
    const mesh = new T.BufferGeometry();
    const xyz = new T.BufferAttribute(new Float32Array(count * 3), 3);
    xyz.setUsage(T.DynamicDrawUsage);
    mesh.setAttribute('position', xyz);
    const [x, z] = p.f.at(4.398, 0.732);
    const sync = {x, z};
    p.w.breaker = sync;

    const material = new T.PointsMaterial({
        map: p.w.lamp,
        size: 1.021,
        color: 0xbd_ae_9d,
        transparent: true,
        depthWrite: false,
        opacity: 0.574,
    });

    const dust = new T.Points(mesh, material);
    dust.frustumCulled = false;
    g.add(dust);

    return (t, impact, u) => {
        dust.visible = impact;
        sync.beat = impact ? Math.floor(t * 8.94) : null;

        if (!impact) {
            return;
        }

        for (let i = 0; i < count; i++) {
            const age = (i / count + t * (1.094 + 0.062 * (i % 7))) % 1;

            const heading = i * 2.445,
                height = age * (0.336 + 0.041 * (i % 9));

            xyz.setXYZ(
                i,
                u - 0.246 + age * Math.cos(heading) * 0.456,
                height,
                0.619 * age * Math.sin(heading),
            );
        }

        xyz.needsUpdate = true;
    };
};

// the tracked undercarriage stays planted while the two links aim at the work surface
export const buildExcavator = (p, x = 0, y = 0, z = 0, a = 0, scale = 1, crushing = true) => {
    const parent = new T.Group();
    p.group.add(parent);
    parent.position.set(x, y, z);
    parent.rotation.y = -a;
    parent.scale.setScalar(scale);
    const color = crushing ? 0xea_69_23 : 0xf7_a3_2a;
    const parts = [];

    const built = make => {
        const group = new T.Group();
        parent.add(group);
        const m = createGeometryBuilder(group);
        make({...p, ...m}, color);
        m.finish();
        parts.push(m);
        return group;
    };

    built((m, c) => {
        carriage(m);
        counterweight(m, c);
    });

    const elbow = built(boom),
        stickArm = built(stick),
        tool = built(crushing ? hammer : bucket);

    const one = cylinder(parent, {...p, color}, [-0.394, 0.394], 1.263, 0.113);
    const two = cylinder(parent, {...p, color}, [0], 1.896, 0.117);

    const X = 0.496,
        Y = 1.469;

    elbow.position.set(X, Y, 0);

    const L = 6.121,
        R = 3.426;

    const where = vec();
    const dust = crushing ? chips(p, parent) : null;

    const cycle = t => {
        const loc = p.w.uniforms.vehiclePos?.value;

        if (loc) {
            parent.getWorldPosition(where);
            const distance = Math.hypot(where.x - loc.x, where.z - loc.z);

            for (const m of parts) {
                m.show(distance / scale);
            }
        }

        const step = t * 0.41;

        const lift = crushing
            ? 0.047 + 1.156 * Math.max(Math.sin(step), 0) ** 3
            : 0.784 + 1.327 * Math.cos(0.524 * t);

        const slide = crushing ? 0.299 * Math.sin(0.82 * t) : 0.59 * Math.sin(0.524 * t + 0.77);
        let jump;

        if (crushing) {
            jump = lift < 0.127 ? 0.028 * Math.cos(t * 56.163) : 0;
        } else {
            jump = 0;
        }

        const tx = 7.216 + slide,
            ty = (crushing ? 2.395 : 2.081) + lift + jump;

        dust?.(t, lift < 0.114, tx);
        const dx = tx - X;
        const dy = ty - Y;
        const d = Math.hypot(dx, dy);
        const alpha = Math.atan2(dy, dx) + Math.acos((L * L + d * d - R * R) / (2 * L * d));

        const ca = Math.cos(alpha),
            sa = Math.sin(alpha);

        const hx = X + L * ca,
            hy = Y + L * sa;

        const beta = Math.atan2(ty - hy, tx - hx),
            cb = Math.cos(beta),
            sb = Math.sin(beta);

        elbow.rotation.z = alpha;
        stickArm.position.set(hx, hy, 0);
        stickArm.rotation.z = beta;
        tool.position.set(tx, ty, 0);

        tool.rotation.z = crushing
            ? -0.101 + 0.051 * lift
            : -0.328 + 0.618 * Math.sin(0.524 * t - 0.546);

        one(1.206, 1.384, X + 1.822 * ca - 0.681 * sa, Y + 1.822 * sa + 0.681 * ca);

        two(
            X + 3.257 * ca - 1.23 * sa,
            Y + 3.257 * sa + 1.23 * ca,
            hx - 0.783 * cb - 0.156 * sb,
            hy - 0.783 * sb + 0.156 * cb,
        );
    };

    cycle(0);
    return cycle;
};

// a three-axle site truck, baked into the same meshes as the surrounding work zone
export const buildTipper = builder => {
    const {box, metal, matte, lamp, glass: glaze, light, rod, level} = builder;

    const bed = 0x32_39_37,
        frame = 0x4e_52_4e;

    box(matte, dark, -0.056, 0.912, 0, 7.526, 0.322, 1.386);
    box(metal, iron, -0.684, 1.116, 0, 5.72, 0.172, 1.844);
    soft(builder, metal, 0xc0_c0_af, 0.567, 0.879, 0.863, 1.143, 0.698, 0.439, 0.106);

    for (const s of [-1, 1]) {
        for (const x of [-2.993, -1.521, 2.569]) {
            const z = 1.037 * s;
            hub(builder, 0x21_1f_20, x, 0.572, z, 0.401, 0.568, 18);
            hub(builder, track, x, 0.572, z + s * 0.201, 0.061, 0.478, 20);
            hub(builder, steel, x, 0.572, z + s * 0.241, 0.08, 0.314, 16);
            hub(builder, iron, x, 0.572, z + s * 0.293, 0.09, 0.151, 12);
            box(matte, dark, x - 0.618, 0.713, z, 0.055, 0.984, 0.479);
            level(137);

            for (let j = 0; j < 7; j++) {
                const a = (j * 2 * PI) / 7;

                hub(
                    builder,
                    iron,
                    x + 0.24 * Math.cos(a),
                    0.572 + 0.24 * Math.sin(a),
                    z + s * 0.293,
                    0.033,
                    0.036,
                    7,
                );
            }

            box(metal, frame, x, 1.211, z, 1.176, 0.068, 0.51);
            level();
        }

        box(metal, frame, 0.277, 0.632, s * 1.229, 2.14, 0.24, 0.086);
        box(metal, iron, 0.277, 0.967, s * 1.229, 2.14, 0.117, 0.086);
        box(matte, safety, 0.514, 0.864, s * 1.276, 0.231, 0.102, 0.017);
    }

    soft(builder, matte, white, 2.687, 2.161, 0, 2.152, 2.161, 2.406, 0.105);
    box(matte, dark, 3.669, 1.669, 0, 0.273, 1.046, 1.862);
    box(metal, white, 3.796, 1.472, 0, 0.13, 0.16, 1.924);
    soft(builder, metal, white, 3.619, 0.835, 0, 0.697, 0.614, 2.453, 0.079);
    box(matte, dark, 3.98, 0.86, 0, 0.039, 0.368, 1.108);
    box(metal, white, 4.007, 0.883, 0, 0.026, 0.172, 0.577);
    box(matte, dark, 3.745, 2.591, 0, 0.112, 1.122, 2.316, 0, 0, 0.071);
    box(glaze, glass, 3.793, 2.597, 0, 0.067, 1.009, 2.195, 0, 0, 0.071);

    for (let i = 0; i < 5; i++) {
        box(metal, frame, 3.819, 1.564 + i * 0.085, 0, 0.029, 0.03, 1.671);
    }

    box(metal, frame, 1.318, 2.093, 0.791, 0.264, 1.883, 0.362);
    soft(builder, matte, white, 2.642, 3.249, 0, 2.282, 0.162, 2.442, 0.05);

    for (const s of [-1, 1]) {
        const z = s * 1.213;
        box(glaze, glass, 2.944, 2.56, z, 1.295, 1.037, 0.034, 0, 0, 0.069);
        box(metal, white, 2.966, 1.749, z, 1.442, 0.562, 0.058);
        box(matte, iron, 2.04, 2.711, z, 0.178, 0.779, 0.065);
        box(matte, iron, 2.381, 1.954, z, 0.216, 0.063, 0.071);
        box(matte, track, 3.892, 0.827, s * 0.924, 0.224, 0.381, 0.597);
        box(lamp, light(0xff_eb_be, 0.336), 4.013, 0.891, s * 0.926, 0.026, 0.187, 0.449);
        box(lamp, 0xff_84_21, 4.016, 0.726, s * 0.924, 0.026, 0.076, 0.424);
        box(lamp, 0xd6_31_1c, -3.766, 0.878, s * 1.014, 0.078, 0.147, 0.38);
        box(matte, track, 3.618, 0.617, z, 0.677, 0.21, 0.214);
        level(179);
        rod(matte, iron, [3.411, 3.13, z], [3.541, 3.09, s * 1.537], 0.08);
        rod(matte, iron, [3.537, 3.1, s * 1.534], [3.537, 2.211, s * 1.527], 0.071);
        rod(matte, iron, [3.53, 2.213, s * 1.528], [3.541, 2.154, z], 0.08);
        soft(builder, matte, iron, 3.524, 2.674, s * 1.506, 0.157, 0.706, 0.242, 0.043);
        box(glaze, steel, 3.433, 2.69, s * 1.503, 0.028, 0.61, 0.189);

        for (const y of [0.644, 0.917, 1.171]) {
            box(metal, steel, 3.493, y, z, 0.523, 0.065, 0.258);
        }

        rod(matte, dark, [3.919, 2.044, s * 0.913], [3.872, 2.486, s * 0.409], 0.034);
        rod(matte, dark, [3.878, 2.14, s * 0.102], [3.877, 2.595, s * 0.67], 0.023);
        box(matte, 0xe7_83_11, 3.511, 3.357, s * 1.083, 0.17, 0.064, 0.148);
        level();
    }

    // dark box body and a steel visor over the cab
    box(metal, bed, -1.332, 2.193, 0, 5.21, 1.942, 2.383);
    box(metal, frame, -1.319, 3.198, 0, 5.375, 0.141, 2.561);
    box(metal, bed, 1.389, 2.482, 0, 0.131, 2.264, 2.522);
    box(metal, bed, 2.637, 3.584, 0, 2.67, 0.135, 2.561);
    box(metal, track, -1.365, 3.281, 0, 4.943, 0.063, 2.314);

    for (const s of [-1, 1]) {
        box(metal, frame, -1.276, 1.382, s * 1.216, 5.311, 0.242, 0.114);

        for (let i = 0; i < 7; i++) {
            box(metal, frame, 1.19 - i * 0.831, 2.263, s * 1.225, 0.17, 1.829, 0.104);
        }

        for (let i = 0; i < 7; i++) {
            box(
                matte,
                i % 2 ? white : 0xb8_30_1b,
                0.194 - i * 0.56,
                1.392,
                s * 1.288,
                0.521,
                0.063,
                0.013,
            );
        }

        box(metal, bed, 1.33, 2.305, s * 1.206, 0.15, 2.525, 0.141);
        box(metal, iron, -3.984, 2.212, s * 1.017, 0.09, 1.986, 0.218);
    }

    for (const z of [-1.12, -0.307, 0.307, 1.12]) {
        box(metal, frame, -3.977, 2.3, z, 0.089, 1.868, 0.113);
    }
};
