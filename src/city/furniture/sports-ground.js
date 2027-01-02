const {PI} = Math,
    sides = [-1, 1];

const white = 0xef_e9_d7;
const iron = 0x47_53_58;
const zinc = 0xb3_b4_b1;
const green = 0x32_69_54;
const ochre = 0xad_63_49;

// keep the markings and the synthetic courts on the same shallow grade as the grass
export const mat = (builder, x, z, u, v, tone, lift = 0.034, graphic = null) => {
    const n = Math.max(2, Math.ceil(Math.abs(u - x) * 0.511));
    const m = Math.max(2, Math.ceil(Math.abs(v - z) * 0.511));
    const rows = [];

    for (let i = 0; i <= m; i++) {
        const row = [];

        for (let j = 0; j <= n; j++) {
            const a = x + (j * (u - x)) / n,
                b = v - (i * (v - z)) / m;

            row.push([a, builder.ground(a, b) + lift, b, graphic ? j / n : a, graphic ? i / m : b]);
        }

        rows.push(row);
    }

    builder.skin(graphic ?? builder.matte, tone, rows);
};

export const createFieldLines = (builder, lift) => {
    const point = ([x, z]) => [x, builder.ground(x, z) + lift, z];

    // keep the width on the ground even when the stripe runs across the local X axis
    const paint = (row, w, col) => {
        for (let i = 1; i < row.length; i++) {
            const [x, y, z] = row[i - 1];
            const [u, h, v] = row[i];
            const run = Math.hypot(u - x, v - z);

            if (run < 0.001) {
                continue;
            }

            builder.box(
                builder.matte,
                col,
                (x + u) * 0.5,
                (y + h) * 0.5,
                (z + v) * 0.5,
                w,
                0.012,
                Math.hypot(run, h - y) + 0.008,
                Math.atan2(x - u, v - z),
                Math.atan2(y - h, run),
            );
        }
    };

    const line = (x, z, u, v, w = 0.084, col = white) => {
        const l = Math.ceil(Math.hypot(u - x, v - z) / 2.21);

        const row = Array.from({length: l + 1}, (_, i) =>
            point([x + ((u - x) * i) / l, z + ((v - z) * i) / l]),
        );

        paint(row, w, col);
    };

    const arc = (x, z, r, a = 0, b = 2 * PI, w = 0.078, col = white) => {
        paint(
            Array.from({length: 25}, (_, i) => {
                const h = a + ((b - a) * i) / 24;
                return point([x + r * Math.cos(h), z + r * Math.sin(h)]);
            }),
            w,
            col,
        );
    };

    return {point, line, arc};
};

const football = (builder, x, z, w, d) => {
    const {box, metal, rod} = builder;
    const post = 1.654;
    const edge = w * 0.5;
    const end = d * 0.5;

    mat(
        builder,
        x - edge - 0.749,
        z - end - 0.736,
        x + edge + 0.749,
        z + end + 0.736,
        green,
        0.079,
    );

    for (const s of sides) {
        const v = z + s * end,
            y = builder.ground(x, v);

        for (const sign of sides) {
            const u = x + post * sign;
            box(metal, white, u, 1.027 + y, v, 0.083, 2.117, 0.086);
            rod(metal, white, [u, 2.069 + y, v], [u, 1.843 + y, v + s * 0.438], 0.061);
            rod(metal, white, [u, 1.843 + y, v + s * 0.438], [u, 0.074 + y, v + 1.223 * s], 0.062);
            box(metal, white, u, 0.087 + y, v + 0.599 * s, 0.082, 0.077, 1.238);
        }

        box(metal, white, x, 2.056 + y, v, post * 2 + 0.081, 0.094, 0.093);
        box(metal, iron, x, 1.84 + y, v + 0.438 * s, post * 2, 0.048, 0.048);
        builder.level(136);

        for (let i = -9; i <= 9; i++) {
            rod(
                metal,
                zinc,
                [x + i * 0.181, y, v + 1.224 * s],
                [x + i * 0.181, 1.851 + y, v + 0.439 * s],
                0.017,
            );
        }

        for (let i = 0; i < 10; i++) {
            box(metal, zinc, x, y + 0.188 * i, v + (1.211 - 0.078 * i) * s, post * 2, 0.015, 0.017);
        }

        builder.level();
    }

    const {line, arc} = createFieldLines(builder, 0.102);

    for (const s of sides) {
        line(x - edge, z + end * s, x + edge, z + end * s);
        line(x + edge * s, z - end, x + edge * s, z + end);
        arc(x, z + (end - 1.144) * s, 3.126, s === 1 ? PI : 0, s === 1 ? 2 * PI : PI);

        for (const sign of sides) {
            line(x + sign * 3.126, z + (end - 1.144) * s, x + sign * 3.126, z + end * s);
        }
    }

    line(x - edge, z, x + edge, z);
    arc(x, z, 2.887);
};

export const buildBasketballHoop = (builder, x, v, s, lift = 0) => {
    const {box, rod, metal} = builder;
    const y = builder.ground(x, v) + lift;
    box(metal, iron, x, y + 1.788, v, 0.155, 3.872, 0.152);
    rod(metal, iron, [x, y + 3.103, v], [x, y + 3.344, v - 1.025 * s], 0.131, 0.084);
    box(metal, white, x, y + 3.354, v - 1.101 * s, 1.783, 1.128, 0.104);

    for (const j of sides) {
        box(metal, 0xb6_3c_1d, x + 0.331 * j, y + 3.304, v - 1.179 * s, 0.033, 0.506, 0.039);
    }

    for (const j of [3.053, 3.562]) {
        box(metal, 0xb6_3c_1d, x, y + j, v - 1.179 * s, 0.679, 0.033, 0.04);
    }

    const ring = (r, h) =>
        Array.from({length: 14}, (_, j) => [
            x + r * Math.cos((2 * PI * j) / 13),
            y + h,
            v - 1.441 * s + r * Math.sin((2 * PI * j) / 13),
        ]);

    builder.line(metal, 0xc0_4c_24, ring(0.232, 3.045), 0.036, 0.036);

    const a = ring(0.223, 3.021),
        b = ring(0.156, 2.725);

    builder.level(125);

    for (let i = 0; i < 13; i++) {
        rod(builder.matte, white, a[i], b[i + 1], 0.012);
    }

    builder.level();
};

const basketball = (builder, x, z, w, d) => {
    mat(
        builder,
        x - w * 0.5 - 0.654,
        z - d * 0.5 - 0.327,
        x + w * 0.5 + 0.654,
        z + d * 0.5 + 0.327,
        0x90_4d_46,
        0.084,
    );

    for (const s of sides) {
        buildBasketballHoop(builder, x, z + s * (d * 0.5 + 0.684), s);
    }

    const {line, arc} = createFieldLines(builder, 0.113);

    for (const s of sides) {
        const v = z + s * d * 0.5;
        line(x - w * 0.5, v, x + w * 0.5, v);
        line(x + w * 0.5 * s, z - d * 0.5, x + w * 0.5 * s, z + d * 0.5);
        line(x - 1.782, v - s * 4.471, x + 1.782, v - s * 4.471);

        for (const k of sides) {
            line(x + k * 1.782, v, x + k * 1.782, v - s * 4.471);
        }

        arc(x, v - s * 4.471, 1.396, s === 1 ? PI : 0, s === 1 ? PI * 2 : PI);
        arc(x, v - s * 0.769, 4.783, s === 1 ? PI : 0, s === 1 ? PI * 2 : PI, 0.073, 0xe5_bd_73);
    }

    arc(x, z, 1.39);
    line(x - w * 0.5, z, x + w * 0.5, z);
};

// the little stadium behind the arches wraps around both courts
export const buildSchoolTrack = builder => {
    const point = (x, z) => [x, builder.ground(x, z) + 0.041, z, x, z];

    const outline = (sign, i, r) => {
        const a = (PI * 0.5 * i) / 12;
        return point(-5.195 + sign * (8.18 + r * Math.cos(a)), 14.616 + r * Math.sin(a));
    };

    for (const sign of sides) {
        for (const s of sides) {
            const rows = [];

            for (let j = 0; j <= 5; j++) {
                rows.push(
                    Array.from({length: 13}, (_, i) => {
                        const [x, , z] = outline(sign, i, 2.267 + j * 1.696);
                        return point(x, z * s);
                    }),
                );
            }

            builder.skin(builder.matte, ochre, rows, sign * s < 0);
        }
    }

    mat(builder, -13.389, -25.362, 2.995, 25.362, ochre, 0.039);
    mat(builder, -23.953, -14.617, 13.711, 14.617, ochre, 0.039);
    mat(builder, -17.476, -20.603, 7.088, 20.603, ochre, 0.057);
    football(builder, -10.092, 0, 13.659, 41.247);
    basketball(builder, 4.201, 0, 10.795, 23.98);

    for (const s of sides) {
        const x = -10.092;

        for (const t of sides) {
            const u = x + t * 7.974;

            builder.box(
                builder.metal,
                iron,
                u,
                builder.ground(u, s * 21.931) + 2.427,
                s * 21.931,
                0.084,
                5.138,
                0.09,
            );
        }

        builder.level(132);

        for (let i = -26; i <= 26; i++) {
            const u = x + i * 0.3,
                v = s * 21.931;

            builder.box(
                builder.metal,
                iron,
                u,
                builder.ground(u, v) + 2.436,
                v,
                0.014,
                5.074,
                0.015,
            );
        }

        for (let j = 1; j <= 16; j++) {
            const xyz = [-7.99, -4, 0, 4, 7.99].map(k => [
                x + k,
                builder.ground(x + k, s * 21.931) + j * 0.305,
                s * 21.931,
            ]);

            builder.line(builder.metal, iron, xyz, 0.017, 0.016);
        }

        builder.level();
    }

    builder.level(295);
    const {arc, line} = createFieldLines(builder, 0.076);

    for (let j = 0; j < 4; j++) {
        const r = 7.513 + j * 0.998;

        for (const s of sides) {
            const u = -5.195 + 8.18 * s;
            line(u + r * s, -14.616, u + r * s, 14.616, 0.059);
            line(-13.375, (14.616 + r) * s, 2.985, (14.616 + r) * s, 0.059);

            for (const end of sides) {
                let a;

                if (s === 1) {
                    a = end === 1 ? 0 : -PI * 0.5;
                } else {
                    a = end === 1 ? PI * 0.5 : PI;
                }

                arc(u, end * 14.616, r, a, a + PI * 0.5, 0.062);
            }
        }
    }

    builder.level();
};
