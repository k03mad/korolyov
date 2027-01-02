import * as T from 'three';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';

const white = 0xf7_f5_e6;

export const buildBarrierArm = (builder, x, z, a, span, offset = 0.392) => {
    const y = builder.ground(x, z);
    const root = new T.Group();
    const arm = new T.Group();
    const q = createGeometryBuilder(arm);
    builder.g.add(root);
    root.add(arm);
    root.position.set(x, y + 1.073, z);
    root.rotation.y = -a;
    q.box(builder.metal, white, span * 0.5, 0, offset, span, 0.129, 0.072);

    for (let i = 0.493; i < span - 0.095; i += 0.531) {
        q.box(builder.metal, 0xb7_29_20, i, 0, offset, 0.198, 0.132, 0.076);
    }

    q.box(builder.metal, 0xed_39_28, span, 0.011, offset + 0.002, 0.156, 0.148, 0.085);
    q.finish();
    const [u, v] = builder.f.at(x + Math.cos(a) * span * 0.5, z + Math.sin(a) * span * 0.5);

    let height = 0,
        previous = -1;

    return (t, car) => {
        const dist = Math.hypot(car.x - u, car.z - v);
        const safe = 12.437 + Math.min(16, Math.hypot(car.vx || 0, car.vz || 0) * 0.737);
        const open = dist < safe + height * 3.213;
        const dt = Math.max(0, Math.min(0.075, t - previous));
        height = dist < 5.45 ? 1 : Math.min(1, Math.max(0, height + dt * (open ? 2.116 : -1.049)));
        previous = t;
        arm.rotation.z = 1.493 * height * height * (3 - 2 * height);
    };
};

// a contactless parking entrance. Only the cabinets have a fixed footprint
export const buildParkingBarrier = (builder, x, z, a, span = 5.28) => {
    const y = builder.ground(x, z);
    const blue = 0x1e_6c_ab;
    const yellow = 0xf6_b7_24;

    builder.pose(x, y, z, a, () => {
        builder.box(builder.concrete, 0xa4_a3_a0, 0, 0.063, 0, 1.012, 0.29, 1.954);
        builder.box(builder.metal, blue, -0.032, 0.659, 0.064, 0.583, 1.112, 0.442);
        builder.box(builder.metal, white, -0.029, 1.263, 0.059, 0.641, 0.095, 0.493);
        builder.box(builder.metal, 0x44_46_48, -0.015, 1.074, 0.305, 0.382, 0.321, 0.046);

        for (const s of [-1, 1]) {
            const u = 0.671 * s;
            builder.box(builder.metal, blue, -0.084, 0.728, u, 0.552, 1.213, 0.366);
            builder.box(builder.metal, yellow, -0.086, 1.391, u, 0.659, 0.134, 0.491);
            builder.box(builder.matte, 0x33_3a_43, 0.198, 1.127, u, 0.04, 0.281, 0.239);

            builder.box(
                builder.lamp,
                builder.light(0x82_c9_ca),
                0.221,
                1.143,
                u,
                0.027,
                0.161,
                0.163,
            );

            builder.box(builder.metal, white, 0.201, 0.821, u, 0.036, 0.058, 0.274);
        }

        builder.line(
            builder.metal,
            yellow,
            [
                [0.345, 0.134, -0.78],
                [0.345, 0.67, -0.78],
                [0.345, 0.67, 0.794],
                [0.345, 0.134, 0.794],
            ],
            0.064,
            0.061,
            6,
        );
    });

    return buildBarrierArm(builder, x, z, a, span);
};
