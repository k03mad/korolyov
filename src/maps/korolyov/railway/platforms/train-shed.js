const oxide = 0x93_26_25;
const rust = 0x67_2b_24;
const tin = 0x77_78_78;
const shade = 0x36_41_4a;

const rodBrace = (builder, t, v, y, h) => {
    builder.rod(builder.metal, oxide, [t, y - 0.24, v], [t, h - 0.143, v], 0.064, 0.066);
};

export const buildTrainShedTruss = (builder, a, b, height, step) => {
    const {box, metal, rod, level} = builder;

    const [x, y, z] = a,
        [u, h, v] = b;

    const length = Math.hypot(u - x, v - z);
    const n = Math.max(2, Math.round(length / (step * 2)) * 2);

    const at = (i, t = 0) => [
        x + ((u - x) * i) / n,
        y + ((h - y) * i) / n + t,
        z + ((v - z) * i) / n,
    ];

    rod(metal, oxide, a, b, 0.111, 0.139);
    rod(metal, rust, at(0, -height), at(n, -height), 0.096, 0.088);
    level(318);

    for (let i = 0; i < n; i++) {
        rod(metal, oxide, at(i, i % 2 ? 0 : -height), at(i + 1, i % 2 ? -height : 0), 0.062, 0.062);
    }

    for (let i = 2; i < n; i += 4) {
        box(metal, rust, ...at(i, -height * 0.5), 0.061, height, 0.061);
    }

    level();
};

// a gently curved corrugated lid, open lattice girders and suspended platform lighting
export const buildTrainShed = (
    builder,
    {from, to, back, front, eave, rise, columns, aisles, color = 0x9f_99_92},
) => {
    const {box, metal, matte, level, ground} = builder;

    const x = (from + to) * 0.5,
        z = (back + front) * 0.5;

    const y = ground(x, z) + eave;
    const span = front - back;
    const l = to - from;
    const top = k => y + rise * 4 * k * (1 - k);
    const n = 8;

    for (let i = 0; i < n; i++) {
        const v = back + (span * (i + 0.5)) / n;

        const a = top(i / n),
            b = top((i + 1) / n),
            h = (a + b) * 0.5;

        const tilt = Math.atan2(a - b, span / n);

        box(
            metal,
            0x73_75_76,
            x,
            h - 0.076,
            v,
            l,
            0.118,
            span / n / Math.cos(tilt) + 0.03,
            0,
            tilt,
        );

        box(
            matte,
            color,
            x,
            h + 0.031,
            v,
            l + 0.241,
            0.092,
            span / n / Math.cos(tilt) + 0.039,
            0,
            tilt,
        );

        for (const dir of [-1, 1]) {
            box(
                metal,
                oxide,
                x + dir * l * 0.5,
                h - 0.207,
                v,
                0.126,
                0.193,
                span / n + 0.043,
                0,
                tilt,
            );
        }

        level(172);

        for (let j = 0; j < 6; j++) {
            const d = (j - 2.5) / 6;

            box(
                metal,
                tin,
                x,
                h - 0.147 + (b - a) * d,
                v + (d * span) / n,
                l,
                0.055,
                0.094,
                0,
                tilt,
            );
        }

        level();
    }

    for (const v of [back, front]) {
        box(metal, tin, x, y - 0.027, v, l + 0.186, 0.191, 0.132);
        buildTrainShedTruss(builder, [from, y - 0.174, v], [to, y - 0.174, v], 0.511, 0.576);
        box(metal, oxide, x, y - 0.655, v + (v > z ? -0.346 : 0.346), l, 0.081, 0.083);
    }

    for (let j = 0; j <= 4; j++) {
        const v = back + span * j * 0.25;

        if (j && j < 4) {
            box(metal, oxide, x, top(j * 0.25) - 0.206, v, l, 0.118, 0.123);
        }
    }

    for (const [i, t] of columns.entries()) {
        if (i) {
            const u = (columns[i - 1] + t) * 0.5;
            box(metal, rust, u, y - 0.217, z, 0.097, 0.118, span);

            for (const v of aisles) {
                const h = y - 0.949;
                box(metal, shade, u, h, v, 2.526, 0.127, 0.234);

                box(
                    builder.lamp,
                    builder.light(0xff_ed_db, 0.521),
                    u,
                    h - 0.066,
                    v,
                    2.481,
                    0.071,
                    0.168,
                );

                for (const s of [-1, 1]) {
                    box(metal, oxide, u + s * 1.133, h + 0.223, v, 0.032, 0.464, 0.036);
                }
            }
        }

        level(241);

        for (let j = 0; j <= 8; j++) {
            const v = back + (span * j) / 8;
            box(metal, oxide, t, top(j / 8) - 0.198, v, 0.171, 0.084, 0.368);
            rodBrace(builder, t, v, y, top(j / 8));
        }

        level();
        buildTrainShedTruss(builder, [t, y - 0.211, back], [t, y - 0.211, front], 0.526, 0.66);

        for (const v of aisles) {
            const base = ground(t, v),
                d = v > z ? -1 : 1;

            const h = y - base - 0.17;

            for (const s of [-1, 1]) {
                if ((s < 0 && !i) || (s > 0 && i === columns.length - 1)) {
                    continue;
                }

                builder.rod(
                    metal,
                    oxide,
                    [t, base + h - 1.446, v],
                    [t + s * 1.602, y - 0.727, v],
                    0.095,
                    0.099,
                );
            }

            box(metal, oxide, t, base + h * 0.5 - 0.18, v, 0.216, h + 0.481, 0.224);
            box(builder.concrete, 0x92_86_7e, t, base + 0.029, v, 0.318, 0.328, 0.318);
            box(metal, rust, t, base + 0.202, v, 0.333, 0.052, 0.333);
            box(metal, rust, t, y - 0.768, v, 0.327, 0.122, 0.337);

            builder.rod(
                metal,
                oxide,
                [t, y - 1.771, v],
                [t, y - 0.627, v + d * 1.514],
                0.095,
                0.109,
            );

            if (i + 1 < columns.length) {
                buildTrainShedTruss(
                    builder,
                    [t, y - 0.23, v],
                    [columns[i + 1], y - 0.23, v],
                    0.53,
                    0.653,
                );
            }

            level(160);

            for (const s of [-1, 1]) {
                for (const r of [-1, 1]) {
                    box(
                        metal,
                        tin,
                        t + s * 0.131,
                        base + 0.246,
                        v + r * 0.131,
                        0.037,
                        0.067,
                        0.042,
                    );
                }
            }

            if (i % 2 === 0 && d > 0) {
                const xx = t - 0.184;
                box(metal, 0x71_69_66, xx, base + h * 0.5, v, 0.093, h, 0.109);

                for (let dh = 0.736; dh < h; dh += 1.497) {
                    box(metal, shade, xx, base + dh, v, 0.111, 0.037, 0.136);
                }
            }

            level();
        }
    }
};
