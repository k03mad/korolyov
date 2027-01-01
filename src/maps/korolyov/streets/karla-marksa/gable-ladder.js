export const buildGableLadder = (builder, x) => {
    const {box, metal} = builder;
    const steel = 0x71_48_3a;

    for (const dir of [-1, 1]) {
        box(metal, 0x40_3c_36, x + dir * 0.306, 9.096, 0.427, 0.041, 13.701, 0.059);

        for (let i = 0; i < 5; i++) {
            box(metal, steel, x + dir * 0.306, 2.859 + i * 2.932, 0.216, 0.045, 0.072, 0.454);
        }
    }

    builder.level(245);

    for (let j = 0; j < 39; j++) {
        box(metal, 0x4c_42_3b, x, 2.454 + j * 0.349, 0.413, 0.643, 0.038, 0.045);
    }

    builder.level();
};
