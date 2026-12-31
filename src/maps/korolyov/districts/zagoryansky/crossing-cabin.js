import {wallFinish, buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

const blue = 0x23_54_a2,
    brick = 0xc8_64_42,
    dark = 0x60_4e_47,
    red = 0xc4_3b_2c,
    white = 0xe6_e4_da;

const stairRail = (builder, x, z0, y0, z1, y1) => {
    const {box, metal, rod} = builder;
    rod(metal, white, [x, y0 - 0.085, z0], [x, y1 - 0.085, z1], 0.102);

    for (let i = 0; i < 4; i++) {
        const t = i / 3;
        box(metal, white, x, y0 + (y1 - y0) * t + 0.464, z0 + (z1 - z0) * t, 0.048, 1.036, 0.048);
    }

    for (const dy of [0.484, 1.017]) {
        rod(metal, dy > 1 ? red : white, [x, y0 + dy, z0], [x, y1 + dy, z1], 0.036);
    }
};

const stair = builder => {
    const {box, metal} = builder;
    const run = 3.665;
    const lower = builder.ground(1.524, 10.216);
    const rise = 2.978 - lower;
    const high = 2.978;

    for (let k = 0; k < 2; k++) {
        const lo = high - (rise * k) / 2;
        const z = 4.819 + (run / 2 + 0.972) * k;
        box(metal, white, 1.524, lo - 0.083, z - 0.504, 1.276, 0.122, 1.037);

        for (let i = 1; i <= 8; i++) {
            box(
                metal,
                0xbf_b9_b1,
                1.524,
                lo - (rise * i) / 16 - 0.029,
                z + ((i - 0.5) * run) / 16,
                1.269,
                0.062,
                run / 16 + 0.019,
            );
        }

        for (const x of [0.903, 2.146]) {
            stairRail(builder, x, z - 1.024, lo, z, lo);
            stairRail(builder, x, z, lo, z + run / 2, lo - rise / 2);

            if (k) {
                box(metal, red, x, (lo + lower) * 0.5, z - 0.14, 0.091, lo - lower + 0.319, 0.091);
                box(metal, white, x, lo - 0.547, z - 0.14, 0.094, 1.033, 0.094);
            }
        }
    }
};

const watchWindow = (builder, x, y, z, width, height) => {
    const {box, metal, glass} = builder;
    box(metal, white, x, y, z, width + 0.125, height + 0.153, 0.097);
    box(glass, 0x40_52_5c, x, y, z + 0.066, width, height, 0.062);
    box(metal, white, x, y, z + 0.115, 0.045, height + 0.084, 0.044);
    box(metal, 0xb0_a7_94, x, y - height / 2 - 0.091, z, width + 0.236, 0.092, 0.249);
};

const balcony = (builder, w, d) => {
    const {drum, box, metal, rod, matte} = builder;
    const x = w / 2 - 0.186;
    drum(matte, brick, x, 2.663, 0, 1.966, 6.835, 1.965, 14);
    drum(metal, blue, x, 2.926, 0, 3.257, 0.238, 3.257, 16);
    drum(metal, blue, x, 6.088, 0, 2.572, 0.241, 2.572, 16);
    drum(metal, dark, x, 6.651, 0, 2.619, 0.992, 0.562, 16);

    for (let i = -2; i <= 2; i++) {
        builder.pose(x, 0, 0, -Math.PI / 2 + (i * Math.PI) / 7, () => {
            watchWindow(builder, 0, 4.817, 1.962, 0.751, 1.348);

            if (i % 2 === 0) {
                watchWindow(builder, 0, 1.687, 1.965, 0.373, 0.668);
            }
        });
    }

    const railing = (u, v, r, t) => {
        const n = Math.ceil(Math.hypot(u - r, v - t) / 0.529);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                white,
                u + ((r - u) * i) / n,
                3.521,
                v + ((t - v) * i) / n,
                0.036,
                1.049,
                0.036,
            );
        }

        for (const y of [3.163, 3.782, 4.064]) {
            rod(metal, y > 4 ? red : white, [u, y, v], [r, y, t], 0.033);
        }
    };

    for (let i = -4; i < 4; i++) {
        const pt = j => [
            x + 3.173 * Math.cos((j * Math.PI) / 8),
            3.173 * Math.sin((j * Math.PI) / 8),
        ];

        railing(...pt(i), ...pt(i + 1));
    }

    box(metal, blue, 1.682, 2.91, d / 2 + 0.453, 3.885, 0.192, 1.643);
    box(metal, blue, 4.089, 2.91, 0, 2.46, 0.193, d + 2.483);
    railing(5.283, 2.514, 5.283, 4.677);
    railing(5.283, 4.677, 2.214, 4.677);
    railing(5.283, -2.514, 5.283, -4.491);
    railing(5.283, -4.491, 3.71, -4.491);
    railing(3.71, -4.491, 3.71, -3.493);
};

export const buildCrossingCabin = (builder, b) => {
    const {box, matte, metal} = builder;

    const gap = b.l / 2;
    const half = b.w / 2;

    box(matte, brick, 0, 2.589, 0, b.w, 7.043, b.l);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, (i * Math.PI) / 2, () => {
            const z = i % 2 ? half : gap;

            buildElevation(builder, {
                x: 0,
                z: z + 0.021,
                w: i % 2 ? b.l : b.w,
                width: 0,
                height: 0,
                base: -1.196,
                h: 7.421,
                tile: wallFinish.brick,
                color: 0xdf_80_51,
            });

            if (!i) {
                watchWindow(builder, -1.546, 4.536, z + 0.118, 1.253, 1.51);
                watchWindow(builder, -1.623, 1.622, z + 0.102, 0.511, 0.697);
                box(metal, 0x5c_53_50, 1.523, 4.172, z + 0.091, 1.283, 2.403, 0.157);
                box(metal, white, 1.524, 4.157, z + 0.206, 1.113, 2.186, 0.081);
                watchWindow(builder, 2.569, 4.842, z + 0.126, 0.487, 1.023);
            } else if (i === 1) {
                box(metal, 0x63_69_6a, 0, 1.187, z + 0.123, 1.288, 2.389, 0.126);
            } else if (i === 2) {
                for (const x of [-2.149, 0, 2.149]) {
                    watchWindow(builder, x, 4.67, z + 0.158, 1.125, 1.387);
                }
            }

            box(metal, blue, 0, 6.156, z + 0.354, (i % 2 ? b.l : b.w) + 1.426, 0.228, 0.71);
        });
    }

    buildHippedRoof(builder, b.w + 0.692, b.l + 0.665, 6.411, {
        lift: 2.144,
        hip: 3.911,
        guards: false,
        tint: dark,
        flues: 0,
    });

    balcony(builder, b.w, b.l);
    stair(builder);
};
