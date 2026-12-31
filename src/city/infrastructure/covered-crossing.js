// свод вдоль локальной оси X, вход со стороны +X
export const buildCrossingRoof = (
    builder,
    length,
    base,
    radius,
    {cover, trim, bays = 0, hasBackWall = false, material = builder.matte, slope = 0},
) => {
    const {skin, matte, metal, level} = builder;

    const arch = (x, r = radius) =>
        Array.from({length: 13}, (_, i) => {
            const angle = ((i - 6) * Math.PI) / 12;
            return [x, base + x * slope + r * Math.cos(angle), r * Math.sin(angle)];
        });

    const half = length / 2;
    const back = arch(-half);
    const front = arch(half);
    skin(material, cover, [back, front]);
    skin(metal, trim, [arch(-half, radius - 0.088), back]);
    skin(metal, trim, [front, arch(half, radius - 0.088)]);

    if (hasBackWall) {
        skin(matte, cover, [back.map(([x, , z]) => [x, base + x * slope - 0.03, z]), back]);
    }

    if (bays) {
        level(287);

        for (let i = 0; i <= bays; i++) {
            const x = (i / bays - 0.5) * length;
            skin(metal, trim, [arch(x - 0.027, radius + 0.022), arch(x + 0.027, radius + 0.022)]);
        }

        level();
    }
};
