// the two folds of the galvanised strip catch the sky at different angles
const strip = (builder, points) => {
    const {metal, box, level, ground} = builder;

    const posts = points.map(({x, z, a, c, s}) => {
        const u = x - builder.x,
            v = z - builder.z,
            y = ground(u, v);

        return {a, point: (h, t = 0, d = 0) => [u + c * t + s * d, y + h, v + s * t - c * d]};
    });

    const steel = 0x9c_a5_ab;
    const half = points.length * 1.082;

    const profile = [
        [0.447, 0.126, 0.18],
        [0.46, 0.149, 0.44],
        [0.484, 0.155, 0.36],
        [0.508, 0.138, 0.3],
        [0.55, 0.105, 0.224],
        [0.578, 0.099, 0.28],
        [0.618, 0.099, 0.203],
        [0.682, 0.15, 0.166],
        [0.692, 0.155, 0.629],
        [0.726, 0.155, 1],
        [0.738, 0.147, 0.878],
        [0.782, 0.096, 0.69],
        [0.783, 0.087, 0.45],
    ];

    for (const s of [-1, 1]) {
        const wall = posts.map(({point}, i) =>
            profile.map(([h, t, shade]) => {
                const patina = 0.883 + 0.109 * Math.cos(i * 25.39);
                return [...point(h, t * s), 0, 0, shade * patina];
            }),
        );

        builder.skin(metal, 0x93_9b_9e, wall, s > 0, r => r[5]);
    }

    for (const [i, {point, a}] of posts.entries()) {
        box(metal, 0x53_5e_66, ...point(0.403), 0.081, 0.772, 0.095, a);
        box(metal, steel, ...point(0.637), 0.193, 0.233, 0.175, a);
        level(101 + half);
        box(metal, steel, ...point(0.114), 0.211, 0.052, 0.213, a);
        box(metal, 0x55_55_59, ...point(0.409), 0.165, 0.777, 0.051, a);
        box(metal, 0x52_5b_65, ...point(0.593), 0.223, 0.048, 0.045, a);
        level(39 + half);

        for (const s of [-1, 1]) {
            box(metal, 0x97_93_87, ...point(0.763, 0.016 * s), 0.052, 0.104, 0.021, a);
            box(metal, 0x26_2b_30, ...point(0.58, 0.11 * s), 0.036, 0.065, 0.045, a);
            box(metal, 0xad_b3_b4, ...point(0.588, 0.128 * s), 0.021, 0.031, 0.031, a);

            if (i % 2 === 0) {
                const lip = [-0.009, 0.005].map(d =>
                    profile.map(([h, t]) => point(h, (t + 0.004) * s, 0.244 + d)),
                );

                builder.skin(metal, 0x37_3f_42, lip, s > 0);

                for (const y of [0.473, 0.712]) {
                    for (const d of [0.14, 0.211]) {
                        box(metal, 0x4c_57_5c, ...point(y, 0.158 * s, d), 0.014, 0.028, 0.029, a);
                    }
                }
            } else {
                box(metal, 0x41_48_4d, ...point(0.578, 0.104 * s, 0.611), 0.009, 0.019, 0.082, a);
            }
        }

        level(101 + half);

        if (i % 3 === 1) {
            for (const s of [-1, 1]) {
                box(metal, 0x20_25_29, ...point(0.597, 0.161 * s), 0.073, 0.115, 0.118, a);

                box(
                    builder.lamp,
                    s < 0 ? 0xff_49_24 : 0xf6_ed_d8,
                    ...point(0.597, 0.188 * s),
                    0.039,
                    0.091,
                    0.092,
                    a - 0.292 * s,
                );
            }
        }

        level();
    }

    for (const i of [0, posts.length - 1]) {
        const {a, point} = posts[i];
        box(metal, steel, ...point(0.608), 0.302, 0.342, 0.143, a);
        box(metal, 0x60_69_6e, ...point(0.353), 0.126, 0.641, 0.163, a);
    }
};

export const registerMedianBarriers = (site, data) => {
    for (const points of data.dividers || []) {
        const q = points[Math.floor(points.length / 2)];

        site(
            {x: q.x, z: q.z, a: 0, c: 1, s: 0, at: (u, v) => [q.x + u, q.z + v]},
            p => strip(p, points),
            385,
            points.length * 1.1,
        );
    }
};
