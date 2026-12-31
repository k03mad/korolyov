export const buildYardBins = builder => {
    const {box, metal} = builder;
    const green = 0x42_75_5c;
    box(metal, green, 0, 1.107, 1.08, 6.651, 2.374, 0.101);
    box(metal, green, 0, 2.396, 0, 6.939, 0.133, 2.63, 0, 0.154);

    for (const x of [-3.23, 0, 3.23]) {
        box(metal, green, x, 1.152, -1.142, 0.11, 2.967, 0.117);
        box(metal, green, x, 0.715, 0, 0.092, 1.662, 2.326);
    }

    for (const x of [-2.368, -0.867, 0.867, 2.368]) {
        box(metal, 0x49_46_47, x, 0.557, -0.056, 1.31, 1.117, 1.183);
        box(metal, 0x23_3d_34, x, 1.168, -0.067, 1.443, 0.162, 1.281);
    }
};
