// восточный фасад с шестиколонным портиком выходит на улицу Дзержинского
const {PI} = Math,
    half = PI * 0.5;

const lemon = 0xff_e4_91;
const butter = 0xff_ec_b0;
const linen = 0xff_f6_df;
const cream = 0xff_f2_d2;
const tin = 0x57_59_5b;
const iron = 0x36_34_3b;
const oak = 0x30_2a_2c;
const pale = 0xac_a8_a0;

const arch = (builder, x, y, z, r, trim, colour, material = builder.porcelain) => {
    for (let i = 0; i < 16; i++) {
        const at = localIndex => [
            x + Math.cos((localIndex * PI) / 16) * r,
            y + Math.sin((localIndex * PI) / 16) * r,
            z,
        ];

        builder.rod(material, colour, at(i), at(i + 1), trim, trim * 1.126);
    }
};

const sash = (builder, x, y, z, w, h, top, n) => {
    const {box, metal, matte} = builder;
    const pane = builder.glass;
    const color = 0x30_43_53;
    const mid = y + 0.5 * h;
    box(matte, 0x64_55_42, x, mid, z, w + 0.217, h + 0.254, 0.081);
    box(pane, color, x, mid, z + 0.049, w, h, 0.066);

    if (top) {
        // отдельные стекла по кривой арки
        const radius = w * 0.501;

        for (let i = 0; i < 12; i++) {
            const u = (i + 0.5) / 6 - 1,
                v = Math.sqrt(1 - u * u) * radius;

            box(pane, color, x + u * radius, y + h + v * 0.5, z + 0.048, w / 12 + 0.018, v, 0.06);
        }

        arch(builder, x, y + h, z + 0.123, radius, 0.14, oak, builder.metal);

        for (let i = 1; i < 4; i++) {
            const u = (i - 2) * 0.5,
                v = Math.sqrt(1 - u * u);

            box(
                metal,
                oak,
                x + u * radius,
                y + h + v * radius * 0.5,
                z + 0.134,
                0.067,
                v * radius,
                0.086,
            );
        }

        box(metal, oak, x, y + h + 0.601, z + 0.151, w * 0.903, 0.076, 0.086);
    }

    for (const s of [-1, 1]) {
        box(
            builder.porcelain,
            lemon,
            x + s * (w * 0.5 + 0.113),
            mid,
            z + 0.041,
            0.135,
            h + 0.346,
            0.185,
        );
    }

    for (let j = 0; j <= n; j++) {
        box(
            metal,
            oak,
            x + w * (j / n - 0.5),
            mid,
            z + 0.127,
            j % n ? 0.068 : 0.104,
            h + 0.084,
            0.112,
        );
    }

    for (let j = 0; j <= (top ? 3 : 2); j++) {
        box(metal, oak, x, y + (h * j) / (top ? 3 : 2), z + 0.138, w + 0.125, 0.086, 0.117);
    }

    box(builder.granite, pale, x, y - 0.086, z + 0.106, w + 0.301, 0.145, 0.388);
};

const leafCap = (builder, x, z) => {
    const {drum, box, rod, porcelain, porcelain: stone, level} = builder;
    const taper = (a, q, b, r, col) => drum(stone, col, x, (a + b) * 0.5, z, q, b - a, r, 24);

    for (const [a, q, b, r, col] of [
        [0.954, 1.016, 1.193, 1.016, 0x59_56_5a],
        [1.193, 1.026, 1.362, 0.947, 0x92_86_7c],
        [1.362, 0.904, 1.446, 0.934, iron],
        [1.446, 0.928, 1.548, 0.897, 0x92_84_7d],
        [1.547, 0.887, 1.661, 0.815, 0x64_5d_58],
        [1.659, 0.826, 1.798, 0.862, 0x93_8f_86],
        [1.798, 0.847, 1.877, 0.774, 0xc0_ad_8e],
        [1.876, 0.782, 12.391, 0.668, butter],
        [12.39, 0.697, 12.516, 0.759, linen],
        [12.516, 0.754, 12.629, 0.71, 0xce_ba_a0],
        [12.629, 0.696, 13.775, 1.007, cream],
        [13.77, 0.969, 13.924, 1.042, linen],
    ]) {
        taper(a, q, b, r, col);
    }

    box(porcelain, linen, x, 13.989, z, 2.104, 0.198, 2.104);
    box(porcelain, cream, x, 14.131, z, 2.356, 0.161, 2.347);
    level(172);

    for (let i = 0; i < 12; i++) {
        const a = (PI * i) / 6;

        const petal = (r, y, u = 0) => [
            x + r * Math.sin(a) + u * Math.cos(a),
            y,
            z + r * Math.cos(a) - u * Math.sin(a),
        ];

        for (const j of [0, 1]) {
            const r = 0.83 + j * 0.17,
                t = j * 0.396;

            const u = petal(r - 0.127, 12.595 + t);
            const v = petal(r + 0.076, 13.033 + t, 0.026);
            const q = petal(r + 0.121, 12.92 + t, 0.032);
            rod(porcelain, i % 2 ? linen : cream, u, v, 0.218, 0.14);
            rod(porcelain, linen, v, q, 0.177, 0.164);
        }

        if (i % 3 === 1) {
            for (const d of [-1, 1]) {
                rod(stone, cream, petal(0.813, 13.37), petal(1.151, 13.79, d * 0.385), 0.168);

                builder.orb(
                    porcelain,
                    linen,
                    ...petal(1.145, 13.688, d * 0.411),
                    0.143,
                    0.151,
                    0.139,
                    7,
                );
            }
        }
    }

    level();
};

const doorway = (builder, x, door) => {
    const {box, porcelain: stone, metal, matte, lamp, light} = builder;
    const z = 36.298;
    box(stone, linen, x, 2.605, z, 2.474, 3.187, 0.269);
    arch(builder, x, 4.031, z + 0.124, 1.154, 0.213, linen);
    arch(builder, x, 4.031, z + 0.131, 0.945, 0.173, cream);

    for (const s of [-1, 1]) {
        box(stone, cream, x + s * 1.168, 2.608, z + 0.132, 0.21, 2.987, 0.22);
        box(stone, linen, x + s * 1.168, 4.019, z + 0.172, 0.399, 0.158, 0.33);
    }

    box(stone, linen, x, 5.201, z + 0.152, 0.344, 0.4, 0.32);

    if (!door) {
        return;
    }

    box(matte, 0x1d_1b_1b, x, 2.502, z + 0.174, 2.031, 2.916, 0.183);

    for (const s of [-1, 1]) {
        const u = x + s * 0.487;
        box(matte, oak, u, 2.505, z + 0.279, 0.934, 2.835, 0.093);

        for (const h of [1.506, 2.23]) {
            box(matte, 0x48_3d_37, u, h, z + 0.349, 0.683, 0.53, 0.047);
        }

        box(builder.glass, 0x26_34_39, u, 3.18, z + 0.341, 0.717, 0.959, 0.058);
        box(metal, 0xa6_95_67, x + s * 0.138, 2.113, z + 0.444, 0.06, 0.469, 0.127);
        box(matte, 0xe9_e9_ee, u, 2.935, z + 0.401, 0.254, 0.323, 0.012);
    }

    box(lamp, light(0xff_e6_b2, 0.26), x, 4.952, z + 0.275, 0.263, 0.083, 0.232);
};

const featureWall = builder => {
    const {box, porcelain: stone, metal, level} = builder;
    box(stone, lemon, 0, 8.094, 35.868, 37.364, 18.007, 0.691);

    for (const s of [-1, 1]) {
        // руст на боковых крыльях, цоколь и широкие тяги под карнизом
        box(stone, lemon, s * 15.936, 7.77, 37.795, 5.553, 18.205, 3.837);
        box(builder.granite, 0x8e_83_80, s * 15.923, 0.106, 39.721, 5.59, 1.721, 0.246);
        box(stone, butter, s * 18.402, 8.227, 39.811, 0.622, 14.771, 0.334);
        box(stone, linen, s * 15.93, 13.582, 39.796, 5.657, 0.772, 0.21);
        box(metal, 0x96_79_57, s * 12.881, 7.504, 39.95, 0.162, 14.914, 0.143);
        const panelX = 15.611 * s;
        box(builder.matte, 0x30_27_23, panelX, 3.273, 39.984, 1.057, 0.828, 0.15);

        builder.panel(
            builder.letters(s > 0 ? 'КИНО' : 'ДК'),
            0xd8_bc_88,
            panelX,
            3.254,
            40.076,
            0.838,
            0.283,
        );

        level(260);

        for (let i = 0; i < 13; i++) {
            const y = 1 + i * 0.947;
            box(stone, 0xd3_af_6b, panelX, y, 39.719, 5.126, 0.025, 0.048);

            if (i < 12) {
                for (const u of [-1.25, 1.25]) {
                    box(stone, 0xde_b8_76, panelX + u, y + 0.476, 39.721, 0.027, 0.946, 0.042);
                }
            }
        }

        level();
    }

    const plate = builder.graphic('Дзержинского 26', 512, 106, (ctx, w, h) => {
        ctx.fillStyle = '#fffcf2';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#183769';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fffcf2';
        ctx.font = 'bold 47px Arial';
        ctx.fillText('ДЗЕРЖИНСКОГО', 18, 69, 385);
        ctx.font = '900 72px Arial';
        ctx.fillText('26', 413, 79, 85);
    });

    builder.panel(plate, linen, 17.274, 4.216, 39.989, 2.133, 0.427);

    for (let i = -2; i <= 2; i++) {
        const x = i * 4.426;
        doorway(builder, x, Math.abs(i) < 2);
        sash(builder, x, 5.675, 36.237, 2.252, 2.494, false, 3);
        sash(builder, x, 10.029, 36.237, 2.229, 2.551, true, 4);
        const y = 9.09;
        box(stone, 0xdd_b8_76, x, y, 36.286, 1.976, 0.869, 0.094);
        box(stone, cream, x, y, 36.34, 1.905, 0.781, 0.076);
        level(230);
        builder.orb(builder.porcelain, linen, x, y, 36.432, 0.338, 0.318, 0.118, 8);

        for (let j = 0; j < 8; j++) {
            const a = PI * j * 0.25;

            box(
                stone,
                0xf5_da_ad,
                x + 0.656 * Math.cos(a),
                y + 0.24 * Math.sin(a),
                36.448,
                0.423,
                0.103,
                0.112,
                0,
                0,
                a * 0.6,
            );
        }

        level();
    }

    for (let j = 0; j < 6; j++) {
        leafCap(builder, (j - 2.5) * 4.426, 40.839);
    }
};

const parapet = builder => {
    const {box, metal, porcelain: stone, level} = builder;
    const roof = 0x74_76_75;
    box(stone, 0xe7_c2_77, 0, 7.931, -1.647, 37.363, 18.108, 75.588);
    box(metal, roof, 0, 16.908, -1.665, 37.751, 0.264, 75.965);

    for (const s of [-1, 1]) {
        box(stone, lemon, 0, 17.625, 35.944 * s, 37.422, 1.825, 0.414);
        box(metal, tin, 0, 18.591, 35.944 * s, 37.955, 0.118, 0.637);
        box(stone, butter, 18.563 * s, 17.523, 30.526, 0.491, 1.794, 11.588);
        box(metal, tin, 18.563 * s, 18.507, 30.526, 0.612, 0.177, 11.754);
        box(stone, lemon, 18.523 * s, 17.353, -6.331, 0.336, 0.816, 65.097);
        box(metal, tin, 18.523 * s, 17.752, -6.331, 0.498, 0.164, 65.147);
    }

    for (const [w, y, h, d, col] of [
        [38.069, 14.18, 0.215, 78.216, cream],
        [38.28, 14.412, 0.248, 78.446, linen],
        [38.07, 14.91, 0.714, 78.198, 0xed_c7_8d],
        [38.821, 15.218, 0.224, 78.934, linen],
        [39.061, 15.458, 0.237, 79.419, cream],
        [39.474, 15.667, 0.206, 79.658, tin],
    ]) {
        box(stone, col, 0, y, 0.392, w, h, d);
    }

    const slab = (y, h, d, w, col = linen) => box(stone, col, 0, y, 36.132 + d * 0.5, w, h, d);
    slab(14.316, 0.381, 6.177, 26.246);
    slab(14.592, 0.207, 6.326, 26.557, cream);
    slab(14.831, 0.419, 6.11, 26.177);
    slab(15.365, 0.659, 6.227, 26.591, butter);
    slab(15.778, 0.21, 6.396, 26.864);
    slab(16.003, 0.279, 6.56, 27.033);
    slab(16.424, 0.521, 6.862, 27.446, 0xce_b8_8f);
    slab(16.77, 0.223, 7.131, 27.738, linen);
    slab(16.974, 0.211, 7.313, 28.159, tin);
    const pitch = 0.2016;
    const top = x => 19.747 - Math.abs(x) * pitch;
    const outer = [-13.797, 0, 13.797].map(x => [x, top(x), 43.131]);
    builder.skin(stone, lemon, [outer.map(([x, , z]) => [x, 16.865, z]), outer]);
    builder.skin(metal, roof, [outer, outer.map(([x, y]) => [x, y, 21.88])]);

    for (const s of [-1, 1]) {
        box(metal, roof, s * 6.953, 18.446, 32.542, 14.431, 0.178, 21.817, 0, 0, -0.199 * s);
        box(stone, linen, s * 6.918, 18.298, 43.222, 14.014, 0.263, 0.408, 0, 0, -0.199 * s);
        box(metal, tin, s * 6.96, 18.553, 43.286, 14.68, 0.22, 0.821, 0, 0, -0.199 * s);
        box(stone, linen, 12.974 * s, 17.447, 42.834, 1.083, 0.798, 0.852);
        builder.orb(stone, linen, 12.925 * s, 17.966, 42.828, 0.409, 0.667, 0.302, 9);
    }

    level(227);

    for (let i = -21; i <= 21; i++) {
        box(stone, linen, i * 0.612, 16.301, 42.991, 0.309, 0.316, 0.25);
    }

    level();
    // крыша зрительного зала, вентиляционные выходы и настил над боковыми крыльями
    box(stone, 0xd7_b6_76, 0, 17.207, -9.426, 25.179, 3.535, 48.743);

    for (const s of [-1, 1]) {
        box(metal, roof, s * 6.384, 19.71, -9.429, 12.963, 0.212, 49.294, 0, 0, -0.121 * s);

        for (let i = 0; i < 5; i++) {
            const z = 8.716 - i * 8.796;
            box(stone, butter, s * 14.279, 17.972, z, 1.758, 2.117, 2.484);
            box(metal, iron, s * 14.279, 18.899, z, 1.774, 0.574, 2.51);
            box(metal, roof, s * 14.279, 19.246, z, 2.075, 0.152, 2.798);
        }
    }
};

const flanks = builder => {
    const {box, metal, porcelain: stone} = builder;

    for (const s of [-1, 1]) {
        builder.pose(s * 18.691, 0, 0.064, -s * half, () => {
            box(stone, 0xf1_d5_96, 0, 7.816, 0.034, 78.307, 16.557, 0.148);
            box(builder.granite, 0x74_6e_6c, 0, 0.106, 0.157, 78.355, 1.293, 0.186);

            for (let j = 0; j < 20; j++) {
                const x = (j - 9.5) * 3.815;

                if (j === 3 || j === 16 || j === 10) {
                    continue;
                }

                const short = j === 0 || j === 19;
                box(stone, lemon, x, 7.108, 0.194, 3.498, 12.884, 0.194);

                for (let i = 0; i < 3; i++) {
                    if (!i && j === 5 && s === 1) {
                        continue;
                    }

                    if (!i && j === 8 && s < 0) {
                        continue;
                    }

                    sash(
                        builder,
                        x,
                        1.625 + 4.162 * i,
                        0.298,
                        short ? 1.293 : 2.017,
                        i === 2 ? 2.611 : 2.286,
                        false,
                        short ? 2 : 3,
                    );
                }

                if (j % 5 === 1) {
                    box(metal, 0xb7_af_97, x - 1.719, 7.513, 0.372, 0.149, 14.492, 0.145);
                }
            }

            for (const x of [-32.413, -1.883, 32.426]) {
                box(stone, cream, x, 6.962, 0.224, 0.442, 14.159, 0.545);
                box(stone, linen, x, 13.765, 0.263, 0.781, 0.577, 0.688);
            }

            if (s === 1) {
                box(metal, oak, -17.176, 2.277, 0.324, 2.041, 2.737, 0.134);
                box(metal, tin, -17.176, 3.891, 1.274, 3.407, 0.199, 2.337);

                for (let i = 0; i < 6; i++) {
                    box(
                        builder.granite,
                        0x95_88_82,
                        -17.176,
                        0.829 - 0.162 * i,
                        0.679 + 0.339 * i,
                        2.938,
                        0.204,
                        0.968,
                    );
                }
            }
        });
    }

    builder.pose(0, 0, -39.492, PI, () => {
        box(stone, 0xf1_dd_ae, 0, 7.719, 0, 37.73, 16.936, 0.293);

        for (let i = -5; i <= 5; i++) {
            const x = i * 3.294;
            box(stone, cream, x + 1.6, 6.616, 0.197, 0.235, 14.687, 0.284);

            if (Math.abs(i) === 5) {
                continue;
            }

            for (let j = 0; j < 3; j++) {
                sash(builder, x, 1.722 + j * 4.063, 0.16, 2.324, 2.326, false, 3);
            }
        }
    });
};

const stair = builder => {
    const {box, metal, granite, rod} = builder;
    const top = 1.062;
    box(granite, 0x8c_81_7a, 0, 0.142, 38.431, 26.747, 1.819, 4.522);

    for (let j = 0; j < 9; j++) {
        const z = 41.327 + j * 0.436;
        const y = top - j * 0.167;
        box(granite, 0xa9_a4_a0, 0, y - 0.452, z, 26.746, 0.889, 0.538);
        box(granite, 0xca_c1_b2, 0, y - 0.017, z + 0.151, 26.846, 0.067, 0.277);
    }

    // два марша пандуса с промежуточной площадкой
    for (const [x, z, u, v, y, h] of [
        [15.586, 40.392, 15.586, 48.876, 1.03, 0.403],
        [17.698, 48.876, 17.698, 40.392, 0.403, -0.217],
    ]) {
        const deck = 0x8a_86_84;

        box(
            metal,
            deck,
            (x + u) * 0.5,
            (y + h) * 0.5 - 0.076,
            (z + v) * 0.5,
            1.748,
            0.159,
            Math.abs(v - z) + 0.229,
            0,
            -(h - y) / (v - z),
        );

        for (const s of [-1, 1]) {
            const dx = x + s * 0.839;

            for (let i = 0; i <= 6; i++) {
                const f = i / 6,
                    r = y + (h - y) * f;

                box(
                    metal,
                    0xba_b9_af,
                    dx,
                    r * 0.5 + 0.35,
                    z + (v - z) * f,
                    0.048,
                    r + 1.264,
                    0.048,
                );
            }

            for (const t of [0.131, 0.692, 0.951]) {
                rod(metal, 0xce_ce_c6, [dx, y + t, z], [dx, h + t, v], 0.056, 0.058, 7);
            }
        }
    }

    for (const [x, y, z, w] of [
        [14.896, 1.026, 39.981, 3.391],
        [16.642, 0.397, 49.704, 3.916],
        [17.708, -0.196, 39.816, 1.824],
    ]) {
        box(metal, 0xa3_9e_92, x, y - 0.099, z, w, 0.193, 1.806);

        if (y > 0) {
            for (let i = -1; i <= 1; i++) {
                box(metal, iron, x + i * w * 0.433, (y - 0.34) * 0.5, z, 0.062, y + 0.392, 0.069);
            }
        }
    }
};

export const buildKostinoPalaceOfCulture = builder => {
    parapet(builder);
    flanks(builder);
    stair(builder);
    featureWall(builder);
};
