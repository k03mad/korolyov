// photographs are grouped in four rows for sports, cafes and street-level shops
export const drawShowcaseImage = (ctx, world, i, x, y, width, height) => {
    const piece = world.showcase;

    const dx = piece.width * 0.25,
        dy = piece.height * 0.25;

    const crop = Math.max(width / (dx - 5), height / (dy - 5));

    const sx = width / crop,
        sy = height / crop;

    ctx.drawImage(
        piece,
        ((i % 4) + 0.5) * dx - sx * 0.5,
        (Math.floor(i / 4) + 0.5) * dy - sy * 0.5,
        sx,
        sy,
        x,
        y,
        width,
        height,
    );
};

export const buildShowcase = (builder, i, x, y, z, width, height, a = 0) => {
    const material = builder.graphic(`городская витрина ${i}`, 384, 256, c =>
        drawShowcaseImage(c, builder.w, i, 0, 0, 384, 256),
    );

    builder.panel(material, 0xff_ff_ff, x, y, z, width, height, a);
};
