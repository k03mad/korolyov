import * as T from 'three';

import {createGeometryBuilder} from '../../../../engine/geometry/assembly.js';
import {klyazmaBeachFrame, createSiteFrame} from '../../landmarks/site-frames.js';

const {PI} = Math;
const grey = 0x8c_90_92;
const iron = 0x39_3e_41;
const white = 0xf2_ee_e3;
const blue = 0x1e_69_a9;
const carmine = 0xa6_38_29;
const red = 0xed_58_34;
const ochre = 0xff_ac_26;
const spruce = 0x79_53_35;

const lookout = builder => {
    const {box, rod, matte, metal, glass, panel, letters, drum} = builder;
    box(matte, 0x69_47_36, 0, 2.877, 0, 5.493, 0.235, 4.167);

    for (const s of [-1, 1]) {
        for (const k of [-1, 1]) {
            box(matte, 0xef_ef_e8, s * 2.236, 3.966, k * 1.617, 0.156, 2.386, 0.141);
        }

        box(matte, 0xc5_49_32, 0, 3.38, s * 1.643, 4.448, 0.939, 0.088);
        box(matte, 0xc5_49_32, s * 2.189, 3.38, 0, 0.112, 0.939, 3.351);
        const lights = glass;
        const glow = 0x39_51_6c;
        box(lights, glow, 0, 4.489, s * 1.641, 4.39, 1.324, 0.084);
        box(lights, glow, s * 2.206, 4.489, 0, 0.095, 1.324, 3.26);

        for (let i = -1; i <= 1; i++) {
            box(metal, white, i * 1.119, 4.468, s * 1.69, 0.062, 1.401, 0.092);
        }

        for (let j = 0; j < 2; j++) {
            box(metal, white, s * 2.24, 4.468, (j - 0.5) * 1.134, 0.096, 1.401, 0.061);
        }

        panel(letters('СПАСАТЕЛИ'), white, 0, 3.429, s * 1.708, 3.882, 0.439, s > 0 ? 0 : PI);
        box(matte, red, 2.247 * s, 3.433, 0, 0.063, 0.844, 1.81);

        for (const k of [0, 1]) {
            box(matte, white, 2.296 * s, 3.433, 0, 0.053, k ? 0.193 : 0.688, k ? 0.683 : 0.212);
        }

        box(metal, 0xb0_2f_24, 0, 5.428, s * 0.989, 5.558, 0.189, 2.168, 0, s * 0.276);

        for (const x of [-1.813, -0.93, 0, 0.93, 1.813]) {
            box(matte, 0x8c_58_41, x, 1.369, 1.651 * s, 0.106, 2.766, 0.142);
        }
    }

    drum(metal, iron, 1.641, 6.497, -0.378, 0.052, 3.826, 0.036, 7);
    box(matte, ochre, 1.17, 7.877, -0.378, 1.014, 0.582, 0.058, 0.322);

    for (const x of [-1, 1]) {
        rod(metal, grey, [2.556 * x, 0.138, 0.103], [2.278 * x, 2.846, 0.103], 0.082);

        for (let i = 0; i < 8; i++) {
            box(metal, white, (2.552 - i * 0.033) * x, 0.33 + i * 0.331, 0.454, 0.068, 0.07, 0.748);
        }

        rod(metal, grey, [2.556 * x, 0.138, 0.824], [2.278 * x, 2.846, 0.824], 0.082);
    }
};

const crossing = (builder, road) => {
    const {
        box,
        rod,
        line,
        metal,
        matte,
        granite,
        panel,
        light,
        letters,
        lamp,
        ground,
        level,
        drum,
    } = builder;

    const depth = road.length * 0.5;
    const rise = (x, z) => ground(x, z) + road.lift(depth - z);
    const zinc = 0xb9_c2_c6;
    const pole = 0x9c_a1_a1;
    const paint = 0xb3_41_2b;

    // two reinforced concrete bents and the cap over the splayed approach slabs
    for (const z of [-11.96, 11.96]) {
        const h = rise(0, z);
        box(granite, 0xb5_b3_aa, 0, h - 1.159, z, 9.816, 0.539, 1.311);

        for (const s of [-1, 1]) {
            const x = s * 3.46;
            box(granite, 0xcc_c8_b7, x, h - 2.161, z, 1.453, 1.781, 1.1);
            box(granite, 0x75_75_67, x, h - 2.97, z, 1.635, 0.661, 1.321);

            line(
                granite,
                0xc0_bc_ae,
                [
                    [x, h - 1.933, z],
                    [x * 0.546, h - 1.371, z],
                ],
                0.284,
                1.119,
            );
        }
    }

    for (const s of [-1, 1]) {
        const outside = s * 5.122;
        const beam = s * 4.264;

        for (const h of [-0.858, -0.432]) {
            box(metal, 0x64_66_6a, s * 5.194, 2.907 + h, 0, 0.115, 0.189, 61.293);
        }

        const n = 28,
            step = (2 * depth) / n;

        for (let i = 0; i < n; i++) {
            const z = step * i - depth;
            const h = rise(outside, z);
            const k = rise(outside, z + step);

            const rail = (x, y, thick, c) =>
                rod(metal, c, [x, h + y, z], [x, k + y, z + step], thick);

            if (i < n - 1) {
                rail(outside, 1.184, 0.067, paint);
                rail(outside, 0.235, 0.058, paint);
            }

            box(metal, carmine, outside, h + 0.689, z, 0.075, 1.116, 0.074);

            rod(
                granite,
                0xba_b9_af,
                [outside, h + 0.062, z],
                [outside, k + 0.062, z + step],
                0.188,
                0.192,
            );

            // the folded steel crash barrier is separate from the red pedestrian railing
            const top = 0.771;
            const at = (d, u) => [beam - 0.111 * s - u * s, h + top - d, z];

            const cross = [
                [0, 0.01],
                [0.05, 0.082],
                [0.092, 0.082],
                [0.16, 0],
                [0.22, 0.082],
                [0.26, 0.082],
                [0.312, 0.01],
            ];

            const begin = cross.map(([d, u]) => at(d, u));
            const end = begin.map(([x, y]) => [x, y + k - h, z + step]);
            builder.skin(metal, zinc, [begin, end], s < 0);
            box(metal, 0x77_83_89, beam, h + 0.405, z, 0.092, 0.667, 0.111);
            box(metal, pole, beam - 0.052 * s, h + 0.588, z, 0.169, 0.207, 0.116);

            if (i % 3 === 0) {
                box(
                    lamp,
                    light(s < 0 ? 0xff_ea_d5 : 0xee_39_24, 0.458),
                    beam - 0.174 * s,
                    h + 0.652,
                    z,
                    0.089,
                    0.092,
                    0.061,
                );
            }

            level(212);
            box(metal, iron, beam, h + 0.121, z, 0.246, 0.049, 0.248);

            if (i < n - 1) {
                for (let j = 1; j <= 12; j++) {
                    box(
                        metal,
                        paint,
                        outside,
                        h + 0.705 + ((k - h) * j) / 13,
                        z + (step * j) / 13,
                        0.028,
                        0.932,
                        0.029,
                    );
                }
            }

            for (const d of [0.067, 0.225]) {
                box(metal, 0x88_93_95, beam - s * 0.204, h + top - d, z, 0.024, 0.032, 0.039);
            }

            level();
        }

        const z = -s * 30.924;
        const h = rise(0, z);
        box(granite, 0x95_8d_83, 0, h - 1.746, z, 10.392, 2.12, 1.702);
        box(granite, 0xce_cb_b8, 0, h - 0.991, z, 10.678, 0.287, 2.187);

        for (const sign of [-1, 1]) {
            const cap = sign * 5.231;

            for (let j = 0; j < 7; j++) {
                const a = (j * PI) / 14;

                const rim = angle => [
                    cap + sign * Math.sin(angle) * 5.032,
                    h - 3.114,
                    z + Math.cos(angle) * 4.641 * s,
                ];

                const base = angle => [
                    cap + 0.063 * sign,
                    h - 0.651,
                    z + 0.094 * s * Math.cos(angle),
                ];

                const next = a + PI / 14 - 0.003;

                builder.skin(granite, j % 2 ? 0xa9_a4_96 : 0xba_b5_a8, [
                    [rim(a), rim(next)],
                    [base(a), base(next)],
                ]);
            }
        }

        // steps down from the eastern end of the bridge to the path on either bank
        const v = depth - 1.276;
        const top = rise(outside, v) + 0.079;
        const bottom = ground(12.32 * s, v) - 0.084;

        const stairs = 17,
            stepDown = (top - bottom) / stairs;

        const u = 7.141;
        const run = 0.312 * stairs;
        box(granite, 0xc8_c4_b8, s * 6.107, top - 1.329, v, 2.179, 2.659, 2.447);

        for (let k = 0; k < stairs; k++) {
            const x = (u + (k + 0.5) * 0.312) * s,
                y = top - (k + 1) * stepDown;

            box(
                granite,
                0xbf_b8_a7,
                x,
                (bottom + y) * 0.5 - 0.193,
                v,
                0.317,
                y - bottom + 0.383,
                2.43,
            );

            box(metal, 0x8a_86_7c, x + s * 0.146, y - 0.027, v, 0.036, 0.049, 2.226);
        }

        for (const side of [-1, 1]) {
            const zz = v + side * 1.196;

            for (const y of [0.23, 1.113]) {
                const list = [
                    [outside, top + y, zz],
                    [s * u, top + y, zz],
                    [s * (u + run), bottom + y, zz],
                ];

                line(metal, carmine, list, 0.055);
            }

            for (let k = 0; k <= 8; k++) {
                box(
                    metal,
                    paint,
                    (u + (run * k) / 8) * s,
                    top + 0.571 - ((top - bottom) * k) / 8,
                    zz,
                    0.049,
                    1.13,
                    0.061,
                );
            }
        }
    }

    for (const z of [-13.84, 13.84]) {
        const x = -4.884;
        const h = rise(x, z);
        const top = h + 8.001;
        box(metal, iron, x, h + 0.162, z, 0.319, 0.195, 0.327);
        drum(metal, pole, x, h + 3.912, z, 0.134, 7.628, 0.076, 9);
        drum(metal, 0xf2_ee_e3, x, h + 0.836, z, 0.144, 1.328, 0.132, 9);
        const head = [];

        for (let i = 0; i <= 7; i++) {
            const t = (i * PI) / 16;
            head.push([x + 1.528 * (1 - Math.cos(t)), top - 0.434 + 1.774 * Math.sin(t), z]);
        }

        head.push([x + 2.172, top + 1.533, z]);
        line(metal, zinc, head, 0.094, 0.094, 8);
        const u = x + 2.29;
        builder.orb(metal, 0x57_59_55, u, top + 1.493, z, 0.426, 0.102, 0.198, 10);
        builder.orb(lamp, light(0xff_d6_9a, 0.557), u, top + 1.426, z, 0.361, 0.088, 0.157, 10);
    }

    const u = 8.168;
    const z = 43.974;
    const y = ground(u, z) + 0.268;

    for (const k of [-1, 1]) {
        drum(metal, zinc, u + 0.918 * k, y + 1.754, z, 0.049, 3.572, 0.043, 7);
    }

    box(matte, white, u, y + 3.461, z, 2.231, 0.519, 0.071);
    box(matte, 0x18_45_82, u, y + 3.461, z + 0.036, 2.161, 0.459, 0.026);
    panel(letters('р. КЛЯЗЬМА'), white, u, y + 3.468, z + 0.056, 1.92, 0.291);
};

const hut = builder => {
    const {box, matte, metal, glass, panel, letters, level, ground} = builder;
    const z = -13.7;
    const y = ground(0, z);
    box(matte, 0xca_84_4b, 0, y + 1.336, z, 6.6, 3.152, 4.114);
    box(metal, 0x4e_62_67, 0, y + 3.117, z, 7.16, 0.486, 4.82, 0, 0.039);
    box(matte, 0x23_50_5b, 0, y + 2.768, z + 2.35, 6.693, 0.614, 0.261);
    panel(letters('ПРОКАТ   ·   САПЫ  И  ЛОДКИ'), white, 0, y + 2.763, z + 2.496, 5.837, 0.411);
    box(metal, iron, 0, y + 1.729, z + 2.063, 4.883, 1.351, 0.121);
    box(glass, 0x25_39_47, 0, y + 1.723, z + 2.116, 4.677, 1.204, 0.099);
    box(matte, spruce, 0, y + 1.038, z + 2.248, 5.243, 0.112, 0.519);

    for (const s of [-1, 1]) {
        box(metal, 0xe5_e2_c6, 1.193 * s, y + 1.714, z + 2.186, 0.066, 1.258, 0.073);
    }

    const back = z - 2.084;
    box(matte, 0x27_54_57, 0, y + 1.68, back, 5.756, 1.467, 0.121);
    panel(letters('ПЛЯЖ  •  ПРОКАТ'), white, 0, y + 1.694, back - 0.08, 4.982, 0.624, PI);
    box(metal, white, 0, y + 2.554, back - 0.143, 6.158, 0.202, 0.528, 0, -0.17);

    for (const s of [-1, 1]) {
        const x = 3.34 * s;
        const a = -s * PI * 0.5;
        box(matte, 0x31_46_4b, x, y + 1.557, z, 0.138, 1.589, 2.994);
        box(glass, 0x30_44_62, x + 0.049 * s, y + 1.553, z, 0.131, 1.445, 2.884);

        for (const k of [-1, 0, 1]) {
            box(metal, white, x + 0.17 * s, y + 1.56, z + k * 0.943, 0.074, 1.556, 0.082);
        }

        box(matte, 0x28_55_5b, x + 0.089 * s, y + 2.714, z, 0.124, 0.642, 3.98);
        panel(letters('ПЛЯЖ'), white, x + 0.17 * s, y + 2.723, z, 2.478, 0.384, a);

        for (let k = 0; k < 2; k++) {
            const u = x + s * (0.94 + k * 0.462),
                v = z - 1.42 + 0.835 * k;

            builder.orb(
                matte,
                k ? ochre : 0x58_9a_d3,
                u,
                y + 1.614,
                v,
                0.389,
                1.715,
                0.138,
                14,
                0.432 * s,
            );

            box(matte, white, u - 0.061 * s, y + 1.343, v + 0.12, 0.488, 0.156, 0.064, 0.432 * s);
        }
    }

    level(158);

    for (let i = 0; i < 53; i++) {
        box(matte, 0x98_63_3c, (i - 26) * 0.122, y + 1.277, z + 2.061, 0.014, 2.663, 0.019);
    }

    level();
};

const canoe = (builder, n) => {
    const {ground, g, metal, matte, glass} = builder;

    const holder = new T.Group(),
        paddle = new T.Group();

    g.add(holder);
    holder.add(paddle);
    paddle.position.set(0, 0.622, -0.068);

    const m = createGeometryBuilder(holder),
        oar = createGeometryBuilder(paddle);

    const rows = [];

    for (let j = 0; j <= 12; j++) {
        const z = (j - 6) * 0.397;
        const r = Math.sqrt(1 - (j / 6 - 1) ** 2);
        const y = 0.162 * (1 - r);

        rows.push([
            [-0.491 * r, y + 0.268, z],
            [-0.391 * r, y + 0.018, z],
            [0, y - 0.12, z],
            [0.391 * r, y + 0.018, z],
            [0.491 * r, y + 0.268, z],
        ]);
    }

    m.skin(matte, n ? ochre : red, rows);

    m.skin(
        matte,
        n ? 0xeb_76_2d : 0xf5_8d_26,
        rows.map(q => [q[0], q.at(-1)]),
    );

    m.orb(matte, iron, 0, 0.268, -0.172, 0.339, 0.069, 0.71, 10);
    m.orb(matte, blue, 0, 0.507, 0, 0.206, 0.344, 0.153, 9);
    m.orb(matte, 0xff_68_2f, 0, 0.548, 0.008, 0.214, 0.228, 0.201, 9);
    m.orb(matte, 0xd6_a1_84, 0, 0.922, -0.012, 0.12, 0.143, 0.132, 9);
    m.orb(matte, 0x17_2b_42, 0, 0.998, 0.006, 0.136, 0.11, 0.136, 10);
    oar.rod(metal, iron, [-1.222, 0, 0], [1.222, 0, 0], 0.047);

    for (const sign of [-1, 1]) {
        oar.orb(matte, white, sign * 1.082, 0, 0, 0.248, 0.096, 0.036, 10);
        oar.orb(matte, blue, sign * 0.275, 0.026, 0, 0.207, 0.083, 0.086, 8);
        oar.orb(matte, 0xd8_92_71, sign * 0.397, 0.016, 0, 0.064, 0.067, 0.07, 8);
        m.rod(glass, 0xaa_cc_cd, [sign * 0.444, 0.012, 0.318], [sign * 0.995, 0.014, 3.768], 0.055);
    }

    m.finish();
    oar.finish();

    return t => {
        const a = PI * n + t * 0.0422 + 0.732,
            b = 17.438 + n * 3.81;

        const x = 21 + 59.841 * Math.sin(a),
            z = 45.243 + b * Math.cos(a);

        holder.position.set(x, ground(x, z) - 0.102 + 0.031 * Math.sin(t * 2.11), z);
        holder.rotation.y = Math.atan2(-59.841 * Math.cos(a), b * Math.sin(a));
        holder.rotation.z = 0.034 * Math.sin(t * 2.589);

        paddle.rotation.set(
            0.473 * Math.cos(t * 2.589),
            -0.38 * Math.cos(t * 2.589),
            0.568 * Math.sin(t * 2.589),
        );
    };
};

const boardwalk = builder => {
    const {metal, matte, box, rod, drum, ground, level, obstacle} = builder;
    hut(builder);
    const tick = [canoe(builder, 0), canoe(builder, 1)];
    const sand = 0xb2_82_53;

    for (let i = 0; i < 24; i++) {
        const x = (i - 5) * 4.16,
            z = 19 + 1.28 * Math.sin(i * 0.89);

        drum(matte, i % 2 ? white : red, x, ground(x, z) + 0.049, z, 0.155, 0.249, 0.12, 8);
    }

    for (let j = 0; j < 7; j++) {
        const z = 12.65 + j * 2;

        for (const s of [-1, 1]) {
            drum(metal, iron, 4 + s * 1.105, ground(4, z) - 0.28, z, 0.12, 1.83, 0.12, 7);
        }

        box(matte, sand, 4, ground(4, z) + 0.266, z, 2.832, 0.21, 2.041);
    }

    for (let j = 0; j < 2; j++) {
        box(matte, 0x3e_77_3e, 4, ground(4, 17) + 0.408 + 0.256 * j, 16.91, 1.1, 0.231, 4.871);
    }

    const colors = [ochre, 0xe9_64_41, blue, 0x44_ab_a9];
    const umbrellas = [-18.7, -9.644, 13.4, 22, 32.838, 42.291, 56.768, 67, 78.526];

    for (let i = 0; i < umbrellas.length; i++) {
        const x = umbrellas[i],
            z = i < 6 ? -2.719 + (i % 3) * 1.484 : -3.496;

        const y = ground(x, z);
        const c = colors[i % 4];
        obstacle(x, z, 0.123, 0.123, 2.39);
        drum(metal, white, x, y + 1.218, z, 0.046, 2.554, 0.045, 7);

        for (let j = 0; j < 12; j++) {
            const edge = k => [
                x + 1.904 * Math.cos((k * PI) / 6),
                y + 2.251,
                z + 1.904 * Math.sin((k * PI) / 6),
            ];

            const apex = [x, y + 2.924, z];

            builder.skin(matte, j % 2 ? white : c, [
                [edge(j), edge(j + 1)],
                [apex, apex],
            ]);
        }

        level(306);

        for (const s of [-1, 1]) {
            const u = x + s * 1.072,
                v = z + 1.021;

            obstacle(u, v, 0.752, 2.187, 0.746);
            box(matte, white, u, y + 0.331, v, 0.797, 0.121, 1.252);
            box(matte, white, u, y + 0.583, v - 0.813, 0.797, 0.111, 0.861, 0, 0.701);

            for (let k = 0; k < 4; k++) {
                box(
                    matte,
                    c,
                    u - 0.279 + 0.191 * k,
                    y + 0.634,
                    v - 0.783,
                    0.11,
                    0.051,
                    0.837,
                    0,
                    0.701,
                );
            }

            for (const boardwalkIndex of [-1, 1]) {
                const d = u + 0.321 * boardwalkIndex;
                rod(metal, grey, [d, y - 0.142, v - 0.686], [d, y + 0.367, v + 0.432], 0.061);
                rod(metal, grey, [d, y - 0.142, v + 0.451], [d, y + 0.367, v - 0.697], 0.061);
            }
        }

        level();
    }

    for (const s of [-1, 1]) {
        const x = 43 + s * 5.541,
            z = -15.156;

        obstacle(x, z, 0.17, 0.17, 2.734);
        box(metal, white, x, ground(x, z) + 1.258, z, 0.119, 2.884, 0.119);
    }

    const floor = ground(43, -15.156);

    for (const h of [1.315, 2.489]) {
        box(matte, white, 43, floor + h, -15.156, 11.316, 0.088, 0.034);
    }

    level(191);

    for (let k = 0; k < 55; k++) {
        box(matte, iron, 37.494 + 0.203 * k, floor + 1.939, -15.156, 0.027, 1.151, 0.022);
    }

    for (let k = 0; k < 7; k++) {
        box(matte, grey, 43, floor + 1.416 + k * 0.16, -15.155, 11.1, 0.019, 0.027);
    }

    return t => {
        for (const move of tick) {
            move(t);
        }
    };
};

// separate structures follow the ends of the mapped path, including the pipe crossing
const footbridge = (builder, bridge) => {
    const {box, rod, drum, level, ground, metal, matte, granite} = builder;
    const {width, span, length, style} = bridge;
    const truss = style === 'truss';
    const pipe = style === 'pipe';
    const village = style === 'burkovo';
    const half = width * 0.5;
    const end = length * 0.5;
    const edge = span * 0.5;
    let beam;

    if (truss) {
        beam = 0x69_45_37;
    } else if (pipe) {
        beam = 0x68_31_29;
    } else {
        beam = village ? 0x35_5d_56 : 0x46_53_4f;
    }

    let post;

    if (pipe) {
        post = 0x88_43_31;
    } else if (truss) {
        post = 0x83_49_32;
    } else {
        post = village ? 0x56_8b_76 : 0x45_5b_52;
    }

    let deck;

    if (truss) {
        deck = 0.928;
    } else if (pipe) {
        deck = 1.768;
    } else {
        deck = village ? 1.246 : 0.867;
    }

    const pavement = deck + 0.062;
    const axis = truss ? 1.153 : half - 0.021;
    const n = Math.ceil(span / (truss ? 2.45 : 2.483));
    const step = span / n;
    const board = pipe ? 0x75_54_46 : 0xa3_88_67;
    const boards = !pipe && !truss;
    const face = boards ? board : 0x86_7f_74;
    box(matte, face, 0, deck, 0, width, 0.124, span);

    for (const s of [-1, 1]) {
        const x = axis * s;
        box(metal, beam, x, deck - 0.166, 0, 0.151, 0.323, span + 0.277);
        box(metal, post, x, deck - 0.317, 0, 0.227, 0.041, span + 0.331);
        box(metal, beam, x, pavement + 0.046, 0, 0.124, 0.092, span);

        for (const high of [0.487, 1.116]) {
            box(metal, post, x, pavement + high, 0, 0.076, 0.056, span + 0.067);
        }

        if (truss) {
            box(metal, beam, x, pavement + 2.599, 0, 0.143, 0.173, span + 0.084);
        }

        if (pipe) {
            rod(
                metal,
                0x85_44_33,
                [x, deck - 0.397, -edge - 0.411],
                [x, deck - 0.397, edge + 0.411],
                0.297,
                0.297,
                12,
            );
        }

        for (let i = 0; i <= n; i++) {
            const z = step * i - edge;
            const top = truss ? 2.55 : 1.101;
            box(metal, post, x, deck + top * 0.5, z, truss ? 0.119 : 0.064, top + 0.138, 0.078);

            if (s > 0) {
                box(metal, beam, 0, deck - 0.114, z, 2 * axis + 0.14, 0.148, 0.156);
            }

            if (truss && s > 0) {
                box(metal, beam, 0, pavement + 2.611, z, 2 * axis + 0.11, 0.122, 0.127);
            }

            if (i === n) {
                continue;
            }

            if (truss) {
                const reverse = i % 2;

                rod(
                    metal,
                    beam,
                    [x, pavement + (reverse ? 2.561 : 0), z],
                    [x, pavement + (reverse ? 0 : 2.561), z + step],
                    0.124,
                );

                if (s > 0) {
                    rod(
                        metal,
                        post,
                        [x, pavement + 2.65, z],
                        [-x, pavement + 2.65, z + step],
                        0.095,
                    );
                }
            } else if (pipe || village) {
                const high = pavement + 0.992;
                rod(metal, beam, [x, high, z], [x, pavement + 0.111, z + step], 0.045);
                rod(metal, post, [x, pavement + 0.111, z], [x, high, z + step], 0.044);
            } else {
                box(metal, post, x, pavement + 0.263, z + step * 0.5, 0.037, 0.037, step);
                box(metal, post, x, pavement + 0.786, z + step * 0.5, 0.037, 0.037, step);
            }
        }

        const h = ground(0, s * end);
        const spanLand = end - edge;
        const rise = pavement - h;

        const stairs = Math.ceil(rise / 0.168),
            stride = spanLand / stairs;

        box(
            granite,
            0x7b_79_71,
            0,
            h + (deck - h) * 0.5 - 0.349,
            s * edge,
            width + 0.363,
            deck - h + 0.473,
            0.743,
        );

        for (let j = 0; j < stairs; j++) {
            const t = rise * (1 - (j + 1) / stairs);
            const z = s * (edge + (j + 0.5) * stride);

            box(
                granite,
                0xb6_b0_a2,
                0,
                h + t * 0.5 - 0.151,
                z,
                width + 0.098,
                t + 0.288,
                stride + 0.006,
            );

            box(
                metal,
                0x6a_66_5a,
                0,
                h + t - 0.019,
                z + s * (stride * 0.5 - 0.03),
                width,
                0.031,
                0.061,
            );
        }

        for (const k of [-1, 1]) {
            const footbridgeX = k * (half - 0.047);

            for (const up of [0.463, 1.106]) {
                rod(
                    metal,
                    post,
                    [footbridgeX, pavement + up, s * edge],
                    [footbridgeX, h + up, end * s],
                    0.065,
                );
            }

            box(metal, beam, footbridgeX, h + 0.566, s * end, 0.077, 1.156, 0.077);
        }

        if (!truss && span > 17) {
            const z = s * span * 0.248;

            for (const q of [-1, 1]) {
                const footbridgeX = q * half * 0.746;

                if (village) {
                    box(
                        granite,
                        0x75_76_75,
                        footbridgeX,
                        deck * 0.41 - 0.207,
                        z,
                        0.42,
                        deck + 0.334,
                        0.592,
                    );

                    box(granite, 0x61_58_55, footbridgeX, 0.037, z, 0.671, 0.342, 0.821);
                } else {
                    drum(
                        metal,
                        iron,
                        footbridgeX,
                        deck * 0.47 - 0.127,
                        z,
                        0.114,
                        deck + 0.201,
                        0.104,
                        10,
                    );
                }
            }

            box(granite, 0x51_4f_47, 0, deck - 0.348, z, width + 0.39, 0.238, 0.649);
        }
    }

    level(158);

    if (boards) {
        for (let k = 0; k < span - 0.012; k += 0.195) {
            const timber = 0x93_80_6c + Math.floor((Math.sin(617 * k) + 1) * 11) * 0x1_01_01;
            box(matte, timber, 0, pavement + 0.014, k - edge + 0.092, width - 0.084, 0.048, 0.188);
        }
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i <= n; i++) {
            const z = step * i - edge;
            box(metal, iron, s * axis, pavement + 0.127, z, 0.128, 0.26, 0.138);

            for (const h of [0.119, 1.116]) {
                box(metal, 0x74_74_6b, s * (axis + 0.079), pavement + h, z, 0.027, 0.039, 0.037);
            }
        }
    }

    level();
};

const riverNotice = builder => {
    const m = builder.graphic('river-notice', 400, 209, (ctx, x, y) => {
        ctx.fillStyle = '#f0eee7';
        ctx.fillRect(0, 0, x, y);
        ctx.strokeStyle = '#4b4d48';
        ctx.lineWidth = 7;
        ctx.strokeRect(7, 7, x - 14, y - 14);
        ctx.fillStyle = '#3c3b38';
        ctx.font = '900 74px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('МУСОР', 200, 87, 356);
        ctx.fillText('НЕ БРОСАТЬ', 200, 171, 354);
    });

    builder.box(builder.metal, 0x7d_77_72, 0, 1.764, 0.178, 0.591, 0.304, 0.032, 0, -0.045, 0.049);
    builder.panel(m, white, 0, 1.764, 0.205, 0.604, 0.31, 0, -0.045);
};

export const buildKlyazmaRiverfront = (site, cityData) => {
    for (const b of cityData.footbridges.values()) {
        if (b) {
            site(b.f, p => footbridge(p, b), 404);
        }
    }

    const tree = cityData.trees.find(t => (t.x - 1405) ** 2 + (t.z + 2374.35) ** 2 < 8.71);

    if (tree) {
        site(createSiteFrame(tree.x, tree.z, -0.621), riverNotice, 140);
    }

    const road = cityData.plan.roads[2707];
    const q = road.at(road.length * 0.5);
    site(createSiteFrame(q.x, q.z, q.a), p => crossing(p, road), 618);
    site(klyazmaBeachFrame, boardwalk, 543);
    const b = cityData.architecture[9030];
    site(createSiteFrame(b.x, b.z, b.a), lookout, 425);
};
