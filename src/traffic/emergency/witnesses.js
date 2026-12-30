import * as T from 'three';

import {clamp} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {standard} from '../../engine/geometry/primitives.js';

const {PI} = Math;
const ink = 0x10_14_19;
const navy = 0x18_24_39;
const vest = 0xba_da_1f;
const skin = 0xd2_98_72;
const reflector = 0xe1_e5_d7;

const getWristOffset = (police, s) => {
    if (police) {
        return s > 0 ? 1.121 : 1.199;
    }

    return 1.094;
};

const witness = (mat, police) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);
    const coat = police ? navy : 0x68_4a_4b;
    const pants = police ? navy : 0x33_40_4d;
    const hair = police ? 0x41_37_32 : 0x31_21_23;
    const glove = skin;
    const shoe = police ? 0x20_23_27 : 0xd9_d3_c1;
    const rod = (col, a, b, width, d = width) => builder.rod(mat, col, a, b, width, d, 9);
    const orb = (col, ...args) => builder.orb(mat, col, ...args);
    const drum = (col, ...args) => builder.drum(mat, col, ...args);
    const box = (col, ...args) => builder.box(mat, col, ...args);

    const cloth = (col, rows, x = 0) => {
        builder.skin(
            mat,
            col,
            rows.map(([y, w, d, z = 0, u = x]) =>
                Array.from({length: 15}, (_, j) => {
                    const a = (j * PI) / 7,
                        r = 1 + 0.022 * Math.sin(5 * a + 11 * y);

                    return [u + w * r * Math.sin(a), y, z + d * r * Math.cos(a)];
                }),
            ),
        );
    };

    for (const s of [-1, 1]) {
        const x = s * 0.127,
            z = s * 0.066;

        cloth(
            pants,
            [
                [0.092, 0.064, 0.071, z],
                [0.16, 0.07, 0.08, z],
                [0.213, 0.064, 0.069, z],
                [0.415, 0.07, 0.078, z * 0.72 - 0.032],
                [0.481, 0.076, 0.085, z * 0.61 - 0.023],
                [0.541, 0.075, 0.074, z * 0.5 - 0.006],
                [0.793, 0.095, 0.096, 0, s * 0.094],
                [0.904, 0.092, 0.102, 0, s * 0.091],
            ],
            x,
        );

        builder.pose(x, 0.008, z, 0.119 * s, () => {
            box(ink, 0, 0.033, -0.048, 0.13, 0.051, 0.243);
            orb(ink, 0, 0.038, -0.156, 0.067, 0.029, 0.054, 10);
            orb(shoe, 0, 0.086, 0.009, 0.069, 0.086, 0.082, 10);
            orb(shoe, 0, 0.066, -0.091, 0.066, 0.049, 0.119, 10);
        });

        if (police) {
            rod(0x9d_35_42, [s * 0.196, 0.219, z], [s * 0.188, 0.815, z * 0.34], 0.007);
            drum(reflector, x, 0.304, z * 0.852 - 0.016, 0.077, 0.022, 0.077, 12, 0, 1.08);
        }
    }

    orb(pants, 0, 0.878, 0.009, 0.177, 0.142, 0.118);

    cloth(coat, [
        [0.883, 0.17, 0.101],
        [0.91, 0.191, 0.136],
        [0.942, 0.186, 0.123],
        [1.041, 0.167, 0.112],
        [1.124, 0.186, 0.133],
        [1.29, 0.214, 0.143, -0.011],
        [1.361, 0.219, 0.127],
        [1.396, 0.192, 0.117],
        [1.432, 0.087, 0.069],
    ]);

    rod(coat, [-0.19, 1.34, 0.005], [0.19, 1.34, 0.005], 0.155, 0.187);
    drum(skin, 0, 1.456, 0, 0.071, 0.129, 0.072, 11);
    drum(coat, 0, 1.44, 0.021, 0.111, 0.066, 0.107, 12, 0.037, 0.862);

    if (police) {
        cloth(ink, [
            [1.026, 0.174, 0.119],
            [1.078, 0.175, 0.132],
        ]);

        box(0xc3_b2_7e, 0, 1.049, -0.128, 0.061, 0.045, 0.009);
        box(ink, -0.191, 1.021, -0.039, 0.068, 0.153, 0.087);
        box(ink, 0.185, 1.056, 0.063, 0.071, 0.116, 0.082);

        cloth(vest, [
            [1.085, 0.18, 0.129],
            [1.163, 0.194, 0.143],
            [1.302, 0.223, 0.149, -0.009],
            [1.385, 0.198, 0.132],
            [1.427, 0.126, 0.097],
        ]);

        for (const y of [1.145, 1.235]) {
            const r = 0.2 + (y - 1.144) * 0.256;

            cloth(reflector, [
                [y - 0.027, r - 0.009, 0.151, -0.006],
                [y + 0.027, r, 0.158, -0.006],
            ]);
        }

        for (const s of [-1, 1]) {
            rod(reflector, [s * 0.145, 1.27, -0.124], [s * 0.143, 1.393, -0.085], 0.051, 0.019);
            rod(reflector, [s * 0.145, 1.275, 0.12], [s * 0.145, 1.393, 0.087], 0.051, 0.019);
            rod(0x2b_31_3c, [s * 0.145, 1.401, -0.082], [s * 0.145, 1.401, 0.092], 0.058, 0.014);
        }

        rod(navy, [0, 1.094, -0.137], [0, 1.284, -0.162], 0.022);
        rod(navy, [0, 1.284, -0.162], [0, 1.414, -0.096], 0.022);
        box(navy, 0.093, 1.33, -0.148, 0.116, 0.067, 0.024);
        box(0x24_27_39, 0.093, 1.367, -0.153, 0.093, 0.025, 0.026);
        box(ink, -0.109, 1.313, -0.159, 0.057, 0.118, 0.043);
        rod(ink, [-0.119, 1.341, -0.164], [-0.098, 1.475, -0.141], 0.01);
        orb(0xdd_bc_62, 0.098, 1.322, -0.162, 0.018, 0.02, 0.004);
    } else {
        rod(ink, [0, 0.907, -0.135], [0, 1.285, -0.156], 0.013);
        rod(ink, [0, 1.285, -0.156], [0, 1.407, -0.1], 0.013);
    }

    for (const s of [-1, 1]) {
        const down = !police && s < 0;
        const stripe = police ? reflector : coat;
        const shoulder = [s * 0.211, 1.324, 0.005];
        const elbow = [s * 0.247, 1.081, down ? 0.033 : -0.067];

        const wrist = down
            ? [s * 0.167, 0.976, -0.114]
            : [s * 0.136, getWristOffset(police, s), -0.287];

        orb(coat, ...shoulder, 0.092, 0.096, 0.091, 10);
        rod(coat, shoulder, elbow, 0.157, 0.147);

        if (police) {
            rod(stripe, [s * 0.235, 1.204, -0.031], [s * 0.239, 1.176, -0.04], 0.164, 0.158);
        }

        orb(coat, ...elbow, 0.077, 0.081, 0.074, 9);
        rod(coat, elbow, wrist, 0.117, 0.125);
        const hand = down ? wrist : [s * (police ? 0.107 : 0.135), wrist[1] + 0.016, -0.323];
        orb(glove, ...hand, 0.047, 0.041, 0.067, 9);

        if (!down) {
            orb(glove, hand[0] - s * 0.032, hand[1] + 0.015, -0.34, 0.018, 0.021, 0.038);
        }
    }

    if (police) {
        builder.pose(
            0.01,
            1.154,
            -0.364,
            0,
            () => {
                box(0x26_32_44, 0, 0, 0, 0.236, 0.019, 0.306);
                box(0xe5_e2_d9, 0, 0.011, 0, 0.213, 0.007, 0.28);
                box(0xa6_a4_9c, 0, 0.016, -0.137, 0.128, 0.018, 0.039);

                for (let i = 0; i < 5; i++) {
                    box(0x88_8a_9a, -0.012, 0.016, -0.076 + 0.029 * i, 0.163, 0.002, 0.003);
                }

                rod(0x1d_30_43, [-0.035, 0.023, -0.01], [-0.116, 0.132, 0.058], 0.008);
            },
            1,
            0.388,
        );
    } else {
        box(ink, 0.141, 1.148, -0.35, 0.067, 0.136, 0.013, 0.234, 0.297);
    }

    builder.finish();
    const head = new T.Group();
    const h = createGeometryBuilder(head);

    const ball = (col, ...args) => {
        h.orb(mat, col, ...args);
    };

    ball(skin, 0, 0.005, -0.012, 0.09, 0.121, 0.092, 14);
    ball(skin, 0, -0.045, -0.032, 0.073, 0.077, 0.079, 14);
    ball(skin, 0, -0.022, -0.109, 0.015, 0.029, 0.017, 9);
    ball(hair, 0, 0.019, 0.043, 0.094, 0.116, 0.069, 14);
    ball(hair, 0, 0.078, -0.01, 0.094, 0.077, 0.101, 13);

    for (const s of [-1, 1]) {
        ball(skin, s * 0.086, -0.01, 0.006, 0.014, 0.028, 0.016, 8);
        ball(ink, s * 0.032, -0.005, -0.1, 0.011, 0.005, 0.006, 8);
        ball(hair, s * 0.031, 0.013, -0.099, 0.02, 0.004, 0.006, 7);
    }

    ball(0x8c_53_44, 0, -0.061, -0.101, 0.022, 0.004, 0.006, 8);

    if (police) {
        h.drum(mat, ink, 0, 0.068, 0.003, 0.101, 0.063, 0.107, 16, 0, 1.143);
        h.drum(mat, 0xb4_92_53, 0, 0.06, 0.003, 0.102, 0.008, 0.106, 20, 0, 1.151);
        h.drum(mat, navy, 0, 0.109, 0.003, 0.11, 0.053, 0.131, 18, 0, 1.071);
        ball(navy, 0, 0.137, -0.002, 0.131, 0.022, 0.142, 14);
        ball(ink, 0, 0.043, -0.092, 0.102, 0.014, 0.086);
        ball(0xe1_ba_69, 0, 0.092, -0.132, 0.017, 0.024, 0.004);
    }

    h.finish();
    g.add(head);
    head.position.set(0, 1.582, -0.04);

    g.traverse(o => {
        o.layers.set(MIRROR_DETAIL);
    });

    return {g, head};
};

const risk = (v, x, z, player) => {
    const dx = x - v.x,
        dz = z - v.z;

    if (Math.abs(dx) > 9 || Math.abs(dz) > 9) {
        return 1;
    }

    const s = player ? Math.sin(v.yaw) : v.s;
    const c = player ? Math.cos(v.yaw) : v.c;
    const u = Math.abs(dx * c + dz * s) - (player ? 1 : v.w * 0.5);
    const d = Math.abs(dx * s - dz * c) - (player ? 2.36 : v.l * 0.5);
    return clamp((Math.max(u, d) - 0.16) * 3.11, 0, 1);
};

export const buildAccidentWitnesses = (world, sites) => {
    const material = standard(0xff_ff_ff, 0.046, 0.74, {vertexColors: true, transparent: true});
    material.forceSinglePass = true;
    const officials = [true, false].map(flag => witness(material, flag));
    const root = new T.Group();
    world.decor.add(root);

    for (const o of officials) {
        root.add(o.g);
    }

    return function (t, car) {
        root.visible = false;

        for (const site of sites) {
            if (!site.shown) {
                continue;
            }

            const {x, z, a} = site.officer;

            if ((x - car.x) ** 2 + (z - car.z) ** 2 > 103 ** 2) {
                continue;
            }

            root.visible = true;
            root.position.set(x, world.land(x, z), z);
            root.rotation.y = -a;
            material.opacity = 1;

            for (let j = 0; j < 2; j++) {
                const {g, head} = officials[j];
                const side = j ? -0.938 : 0;
                g.position.set(side, 0, 0);
                g.rotation.y = (j ? -1 : 1) * 1.512;

                if (j) {
                    g.scale.setScalar(0.967);
                }

                const u = x + side * Math.cos(a),
                    v = z + side * Math.sin(a);

                let level = risk(car, u, v, true);

                for (const m of world.blocks) {
                    if (m.motion) {
                        level = Math.min(level, risk(m, u, v, false));
                    }
                }

                material.opacity = Math.min(material.opacity, level);
                const glance = Math.sin(1.233 * t + 0.522 * j) + 0.21 * Math.sin(t * 5.31);
                head.rotation.x = (j ? -0.173 : -0.284) + glance * 0.126;
                head.rotation.y = 0.108 * Math.sin(t * 1.527 + j * 4.178);
            }

            root.visible = material.opacity > 0.024;
            break;
        }
    };
};
