const frame = 0x24_57_4a;
const panel = 0x33_82_64;

export const buildBinShelter = (builder, w) => {
    const {box, metal, matte} = builder;
    const r = w * 0.5;
    const n = w > 3 ? 3 : 2;
    const y = 2.038;

    box(builder.concrete, 0x93_92_8a, 0, -0.076, 0, w + 0.181, 0.236, 2.369);
    box(metal, panel, 0, 0.852, -1.088, w, 1.547, 0.066);

    for (const s of [-1, 1]) {
        box(metal, panel, s * (r - 0.04), 0.851, 0, 0.07, 1.554, 2.158);
        box(metal, frame, 0, y, s * 1.073, w + 0.046, 0.091, 0.092);
    }

    const arc = x =>
        Array.from({length: 11}, (_, i) => {
            const t = i * 0.2 - 1;
            return [x, y + 0.403 * (1 - t * t), t * 1.215];
        });

    builder.skin(metal, 0x66_93_84, [arc(-r - 0.084), arc(r + 0.084)], true);

    for (let i = 0; i <= n; i++) {
        const x = (i / n - 0.5) * (w - 0.067);
        builder.line(metal, frame, arc(x), 0.054, 0.05);

        for (const s of [-1, 1]) {
            box(metal, frame, x, 1.061, s * 1.068, 0.076, 2.173, 0.078);
        }
    }

    builder.level(142);

    for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * (w - 0.076);
        const shade = i === 1 ? 0x25_38_2e : 0x34_3b_3e;
        box(matte, shade, x, 0.72, 0.126, 1.112, 1.046, 1.241);
        box(matte, 0x24_2f_31, x, 1.224, 0.128, 1.191, 0.094, 1.348);
        box(matte, shade, x, 1.305, 0.129, 1.138, 0.118, 1.277);

        for (const s of [-1, 1]) {
            box(metal, 0x25_28_27, x + s * 0.452, 0.139, 0.629, 0.114, 0.206, 0.188);
        }
    }

    builder.level();
};
