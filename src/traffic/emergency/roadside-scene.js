import * as T from 'three';

import {random} from '../../core/planar.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {standard} from '../../engine/geometry/primitives.js';

import {buildAccidentWitnesses} from './witnesses.js';

const size = y => 0.144 - 0.216 * y;

const ring = (y, w, h) => [
    [-w, y, 0],
    [w, y, 0],
    [0, y + h, 0],
    [-w, y, 0],
];

const devices = (mat, sign) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);
    const black = 0x17_17_19;

    if (sign) {
        builder.box(mat, black, 0, 0.063, 0, 0.417, 0.044, 0.035);

        for (const s of [-1, 1]) {
            builder.box(mat, 0x44_48_4b, s * 0.148, 0.032, 0, 0.029, 0.031, 0.286, s * 0.31);
        }

        builder.skin(mat, 0xf3_31_1c, [ring(0.087, 0.245, 0.391), ring(0.134, 0.164, 0.258)]);
        builder.skin(mat, 0xff_78_48, [ring(0.134, 0.164, 0.258), ring(0.162, 0.117, 0.18)]);
        builder.line(mat, 0x90_18_14, ring(0.087, 0.245, 0.391), 0.016, 0.016);

        for (const s of [-1, 1]) {
            builder.orb(mat, 0xf6_f7_e3, s * 0.203, 0.105, 0.006, 0.008, 0.008, 0.004);
        }
    } else {
        builder.box(mat, black, 0, 0.031, 0, 0.301, 0.033, 0.301);
        builder.drum(mat, black, 0, 0.048, 0, 0.155, 0.031, 0.136, 8);

        for (const [a, b, col] of [
            [0.052, 0.193, 0xf2_4b_15],
            [0.193, 0.276, 0xff_f6_e2],
            [0.276, 0.371, 0xee_42_15],
            [0.371, 0.46, 0xff_f6_e2],
            [0.46, 0.536, 0xf3_47_0e],
        ]) {
            builder.drum(mat, col, 0, (a + b) * 0.5, 0, size(a), b - a, size(b), 12);
        }

        builder.drum(mat, 0x48_18_0c, 0, 0.537, 0, 0.017, 0.002, 0.017, 9);
    }

    builder.finish();
    return g;
};

const fragments = (mat, s) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);
    const rng = random(33 + s.id);

    for (let i = 0; i < 38; i++) {
        const u = (rng() - 0.5) * 3.215;
        const z = (rng() - 0.5) * (0.928 + Math.abs(u) * 1.17);
        const c = [0x27_2b_2f, 0x12_14_14, 0xc5_33_25, 0x30_32_35, 0xbc_c4_cc, 0xf4_88_32][i % 6];

        builder.box(
            mat,
            c,
            u,
            0.034 + 0.011 * rng(),
            z,
            0.032 + 0.11 * rng(),
            0.012,
            0.025 + 0.016 * rng(),
            rng() * 6,
            0.11,
            0.14,
        );
    }

    builder.line(
        mat,
        0x1e_22_28,
        [
            [-1.28, 0.05, 0.083],
            [-1.497, 0.052, -0.038],
            [-1.537, 0.06, -0.362],
            [-1.422, 0.062, -0.486],
        ],
        0.041,
        0.033,
    );

    builder.finish();
    return g;
};

export const buildSafetyLine = (world, sites) => {
    const check = buildAccidentWitnesses(world, sites);
    const mat = standard(0xff_ff_ff, 0.136, 0.558, {vertexColors: true});

    const cone = devices(mat, false),
        sign = devices(mat, true);

    const groups = [];

    for (const s of sites) {
        const group = new T.Group();
        group.visible = false;
        const shards = fragments(mat, s);
        shards.position.set(s.x, world.land(s.x, s.z), s.z);
        shards.rotation.y = -s.a;
        group.add(shards);

        for (const b of s.items) {
            const g = (b.sign ? sign : cone).clone();
            const origin = new T.Matrix4().makeRotationY(-b.a).setPosition(b.x, b.base, b.z);
            g.matrixAutoUpdate = false;
            g.matrix.copy(origin);

            world.damage.parts.bind(b, matrix => {
                g.matrix.copy(origin);

                if (matrix) {
                    g.matrix.premultiply(matrix);
                }

                g.matrixWorldNeedsUpdate = true;
            });

            group.add(g);
        }

        world.decor.add(group);
        groups.push({s, group, shards});
    }

    return {
        begin() {
            for (const s of sites) {
                s.shown = false;
            }
        },
        display(t, car) {
            for (const {s, group, shards} of groups) {
                const d = (s.x - car.x) ** 2 + (s.z - car.z) ** 2;
                group.visible = Boolean(s.shown) && d < 181 ** 2;
                shards.visible = d < 49 ** 2;
            }

            check(t, car);
        },
    };
};
