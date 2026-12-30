import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x16_89_97;
const steel = 0xab_a8_a3;
const dark = 0x28_45_52;
const yellow = 0xf6_bd_33;
const white = 0xe6_e5_e3;
const stripe = 0xe2_df_d3;
const wood = 0xb6_60_23;
const red = 0xc9_36_26;
const ice = 0x83_ce_e1;

const rubber = (builder, x, z, w, d, hue) => {
    const nu = Math.ceil(w / 2.63),
        nv = Math.ceil(d / 2.846);

    const rows = Array.from({length: nv + 1}, (_, j) =>
        Array.from({length: nu + 1}, (_itemValue, i) => {
            const u = x + w * (i / nu - 0.5),
                v = z + d * (0.5 - j / nv);

            return [u, builder.ground(u, v) + 0.016, v];
        }),
    );

    builder.skin(builder.matte, hue, rows);
};

const bikeLoops = (builder, x, z, n) => {
    const {metal, box} = builder;

    builder.pose(x, builder.ground(x, z), z, 0, () => {
        box(metal, dark, 0, 0.076, 0, n * 0.588, 0.08, 0.134);

        for (let i = 0; i < n; i++) {
            const u = (i - (n - 1) * 0.5) * 0.599;

            builder.line(
                metal,
                dark,
                [
                    [u, 0, -0.31],
                    [u, 0.708, -0.31],
                    [u, 0.853, -0.191],
                    [u, 0.853, 0.172],
                    [u, 0.725, 0.31],
                    [u, 0.013, 0.31],
                ],
                0.052,
                0.051,
                7,
            );
        }
    });
};

export const buildSchool1Gate = builder => {
    const {box, metal} = builder;

    builder.pose(-6.688, builder.ground(-6.688, 69.384), 69.384, 0, () => {
        box(builder.matte, blue, 0, 1.967, 0, 12.722, 4.458, 3.713);
        box(metal, dark, 0, 4.225, 0, 12.881, 0.108, 3.829);
        box(builder.concrete, steel, 0, 0.052, 0.04, 12.749, 0.451, 3.738);

        for (let j = 0; j < 13; j++) {
            const u = (j - 6) * 1.017;
            box(metal, 0x0b_61_75, u, 2.184, 1.865, 0.021, 3.903, 0.03);
        }

        for (const y of [1.046, 1.972, 2.897, 3.371]) {
            box(metal, 0x14_63_73, 0, y, 1.859, 12.738, 0.027, 0.029);
        }

        for (const [x, w, k] of [
            [-5.133, 1.429, 1],
            [-3.243, 1.497, 1],
            [1.113, 1.389, 0],
            [4.053, 1.764, 1],
        ]) {
            box(metal, dark, x, 1.677, 1.879, w + 0.13, 3.344, 0.129);
            box(builder.glass, 0x57_72_7f, x, 1.673, 1.979, w, 3.193, 0.092);
            box(metal, dark, x, 2.474, 2.058, w, 0.093, 0.076);

            if (k) {
                for (const s of sides) {
                    box(metal, dark, x + s * (w * 0.5 - 0.096), 1.116, 2.056, 0.095, 2.528, 0.093);
                }

                box(metal, white, x - 0.372, 1.226, 2.098, 0.041, 0.641, 0.046);
                box(metal, dark, x, 0.262, 2.062, w, 0.395, 0.116);
            }
        }

        for (const s of sides) {
            box(builder.glass, 0x4a_69_75, s * 6.395, 1.898, -0.17, 0.094, 2.496, 1.853);
            box(metal, dark, s * 6.473, 1.898, -0.143, 0.053, 2.588, 0.056);
        }

        buildChannelLetters(
            builder,
            'ШКОЛА ПЕРВАЯ ТВОЯ ПЛАНЕТА',
            0,
            3.785,
            1.989,
            12.228,
            0.587,
            white,
            dark,
            0.093,
            1.495,
        );

        box(metal, 0x9e_ac_a9, 0.212, 1.476, 1.936, 2.136, 0.343, 0.066);
    });

    bikeLoops(builder, -17.777, 72.114, 7);
    bikeLoops(builder, 29.383, 62.029, 9);

    // cantilevered LED fittings around the schoolyard
    for (const [x, z, d] of [
        [-24.331, 53.79, 1],
        [15.724, 60.422, -1],
        [30.719, 27.522, -1],
        [48.817, -6.241, 1],
        [93.574, -8.178, -1],
        [78.271, -43.264, 1],
    ]) {
        const y = builder.ground(x, z);
        builder.drum(metal, dark, x, y + 3.99, z, 0.071, 8.272, 0.047, 8);
        box(metal, dark, x + d * 0.803, y + 8.07, z, 1.655, 0.089, 0.111);
        box(metal, dark, x + d * 1.573, y + 8.049, z, 0.613, 0.126, 0.316);

        box(
            builder.lamp,
            builder.light(0xff_f0_cb),
            x + d * 1.573,
            y + 7.976,
            z,
            0.482,
            0.034,
            0.218,
        );
    }
};

const ball = (builder, s) => {
    const {metal} = builder;
    const x = s * 2.345;

    builder.pose(
        x,
        2.792,
        0.074,
        0.273 * s,
        () => {
            builder.drum(metal, white, 0, 0, 0, 0.726, 0.079, 0.741, 12);
            builder.drum(metal, 0x48_43_50, 0, 0.05, 0, 0.286, 0.031, 0.286, 5);

            for (let j = 0; j < 5; j++) {
                const a = j * PI * 0.4 + 0.38;

                builder.drum(
                    metal,
                    0x4d_48_54,
                    0.56 * Math.cos(a),
                    0.045,
                    0.56 * Math.sin(a),
                    0.172,
                    0.028,
                    0.174,
                    5,
                    a,
                );
            }
        },
        1,
        1.251,
    );
};

const goalSlide = builder => {
    const {box, metal} = builder;

    for (const s of sides) {
        const x = s * 2.345;
        const h = s > 0 ? 1.071 : 0.849;

        for (const v of [-0.564, 0.574]) {
            for (const u of [-0.585, 0.593]) {
                box(metal, wood, x + u, 1.257, v, 0.11, 2.795, 0.109);
            }
        }

        box(metal, yellow, x, h, 0, 1.286, 0.166, 1.351);
        box(metal, red, x, h + 0.508, -0.529, 1.054, 0.994, 0.12);
        ball(builder, s);

        for (const d of sides) {
            box(metal, ice, x + d * 0.406, h + 0.542, 0.634, 0.246, 0.961, 0.232);

            builder.line(
                metal,
                ice,
                [
                    [x + d * 0.478, h + 0.208, 0.576],
                    [x + d * 0.478, 0.311, 2.274],
                    [x + d * 0.478, 0.264, 2.701],
                ],
                0.088,
                0.236,
            );
        }

        box(
            metal,
            steel,
            x,
            h * 0.5 + 0.089,
            1.411,
            0.858,
            0.057,
            Math.hypot(1.742, h - 0.127),
            0,
            Math.atan2(h - 0.179, 1.742),
        );

        box(metal, steel, x, 0.118, 2.498, 0.873, 0.047, 0.438, 0, 0.078);
    }

    box(metal, wood, 0, 0.911, 0, 3.662, 0.123, 1.166, 0, 0, 0.047);

    for (const s of sides) {
        const v = s * 0.553;

        for (let j = 0; j < 6; j++) {
            const x = -1.482 + 0.586 * j;
            box(metal, j % 2 ? red : yellow, x, 1.364 + x * 0.053, v, 0.571, 0.772, 0.095);
            box(metal, 0xbf_52_35, x, 1.41 + x * 0.053, v, 0.102, 0.456, 0.111);
        }
    }

    for (let i = 0; i < 5; i++) {
        box(
            metal,
            i % 2 ? blue : yellow,
            -2.323,
            0.126 + i * 0.164,
            -1.942 + i * 0.308,
            0.898,
            0.116,
            0.308,
        );
    }

    for (const u of [3.454, 4.293]) {
        const path = Array.from({length: 15}, (_, j) => [
            u,
            1.28 * Math.sin((j * PI) / 14),
            1.679 * Math.cos((j * PI) / 14),
        ]);

        builder.line(metal, steel, path, 0.059, 0.059, 6);

        if (u < 4) {
            for (let k = 1; k < 14; k++) {
                box(metal, dark, 3.874, path[k][1], path[k][2], 0.851, 0.039, 0.037);
            }
        }
    }
};

const track = builder => {
    const {metal, box} = builder;

    const x = 62.462,
        z = -25.242;

    rubber(builder, x, z, 68.32, 31.751, 0xa6_60_52);
    const point = (u, v, h = 0.041) => [x + u, builder.ground(x + u, z + v) + h, z + v];

    const shell = (r, h) =>
        sides.flatMap(s =>
            Array.from({length: 13}, (_, i) => {
                const a = PI * (i / 12 - 0.5);
                return point(s * (19.311 + r * Math.cos(a)), s * r * Math.sin(a), h);
            }),
        );

    {
        const ring = shell(11.781, 0.039);

        const opposite = ring.slice(13);
        opposite.reverse();
        builder.skin(builder.matte, 0x45_73_68, [ring.slice(0, 13), opposite], true);

        for (let j = 0; j < 4; j++) {
            const row = shell(11.941 + 0.958 * j, 0.057);
            builder.line(builder.matte, stripe, [...row, row[0]], 0.081, 0.039);
        }

        const center = Array.from({length: 27}, (_, i) =>
            point(3.683 * Math.cos((i * PI) / 13), 3.683 * Math.sin((i * PI) / 13), 0.082),
        );

        builder.line(builder.matte, stripe, center, 0.094, 0.041);

        for (const s of sides) {
            builder.line(
                builder.matte,
                stripe,
                [
                    [0, -10.187],
                    [21.889 * s, -10.187],
                    [21.889 * s, 10.187],
                    [0, 10.187],
                    [0, -10.187],
                ].map(t => point(...t, 0.077)),
                0.108,
                0.041,
            );

            builder.line(
                builder.matte,
                stripe,
                [
                    [21.868, -5.224],
                    [15.088, -5.224],
                    [15.088, 5.224],
                    [21.868, 5.224],
                ].map(([u, v]) => point(s * u, v, 0.078)),
                0.087,
                0.04,
            );
        }
    }

    for (const s of sides) {
        const [u, y, v] = point(22.219 * s, 0);

        for (const d of sides) {
            box(metal, white, u, y + 0.988, v + d * 1.66, 0.102, 2.252, 0.103);

            builder.rod(
                metal,
                white,
                [u, y + 2.058, v + d * 1.66],
                [u + 1.21 * s, y + 0.04, v + d * 1.66],
                0.071,
            );
        }

        box(metal, white, u, y + 2.048, v, 0.103, 0.119, 3.463);
        builder.level(199);

        for (let j = -7; j <= 7; j++) {
            const pz = v + j * 0.206;
            builder.rod(metal, steel, [u, y + 2.03, pz], [u + 1.218 * s, y + 0.027, pz], 0.015);
        }

        for (let j = 1; j <= 8; j++) {
            box(
                metal,
                steel,
                u + (1.221 * s * j) / 9,
                y + 2.04 - j * 0.224,
                v,
                0.017,
                0.017,
                3.274,
            );
        }

        builder.level();
    }
};

export const buildSchool1Playground = builder => {
    rubber(builder, -19.361, 57.354, 17.716, 12.103, 0x8d_bf_42);
    rubber(builder, 16.494, 56.839, 24.237, 12.349, 0xc8_38_74);
    builder.pose(-19.333, builder.ground(-19.333, 57.35), 57.35, -0.65, () => goalSlide(builder));

    for (const v of [54.363, 59.877]) {
        for (const x of [10.251, 21.632]) {
            const y = builder.ground(x, v);
            builder.drum(builder.matte, wood, x, y + 0.31, v, 0.291, 0.826, 0.291, 8);
            builder.drum(builder.matte, yellow, x, y + 0.753, v, 0.344, 0.127, 0.355, 8);
        }
    }

    track(builder);
};
