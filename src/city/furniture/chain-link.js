import {DoubleSide} from 'three';

const green = 0x45_60_46;

export const buildChainLink = (builder, edges, height = 1.289) => {
    const {box, metal, rod, ground, level, skin} = builder;

    const wire = builder.graphic('chain-link', 384, 192, (ctx, w, h) => {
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

    for (const edge of edges) {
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
                    box(metal, green, a, y + height * 0.5 - 0.0435, b, 0.08, height + 0.19, 0.083);
                }

                if (!j) {
                    continue;
                }

                const [p, q] = point((j - 1) / n);
                const h = ground(p, q);
                rod(metal, green, [p, h + height, q], [a, y + height, b], 0.057);
                level(154);

                skin(wire, 0xff_ff_ff, [
                    [
                        [p, h + 0.079, q],
                        [a, y + 0.079, b],
                    ],
                    [
                        [p, h + height - 0.011, q],
                        [a, y + height - 0.011, b],
                    ],
                ]);

                level();
            }
        }
    }
};
