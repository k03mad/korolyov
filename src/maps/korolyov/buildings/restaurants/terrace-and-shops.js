import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {memorialPlazaFrame} from '../../landmarks/site-frames.js';

const {PI} = Math;
const red = 0xbc_36_3e;
const sides = 0xb2_3b_45;
const black = 0x25_23_26;
const iron = 0x46_40_42;
const trim = 0x62_51_55;
const wall = 0xd6_d0_be;
const white = 0xe6_e1_d4;
const steel = 0x97_92_8a;

// single glazed bays share one room and a common back wall across several mullions
const broadGlass = (builder, x, z, w, id, upper = false, depth = 2.245) => {
    const {box, metal, matte, level} = builder;

    const bottom = upper ? 5.152 : 0.489,
        top = upper ? 8.413 : 4.29;

    const pitch = upper ? -0.403 : 0;
    const h = (top - bottom) / Math.cos(pitch);
    const y = (bottom + top) * 0.5;
    const inset = upper ? Math.sin(pitch) * h * 0.5 : 0;
    const n = Math.max(2, Math.round(w / (upper ? 1.782 : 1.602)));

    const frame = (col, u, v, nodeHeight, thick) => {
        box(
            metal,
            col,
            u,
            y + v * Math.cos(pitch),
            z + inset + v * Math.sin(pitch),
            thick,
            nodeHeight,
            0.131,
            0,
            pitch,
        );
    };

    buildShopInterior(
        builder,
        id,
        x,
        y,
        z + inset,
        w,
        h,
        0,
        pitch,
        depth,
        upper ? 0x9f_a7_ad : 0xc2_c3_c0,
    );

    for (let i = 0; i <= n; i++) {
        frame(black, x + (i / n - 0.5) * w, 0, h + 0.053, 0.084);
    }

    for (const v of [-h * 0.49, h * (upper ? -0.093 : 0.148), h * 0.49]) {
        box(
            metal,
            black,
            x,
            y + v * Math.cos(pitch),
            z + inset + v * Math.sin(pitch),
            w + 0.055,
            0.086,
            0.093,
            0,
            pitch,
        );
    }

    level(133);

    for (let i = 0; i < n; i++) {
        const u = x + ((i + 0.5) / n - 0.5) * w;
        const v = h * (upper ? 0.203 : -0.183);
        frame(iron, u, v, h * (upper ? 0.571 : 0.602), 0.031);

        if (!upper) {
            box(matte, 0x53_50_4b, u - 0.282, bottom + 0.067, z + 0.072, 0.19, 0.035, 0.025);
        }
    }

    level();
};

const door = (builder, x, y, z, light = true) => {
    const {box, metal, level, rod} = builder;
    const color = light ? white : 0x23_1e_21;

    for (const sign of [-1, 0, 1]) {
        box(metal, color, x + sign * 0.831, y + 1.116, z, 0.103, 2.266, 0.091);
    }

    for (const h of [0.134, 1.036, 2.226]) {
        box(metal, color, x, y + h, z, 1.688, h === 0.134 ? 0.207 : 0.086, 0.115);
    }

    for (const sign of [-1, 1]) {
        const u = x + sign * 0.129;
        rod(metal, steel, [u, y + 0.956, z + 0.104], [u, y + 1.316, z + 0.104], 0.037, 0.037, 6);
        level(139);
        box(metal, steel, u, y + 1.01, z + 0.063, 0.044, 0.035, 0.093);
        box(metal, steel, u, y + 1.27, z + 0.063, 0.044, 0.035, 0.093);
        level();
    }
};

// folded red fascia with independent return faces above the two entrances
const awning = (builder, points, h) => {
    const {box, metal, matte, lamp, light, level} = builder;

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i],
            a = Math.atan2(v - z, u - x);

        const length = Math.hypot(u - x, v - z);

        builder.pose((u + x) * 0.5, h, (v + z) * 0.5, a, () => {
            box(metal, i % 2 ? red : sides, 0, 0.409, 0, length + 0.058, 0.994, 0.127);
            box(metal, trim, 0, -0.093, -0.035, length + 0.059, 0.063, 0.149);
            box(matte, wall, 0, -0.062, -0.248, Math.max(0.093, length - 0.285), 0.081, 0.339);
            level(191);
            const n = Math.ceil(length / 2.187);

            for (let j = 1; j < n; j++) {
                const d = length * (j / n - 0.5);
                box(matte, 0x76_21_2b, d, 0.413, 0.062, 0.015, 0.983, 0.016);

                if (j % 2) {
                    box(lamp, light(0xff_db_aa, 0.832), d, -0.118, -0.238, 0.197, 0.032, 0.127);
                }
            }

            level();
        });
    }
};

// the service side has sheet cladding, a lean-to over each door and roof exhausts
const service = (builder, x, z, a, width, height, entry = 0) => {
    const {box, metal, matte, level, line} = builder;

    builder.pose(x, 0, z, a, () => {
        box(matte, wall, 0, height * 0.5 - 0.129, -0.014, width, height + 0.462, 0.143);
        box(matte, trim, 0, height - 0.566, 0.022, width + 0.053, 1.191, 0.185);
        box(metal, steel, 0, height + 0.012, 0.021, width + 0.106, 0.067, 0.213);

        if (entry) {
            const u = entry === 1 ? 0 : -width * 0.18;
            box(metal, 0x48_39_39, u, 1.478, 0.102, 1.43, 2.423, 0.105);
            box(metal, iron, u, 2.988, 0.636, 3.019, 0.105, 1.368, 0, 0.084);
            box(matte, sides, u, 2.987, 1.294, 3.054, 0.369, 0.136);

            for (const s of [-1, 1]) {
                box(metal, black, u + 1.423 * s, 1.434, 1.191, 0.071, 3.177, 0.075);
            }
        }

        level(225);
        const bays = Math.round(width / 1.82);

        for (let i = 1; i < bays; i++) {
            box(
                metal,
                0x88_7f_73,
                width * (i / bays - 0.5),
                height * 0.5,
                0.061,
                0.018,
                height,
                0.04,
            );
        }

        for (let i = 1; i < height - 1.42; i += 1.638) {
            box(matte, 0x94_8a_7c, 0, i, 0.067, width, 0.017, 0.024);
        }

        const count = Math.floor(width / 4.873);

        for (let i = 0; i < count; i++) {
            const u = width * ((i + 0.5) / count - 0.5);
            const y = height - 2.117 - (i % 2) * 0.511;
            box(metal, 0xb7_b5_af, u, y, 0.307, 0.973, 0.681, 0.488);
            box(matte, 0x55_55_53, u + 0.133, y, 0.558, 0.606, 0.572, 0.043);

            for (let k = 0; k < 8; k++) {
                box(metal, 0x98_98_9a, u + 0.133, y + 0.066 * (k - 3.5), 0.591, 0.56, 0.019, 0.016);
            }

            box(metal, trim, u, y + 0.49, 0.362, 1.164, 0.06, 0.829, 0, 0.176);

            line(
                metal,
                0x8c_8a_83,
                [
                    [u + 0.452, y, 0.196],
                    [u + 0.792, y - 0.219, 0.196],
                    [u + 0.792, y - 1.015, 0.204],
                    [u + 0.953, y - 1.202, 0.059],
                ],
                0.046,
            );

            const side = u - 1.226;

            line(
                metal,
                steel,
                [
                    [side, 3.72, 0.082],
                    [side, 3.907, 0.273],
                    [side, height - 1.471, 0.273],
                    [side, height - 1.303, 0.081],
                ],
                0.171,
                0.17,
                8,
            );

            for (let j = 0; j < 3; j++) {
                box(
                    metal,
                    iron,
                    side,
                    3.952 + j * (height - 5.363) * 0.44,
                    0.252,
                    0.204,
                    0.054,
                    0.218,
                );
            }
        }

        level();
    });
};

const terrace = builder => {
    const {box, metal, matte, rod, level} = builder;

    // parapet and the staggered rooftop of the former restaurant
    for (const [x, z, width, depth] of [
        [11.152, 7.531, 28.063, 11.284],
        [7.464, -1.052, 20.584, 6.437],
        [3.734, -8.836, 14.48, 9.51],
    ]) {
        box(matte, iron, x, 8.314, z, width, 0.415, depth);
    }

    for (const [x, z, width, depth] of [
        [3.5, 6.717, 5.02, 4.355],
        [15.18, 5.091, 6.046, 4.698],
        [7.44, -4.17, 4.334, 3.46],
    ]) {
        box(matte, 0x32_51_55, x, 8.946, z, width, 0.911, depth);
        box(metal, trim, x, 9.352, z, width + 0.082, 0.104, depth + 0.091);
    }

    for (const [x, z, width, a] of [
        [11.1, 11.926, 27.775, 0],
        [-1.458, 0, 23.93, PI * 0.5],
        [24.76, 6.658, 11.094, PI * 0.5],
    ]) {
        builder.pose(x, 0, z, a, () => {
            for (let i = 0; i <= 10; i++) {
                box(metal, iron, width * (i / 10 - 0.5), 9.163, 0, 0.054, 1.439, 0.064);
            }

            for (const h of [8.98, 9.793]) {
                box(metal, iron, 0, h, 0, width + 0.067, 0.052, 0.065);
            }
        });
    }

    builder.pose(21.86, 8.576, 8.918, 0, () => {
        for (const s of [-1, 1]) {
            for (const d of [-1, 1]) {
                box(metal, black, s * 2.131, 1.422, d * 2.313, 0.102, 2.926, 0.103);
            }
        }

        box(metal, iron, 0, 2.846, 0, 4.678, 0.14, 4.897);
        box(matte, black, 0, 2.068, 1.618, 4.29, 1.486, 0.165);
        box(metal, black, -1.921, 3.139, 1.376, 0.093, 6.548, 0.094);

        for (const h of [0.367, 1.416, 2.289]) {
            for (const s of [-1, 1]) {
                box(metal, iron, s * 2.131, h, 0, 0.053, 0.047, 4.658);
            }
        }

        for (const h of [0.367, 1.416]) {
            box(metal, iron, 0, h, 2.314, 4.321, 0.037, 0.049);
        }
    });

    level(234);

    for (let i = 0; i < 8; i++) {
        const x = 18.896 - i * 0.827;
        rod(metal, black, [x, 8.576, 11.082], [x, 9.591, 10.223], 0.041);
    }

    level();
};

const south = builder => {
    const {box, metal, matte, level} = builder;

    builder.pose(11.078, 0, 13.409, 0.018, () => {
        box(builder.granite, 0xb5_a4_92, 0, 0.146, 0, 28.271, 0.713, 0.152);

        for (const [x, width, id] of [
            [-9.611, 8.91, 7],
            [0, 10.308, 0],
            [8.254, 6.213, 1],
        ]) {
            broadGlass(builder, x, 0.083, width, id);
        }

        box(matte, white, 12.738, 2.381, 0.049, 2.787, 3.854, 0.097);

        for (const h of [1.587, 2.926]) {
            box(metal, black, 12.743, h, 0.129, 2.779, 0.082, 0.086);
        }

        for (const x of [11.342, 12.732, 14.116]) {
            box(metal, black, x, 2.422, 0.129, 0.082, 3.758, 0.082);
        }

        door(builder, -0.037, 0.474, 0.238);
        door(builder, 8.161, 0.474, 0.244, false);

        awning(
            builder,
            [
                [-14.211, 0.926],
                [-7.842, 0.926],
                [-6.976, 1.701],
                [4.471, 1.701],
                [5.342, 0.955],
                [6.353, 0.955],
                [7.005, 1.687],
                [9.441, 1.687],
                [10.113, 0.926],
                [14.165, 0.926],
            ],
            4.29,
        );

        box(matte, wall, 0, 4.314, 0.392, 28.297, 0.213, 1.272);
        box(matte, trim, 0, 4.772, 0.136, 28.199, 0.845, 1.146);

        for (const [x, w] of [
            [-1.189, 12.266],
            [8.227, 3.389],
        ]) {
            box(matte, wall, x, 4.259, 1.122, w, 0.163, 0.807);
        }

        box(matte, trim, 0, 5.049, 0.417, 28.306, 0.118, 1.371);
        broadGlass(builder, -9.613, 1.012, 8.908, 7, true);
        broadGlass(builder, 0.359, 1.012, 11.126, 0, true);
        broadGlass(builder, 10.01, 1.012, 8.168, 0, true);
        box(metal, trim, 0, 8.426, -0.403, 28.318, 0.165, 0.197);
        box(metal, iron, 9.629, 8.402, -0.302, 7.963, 0.636, 0.105);

        builder.panel(
            builder.letters('GARDEN LOUNGE'),
            0xff_fb_ec,
            9.582,
            8.437,
            -0.234,
            7.341,
            0.502,
        );

        level(213);

        for (const u of [-1.631, 1.623]) {
            builder.drum(matte, iron, u, 0.728, 0.991, 0.196, 0.653, 0.267, 10);
            builder.drum(matte, black, u, 1.052, 0.991, 0.235, 0.073, 0.241, 10);
        }

        level();
    });
};

const wings = builder => {
    const {box, metal, matte, level} = builder;
    // a shallow row of single-storey premises on the path side
    const top = iron;
    box(matte, top, -14.042, 4.413, -7.594, 22.657, 0.285, 12.765);

    builder.pose(-14.163, 0, -1.069, 0, () => {
        box(builder.granite, 0x81_6c_56, 0, 0.044, 0, 22.247, 0.817, 0.187);

        for (let i = 0; i < 3; i++) {
            broadGlass(builder, 7.36 * (i - 1), 0.072, 7.354, [0, 4, 0][i], false, 1.714);
        }

        awning(
            builder,
            [
                [-11.471, 0.781],
                [-4.738, 0.781],
                [-4.027, 1.303],
                [3.911, 1.303],
                [4.669, 0.781],
                [11.177, 0.781],
            ],
            4.29,
        );

        door(builder, 0, 0.412, 0.194, false);
        box(matte, trim, 0, 4.896, -1.832, 22.47, 0.621, 4.619);
        box(matte, wall, 0, 4.277, 0.174, 22.46, 0.232, 1.111);
        const awningTop = 0x5d_36_33;
        box(metal, awningTop, 0, 5.618, -2.66, 22.523, 0.174, 7.049, 0, 0.151);
        box(metal, awningTop, 0, 5.624, -9.443, 22.52, 0.164, 6.826, 0, -0.153);
        level(284);

        for (let i = 0; i < 14; i++) {
            const u = (i - 6.5) * 1.681;
            box(metal, 0x9a_8b_81, u, 5.694, -2.667, 0.046, 0.069, 7.021, 0, 0.151);
        }

        level();
    });

    builder.pose(-25.214, 0, -7.453, PI * 0.5, () => {
        box(builder.granite, 0x64_56_49, 0, 0.036, 0, 12.689, 0.834, 0.196);
        broadGlass(builder, 0, 0.118, 12.632, 0);

        awning(
            builder,
            [
                [-6.631, 0.659],
                [-1.983, 0.659],
                [0, 1.439],
                [2.021, 0.659],
                [7.271, 0.659],
            ],
            4.29,
        );

        builder.skin(matte, 0x70_40_33, [
            [
                [-6.343, 4.314, 0.127],
                [0, 4.314, 0.127],
                [6.343, 4.314, 0.127],
            ],
            [
                [-6.343, 5.021, 0.127],
                [0, 6.212, 0.127],
                [6.343, 5.021, 0.127],
            ],
        ]);

        box(matte, wall, 0, 4.277, 0.194, 12.67, 0.232, 1.082);
    });

    builder.pose(-3.113, 0, 6.107, PI * 0.5, () => {
        box(builder.granite, 0xaa_95_75, 0, 0.062, 0, 14.602, 0.769, 0.147);

        for (const s of [-1, 1]) {
            broadGlass(builder, s * 3.658, 0.105, 7.306, s < 0 ? 4 : 0);
            broadGlass(builder, s * 3.668, 0.91, 7.324, 0, true);
        }

        box(matte, wall, 0, 4.53, 0.168, 14.788, 0.656, 1.023);
        box(metal, trim, 0, 8.483, -0.373, 14.932, 0.22, 0.141);

        awning(
            builder,
            [
                [-7.38, 0.815],
                [-3.97, 0.815],
                [-2.694, 1.746],
                [2.221, 1.746],
                [3.634, 0.815],
                [8.069, 0.815],
            ],
            4.29,
        );

        door(builder, 0.038, 0.413, 0.18);

        for (const u of [-1.25, 1.25]) {
            builder.drum(matte, iron, u, 0.762, 0.661, 0.19, 0.562, 0.258, 10);
        }

        // fascia and soffit close the rim between the two floors
        box(matte, trim, 0, 4.997, 0.236, 14.797, 0.329, 1.47);
    });

    // close the returns beside the inclined upper panes
    for (const [x, z, u, v, y] of [
        [25.169, 14.717, 25.165, 13.119, 0],
        [-4.053, -1.212, -2.507, -1.217, 0],
    ]) {
        builder.skin(matte, wall, [
            [
                [x, y + 5.059, z],
                [u, y + 5.041, v],
            ],
            [
                [u, y + 8.355, v],
                [u, y + 8.476, v],
            ],
        ]);

        builder.rod(metal, iron, [x, 5.092, z], [u, 8.48, v], 0.113);
    }

    builder.skin(builder.glass, 0x24_3b_51, [
        [
            [-4.028, 5.09, 13.386],
            [-2.975, 5.09, 14.186],
        ],
        [
            [-2.707, 8.46, 13.46],
            [-2.519, 8.46, 12.775],
        ],
    ]);

    box(matte, black, -3.123, 2.326, 13.112, 0.324, 4.248, 0.537);
    box(matte, black, -3.024, 2.319, -1.006, 0.399, 4.327, 0.71);
    box(matte, red, -3.458, 4.687, 13.98, 1.331, 0.987, 0.128, 0.64);
    box(matte, wall, -3.494, 4.29, 13.59, 1.034, 0.201, 1.045);
    box(matte, trim, -2.638, 8.373, 12.864, 0.523, 0.237, 1.13);
    box(matte, iron, -11.231, 4.676, -4.221, 14.985, 0.631, 3.975);
    service(builder, 25.203, 7.667, -PI * 0.5 - 0.028, 12.418, 8.569, 2);
    service(builder, 17.834, -1.446, -PI * 0.5 + 0.027, 5.837, 8.59);
    service(builder, 11.081, -9.117, -PI * 0.5 - 0.017, 9.309, 8.567, 1);
    service(builder, 21.387, 1.401, PI - 0.003, 7.344, 8.586);
    service(builder, 14.38, -4.413, PI + 0.016, 6.804, 8.59);
    service(builder, 3.98, -13.761, PI, 14.113, 8.55, 0);
    service(builder, -14.127, -13.767, PI, 22.231, 5.206, 1);
    service(builder, -3.123, -7.376, PI * 0.5, 12.801, 8.564);
};

const apron = builder => {
    const {box, matte, metal, level, ground} = builder;
    const paving = builder.concrete;
    const col = 0xb8_ac_9b;

    const strip = (u1, v1, u2, v2, height = 0) => {
        const len = Math.hypot(u2 - u1, v2 - v1),
            n = Math.max(1, Math.ceil(len / 3.711));

        const a = Math.atan2(v2 - v1, u2 - u1);

        for (let i = 0; i < n; i++) {
            const u = u1 + ((u2 - u1) * (i + 0.5)) / n,
                v = v1 + ((v2 - v1) * (i + 0.5)) / n;

            const w = len / n;
            const h = ground(u, v) + height;
            box(paving, col, u, h - 0.074, v, w + 0.02, 0.283, 2.569, a);

            box(
                matte,
                wall,
                u - 1.277 * Math.sin(a),
                h + 0.044,
                v + 1.277 * Math.cos(a),
                w + 0.021,
                0.119,
                0.133,
                a,
            );
        }
    };

    strip(-26, 0.918, -3.607, 0.884, 0.091);

    // the shop apron ends exactly at the segregated footway
    for (let i = 0; i < 7; i++) {
        const v = 6.294 - (i + 0.5) * 2.613;
        const u = -26.92 - (v + 1) * 0.017;
        box(paving, col, u, ground(u, v) - 0.173, v, 1.467, 0.239, 2.626, -0.017);
    }

    strip(-4.382, 2.437, -4.237, 13.053, 0.091);
    strip(-4.273, 14.748, 25.332, 15.137, 0.083);
    strip(-14.13, 0.561, -14.089, 12.853);

    for (const [x, y, z] of [
        [11.017, 0.521, 13.932],
        [19.17, 0.529, 14.141],
        [-14.167, 0.413, -0.69],
    ]) {
        box(builder.granite, 0xbf_b1_a2, x, y - 0.218, z, 2.86, 0.236, 1.723);
        box(builder.granite, 0xc3_b7_a5, x, y - 0.049, z - 0.166, 2.74, 0.146, 1.236);
    }

    for (let i = 0; i < 2; i++) {
        box(
            builder.granite,
            0xcd_ba_a9,
            -3.907 + i * 0.188,
            0.172 + i * 0.16,
            6.121,
            1.731,
            0.182,
            2.58 - i * 0.23,
        );
    }

    level(235);

    for (const [x, z, len] of [
        [26.873, -3.51, 7.193],
        [29.901, 0.137, 0.984],
    ]) {
        for (let i = 0; i < 3; i++) {
            box(metal, black, x, i * 0.729 + 0.431, z, 0.077, 0.072, len);
        }

        for (let i = 0; i <= Math.ceil(len / 0.147); i++) {
            const h = i % 5 ? 1.82 : 2.021;

            box(
                metal,
                iron,
                x,
                h * 0.5 + 0.139,
                z + (i / Math.ceil(len / 0.147) - 0.5) * len,
                0.03,
                h,
                0.033,
            );
        }
    }

    level();
};

export const registerTerraceRestaurant = site => {
    site(
        memorialPlazaFrame,
        p => {
            south(p);
            wings(p);
            terrace(p);
            apron(p);
        },
        786,
    );
};
