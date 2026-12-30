import * as T from 'three';

import {mix} from '../../core/planar.js';
import {mesh} from '../../engine/geometry/primitives.js';

export const buildWipers = c => {
    const {
        body,
        frontGlass: {lo, hi, screen},
    } = c;

    // measure distance along the curved windscreen from its lower edge
    const path = [];
    let total = 0;

    for (let i = 0; i < 38; i++) {
        const [, y, z] = screen(0, mix(lo + 0.012, hi - 0.019, i / 37));

        if (i) {
            total += Math.hypot(y - path[i - 1].y, z - path[i - 1].z);
        }

        path.push({y, z, s: total});
    }

    const positions = [];
    const idx = [];
    const sin = Math.sin(0.071);
    const cos = Math.cos(0.071);

    const bar = (pivot, low, high, rise, depth, width, thickness) => {
        const base = positions.length / 3;

        for (let j = 0; j <= 12; j++) {
            const t = j / 12;
            const d = mix(low, high, t);
            const arch = Math.sin(t * Math.PI) * rise;
            const n = positions.length / 3;

            for (let k = 0; k < 4; k++) {
                const u = k < 2 ? width : -width;
                const v = sin * d + cos * u;
                let i = 1;

                while (i < path.length - 1 && path[i].s < v) {
                    i++;
                }

                const row = path[i - 1];
                const next = path[i];
                const y = mix(row.y, next.y, Math.max(0, (v - row.s) / (next.s - row.s)));
                const x = pivot - cos * d + sin * u;
                const d0 = depth + arch + (k === 1 || k === 2 ? thickness : -thickness);
                const b = screen(1, y)[0];
                positions.push(...screen(x / b, y, d0));

                if (j) {
                    const a = n + k;
                    const nextCorner = n + ((k + 1) % 4);
                    idx.push(a - 4, nextCorner - 4, nextCorner, a - 4, nextCorner, a);
                }
            }
        }

        for (const n of [base, positions.length / 3 - 4]) {
            idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
        }
    };

    for (const [x, tip] of [
        [0.028, 0.682],
        [0.628, 0.636],
    ]) {
        bar(x, 0.082, tip, 0.001, 0.012, 0.0059, 0.0051);
        bar(x, 0.007, (tip + 0.077) / 2, 0.003, 0.029, 0.0062, 0.0061);
        bar(x, tip * 0.513, tip * 0.604, 0.004, 0.021, 0.011, 0.0149);
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setIndex(idx);
    geometry.computeVertexNormals();
    mesh(body, geometry, c.rubber);
};
