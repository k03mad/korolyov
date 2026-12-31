const cedar = 0x9d_56_3c;
const railTop = 0xae_61_48;
const oak = 0xa3_8b_72;
const grain = [0xb8_a4_8a, 0xac_97_7e, 0xb6_a1_89, 0xa9_94_7d, 0xaf_99_80];

// x follows the bank, positive z faces the water
export const buildTimberDeck = (builder, x, z, w, d, y = 0.242) => {
    const {box, matte, level} = builder;
    box(matte, oak, x, y - 0.153, z, w, 0.253, d);
    level(153);
    const rows = Math.ceil(d / 0.173);

    for (let i = 0; i < rows; i++) {
        const v = z + ((i + 0.5) / rows - 0.5) * d;
        box(matte, grain[i % grain.length], x, y - 0.026, v, w, 0.052, d / rows - 0.008);
    }

    const runs = Math.floor(w / 4.7);

    for (let j = 1; j <= runs; j++) {
        box(
            matte,
            0x71_62_51,
            x + w * (j / (runs + 1) - 0.5),
            y + 0.001,
            z,
            0.017,
            0.006,
            d - 0.017,
        );
    }

    level();
};

export const buildPicketRailing = (builder, x, z, u, v, y = 0.236) => {
    const {box, matte, level} = builder;
    const length = Math.hypot(u - x, v - z);

    if (length < 0.177) {
        return;
    }

    const n = Math.ceil(length / 2.751);

    builder.pose(x, y, z, Math.atan2(v - z, u - x), () => {
        for (let i = 0; i <= n; i++) {
            const along = (i * length) / n;
            box(matte, cedar, along, 0.468, 0, 0.143, 1.252, 0.144);
            box(matte, railTop, along, 1.103, 0, 0.152, 0.066, 0.153);
        }

        box(matte, railTop, length * 0.5, 0.985, 0, length, 0.1, 0.127);
        box(matte, cedar, length * 0.5, 0.121, 0, length, 0.088, 0.091);
        const slats = Math.max(2, Math.round(length / n / 0.197));
        level(183);

        for (let i = 0; i < n; i++) {
            for (let j = 1; j < slats; j++) {
                box(matte, cedar, ((i + j / slats) * length) / n, 0.56, 0, 0.084, 0.82, 0.07);
            }
        }

        level();
    });
};

export const buildWoodenPier = (builder, depth = 7.918, w = 2.491) => {
    const {box, matte} = builder;
    const half = w * 0.5;
    buildTimberDeck(builder, 0, depth * 0.5, w, depth);

    for (const s of [-1, 1]) {
        const x = s * (half - 0.082);
        buildPicketRailing(builder, x, 0, x, depth - 0.055);

        for (let j = 0; j < 4; j++) {
            box(matte, 0x6a_50_3a, x, -0.241, (0.14 + j * 0.28) * depth, 0.171, 0.799, 0.169);
        }
    }

    buildPicketRailing(builder, -half + 0.082, depth - 0.055, half - 0.082, depth - 0.055);
};

export const buildDuckHouse = builder => {
    const {box, matte, metal, drum, level} = builder;
    box(matte, 0x6f_4c_37, 0, 0.039, 0, 1.767, 0.193, 1.651);
    box(matte, 0x99_60_3b, 0, 0.564, -0.093, 0.985, 0.928, 0.938);
    box(matte, 0x2d_24_1d, 0, 0.477, 0.389, 0.491, 0.676, 0.033);

    for (const s of [-1, 1]) {
        box(metal, 0x74_3e_2c, s * 0.331, 1.103, -0.073, 0.777, 0.078, 1.233, 0, 0, -s * 0.491);
        box(matte, 0xaf_76_54, s * 0.175, 1.066, -0.084, 0.496, 0.222, 0.94, 0, 0, -s * 0.416);
    }

    box(matte, oak, 0, 0.057, 1.103, 0.603, 0.047, 0.786, 0, 0.213);
    level(127);

    for (let i = 0; i < 5; i++) {
        box(matte, 0x7d_5d_49, 0, 0.143 - i * 0.029, 0.848 + i * 0.137, 0.594, 0.038, 0.04);
    }

    for (const x of [-0.426, 0.426]) {
        drum(matte, 0x75_43_29, x, 0.593, 0.386, 0.031, 0.917, 0.033, 5);
    }

    level();
};
