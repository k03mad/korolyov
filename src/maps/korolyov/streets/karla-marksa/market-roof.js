const gold = 0xe6_a4_23;
const ochre = 0xb9_75_1b;

// скаты сходятся по биссектрисе угла, включая срезанный угол пекарни
export const getMarketJoins = loop => {
    const edges = loop.map(([x, z], i) => {
        const [u, v] = loop[(i + 1) % loop.length];
        return Math.atan2(v - z, u - x);
    });

    return edges.map((a, i) => Math.tan((a - edges[(i + edges.length - 1) % edges.length]) * 0.5));
};

export const buildMarketRoof = (builder, w, left, right) => {
    const {box, metal, rod} = builder;

    const edge = (z, y) => [
        [-w * 0.5 - z * left, y, z],
        [w * 0.5 + z * right, y, z],
    ];

    const bottom = edge(1.026, 2.964);
    const top = edge(0, 4.212);
    builder.skin(metal, gold, [bottom, top]);
    builder.skin(metal, 0x68_56_41, [edge(0, 2.937), bottom]);
    box(metal, gold, 0, 3.575, 0.049, w, 1.27, 0.142);

    for (let i = 0; i < 5; i++) {
        const [l, r] = edge(1.026 - i * 0.2052, 2.964 + 0.2496 * i);

        box(
            metal,
            i === 0 ? 0x56_47_38 : ochre,
            (l[0] + r[0]) * 0.5,
            l[1] + 0.024,
            l[2],
            r[0] - l[0] + 0.03,
            0.05,
            0.053,
        );
    }

    for (const k of [0, 1]) {
        rod(metal, gold, bottom[k], top[k], 0.105, 0.068);
    }

    builder.level(97);
    const n = Math.max(Math.round(w / 0.242), 1);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);
        const l = Math.max(bottom[0][0] + 0.066, Math.min(x, bottom[1][0] - 0.066));
        rod(metal, gold, [l, 3.015, 1.006], [x, 4.184, 0.052], 0.048, 0.039);
    }

    builder.level();
};
