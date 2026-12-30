import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const alpine = 0xb3_d6_e5;
const silver = 0xcc_db_df;
const turquoise = 0x48_8b_a6;
const blue = 0x75_a8_ca;

// folded sheet metal over the pool and the paired entrance piers
const sheeting = (builder, w, base, top, z, n, color = blue, trim = alpine) => {
    buildElevation(builder, {
        w,
        base,
        h: top - base,
        z,
        n,
        width: 0,
        kind: wallStyle.panel,
        tile: wallFinish.rib,
        color,
    });

    const step = w / n;

    for (let i = 0; i <= n; i++) {
        const x = (i - n * 0.5) * step;

        builder.box(
            builder.metal,
            trim,
            x,
            0.5 * (top + base),
            z + 0.033,
            0.168,
            top - base,
            0.081,
        );

        if (i === n) {
            continue;
        }

        builder.level(164);

        builder.box(
            builder.metal,
            color,
            x + 0.5 * step,
            0.5 * (top + base),
            z + 0.014,
            0.049,
            top - base,
            0.064,
        );

        builder.level();
    }
};

const pediment = builder => {
    const {pose, metal, matte, lamp, box, panel, level} = builder;
    box(matte, 0x29_3d_49, 0, 1.695, 0.207, 15.843, 4.637, 0.41);
    buildShopInterior(builder, 31, -3.92, 2.183, 0.483, 7.84, 3.923, 0, 0, 1.857, 0xa0_b7_bc);
    buildShopInterior(builder, 6, 3.92, 2.183, 0.483, 7.84, 3.923, 0, 0, 1.652, 0xae_cc_d1);
    box(metal, silver, 0, 2.088, 0.553, 0.116, 3.488, 0.134);

    for (const s of [-1, 1]) {
        pose(
            s * 7.592,
            0,
            0.142,
            0,
            () => {
                box(metal, 0xd4_e0_e1, 0, 2.299, 0.472, 0.568, 5.132, 1.242);

                for (let j = -2; j <= 2; j++) {
                    box(metal, silver, 0.102 * j, 2.31, 1.112, 0.024, 4.994, 0.076);
                }
            },
            1,
            0,
            s * 0.188,
        );
    }

    for (const [x, width] of [
        [-3.211, 8.113],
        [4.918, 4.694],
    ]) {
        const white = 0xe7_ee_ed;

        for (const [i, tint] of [0xc5_43_39, 0x23_4d_9c, white].entries()) {
            box(metal, tint, x, 0.334 + i * 0.258, 0.615, width, 0.248, 0.199);
        }

        const n = x < 0 ? 6 : 3;

        for (let i = 0; i < n; i++) {
            box(metal, silver, x + width * ((i + 0.5) / n - 0.5), 2.079, 0.55, 0.067, 2.336, 0.125);
        }
    }

    for (let i = 0; i <= 12; i++) {
        box(metal, alpine, (i - 6) * 1.12, 3.227, 0.553, 0.059, 1.329, 0.133);
    }

    for (const y of [2.468, 3.824]) {
        box(metal, silver, 0, y, 0.594, 14.429, 0.088, 0.163);
    }

    buildRecessedEntry(builder, 1.677, 0.147, 0.612, 1.761, 2.278);
    box(matte, 0x93_90_8a, 0, -0.055, 1.096, 16.198, 0.396, 2.036);
    box(metal, turquoise, 0, 4.071, 1.186, 16.934, 0.964, 2.844);
    box(metal, 0x41_49_4b, 0, 3.578, 1.233, 16.471, 0.071, 2.651);

    for (const x of [-5.857, -2.337, 1.689, 5.967]) {
        box(lamp, 0xff_fc_de, x, 3.523, 1.638, 1.457, 0.043, 0.249);
    }

    for (let i = 0; i < 6; i++) {
        box(metal, 0x4f_97_ac, 0, 3.647 + i * 0.159, 2.617, 17.119, 0.061, 0.142);
    }

    const sign = builder.graphic(
        'orbita',
        1914,
        124,
        (ctx, w, h) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ff8055';
            ctx.font = '900 115px Arial';
            ctx.shadowColor = '#502d1e';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetY = 3;
            ctx.fillText('С П О Р Т К О М П Л Е К С', w / 2, h * 0.544, 1458);

            for (const s of [-1, 1]) {
                ctx.save();
                ctx.translate(w * 0.5 + s * 858, 63);
                ctx.rotate(-0.408);
                ctx.beginPath();
                ctx.arc(6, -26, 13, 0, Math.PI * 2);
                ctx.fill();
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';
                ctx.strokeStyle = ctx.fillStyle;
                ctx.lineWidth = 12;
                ctx.beginPath();
                ctx.moveTo(-44, -19);
                ctx.lineTo(-18, 1);
                ctx.lineTo(22, -6);
                ctx.lineTo(42, -30);
                ctx.moveTo(2, -3);
                ctx.lineTo(-7, 22);
                ctx.lineTo(-38, 30);
                ctx.moveTo(-7, 22);
                ctx.lineTo(18, 19);
                ctx.lineTo(32, 46);
                ctx.stroke();
                ctx.restore();
            }
        },
        true,
    );

    panel(sign, 0xf6_cb_b1, 0, 4.083, 2.701, 16.621, 0.923);

    pose(
        0,
        4.431,
        2.058,
        0,
        () => {
            box(matte, 0x4d_63_74, 0, 3.298, -0.193, 15.81, 6.607, 0.383);
            sheeting(builder, 15.843, 0.015, 6.602, 0.016, 6, 0x8d_b6_ce, 0xc0_e1_ed);
            box(metal, turquoise, 0, 6.663, -0.125, 16.037, 0.123, 0.731);
        },
        1,
        -0.221,
    );

    level(154);

    for (const x of [-4.117, -2.862, 0.521, 4.232]) {
        box(matte, x < 0 ? 0xff_fc_f4 : 0xd9_e8_ef, x, 1.786, 0.567, 0.393, 0.539, 0.034);

        for (let i = 0; i < 4; i++) {
            box(
                metal,
                i ? 0x72_86_99 : 0x9f_4f_3d,
                x,
                1.935 - 0.069 * i,
                0.589,
                0.262,
                0.015,
                0.013,
            );
        }
    }

    box(matte, 0x14_30_50, 6.293, 0.56, 1.63, 0.843, 0.826, 0.072, 0, -0.367);
    box(matte, 0x22_2c_31, 6.293, 0.56, 1.343, 0.848, 0.826, 0.069, 0, 0.367);
    panel(builder.letters('КОФЕ'), 0xf8_ec_da, 6.293, 0.624, 1.663, 0.692, 0.249, 0, -0.367);
    level();
};

export const buildOrbitaSportsCentre = builder => {
    const {box, metal, matte, level, pose} = builder;
    const side = 20.503;
    const d = 13.332;
    box(matte, 0x56_57_62, 0, 9.521, 0, side * 2 + 0.623, 0.169, d * 2 + 0.51);

    for (const s of [-1, 1]) {
        const face = s === 1;

        pose(0, 0, s * d, face ? 0 : PI, () => {
            box(builder.concrete, 0xaa_b9_c5, 0, 0.746, 0, 40.973, 2.869, 0.175);
            sheeting(builder, 40.923, 2.112, 7.636, 0.014, 14);

            buildGlassRibbon(
                builder,
                [
                    [-20.539, 0.013],
                    [20.539, 0.013],
                ],
                7.624,
                9.061,
                {unit: 4, n: 28, rows: 1, lift: true, tint: silver, seed: 0.842},
            );

            box(metal, 0x68_9d_bc, 0, 9.246, 0.041, 41.075, 0.445, 0.18);

            for (const dir of [-1, 1]) {
                const end = 19.238 * dir;
                box(matte, 0x43_75_8b, end, 5.602, 0.084, 2.793, 6.895, 0.12);

                buildGlassRibbon(
                    builder,
                    [
                        [end - 1.304, 0.164],
                        [end + 1.304, 0.164],
                    ],
                    2.222,
                    9.024,
                    {unit: 1, n: 2, rows: 4, lift: true, tint: silver},
                );

                for (let i = 0; i <= 4; i++) {
                    box(metal, alpine, end, 2.173 + i * 1.718, 0.181, 2.715, 0.077, 0.102);
                }

                box(metal, silver, end - dir * 1.376, 5.576, 0.129, 0.124, 7.011, 0.169);
            }

            box(metal, turquoise, 0, 9.52, 0.184, 41.271, 0.139, 0.671);

            if (face) {
                pose(4.391, 0, 0.143, 0, () => pediment(builder));
                addAddressPlate(builder, 'проспект Королёва', '14А', 15.623, 3.491, 0.213);

                for (const [x, h] of [
                    [15.373, 1.092],
                    [-11.536, 1.272],
                ]) {
                    box(matte, 0x3e_4b_54, x, h * 0.5, 0.216, 0.642, h, 0.412);

                    for (let j = 0; j < 7; j++) {
                        box(metal, 0x88_a1_a7, x, 0.273 + j * 0.084, 0.424, 0.588, 0.043, 0.078);
                    }
                }
            } else {
                box(metal, 0x37_49_57, -6.281, 1.227, 0.22, 2.028, 2.417, 0.297);
                buildRecessedEntry(builder, -6.287, 0.025, 0.386, 1.897, 2.291, silver);
                box(metal, 0x60_81_97, -6.291, 2.517, 0.628, 2.614, 0.109, 1.385);
            }

            level(271);

            for (const y of [9.814, 10.131]) {
                box(metal, 0x50_5e_66, 0, y, -0.066, 40.987, 0.045, 0.045);
            }

            for (let j = -11; j <= 11; j++) {
                box(metal, 0x39_46_4d, j * 1.842, 9.807, -0.069, 0.046, 0.712, 0.042);
            }

            for (const x of [-17.762, -11.947, 11.947, 17.762]) {
                if (face && x === 11.947) {
                    continue;
                }

                box(metal, 0xb5_c2_c6, x, 4.769, 0.132, 0.134, 8.678, 0.14);
            }

            level();
        });

        pose(side * s, 0, 0, -s * PI * 0.5, () => {
            box(builder.concrete, 0xa3_b7_c5, 0, 0.746, 0, 26.826, 2.868, 0.272);
            box(matte, 0x51_67_7b, 0, 5.973, -0.086, 26.64, 7.078, 0.17);

            pose(
                0,
                2.112,
                0.071,
                0,
                () => {
                    buildGlassRibbon(
                        builder,
                        [
                            [-13.328, 0.018],
                            [13.328, 0.018],
                        ],
                        0,
                        1.226,
                        {unit: 2, n: 16, rows: 1, lift: true, tint: silver},
                    );

                    sheeting(builder, 26.656, 1.194, 9.091, 0, 9, blue, alpine);
                    box(metal, turquoise, 0, 9.081, -0.051, 26.987, 0.118, 0.518);
                    box(metal, 0x5d_81_95, 0, 1.243, 0.086, 26.847, 0.133, 0.137);
                },
                1,
                0.218,
            );

            for (const dir of [-1, 1]) {
                const x = 13.348 * dir;

                builder.skin(metal, 0x67_99_ba, [
                    [
                        [x, 2.099, 0],
                        [x, 2.099, 0.078],
                    ],
                    [
                        [x, 9.608, -0.172],
                        [x, 10.983, 2.049],
                    ],
                ]);

                box(metal, silver, x, 6.616, 1.077, 0.183, 9.121, 0.164, 0, 0.218);
            }

            box(matte, 0x57_7a_8d, 0, 10.226, 1.014, 26.798, 0.178, 2.552, 0, -0.588);
        });
    }

    level(458);

    for (const x of [-16.146, -13.769, 14.645]) {
        box(metal, 0xa4_ae_b5, x, 10.039, -9.438, 1.356, 0.92, 1.221);
        box(metal, 0x7d_8f_97, x, 10.607, -9.438, 1.547, 0.111, 1.414);
    }

    level();
};
