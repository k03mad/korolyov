const iron = 0x34_30_32;
const steel = 0xa9_ad_a9;
const grey = 0x6a_6b_69;
const oak = 0xa5_66_36;
const cedar = 0x77_40_20;
const edge = 0xcc_90_4c;

const {PI} = Math,
    half = PI * 0.5;

// free-standing play towers joined by a slatted bridge and two slides
export const buildTimberSlides = builder => {
    const {box, rod, line, metal, matte, level} = builder;

    for (const s of [-1, 1]) {
        const x = s * 1.873;

        for (const dir of [-1, 1]) {
            for (const end of [-1, 1]) {
                const u = x + dir * 0.705,
                    z = end * 0.697;

                const top = 2.941 + 0.32 * end * s;
                box(matte, cedar, u, top * 0.5 - 0.041, z, 0.136, top + 0.148, 0.14);
                box(metal, iron, u, 0.084, z, 0.183, 0.243, 0.188);
            }
        }

        const tall = s > 0;
        const base = tall ? 1.311 : 1.034;
        box(matte, oak, x, base - 0.046, 0, 1.553, 0.189, 1.531);
        const roof = tall ? 3.293 : 2.948;

        for (const d of [-1, 1]) {
            box(matte, oak, x + d * 0.722, roof, 0, 0.13, 0.144, 1.998, 0, -s * 0.411);
            box(matte, edge, x + d * 0.714, base + 0.443, 0, 0.123, 0.14, 1.388);
            box(matte, cedar, x + d * 0.715, base + 0.874, 0, 0.12, 0.124, 1.458);
        }

        box(matte, oak, x, roof, 0, 1.842, 0.135, 2.104, 0, -s * 0.412);
        level(187);

        for (let j = 0; j < 14; j++) {
            const v = (j - 6.5) * 0.136;

            box(
                matte,
                j % 2 ? edge : oak,
                x,
                roof + 0.072 + v * s * 0.433,
                v,
                1.878,
                0.033,
                0.108,
                0,
                -s * 0.414,
            );
        }

        const z = s * 0.786;
        const u = x + s * 2.703;

        const ramp = [
            [x + s * 0.611, base, 0.043],
            [x + s * 0.994, base - 0.113, 0.048],
            [x + s * 2.771, 0.335, 0.043],
            [x + s * 3.171, 0.271, 0.034],
        ];

        line(metal, steel, ramp, 0.084, 0.524);

        for (const d of [-1, 1]) {
            const rim = ramp.map(([a, b, c]) => [a, b + 0.092, c + d * 0.338]);
            line(metal, grey, rim, 0.176, 0.059);
            rod(metal, grey, [u, 0.021, d * 0.201], [u, 0.291, d * 0.201], 0.053);

            rod(
                matte,
                oak,
                [x + d * 0.446, base, z * 0.777],
                [x + d * 0.446, 0.117, z * 2.197],
                0.087,
            );
        }

        for (let j = 0; j < 6; j++) {
            const y = base - ((base - 0.117) * (j + 0.5)) / 6;
            box(matte, oak, x, y, z * (0.777 + (1.42 * (j + 0.5)) / 6), 0.998, 0.064, 0.224);
        }

        level();
    }

    for (const s of [-1, 1]) {
        const v = s * 0.534;

        for (const y of [1.029, 1.842]) {
            rod(matte, cedar, [-1.171, y, v], [1.171, y + 0.278, v], 0.092);
        }

        for (let i = 0; i < 12; i++) {
            const x = -1.071 + 0.192 * i;
            box(matte, oak, x, 1.551 + x * 0.12, v, 0.063, 0.789, 0.068);
        }
    }

    box(matte, edge, 0, 1.087, 0, 2.249, 0.097, 1.147, 0, 0, 0.119);
};

// the badminton lines remain visible on the green rubber surface
export const buildShuttleCourt = (builder, width = 6.1, length = 13.4) => {
    const {box, matte, metal, level} = builder;
    const w = width * 0.5;
    const d = length * 0.5;
    const b = w + 1.051;
    const r = d + 1.229;
    const paint = 0xed_ee_e2;
    box(builder.concrete, iron, 0, -0.071, 0, b * 2 + 0.334, 0.412, r * 2 + 0.313);
    box(builder.gravel, 0x5f_91_42, 0, 0.138, 0, 2 * b, 0.061, 2 * r);
    level(279);

    for (const s of [-1, 1]) {
        for (const x of [w, w - 0.489]) {
            box(matte, paint, s * x, 0.174, 0, 0.066, 0.021, length);
        }

        for (const z of [1.976, d - 0.804, d]) {
            box(matte, paint, 0, 0.174, s * z, width, 0.022, 0.064);
        }

        box(matte, paint, 0, 0.177, s * (d + 1.976) * 0.5, 0.058, 0.021, d - 1.976);
        box(metal, iron, w * s, 0.912, 0, 0.081, 1.793, 0.08);
    }

    box(matte, paint, 0, 1.693, 0, width, 0.043, 0.039);
    box(metal, iron, 0, 1.327, 0, width, 0.719, 0.023);

    const surround = (len, cut) => {
        const n = Math.max(Math.round(len / 2.132), 1);

        for (let j = 0; j < n; j++) {
            const x = len * ((j + 0.5) / n - 0.5);
            const g = len / n;
            box(metal, iron, x - g * 0.5, 1.411, 0, 0.081, 2.937, 0.092);

            if (cut && j === n - 2) {
                continue;
            }

            for (const y of [0.371, 1.423, 2.816]) {
                box(metal, iron, x, y, 0, g, 0.053, 0.058);
            }

            level(161);

            for (let i = 0; i < 10; i++) {
                box(metal, iron, x + g * ((i + 0.5) / 10 - 0.5), 1.495, 0, 0.013, 2.656, 0.018);
            }

            for (let i = 0; i < 11; i++) {
                box(metal, iron, x, 0.23 + i * 0.229, 0, g, 0.013, 0.017);
            }

            level(279);
        }
    };

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * r, s > 0 ? 0 : PI, () => surround(b * 2, false));
        builder.pose(s * b, 0, 0, -s * half, () => surround(r * 2, s > 0));
    }

    level();
};
