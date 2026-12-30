import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildCloverSign,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const tan = 0xe1_ca_aa;
const iron = 0x5a_5a_55;
const milk = 0xff_ef_cf;
const red = 0xe8_27_20;
const tin = 0xbc_be_ba;
const wood = 0x94_61_42;

const outline = [
    [43.68, -23.83],
    [44.01, 24.04],
    [23.56, 23.54],
    [23.29, 18.43],
    [-43.88, 17.81],
    [-44.01, -20.21],
    [24.09, -20.21],
    [24.08, -24.04],
];

const parapet = 5.823,
    top = 7.526;

const circleBadge = (builder, x, y, z) => {
    const front = builder.graphic(
        'podlipki-basket',
        256,
        256,
        ctx => {
            ctx.lineWidth = 8;
            ctx.strokeStyle = '#211f20';
            ctx.fillStyle = '#ffe9be';
            ctx.beginPath();
            ctx.arc(128, 128, 121, 0, 2 * PI);
            ctx.fill();
            ctx.clip();

            const petal = (petalX, petalY, w, h, angle, tint) => {
                ctx.fillStyle = tint;
                ctx.beginPath();
                ctx.ellipse(petalX, petalY, w, h, angle, 0, 2 * PI);
                ctx.fill();
                ctx.stroke();
            };

            petal(66, 69, 51, 59, -0.76, '#e34d32');
            petal(108, 11, 45, 34, 0.16, '#32904b');
            petal(157, 87, 28, 72, 0.25, '#4e9bb7');
            petal(204, 93, 26, 54, 0.36, '#399859');
            petal(174, 184, 100, 36, -0.96, '#db1d34');
            petal(55, 186, 58, 87, -0.37, '#e89e00');
            petal(39, 138, 69, 16, 0.22, '#ffb700');
            petal(188, 40, 44, 12, -0.14, '#5ea25b');
            ctx.lineWidth = 17;
            ctx.beginPath();
            ctx.arc(128, 128, 121, 0, 2 * PI);
            ctx.stroke();
        },
        true,
    );

    builder.pose(
        x,
        y,
        z,
        0,
        () => builder.drum(builder.metal, 0x38_2e_28, 0, 0, 0, 1.023, 0.187, 1.023, 28),
        1,
        half,
    );

    builder.panel(front, builder.light(0xff_ff_ff, 1.058), x, y, z + 0.101, 2.053, 2.053);
};

const lattice = (builder, x, w, z, h) => {
    const {box, metal} = builder;
    builder.level(410);

    for (const height of [0.256, h - 0.224]) {
        box(metal, iron, x, top + height, z, w, 0.049, 0.048);
    }

    const n = Math.ceil(w / 2.5);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);
        box(metal, iron, u, top + 0.443 * h, z, 0.06, 1.167 * h, 0.057);

        builder.rod(
            metal,
            iron,
            [u, top + h - 0.276, z - 0.033],
            [u, top - 0.004, z - h * 0.904],
            0.054,
            0.049,
        );

        box(metal, iron, u, top + 0.031, z - h * 0.457, 0.071, 0.071, h);
    }

    builder.level();
};

const branding = builder => {
    const {metal, box} = builder;
    lattice(builder, -0.222, 16.934, -1.741, 1.929);
    buildCloverSign(builder, -0.221, top + 0.98, -1.666, 16.653, 2.069);
    lattice(builder, -19.477, 12.436, -1.685, 2.39);

    // narrow continuous tubing runs through a taller red П
    const lines = [
        [
            [0, 0],
            [0, 12],
            [8, 12],
            [8, 0],
        ],
        [
            [10, 1],
            [10, 11],
            [11, 12],
            [17, 12],
            [18, 11],
            [18, 1],
            [17, 0],
            [11, 0],
            [10, 1],
        ],
        [
            [19, -2],
            [19, 0],
            [30, 0],
            [30, -2],
        ],
        [
            [20, 0],
            [22, 12],
            [28.5, 12],
            [28.5, 0],
        ],
        [
            [30, 0],
            [32, 12],
            [38, 12],
            [38, 0],
        ],
        [
            [40, 12],
            [40, 0],
            [48, 0],
            [48, 17],
            [57, 17],
            [57, 0],
        ],
        [
            [50, 0],
            [50, 10],
            [55, 10],
            [55, 0],
        ],
        [
            [59, 12],
            [59, 0],
        ],
        [
            [59, 6],
            [66, 6],
            [66, 12],
        ],
        [
            [59, 6],
            [66, 6],
            [66, 0],
        ],
        [
            [68, 12],
            [68, 0],
            [76, 0],
            [76, 12],
        ],
    ];

    for (const [i, line] of lines.entries()) {
        const points = line.map(([u, v]) => [-25.609 + u * 0.16, top + 0.318 + v * 0.132, -1.56]);
        builder.line(metal, 0x38_3c_3e, points, 0.177, 0.202, 5);

        builder.line(
            builder.lamp,
            builder.light(i === 4 || i === 6 || i === 7 ? red : 0x30_34_37, 1.12),
            points.map(([x, y, z]) => [x, y, z + 0.1]),
            0.101,
            0.049,
            5,
        );
    }

    buildChannelLetters(
        builder,
        'ТОРГОВЫЙ КОМПЛЕКС',
        -19.51,
        6.661,
        -1.441,
        11.691,
        0.651,
        0x39_3e_42,
        0x22_23_27,
        0.093,
    );

    buildChannelLetters(
        builder,
        'OZON',
        -10.615,
        6.697,
        -1.447,
        3.126,
        0.648,
        0xc1_ba_fc,
        0x51_43_89,
        0.092,
    );

    box(metal, 0xe6_d7_b8, -17.629, 6.711, -1.833, 17.521, 1.633, 0.298);
};

const ramp = (builder, x, z, length, drop, y, width = 1.617) => {
    const {box, metal} = builder;

    const left = x - length * 0.5,
        right = x + length * 0.5;

    const a = Math.atan2(drop, length);
    const height = d => y - drop + (drop * d) / length;
    box(builder.granite, 0xb6_ae_a7, x, y - drop * 0.5 - 0.615, z, length, 1.216, width, 0, 0, a);
    box(metal, tin, x, y - drop * 0.5, z, length + 0.016, 0.055, width + 0.042, 0, 0, a);

    for (const v of [z + width * 0.48, z - width * 0.48]) {
        builder.level(263);

        for (const dy of [0.594, 0.934]) {
            builder.rod(metal, tin, [left, y + dy - drop, v], [right, y + dy, v], 0.056, 0.058, 7);
        }

        const n = Math.ceil(length / 1.697);

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                tin,
                left + (i * length) / n,
                height((i * length) / n) + 0.461,
                v,
                0.061,
                0.935,
                0.058,
            );
        }

        builder.level();
    }
};

const doorway = builder => {
    const {metal, box} = builder;

    buildShopBay(builder, 0, 0.159, 6.376, 0.299, 3.669, {
        n: 6,
        door: 2,
        frame: tin,
        leaves: 2,
        sill: 0.07,
        transom: 2.446,
        id: 16,
        depth: 4.7,
    });

    box(metal, tan, 0, 4.74, 1.386, 7.035, 1.395, 2.797);
    box(metal, 0x96_7f_6a, 0, 4.011, 1.69, 6.493, 0.126, 2.222);

    for (const s of [-1, 1]) {
        box(metal, wood, s * 3.351, 2.084, 0.302, 0.395, 4.227, 0.548);
        box(metal, tin, s * 3.227, 0.281, 0.237, 0.172, 0.291, 0.713);
    }

    buildEntryLights(builder, 0, 3.94, 1.994, 6.789, 5);
    buildStoop(builder, 0, 0.222, 6.384, 0.316, 4, 0.151, 1.373, false);

    for (const x of [-3, 3]) {
        for (const h of [0.576, 0.954]) {
            builder.line(
                metal,
                tin,
                [
                    [x, 0.316 + h, 0.217],
                    [x, 0.316 + h, 1.554],
                    [x, -0.151 + h, 2.574],
                ],
                0.052,
                0.051,
                7,
            );
        }

        for (const v of [1.554, 2.544]) {
            box(metal, tin, x, v > 2 ? 0.312 : 0.778, v, 0.066, 0.949, 0.066);
        }
    }

    ramp(builder, -8.768, 1.046, 11.131, 0.778, 0.31);
};

const front = (builder, sign) => {
    const {box, metal} = builder;

    for (const x of [
        -23.706, -16.982, -9.843, -3.627, 3.627, 9.843, 16.982, 23.706, 30.478, 37.147, 43.616,
    ]) {
        const h = parapet + 0.555;
        box(metal, wood, x, h * 0.5 - 0.624, 0.182, 0.911, h, 0.335);

        buildCladding(
            builder,
            x,
            0.378,
            0.913,
            -0.542,
            parapet - 0.047,
            wood,
            0.977,
            1.091,
            0x54_3d_2f,
        );

        for (const dir of [-1, 1]) {
            box(metal, 0xbe_86_61, x + 0.271 * dir, 2.676, 0.402, 0.043, 5.996, 0.023);
        }

        box(metal, 0x4e_50_53, x, 3.217, 0.463, 0.17, 0.354, 0.175);

        for (const s of [-1, 1]) {
            box(
                builder.lamp,
                builder.light(0xff_cd_82, 1.35),
                x,
                3.385 + (s - 1) * 0.177,
                0.465,
                0.156,
                0.037,
                0.151,
            );
        }

        box(metal, 0x81_78_71, x, -0.133, 0.191, 0.938, 0.981, 0.418);
    }

    doorway(builder);

    for (const x of [-13.399, 13.436]) {
        circleBadge(builder, x, 3.139, 0.325);
    }

    buildChannelLetters(
        builder,
        'ОРТОПЕДИЧЕСКИЙ',
        -20.226,
        4.211,
        0.209,
        5.049,
        0.521,
        0xed_f2_fb,
        0x27_3b_4d,
        0.081,
    );

    buildChannelLetters(
        builder,
        'САЛОН',
        -20.23,
        3.387,
        0.209,
        2.399,
        0.531,
        0xed_f2_fb,
        0x27_3b_4d,
        0.079,
    );

    sign(2, -6.812, 4.114, 0.227, 4.645, 0.874, 0.044);
    buildChannelLetters(builder, 'КОФЕЙНЯ', -6.827, 2.918, 0.247, 4.407, 0.574, milk);
    sign(1, 6.859, 4.13, 0.207, 4.973, 0.926, 0.044);
    buildChannelLetters(builder, 'ИКОРНЫЙ', 6.798, 2.904, 0.245, 4.655, 0.638, 0xf5_f0_d9);
    sign(3, 6.827, 2.447, 0.257, 4.484, 0.235);
    buildChannelLetters(builder, 'РЫБА ИКРА', 20.345, 3.941, 0.219, 5.308, 0.654, red);

    buildShopBay(builder, 20.247, 0.157, 5.857, 0.263, 2.666, {
        n: 5,
        door: 1,
        leaves: 2,
        frame: tin,
        id: 22,
        sill: 0.046,
    });

    buildStoop(builder, 20.248, 0.215, 5.835, 0.276, 3, 0.145, 1.129);

    for (const [x, i] of [
        [27.068, 5],
        [33.837, 4],
        [40.326, 0],
    ]) {
        buildShopBay(builder, x, 0.171, 5.741, 0.303, 2.712, {
            n: 5,
            door: 2,
            id: i === 0 ? 19 : 11,
            frame: 0xe9_e6_d9,
        });

        sign(i, x, 3.487, 0.306, 5.885, 0.998);
        buildStoop(builder, x, 0.221, 5.557, 0.324, 2, 0.154, 0.937);
    }

    // folding bike stand between the entrance and the fish shop
    builder.level(186);

    for (let i = 0; i < 8; i++) {
        const x = 4.101 + i * 0.386;

        builder.line(
            metal,
            tin,
            [
                [x, -0.341, 1.109],
                [x, 0.381, 0.829],
                [x, 0.424, 0.556],
                [x, 0.407, 0.286],
                [x, -0.313, 0.236],
            ],
            0.042,
            0.037,
        );
    }

    for (const x of [
        -39.533, -34.935, -30.411, -24.248, -19.099, -15.193, -11.996, -7.854, -4.141, 4.088, 9.539,
        13.749, 17.282, 25.279,
    ]) {
        const y = builder.ground(-x, -23.97);
        box(metal, iron, x, y + 0.407, 3.751, 0.098, 0.826, 0.091);

        for (const dy of [0.588, 0.734]) {
            box(metal, red, x, y + dy, 3.751, 0.11, 0.056, 0.099);
        }
    }

    builder.level();
    branding(builder);
};

export const buildPodlipkiMall = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'frunze-mall', [
        ['ЧЕТЫРЕ ЛАПЫ', 'e05212', 'fff7ea'],
        ['Вкус жизни', 'd7c6ac', '503729', 'СПЕЦИАЛИТЕТЫ', 'italic 900 106px Georgia'],
        ['OneStore', 'd7c6ac', '077784', 'МАГАЗИН ТЕХНИКИ'],
        ['КРАСНАЯ КАМЧАТСКАЯ ИКРА', 'ae1f26', 'ffffff'],
        ['КОПИРКА', '16497b', 'feffff', 'ФОТОКОПИРОВАЛЬНЫЙ ЦЕНТР'],
        ['ОСЕТИНСКИЕ ПИРОГИ', '733e2d', 'fff0cd'],
        ['ЗДЕСЬ АПТЕКА', '018c7a', 'fcffff'],
        ['ФЕРМЕРСКИЙ РЫНОК', '47762b', 'fffbd4', 'ОВОЩИ · ФРУКТЫ'],
        'ozon',
        'fix',
        'crossMarket',
    ]);

    buildArcadeShell(builder, outline, parapet, tan, (i, w, y) => {
        buildCladding(builder, 0, 0.102, w, -0.715, parapet, tan, 1.124, 0.884, 0x9d_8b_7b);
        buildCladding(builder, 0, 0.143, w, y - 0.319, 0.327, 0x94_89_7f, 1.151, 0.79, iron);
        box(metal, tin, 0, parapet - 0.075, 0.115, w + 0.115, 0.164, 0.273);

        if (i === 5 || i === 7) {
            return;
        }

        if (i === 0 || i === 4) {
            const n = Math.round(w / 6);

            for (let j = 0; j <= n; j++) {
                const x = (j / n - 0.5) * (w - 0.725);
                box(metal, wood, x, 2.614, 0.147, 0.745, 6.266, 0.351);

                buildCladding(
                    builder,
                    x,
                    0.343,
                    0.744,
                    -0.291,
                    parapet,
                    wood,
                    0.774,
                    0.91,
                    0x69_43_31,
                );

                if (j >= n) {
                    continue;
                }

                if (i === 0 && j < 4) {
                    sign([10, 8, 7, 9][j], x + 2.931, 2.881, 0.322, 4.417, 1.364);
                }

                if (i === 4 && j >= 3) {
                    buildShopBay(builder, x + 2.985, 0.233, 4.956, 0.551, 3.439, {
                        n: 5,
                        id: 14,
                        door: j === 4 ? 1 : -1,
                    });
                }
            }
        } else if (i === 3) {
            for (const x of [-26.56, -8.041, 12.447, 28.719]) {
                buildCargoDoor(builder, x, 0.171, 3.768, 0.611, 3.357, 0x80_7d_79);
                buildAirConditioner(builder, x + 3.711, 3.417, 0.157);
            }
        } else if (i === 1) {
            for (const x of [-5.073, 3.774]) {
                buildCargoDoor(builder, x, 0.162, 3.792, 0.324);
            }
        }
    });

    // a clerestory set back from the lower wall, peeking out beneath the roof signs
    box(builder.matte, 0xe3_d3_b5, 0.847, 6.607, -1.189, 83.423, 1.797, 34.672);
    box(builder.matte, 0x92_90_8a, 0.811, top, -1.201, 83.697, 0.147, 34.877);

    builder.pose(0, 0, -20.21, PI, () => {
        buildShopBay(builder, 0, -1.594, 82.657, 5.808, 1.108, {
            n: 58,
            frame: 0xa5_98_83,
            id: 16,
            sill: 0.048,
            transom: 0,
            depth: 3.686,
        });

        front(builder, sign);
    });

    builder.pose(33.848, 0, -23.932, PI + 0.011, () => {
        buildShopBay(builder, -3.674, 0.179, 7.408, 0.017, 3.454, {
            n: 6,
            frame: 0xf0_f0_ee,
            id: 23,
            door: 2,
            leaves: 2,
            sill: 0.027,
        });

        buildStoop(builder, -3.673, 0.241, 7.024, 0.021, 4, 0.154, 0.749);
        sign(6, -3.693, 4.228, 0.301, 6.668, 1.153);
        buildChainLetters(builder, 'fix', 5.119, 4.764, 0.281, 6.916, 1.261);

        for (const x of [-9.293, 1.118, 9.276]) {
            buildCladding(builder, x, 0.329, 0.984, -0.458, parapet - 0.058, wood, 1.064, 0.911);
        }
    });

    for (const x of [-31.473, -18.942, -3.817, 16.493, 29.223]) {
        box(metal, tin, x, 7.978, 7.328, 4.576, 0.944, 2.785);

        for (const dx of [-1.189, 1.189]) {
            builder.drum(metal, iron, x + dx, 8.483, 7.33, 0.808, 0.127, 0.802, 12);
        }
    }
};
