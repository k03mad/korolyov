// group printed boards by district so a long parade of shops shares one material
export const buildFasciaStrip = (builder, name, boards, width = 448, row = 76) => {
    const n = boards.length;

    const art = builder.graphic(name, width, n * row, (ctx, w) => {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (const [
            i,
            [text, bg = '#154182', fg = '#f9f4dc', font = '900 57px Arial'],
        ] of boards.entries()) {
            const y = i * row;
            ctx.fillStyle = bg;
            ctx.fillRect(0, y, w, row);
            ctx.font = font;
            ctx.fillStyle = fg;
            ctx.fillText(text, w * 0.5, y + row * 0.538, w - 23);
        }
    });

    return (key, x, y, z, w, h) => {
        const l = x - w * 0.5;
        const r = l + w;
        const lo = y - h * 0.5;
        const hi = lo + h;

        const a = 1 - (key + 0.977) / n,
            b = 1 - (key + 0.023) / n;

        builder.skin(art, 0xff_ff_ff, [
            [
                [l, lo, z, 0, a],
                [r, lo, z, 1, a],
            ],
            [
                [l, hi, z, 0, b],
                [r, hi, z, 1, b],
            ],
        ]);
    };
};
