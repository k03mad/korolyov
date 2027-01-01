import {buildElevation} from '../../../../../city/architecture/apartments/walls.js';

const ivory = 0xea_e4_d3;
const paleStone = 0xcd_c0_a3;

export const buildPairedBay = (builder, x, wall, top) => {
    const {box, metal, plaster, pose} = builder;

    const depth = 0.742,
        half = 1.011,
        run = 0.596;

    const draw = (w, width) => {
        buildElevation(builder, {...wall, w, width, rows: 2});
        box(builder.concrete, 0x68_53_46, 0, -0.196, -0.029, w + 0.024, 1.396, 0.112);
        box(plaster, paleStone, 0, wall.base, 0.034, w + 0.064, 0.134, 0.167);
        box(plaster, wall.color, 0, wall.base - 0.056, -0.125, w + 0.031, 0.244, 0.25);

        for (const delta of [0, wall.h]) {
            const y = wall.base + 0.791 + delta;
            box(metal, ivory, 0, y, 0.046, width + 0.215, 0.083, 0.176);

            for (const s of [-1, 1]) {
                box(
                    plaster,
                    ivory,
                    s * (width * 0.5 + 0.039),
                    y + 0.853,
                    0.035,
                    0.092,
                    1.791,
                    0.077,
                );
            }

            box(plaster, ivory, 0, y + 1.713, 0.033, width + 0.157, 0.083, 0.081);
        }

        box(plaster, ivory, 0, top - 0.223, -0.067, w + 0.126, 0.159, 0.344);
        box(plaster, paleStone, 0, top - 0.059, -0.016, w + 0.191, 0.145, 0.423);
        box(metal, 0x75_74_72, 0, top + 0.033, -0.027, w + 0.247, 0.096, 0.482);
    };

    pose(x, 0, 0, 0, () => {
        pose(0, 0, depth, 0, () => draw(2 * half, 1.327));
        box(plaster, wall.color, 0, top - 0.275, depth * 0.5, 2 * half + 0.151, 0.434, depth);

        for (const s of [-1, 1]) {
            pose(s * (half + run / 2), 0, depth / 2, -s * Math.atan2(depth, run), () =>
                draw(Math.hypot(run, depth), 0.568),
            );

            builder.skin(
                metal,
                0x83_83_83,
                [
                    [
                        [s * (half + 0.181), top + 0.081, depth + 0.21],
                        [s * (half + run + 0.21), top + 0.081, -0.028],
                    ],
                    [
                        [0, top + 0.579, -0.265],
                        [s * 0.276, top + 0.492, -0.512],
                    ],
                ],
                s < 0,
            );
        }

        builder.skin(metal, 0x88_88_84, [
            [
                [-half - 0.181, top + 0.081, depth + 0.21],
                [half + 0.181, top + 0.081, depth + 0.21],
            ],
            [
                [-0.002, top + 0.579, -0.265],
                [0.002, top + 0.579, -0.265],
            ],
        ]);
    });
};
