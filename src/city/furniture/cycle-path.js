import * as T from 'three';

import {createGeometryBuilder, getBuildingMaterials} from '../../engine/geometry/assembly.js';
import {createInstances} from '../../engine/geometry/instances.js';

const iron = 0x32_33_36;
const zinc = 0x99_9e_9b;
const steel = 0x66_6c_69;
const ash = [0xd3_8c_4a, 0xe2_9d_57, 0xbe_79_3f, 0xce_82_42, 0xe8_9b_4f, 0xd7_8f_49, 0xc5_82_44];
const white = 0xe6_e1_d7;

const pole = (builder, m) => {
    builder.rod(m, zinc, [0.077, -0.197, 0], [-2.288, 6.182, 0], 0.123, 0.123, 9);
    builder.rod(m, steel, [0.053, -0.146, 0], [-0.094, 0.254, 0], 0.16, 0.16, 9);
    builder.drum(m, steel, 0, -0.074, 0, 0.172, 0.12, 0.171, 8);
    builder.rod(m, zinc, [-2.259, 6.101, 0], [-2.697, 6.103, 0], 0.048, 0.046, 7);
    builder.orb(m, 0x93_9f_a1, -2.681, 6.119, 0, 0.207, 0.171, 0.207, 8);
    builder.drum(m, steel, -2.681, 6.04, 0, 0.215, 0.035, 0.194, 10);
};

const camera = (builder, m) => {
    builder.box(m, 0xbc_c4_c5, -0.817, 2.481, 0, 0.297, 0.438, 0.191, 0, 0, 0.352);
    builder.rod(m, steel, [-0.931, 2.479, 0.127], [-1.314, 3.546, 0.127], 0.024, 0.024, 6);
    builder.rod(m, zinc, [-1.289, 3.449, -0.23], [-1.289, 3.449, 0.23], 0.062, 0.062, 8);

    for (const s of [-1, 1]) {
        builder.box(m, 0xd4_d8_d1, -1.291, 3.46, 0.262 * s, 0.118, 0.112, 0.212, 0, s * 0.23);
        builder.box(m, 0x21_23_24, -1.291, 3.431, 0.366 * s, 0.086, 0.081, 0.013, 0, s * 0.23);
    }
};

const chair = (builder, m) => {
    for (const side of [-0.314, 0.314]) {
        builder.box(m, iron, 0.092, 0.153, side, 0.193, 0.512, 0.083);
        builder.box(m, iron, 0.009, -0.043, side, 0.475, 0.082, 0.097);
        builder.box(m, iron, -0.027, 0.351, side, 0.575, 0.096, 0.088);
        builder.box(m, iron, 0.278, 0.612, side, 0.079, 0.601, 0.087, 0, 0, -0.279);
    }

    builder.box(m, 0x49_37_29, -0.02, 0.377, 0, 0.531, 0.04, 0.647);
    builder.box(m, 0x53_36_27, 0.265, 0.637, 0, 0.042, 0.525, 0.676, 0, 0, -0.278);

    for (let i = 0; i < 8; i++) {
        const u = i * 0.0691 - 0.268;
        builder.box(m, ash[i % 7], u, 0.397, 0, 0.063, 0.041, 0.687, 0, 0, 0.017);

        builder.box(
            m,
            ash[(i + 2) % 7],
            0.17 + i * 0.0188,
            0.451 + i * 0.0647,
            0,
            0.041,
            0.061,
            0.686,
            0,
            0,
            -0.279,
        );
    }

    for (let i = 0; i < 4; i++) {
        const a = 1.556 + i * 0.381;

        builder.box(
            m,
            ash[(i + 4) % 7],
            -0.284 + Math.cos(a) * 0.075,
            0.339 + Math.sin(a) * 0.077,
            0,
            0.034,
            0.027,
            0.686,
            0,
            0,
            a - 1.583,
        );
    }
};

const bin = (builder, m) => {
    builder.drum(m, 0x42_42_40, 0, 0.294, 0, 0.221, 0.728, 0.228, 14);
    builder.drum(m, iron, 0, 0.644, 0, 0.252, 0.047, 0.245, 16);
    builder.drum(m, 0x1d_1c_1c, 0, 0.671, 0, 0.183, 0.008, 0.18, 16);

    for (let j = 0; j < 16; j++) {
        const a = j * Math.PI * 0.125;

        builder.box(
            m,
            ash[(j * 3) % 7],
            0.231 * Math.cos(a),
            0.366,
            0.231 * Math.sin(a),
            0.049,
            0.596,
            0.08,
            a,
        );
    }
};

const bollard = (builder, m) => {
    builder.drum(m, steel, 0, 0.437, 0, 0.086, 1.001, 0.089, 12);
    builder.drum(m, 0xd8_d8_d2, 0, 0.53, 0, 0.089, 0.797, 0.09, 12);

    for (const h of [0.393, 0.764]) {
        builder.drum(m, 0xc4_32_28, 0, h, 0, 0.091, 0.163, 0.092, 12);
    }

    builder.drum(m, steel, 0, 0.937, 0, 0.107, 0.079, 0.101, 12);
    builder.orb(m, zinc, 0, 0.986, 0, 0.098, 0.064, 0.098, 8);
    builder.drum(m, steel, 0, -0.03, 0, 0.176, 0.07, 0.159, 8);
};

// one immutable mesh of each kind, streamed in the same pass as the trees
export const buildCyclePathFurniture = world => {
    const templates = {pole, chair, camera, bin, bollard};
    const capacity = {pole: 44, chair: 72, camera: 17, bin: 26, bollard: 8};
    const {matte} = getBuildingMaterials(world);
    const result = {};

    for (const [kind, build] of Object.entries(templates)) {
        const drawing = new T.Group(),
            p = createGeometryBuilder(drawing);

        build(p, matte, world);
        p.finish();
        const {geometry} = drawing.children[0].children[0];
        result[kind] = createInstances(world.decor, geometry, matte, capacity[kind], true);
    }

    return result;
};

export const buildCyclePathFittings =
    (world, pool) =>
    ({kind, x, y, z, a, tint, body}, m) => {
        if (kind !== 'pole' && m > 147 ** 2) {
            return;
        }

        world.damage.parts.open(body);
        pool[kind].put(tint, x, y, z, 1, 1, 1, a);

        if (kind === 'pole') {
            const u = x - 2.681 * Math.cos(a),
                v = z - 2.681 * Math.sin(a);

            pool.bright.put(white, u, y + 5.995, v, 0.254, 0.067, 0.256, a);
        } else if (kind === 'chair') {
            pool.shade.put(0xff_ff_ff, x, y - 0.041, z, 1.75, 1, 1.851, a);
        } else if (kind === 'bin') {
            pool.shade.put(0xff_ff_ff, x, y - 0.039, z, 1.42, 1, 1.446, a);
        }

        world.damage.parts.close(body);
    };
