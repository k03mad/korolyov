import * as T from 'three';

import {buildSquareSignposts} from '../../../../city/roads/restriction-signs.js';
import {clumps} from '../../../../city/vegetation/flower-beds.js';
import {random} from '../../../../core/planar.js';
import {createPolishedSteel} from '../../../../engine/materials/polished-steel.js';

const {PI} = Math,
    tau = PI * 2;

const plate = 0xe0_de_d8;
const grey = 0x9b_97_91;

const center = 4.025,
    reach = 1.514;

const makeVector = (x, y, z) => new T.Vector3(x, y, z);

// join the brake-formed faces at an arris, keeping their highlights independent
const folded = (builder, m, rings, tints, caps = false) => {
    const count = rings[0].length;

    for (let i = 0; i < count; i++) {
        const j = (i + 1) % count;

        builder.skin(
            m,
            tints[i % tints.length],
            rings.map(row => [row[i], row[j]]),
        );
    }

    if (caps) {
        for (const edge of [rings[0], rings.at(-1)]) {
            const c = makeVector();

            for (const v of edge) {
                c.add(makeVector(...v));
            }

            const middle = c.multiplyScalar(1 / edge.length).toArray();

            for (let i = 0; i < count; i++) {
                builder.skin(m, plate, [
                    [middle, edge[i]],
                    [middle, edge[(i + 1) % count]],
                ]);
            }
        }
    }
};

const cradle = (builder, m) => {
    const {drum, rod} = builder;
    drum(m, 0x64_5f_5a, 0, 0.664, 0, 0.487, 0.484, 0.485, 40);
    drum(builder.metal, 0x42_41_3f, 0, 0.872, 0, 0.917, 0.029, 0.926, 52);
    drum(m, 0xd4_d3_d0, 0, 1.314, 0, 0.932, 0.852, 0.93, 60);
    drum(m, 0xb7_b6_af, 0, 1.747, 0, 0.93, 0.018, 0.906, 60);

    // folded support behind the globe
    const support = [
        [1.745, -0.315, 0.67, 0.574],
        [2.12, -0.32, 0.72, 0.656],
        [2.696, -0.272, 0.69, 0.767],
        [3.39, -0.27, 0.68, 0.863],
        [3.731, -0.265, 0.633, 0.876],
        [4.792, -0.152, 0.387, 0.746],
        [5.326, -0.053, 0.218, 0.647],
        [5.434, -0.003, 0.197, 0.62],
    ].map(([y, z, d, a]) => [
        [-a + 0.073, y, z],
        [a - 0.073, y, z],
        [a, y, z + 0.055],
        [a - 0.017, y, z + d - 0.053],
        [a - 0.063, y, z + d],
        [-a + 0.063, y, z + d],
        [-a + 0.017, y, z + d - 0.053],
        [-a, y, z + 0.055],
    ]);

    folded(
        builder,
        m,
        support,
        [plate, 0xc0_b9_af, 0xba_b9_b6, plate, grey, plate, 0xb9_b6_af, 0xc5_c3_c0],
        true,
    );

    builder.level(112);

    for (const [i, t] of support.entries()) {
        if (!i) {
            continue;
        }

        for (const j of [0, 2, 6]) {
            rod(m, grey, t[j], t[j + 1], 0.008);
        }

        for (const j of [0, 1]) {
            rod(m, 0xaa_a7_9f, support[i - 1][j], t[j], 0.014);
        }
    }

    builder.level();

    // the raised palm is hollow with a shallow ridge down its centre
    const hand = [
        [0.207, 1.751, 1.718, 0.578, 0.511],
        [0.419, 2.218, 1.714, 0.594, 0.54],
        [0.73, 2.545, 2.045, 0.674, 0.556],
        [1.035, 2.632, 2.116, 0.731, 0.571],
        [1.682, 2.67, 2.241, 0.781, 0.607],
        [2.364, 2.719, 2.438, 0.708, 0.604],
        [2.809, 2.864, 2.625, 0.659, 0.602],
        [3.151, 3.012, 2.844, 0.605, 0.593],
    ].map(([z, y, b, u, v]) => [
        [0, y, z],
        [u * 0.435, y - 0.018, z],
        [u, y - 0.103, z + 0.027],
        [v, b - 0.062, z + 0.017],
        [v * 0.36, b - 0.021, z],
        [0, b, z],
        [-v * 0.801, b - 0.013, z],
        [-v, b - 0.061, z + 0.022],
        [-u * 0.986, y - 0.083, z],
        [-u * 0.24, y - 0.013, z],
    ]);

    folded(
        builder,
        m,
        hand,
        [
            0xd2_cc_c3,
            0xca_c7_bf,
            plate,
            0x9b_9b_93,
            0xb0_a5_94,
            0xba_b6_b0,
            0x9a_9b_91,
            0xbb_ba_ba,
            0xbc_b7_ae,
            plate,
        ],
        true,
    );

    // the axle connects the shell to the backplate and the palm
    for (const s of [-1, 1]) {
        const from = [0, center + s * 0.637, reach - s * 0.936];
        const end = s > 0 ? [0, 5.092, 0.087] : [0, 2.917, 3.059];
        rod(m, 0xa7_a2_9a, from, end, 0.071, 0.071, 11);
        rod(m, grey, from, [0, center + s * 0.674, reach - s * 0.985], 0.439, 0.439, 24);
    }
};

const orbit = (builder, m, y, z, r, wide, deep, n) => {
    const rings = [];

    for (let j = 0; j <= n; j++) {
        const a = (tau * j) / n,
            c = Math.cos(a),
            s = Math.sin(a);

        const point = (u, v) => [u * c, center + u * s * y - v * z, reach + u * s * z + v * y];
        const d = r + wide * 0.5;
        const b = d - wide;
        const h = deep * 0.5;
        const k = 0.018;

        rings.push([
            point(b + k, -h),
            point(d - k, -h),
            point(d, -h + k),
            point(d, h - k),
            point(d - k, h),
            point(b + k, h),
            point(b, h - k),
            point(b, -h + k),
        ]);
    }

    folded(
        builder,
        m,
        rings,
        [
            0xe0_dc_d2, 0xd0_ce_ce, 0xc0_b9_b1, 0xe3_e1_df, 0xe2_e1_de, 0xd7_d1_c7, 0xb1_aa_a1,
            0xc4_c3_bf,
        ],
    );
};

const craft = (builder, m) => {
    const {pose, drum, orb, rod, box, level} = builder;

    pose(
        0.544,
        7.284,
        4.357,
        0.362,
        () => {
            const skin = 0xc6_c0_b9;

            const engine = (u, v, r, t = r, tint = skin) => {
                pose(
                    (u + v) * 0.5,
                    0,
                    0,
                    0,
                    () => drum(m, tint, 0, 0, 0, r, v - u, t, 12),
                    1,
                    0,
                    -PI * 0.5,
                );
            };

            engine(-0.167, 0.062, 0.032);
            engine(0.034, 0.12, 0.038, 0.047);
            engine(0.119, 0.179, 0.046, 0.048, 0x6d_6c_6d);
            orb(m, plate, 0.207, 0, 0, 0.052, 0.054, 0.054, 12);
            engine(0.247, 0.312, 0.032, 0.031, 0x58_55_59);
            engine(0.301, 0.477, 0.027, 0.063);
            engine(0.478, 0.674, 0.06, 0.059);
            engine(0.674, 0.713, 0.033, 0.052, 0x59_5b_59);

            for (const side of [-1, 1]) {
                box(builder.metal, 0x20_32_4b, 0.019, side * 0.174, 0, 0.083, 0.249, 0.019);
            }

            level(121);

            for (const side of [-1, 1]) {
                rod(m, grey, [0.008, 0.027 * side, 0], [0.008, 0.27 * side, 0], 0.014);

                for (let j = 0; j <= 6; j++) {
                    box(m, 0x73_77_76, 0.021, side * (0.05 + j * 0.041), 0, 0.087, 0.004, 0.023);
                }
            }

            engine(0.501, 0.514, 0.064, 0.064, 0x94_96_93);
            engine(0.646, 0.663, 0.064, 0.064, 0x9a_9d_9a);
            level();
        },
        1,
        0,
        0.327,
    );
};

const trajectory = (builder, m) => {
    const nodes = [
        [-1.458, 3.876, 1.532],
        [-1.473, 4.075, 1.736],
        [-1.438, 4.48, 2.082],
        [-1.34, 4.94, 2.441],
        [-1.111, 5.51, 2.944],
        [-0.844, 6, 3.359],
        [-0.609, 6.412, 3.719],
        [-0.317, 6.746, 4.007],
        [-0.005, 7.003, 4.194],
        [0.293, 7.181, 4.281],
        [0.548, 7.286, 4.364],
    ];

    const path = new T.CatmullRomCurve3(nodes.map(q => makeVector(...q)));

    const n = builder.w.quality ? 39 : 23,
        rings = [];

    for (let j = 0; j <= n; j++) {
        const t = j / n;
        const b = path.getPointAt(t);
        const forward = path.getTangentAt(t);
        const v = makeVector(0, -0.52, 0.851).cross(forward).normalize();
        const u = v.clone().cross(forward).normalize();

        const height = 0.017 + 0.111 * (1 - t),
            width = 0.017 + 0.166 * (1 - t) ** 1.11;

        const point = (x, y) =>
            b
                .clone()
                .addScaledVector(v, x * width)
                .addScaledVector(u, y * height)
                .toArray();

        rings.push([
            point(-1, -0.82),
            point(-0.913, -1),
            point(0.921, -1),
            point(1, -0.87),
            point(1, 0.876),
            point(0.926, 1),
            point(-0.921, 1),
            point(-1, 0.872),
        ]);
    }

    folded(
        builder,
        m,
        rings,
        [0xc8_c6_c2, plate, grey, 0xaa_a7_9c, plate, 0xd8_d7_ce, 0xd8_d0_c8, grey],
        true,
    );

    builder.level(116);

    for (let i = 4; i < n - 2; i += 5) {
        const [a, b] = rings[i];
        builder.rod(m, 0x8e_80_79, a, rings[i][7], 0.007);
        builder.rod(m, 0x75_6e_66, b, rings[i][2], 0.006);
    }

    builder.level();
    craft(builder, m);
};

const island = builder => {
    const {level, drum, box, matte} = builder;
    const radius = 2.938;
    drum(matte, 0x73_70_6a, 0, 0.031, 0, radius, 0.179, radius, 52);
    const edge = matte;
    const slices = 20;

    for (let i = 0; i < slices; i++) {
        const a = ((i + 0.47) * tau) / slices,
            r = radius - 0.064;

        box(
            matte,
            i % 2 ? 0x25_2a_30 : 0xf5_f2_e8,
            r * Math.sin(a),
            0.089,
            r * Math.cos(a),
            0.91,
            0.198,
            0.162,
            -a,
        );
    }

    drum(edge, 0x58_43_2a, 0, 0.161, 0, 2.827, 0.163, 2.652, 52);
    drum(builder.granite, 0xba_b2_ad, 0, 0.341, 0, 1.423, 0.237, 1.41, 40);
    level(158);
    const plant = clumps(builder, 7086);
    const rnd = random(73);

    for (let i = 0; i < 5; i++) {
        const count = 51 + i * 11,
            r = 1.453 + i * 0.301;

        for (let j = 0; j < count; j++) {
            const a = (tau * (j + 0.541 * rnd())) / count;

            const x = r * Math.sin(a),
                z = r * Math.cos(a);

            let kind;

            if (i === 0 || Math.sin(5 * a + i * 0.251) < -0.128) {
                kind = 7;
            } else {
                kind = i % 3 === 0 ? 0 : 6;
            }

            if (plant) {
                plant(x, 0.202, z, 0.174 + 0.159 * rnd(), kind, 0.312);
            } else {
                let orbColor;

                if (kind === 7) {
                    orbColor = 0xf9_cf_23;
                } else {
                    orbColor = kind === 0 ? 0xee_e9_e0 : 0xc4_1c_23;
                }

                builder.orb(matte, orbColor, x, 0.305, z, 0.179, 0.145, 0.176, 4);
            }
        }
    }

    level();
};

const sculpture = p => {
    const m = createPolishedSteel(p.w);
    island(p);
    cradle(p, m);
    const globe = new T.SphereGeometry(1, p.w.quality ? 56 : 33, p.w.quality ? 38 : 23);

    p.geometry(
        createPolishedSteel(p.w, true),
        0xff_ff_ff,
        globe,
        0,
        center,
        reach,
        1.185,
        1.185,
        1.185,
        -0.067,
        0.319,
        0.254,
    );

    const n = p.w.quality ? 61 : 38;
    orbit(p, m, 0.819, 0.573, 1.425, 0.173, 0.307, n);
    orbit(p, m, -0.573, 0.819, 1.503, 0.136, 0.346, n);
    trajectory(p, m);
};

export const buildSoyuzApolloMonument = builder => {
    builder.pose(0, 0, 0, 0, () => sculpture(builder), 1.054);
    buildSquareSignposts(builder);
};
