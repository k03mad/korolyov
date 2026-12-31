export const prepareTorfShop = (cityData, {estate, block, glow, tileArea}) => {
    const {f} = estate(691, -Math.PI * 0.5);
    block(f, -1.621, 11.774, 3.357, 1.893, 0.478);
    tileArea(f, -6.754, 10.854, 6.693, 17.832, 1);
    glow(f, -1.64, 11.437, 2.615, 0xff_e8_bb);
    const yard = estate({x: -785.5, z: 2700.6, a: 0});

    for (const [x, z, n, du, dv] of [
        [11, -9, 10, 3.715, -0.52],
        [13, -34, 11, 3.188, 0.461],
        [4, 9, 10, 4.53, 0.695],
        [29, 3, 7, 5.771, -1.506],
        [-10, 9, 12, -3.652, 1.827],
        [6, 14, 9, 0.255, 4.636],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + i * du + Math.sin(z + i * 2.39) * 2.475;
            const v = z + i * dv + Math.cos(i + x) * 2.634;
            const [a, b] = yard.f.at(u, v);

            if (
                !cityData.street(a, b, 1.717) &&
                !cityData.houseAt(a, b, 1.892) &&
                !cityData.foot(a, b, 1.583)
            ) {
                yard.tree(u, v, 11.448 + Math.sin(i * x) * 3.175, i % 4 ? 4 : 6);
            }
        }
    }
};
