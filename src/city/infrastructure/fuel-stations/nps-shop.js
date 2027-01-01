import {buildStationGlazing} from './glazing.js';

const {PI} = Math;
const steel = 0x9b_9d_9a;
const edge = 0x55_58_5a;
const white = 0xe7_e6_de;

export const buildNpsShop = (builder, s, art, e) => {
    const {box, metal, matte, level, pose, light} = builder;
    const {w, d, h} = e;

    const x = w * 0.5,
        z = d * 0.5;

    const grey = 0x94_99_9b;
    box(matte, grey, 0, h * 0.5 - 0.155, 0, w, h + 0.259, d);
    box(metal, 0x55_a7_3d, 0, 0.102, 0, w + 0.044, 0.285, d + 0.053);

    for (const [k, u, v] of [
        [0, w, z],
        [1, d, x],
        [2, w, z],
        [3, d, x],
    ]) {
        const angle = k * PI * 0.5;

        pose(-Math.sin(angle) * v, 0, Math.cos(angle) * v, angle, () => {
            box(metal, white, 0, h - 0.426, 0.073, u + 0.272, 0.867, 0.149);
            box(metal, steel, 0, h, 0.081, u + 0.305, 0.059, 0.211);

            if (k === 3 || k === 0) {
                const dx = (k === 3 ? -1 : 1) * (u * 0.5 - 2.484);
                level(302);
                art.face(art.logo, dx, h - 0.427, 0.163, 4.994, 0.822, light(0xff_ff_ff));
            }

            level(155);

            for (const y of [0.83, 1.638, 2.447, 3.257]) {
                box(metal, edge, 0, y, 0.011, u, 0.018, 0.022);
            }

            const n = Math.ceil(u / 1.523);

            for (let j = 0; j <= n; j++) {
                box(metal, edge, u * (j / n - 0.5), 1.847, 0.009, 0.017, 3.709, 0.022);
            }

            level();
        });
    }

    pose(0, 0, z, 0, () => {
        buildStationGlazing(builder, w * 0.463, 0.05, s, art);

        for (const dir of [-1, 1]) {
            const u = dir * w * 0.36;
            box(metal, 0xee_b7_0a, u, 1.915, 0.091, w * 0.263, 3.581, 0.159);
            box(metal, 0x95_70_17, u, 1.931, 0.179, w * 0.262, 0.027, 0.029);
            box(metal, 0x95_70_17, u, 1.907, 0.181, 0.026, 3.521, 0.029);
        }
    });

    level();
};
