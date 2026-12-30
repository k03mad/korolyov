import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;

const ivory = 0xe6_e1_d6,
    red = 0xb4_32_24;

const black = 0x20_21_26,
    blue = 0x14_2e_70,
    grey = 0x70_75_75,
    steel = 0xa9_ab_ab;

const shutters = (builder, x, w, z, h, col) => {
    const {box, metal, matte, level, glass} = builder;
    box(matte, black, x, h * 0.5, z, w + 0.347, h + 0.237, 0.166);
    box(metal, col, x, h * 0.5, z + 0.091, w, h, 0.119);
    box(metal, black, x, 0.079, z + 0.164, w, 0.17, 0.126);

    for (const s of [-1, 1]) {
        box(metal, steel, x + s * (w * 0.5 + 0.147), h * 0.5, z + 0.133, 0.107, h + 0.3, 0.222);
    }

    box(metal, steel, x, h + 0.126, z + 0.119, w + 0.419, 0.088, 0.238);

    for (let n = 0; n < 3; n++) {
        box(
            glass,
            0x64_6a_71,
            x + (n - 1) * w * 0.301,
            h * 0.555,
            z + 0.181,
            w * 0.282,
            0.453,
            0.082,
        );
    }

    level(158);
    const n = Math.floor(h / 0.306);

    for (let i = 1; i < n; i++) {
        box(metal, 0x39_45_50, x, (i * h) / n, z + 0.154, w, 0.017, 0.041);
    }

    level();
};

const booth = (builder, x, z) => {
    const y = builder.ground(x, z);
    const {metal, matte, lamp, box, pose, level} = builder;

    pose(x, y, z, 0, () => {
        box(matte, grey, 0, 0.066, 0, 0.821, 0.203, 0.546);
        box(metal, ivory, 0, 1.127, 0, 0.678, 2.073, 0.251);
        box(matte, black, 0, 1.533, 0.134, 0.561, 0.971, 0.037);

        for (const dir of [-1, 1]) {
            builder.line(
                metal,
                red,
                [
                    [-0.45, 0.141, dir * 0.249],
                    [-0.45, 0.534, dir * 0.314],
                    [0.45, 0.534, dir * 0.314],
                    [0.45, 0.141, dir * 0.249],
                ],
                0.069,
                0.069,
                5,
            );
        }

        level(103);

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                i === 4 ? 0xec_ab_43 : grey,
                0.052,
                1.339 + i * 0.127,
                0.156,
                0.361,
                0.056,
                0.019,
            );

            box(
                lamp,
                builder.light(0xff_cc_66, 0.593),
                -0.181,
                1.339 + i * 0.127,
                0.157,
                0.046,
                0.069,
                0.021,
            );
        }

        level();
    });
};

const whiteGlass = 0xd6_d6_d1;

const carWash = builder => {
    const {box, metal, matte, lamp, light: lit, level, pose} = builder;

    const outline = [
        [-17.755, -7.943],
        [16.49, -7.942],
        [17.755, -2.951],
        [14.334, 7.894],
        [-17.717, 7.942],
    ];

    const tall = 9.178;
    const low = 5.246;
    buildGlassRoof(builder, outline, low, 0.59, blue, grey);

    for (let i = 0; i < outline.length; i++) {
        const [x, z] = outline[i],
            [u, v] = outline[(i + 1) % outline.length];

        const len = Math.hypot(u - x, v - z);

        pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            box(matte, 0xe5_dd_d0, 0, 2.253, -0.067, len + 0.067, 5.46, 0.163);
            box(metal, blue, 0, 4.797, 0.023, len + 0.153, 0.955, 0.153);
            box(metal, steel, 0, 0.103, 0.071, len + 0.027, 0.324, 0.083);
            level(199);
            const n = Math.round(len / 1.211);

            for (let j = 1; j < n; j++) {
                box(metal, 0x9c_9b_99, len * (j / n - 0.5), 2.176, 0.016, 0.018, 4.277, 0.035);
            }

            level();
        });
    }

    box(matte, 0xe7_e2_d4, -11.528, 6.968, 0, 12.41, 3.911, 15.796);
    box(metal, blue, -11.528, 8.668, 0, 12.595, 1.017, 15.914);
    box(metal, blue, -5.358, 4.793, 0, 0.178, 0.934, 15.952);

    for (let i = 0; i < 5; i++) {
        const x = -16.048 + i * 2.347;
        box(metal, steel, x, 6.624, 7.948, i % 2 ? 1.286 : 1.829, 1.896, 0.085);

        buildShopInterior(
            builder,
            i === 4 ? 24 : 7,
            x,
            6.664,
            8.018,
            i % 2 ? 1.166 : 1.697,
            1.746,
            0,
            0,
            1.783,
            0xb7_ba_be,
        );

        box(metal, whiteGlass, x, 6.688, 8.058, 0.064, 1.814, 0.063);
    }

    buildShopInterior(builder, 6, -14.942, 1.517, 8.017, 4.552, 2.817);

    for (const x of [-17.19, -15.782, -14.3, -13.131, -12.63]) {
        box(metal, ivory, x, 1.556, 8.071, 0.086, 2.939, 0.091);
    }

    box(metal, ivory, -14.937, 2.343, 8.051, 4.553, 0.084, 0.093);
    const doors = [-10.013, -4.915, 0.101, 5.157, 10.272];

    for (const [j, x] of doors.entries()) {
        shutters(builder, x, 3.482, 8.013, 3.251, 0x25_4d_86);
        box(metal, whiteGlass, x, 3.748, 8.113, 1.779, 0.398, 0.157);

        if (j >= 2) {
            box(matte, black, x, 4.113, 8.142, 0.347, 0.66, 0.186);

            for (const sign of [-1, 1]) {
                box(
                    lamp,
                    lit(sign < 0 ? 0x50_c9_7f : 0x75_23_19),
                    x,
                    4.109 + 0.144 * sign,
                    8.239,
                    0.148,
                    0.157,
                    0.029,
                );
            }

            box(metal, whiteGlass, x, 2.734, 8.327, 3.492, 0.119, 0.099);
            level(156);

            for (let n = -5; n <= 5; n++) {
                box(matte, red, x + n * 0.302, 2.734, 8.391, 0.173, 0.108, 0.028);
            }
        }

        level(159);
        const word = j < 2 ? `БОКС ${2 - j}` : 'РОБОТ';
        buildChannelLetters(builder, word, x, 3.709, 8.209, 1.491, 0.223, 0xb5_b7_c1, black, 0.046);
        level();
    }

    const badge = builder.graphic(
        'Туннельная мойка',
        512,
        512,
        ctx => {
            ctx.fillStyle = '#bd241b';
            ctx.beginPath();
            ctx.arc(256, 256, 247, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fff7e8';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(117, 229);
            ctx.lineTo(137, 201);
            ctx.lineTo(179, 194);
            ctx.lineTo(201, 146);
            ctx.lineTo(311, 146);
            ctx.lineTo(333, 194);
            ctx.lineTo(375, 201);
            ctx.lineTo(395, 229);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = '#fefbf5';

            for (let i = 0; i < 5; i++) {
                ctx.fillRect(174 + 39 * i, 73, 11, 45);
            }

            ctx.fillRect(28, 253, 456, 10);
            ctx.textAlign = 'center';
            ctx.font = '900 57px Arial';
            ctx.fillText('CAR WASH', 256, 335, 402);
        },
        true,
    );

    builder.panel(badge, 0xff_ff_ff, -6.719, 4.775, 8.365, 2.159, 2.159);
    buildChannelLetters(builder, 'АВТОМОЙКА', -13.323, 4.775, 8.102, 6.745, 0.483, 0xff_fc_f6);

    buildChannelLetters(
        builder,
        'РОБОТИЗИРОВАННАЯ   МОЙКА   24/7',
        4.547,
        4.771,
        8.097,
        15.827,
        0.486,
        0xff_ff_ff,
    );

    for (const x of [-14.115, -6.557, 0.041, 6.297, 13.652]) {
        const y = x < -6.46 ? tall : low;
        box(metal, grey, x, y + 0.22, 7.63, 0.085, 0.661, 0.062, -0.06, 0.351);
        box(metal, black, x, y + 0.493, 7.881, 0.758, 0.371, 0.086, 0, 0.641);
        box(lamp, lit(0xf1_f6_fc, 0.916), x, y + 0.442, 7.948, 0.682, 0.287, 0.069, 0, 0.64);
    }

    level(236);

    for (const x of [-2.496, 2.616, 7.776]) {
        booth(builder, x, 12.862);

        for (const sign of [-1, 1]) {
            const z = 13 + sign * 2.042;
            box(matte, ivory, x, builder.ground(x, z) + 0.034, z, 0.086, 0.025, 3.317);
        }
    }

    level();
};

// behind the corner of Lenina the lower bays and the service office have separate roof pitches
const workshop = builder => {
    const {box, metal, matte, level} = builder;

    const gable = (x, w, y, climb, tint) => {
        const a = Math.atan2(2 * climb, w),
            l = (w * 0.5) / Math.cos(a);

        for (const side of [-1, 1]) {
            box(
                metal,
                tint,
                x + side * w * 0.25,
                y + climb * 0.5,
                0,
                l + 0.314,
                0.156,
                13.08,
                0,
                0,
                -a * side,
            );

            box(
                metal,
                tint,
                x + side * w * 0.25,
                y + climb * 0.5,
                6.49,
                l + 0.328,
                0.245,
                0.263,
                0,
                0,
                -a * side,
            );
        }

        for (const dir of [-1, 1]) {
            builder.skin(matte, 0xcc_c6_bc, [
                [
                    [x - w * 0.5, y, 6.27 * dir],
                    [x + w * 0.5, y, 6.27 * dir],
                ],
                [
                    [x, y + climb, 6.27 * dir],
                    [x + 0.013, y + climb, 6.27 * dir],
                ],
            ]);
        }
    };

    box(matte, ivory, -3.321, 2.057, 0, 12.5, 4.899, 12.491);
    box(matte, 0xd3_c6_b3, 6.242, 1.684, 0, 6.636, 4.058, 12.527);
    gable(-3.321, 12.513, 4.489, 1.114, 0x4f_56_5f);
    gable(6.242, 6.637, 3.7, 1.711, 0x53_40_38);

    for (let i = 0; i < 2; i++) {
        shutters(builder, -6.519 + 5.733 * i, 4.133, 6.311, 2.962, 0x71_74_71);
    }

    buildChannelLetters(
        builder,
        'МОЙКА',
        -3.113,
        4.497,
        6.364,
        4.191,
        0.57,
        0xff_4c_35,
        0x69_1b_14,
        0.109,
    );

    buildChannelLetters(
        builder,
        'СЕРВИС',
        -6.419,
        3.676,
        6.368,
        3.123,
        0.421,
        0xff_60_3a,
        0x7d_20_1a,
        0.086,
    );

    buildChannelLetters(
        builder,
        'ШИНОМОНТАЖ',
        -0.783,
        3.676,
        6.368,
        4.418,
        0.374,
        0xff_60_3a,
        0x7d_20_1a,
        0.086,
    );

    box(metal, 0x42_2f_28, 6.267, 0.22, 6.33, 6.594, 0.612, 0.17);

    for (const x of [4.713, 6.186, 7.764]) {
        box(metal, black, x, 1.757, 6.359, 1.28, 1.871, 0.127);
        buildShopInterior(builder, 26, x, 1.75, 6.427, 1.138, 1.724, 0, 0, 1.631, 0x98_98_9b);
    }

    box(metal, 0x57_44_3a, 6.103, 3.179, 6.871, 6.16, 0.22, 1.298, 0, 0.18);
    level(201);

    for (const x of [3.483, 8.939]) {
        box(metal, 0x52_42_3a, x, 1.528, 7.253, 0.134, 3.317, 0.123);
    }

    for (const x of [-6.4, -0.8]) {
        box(builder.lamp, builder.light(0xe2_ed_fc, 1.415), x, 3.237, 6.57, 3.06, 0.066, 0.102);
    }

    level();
};

const shed = builder => {
    const {box, metal, matte} = builder;
    // the garage doors are in the short gable at the street end of the long workshop
    builder.pose(19.264, 0, -1.403, -PI * 0.5, () => workshop(builder));
    box(matte, 0xc0_c0_bc, -6.47, 2.211, 0, 38.32, 5.044, 16.314);
    box(metal, 0x1d_3c_7c, -0.342, 1.161, 0, 50.627, 2.876, 16.428);

    for (const s of [-1, 1]) {
        box(
            metal,
            0x5c_62_62,
            -6.528,
            5.286,
            s * 4.156,
            38.564,
            0.182,
            8.576,
            0,
            s > 0 ? 0.152 : -0.152,
        );
    }

    builder.skin(matte, 0xce_d2_d4, [
        [
            [-25.615, 4.675, -8.163],
            [-25.615, 4.675, 8.163],
        ],
        [
            [-25.615, 5.941, 0],
            [-25.615, 5.941, 0.013],
        ],
    ]);

    builder.level(234);

    for (let i = 0; i <= 24; i++) {
        box(metal, steel, -25.3 + i * 2.08, 2.302, 8.158, 0.032, 4.548, 0.108);
    }

    builder.level();
};

// distinctive striped stacks seen beyond the industrial block
const stacks = builder => {
    const {drum, matte, metal, box, pose, level} = builder;

    const pairs = [
        [-76.2, 46],
        [-58.4, 49],
        [-49.2, 51],
        [-39.7, 46.6],
        [-32.5, 35],
        [-26.1, 34.2],
        [35.8, 53.7],
    ];

    for (const [j, [x, h]] of pairs.entries()) {
        const slim = h < 38;
        const r = slim ? 1.31 : 1.946;

        pose(x, builder.ground(x, j % 2 ? 7 : -7), j % 2 ? 7 : -7, 0, () => {
            const n = 7;
            const dh = (h * 0.653) / n;
            drum(matte, 0x8c_81_76, 0, h * 0.186, 0, r * 1.29, h * 0.372, r, 12);

            for (let i = 0; i < n; i++) {
                const y = h * 0.347 + dh * (i + 0.5);
                drum(matte, i % 2 ? ivory : red, 0, y, 0, r, dh + 0.018, r, 12);
            }

            drum(metal, black, 0, h + 0.191, 0, r * 1.058, 0.372, r * 1.052, 12);

            box(
                builder.lamp,
                builder.light(0xff_3d_22, 1.418),
                0,
                h + 0.692,
                0.02,
                0.359,
                0.541,
                0.338,
            );

            level(697);

            for (const m of [0.424, 0.751, 0.958]) {
                drum(metal, grey, 0, h * m, 0, r + 0.39, 0.183, r + 0.39, 14);
                drum(metal, grey, 0, h * m + 0.896, 0, r + 0.366, 0.072, r + 0.366, 14);

                for (let i = 0; i < 10; i++) {
                    box(
                        metal,
                        grey,
                        Math.sin(0.628 * i) * (r + 0.314),
                        h * m + 0.428,
                        Math.cos(0.628 * i) * (r + 0.314),
                        0.074,
                        0.96,
                        0.073,
                    );
                }
            }

            for (const u of [-0.39, 0.39]) {
                box(metal, grey, u, h * 0.5, -r - 0.386, 0.073, h, 0.076);
            }

            level();
        });
    }
};

export const registerCarWashBays = (site, data) => {
    site(data.carWash, carWash, 587, 22);
    site(data.shed, shed, 561, 28);
    site(data.plant, stacks, 1607, 84);
};
