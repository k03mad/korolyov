import * as T from 'three';

import {clamp} from '../../core/planar.js';
import {createInstances} from '../geometry/instances.js';

// narrow contact patches follow the fallen post on the ground, wider under the plate
export const createFallenShadow = (world, material) => {
    const pool = createInstances(
        world.floor,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        material,
        256,
    );

    pool.item.renderOrder = 2;

    const mark = (e, car) => {
        const {body: b, from: p, span: v} = e;

        if ((p.x - car.x) ** 2 + (p.z - car.z) ** 2 > 103 ** 2) {
            return;
        }

        const a = Math.atan2(-v.x, v.z),
            length = Math.hypot(v.x, v.z);

        const project = (t, extent, width, bias) => {
            const x = p.x + v.x * t,
                z = p.z + v.z * t;

            const floor = world.height(x, z, b.base) + 0.078;
            const d = Math.max(0, p.y + v.y * t - floor - bias);

            if (d > 0.797) {
                return;
            }

            const fade = 1 - clamp((d - 0.04) * 1.32, 0, 1);
            const span = (0.5 * extent) / Math.max(0.5, length);
            const left = world.height(x - v.x * span, z - v.z * span, b.base);
            const right = world.height(x + v.x * span, z + v.z * span, b.base);

            pool.put(
                0xff_ff_ff,
                x,
                floor,
                z,
                width * fade,
                1,
                extent,
                a,
                0,
                0,
                0,
                0,
                Math.atan2(left - right, extent),
            );
        };

        const kind = b.fixture;

        if (kind === 'lamp') {
            for (const mid of [0.168, 0.5, 0.832]) {
                project(mid, length * 0.364, b.mount.concrete ? 0.475 : 0.351, 0.15);
            }

            for (const {point: q} of e.lenses) {
                const y = world.height(q.x, q.z, b.base) + 0.078;
                const fade = 1 - clamp((q.y - y - 0.157) * 1.61, 0, 1);

                if (fade > 0) {
                    pool.put(
                        0xff_ff_ff,
                        q.x,
                        y,
                        q.z,
                        0.776 * fade,
                        1,
                        1.492 * fade,
                        Math.atan2(p.x + v.x - q.x, q.z - p.z - v.z),
                    );
                }
            }
        } else if (kind === 'bench') {
            project(0.5, Math.max(0.72, length * 1.173), 1.127, 0.573);
        } else if (kind === 'sapling') {
            project(0.282, Math.max(0.36, 0.589 * length), 0.419, 0.173);
            project(0.713, Math.max(1.05, 0.667 * length), 0.285 * b.height, 0.071 * b.height);
        } else if (kind === 'scooter') {
            project(0.321, Math.max(0.722, length), 0.446, 0.311);
        } else if (kind === 'bin') {
            project(0.467, Math.max(0.64, length * 1.1), 0.612, 0.286);
        } else {
            project(
                0.383,
                Math.max(0.224, length * 0.92),
                kind === 'bollard' ? 0.251 : 0.176,
                0.095,
            );

            if (b.height > 2) {
                project(
                    0.836,
                    Math.max(0.244, length * 0.293),
                    (b.board?.half || 0.443) * 2.271,
                    0.161,
                );
            }
        }
    };

    return {begin: pool.clear, mark, end: pool.flush};
};
