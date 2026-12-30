import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {random} from '../../../../core/planar.js';
import {buildStoneRelief} from '../memorials/stone-carvings.js';

const {PI} = Math;

const milk = 0xff_fc_f4,
    plaster = 0xec_e9_e3,
    soffit = 0xc9_c5_b9;

const trim = 0x5b_48_3c;
const leaf = 0x72_43_2a;
const wood = 0x50_32_1d;
const slate = 0x60_59_58;
const ridge = 0x44_3d_36;
const rail = 0x4e_47_3c;
const shade = 0x23_24_26;

const arch = (builder, m, tint, x, y, z, width, height, cap = width * 0.5) => {
    const n = 19;

    const lip = Array.from({length: n}, (_, j) => {
        const a = (PI * j) / (n - 1);
        return [x - 0.5 * width * Math.cos(a), y + cap * Math.sin(a), z];
    });

    builder.skin(m, tint, [lip.map(([pointX, , pointZ]) => [pointX, y - height, pointZ]), lip]);
    return lip;
};

const windowArch = (builder, x, y, z, w, h, balcony = false) => {
    const {w: sky, porcelain, metal, matte} = builder;
    const lit = sky.time && Math.cos(x * 7.9 + z * 2.941) > 0.153;
    const color = lit ? 0xc9_9d_54 : shade;
    const spring = y + h - w * 0.422;

    const outer = arch(
        builder,
        porcelain,
        soffit,
        x,
        spring,
        z + 0.014,
        w + 0.116,
        h - w * 0.423 + 0.069,
        0.506 * w,
    );

    const inner = arch(
        builder,
        lit ? builder.lamp : matte,
        color,
        x,
        spring,
        z + 0.031,
        w,
        h - w * 0.423,
        w * 0.423,
    );

    builder.level(282);
    builder.skin(porcelain, 0xb7_b5_af, [inner, outer]);
    builder.line(metal, trim, inner, 0.049, 0.043);

    for (const s of [-1, 1]) {
        builder.box(
            metal,
            wood,
            x + s * w * 0.499,
            (y + spring) * 0.5,
            z + 0.073,
            0.049,
            spring - y,
            0.063,
        );
    }

    for (let i = 1, n = w > 1 ? 4 : 2; i < n; i++) {
        builder.box(
            metal,
            trim,
            x + w * (i / n - 0.5),
            y + h * 0.465,
            z + 0.069,
            0.034,
            h * 0.907,
            0.034,
        );
    }

    builder.box(metal, trim, x, spring, z + 0.056, w, 0.057, 0.071);
    builder.box(metal, ridge, x, y, z + 0.101, w + 0.214, 0.071, 0.282);

    if (balcony) {
        for (let i = 0; i < 5; i++) {
            builder.box(
                metal,
                rail,
                x + (i - 2) * 0.184 * w,
                y + 0.347,
                z + 0.113,
                0.023,
                0.813,
                0.027,
            );
        }

        for (const dy of [0.106, 0.74]) {
            builder.box(metal, rail, x, y + dy, z + 0.121, w, 0.047, 0.048);
        }

        builder.drum(
            builder.metal,
            0xb1_8a_42,
            x,
            spring - 0.217,
            z + 0.041,
            0.239,
            0.372,
            0.116,
            14,
        );

        builder.rod(metal, rail, [x, spring - 0.183, z], [x, spring + w * 0.343, z], 0.031);
    }

    builder.level();
};

const arc = (r, z) =>
    Array.from({length: 27}, (_, j) => {
        const a = (j * PI) / 26;
        return [Math.cos(a) * r, 3.151 + r * Math.sin(a), z];
    });

const door = (builder, x, y, z, w = 2.353) => {
    const {metal, box, matte, porcelain} = builder;

    builder.pose(x, y, z, 0, () => {
        const r = w * 0.5;
        const h = 2.708;

        for (const s of [-1, 1]) {
            box(porcelain, plaster, s * (r + 0.611), 1.481, -0.749, 0.834, 3.396, 1.533);
            box(porcelain, milk, s * (r + 0.827), 1.632, 0.016, 0.411, 3.04, 0.092);
            box(porcelain, soffit, s * (r + 0.581), 0.084, -0.783, 0.884, 0.299, 1.571);
            box(porcelain, milk, s * (r + 0.626), 3.124, -0.792, 0.946, 0.188, 1.764);
        }

        for (const [a, b, d, col] of [
            [r + 0.183, r + 0.336, -0.147, soffit],
            [r + 0.336, r + 0.784, -0.067, plaster],
            [r + 0.784, r + 0.993, 0.053, milk],
            [r + 0.993, r + 1.052, 0.167, ridge],
        ]) {
            const f = arc(a, d),
                g = arc(b, d);

            builder.skin(porcelain, col, [g, f]);
            builder.skin(porcelain, col, [f, arc(a, -1.526)]);
            builder.skin(metal, col === ridge ? slate : col, [arc(b, -1.526), g]);
        }

        arch(builder, matte, wood, 0, h, -0.188, w + 0.147, h, 0.632);
        arch(builder, matte, leaf, 0, h, -0.156, w, h, 0.567);
        box(matte, trim, 0, h * 0.53, -0.115, 0.048, h * 1.168, 0.067);
        builder.level(219);

        for (const s of [-1, 1]) {
            for (let j = 0; j < 9; j++) {
                box(
                    matte,
                    j % 2 ? 0x6a_3d_22 : 0x75_47_2b,
                    (s * (j + 0.5) * r) / 9,
                    h * 0.479,
                    -0.121,
                    r * 0.104,
                    h * 0.956,
                    0.018,
                );
            }

            for (const hy of [0.248, 1.333, 2.489]) {
                box(matte, wood, s * r * 0.5, hy, -0.073, r - 0.17, 0.078, 0.073);
            }

            for (const hu of [0.102, r - 0.127]) {
                box(matte, wood, s * hu, h * 0.499, -0.071, 0.074, h * 0.963, 0.079);
            }

            box(metal, 0xb1_85_43, s * 0.171, 1.203, 0.018, 0.052, 0.432, 0.078);
            box(metal, 0xa0_7b_44, s * 0.226, 1.238, 0.066, 0.148, 0.038, 0.057);
        }

        box(matte, 0xf1_df_bd, -0.659, 1.698, -0.057, 0.392, 0.472, 0.018);

        for (let i = 0; i < 8; i++) {
            box(matte, 0x64_50_43, -0.66, 1.56 + i * 0.044, -0.043, 0.272, 0.009, 0.006);
        }

        builder.level();

        for (let i = 0; i < 3; i++) {
            const dz = 0.86 - i * 0.316;

            box(
                porcelain,
                i % 2 ? 0xca_c1_b2 : 0xbc_b2_a4,
                0,
                -0.441 + i * 0.117,
                dz - 0.732,
                4.311,
                0.511,
                1.564,
            );

            box(metal, 0x73_5f_4a, 0, -0.189 + i * 0.117, dz + 0.05, 4.336, 0.029, 0.087);
        }
    });
};

const roof = (builder, x, z, d, w, h, b, eaves = true) => {
    builder.pose(x, 0, z, 0, () => {
        buildStoneRelief(
            builder,
            builder.porcelain,
            plaster,
            [
                [-w, 0],
                [w, 0],
                [w, h],
                [0, h + b],
                [-w, h],
            ],
            -d,
            d,
            0.008,
        );

        const length = Math.hypot(w + 0.23, b + 0.075);

        for (const s of [-1, 1]) {
            const a = -s * Math.atan2(b + 0.075, w + 0.23);

            builder.box(
                builder.metal,
                slate,
                s * (w + 0.231) * 0.5,
                h + (b + 0.086) * 0.5,
                0,
                length + 0.075,
                0.131,
                d * 2 + 0.588,
                0,
                0,
                a,
            );

            for (const v of [-1, 1]) {
                builder.box(
                    builder.metal,
                    ridge,
                    s * (w + 0.231) * 0.5,
                    h + (b + 0.085) * 0.5,
                    v * (d + 0.291),
                    length + 0.092,
                    0.184,
                    0.076,
                    0,
                    0,
                    a,
                );
            }

            builder.box(
                builder.porcelain,
                milk,
                s * (w - 0.036),
                h - 0.132,
                0,
                0.373,
                0.196,
                d * 2 + 0.123,
            );

            if (!eaves) {
                continue;
            }

            builder.level(253);

            for (let i = 0, n = Math.round(d * 3.13); i <= n; i++) {
                builder.box(
                    builder.metal,
                    ridge,
                    s * (w + 0.231) * 0.5,
                    h + (b + 0.23) * 0.5,
                    (i / n - 0.5) * (2 * d + 0.311),
                    length,
                    0.029,
                    0.019,
                    0,
                    0,
                    a,
                );
            }

            builder.rod(
                builder.metal,
                trim,
                [s * (w + 0.253), h - 0.074, -d - 0.242],
                [s * (w + 0.253), h - 0.074, d + 0.242],
                0.136,
                0.129,
                8,
            );

            for (const v of [-1, 1]) {
                const u = (w + 0.064) * s;
                const t = v * (d - 0.092);

                builder.line(
                    builder.metal,
                    trim,
                    [
                        [u + 0.034 * s, 0.266, t],
                        [u, 0.422, t],
                        [u, h - 0.488, t],
                        [u + 0.233 * s, h - 0.161, t],
                    ],
                    0.079,
                    0.079,
                    7,
                );
            }

            builder.level();
        }

        builder.rod(
            builder.metal,
            ridge,
            [0, h + b + 0.11, -d - 0.317],
            [0, h + b + 0.11, d + 0.317],
            0.148,
            0.163,
            7,
        );
    });
};

const tin = builder =>
    builder.graphic('church scales', 1024, 384, (ctx, w, h) => {
        const rnd = random(81_744);
        ctx.fillStyle = '#484c56';
        ctx.fillRect(0, 0, w, h);

        for (let j = 0; j <= 32; j++) {
            for (let i = -1; i <= 86; i++) {
                const x = (i + 0.5 * (j % 2)) * 12,
                    y = h - 12 * j;

                const grey = 161 + Math.floor(43 * rnd());
                ctx.fillStyle = `rgb(${grey},${grey + 6},${grey + 11})`;
                ctx.beginPath();
                ctx.moveTo(x, y - 2);
                ctx.lineTo(x + 6, y + 5);
                ctx.lineTo(x + 12, y - 2);
                ctx.lineTo(x + 12, y - 15);
                ctx.lineTo(x, y - 15);
                ctx.fill();
            }
        }
    });

const silverDome = (builder, x, z, y, r, tower, glaze, cross) => {
    builder.pose(x, y, z, 0, () => {
        const {porcelain, drum, metal} = builder;
        drum(porcelain, milk, 0, tower * 0.5, 0, r * 0.814, tower, r * 0.814, 32);
        drum(porcelain, plaster, 0, tower - 0.327 * r, 0, r * 0.853, r * 0.056, r * 0.857, 34);
        drum(porcelain, milk, 0, tower - 0.154 * r, 0, r * 0.874, r * 0.272, r * 0.928, 34);
        drum(metal, ridge, 0, tower - 0.011 * r, 0, r * 0.96, r * 0.042, r * 0.949, 34);
        const innerShade = 0x25_30_3a;

        for (let i = 0; i < 10; i++) {
            builder.pose(0, 0, 0, i * PI * 0.2, () => {
                builder.box(
                    porcelain,
                    soffit,
                    0,
                    tower * 0.48,
                    r * 0.806,
                    r * 0.108,
                    r * 0.65,
                    r * 0.065,
                );

                builder.box(
                    builder.matte,
                    innerShade,
                    0,
                    tower * 0.48,
                    r * 0.838,
                    r * 0.074,
                    r * 0.636,
                    r * 0.014,
                );
            });
        }

        const rows = [
            [0.871, 0],
            [0.965, 0.167],
            [1, 0.376],
            [0.962, 0.627],
            [0.829, 0.877],
            [0.614, 1.105],
            [0.377, 1.293],
            [0.191, 1.484],
            [0.087, 1.661],
            [0.024, 1.872],
        ];

        builder.skin(
            glaze,
            0xca_cf_e0,
            rows.map(([d, h]) =>
                Array.from({length: 45}, (_, j) => {
                    const a = (j * PI) / 22;

                    return [
                        r * d * Math.sin(a),
                        tower + r * h,
                        r * d * Math.cos(a),
                        j / 44,
                        h / 1.872,
                    ];
                }),
            ),
            false,
            ([, skinY]) => 0.718 + 0.3 * Math.min(1, (skinY - tower) / r),
        );

        for (const d of [0.022, 0.093, 0.166]) {
            drum(
                metal,
                0x71_70_75,
                0,
                tower + r * d,
                0,
                r * (0.882 + d * 0.62),
                r * 0.034,
                r * (0.906 + d * 0.53),
                37,
            );
        }

        const top = tower + r * 1.784;
        const gold = 0xf5_c9_63;
        builder.orb(builder.gold, gold, 0, top, 0, 0.096 * r, 0.11 * r, 0.096 * r, 11);
        drum(builder.gold, gold, 0, top + r * 0.174, 0, r * 0.053, r * 0.269, 0.036 * r, 10);

        builder.pose(
            0,
            top + 0.199 * r,
            0,
            0,
            () => {
                builder.rod(builder.gold, gold, [0, 0, 0], [0, 1.567, 0], 0.09, 0.098, 8);

                builder.rod(
                    builder.gold,
                    gold,
                    [-0.659, 0.872, 0],
                    [0.659, 0.872, 0],
                    0.087,
                    0.098,
                    8,
                );

                for (const [u, v] of [
                    [0, 1.531],
                    [-0.642, 0.873],
                    [0.642, 0.873],
                    [0, 0.269],
                    [0, 0.867],
                ]) {
                    builder.orb(builder.gold, gold, u, v, 0, 0.106, 0.106, 0.104, 9);
                }
            },
            cross,
        );
    });
};

const mosaic = builder => {
    const fresco = builder.graphic(
        'porch mosaic',
        432,
        344,
        (ctx, w, h) => {
            const rng = random(8272);

            const circle = (x, y, r, fill) => {
                ctx.fillStyle = fill;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 2 * PI);
                ctx.fill();
            };

            const rectangle = (x, y, rectangleWidth, rectangleHeight, tint) => {
                ctx.fillStyle = tint;
                ctx.fillRect(x, y, rectangleWidth, rectangleHeight);
            };

            ctx.beginPath();
            ctx.moveTo(0, h);
            ctx.lineTo(0, 81);
            ctx.lineTo(216, 0);
            ctx.lineTo(w, 81);
            ctx.lineTo(w, h);
            ctx.arc(216, 477, 222, -0.646, PI + 0.646, true);
            ctx.clip();
            rectangle(0, 0, w, h, '#7f949e');
            rectangle(0, 76, w, 11, '#aa8b64');

            for (let i = 0; i < 10; i++) {
                const x = 22 + 43 * i,
                    y = 142 + rng() * 19;

                circle(x, y, 21, '#c4ad78');
                circle(x, y + 5, 14, '#885943');
                rectangle(x - 15, y + 20, 31, 158, i % 2 ? '#55566b' : '#b9866a');
                rectangle(x - 11, y + 25, 8, 105, '#cfbda2');
            }

            circle(216, 102, 51, '#dfb349');
            circle(216, 102, 43, '#f3d16d');
            circle(216, 107, 29, '#7d5035');
            circle(216, 113, 22, '#bb7b55');
            rectangle(177, 145, 78, 144, '#ba4730');
            rectangle(207, 163, 43, 117, '#487cab');
            rectangle(186, 159, 11, 79, '#eeaa47');

            for (let i = 0; i < 9481; i++) {
                const x = rng() * w,
                    y = rng() * h;

                rectangle(x, y, 3.8, 3.7, rng() > 0.518 ? '#ffedbe39' : '#241d2825');
            }
        },
        true,
    );

    builder.panel(fresco, 0xf7_e5_d7, 0.6, 5.711, 14.817, 3.667, 3.104);
};

const sanctuary = builder => {
    const {box, porcelain, metal} = builder;
    const glaze = tin(builder);
    roof(builder, 0.592, 0.109, 14.689, 5.863, 5.902, 1.899);
    box(porcelain, milk, 0.612, 0.171, 0.118, 11.842, 0.998, 29.476);

    for (const s of [-1, 1]) {
        const z = s * 10.095;
        box(porcelain, plaster, -7.171, 2.284, z, 4.311, 5.116, 8.633);
        box(porcelain, soffit, -7.161, 0.041, z, 4.462, 0.973, 8.914);

        builder.pose(-7.176, 0, z, -PI * 0.5, () => {
            roof(builder, 0, 0, 2.172, 4.328, 4.776, 1.237);

            for (const x of [-2.316, 0.012, 2.311]) {
                windowArch(builder, x, 2.716, 2.224, 0.915, 1.584);
            }
        });

        box(porcelain, plaster, 7.618, 2.121, z, 3.149, 4.782, 8.343);
        box(metal, slate, 7.817, 4.82, z, 3.214, 0.196, 8.997, 0, 0, -0.335);

        for (const x of [-4.578, 5.718]) {
            box(porcelain, milk, x, 3.054, s * 14.835, 0.385, 5.807, 0.271);
        }

        builder.pose(0.588, 0, 0, s * PI * 0.5, () => {
            const v = s > 0 ? 5.821 : 5.964;

            for (const x of [-4.775, 0, 4.775]) {
                builder.pose(x, 0, v, 0, () => {
                    roof(builder, 0, 0, s > 0 ? 0.621 : 2.748, 2.422, 5.938, 1.398, false);
                    const front = s > 0 ? 0.644 : 2.801;

                    if (x === 0 && s > 0) {
                        windowArch(builder, 0.011, 4.904, front, 0.519, 0.781);
                        door(builder, 0.017, 0.399, front + 1.322, 2.003);
                    } else {
                        windowArch(builder, 0, 3.295, front, 0.588, 2.094);
                    }
                });
            }

            windowArch(builder, 10.625, 2.116, 8.753, 0.805, 1.777);
            windowArch(builder, -10.625, 2.116, 8.753, 0.805, 1.777);
        });
    }

    windowArch(builder, -3.884, 3.246, 14.836, 1.357, 1.76, true);
    windowArch(builder, -2.208, 3.246, 14.836, 1.236, 1.76, true);
    windowArch(builder, 4.126, 4.472, 14.833, 0.621, 1.126);
    windowArch(builder, 4.818, 1.787, 14.829, 0.639, 1.08);

    // gabled side entrance and the two small bell lanterns
    builder.pose(-7.051, 0, 14.47, 0, () => {
        roof(builder, 0, 0, 1.385, 2.167, 3.169, 1.129);
        arch(builder, builder.matte, wood, 0, 2.072, 1.416, 1.419, 2.078, 0.69);
        box(metal, trim, 0, 1.117, 1.442, 0.104, 2.325, 0.041);
        box(porcelain, milk, 0, 0.082, 1.637, 2.663, 0.299, 0.787);
    });

    silverDome(builder, 0.592, 0.546, 7.353, 2.993, 3.406, glaze, 1.342);
    silverDome(builder, -4.113, 11.133, 6.374, 0.868, 1.321, glaze, 0.843);
    silverDome(builder, -4.412, -11.634, 6.278, 0.771, 1.114, glaze, 0.716);
    door(builder, 0.593, 0.349, 16.319);
    builder.level(331);
    mosaic(builder);
    builder.level();

    builder.pose(0.55, 0, -14.694, PI, () => {
        for (const x of [-3.483, 0, 3.483]) {
            windowArch(builder, x, 2.171, 0.252, 0.708, 2.283);
        }
    });
};

const annex = builder => {
    const {box, porcelain, metal, matte} = builder;

    builder.pose(12.676, 0.016, 16.909, 0, () => {
        box(porcelain, plaster, 0, 1.35, 0, 10.379, 3.488, 6.911);
        box(matte, 0x80_69_58, 0, 0.138, 0, 10.418, 0.628, 6.977);
        box(matte, leaf, 0, 2.647, 0, 10.412, 0.863, 6.992);

        for (const s of [-1, 1]) {
            box(metal, slate, 0, 4.023, s * 1.854, 11.047, 0.195, 4.193, 0, s * 0.457);
            box(metal, ridge, 0, 3.103, s * 3.742, 11.218, 0.241, 0.124);

            builder.pose(s * 5.182, 0, 0, -s * PI * 0.5, () => {
                buildStoneRelief(
                    builder,
                    porcelain,
                    plaster,
                    [
                        [-3.457, 2.762],
                        [3.457, 2.762],
                        [0, 4.886],
                    ],
                    -0.074,
                    0.058,
                    0.013,
                );

                for (const x of [-1.01, 1.023]) {
                    windowArch(builder, x, 1.41, 0.11, 0.843, 1.304);
                }
            });
        }

        for (let i = -1; i <= 1; i++) {
            const x = i * 2.761;
            box(matte, wood, x, 2.067, 3.536, 2.407, 1.674, 0.071);

            for (let j = -1; j <= 1; j++) {
                const u = x + j * 0.761;
                box(builder.glass, 0x4f_43_40, u, 2.073, 3.599, 0.679, 1.398, 0.069);
                box(matte, wood, u, 2.324, 3.647, 0.728, 0.068, 0.042);
                box(metal, ridge, u, 2.052, 3.654, 0.059, 1.362, 0.037);
            }
        }
    });
};

const squareFence = builder => {
    for (const [x, u, count] of [
        [-10.62, -0.772, 6],
        [1.84, 10.43, 5],
    ]) {
        const step = (u - x) / count;

        for (let i = 0; i <= count; i++) {
            const a = x + i * step;
            const z = 26.975;
            const y = builder.ground(a, z);
            const k = i === 0 || i === count ? 1.557 : 1;
            builder.box(builder.metal, rail, a, y + 0.638, z, 0.088 * k, 1.647, 0.088 * k);

            builder.orb(
                builder.metal,
                0xb7_9b_5a,
                a,
                y + 1.512,
                z,
                0.072 * k,
                0.089 * k,
                0.071 * k,
                9,
            );

            if (i === count) {
                continue;
            }

            const x1 = a + step;

            for (const h of [0.14, 0.244, 1.126, 1.281]) {
                builder.rod(builder.metal, rail, [a, y + h, z], [x1, y + h, z], 0.032);
            }

            builder.level(249);

            builder.line(
                builder.metal,
                rail,
                [
                    [a, y + 0.672, z],
                    [a + step * 0.5, y + 1.242, z],
                    [x1, y + 0.672, z],
                    [a + step * 0.5, y + 0.215, z],
                    [a, y + 0.672, z],
                ],
                0.032,
            );

            builder.rod(builder.metal, rail, [a, y + 0.22, z], [x1, y + 1.152, z], 0.029);
            builder.rod(builder.metal, rail, [a, y + 1.151, z], [x1, y + 0.219, z], 0.029);
            builder.level();
        }
    }
};

export const buildVladimirChurch = builder => {
    sanctuary(builder);
    annex(builder);
    squareFence(builder);
    const {lights, benches} = builder.data.vladimir;

    for (const [x, z, b] of benches) {
        streetPart(
            builder,
            x,
            z,
            'bench',
            () => buildYardSeat(builder, x, z, -PI * 0.5, 0, 0x99_4e_2e),
            builder.ground(x, z),
            b,
        );
    }

    for (const [x, z] of lights) {
        const y = builder.ground(x, z);
        const head = y + 3.74;
        builder.drum(builder.metal, rail, x, y + 1.932, z, 0.081, 4.241, 0.046, 8);
        builder.drum(builder.metal, ridge, x, y + 0.347, z, 0.137, 1.039, 0.111, 10);
        builder.rod(builder.metal, rail, [x - 0.831, head, z], [x + 0.831, head, z], 0.068);

        for (const s of [-1, 1]) {
            const u = x + s * 0.763;
            const h = head + 0.261;
            builder.rod(builder.metal, rail, [u, head, z], [u, h, z], 0.064, 0.067);
            builder.orb(builder.porcelain, 0xe9_e5_d9, u, h, z, 0.211, 0.257, 0.211, 11);
            builder.drum(builder.metal, ridge, u, h + 0.206, z, 0.302, 0.113, 0.124, 12);
        }
    }
};
