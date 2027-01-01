const iron = 0x68_69_67;
const cedar = 0x70_45_39;

export const buildDormer = (builder, x, y, z, turn, w = 2.8, depth = 5.615, painted = false) => {
    const stain = painted ? 0xb3_53_38 : cedar;
    const {box, metal, matte} = builder;

    builder.pose(x, y, z, turn, () => {
        const h = w * 0.228;
        const r = w * 0.5;
        box(matte, stain, 0, 0.443, -depth * 0.5 + 0.025, w, 1.582, depth);
        box(matte, 0x32_2d_29, 0, 0.677, 0.044, w * 0.393, 0.891, 0.081);
        box(matte, stain, 0, 0.637, 0.116, 0.072, 0.913, 0.093);

        for (const s of [-1, 1]) {
            const u = r * s;

            builder.skin(matte, stain, [
                [
                    [Math.min(u, 0), 1.229, 0.029],
                    [Math.max(u, 0), 1.229, 0.029],
                ],
                [
                    [-0.001, 1.229 + h, 0.029],
                    [0.001, 1.229 + h, 0.029],
                ],
            ]);

            box(
                metal,
                iron,
                u * 0.5,
                1.244 + h * 0.5,
                -depth * 0.5 + 0.093,
                Math.hypot(r, h) + 0.197,
                0.084,
                depth + 0.328,
                0,
                0,
                -s * Math.atan2(h, r),
            );
        }

        if (painted) {
            box(matte, 0xee_e7_d9, 0, 0.654, 0.047, w - 0.302, 1.119, 0.095);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    0xf6_f0_e2,
                    s * w * 0.25,
                    1.244 + h * 0.5,
                    0.155,
                    Math.hypot(w * 0.5, h) + 0.185,
                    0.104,
                    0.104,
                    0,
                    0,
                    -s * Math.atan2(h, w * 0.5),
                );
            }

            return;
        }

        builder.level(168);

        for (let i = 0; i < 8; i++) {
            const t = i * 0.157;

            if (t < 0.255 || t > 1.12) {
                box(matte, 0x5c_39_2f, 0, t, 0.031, w, 0.026, 0.032);
            } else {
                for (const s of [-1, 1]) {
                    box(matte, 0x5c_39_2f, w * 0.35 * s, t, 0.031, w * 0.299, 0.026, 0.032);
                }
            }
        }

        box(matte, stain, 0, 0.679, 0.094, w * 0.4, 0.057, 0.055);
        builder.level();
    });
};
