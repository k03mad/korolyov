// half-round siding is meshed into one strip per wall
export const buildLogSiding = (builder, w, h, tone) => {
    const {skin, matte, level, box} = builder;

    const count = Math.floor((h - 0.591) / 0.294),
        pitch = (h - 0.591) / count;

    box(matte, tone, 0, h * 0.5 + 0.283, -0.059, w + 0.016, h - 0.524, 0.109);
    level(382);
    const rows = [];

    for (let i = 0; i < count; i++) {
        for (let j = 0; j < 4; j++) {
            const a = Math.PI * (j * 0.25 - 0.5),
                y = 0.592 + pitch * (i + 0.5 + Math.sin(a) * 0.5),
                z = 0.013 + 0.131 * Math.cos(a);

            rows.push([
                [-w * 0.5, y, z],
                [w * 0.5, y, z],
            ]);
        }
    }

    rows.push([
        [-w * 0.5, h, 0.013],
        [w * 0.5, h, 0.013],
    ]);

    skin(matte, tone, rows, false, v => 0.71 + v[2] * 2.041);
    level();
};
