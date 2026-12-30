const graphite = 0x43_4a_4c;
const cement = 0x96_94_8b;

// переход над улицей Ленина. Разный шаг вертикальных решёток открывает ферму в просветах
export const buildLeninaGalleryFootbridge = builder => {
    const {box, metal, matte, rod} = builder;
    const side = 3.817;
    const r = 23.516;
    const base = 5.841;
    const deck = x => base + 0.439 * (1 - (x * x) / (r * r));
    const roof = x => 11.317 + 1.926 * (1 - (x * x) / (r * r));

    for (const s of [-1, 1]) {
        const x = s * 18.007;

        for (const d of [-1, 1]) {
            rod(
                matte,
                cement,
                [x + 0.526 * s, -0.534, d * 2.35],
                [x, 4.76, d * 1.786],
                0.859,
                0.994,
                8,
            );

            rod(matte, cement, [x, 4.01, d * 1.87], [x, 5.854, d * 2.976], 1.308, 1.389);
        }

        box(matte, cement, x, 5.346, 0, 1.634, 1.066, 7.079);
        box(metal, graphite, x, 5.875, 0, 2.44, 0.478, side * 2 + 0.425);
    }

    for (let i = 0; i < 16; i++) {
        const l = r * (i / 8 - 1),
            u = l + r / 8,
            x = (l + u) * 0.5;

        rod(metal, 0x64_67_60, [l, deck(l), 0], [u, deck(u), 0], 0.367, side * 2 + 0.137);
        rod(metal, 0x76_80_7e, [l, roof(l), 0], [u, roof(u), 0], 0.214, side * 2 + 0.101);
        box(metal, graphite, l, deck(l) - 0.157, 0, 0.137, 0.279, side * 2 + 0.189);

        for (const d of [-1, 1]) {
            const z = side * d;
            const h = roof(l) - deck(l);
            box(metal, graphite, l, (roof(l) + deck(l)) * 0.5, z - 0.293 * d, 0.167, h, 0.198);

            rod(
                metal,
                0x44_59_57,
                [l, i % 2 ? roof(l) : deck(l), z - 0.309 * d],
                [u, i % 2 ? deck(u) : roof(u), z - 0.309 * d],
                0.168,
                0.171,
            );

            rod(metal, 0x60_88_79, [l, roof(l) + 0.48, z], [u, roof(u) + 0.48, z], 0.081, 0.084);
            rod(metal, 0x5c_78_6f, [l, roof(l) + 0.234, z], [u, roof(u) + 0.234, z], 0.046, 0.044);
            box(metal, 0x57_86_76, l, roof(l) + 0.213, z, 0.066, 0.562, 0.076);
            const n = [9, 6, 3, 7, 5, 10, 9, 4, 7, 9, 10, 4, 8, 7, 9, 5][i];
            const tint = [0x18_83_64, 0x22_7e_66, 0x10_87_5e, 0x1d_70_59, 0x2a_86_66][i % 5];

            for (let j = 0; j < n; j++) {
                const a = l + 0.083 + j * 0.243;

                box(
                    metal,
                    tint,
                    a,
                    (deck(a) + roof(a)) * 0.5 + 0.248,
                    z + 0.204 * d,
                    0.146,
                    roof(a) - deck(a) + 0.937,
                    0.311,
                    0.074,
                );
            }

            builder.level(479);

            for (let j = 0; j < 25; j++) {
                const t = (j + 0.5) / 25;

                rod(
                    metal,
                    0x72_83_76,
                    [l, deck(l) + t * h, z],
                    [u, deck(u) + t * (roof(u) - deck(u)), z],
                    0.092,
                    0.133,
                );
            }

            builder.level();
        }

        if (i % 2 === 1) {
            box(metal, 0x29_35_33, x, deck(x) - 0.236, 0, 0.377, 0.142, 1.782);

            box(
                builder.lamp,
                builder.light(0xff_ea_d0),
                x,
                deck(x) - 0.317,
                0,
                0.305,
                0.053,
                1.637,
            );
        }
    }
};
