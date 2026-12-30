import {plinth, buildExhibitInsignia, rubber, enamel, hull} from './exhibit-parts.js';

const {PI} = Math;
const ash = 0x32_33_31;
const shadow = 0x21_21_22;
const cream = 0xe6_d6_a8;

const broadside = (builder, m, s) => {
    const {box, rod, matte} = builder;
    const side = (w, y, v) => [s * w, y, v];

    const bottom = [
        [-2.906, 0.662],
        [-2.398, 0.674],
        [-2.29, 0.879],
        [-2.154, 1.043],
        [-1.972, 1.17],
        [-1.77, 1.218],
        [-1.582, 1.202],
        [-1.4, 1.157],
        [-1.191, 0.967],
        [-1.06, 0.665],
        [-1.048, 0.596],
        [0.922, 0.598],
        [1.031, 0.853],
        [1.15, 0.981],
        [1.348, 1.143],
        [1.613, 1.231],
        [1.784, 1.239],
        [1.971, 1.17],
        [2.131, 1.06],
        [2.403, 0.826],
        [2.63, 1.117],
        [2.786, 1.372],
    ];

    const run = bottom.map(([v, y]) => side(1.027 + y * 0.115, y, v));
    const upper = bottom.map(([v]) => side(1.174, 1.337 + Math.max(0, 1.2 + v) * 0.019, v));
    builder.skin(m, 0xee_ee_ee, [run, upper], s === 1);
    builder.skin(m, 0x78_77_77, [bottom.map(([v, y]) => side(0.723, y - 0.018, v)), run], s !== 1);

    builder.skin(
        m,
        0xff_ff_ff,
        [
            upper,
            bottom.map(([v]) =>
                side(0.98, 1.712 + Math.max(0, v + 2.01) * 0.056, v * 0.776 - 0.239),
            ),
        ],
        s === 1,
    );

    box(matte, 0x30_31_34, 0.792 * s, 0.849, 0, 0.191, 0.749, 4.496);

    for (const z of [-1.708, 1.698]) {
        rubber(builder, s * 0.916, 0.536, z, 0.518, 0.381, s, cream, 172);
        rod(matte, shadow, side(0.168, 0.551, z), side(0.917, 0.526, z), 0.152, 0.152, 10);
        builder.level(161);
        rod(matte, ash, side(0.61, 1.17, z - 0.264), side(0.784, 0.62, z), 0.117, 0.106, 7);
        box(matte, shadow, s * 0.89, 0.571, z - 0.681, 0.387, 0.58, 0.033, 0, 0.173);

        for (let i = 0; i < 5; i++) {
            const a = i * PI * 0.4;

            rod(
                matte,
                ash,
                side(1.161, 0.536 + 0.296 * Math.cos(a), z + 0.296 * Math.sin(a)),
                side(1.197, 0.534 + 0.137 * Math.cos(a), z + 0.137 * Math.sin(a)),
                0.068,
                0.022,
            );
        }

        builder.level();
    }

    builder.level(236);

    builder.panel(
        builder.letters('010'),
        0xec_ef_e6,
        1.157 * s,
        1.019,
        -0.054,
        0.749,
        0.476,
        -s * PI * 0.5,
        0.1,
    );

    buildExhibitInsignia(builder, 1.136 * s, 1.548, -0.147, s, 0.26, -0.321);

    for (const z of [-0.753, 0.697]) {
        builder.orb(matte, shadow, s * 1.126, 0.816, z, 0.054, 0.072, 0.107, 9);
        box(m, cream, s * 1.136, 0.776, z, 0.041, 0.045, 0.147);
    }

    box(m, 0xca_ca_ca, s * 1.139, 0.796, -0.027, 0.023, 0.039, 1.034);
    box(m, 0xc4_c4_c6, s * 1.158, 1.262, 1.133, 0.034, 0.063, 0.382);

    for (const z of [-2.347, -0.867, 0.342, 0.628, 1.444]) {
        const y = 1.576 + 0.241 * (z + 2.354) * 0.277;
        const width = z < 0 ? 0.341 : 0.206;

        builder.pose(s * 1.062, y, z, -s * PI * 0.5, () => {
            box(matte, shadow, 0, 0, 0, width, 0.124, 0.084);
            box(m, 0xed_ed_ed, 0, 0.057, 0.032, width + 0.04, 0.046, 0.128, 0, 0.373);
            box(m, 0xcd_cd_cd, 0, -0.076, 0.023, width, 0.031, 0.083);
        });
    }

    builder.line(
        m,
        0xee_ee_ee,
        [
            side(0.966, 1.932, 0.816),
            side(1.045, 1.979, 0.84),
            side(1.052, 1.979, 1.157),
            side(0.966, 1.932, 1.152),
        ],
        0.032,
        0.032,
        5,
    );

    box(matte, ash, 1.008 * s, 1.191, 2.597, 0.224, 0.198, 0.183);
    builder.orb(m, cream, s * 1.048, 1.256, 2.586, 0.111, 0.134, 0.141, 7);

    builder.line(
        m,
        0x99_99_99,
        [
            side(0.887, 1.415, 2.53),
            side(0.889, 1.413, 2.79),
            side(1.206, 1.414, 2.752),
            side(1.201, 1.393, 2.468),
        ],
        0.036,
        0.036,
        6,
    );

    box(matte, shadow, 0.537 * s, 1.762, 2.069, 0.784, 0.325, 0.189, 0, -0.914);
    box(m, 0xee_ee_ee, 0.541 * s, 1.767, 2.092, 0.735, 0.273, 0.203, 0, -0.917);
    rod(m, 0xee_ee_ee, side(0.21, 1.707, 2.412), side(0.859, 1.707, 2.407), 0.046, 0.044, 6);

    for (const z of [-2.617, -2.476, -2.331]) {
        box(matte, ash, s * 0.73, 1.722, z, 0.593, 0.042, 0.068, 0, 0.326);
    }

    box(m, cream, s * 0.76, 1.071, -2.975, 0.412, 0.267, 0.094);

    for (const x of [0.816, 0.717]) {
        builder.orb(matte, 0x58_17_18, s * x, 1.142, -3.033, 0.032, 0.056, 0.046, 9);
    }

    builder.level();
};

export const buildScoutMemorial = builder => {
    const m = enamel(builder, true);
    plinth(builder, true);

    builder.pose(0, 0.957, 0, 0, () => {
        hull(builder, m, 0xdd_dd_dd, [
            [0.448, 0.672, 2.269, -0.11],
            [0.684, 0.815, 2.586, -0.166],
            [1.271, 0.811, 2.912, -0.084],
            [1.396, 1.03, 2.862, -0.053],
        ]);

        hull(builder, m, 0xff_ff_ff, [
            [1.108, 0.943, 2.627, -0.067],
            [1.358, 1.186, 2.872, -0.053],
            [1.701, 1.016, 2.421, -0.26, 0.033],
            [2.008, 0.91, 1.645, 0.021, 0.022],
        ]);

        for (const s of [-1, 1]) {
            broadside(builder, m, s);
        }

        builder.box(m, 0xcb_cb_cb, 0, 1.102, 2.68, 1.863, 0.43, 0.112, 0, 0.662);
        builder.box(m, 0xce_ce_cd, 0, 0.927, 2.491, 1.807, 0.041, 0.144, 0, 0.662);
        builder.box(m, 0xf5_f5_f5, 0, 1.38, 2.743, 1.845, 0.067, 0.097);
        builder.drum(builder.matte, 0x24_24_22, 0, 2.022, 0.052, 0.567, 0.082, 0.547, 20);
        builder.drum(m, 0xff_ff_ff, 0, 2.228, 0.054, 0.613, 0.407, 0.311, 22, 0.097, 1.124);
        builder.drum(m, 0xd1_d2_d3, 0, 2.454, 0.054, 0.311, 0.051, 0.244, 18);
        builder.rod(m, 0xee_ee_ed, [0, 2.207, 0.472], [0, 2.481, 2.061], 0.071, 0.071, 11);
        builder.level(196);

        builder.rod(
            builder.matte,
            0x41_40_3e,
            [0, 2.437, 1.88],
            [0, 2.481, 2.061],
            0.073,
            0.073,
            11,
        );

        builder.rod(m, 0xe9_e9_e9, [0, 2.207, 0.472], [0, 2.291, 0.887], 0.116, 0.116, 9);
        builder.rod(m, 0xcf_cf_ce, [0.173, 2.203, 0.461], [0.175, 2.284, 0.968], 0.035, 0.037, 7);

        for (const s of [-1, 1]) {
            builder.box(m, 0xc7_c8_c8, s * 0.384, 1.697, -2.689, 0.731, 0.179, 0.324);
            builder.box(m, 0xb5_b5_b5, s * 0.682, 2.051, 0.863, 0.421, 0.096, 0.431);
            builder.box(m, 0xd3_d3_d3, s * 0.674, 2.124, 0.861, 0.197, 0.064, 0.079);

            builder.rod(
                builder.matte,
                ash,
                [s * 0.042, 0.777, s * 1.734],
                [s * 0.036, 0.714, s * 2.347],
                0.13,
                0.14,
                9,
            );

            builder.orb(builder.matte, ash, 0, 0.551, 1.698 * s, 0.226, 0.166, 0.211, 11);
            builder.box(m, cream, s * 0.449, 0.702, -2.7, 0.222, 0.259, 0.211);
        }

        builder.rod(builder.matte, ash, [0, 0.501, 1.51], [0, 0.591, -1.62], 0.142, 0.149, 9);
        builder.box(m, 0xcc_cc_cc, 0, 1.353, -2.963, 1.896, 0.035, 0.041);
        builder.level();
    });
};
