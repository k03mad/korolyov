import {random} from '../../core/planar.js';

// quarried stone below, crumbling edges and lighter patches above the bucket cuts
export const buildAggregateHeap = (builder, x, z, a, l, d, h, sand = false) => {
    const rnd = random(71_432 + Math.round(x * x + z * z));
    const {pose, skin, level, ground} = builder;
    const mat = sand ? builder.gravel : builder.rubble;
    const col = sand ? 0xb7_94_64 : 0x9a_8d_7e;

    const cs = Math.cos(a),
        sn = Math.sin(a);

    const base = ground(x, z);

    pose(x, base, z, a, () => {
        const m = Math.max(9, Math.ceil(l / 0.855)),
            n = Math.max(8, Math.ceil(d / 0.838));

        const rows = [];

        for (let j = 0; j <= n; j++) {
            const row = [];

            for (let i = 0; i <= m; i++) {
                const sx = (2 * i) / m - 1,
                    sz = (2 * j) / n - 1;

                const u = (sx + (rnd() - 0.5) * 0.064) * l * 0.5;
                const t = (sz + (rnd() - 0.5) * 0.089) * d * 0.5;
                const y = ground(x + u * cs - t * sn, z + u * sn + t * cs) - base;
                const r = Math.hypot(sx * (0.79 + 0.18 * Math.abs(sx)), sz);
                const scallop = 0.109 * Math.sin(u * 1.387 + z) + 0.061 * Math.cos(t * 2.569 + u);
                const rise = h * Math.min(0.978, 1.128 - r + scallop + rnd() * 0.098);

                row.push([
                    u,
                    y + (!i || !j || i === m || j === n ? -0.149 : Math.max(-0.151, rise)),
                    t,
                    u * 0.219,
                    t * 0.197,
                ]);
            }

            rows.push(row);
        }

        skin(mat, col, rows, true);
        level(189);

        for (let j = 0; j < 21; j++) {
            const axis = 6.283 * rnd(),
                r = 0.911 + rnd() * 0.341;

            const u = Math.cos(axis) * l * 0.5 * r;
            const t = Math.sin(axis) * d * 0.5 * r;
            const y = ground(x + u * cs - t * sn, z + u * sn + t * cs) - base;
            const b = 0.084 + 0.219 * rnd();

            builder.box(
                mat,
                col,
                u,
                y - 0.051,
                t,
                b,
                b * 0.7,
                b * 1.239,
                axis,
                0.569 * rnd(),
                0.284,
            );
        }

        level();
    });
};

export const buildConduits = (builder, x, z, a, l = 6.107, rows = 3) => {
    const {box, metal, matte, drum, level} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        for (const dir of [-1, 1]) {
            box(matte, 0x80_60_44, dir * l * 0.331, 0.064, 0, 0.191, 0.228, rows * 0.514 + 0.433);

            for (const s of [-1, 1]) {
                box(
                    matte,
                    0x68_51_3c,
                    dir * l * 0.331,
                    0.376,
                    s * (rows * 0.249 + 0.071),
                    0.154,
                    0.622,
                    0.142,
                );
            }
        }

        for (let j = 0; j < rows; j++) {
            for (let i = 0; i < rows - j; i++) {
                const dy = 0.411 + 0.445 * j,
                    dz = (i - (rows - j - 1) * 0.5) * 0.513;

                const shift = 0.156 * Math.sin(z + i + j * 11.286);

                builder.pose(
                    shift,
                    dy,
                    dz,
                    0,
                    () => {
                        drum(matte, 0x7d_50_39, 0, 0, 0, 0.252, l, 0.252, 10);
                        level(224);

                        for (const dir of [-1, 1]) {
                            drum(metal, 0x2d_27_23, 0, dir * l * 0.5, 0, 0.211, 0.018, 0.211, 10);
                        }

                        level();
                    },
                    1,
                    0,
                    Math.PI * 0.5,
                );
            }
        }
    });
};
