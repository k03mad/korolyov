const pink = 0xd7_ae_9c;
const plasterTrim = 0xe6_c3_ad;
const zinc = 0x66_6d_70;
const grey = 0x7d_89_8f;

const buildGate = (builder, isDouble) => {
    const {box, metal, plaster} = builder;
    const w = isDouble ? 1.595 : 1.168;
    const height = isDouble ? 2.459 : 2.144;
    const count = isDouble ? 2 : 1;
    const y = 0.144 + height * 0.5;
    box(metal, 0x44_4c_53, 0, y, 0.041, w * count + 0.116, height + 0.118, 0.092);

    for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) * 0.5) * w;
        box(metal, grey, x, y, 0.109, w - 0.021, height, 0.056);
        builder.level(168);
        box(metal, zinc, x + w * 0.405, 1.176, 0.176, 0.057, 0.237, 0.076);

        if (isDouble) {
            box(metal, 0x36_3c_40, x, 0.591, 0.147, 0.704, 0.686, 0.042);

            for (let j = 0; j < 9; j++) {
                box(metal, zinc, x, 0.319 + j * 0.074, 0.179, 0.701, 0.045, 0.089, 0, 0.336);
            }

            box(plaster, pink, x, 3.54, 0.064, 1.36, 0.71, 0.129);
            box(metal, 0x46_3d_3a, x, 3.23, 0.149, 1.295, 0.077, 0.057);
        }

        builder.level();
    }
};

export const buildFrunzeSubstation = (builder, b) => {
    const {box, concrete, metal, plaster, pose} = builder;
    const {w, l, height} = b;
    box(plaster, pink, 0, height * 0.5, 0, w, height, l);
    box(concrete, 0x92_80_74, 0, -0.344, 0, w + 0.123, 0.942, l + 0.127);
    box(concrete, 0xaa_a4_9a, 0, -0.079, 0, w + 0.975, 0.283, l + 1.106);

    for (const [y, h, r, tint] of [
        [2.804, 0.114, 0.184, pink],
        [2.942, 0.186, 0.274, plasterTrim],
        [3.068, 0.078, 0.426, zinc],
        [3.847, 0.097, 0.192, pink],
        [3.972, 0.177, 0.366, plasterTrim],
        [4.086, 0.075, 0.488, zinc],
    ]) {
        box(plaster, tint, 0, y, 0, w + r, h, l + r);
    }

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            const x = s * (w * 0.5 - 0.364);
            const z = t * (l * 0.5 - 0.286);
            box(plaster, plasterTrim, x, 1.98, z, 0.824, 3.874, 0.657);
            builder.level(182);

            for (let i = 0; i < 8; i++) {
                box(plaster, pink, x, 0.329 + i * 0.317, z, 0.857, 0.288, 0.693);
            }

            builder.level();
        }

        const x = s * (w * 0.5 - 0.186);
        box(plaster, pink, x, height + 0.202, 0, 0.438, 0.625, l + 0.14);
        box(metal, zinc, x, height + 0.522, 0, 0.646, 0.077, l + 0.359);
        box(plaster, pink, x, height + 0.529, 0, 0.445, 0.498, l * 0.434);
        box(metal, zinc, x, height + 0.811, 0, 0.672, 0.084, l * 0.48);
    }

    pose(1.307, 0, l * 0.5, 0, () => buildGate(builder, true));
    pose(-1.614, 0, -l * 0.5, Math.PI, () => buildGate(builder, false));
};
