import {BOGIE_OFFSET} from './specifications.js';

const iron = 0x34_3b_3e;
const brown = 0x40_36_33;
const base = 0x21_27_2a;
const steel = 0x63_6e_76;
const hub = 0x91_89_83;
const shade = 0x15_18_1c;
const ridge = 0x5b_57_54;
const insulator = 0x67_3f_37;
const ceramic = 0x86_60_56;

// one pair of frames spanning the four wheelsets, including the flange on the inner rail
export const buildTrainRunningGear = (builder, motor) => {
    const {box, rod, drum, level, matte: m} = builder;
    const r = motor ? 0.525 : 0.4785;
    const axle = motor ? 1.3 : 1.2;

    for (const z of [-BOGIE_OFFSET, BOGIE_OFFSET]) {
        box(m, base, 0, 0.707, z, 2.411, 0.518, 2 * axle + 1.056);
        box(m, iron, 0, 0.896, z, 2.207, 0.299, 2.301);
        level(287);

        for (const s of [-1, 1]) {
            const x = 1.201 * s;
            box(m, iron, x, 0.625, z, 0.246, 0.233, 2 * axle + 0.675);
            box(m, steel, x, 0.744, z, 0.283, 0.039, 2 * axle + 0.703);
            box(m, shade, x, 0.397, z, 0.302, 0.556, 0.687);
            box(m, ridge, x, 0.287, z, 0.483, 0.088, 0.969);

            for (const q of [-1, 1]) {
                const v = z + q * axle;
                rod(m, brown, [s * 0.694, r, v], [s * 0.843, r, v], 2 * r, 2 * r, 16);
                rod(m, iron, [s * 0.836, r, v], [s * 0.86, r, v], r * 1.52, r * 1.52, 12);
                rod(m, ridge, [0, r, v], [x, r, v], 0.274, 0.274, 8);
                box(m, iron, x, r + 0.05, v, 0.31, 0.422, 0.415);
                rod(m, steel, [x, r, v], [s * 1.41, r, v], 0.294, 0.294, 8);
            }
        }

        level(108);

        for (const s of [-1, 1]) {
            const x = 1.224 * s;

            for (const q of [-1, 1]) {
                const v = z + q * axle;

                rod(
                    m,
                    steel,
                    [s * 0.699, r, v],
                    [s * 0.729, r, v],
                    2 * r + 0.046,
                    2 * r + 0.046,
                    16,
                );

                rod(m, hub, [s * 1.408, r, v], [s * 1.436, r, v], 0.212, 0.212, 8);

                for (const u of [-1, 1]) {
                    const h = z + q * (axle + 0.366 * u);
                    box(m, iron, x, r + 0.087, h, 0.221, 0.332, 0.195);

                    for (let k = 0; k < 4; k++) {
                        drum(m, ridge, x, r - 0.034 + k * 0.092, h, 0.122, 0.043, 0.125, 7);
                    }
                }

                const t = z + q * 0.196;

                for (let k = 0; k < 4; k++) {
                    drum(m, ridge, x, 0.361 + k * 0.085, t, 0.209, 0.052, 0.214, 9);
                }

                rod(m, base, [x, 0.747, z + q * 0.612], [x, 0.343, z + q * 0.384], 0.088, 0.088, 7);

                rod(
                    m,
                    steel,
                    [s * 1.396, 0.832, z + q * 0.64],
                    [s * 1.396, 0.552, z + q * 0.488],
                    0.062,
                );

                box(m, iron, x, 0.937, z + q * 1.788, 0.146, 0.257, 0.153);
            }

            box(m, steel, x, 0.737, z, 0.413, 0.073, 0.937);
            box(m, iron, x, 0.841, z, 0.42, 0.167, 0.571);
        }

        level();
    }
};

export const buildTrainChassis = (builder, length, cab, iv) => {
    const {box, level, rod, matte: m} = builder;

    const a = length * 0.5 - 0.243;
    let b;

    if (cab) {
        b = iv ? -a + 3.777 : -a + 1.351;
    } else {
        b = -a;
    }

    const paint = iv ? 0x50_5c_67 : 0x47_4d_52;
    box(m, iron, 0, 1.08, (a + b) * 0.5, 2.917, 0.287, a - b);
    box(m, base, 0, 0.732, 0, 2.398, 0.711, 10.678);
    level(287);

    for (const s of [-1, 1]) {
        for (const [z, d] of [
            [-4.137, 2.139],
            [-2.038, 1.637],
            [1.566, 2.74],
            [4.09, 2.051],
        ]) {
            const x = s * 1.238;
            box(m, paint, x, 0.68, z, 0.58, 0.714, d);
            box(m, ridge, x, 0.333, z, 0.636, 0.066, d + 0.038);
            box(m, steel, x, 1.027, z, 0.612, 0.057, d + 0.046);
            const n = d > 2.66 ? 3 : 2;

            for (let j = 0; j < n; j++) {
                const v = z - d * 0.5 + (d * (j + 0.5)) / n;

                box(
                    m,
                    iv ? 0x61_72_7d : 0x53_5a_5f,
                    s * 1.535,
                    0.694,
                    v,
                    0.036,
                    0.543,
                    d / n - 0.059,
                );

                box(m, hub, s * 1.565, 0.826, v + 0.219, 0.043, 0.069, 0.083);

                if ((j + Math.floor(z)) % 2 === 0) {
                    box(m, base, s * 1.559, 0.606, v - 0.1, 0.036, 0.193, 0.424);
                }
            }
        }

        for (const y of [0.48, 0.861]) {
            rod(m, steel, [s * 1.231, y, -1.099], [s * 1.231, y, 0.082], 0.36, 0.36, 9);
        }

        level(108);

        for (const z of [-5.03, -3.23, -1.246, 0.401, 2.892, 4.987]) {
            box(m, iron, s * 1.576, 0.697, z, 0.039, 0.717, 0.06);
            box(m, iv ? 0x92_bc_d5 : 0xbc_bb_a7, s * 1.595, 0.864, z + 0.213, 0.011, 0.061, 0.161);
        }

        for (let i = 0; i < 6; i++) {
            box(m, shade, s * 1.566, 0.741, -3.85 + 0.087 * i, 0.034, 0.205, 0.048);
        }

        level(287);
    }

    level();
};

// weatherproof telescopic gaiters and jumpers leave room for the curve at the points
export const buildTrainLink = (builder, z, s, iv) => {
    const {matte: m, box, rod, level} = builder;
    const col = iv ? 0x59_63_70 : 0x47_49_4a;
    box(m, col, 0, 2.515, z - 0.067 * s, 3.124, 2.666, 0.168);
    box(m, shade, 0, 2.61, z + 0.178 * s, 1.713, 2.786, 0.387);
    box(m, base, 0, 1.064, z + 0.161 * s, 2.614, 0.25, 0.381);
    level(287);
    box(m, steel, 0, 2.616, z + s * 0.02, 1.876, 2.868, 0.075);

    for (let i = 0; i < 4; i++) {
        box(m, iron, 0, 2.616, z + s * (0.076 + i * 0.081), 1.767, 2.828, 0.037);
    }

    for (const x of [-1, 1]) {
        rod(m, shade, [x * 1.24, 2.985, z], [x * 1.205, 1.509, z + 0.276 * s], 0.065);
        rod(m, base, [x * 1.294, 1.801, z], [x * 1.15, 1.255, z + 0.302 * s], 0.084);
        box(m, ridge, x * 1.132, 3.013, z + 0.065 * s, 0.25, 0.293, 0.177);
    }

    level();
};

export const buildTrainAirConditioner = (builder, z, d, iv) => {
    const {box, drum, level, matte: m} = builder;
    const y = builder.model.roof;
    box(m, iv ? 0x53_5c_68 : 0x6a_68_67, 0, y + 0.105, z, 2.362, 0.347, d);
    level(287);
    box(m, steel, 0, y + 0.284, z, 2.307, 0.06, d - 0.093);

    for (const s of [-1, 1]) {
        const pos = z + s * d * 0.24;
        box(m, base, s * 1.18, y + 0.111, z, 0.023, 0.174, d * 0.744);
        drum(m, iron, 0, y + 0.341, pos, 0.582, 0.08, 0.56, 12);
        drum(m, base, 0, y + 0.392, pos, 0.512, 0.045, 0.505, 12);

        for (let k = 0; k < 6; k++) {
            box(m, ridge, 0, y + 0.422, pos, 1.017, 0.026, 0.041, (k * Math.PI) / 6);
        }
    }

    level();
};

// the two articulated designs meet the same overhead wire at 6.319 m above the ballast
export const buildPantograph = (builder, diamond) => {
    const {box, rod, drum, level, matte: m} = builder;
    const y = 4.642;
    const z = 6.112;
    const top = 6.144;
    const paint = diamond ? 0x44_39_38 : iron;
    box(m, iron, 0, 4.193, z, 2.163, 0.184, 3.057);
    box(m, steel, 0, y - 0.043, z, 1.719, 0.105, 2.319);

    for (const s of [-1, 1]) {
        for (const q of [-1, 1]) {
            const x = 0.744 * s;
            const k = z + q * 0.984;
            drum(m, insulator, x, 4.442, k, 0.105, 0.339, 0.087, 6);
            level(108);

            for (let i = 0; i < 4; i++) {
                drum(m, ceramic, x, 4.316 + 0.079 * i, k, 0.139, 0.043, 0.113, 8);
            }

            level();
        }

        const a = diamond ? -1 : 1;

        for (let j = a; j <= 1; j += 2) {
            const elbow = z + 1.931 * j;
            rod(m, paint, [s * 0.744, y, z + 0.237 * j], [s * 0.457, 5.331, elbow], 0.089);
            rod(m, paint, [s * 0.457, 5.331, elbow], [s * 0.619, 6.008, z - 0.054 * j], 0.072);
            level(287);
            rod(m, iron, [s * 0.374, 5.264, elbow - 0.124 * j], [s * 0.437, 5.916, z], 0.042);
            rod(m, iron, [-0.479, 5.331, elbow], [0.479, 5.331, elbow], 0.072);

            rod(
                m,
                steel,
                [s * 0.664, 4.691, z + 0.371 * j],
                [s * 0.27, 5.376, elbow - 0.183 * j],
                0.041,
            );

            level();
        }

        box(m, base, 0, top - 0.026, z + 0.195 * s, 2.032, 0.052, 0.073);
        box(m, ridge, s * 0.619, 6.038, z, 0.128, 0.097, 0.482);
        rod(m, paint, [-0.641, 6.009, z + 0.181 * s], [0.641, 6.009, z + 0.181 * s], 0.048);

        for (const q of [-1, 1]) {
            rod(
                m,
                base,
                [q * 0.997, top - 0.027, z + 0.195 * s],
                [q * 1.275, top - 0.245, z + 0.195 * s],
                0.052,
            );
        }
    }

    level(287);

    for (const x of [-0.54, 0.54]) {
        rod(m, ridge, [x, 4.693, z], [x - 0.06, 4.686, z - 2.116], 0.049);
    }

    level();
};
