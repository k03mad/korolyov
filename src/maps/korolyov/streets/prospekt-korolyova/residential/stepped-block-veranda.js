import {buildSeatedPedestrian} from '../../../../../traffic/pedestrians/simulation.js';

const {PI} = Math;
const dark = 0x29_30_2c;
const wood = 0xb0_8a_6b;
const linen = 0xe6_d7_b6;
const ivory = 0xef_e9_d4;
const bronze = 0x87_67_4c;
const center = 25.047;
const back = -11.617;
const width = 10.677;
const depth = 6.548;
const level = 0.347;

const curtain = (builder, x, z, w, s) => {
    const n = 14;
    const rows = [];

    for (let j = 0; j <= 8; j++) {
        const t = j / 8;
        const sx = t * 0.42 + Math.abs(0.28 - t);
        const row = [];

        for (let i = 0; i <= n; i++) {
            const u = i / n;
            const drape = 0.063 * Math.cos(u * 8 * PI + 0.416 * t);

            row.push([
                x + s * (0.135 + (sx * 0.71 + 0.181) * u) * w,
                1.311 + 1.484 * t - 0.059 * u * (1 - t),
                z + drape + 0.092 * t * u,
                u,
                t,
            ]);
        }

        rows.push(row);
    }

    builder.skin(builder.matte, linen, rows, s < 0);
    builder.box(builder.metal, 0x80_69_56, x + s * w * 0.236, 1.714, z, w * 0.272, 0.048, 0.193);
};

const lattice = (builder, w, n, gate = false) => {
    const {box, metal, matte} = builder;
    const step = w / n;
    box(matte, dark, 0, 0.137, 0.004, w, 0.345, 0.188);

    for (let j = 0; j <= n; j++) {
        const x = (j - n * 0.5) * step;
        box(metal, dark, x, 1.466, 0, 0.093, 2.911, 0.123);
        box(matte, linen, x, 0.621, 0.079, 0.102, 1.047, 0.062);

        if (j === n || (gate && j === 0)) {
            continue;
        }

        const mid = x + step * 0.5;
        box(matte, dark, mid, 0.637, 0.018, step, 0.994, 0.097);

        for (const y of [0.186, 0.933, 1.156]) {
            box(matte, ivory, mid, y, 0.109, step + 0.071, 0.091, 0.068);
        }

        for (const s of [-1, 1]) {
            builder.rod(
                matte,
                ivory,
                [x + 0.041, 0.573 - s * 0.33, 0.105],
                [x + step - 0.041, 0.573 + s * 0.33, 0.105],
                0.093,
                0.061,
            );
        }

        for (let i = -1; i <= 1; i++) {
            box(metal, linen, mid + step * 0.217 * i, 1.04, 0.101, 0.04, 0.217, 0.045);
        }
    }

    box(matte, linen, 0, 2.714, 0.01, w + 0.086, 0.354, 0.211);
    box(metal, bronze, 0, 2.519, 0.119, w + 0.117, 0.043, 0.044);

    for (let j = 0; j < n; j++) {
        if (!gate && j !== 0 && j !== n - 1) {
            continue;
        }

        const m = (j + 0.5 - n * 0.5) * step;
        builder.level(208);

        for (const s of [-1, 1]) {
            curtain(builder, m + s * step * 0.632, 0.02, step * 0.612, -s);
        }

        builder.level();
    }
};

const chair = (builder, x, z, a) => {
    const {box, matte, metal} = builder;

    builder.pose(x, 0, z, a, () => {
        box(matte, 0x62_4b_3e, 0, 0.446, 0, 0.518, 0.123, 0.493);

        for (const s of [-1, 1]) {
            for (const b of [-1, 1]) {
                box(metal, dark, s * 0.209, 0.237, b * 0.201, 0.045, 0.434, 0.049);
            }

            box(metal, dark, 0.21 * s, 0.683, 0.197, 0.041, 0.508, 0.049, -0.129);
        }

        for (let i = 0; i < 3; i++) {
            box(matte, wood, 0, 0.916 - i * 0.104, 0.246 - 0.016 * i, 0.501, 0.073, 0.054, -0.129);
        }
    });
};

const table = (builder, x, z, n) => {
    const {box, drum, matte, metal, w} = builder;
    const occupied = n === 0 || n === 2 || n === 5;

    for (const s of [-1, 1]) {
        const seat = x + s * 0.737;
        chair(builder, seat, z, s > 0 ? -PI * 0.5 : PI * 0.5);

        if (occupied || (n === 3 && s === 1)) {
            const [a, b] = builder.f.at(center + seat, back + z);

            buildSeatedPedestrian(
                w,
                a,
                b,
                builder.y + level + 0.568,
                builder.a - s * PI * 0.5,
                14_217 + n * 5 + s,
            );
        }
    }

    box(matte, wood, x, 0.783, z, 0.934, 0.103, 0.876);
    drum(metal, dark, x, 0.369, z, 0.051, 0.723, 0.049, 7);
    drum(metal, dark, x, 0.052, z, 0.281, 0.054, 0.172, 9);

    if (occupied) {
        for (const s of [-1, 1]) {
            drum(matte, ivory, x + s * 0.238, 0.851, z, 0.146, 0.041, 0.173, 14);
            drum(matte, 0xd5_84_42, x + s * 0.238, 0.877, z, 0.127, 0.012, 0.123, 11);
            drum(metal, 0x53_39_37, x + s * 0.277, 0.962, z + 0.305 * s, 0.07, 0.224, 0.066, 8);
        }
    }

    drum(matte, 0xe6_df_c9, x, 0.943, z - 0.251, 0.071, 0.223, 0.038, 7);

    for (const s of [-1, 1]) {
        builder.rod(
            matte,
            0x39_57_23,
            [x, 1.026, z - 0.251],
            [x + s * 0.083, 1.147, z - 0.243],
            0.015,
        );

        builder.orb(matte, 0xc8_35_35, x + s * 0.083, 1.163, z - 0.243, 0.072, 0.077, 0.064, 6);
    }

    const ceiling = 3.236;
    box(metal, dark, x, ceiling - 0.381, z, 0.028, 0.838, 0.029);
    drum(metal, bronze, x, 2.428, z, 0.255, 0.185, 0.126, 11);
    drum(builder.lamp, builder.light(0xff_cf_82), x, 2.319, z, 0.222, 0.074, 0.223, 12);
};

export const buildProspektCafeVeranda = builder => {
    const {box, matte, metal} = builder;
    builder.obstacle(center, back, width + 0.089, depth + 0.099, 3.737);

    builder.pose(center, level, back, 0, () => {
        box(builder.concrete, 0x3a_39_32, 0, -0.183, 0, width + 0.144, 0.339, depth + 0.148);
        box(matte, wood, 0, 0, 0, width, 0.074, depth);
        const tilt = 0.178;

        for (const s of [-1, 1]) {
            builder.pose(0, 0, s * depth * 0.5, s > 0 ? 0 : PI, () =>
                lattice(builder, width, 5, s > 0),
            );

            builder.pose(s * width * 0.5, 0, 0, -s * PI * 0.5, () => lattice(builder, depth, 3));

            box(
                builder.plaster,
                linen,
                0,
                3.111,
                s * depth * 0.25,
                width + 0.41,
                0.129,
                depth * 0.53,
                s * tilt,
            );

            box(matte, ivory, 0, 2.861, s * (depth * 0.5 + 0.011), width + 0.387, 0.085, 0.197);

            for (let j = -2; j <= 2; j++) {
                box(
                    matte,
                    ivory,
                    j * width * 0.2,
                    3.168,
                    s * depth * 0.25,
                    0.049,
                    0.05,
                    depth * 0.531,
                    s * tilt,
                );

                box(
                    metal,
                    dark,
                    j * width * 0.2,
                    3.019,
                    s * depth * 0.25,
                    0.066,
                    0.079,
                    depth * 0.52,
                    s * tilt,
                );
            }

            builder.pose(s * width * 0.5, 0, 0, -s * PI * 0.5, () => {
                for (const flip of [true, false]) {
                    builder.skin(
                        matte,
                        linen,
                        [
                            [
                                [-depth * 0.5 - 0.146, 2.807, 0],
                                [depth * 0.5 + 0.146, 2.807, 0],
                            ],
                            [
                                [0, 3.447, 0],
                                [0.001, 3.447, 0],
                            ],
                        ],
                        flip,
                    );
                }
            });
        }

        builder.level(193);

        for (const [i, x] of [-3.401, 0, 3.401].entries()) {
            table(builder, x, -1.685, i);
            table(builder, x, 1.146, i + 3);
        }

        builder.level();
    });
};
