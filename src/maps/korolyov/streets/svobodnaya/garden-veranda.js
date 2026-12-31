import {
    buildRoundLight,
    buildArchedCasement,
    buildBoarding,
    buildVerandaPanes,
} from './museum-details.js';

const dark = 0x51_3a_2f;
const cream = 0xee_e7_d6;
const teal = 0x35_74_55;

const door = (builder, w) => {
    const {box, matte} = builder;
    box(matte, cream, 0, 1.681, 0.053, w - 0.032, 2.18, 0.069);

    for (const s of [-1, 1]) {
        const mid = w * 0.232 * s;
        buildVerandaPanes(builder, mid, 0.089, w * 0.387, 1.341, 2.765, 1, 3);
        box(matte, 0xc0_b8_9f, mid, 0.946, 0.102, w * 0.379, 0.574, 0.056);
        box(matte, 0xe3_db_c6, mid, 0.949, 0.135, w * 0.34, 0.509, 0.026);
    }

    box(matte, 0x89_7e_68, 0, 1.661, 0.104, 0.018, 2.166, 0.022);
    box(matte, dark, -0.062, 1.31, 0.179, 0.042, 0.234, 0.065);
};

const transom = (builder, w) => {
    const {box, matte, skin} = builder;
    const r = w * 0.435;

    const arc = trim =>
        Array.from({length: 21}, (_, i) => {
            const a = (i * Math.PI) / 20;
            const u = -Math.cos(a);

            return [
                (r + trim) * Math.sign(u) * Math.sqrt(Math.abs(u)),
                3.094 + (0.267 + trim) * Math.sqrt(Math.sin(a)),
                0.121,
            ];
        });

    const pane = arc(0);
    skin(builder.glass, 0x45_54_4c, [pane.map(([x, , z]) => [x, 2.788, z]), pane]);
    skin(matte, cream, [arc(-0.006), arc(0.055)]);

    for (const s of [-1, 1]) {
        box(matte, cream, s * (r + 0.019), 2.939, 0.101, 0.071, 0.324, 0.088);
    }

    box(matte, cream, 0, 2.782, 0.119, 2 * r + 0.096, 0.076, 0.092);
};

const stair = builder => {
    const {box, matte} = builder;

    for (let i = 0; i < 5; i++) {
        const y = 0.624 - i * 0.132;
        box(matte, 0x62_3f_2c, 0, y - 0.116, 0.21 + i * 0.286, 1.573, 0.221, 0.309);
        box(matte, 0x8c_69_50, 0, y, 0.215 + i * 0.286, 1.591, 0.047, 0.324);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i <= 8; i++) {
            const mid = i === 0 || i === 8 ? 0.087 : 0.038;
            box(matte, dark, s * 0.795, 1.059 - i * 0.081, 0.079 + i * 0.188, mid, 0.917, mid);
        }

        for (const y of [0.484, 1.189]) {
            box(matte, dark, s * 0.795, y, 0.832, 0.078, 0.106, 1.731, 0, 0.397);
        }
    }
};

// nine faces carry the glazing, the fan of the balcony deck and the railing above
const bay = [
    [-1.794, 0],
    [-1.794, 0.786],
    [-1.737, 1.433],
    [-1.413, 2.069],
    [-0.718, 2.462],
    [0.718, 2.462],
    [1.413, 2.069],
    [1.737, 1.433],
    [1.794, 0.786],
    [1.794, 0],
];

export const buildGardenVeranda = builder => {
    const {box, matte, skin, pose} = builder;

    for (const [i, [x, z]] of bay.slice(1).entries()) {
        const [u, v] = bay[i];
        const w = Math.hypot(x - u, z - v);
        const mid = (x + u) * 0.5;
        const depth = (z + v) * 0.5;
        const y = 3.765;

        skin(matte, dark, [
            [
                [u, y, v],
                [x, y, z],
            ],
            [
                [0, y, 0],
                [0, y, 0],
            ],
        ]);

        pose(mid, 0, depth, Math.atan2(z - v, x - u), () => {
            box(matte, 0x79_59_48, 0, 0.041, 0, w + 0.013, 0.804, 0.165);
            box(matte, dark, 0, 1.923, -0.068, w + 0.065, 3.349, 0.119);
            box(matte, teal, 0, 3.629, -0.007, w + 0.106, 0.245, 0.215);
            box(matte, 0x77_78_6d, 0, 3.778, 0.015, w + 0.086, 0.065, 0.196);

            if (i === 4) {
                door(builder, w);
                stair(builder);
            } else {
                buildBoarding(builder, 0, 0.072, w, 0.394, 1.238, teal);
                buildVerandaPanes(builder, 0, 0.051, w - 0.076, 1.238, 2.751, 2, 3);
                box(matte, 0x45_65_49, 0, 0.423, 0.129, w + 0.064, 0.081, 0.171, 0, 0.156);
            }

            transom(builder, w);
            box(matte, dark, -w * 0.5, 2.417, 0.109, 0.068, 2.301, 0.095);
            box(matte, dark, 0, 4.611, 0, w + 0.069, 0.078, 0.079);
            box(matte, dark, 0, 3.87, 0, w + 0.063, 0.073, 0.067);
            const n = Math.max(2, Math.round(w / 0.145));

            for (let j = 0; j < n; j++) {
                box(
                    matte,
                    dark,
                    w * (j / n - 0.5),
                    4.21,
                    0,
                    j ? 0.038 : 0.078,
                    0.836,
                    j ? 0.048 : 0.078,
                );
            }
        });
    }

    for (const s of [-1, 1]) {
        buildArchedCasement(builder, s * 2.376, 0.173, 0.721, 1.258, 2.433);
        const x = s * 1.019;
        buildRoundLight(builder, x, 4.599, 0.071, 0.5, 0.526, 0.069);
        box(builder.glass, 0x45_54_48, x, 4.333, 0.086, 1, 0.537, 0.047);
        box(matte, cream, x, 4.086, 0.13, 1.136, 0.062, 0.052);

        for (const t of [-1, 1]) {
            box(matte, cream, x + t * 0.532, 4.337, 0.125, 0.069, 0.548, 0.041);
            box(matte, cream, x, 4.603, 0.144, 0.024, 1.332, 0.036, 0, 0, t * Math.PI * 0.25);
        }

        const ring = Array.from({length: 25}, (_, i) => [
            x + 0.363 * Math.cos((i * Math.PI) / 12),
            4.606 + 0.361 * Math.sin((i * Math.PI) / 12),
            0.139,
        ]);

        builder.line(matte, cream, ring, 0.022);
    }

    buildRoundLight(builder, 0, 5.344, 0.067, 0.391, 0.327, 0.045, 2);
    buildVerandaPanes(builder, 0, 0.113, 0.764, 3.839, 5.33, 2);
    builder.rod(builder.metal, 0xa6_a6_a0, [1.559, 0.361, 1.956], [1.559, 3.528, 1.956], 0.089);
    builder.rod(builder.metal, 0xa6_a6_a0, [1.559, 0.372, 1.956], [1.758, 0.152, 2.063], 0.092);
};
