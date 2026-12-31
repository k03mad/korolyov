import {
    buildPalletStack,
    buildSiteCabin,
} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';

import {cabin, portableBooth, piles, pallets, burgundyFence} from './shkolny-plan.js';

const earth = (builder, w, l, h) => {
    const rows = [];

    for (const f of [1, 0.571, 0.179]) {
        const row = [];

        for (let i = 0; i < 14; i++) {
            const t = (i * Math.PI) / 7;
            const r = f * (0.5 + 0.08 * Math.sin(5 * t));

            row.push([
                r * w * Math.cos(t),
                h * (1.118 - 1.276 * f + 0.12 * Math.sin(2 * t)),
                r * l * Math.sin(t),
            ]);
        }

        row.push(row[0]);
        rows.push(row);
    }

    rows.push(rows[0].map(() => [0, h, 0]));
    builder.skin(builder.concrete, 0x72_60_53, rows, true);
};

const booth = builder => {
    const {box, matte} = builder;
    box(matte, 0x2d_61_aa, 0, 1.106, 0, 1.349, 2.311, 1.355);
    box(matte, 0x24_50_96, 0, 1.122, 0.706, 0.964, 1.982, 0.093);
    box(matte, 0x46_45_46, -0.371, 1.051, 0.799, 0.082, 0.246, 0.071);

    for (const s of [-1, 1]) {
        box(matte, 0xea_ea_e4, 0.334 * s, 2.28, 0, 0.789, 0.139, 1.475, 0, 0, -0.362 * s);
    }
};

const fence = (builder, w) => {
    const {box, metal} = builder;
    box(metal, 0x62_40_3e, 0, 0.951, 0, w, 2.263, 0.084);
    builder.level(168);
    const n = Math.ceil(w / 0.242);

    for (let i = 0; i <= n; i++) {
        box(metal, 0x75_53_58, (i / n - 0.5) * w, 0.979, 0, 0.091, 2.211, 0.134);
    }

    builder.level();
};

export const buildShkolnyWorks = site => {
    site(
        createSiteFrame(...cabin),
        builder => buildSiteCabin(builder, 0, 0, 0, 0x9c_a5_a1),
        374,
        5,
    );

    site(createSiteFrame(...portableBooth), booth, 271, 3);

    for (const [x, z, a, w, l, h] of piles) {
        site(createSiteFrame(x, z, a), builder => earth(builder, w, l, h), 299, 5);
    }

    for (const [x, z, a, count] of pallets) {
        site(
            createSiteFrame(x, z, a),
            builder => buildPalletStack(builder, 0, 0, 0, count),
            224,
            2,
        );
    }

    for (let i = 1; i < burgundyFence.length; i++) {
        const [x, z] = burgundyFence[i - 1];
        const [u, v] = burgundyFence[i];
        const w = Math.hypot(u - x, v - z);
        const n = Math.ceil(w / 6);

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;

            const frame = createSiteFrame(
                x + (u - x) * t,
                z + (v - z) * t,
                Math.atan2(v - z, u - x),
            );

            site(frame, builder => fence(builder, w / n + 0.024), 348, 6);
        }
    }
};
