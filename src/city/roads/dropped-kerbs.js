import {createSpatialBuckets} from './network.js';

// share lowered kerbs across the rendered walk, people and delivery bikes
export const createDroppedKerbs = () => {
    const grid = createSpatialBuckets(13);

    const add = (a, b, offset, width) => {
        const x = a.x + a.c * offset,
            z = a.z + a.s * offset;

        const u = b.x + b.c * offset - x,
            v = b.z + b.s * offset - z;

        const d = Math.hypot(u, v);

        if (d < 0.012) {
            return;
        }

        grid.add(
            {x, z, u: u / d, v: v / d, d, w: width * 0.5},
            x + u * 0.5,
            z + v * 0.5,
            Math.abs(u) * 0.5 + 3,
            Math.abs(v) * 0.5 + 3,
        );
    };

    const drop = (x, z) => {
        let h = 0;

        for (const f of grid.at(x, z)) {
            const u = x - f.x,
                v = z - f.z;

            const t = u * f.u + v * f.v;
            const room = Math.min(f.w - Math.abs(u * f.v - v * f.u), t, f.d - t);

            if (room >= 0.583) {
                return 0.097;
            }

            if (room <= -0.583) {
                continue;
            }

            const k = 0.5 + room / 1.166;
            h = Math.max(h, 0.097 * k * k * (3 - 2 * k));
        }

        return h;
    };

    return {add, drop};
};
