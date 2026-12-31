// the gable follows the wall, with the ridge running back into the plot
export const buildShopGable = (builder, x, y, z, width, depth, lift, face, roof) => {
    const {box, metal, matte, skin} = builder;
    const half = width * 0.5;
    const length = Math.hypot(half, lift);

    for (const s of [-1, 1]) {
        const a = Math.atan2(-s * lift, half);

        builder.pose(
            x + s * half * 0.5,
            y + lift * 0.5,
            z - depth * 0.5,
            0,
            () => {
                box(metal, roof, 0, 0, 0, length + 0.282, 0.131, depth + 0.441);
                box(matte, roof, 0, -0.074, depth * 0.5 + 0.177, length + 0.273, 0.195, 0.133);
            },
            1,
            0,
            a,
        );
    }

    skin(matte, face, [
        [
            [x - half, y - 0.017, z, 0, 0],
            [x + half, y - 0.017, z, width, 0],
        ],
        [
            [x, y + lift, z, half, lift],
            [x + 0.014, y + lift, z, half, lift],
        ],
    ]);
};

export const framePorch = (builder, x, y, z, w, l, color) => {
    for (const side of [-1, 1]) {
        builder.box(
            builder.metal,
            color,
            x + side * (w * 0.5 - 0.122),
            y * 0.5,
            z + l - 0.174,
            0.096,
            y,
            0.096,
        );
    }

    builder.box(builder.metal, color, x, y, z + l * 0.5, w, 0.128, l);
};
