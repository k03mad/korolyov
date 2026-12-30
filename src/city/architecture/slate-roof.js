// four roof slopes with hip caps, rain gutter and paired ventilation stacks
export const buildSlateRoof = (builder, w, d, y, rise = 2.257, tone = 0x6f_6b_65, chimneys = 4) => {
    const {box, metal, matte, skin, level, rod} = builder;
    const x = w * 0.5;
    const z = d * 0.5;
    const r = x - z;
    const top = tone;
    const edge = 0x76_75_72;
    const tip = y + rise;

    for (const s of [-1, 1]) {
        skin(
            matte,
            top,
            [
                [
                    [-x, y, s * z],
                    [x, y, s * z],
                ],
                [
                    [-r, tip, 0],
                    [r, tip, 0],
                ],
            ],
            s < 0,
        );

        skin(
            matte,
            top,
            [
                [
                    [s * x, y, z],
                    [s * x, y, -z],
                ],
                [
                    [s * r, tip, 0.006],
                    [s * r, tip, -0.006],
                ],
            ],
            s < 0,
        );

        box(metal, 0x64_5d_56, 0, y - 0.093, s * z, w + 0.067, 0.208, 0.121);
        box(metal, 0x76_70_68, s * x, y - 0.093, 0, 0.129, 0.211, d + 0.176);

        for (const k of [-1, 1]) {
            rod(metal, edge, [s * x, y, k * z], [s * r, tip, 0], 0.158, 0.158, 6);
        }

        box(metal, edge, 0, y - 0.115, s * (z + 0.146), w + 0.104, 0.126, 0.184);
        level(203);

        for (let i = 0; i < Math.floor(w * 1.07); i++) {
            const u = -x + 0.477 + i / 1.07;
            const t = Math.min(1, (x - Math.abs(u)) / z);

            rod(
                matte,
                0x54_53_53,
                [u, y + 0.003, s * z],
                [u, y + t * rise + 0.007, s * z * (1 - t)],
                0.034,
                0.025,
            );
        }

        level();
    }

    rod(metal, edge, [-r, tip, 0], [r, tip, 0], 0.211, 0.205, 7);

    const vent = (u, h, v) => {
        box(matte, 0x9b_89_73, u, tip + h - 0.649, v, 1.216, 1.317, 0.556);
        box(matte, 0x39_37_35, u, tip + h - 0.106, v, 1.189, 0.216, 0.61);
        box(metal, top, u, tip + h + 0.024, v, 1.415, 0.095, 0.726);
        level(179);

        for (let j = -1; j <= 1; j++) {
            box(metal, 0xb3_95_76, u + 0.498 * j, tip + h - 0.112, v, 0.062, 0.293, 0.658);
        }

        level();
    };

    for (let i = 0; i < chimneys; i++) {
        const u = w * ((i + 0.5) / chimneys - 0.5);
        vent(u, 0.597, 1.573);
        vent(u + 0.824, 0.441, -1.806);
    }
};
