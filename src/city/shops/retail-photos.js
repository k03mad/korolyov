// a small shared atlas for printed advertising inside the windows
export const addRetailPhoto = (
    builder,
    i,
    x,
    y,
    z,
    w,
    h,
    top = 0,
    bottom = 1,
    color = 0xff_ff_ff,
) => {
    const sheet = builder.graphic('retail-photos', 1536, 1024, (ctx, canvasWidth, canvasHeight) =>
        ctx.drawImage(builder.w.shopPhotos, 0, 0, canvasWidth, canvasHeight),
    );

    sheet.emissiveIntensity = 0.036;

    const u = ((i % 3) + 0.016) / 3,
        v = 1 - 0.5 * Math.floor(i / 3);

    const l = v - (0.017 + bottom * 0.966) * 0.5,
        r = v - (0.017 + top * 0.966) * 0.5;

    builder.skin(sheet, color, [
        [
            [x - w * 0.5, y - h * 0.5, z, u, l],
            [x + w * 0.5, y - h * 0.5, z, u + 0.322, l],
        ],
        [
            [x - w * 0.5, y + h * 0.5, z, u, r],
            [x + w * 0.5, y + h * 0.5, z, u + 0.322, r],
        ],
    ]);
};
