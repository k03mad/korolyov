export const buildPlayBorder = (builder, forEachSegment, striped = true) => {
    const {box, metal, rod} = builder;
    const colours = [0x70_8c_71, 0xe0_b0_3d, 0x71_93_9e, 0x89_aa_7b, 0x6a_93_ac];

    forEachSegment((x, z, u, v) => {
        const n = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 2.227));

        const dx = (u - x) / n,
            dz = (v - z) / n;

        const w = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);

        for (let i = 0; i < n; i++) {
            const cx = x + (i + 0.5) * dx,
                cz = z + (i + 0.5) * dz;

            const y = builder.ground(cx, cz);
            const shade = striped ? colours[i % colours.length] : 0xe5_b3_42;

            builder.pose(cx, y, cz, angle, () => {
                for (const s of [-1, 1]) {
                    box(
                        metal,
                        shade,
                        s * (w * 0.5 - 0.017),
                        0.229,
                        0,
                        0.036,
                        striped ? 0.742 : 0.681,
                        0.041,
                    );
                }

                if (striped) {
                    for (let k = 0; k < 6; k++) {
                        box(metal, shade, 0, 0.084 + k * 0.093, 0, w, 0.03, 0.033);
                    }
                } else {
                    const end = (t, f) => [
                        Math.cos(t) * w * 0.5 * f,
                        0.124 + 0.702 * Math.sin(t) * f,
                        0,
                    ];

                    for (let j = 0; j < 8; j++) {
                        const a = (j * Math.PI) / 8,
                            b = ((j + 1) * Math.PI) / 8;

                        for (const r of [0.423, 1]) {
                            rod(metal, shade, end(a, r), end(b, r), 0.038);
                        }

                        if (j !== 0) {
                            rod(metal, shade, end(a, 0.423), end(a, 1), 0.027);
                        }
                    }

                    box(metal, shade, 0, 0.118, 0, w, 0.036, 0.037);
                }
            });
        }
    });
};
