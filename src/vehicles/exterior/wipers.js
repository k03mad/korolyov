import * as T from 'three';

import {mix} from '../../core/planar.js';
import {mesh} from '../../engine/geometry/primitives.js';

// each blade follows the arclength of the curved windscreen instead of a flat plane
export const createWiperLinkage = c => {
    const {
        body,
        frontGlass: {lo, hi, screen},
    } = c;

    const path = [];
    let total = 0;

    for (let i = 0; i < 38; i++) {
        const [, y, z] = screen(0, mix(lo + 0.012, hi - 0.019, i / 37));

        if (i) {
            total += Math.hypot(y - path[i - 1].y, z - path[i - 1].z);
        }

        path.push({y, z, s: total});
    }

    const geometry = new T.BufferGeometry();
    const idx = [];
    const bars = [];
    let count = 0;

    const bar = (pivot, low, high, rise, angle, depth, width, thickness) => {
        const base = count;

        for (let i = 0; i <= 12; i++) {
            const n = count;

            if (i) {
                for (let k = 0; k < 4; k++) {
                    const a = n + k,
                        b = n + ((k + 1) % 4);

                    idx.push(a - 4, b - 4, b, a - 4, b, a);
                }
            }

            count += 4;
        }

        for (const n of [base, count - 4]) {
            idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
        }

        bars.push({base, pivot, low, high, rise, angle, depth, width, thickness});
    };

    for (const [x, tip, angle] of [
        [0.028, 0.682, 1.686],
        [0.628, 0.636, 1.493],
    ]) {
        bar(x, 0.082, tip, 0.001, angle, 0.012, 0.0059, 0.0051);
        bar(x, 0.007, (tip + 0.077) / 2, 0.003, angle, 0.029, 0.0062, 0.0061);
        bar(x, tip * 0.513, tip * 0.604, 0.004, angle, 0.021, 0.011, 0.0149);
    }

    const p = new T.BufferAttribute(new Float32Array(count * 3), 3).setUsage(T.DynamicDrawUsage);
    geometry.setAttribute('position', p);
    geometry.setIndex(idx);
    const blade = mesh(body, geometry, c.rubber);
    blade.frustumCulled = false;
    let was = -1;

    const update = (sweep = 0) => {
        if (was === sweep) {
            return;
        }

        was = sweep;

        for (const {base, pivot, low, high, rise, angle, depth, width, thickness} of bars) {
            const a = mix(0.071, angle, sweep);
            const s = Math.sin(a);
            const cos = Math.cos(a);

            for (let j = 0; j <= 12; j++) {
                const t = j / 12;
                const d = mix(low, high, t);
                const arch = Math.sin(t * Math.PI) * rise;

                for (let k = 0; k < 4; k++) {
                    const u = k < 2 ? width : -width;
                    const v = s * d + cos * u;
                    let i = 1;

                    while (i < path.length - 1 && path[i].s < v) {
                        i++;
                    }

                    const row = path[i - 1];
                    const next = path[i];
                    const y = mix(row.y, next.y, Math.max(0, (v - row.s) / (next.s - row.s)));
                    const x = pivot - cos * d + s * u;
                    const d0 = depth + arch + (k === 1 || k === 2 ? thickness : -thickness);
                    const b = screen(1, y)[0];
                    p.setXYZ(base + j * 4 + k, ...screen(x / b, y, d0));
                }
            }
        }

        p.needsUpdate = true;
        geometry.computeVertexNormals();
    };

    update();
    return update;
};
