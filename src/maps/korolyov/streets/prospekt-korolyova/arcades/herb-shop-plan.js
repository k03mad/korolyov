export const herbShopWalls = [
    [-45.118, -13.489, -39.067, -4.809, 3.319],
    [-43.618, -14.989, -39.067, -13.489, 3.319],
];

export const herbShopCorner = {
    x: -44.368,
    z: -14.239,
    a: Math.PI * 0.75,
    w: 1.5 * Math.SQRT2,
    d: 1.118,
    h: 3.319,
};

export const prepareHerbShop = (f, block) => {
    for (const [x, z, u, v, h] of herbShopWalls) {
        block(f, (x + u) * 0.5, (z + v) * 0.5, u - x, v - z, h);
    }

    const {x, z, a, w, d, h} = herbShopCorner;
    block(f, x + Math.sin(a) * d * 0.5, z - Math.cos(a) * d * 0.5, w, d, h, 'wall', a);
};
