const blue = 0x29_5a_7e;
const bright = 0x35_7e_c5;
const red = 0xc4_35_30;
const yellow = 0xf2_bc_36;
const wood = 0xb1_7b_51;
const jade = 0x32_84_51;
const sides = [-1, 1];

export const buildPlayHouse = (builder, raised) => {
    const {box, matte, metal} = builder;
    const base = raised ? 1.077 : 0.152;
    const roof = base + 1.436;
    box(matte, wood, 0, base - 0.073, 0, 1.534, 0.147, 1.433);

    for (const s of sides) {
        for (const t of sides) {
            box(
                matte,
                raised ? blue : wood,
                s * 0.687,
                roof * 0.5 - 0.078,
                t * 0.64,
                0.112,
                roof + 0.197,
                0.112,
            );
        }

        box(matte, raised ? bright : yellow, 0, base + 0.279, s * 0.642, 1.371, 0.556, 0.112);

        box(
            matte,
            raised ? red : jade,
            s * 0.451,
            roof + 0.282,
            0,
            1.121,
            0.118,
            1.866,
            0,
            0,
            -s * 0.542,
        );

        if (raised) {
            builder.rod(
                metal,
                yellow,
                [-0.692, base + 0.09, s * 0.379],
                [-1.631, 0, s * 0.379],
                0.079,
            );

            builder.rod(
                metal,
                red,
                [0.752, base + 0.152, s * 0.372],
                [2.43, 0.284, s * 0.372],
                0.146,
            );

            builder.rod(
                metal,
                yellow,
                [0.716, base + 0.668, s * 0.379],
                [0.991, base + 0.158, s * 0.379],
                0.069,
            );
        } else {
            for (const t of sides) {
                box(matte, yellow, t * 0.536, base + 0.891, s * 0.642, 0.31, 0.772, 0.112);
                box(matte, yellow, s * 0.694, base + 0.617, t * 0.489, 0.112, 1.244, 0.286);
            }

            box(matte, yellow, 0, roof - 0.079, s * 0.642, 1.417, 0.217, 0.112);
        }
    }

    if (raised) {
        for (let i = 0; i < 4; i++) {
            box(metal, wood, -0.803 - 0.217 * i, base - 0.16 - 0.239 * i, 0, 0.212, 0.118, 0.737);
        }

        box(matte, red, 1.58, 0.624, 0, 1.956, 0.081, 0.78, 0, 0, -0.492);
        box(matte, red, 2.411, 0.191, 0, 0.433, 0.056, 0.78);
    }
};

export const buildSandbox = builder => {
    const {matte, box} = builder;
    box(matte, 0xe3_c8_91, 0, 0.085, 0, 2.94, 0.253, 2.991);

    for (const s of sides) {
        box(matte, yellow, 0, 0.128, s * 1.491, 3.126, 0.429, 0.186);
        box(matte, red, s * 1.494, 0.128, 0, 0.163, 0.427, 2.938);
        box(matte, bright, s * 1.39, 0.328, 0, 0.339, 0.08, 3.092);
    }
};
