export const pipes = [
    [102.114, -3399.689],
    [103.238, -3410.156],
    [123.971, -3408.757],
    [150.661, -3407.117],
    [153.792, -3428.929],
    [157.249, -3452.034],
];

export const barrier = [192.354, -3369.213, 0.038];

export const buildFactoryPipes = builder => {
    const {box, metal, rod} = builder;
    const steel = 0x32_33_36;

    const line = pipes.map(([x, z]) => [
        ...builder.f.local(x, z),
        builder.ground(...builder.f.local(x, z)),
    ]);

    for (const [i, [x, z, y]] of line.entries()) {
        const h = i === 0 || i === 1 ? 6.375 : 5.996;
        rod(metal, steel, [x, y - 0.864, z], [x, y + h, z], 0.083);
        box(metal, steel, x, y + h - 0.299, z, 0.987, 0.092, 0.318);

        if (!i) {
            continue;
        }

        const [u, v, t] = line[i - 1];

        for (const d of [0, -0.433]) {
            rod(metal, steel, [u, t + (i <= 2 ? 6.375 : 5.996) + d, v], [x, y + h + d, z], 0.079);
        }
    }
};

export const buildMillBarrier = builder => {
    const {box, metal, matte} = builder;
    box(metal, 0xb7_b4_a9, 2.973, 0.584, 0, 0.583, 1.746, 0.671);
    box(matte, 0x44_46_45, 2.967, 1.353, 0, 0.624, 0.417, 0.698);
    box(metal, 0xf7_f1_e0, 2.736, 3.512, 0.35, 0.179, 5.366, 0.136, 0, 0, 0.054);

    for (let i = 0; i < 8; i++) {
        box(
            metal,
            0xb2_28_1d,
            2.86 - i * 0.032,
            1.234 + i * 0.602,
            0.351,
            0.189,
            0.317,
            0.149,
            0,
            0,
            0.054,
        );
    }
};
