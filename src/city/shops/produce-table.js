const lead = 0x41_41_3f;

export const buildProduceTable = (builder, w, d, id) => {
    const {box, metal, matte, level} = builder;

    const crate = 0x9b_6c_3a,
        soil = 0x62_47_37;

    const n = Math.round(w / 0.776);

    for (const s of [-1, 1]) {
        box(metal, soil, 0, 0.718, d * 0.395 * s, w, 0.137, 0.073);

        for (let i = 0; i <= 3; i++) {
            box(metal, lead, w * (i / 3 - 0.5) * 0.947, 0.314, s * d * 0.377, 0.07, 0.852, 0.067);
        }
    }

    box(matte, 0x87_70_51, 0, 0.76, 0, w, 0.073, d);

    const colors = [
        0xce_41_2e, 0xe9_88_36, 0xfa_c6_33, 0xb4_bb_38, 0x93_a0_44, 0x59_36_51, 0xb6_39_2b,
    ];

    level(96);

    for (let i = 0; i < n; i++) {
        for (let row = 0; row < 2; row++) {
            const u = w * ((i + 0.5) / n - 0.5);
            const v = d * (row - 0.5) * 0.495;
            const h = row ? 0.872 : 1.027;
            const l = w / n - 0.07;
            const k = d * 0.5 - 0.045;
            const fruit = colors[(i + 2 * row + id) % colors.length];
            box(matte, crate, u, h - 0.095, v, l, 0.167, k);
            box(matte, fruit, u, h + 0.007, v, l - 0.092, 0.071, k - 0.087);

            for (const s of [-1, 1]) {
                box(matte, soil, u + s * l * 0.5, h + 0.032, v, 0.03, 0.19, k);
                box(matte, crate, u, h + 0.029, v + s * k * 0.5, l, 0.069, 0.027);
            }

            if (!row) {
                box(matte, 0xed_e5_c3, u, h + 0.091, v - 0.007, 0.288, 0.149, 0.017);
                box(matte, lead, u, h + 0.093, v + 0.013, 0.17, 0.036, 0.012);
            }

            const scale = 0.088;

            for (let j = 0; j < 10; j++) {
                builder.orb(
                    matte,
                    fruit,
                    u + ((j % 4) - 1.5 + (j > 7 ? 0.886 : 0)) * l * 0.222,
                    h + 0.084 + (j > 7 ? 0.096 : 0),
                    v + ((Math.floor(j / 4) % 2) - 0.5) * k * 0.356,
                    scale,
                    0.091,
                    scale,
                    5,
                );
            }
        }
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const x = w * 0.336 * s,
                z = d * 0.193;

            box(matte, i === 2 ? 0xa4_80_54 : soil, x, 0.136 + i * 0.216, z, 0.746, 0.201, 0.412);

            for (const t of [-1, 1]) {
                box(matte, crate, x, 0.136 + i * 0.216, z + 0.237 * t, 0.646, 0.123, 0.052);
            }
        }
    }

    level();
};
