import {DoubleSide} from 'three';

import {gardenEdges} from './yard-plan.js';

const green = 0x45_60_46;

export const buildGardenMesh = builder => {
    const {box, metal, rod, ground, level, skin} = builder;

    const wire = builder.graphic('bolshevo-garden-wire', 384, 192, (ctx, w, h) => {
        ctx.strokeStyle = '#514c37';
        ctx.lineWidth = 2.173;
        ctx.beginPath();

        for (let x = -h; x < w + h; x += 19.2) {
            for (const dir of [-1, 1]) {
                ctx.moveTo(x, 0);
                ctx.lineTo(x + dir * h, h);
            }
        }

        ctx.stroke();
    });

    wire.side = DoubleSide;
    wire.alphaTest = 0.32;
    wire.emissiveIntensity = 0.014;

    for (const edge of gardenEdges) {
        for (let i = 1; i < edge.length; i++) {
            const [x, z] = edge[i - 1],
                [u, v] = edge[i];

            const length = Math.hypot(u - x, v - z);
            const n = Math.max(1, Math.round(length / 2.624));
            const point = t => [x + (u - x) * t, z + (v - z) * t];

            for (let j = 0; j <= n; j++) {
                const [a, b] = point(j / n);
                const y = ground(a, b);

                if (i === 1 || j > 0) {
                    box(metal, green, a, y + 0.601, b, 0.08, 1.479, 0.083);
                }

                if (!j) {
                    continue;
                }

                const [p, q] = point((j - 1) / n);
                const h = ground(p, q);
                rod(metal, green, [p, h + 1.289, q], [a, y + 1.289, b], 0.057);
                level(154);

                skin(wire, 0xff_ff_ff, [
                    [
                        [p, h + 0.079, q],
                        [a, y + 0.079, b],
                    ],
                    [
                        [p, h + 1.278, q],
                        [a, y + 1.278, b],
                    ],
                ]);

                level();
            }
        }
    }
};
