export const buildFuelFlame = (builder, baseY) => {
    const {metal, box} = builder;
    box(metal, 0x63_67_63, 0, baseY + 0.169, 0, 0.143, 0.347, 0.109);

    for (const [x, y, tint] of [
        [-0.166, 0.651, 0x59_ae_2a],
        [0.146, 0.238, 0xc0_26_3c],
    ]) {
        const flame = (u, v) => [
            x + 0.266 * Math.sin(u * 4.876 - 2.614) + v,
            baseY + y + u * 1.287,
            0.011,
        ];

        builder.skin(
            metal,
            tint,
            Array.from({length: 11}, (_, j) => {
                const u = j * 0.1;
                const half = 0.151 * Math.sin(Math.PI * u);
                return [flame(u, -half), flame(u, half)];
            }),
        );
    }
};
