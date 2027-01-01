const mint = 0x9b_c4_b6;
const iron = 0x43_3e_36;

export const buildHistoricCourtSubstation = (builder, b) => {
    const {box, metal, plaster, concrete} = builder;

    const {l: w, w: d, height: h} = b;

    box(concrete, 0x77_7a_71, 0, -0.243, 0, w + 0.089, 1.127, d + 0.092);
    box(plaster, mint, 0, h * 0.5 + 0.108, 0, w, h - 0.214, d);
    box(plaster, 0xba_db_ca, 0, h * 0.5 + 0.892, 0, w + 0.021, h - 1.855, d + 0.022);
    box(metal, 0x52_4f_4c, 0, h + 0.016, 0, w + 0.273, 0.151, d + 0.297);

    for (const dir of [-1, 1]) {
        const x = dir * (w / 2 - 0.157);
        box(concrete, 0xb4_b9_ad, x, h + 0.131, 0, 0.309, 0.425, d + 0.174);
        box(concrete, 0xba_bf_b3, x, h + 0.386, 0, 0.308, 0.259, d * 0.504);
        box(metal, iron, x, h + 0.492, 0, 0.351, 0.089, d * 0.553);
    }

    box(metal, 0x88_40_31, -w * 0.5 - 0.036, 1.227, -1.784, 0.093, 2.351, 1.243);
    box(metal, 0xc0_94_16, -w * 0.5 - 0.106, 1.745, -1.591, 0.047, 0.373, 0.319);
    box(concrete, 0xa7_9c_86, -w * 0.5 - 0.172, 0.016, -1.784, 0.383, 0.191, 1.467);

    builder.pose(0, 0, -d * 0.5, Math.PI, () => {
        box(metal, iron, 0.417, 1.541, 0.067, 2.553, 2.514, 0.067);

        for (const dir of [-1, 1]) {
            const x = 0.417 + dir * 0.619;
            box(metal, dir < 0 ? 0x96_50_41 : 0x8c_49_38, x, 1.544, 0.115, 1.223, 2.441, 0.062);
            box(metal, 0x78_72_66, x, 1.496, 0.153, 1.224, 0.575, 0.024);
        }

        box(metal, 0x44_3c_34, -0.143, 3.126, 0.074, 1.076, 0.496, 0.102);
        box(metal, 0x9f_9a_88, 1.047, 3.149, 0.057, 1.235, 0.646, 0.085);
        builder.level(164);

        for (let i = 0; i < 6; i++) {
            box(metal, iron, -0.143, 2.937 + i * 0.073, 0.149, 1.023, 0.043, 0.109, 0, 0.49);
        }

        box(metal, 0xc3_95_17, -0.354, 1.986, 0.17, 0.308, 0.392, 0.028);

        for (const dir of [-1, 1]) {
            box(metal, iron, 0.413 + dir * 0.091, 1.671, 0.193, 0.038, 0.263, 0.077);
        }

        builder.level();
    });
};
