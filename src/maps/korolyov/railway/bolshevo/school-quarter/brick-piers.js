const {PI} = Math;
const iron = 0x94_27_20;
const rim = 0x73_1e_1a;
const bright = 0xb2_45_33;
const clay = 0xb4_57_37;
const cap = 0xb7_b4_ac;

const buildPier = ({box, brick, concrete}) => {
    box(brick, clay, 0, 0.92, 0, 0.481, 2.184, 0.456);
    box(concrete, cap, 0, 2.031, 0, 0.573, 0.118, 0.537);
    box(concrete, 0xa6_a5_9f, 0, 2.146, 0, 0.489, 0.119, 0.461);
};

const buildPanel = (builder, w) => {
    const {box, brick, metal, level, line} = builder;
    box(brick, clay, 0, 0.107, 0, w, 0.735, 0.332);
    box(metal, iron, 0, 1.173, 0, w, 1.431, 0.093);

    for (const y of [0.498, 1.844]) {
        box(metal, rim, 0, y, 0.034, w, 0.072, 0.118);
    }

    level(153);

    // на красном листе два вложенных квадрата образуют восьмиконечную звезду
    const points = Array.from({length: 17}, (_, i) => {
        const t = (i * PI) / 8;
        const r = i % 2 ? 0.348 : 0.459;
        return [r * Math.cos(t), 1.171 + r * Math.sin(t), 0.086];
    });

    line(metal, rim, points, 0.047, 0.049);

    line(
        metal,
        bright,
        points.map(([x, y, z]) => [x, y + 0.012, z + 0.018]),
        0.019,
        0.032,
    );

    level(85);

    for (let i = 0; i < 8; i++) {
        const x = w * ((i + 0.5) / 8 - 0.5);
        box(metal, rim, x, 1.962, 0, 0.024, 0.191, 0.026);

        for (const s of [-1, 1]) {
            line(
                metal,
                iron,
                [
                    [x, 1.884, 0],
                    [x + s * 0.094, 1.964, 0],
                    [x + s * 0.071, 2.02, 0],
                    [x + s * 0.043, 1.988, 0],
                ],
                0.021,
            );
        }
    }

    level();
};

const buildWicket = builder => {
    const {box, metal, level, line, rod, letters, panel} = builder;
    box(metal, rim, 0, 0.958, 0, 1.098, 1.989, 0.123);
    box(metal, iron, 0, 0.972, 0.068, 1.022, 1.932, 0.062);

    for (const r of [0.226, 0.531]) {
        line(
            metal,
            rim,
            Array.from({length: 15}, (_, i) => [
                r * Math.cos((PI * i) / 14),
                1.947 + r * Math.sin((PI * i) / 14),
                0.036,
            ]),
            0.036,
        );
    }

    level(142);

    for (let i = 1; i < 6; i++) {
        const t = (PI * i) / 6;
        const at = r => [r * Math.cos(t), 1.947 + r * Math.sin(t), 0.036];
        rod(metal, iron, at(0.231), at(0.529), 0.027);
    }

    box(metal, 0xb6_93_5b, -0.388, 0.907, 0.131, 0.044, 0.243, 0.047);
    box(metal, 0x52_4f_4c, -0.72, 1.298, 0.263, 0.092, 0.171, 0.09);
    box(metal, 0xe0_e7_ee, 0, 1.333, 0.124, 0.597, 0.184, 0.023);
    box(metal, 0x22_44_87, 0, 1.333, 0.141, 0.574, 0.165, 0.016);
    panel(letters('ул. Школьная'), 0xee_ee_f1, -0.068, 1.333, 0.156, 0.396, 0.095);
    box(metal, 0xe0_e7_ee, 0.155, 1.333, 0.153, 0.009, 0.162, 0.006);
    panel(letters('8'), 0xee_ee_f1, 0.218, 1.333, 0.158, 0.172, 0.131);
    level();
};

export const buildBrickPiers = (builder, points) => {
    const [[x, z], [u, v]] = points;
    const span = Math.hypot(u - x, v - z);
    const wicket = 1.534;
    const step = (span - wicket) / 11;

    const place = (d, draw) => {
        const t = d / span;

        const p = x + (u - x) * t,
            q = z + (v - z) * t;

        builder.pose(p, builder.ground(p, q), q, Math.atan2(v - z, u - x) + PI, draw);
    };

    let d = 0;
    place(d, () => buildPier(builder));

    for (let i = 0; i < 12; i++) {
        const isWicket = i === 8;
        const length = isWicket ? wicket : step;

        place(d + length * 0.5, () =>
            isWicket ? buildWicket(builder) : buildPanel(builder, length - 0.397),
        );

        d += length;
        place(d, () => buildPier(builder));
    }
};
