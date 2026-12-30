import * as T from 'three';

import {buildBronzeFigure} from '../../../../city/architecture/bronze-sculpture.js';
import {buildApproachSign} from '../../../../city/roads/restriction-signs.js';
import {random} from '../../../../core/planar.js';
import {createAtlasTile} from '../../../../engine/geometry/assembly.js';
import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

const stone = 0xff_fb_f9;
const slate = 0xa7_b0_b2;
const rise = 0.596;

const finishes = p => {
    const piece = (a, b, repeat, roughness, metal = 0.052) => {
        const map = createAtlasTile(p.w.pediment, a, b);

        const m = applyCityLighting(
            p.w,
            standard(0xff_ff_ff, metal, roughness, {
                map,
                bumpMap: map,
                bumpScale: 0.0135,
                emissiveMap: map,
                emissive: 0xff_e6_bd,
                emissiveIntensity: 0.049,
                side: T.DoubleSide,
                vertexColors: true,
            }),
            'podium',
        );

        m.userData.repeat = repeat;
        return m;
    };

    return {
        rose: piece(0, 0, 0.338, 0.237, 0.139),
        ash: piece(0, 1, 0.846, 0.492),
        path: piece(1, 1, 2.38, 0.362),
    };
};

// the lettering is cast in narrow strips, including the open e and round, unbroken o
const inscription = builder => {
    const {line, metal, orb} = builder;

    const scale = (x, y, h, d) => {
        const tint = 0x34_2d_2a,
            z = 1.071 + d * 0.65;

        const strip = pts =>
            line(
                metal,
                tint,
                pts.map(([a, b]) => [x + a * h, y + b * h, z]),
                d,
                d,
                7,
            );

        const arc = (a, b, r, t0 = 0, t1 = Math.PI * 2, k = 18) => {
            strip(
                Array.from({length: k + 1}, (_, i) => {
                    const t = t0 + ((t1 - t0) * i) / k;
                    return [a + r * Math.cos(t), b + r * Math.sin(t)];
                }),
            );
        };

        const dot = a => orb(metal, tint, x + h * a, y + 0.003, z, 0.009, 0.009, 0.009, 9);

        const k = a => {
            strip([
                [a, 0],
                [a, 1],
            ]);

            strip([
                [a + 0.589, 1],
                [a, 0.461],
                [a + 0.641, 0],
            ]);
        };

        const e = a => {
            arc(a + 0.5, 0.5, 0.5, 0, 1.934 * Math.PI);

            strip([
                [a, 0.57],
                [a + 0.994, 0.57],
            ]);
        };

        return {strip, arc, dot, k, e};
    };

    const main = scale(-0.531, 1.217, 0.1068, 0.0141);
    main.arc(0.5, 0.5, 0.5, 0.182, 1.958 * Math.PI);
    main.dot(1.019);

    main.strip([
        [1.31, 0],
        [1.31, 1],
        [2.067, 1],
        [2.067, 0],
    ]);

    main.dot(2.373);
    main.k(3.018);

    for (const x of [4.191, 6.273]) {
        main.arc(x, 0.5, 0.502);
    }

    main.strip([
        [4.882, 0],
        [4.882, 1],
        [5.276, 1],
    ]);

    main.arc(5.276, 0.724, 0.276, -Math.PI * 0.5, Math.PI * 0.5, 11);

    main.strip([
        [5.276, 0.448],
        [4.882, 0.448],
    ]);

    main.strip([
        [6.872, 0],
        [7.125, 1],
        [7.667, 1],
        [7.667, 0],
    ]);

    main.e(7.856);

    main.strip([
        [9.442, 1],
        [9.055, 1],
        [9.055, 0],
        [9.478, 0],
    ]);

    main.arc(9.442, 0.766, 0.234, -Math.PI * 0.5, Math.PI * 0.5, 8);
    main.arc(9.478, 0.266, 0.266, -Math.PI * 0.5, Math.PI * 0.5, 9);

    main.strip([
        [9.055, 0.532],
        [9.512, 0.532],
    ]);

    const sub = scale(-0.2286, 1.371, 0.0482, 0.0094);

    for (const x of [0.5, 2.528, 3.713]) {
        sub.arc(x, 0.5, 0.5);
    }

    for (const x of [1, 3.028]) {
        sub.strip([
            [x, 0],
            [x, 1],
        ]);
    }

    sub.k(1.228);

    sub.strip([
        [4.213, 1],
        [4.213, -0.206],
    ]);

    sub.arc(3.713, -0.137, 0.499, 3.321, 6.224, 10);
    sub.e(4.398);

    sub.strip([
        [5.677, 0],
        [5.677, 1],
        [6.083, 0.089],
        [6.512, 1],
        [6.512, 0],
    ]);

    sub.strip([
        [6.81, 1],
        [6.81, 0.303],
        [6.903, 0.062],
        [7.229, 0.013],
        [7.603, 0.151],
        [7.603, 1],
        [7.603, 0],
    ]);

    sub.k(7.837);
};

const face = (builder, m, c, ring) => {
    const [a, b] = ring;
    const u = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)).normalize();
    const v = new T.Vector3().fromArray(ring.at(-1)).sub(new T.Vector3().fromArray(a));
    v.addScaledVector(u, -v.dot(u)).normalize();
    const point = new T.Vector3();

    const vertex = q => {
        point.set(q[0] - a[0], q[1] - a[1], q[2] - a[2]);
        return [...q, u.dot(point), v.dot(point)];
    };

    const row = ring.map(pointOnRing => vertex(pointOnRing));
    const centre = [0, 1, 2].map(n => ring.reduce((sum, p) => sum + p[n], 0) / ring.length);
    row.push(row[0]);
    builder.skin(m, c, [row, row.map(() => vertex(centre))]);
};

const hewn = (builder, skin, base, top) => {
    for (let i = 0; i < base.length; i++) {
        const j = (i + 1) % base.length;
        face(builder, skin, stone, [base[i], base[j], top[j], top[i]]);
    }

    face(builder, skin, stone, top);
};

// cut carnations and a red tie on the lower, bevelled ledge
const offerings = builder => {
    const {matte, rod, line, level, skin} = builder;
    const rng = random(1932);

    const bloom = (x, y, z, r, color) => {
        const lobe = 5 + Math.floor(rng() * 3);
        const start = rng() * 4;

        const point = (k, s, t) => {
            const a = start + (k * Math.PI) / lobe;

            const u = r * Math.sin(a) * s,
                v = r * Math.cos(a) * s;

            return [x + u, y + 0.661 * v + 0.75 * r * t, z - 0.75 * v + 0.661 * r * t];
        };

        const ring = (radius, amp, h) =>
            Array.from({length: 2 * lobe + 1}, (_, k) =>
                point(k, radius + (k % 2 ? amp : -amp), h + (k % 2 ? -0.15 : 0.081)),
            );

        skin(matte, color, [
            ring(0.18, 0, -0.96),
            ring(0.864, 0.188, 0.19),
            ring(0.614, 0.083, 0.46),
            ring(0.081, 0, 0.49),
        ]);

        builder.orb(
            matte,
            0xff_ff_bf,
            x,
            y + r * 0.368,
            z + r * 0.336,
            r * 0.203,
            r * 0.223,
            r * 0.166,
            6,
        );
    };

    level(108);

    const bouquet = (x, y, z, stem, base, n) => {
        for (let i = 0; i < n; i++) {
            const a = i * 2.39;
            const spread = 0.052 * Math.sqrt(i);
            const u = x + Math.sin(a) * spread;
            const v = z + Math.cos(a) * spread * 0.51;
            const top = y + 0.018 * rng() - spread * 0.224;
            const end = [u, top, v];
            const root = [x + stem + 0.032 * rng(), base + 0.012 * rng(), z - 0.21 * rng()];
            const tie = [x + stem * 0.48, base + 0.029 + 0.023 * rng(), z - 0.085];
            line(matte, 0x44_62_2e, [root, tie, end], 0.006, 0.006, 5);
            const s = i % 2 ? 1 : -1;
            const mid = [(tie[0] + u) * 0.5, (tie[1] + top) * 0.5, (tie[2] + v) * 0.5];

            rod(
                matte,
                i % 3 ? 0x74_94_44 : 0x64_77_38,
                mid,
                [mid[0] + s * (0.071 + rng() * 0.054), mid[1] + 0.034, mid[2] + 0.025],
                0.018,
                0.006,
            );

            const col = [
                0xca_0e_16, 0xfd_f6_e7, 0xc5_0d_24, 0xff_46_41, 0xaf_16_22, 0xf7_e6_bc, 0xe1_16_27,
            ][i % 7];

            bloom(u, top, v, 0.029 + rng() * 0.024, col);
        }

        rod(
            matte,
            0x9a_10_16,
            [x + stem * 0.467, base + 0.003, z - 0.085],
            [x + stem * 0.534, base + 0.085, z - 0.086],
            0.028,
            0.059,
            8,
        );
    };

    bouquet(-0.857, 0.618, 1.397, 0.374, 0.566, 13);
    bouquet(0.385, 1.885, 0.949, -0.439, 1.814, 7);
    level();
};

const plinth = (builder, {rose, path}) => {
    const {box, metal, lamp, light} = builder;
    box(path, 0xff_fc_f8, 0, rise + 0.047, 0, 5.856, 0.106, 4.827);

    builder.pose(0, rise + 0.1, 0, 0, () => {
        box(rose, stone, 0, 0.804, 0, 1.405, 1.608, 2.142);
        box(rose, 0xca_cd_d1, 0, 1.611, 0, 1.361, 0.027, 2.088);
        const block = 0x66_75_6b;
        box(metal, block, 0, 1.705, 0, 1.294, 0.188, 2.046);

        // three planes of the stylised ascent meet at three different heights
        hewn(
            builder,
            rose,
            [
                [-1.28, 0, 1.459],
                [-1.597, 0, -1.621],
                [-0.699, 0, -1.676],
                [-0.699, 0, 1.459],
            ],
            [
                [-1.28, 0.481, 1.459],
                [-1.672, 1.128, -1.621],
                [-0.699, 1.305, -1.676],
                [-0.699, 0.481, 1.459],
            ],
        );

        hewn(
            builder,
            rose,
            [
                [-1.28, 0, 1.459],
                [-1.24, 0, 0.835],
                [-0.29, 0, 1.072],
                [-0.421, 0, 1.459],
            ],
            [
                [-1.28, 0.481, 1.459],
                [-1.24, 0.483, 0.835],
                [-0.29, 0.618, 1.072],
                [-0.421, 0.481, 1.459],
            ],
        );

        const a = [0.699, 0, 1.069],
            b = [1.431, 0, -1.471],
            c = [1.241, 0, -1.754],
            d = [0.699, 0, -1.685];

        const e = [0.699, 0.973, 1.069],
            f = [2.067, 1.632, -1.471],
            g = [2.002, 1.791, -1.754],
            h = [0.699, 1.351, -1.682];

        const k = [1.969, 1.03, -1.469],
            l = [1.909, 1.243, -1.751];

        face(builder, rose, stone, [a, b, k, f, e]);
        face(builder, rose, stone, [e, f, g, h]);
        face(builder, rose, stone, [b, c, l, k]);
        face(builder, rose, stone, [k, l, g, f]);
        face(builder, rose, stone, [c, d, h, g, l]);
        builder.level(154);
        inscription(builder);

        for (const s of [-1, 1]) {
            box(metal, 0x37_3d_40, s * 0.704, 0.043, 1.968, 0.164, 0.071, 0.177, 0, -0.478);
            box(lamp, light(0xff_ed_b5), s * 0.704, 0.078, 1.945, 0.14, 0.012, 0.148, 0, -0.478);
        }

        builder.level();
        offerings(builder);
        builder.pose(0, 1.797, -0.038, 0.017, () => buildBronzeFigure(builder), 0.003174);
    });
};

const stair = (builder, {rose, ash, path}) => {
    const {box, ground, level} = builder;
    box(ash, slate, 0, rise - 0.461, 0.24, 16.31, 0.886, 14.54);
    box(path, 0xff_fb_ef, 0, rise - 0.029, 0.206, 5.95, 0.058, 14.607);

    for (const s of [-1, 1]) {
        box(ash, 0xe8_e5_e2, 5.571 * s, rise - 0.028, 0.206, 5.197, 0.056, 14.607);
        box(rose, stone, 8.305 * s, rise - 0.271, -1.94, 0.298, 0.87, 13.788);
        box(rose, stone, 8.303 * s, rise + 0.161, -1.94, 0.367, 0.064, 13.806);

        for (let i = 0; i < 6; i++) {
            box(
                ash,
                slate,
                s * (8.291 + 0.373 * i),
                rise - 0.071 - 0.122 * i,
                6.231,
                0.376,
                0.159,
                2.603,
            );
        }

        for (let i = 0; i < 5; i++) {
            box(
                ash,
                slate,
                s * (8.293 + 0.373 * i),
                rise - 0.071 - 0.112 * i,
                -6.931,
                0.376,
                0.161,
                3.918,
            );
        }

        // the narrow grass between the steps and the road sits on a second retaining wall
        const garden = builder.gravel;
        box(garden, 0x84_a9_63, s * 9.183, 0.094, -0.252, 1.486, 0.212, 10.279);
        box(rose, 0xca_cd_d1, s * 9.978, -0.024, -0.252, 0.158, 0.438, 10.322);

        for (const z of [-5.384, 4.914]) {
            box(ash, slate, s * 9.202, 0.034, z, 1.687, 0.347, 0.08);
        }
    }

    for (let i = 0; i < 3; i++) {
        box(ash, slate, 0, rise - 0.086 - 0.114 * (i + 1), 7.699 + i * 0.379, 19.982, 0.168, 0.381);

        box(
            ash,
            slate,
            0,
            rise - 0.459 - 0.107 * (i + 1),
            11.583 + i * 0.381,
            19.974,
            0.253,
            0.386,
        );

        box(ash, slate, 0, rise - 0.159 - 0.11 * i, -7.286 - i * 0.446, 16.259, 0.245, 0.452);
    }

    box(ash, 0xd4_d3_d5, 0, rise - 0.65, 9.993, 19.962, 0.612, 2.811);
    box(path, 0xe7_d9_d3, 0, rise - 0.185, 8.255, 5.954, 0.366, 1.492);
    // an offset line of joints in each course makes the pink walkway legible from a car
    level(101);

    for (let i = 0; i < 19; i++) {
        const z = 2.633 + i * 0.354;
        const end = Math.min(8.998, z + 0.175);
        box(rose, 0x93_98_9b, 0, rise + 0.002, end, 5.923, 0.003, 0.006);

        for (let j = 0; j < (i % 2 ? 7 : 6); j++) {
            const x = -2.975 + (j + (i % 2 ? 0.484 : 1)) * 0.851;

            box(
                rose,
                0x92_96_94,
                x,
                rise + 0.002,
                (end + z - 0.176) * 0.5,
                0.008,
                0.003,
                end - z + 0.176,
            );
        }
    }

    level();

    // granite coping behind the figure, protecting the roots of the spruces
    const rim = (x, z, u, v, width, h) => {
        const a = ground(x, z),
            b = ground(u, v),
            length = Math.hypot(u - x, v - z);

        const angle = Math.atan2(v - z, u - x);

        builder.pose(
            (x + u) * 0.5,
            (a + b) * 0.5,
            (z + v) * 0.5,
            angle,
            () => {
                box(rose, stone, 0, h * 0.5 - 0.065, 0, length + 0.029, h + 0.13, width);
                box(rose, 0xf1_df_dc, 0, h + 0.016, 0, length + 0.031, 0.047, width + 0.046);
            },
            1,
            0,
            Math.atan2(b - a, length),
        );
    };

    rim(-4.491, -9.41, 3.716, -9.41, 0.349, 0.314);

    for (const x of [-4.431, 3.677]) {
        rim(x, -9.41, x, -15.218, 0.329, 0.316);
    }
};

export const buildSergeyKorolyovMonument = builder => {
    const surface = finishes(builder);
    buildApproachSign(builder);
    stair(builder, surface);
    plinth(builder, surface);
};
