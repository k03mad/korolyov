import {clumps} from '../../../../city/vegetation/flower-beds.js';
import {random} from '../../../../core/planar.js';

import {shopBeds, orangeSections} from './shop-house-plan.js';

const buildBorder = (builder, x, z, w, d, plant, rng) => {
    const {box, matte} = builder;
    const y = builder.ground(x, z);
    box(matte, 0x5d_42_2d, x, y + 0.009, z, w, 0.129, d);

    for (const s of [-1, 1]) {
        box(matte, 0xae_a8_98, x + s * w * 0.5, y + 0.033, z, 0.079, 0.202, d + 0.046);
        box(matte, 0xae_a8_98, x, y + 0.033, z + s * d * 0.5, w, 0.201, 0.082);
    }

    const nx = Math.round(w / 0.254);
    const nz = Math.round(d / 0.257);

    for (let i = 0; i < nx; i++) {
        for (let j = 0; j < nz; j++) {
            const cx = x + w * ((i + 0.48) / nx - 0.5);
            const cz = z + d * ((j + 0.527) / nz - 0.5);
            const k = i === 0 || i === nx - 1 || j === 0 || j === nz - 1 ? 1 : 6;
            plant(cx, y + 0.052, cz, 0.124 + 0.109 * rng(), k, 0.286 + 0.064 * rng());
        }
    }
};

export const buildShoppingWalk = builder => {
    const {box, metal, rod} = builder;
    const plant = clumps(builder, 1623);
    const rng = random(1297);
    builder.level(127);

    for (const [x, z, width, depth] of shopBeds) {
        buildBorder(builder, x, z, width, depth, plant, rng);
    }

    const orange = 0xca_70_2a;
    const z = 12.543;

    for (const [start, end] of orangeSections) {
        const n = Math.max(1, Math.round((end - start) / 2.533));
        const half = ((end - start) / n) * 0.5;

        for (let i = 0; i < n; i++) {
            const x = start + (2 * i + 1) * half;
            const y = builder.ground(x, z);

            for (const s of [-1, 1]) {
                const u = x + s * (half - 0.02);
                box(metal, orange, u, y + 0.254, z, 0.05, 0.823, 0.055);
                box(metal, orange, x, y + 0.385 + s * 0.251, z, half * 2, 0.037, 0.045);

                for (const k of [-1, 1]) {
                    rod(
                        metal,
                        orange,
                        [u, y + 0.385 + k * 0.241, z],
                        [x + s * 0.232, y + 0.384, z],
                        0.022,
                    );
                }
            }

            const point = t => [x + 0.247 * Math.cos(t), y + 0.384 + 0.243 * Math.sin(t), z];

            for (let j = 0; j < 12; j++) {
                rod(metal, orange, point((j * Math.PI) / 6), point(((j + 1) * Math.PI) / 6), 0.025);
            }
        }
    }

    builder.level();
};
