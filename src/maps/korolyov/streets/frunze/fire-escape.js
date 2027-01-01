export const buildFireEscape = (builder, x, height, roof, side, run, color) => {
    const {box, metal, rod} = builder;
    const steel = 0x40_3c_3c;
    const start = x + side * 0.928;
    const end = start + side * run;
    const n = Math.ceil(height / 0.219);
    box(metal, color, x, height - 0.084, 0.941, 1.863, 0.133, 1.316);

    builder.level(244);

    for (let i = 1; i < n; i++) {
        const u = start + ((end - start) * i) / n;
        const y = height * (1 - i / n);
        box(metal, color, u, y - 0.03, 1.042, run / n + 0.047, 0.058, 1.048);

        if (i % 5 === 0) {
            box(metal, steel, u, y + 0.491, 1.558, 0.049, 1.014, 0.045);
        }
    }

    for (const z of [0.533, 1.567]) {
        rod(metal, color, [end, 0, z], [start, height - 0.069, z], 0.122);
        rod(metal, steel, [end, 0.981, z], [start, height + 0.987, z], 0.057);
        box(metal, steel, x, height + 0.987, z, 1.872, 0.057, 0.058);

        for (const u of [x - 0.91, x, x + 0.91]) {
            box(metal, steel, u, height + 0.473, z, 0.049, 1.057, 0.048);
        }
    }

    box(metal, steel, x - 0.91 * side, height + 0.987, 1.031, 0.057, 0.06, 1.116);
    const low = height + 2.227;
    const high = roof + 0.34;

    for (const u of [x - 0.351, x + 0.351]) {
        box(metal, steel, u, (low + high) * 0.5, 0.436, 0.048, high - low, 0.057);
    }

    for (let y = low + 0.139; y < high; y += 0.301) {
        box(metal, steel, x, y, 0.438, 0.718, 0.044, 0.044);
    }

    builder.level();
};
