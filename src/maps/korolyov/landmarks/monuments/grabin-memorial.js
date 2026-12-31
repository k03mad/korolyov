import {createBronzeCastingTools} from '../../../../city/architecture/bronze-sculpture.js';
import {buildStoneCarving, buildStoneRelief} from '../memorials/stone-carvings.js';
import {enamel, rubber, hull, dressed} from '../victory-square/exhibit-parts.js';

const {PI} = Math;

const iron = 0x30_32_2d,
    soot = 0x17_17_19;

const iris = 0x62_63_42;
const fern = 0x55_5a_39;
const green = 0x50_57_44;
const red = 0x9c_6a_5a;
const onyx = 0x35_36_39;

const shield = (builder, m, large) => {
    const half = large ? 1.124 : 0.966;

    for (const s of [-1, 1]) {
        const cut = large
            ? [
                  [0.172, 0.719],
                  [half, 0.719],
                  [half - 0.049, 0.288],
                  [half - 0.124, 0.063],
                  [half - 0.317, -0.049],
                  [half - 0.32, -0.384],
                  [0.188, -0.41],
                  [0.208, 0.113],
              ]
            : [
                  [0.213, 0.661],
                  [half, 0.661],
                  [half, 0.291],
                  [half - 0.201, 0.177],
                  [half - 0.234, -0.204],
                  [0.689, -0.316],
                  [0.199, -0.329],
              ];

        buildStoneRelief(
            builder,
            m,
            large ? green : iris,
            cut.map(([x, y]) => [x * s, y]),
            -0.028,
            0.026,
            0.008,
        );

        builder.level(208);
        builder.box(m, fern, s * (half - 0.17), 0.52, 0.066, 0.247, 0.202, 0.064);
        builder.box(m, iron, s * (half - 0.17), 0.562, 0.101, 0.204, 0.039, 0.023);

        builder.rod(
            m,
            fern,
            [s * 0.307, -0.314, -0.071],
            [s * (half - 0.251), 0.454, -0.052],
            0.051,
            0.032,
        );

        for (const dy of [-0.244, -0.073, 0.089, 0.242, 0.476, 0.58]) {
            builder.orb(m, iris, 0.381 * s, dy, 0.039, 0.023, 0.023, 0.022, 5);
        }

        builder.level();
    }

    builder.box(m, fern, 0, 0.622, 0, 0.633, 0.074, 0.061);
};

// static artillery silhouettes on the two different granite stands
export const buildGunCarriage = (builder, large, right = false) => {
    const m = enamel(builder),
        {matte, box, rod} = builder;

    let olive;

    if (large) {
        olive = green;
    } else {
        olive = right ? fern : iris;
    }

    const r = large ? 0.498 : 0.463;
    const width = large ? 1.023 : 0.918;
    const lift = large ? 1.082 : 0.919;

    for (const s of [-1, 1]) {
        for (const u of large ? [-0.147, 0.147] : [0]) {
            rubber(
                builder,
                s * (width + u),
                r + 0.028,
                0,
                r,
                large ? 0.229 : 0.242,
                s,
                olive,
                153,
                true,
            );

            const x = s * (width + u + (large ? 0.151 : 0.157));

            builder.pose(
                x,
                r + 0.028,
                0,
                0,
                () => {
                    builder.drum(
                        matte,
                        large ? 0xe5_e4_d7 : 0x34_34_32,
                        0,
                        0,
                        0,
                        0.337,
                        0.018,
                        0.337,
                        25,
                    );

                    builder.drum(m, olive, 0, s * 0.012, 0, 0.309, 0.031, 0.311, 23);
                    builder.drum(m, iron, 0, s * 0.041, 0, 0.218, 0.019, 0.213, 18);
                    builder.drum(m, olive, 0, s * 0.057, 0, 0.13, 0.043, 0.115, 16);
                    builder.level(139);

                    for (let i = 0; i < 8; i++) {
                        const a = i * PI * 0.25;

                        builder.drum(
                            matte,
                            0x53_50_4a,
                            0.184 * Math.sin(a),
                            s * 0.073,
                            0.184 * Math.cos(a),
                            0.019,
                            0.044,
                            0.023,
                            6,
                        );
                    }

                    builder.level();
                },
                1,
                0,
                -PI * 0.5,
            );
        }

        const a = large ? 1.697 : 1.591,
            z = large ? -4.222 : -3.174;

        const base = [s * 0.355, 0.554, -0.119],
            tip = [s * a, 0.144, z];

        rod(m, olive, base, tip, 0.202, 0.234);
        rod(m, iron, [s * 0.41, 0.59, -0.193], tip, 0.12, 0.121, 7);
        box(m, olive, s * a, 0.094, z - 0.056, 0.363, 0.216, 0.427, s * 0.356);

        rod(
            m,
            olive,
            [s * a, 0.13, z - 0.174],
            [s * (a + 0.046), 0.446, z - 0.454],
            0.057,
            0.058,
            6,
        );

        rod(
            m,
            olive,
            [s * a - 0.143, 0.446, z - 0.454],
            [s * a + 0.143, 0.446, z - 0.454],
            0.063,
            0.068,
            7,
        );

        builder.level(183);

        for (let i = 1; i < 6; i++) {
            box(
                m,
                green,
                s * (0.355 + (i * (a - 0.355)) / 6),
                0.559 - 0.069 * i,
                (z * i) / 6 - 0.09,
                0.251,
                0.266,
                0.069,
                s * 0.346,
                -0.097,
            );
        }

        rod(m, iron, [s * 0.542, 0.57, -0.693], [s * 0.793, 0.415, -1.261], 0.046, 0.058, 6);
        builder.level();
    }

    rod(m, olive, [-width, r + 0.041, 0], [width, r + 0.041, 0], 0.252, 0.264, 12);
    box(m, olive, 0, 0.671, -0.179, 1.14, 0.318, 0.525);
    builder.drum(m, iron, 0, 0.791, -0.133, 0.396, 0.238, 0.364, 16);
    builder.pose(0, lift, 0.124, 0, () => shield(builder, m, large), 1, -0.314);

    let poseOffset;

    if (large) {
        poseOffset = -0.287;
    } else {
        poseOffset = right ? -0.326 : -0.282;
    }

    builder.pose(
        0,
        lift,
        0.124,
        0,
        () => {
            let length;

            if (large) {
                length = 5.893;
            } else {
                length = right ? 3.842 : 4.026;
            }

            box(m, olive, 0, -0.077, -0.294, 0.381, 0.369, 1.463);

            for (const s of [-1, 1]) {
                rod(
                    m,
                    olive,
                    [s * 0.174, -0.087, -0.369],
                    [s * 0.174, -0.087, large ? 1.62 : 1.214],
                    0.146,
                    0.146,
                    12,
                );

                rod(
                    m,
                    iron,
                    [s * 0.174, -0.087, large ? 1.62 : 1.214],
                    [s * 0.174, -0.087, large ? 1.663 : 1.248],
                    0.132,
                    0.132,
                    12,
                );
            }

            rod(m, olive, [0, 0, -0.626], [0, 0, 1.931], 0.267, 0.262, 14);
            rod(m, iron, [0, 0, 1.92], [0, 0, 1.963], 0.263, 0.268, 14);

            rod(
                m,
                olive,
                [0, 0, 1.96],
                [0, 0, length - 0.24],
                large ? 0.169 : 0.132,
                large ? 0.169 : 0.132,
                14,
            );

            if (large || right) {
                for (const s of [-1, 1]) {
                    box(m, olive, 0, 0.089 * s, length - 0.139, 0.126, 0.055, 0.531);
                }

                for (const t of [0, 0.28, 0.476]) {
                    rod(
                        m,
                        olive,
                        [0, 0, length - 0.412 + t],
                        [0, 0, length - 0.367 + t],
                        0.224,
                        0.229,
                        13,
                    );
                }

                builder.pose(
                    0,
                    0,
                    length + 0.113,
                    0,
                    () => builder.drum(matte, soot, 0, 0, 0, 0.074, 0.014, 0.074, 14),
                    1,
                    PI * 0.5,
                );
            } else {
                rod(m, olive, [0, 0, length - 0.287], [0, 0, length + 0.139], 0.141, 0.135, 14);
            }

            builder.level(139);
            box(m, iron, 0, 0.068, -1.018, 0.249, 0.257, 0.035);
            box(m, fern, 0.188, 0.09, -0.813, 0.024, 0.195, 0.16);
            box(m, fern, 0, 0.073, -0.571, 0.469, 0.403, 0.223);

            for (const a of [-0.7, -0.53, 0.39, 0.69, 1.137]) {
                rod(m, green, [0, 0, a], [0, 0, a + 0.057], 0.304, 0.293, 12);
            }

            builder.level();
        },
        1,
        poseOffset,
    );
};

export const buildBs3GunMonument = builder => {
    const m = dressed(builder);
    builder.box(m, 0xbb_bd_bf, 0, 0.122, -0.256, 5.668, 0.58, 6.573);
    builder.box(m, 0xb7_b9_ba, 0, 0.109, 3.54, 2.966, 0.604, 1.037);
    builder.box(m, 0x63_63_63, 0, 0.42, -0.251, 5.675, 0.03, 6.569);
    builder.box(m, 0x63_63_63, 0, 0.42, 3.54, 2.965, 0.03, 1.037);
    builder.box(builder.metal, 0xb1_91_4e, 0, 0.232, 4.059, 0.628, 0.219, 0.034);
    builder.panel(builder.letters('БС-3'), 0xff_ef_b8, 0, 0.234, 4.083, 0.458, 0.128);
    builder.pose(0, 0.438, 1.293, -0.127, () => buildGunCarriage(builder, true));
};

const platform = (builder, s) => {
    builder.box(builder.metal, onyx, -s * 0.282, 0.021, 0, 5.964, 0.337, 6.685);
    builder.box(dressed(builder), red, 0, 0.156, 0, 5.297, 0.14, 6.572);

    hull(builder, dressed(builder), red, [
        [0.217, 2.229, 3.271, 0.013],
        [0.528, 2.054, 3.112, -0.013],
    ]);

    builder.panel(
        builder.letters(s > 0 ? '1945' : '1941'),
        0xff_cc_79,
        0,
        0.39,
        3.247,
        1.026,
        0.256,
        0,
        -0.558,
    );

    builder.box(builder.metal, 0xcf_a6_53, s * 0.958, 0.381, 3.237, 0.491, 0.222, 0.046, 0, -0.566);
    builder.pose(0, 0.537, 0.931, -s * 0.226, () => buildGunCarriage(builder, false, s > 0));
};

const bust = builder => {
    const m = createBronzeCastingTools(builder).metal;
    const patina = 0xc3_bd_b9;
    const burnished = 0xde_dc_da;
    const shade = 0x8e_8c_89;
    const dark = 0x47_48_53;

    const surface = (c, rows, n = 12, h = 0.674, f = null) =>
        buildStoneCarving(builder, m, c, rows, n, h, f);

    builder.box(m, shade, 0, 0.089, 0, 1.005, 0.196, 0.904);

    surface(
        patina,
        [
            [0.097, 0.497, 0.412, 0],
            [0.329, 0.472, 0.391, 0],
            [0.56, 0.438, 0.27, 0.005],
            [0.744, 0.446, 0.238, 0],
            [0.913, 0.424, 0.204, -0.015],
            [0.993, 0.343, 0.193, -0.014],
            [1.029, 0.142, 0.144, 0],
        ],
        16,
        0.573,
    );

    for (const s of [-1, 1]) {
        builder.rod(
            m,
            shade,
            [s * 0.424, 0.199, -0.011],
            [s * 0.421, 0.894, -0.011],
            0.191,
            0.323,
            11,
        );

        builder.rod(
            m,
            patina,
            [s * 0.385, 0.898, -0.013],
            [s * 0.526, 0.849, -0.016],
            0.124,
            0.303,
            11,
        );

        builder.rod(
            m,
            burnished,
            [s * 0.127, 1.002, -0.046],
            [s * 0.474, 0.919, -0.094],
            0.053,
            0.227,
        );
    }

    // the stepped relief wraps around the plinth and the right shoulder
    buildStoneRelief(
        builder,
        m,
        shade,
        [
            [-0.494, 0.069],
            [-0.503, 0.184],
            [0.485, 0.828],
            [0.494, 0.074],
        ],
        -0.384,
        0.288,
        0.017,
    );

    for (let i = 0; i < 5; i++) {
        const y = 0.115 + i * 0.111;

        builder.rod(
            m,
            i % 2 ? shade : patina,
            [-0.144 + i * 0.11, 0.08 + i * 0.087, 0.315],
            [0.504, y + 0.082, 0.337],
            0.108,
            0.152,
        );

        builder.rod(
            m,
            dark,
            [-0.127 + i * 0.123, 0.117 + i * 0.092, 0.394],
            [0.512, y + 0.132, 0.385],
            0.033,
            0.077,
        );
    }

    const waves = [
        [1.048, -0.792, -0.147],
        [0.987, -0.631, -0.294],
        [0.879, -0.771, -0.312],
        [0.767, -0.702, -0.257],
        [0.678, -0.776, -0.176],
    ];

    const rows = waves.map(([y, x, z]) => [
        [x, y, z],
        [x + 0.104, y - 0.078, z - 0.04],
        [x + 0.277, y - 0.038, z - 0.137],
        [-0.204, y - 0.075, -0.15],
    ]);

    for (let i = 1; i < rows.length; i++) {
        builder.skin(m, i % 2 ? shade : patina, [rows[i], rows[i - 1]]);
    }

    builder.level(221);
    builder.drum(m, shade, 0, 1.051, 0, 0.145, 0.154, 0.143, 16);
    builder.drum(m, patina, 0, 1.115, -0.002, 0.155, 0.095, 0.152, 18);

    builder.line(
        m,
        burnished,
        [
            [0, 1.146, 0.181],
            [0.127, 1.104, 0.097],
            [0.148, 1.108, 0.002],
        ],
        0.028,
        0.018,
    );

    for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 8 - j; k++) {
            const x = (k - 2.829) * 0.059,
                y = 0.953 - j * 0.076 - (k < 2 ? 0.5 : 1) * 0.025;

            const z = 0.224 + (j > 1 ? 0.045 : 0) - x * x * 0.231;

            if (j === 0) {
                builder.box(m, burnished, x, y, z, 0.048, 0.045, 0.019, -x * 0.88);
            } else {
                builder.box(m, shade, x, y + 0.011, z, 0.046, 0.048, 0.028, -x * 0.87);
                builder.orb(m, burnished, x, y - 0.02, z + 0.017, 0.023, 0.023, 0.011, 7);
            }
        }
    }

    builder.pose(
        0,
        1.301,
        0.011,
        0.036,
        () => {
            surface(
                burnished,
                [
                    [-0.186, 0.042, 0.054, 0.096],
                    [-0.154, 0.093, 0.083, 0.086],
                    [-0.112, 0.125, 0.129, 0.054],
                    [-0.068, 0.14, 0.164, 0.027],
                    [0.012, 0.151, 0.191, 0.006],
                    [0.057, 0.154, 0.186, 0.001],
                    [0.094, 0.158, 0.187, 0.014],
                    [0.167, 0.151, 0.163, 0.012],
                    [0.205, 0.123, 0.114, 0.014],
                    [0.234, 0.081, 0.079, 0.008],
                    [0.24, 0.006, 0.003, 0.006],
                ],
                22,
                0.863,
                ([x, y, baseZ], i, a, c) => {
                    let z = baseZ;

                    if (i === 5 || i === 6) {
                        z -=
                            (i === 5 ? 0.028 : 0.014) *
                            Math.min(1, Math.abs(a) * 1.84) *
                            Math.max(0, c);
                    }

                    return [x, y, z];
                },
            );

            surface(
                patina,
                [
                    [0.074, 0.159, 0.178, -0.022],
                    [0.177, 0.149, 0.169, -0.005],
                    [0.221, 0.127, 0.106, 0.017],
                    [0.255, 0.064, 0.067, 0.041],
                    [0.257, 0.003, 0.012, 0.055],
                ],
                18,
                0.928,
                ([x, y, z], i, a, c) => [
                    x,
                    y + (i === 0 ? -0.033 + Math.max(0, c) * 0.127 : 0.012 * a),
                    z,
                ],
            );

            surface(
                burnished,
                [
                    [-0.05, 0.026, 0.015, 0.201],
                    [-0.031, 0.04, 0.034, 0.217],
                    [-0.015, 0.026, 0.034, 0.221],
                    [0.098, 0.013, 0.028, 0.195],
                ],
                12,
                0.766,
            );

            for (const s of [-1, 1]) {
                builder.orb(m, patina, s * 0.144, -0.006, 0.008, 0.031, 0.061, 0.037, 9);

                builder.rod(
                    m,
                    shade,
                    [s * 0.016, 0.063, 0.193],
                    [s * 0.092, 0.052, 0.175],
                    0.019,
                    0.032,
                );

                builder.rod(
                    m,
                    burnished,
                    [s * 0.014, 0.082, 0.211],
                    [s * 0.115, 0.054, 0.155],
                    0.022,
                    0.03,
                );

                builder.rod(
                    m,
                    patina,
                    [s * 0.031, -0.052, 0.199],
                    [s * 0.089, -0.097, 0.163],
                    0.017,
                    0.017,
                );

                builder.rod(m, dark, [0, -0.076, 0.204], [s * 0.052, -0.083, 0.193], 0.009, 0.013);

                builder.rod(
                    m,
                    burnished,
                    [s * 0.005, -0.089, 0.198],
                    [s * 0.048, -0.09, 0.193],
                    0.011,
                    0.019,
                );
            }
        },
        1,
        -0.068,
    );

    builder.level();
};

export const buildGrabinMemorialSquare = builder => {
    const {box, metal} = builder,
        granite = dressed(builder);

    for (const s of [-1, 1]) {
        builder.pose(s * 6.272, 0.007, 0.22, 0, () => platform(builder, s));
        box(metal, onyx, s * 2.23, -0.054, -0.62, 1.678, 0.337, 4.775);
    }

    for (let j = 0; j < 3; j++) {
        box(
            metal,
            j % 2 ? 0x26_25_25 : onyx,
            0,
            0.041 + 0.118 * j,
            0.532 - 0.395 * j,
            5.917,
            0.199,
            3.713,
        );

        box(granite, 0xb7_b5_af, 0, 0.131 + 0.119 * j, 2.411 - 0.396 * j, 5.899, 0.028, 0.057);
    }

    box(metal, onyx, 0, 0.249, -1.386, 5.877, 0.269, 2.16);
    box(granite, red, 0, 0.449, 0, 2.351, 0.2, 2.213);
    box(granite, red, 0, 1.553, 0, 1.154, 2.017, 1.132);
    builder.pose(0, 2.562, 0, 0, () => bust(builder), 1.143);

    builder.level(164);

    const dedication = builder.graphic(
        'grabin-dedication',
        720,
        736,
        ctx => {
            ctx.fillStyle = '#ffefc0';
            ctx.textAlign = 'center';
            ctx.font = 'bold 92px Arial';
            ctx.fillText('Г Р А Б И Н', 360, 106, 600);
            ctx.font = 'bold 62px Arial';
            ctx.fillText('В А С И Л И Й', 360, 219, 454);
            ctx.fillText('Г А В Р И Л О В И Ч', 360, 305, 600);
            ctx.font = '35px Arial';
            ctx.fillText('Генерал-полковник технических войск', 360, 471, 694);
            ctx.fillText('Герой Социалистического Труда', 360, 532);
            ctx.fillText('Четырежды лауреат Сталинской', 360, 593);
            ctx.fillText('премии', 360, 654);
        },
        true,
    );

    builder.panel(dedication, 0xee_c3_82, 0, 2.029, 0.573, 0.732, 0.749);

    for (const s of [-1, 1]) {
        const x = s * 0.48;
        builder.drum(metal, onyx, x, 0.771, 0.735, 0.085, 0.45, 0.125);
        builder.drum(metal, 0xa2_79_44, x, 0.974, 0.735, 0.127, 0.028);

        for (let i = 0; i < 8; i++) {
            const a = i * 2.4;
            const tip = [x + 0.117 * Math.sin(a), 1.258 - i * 0.019, 0.735 + 0.095 * Math.cos(a)];
            builder.rod(builder.matte, 0x37_54_31, [x, 0.974, 0.735], tip, 0.018);

            builder.orb(
                builder.matte,
                i % 2 ? 0x9b_1d_26 : 0xc3_25_37,
                ...tip,
                0.056,
                0.041,
                0.058,
                6,
            );
        }
    }

    builder.level();
};
