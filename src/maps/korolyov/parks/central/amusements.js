import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawShowcaseImage} from '../../../../city/shops/showcase.js';

import {centralParkArena, centralParkArenaLamps} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const navy = 0x32_35_3a;
const wood = 0x72_49_34;
const bark = 0x5c_3a_2a;
const pale = 0xe7_e6_dd;
const ice = 0xea_f0_f6;
const moss = 0x25_67_52;
const yellow = 0xf5_b2_1d;
const scarlet = 0xe4_38_27;
const blue = 0x23_9c_ca;

const summerRibbon = builder =>
    builder.graphic('У бортика', 896, 128, (ctx, w, h) => {
        ctx.fillStyle = '#0d82ac';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fffbec';
        ctx.textAlign = 'center';
        ctx.font = 'italic 900 79px Georgia';
        ctx.fillText('Лето', w * 0.5, 81, 300);
        ctx.font = '900 22px Arial';
        ctx.fillText('В ПОДМОСКОВЬЕ', w * 0.5, 111);

        for (let i = 0; i < 51; i++) {
            const x = (i * 411) % w,
                y = (i * 31) % h;

            if (Math.abs(x - w * 0.5) < 129) {
                continue;
            }

            ctx.fillStyle = ['#6ca4a7', '#f2ca59', '#fff5dc', '#f59759'][i % 4];
            ctx.beginPath();
            ctx.arc(x, y, 5 + Math.sin(i) * 4, 0, 2 * PI);
            ctx.fill();

            if (!(i % 5)) {
                ctx.save();
                ctx.translate(x, y);

                for (let j = 0; j < 3; j++) {
                    ctx.rotate(PI / 3);
                    ctx.fillRect(-2, -18, 4, 36);
                }

                ctx.restore();
            }
        }
    });

const events = builder => {
    const titles = [
        'ДЖАЗ',
        'ЛЕБЕДИНОЕ ОЗЕРО',
        'ТЕАТР',
        'РОК-КОНЦЕРТ',
        'БАЛЕТ',
        'ШОУ МЫЛЬНЫХ ПУЗЫРЕЙ',
        'КВАРТЕТ',
        'АФИША',
    ];

    return builder.graphic('Афиши у катка', 1536, 272, (ctx, w, h) => {
        const step = w / titles.length;

        for (const [i, t] of titles.entries()) {
            const x = i * step;
            ctx.save();
            ctx.translate(x, 0);

            ctx.fillStyle = [
                '#463235',
                '#263b61',
                '#672325',
                '#19171c',
                '#146057',
                '#107997',
                '#11234c',
                '#b03e1e',
            ][i];

            ctx.fillRect(0, 0, step, h);
            ctx.strokeStyle = '#e2d9be';
            ctx.lineWidth = 7;
            ctx.strokeRect(4, 4, step - 8, h - 8);
            ctx.lineWidth = 1;
            ctx.strokeRect(12, 12, step - 24, h - 24);

            if (i === 5 || i === 2) {
                drawShowcaseImage(ctx, builder.w, i === 5 ? 0 : 15, 17, 51, step - 34, 126);
            } else {
                for (let j = 0; j < 24; j++) {
                    ctx.fillStyle = ['#f5cb92', '#c87139', '#f8eaca', '#55a4c0'][(j + i) % 4];
                    ctx.globalAlpha = 0.6;
                    ctx.beginPath();

                    ctx.arc(
                        step * 0.5 + 41 * Math.sin(0.82 * j + i),
                        113 + 36 * Math.cos(0.74 * j + i),
                        25 - j * 0.8,
                        0,
                        2 * PI,
                    );

                    ctx.fill();
                }
            }

            ctx.globalAlpha = 1;
            ctx.fillStyle = '#fcdda2';
            ctx.textAlign = 'center';
            ctx.font = '700 18px Arial';
            ctx.fillText('ЦДК ИМ. КАЛИНИНА', step * 0.5, 35, step - 38);
            ctx.font = '900 39px Georgia';
            ctx.fillText(t, step * 0.5, 219, step - 30);
            ctx.font = '700 14px Arial';
            ctx.fillText('КОРОЛЁВ', step * 0.5, 246);
            ctx.restore();
        }
    });
};

export const buildCentralParkRinkPavilion = builder => {
    const {box, metal, lamp, pose, matte} = builder;
    const lit = builder.light(0xff_ee_d9, 1.596);
    // the cafe faces the boulevard on the short side of the lower wing
    box(matte, bark, 3.019, 2.658, 0.813, 23.881, 6.382, 9.01);
    box(matte, bark, -11.876, 1.374, 0.838, 5.963, 3.828, 9.088);
    box(metal, navy, 3.039, 6.016, 0.873, 24.117, 0.217, 9.303);
    box(metal, navy, -11.967, 3.364, 0.841, 6.134, 0.163, 9.351);

    const slats = (x, z, a, w, h, n) =>
        pose(x, 0, z, a, () => {
            builder.level(267);

            for (let j = 0; j < n; j++) {
                const u = w * ((j + 0.5) / n - 0.5);
                const tint = [wood, bark, 0x89_61_47, 0x77_52_3c][(j * j + j * 19 + (j >> 2)) % 4];
                box(metal, tint, u, h * 0.5 - 0.203, 0, (w / n) * 0.713, h + 0.447, 0.118);
            }

            builder.level();
        });

    slats(3.017, 5.357, 0, 23.934, 6.098, 116);
    slats(-11.907, 5.439, 0, 5.931, 3.317, 32);
    slats(-8.951, 0.801, PI * 0.5, 9.119, 5.971, 46);
    slats(15.017, 0.804, -PI * 0.5, 9.162, 6.039, 47);
    slats(-14.885, 0.841, PI * 0.5, 9.115, 3.288, 46);

    buildChannelLetters(
        builder,
        'КАТОК',
        2.76,
        4.717,
        5.579,
        7.166,
        1.279,
        pale,
        navy,
        0.181,
        1.543,
        false,
    );

    box(metal, navy, 2.467, 2.389, 5.502, 17.488, 2.854, 0.089);
    builder.panel(events(builder), pale, 2.467, 2.393, 5.568, 17.218, 2.686);

    for (const x of [-6.221, -4.04, -1.858, 0.289, 2.445, 4.601, 6.757, 8.926, 11.027]) {
        box(metal, 0xba_b9_ad, x, 2.41, 5.582, 0.054, 2.784, 0.086);
    }

    for (const j of [-7.512, -3.374, 0.252, 5.394, 9.387, 13.405]) {
        builder.rod(metal, navy, [j, 4.18, 5.347], [j, 4.348, 6.021], 0.064);
        box(metal, navy, j, 4.37, 5.956, 0.354, 0.122, 0.412);
        box(lamp, lit, j, 4.296, 5.988, 0.306, 0.045, 0.346);
    }

    const ad = summerRibbon(builder);

    for (const z of [-3.759, -7.337]) {
        box(metal, navy, 1.12, 0.161, z, 26.224, 0.327, 0.134);

        for (let i = 0; i < 6; i++) {
            box(metal, wood, 1.12, 0.566 + i * 0.172, z, 26.179, 0.136, 0.081);
        }

        for (let j = 0; j <= 12; j++) {
            box(metal, navy, 1.126 + (j - 6) * 2.166, 0.835, z + 0.044, 0.085, 1.754, 0.089);
        }
    }

    box(metal, bark, 0.697, 0.108, -5.514, 28.021, 0.441, 3.716);

    for (let i = 0; i < 5; i++) {
        box(metal, 0x93_5e_42, -13.289, 0.289 - 0.086 * i, -5.515, 1.857 + 0.715 * i, 0.154, 3.558);
    }

    pose(-15.033, 0, 0.933, PI * 0.5, () => {
        box(metal, wood, 0, 0.083, 1.299, 8.364, 0.382, 2.865);

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                0xb9_b1_a3,
                -1.276,
                0.082 * i + 0.032,
                2.868 - i * 0.281,
                2.786,
                0.167,
                0.364,
            );
        }

        buildShopBay(builder, -1.339, 0.03, 1.791, 0.278, 2.173, {
            n: 2,
            door: 0,
            frame: pale,
            doorFrame: pale,
            id: 8,
        });

        buildShopBay(builder, 1.759, 0.04, 2.907, 0.961, 1.28, {n: 3, frame: navy, id: 4});
        box(metal, 0xe6_ca_8d, 1.722, 0.946, 0.263, 3.109, 0.079, 0.634);
        box(metal, navy, 1.848, 2.664, 0.066, 4.799, 0.73, 0.208);

        buildChannelLetters(
            builder,
            'ПРОСТО БУРГЕР',
            1.852,
            2.679,
            0.218,
            4.631,
            0.435,
            0xff_f0_d7,
            navy,
            0.061,
            1.209,
        );

        box(metal, navy, 0.14, 3.079, 1.646, 8.512, 0.156, 3.415);
        builder.panel(ad, pale, 0.203, 2.898, 3.375, 8.407, 0.736);

        for (const s of sides) {
            for (const z of [0.431, 3.113]) {
                box(metal, navy, 4.083 * s, 1.428, z, 0.112, 3.372, 0.11);
            }

            for (let j = 0; j < 7; j++) {
                box(metal, wood, s * 4.141, 0.387 + j * 0.131, 1.518, 0.096, 0.112, 2.781);
            }
        }

        for (const x of [-2.114, 0.013, 2.35]) {
            box(lamp, lit, x, 2.985, 1.552, 0.856, 0.068, 0.459);
            box(lamp, lit, x, 2.996, 2.716, 0.586, 0.034, 0.261);
        }
    });

    pose(-9.17, 0, 0.78, PI * 0.5, () => {
        buildChannelLetters(
            builder,
            'КОСМОЛЁД',
            -0.137,
            5.353,
            0.04,
            5.487,
            0.676,
            pale,
            navy,
            0.073,
            1.297,
        );

        for (const s of sides) {
            for (let j = 0; j < 2; j++) {
                builder.orb(
                    metal,
                    pale,
                    (3.132 + j * 0.787) * s,
                    5.467,
                    0.101,
                    0.33,
                    0.324,
                    0.091,
                    10,
                );
            }
        }

        box(metal, ice, -2.015, 4.188, 0.129, 2.75, 1.349, 0.109);

        for (const x of [-2.743, -1.348]) {
            box(metal, 0x5a_6e_78, x, 4.237, 0.205, 1.143, 0.754, 0.064);
        }
    });

    builder.level(129);

    for (let i = 0; i < 4; i++) {
        pose(-8.368 + i * 5.917, 0, -3.819, PI, () => {
            buildShopBay(builder, 0, 0.019, 3.578, 0.326, 2.571, {
                n: 4,
                door: i === 0 || i === 3 ? 0 : -1,
                frame: pale,
                id: i + 1,
                sill: 0.184,
            });

            box(lamp, lit, 0, 3.164, 0.092, 2.357, 0.132, 0.178);
        });
    }

    builder.level();
};

const rail = builder => {
    const {metal, box} = builder;
    const [a, b, r] = centralParkArena;

    const base = 0.123,
        sign = summerRibbon(builder);

    for (const sy of sides) {
        for (const sx of sides) {
            const x = sx * (a - r),
                z = sy * (b - r);

            const pt = i => [
                x + sx * r * Math.cos((i * PI) / 20),
                z + sy * r * Math.sin((i * PI) / 20),
            ];

            for (let i = 0; i < 10; i++) {
                const [u, v] = pt(i),
                    [j, k] = pt(i + 1);

                const yaw = Math.atan2(k - v, j - u);
                box(metal, pale, (u + j) * 0.5, 0.361, (v + k) * 0.5, 1.156, 2.478, 0.146, yaw);
                box(metal, scarlet, (u + j) * 0.5, 1.622, (v + k) * 0.5, 1.176, 0.073, 0.177, yaw);

                box(
                    metal,
                    yellow,
                    (u + j) * 0.5,
                    base + 0.113,
                    (v + k) * 0.5,
                    1.145,
                    0.162,
                    0.178,
                    yaw,
                );
            }
        }

        for (const s of sides) {
            builder.pose(
                s > 0 ? 0 : sy * a,
                0,
                s > 0 ? sy * b : 0,
                (s > 0 ? 0 : -PI * 0.5) + (sy > 0 ? PI : 0),
                () => {
                    const half = s > 0 ? a - r : b - r;
                    box(metal, 0xed_ec_e3, 0, 0.368, 0, 2 * half, 2.43, 0.152);
                    box(metal, scarlet, 0, 1.609, 0, 2 * half, 0.082, 0.201);
                    box(metal, yellow, 0, base + 0.079, 0, 2 * half, 0.132, 0.177);
                    const n = s > 0 ? 6 : 2;

                    for (let j = 0; j < n; j++) {
                        if (j % 4 === 2 || (s < 0 && sy < 0)) {
                            continue;
                        }

                        builder.panel(
                            sign,
                            pale,
                            (((j + 0.5) / n) * 2 - 1) * half,
                            base + 0.636,
                            0.083,
                            (half * 1.94) / n,
                            1.007,
                        );
                    }
                },
            );
        }
    }

    for (const s of sides) {
        for (let i = 0; i < 6; i++) {
            box(metal, wood, 0, 0.136 + i * 0.211, s * (b + 1.421), a * 2 + 0.927, 0.161, 0.077);
        }

        for (let i = 0; i <= 19; i++) {
            const x = (i / 19 - 0.5) * (a * 2 + 0.842);
            box(metal, navy, x, 0.553, s * (b + 1.457), 0.085, 1.577, 0.091);
        }
    }
};

const floodlights = builder => {
    for (const [x, z] of centralParkArenaLamps) {
        builder.pose(x, builder.ground(x, z), z, z > 0 ? PI : 0, () => {
            const {box, metal} = builder;
            builder.drum(metal, 0x85_91_95, 0, 4.612, 0, 0.126, 9.584, 0.082, 9);
            box(metal, navy, 0, 9.144, 0, 3.057, 0.129, 0.19);

            for (let j = -2; j <= 2; j++) {
                box(metal, navy, j * 0.573, 9.476, 0.127, 0.507, 0.734, 0.179, 0, 0.592);
                box(builder.lamp, 0xcd_d2_cc, j * 0.573, 9.42, 0.217, 0.43, 0.607, 0.082, 0, 0.592);
            }
        });
    }
};

// the two inflatable slides share the rink slab in summer
const bouncy = builder => {
    const {matte, metal, rod, box, pose, orb} = builder;
    const latex = (color, v, w, d) => rod(matte, color, v, w, d, d, 12);
    const rubber = 0x1d_21_24;
    const green = 0x54_a3_31;

    pose(14.913, 0.156, -4.939, PI * 0.5, () => {
        box(matte, 0x38_45_51, 0, 0.278, 0, 10.45, 0.482, 18.963);

        for (let k = 0; k < 14; k++) {
            latex(
                k % 2 ? yellow : scarlet,
                [-4.803 + k * 0.738, 0.636, -8.836],
                [-4.803 + k * 0.738, 0.636, 8.855],
                0.738,
            );
        }

        for (const s of sides) {
            box(matte, rubber, s * 4.257, 1.845, 0, 1.324, 2.477, 16.531);

            for (const y of [1.138, 2.827]) {
                latex(scarlet, [s * 4.839, y, 8.858], [s * 4.839, y, -8.541], 0.751);
            }

            for (const v of [-4.791, 4.562]) {
                pose(s * 4.619, 1.812, v, PI * 0.5, () => {
                    orb(matte, rubber, 0, 0, 0, 1.893, 1.869, 0.991, 13);
                    orb(matte, scarlet, 0, 0, -s * 0.802, 1.212, 1.226, 0.387, 13);
                    orb(metal, navy, 0, 0, -s * 1.185, 0.459, 0.465, 0.092, 9);

                    for (let j = 0; j < 21; j++) {
                        const t = (2 * PI * j) / 21;

                        box(
                            matte,
                            rubber,
                            1.783 * Math.cos(t),
                            1.788 * Math.sin(t),
                            0,
                            0.317,
                            0.302,
                            1.582,
                            0,
                            0,
                            t,
                        );
                    }
                });
            }

            for (const h of [1.295, 3.011]) {
                latex(scarlet, [4.126 * s, h, 9.024], [1.861 * s, h, 9.024], 0.61);
            }

            for (const u of [1.864, 4.151]) {
                latex(rubber, [u * s, 1.233, 9.024], [u * s, 3.115, 9.024], 0.617);
            }

            for (let j = 0; j < 5; j++) {
                latex(
                    j === 4 ? rubber : yellow,
                    [s * (1.986 + 0.568 * j), 1.042, 5.446],
                    [s * (1.986 + 0.568 * j), 6.072, -6.258],
                    0.64,
                );
            }
        }

        for (const u of [-1.972, 1.931, -4.206, 4.206]) {
            latex(scarlet, [u, 1.618, 5.489], [u, 6.567, -6.547], 0.844);
        }

        for (let j = 0; j < 17; j++) {
            latex(
                j % 2 ? scarlet : yellow,
                [-1.631, 1.082 + j * 0.301, 5.262 - j * 0.667],
                [1.616, 1.082 + j * 0.301, 5.262 - j * 0.667],
                0.566,
            );
        }

        latex(rubber, [-4.139, 6.472, -6.829], [4.139, 6.472, -6.829], 1.034);

        for (const s of sides) {
            latex(rubber, [s * 4.129, 1.113, -6.743], [s * 4.129, 6.457, -6.743], 0.886);
        }
    });

    pose(14.458, 0.169, 5.473, PI * 0.5, () => {
        const stripes = [yellow, scarlet, green, blue];

        for (let i = 0; i < 16; i++) {
            const z = 8.428 - i * 1.072;
            latex(i % 2 ? moss : blue, [-4.235, 0.41, z], [4.268, 0.41, z], 1.091);

            const pt = j => [
                4.127 * Math.cos((j * PI) / 10),
                1.741 + 4.198 * Math.sin((j * PI) / 10),
                z,
            ];

            for (let j = 0; j < 10; j++) {
                latex(stripes[(i + j) % 4], pt(j), pt(j + 1), 1.136);
            }

            for (const s of sides) {
                latex(stripes[i % 4], [4.081 * s, 0.389, z], [4.081 * s, 1.819, z], 1.141);
            }

            if (i % 3 === 0) {
                for (let j = -1; j <= 1; j++) {
                    latex(
                        stripes[(j + i + 3) % 4],
                        [2.464 * j, 1.031, z],
                        [2.464 * j, 2.446, z],
                        0.935,
                    );

                    orb(matte, yellow, j * 2.464, 2.57, z, 0.52, 0.52, 0.52, 8);
                }
            }
        }

        for (const s of sides) {
            orb(matte, 0xef_af_7d, s * 1.268, 3.749, 8.571, 0.469, 0.558, 0.344, 10);
        }

        orb(matte, 0xa9_6a_47, 0, 3.952, 8.887, 1.317, 1.121, 0.725, 10);
        orb(matte, 0xf3_cb_9c, 0, 3.647, 9.371, 1.011, 0.646, 0.579, 10);

        for (const s of sides) {
            orb(matte, navy, s * 0.432, 4.284, 9.482, 0.143, 0.173, 0.113, 8);
        }
    });

    pose(-9.707, 0.088, -0.367, 0.146, () => {
        box(matte, blue, 0, 0.309, 0, 13.531, 0.375, 14.215);

        for (let i = 0; i < 8; i++) {
            const z = (Math.floor(i / 3) - 1) * 4.432;
            const x = ((i % 3) - 1) * 4.212;
            box(matte, rubber, x, 0.519, z, 3.507, 0.122, 3.813);

            for (const s of sides) {
                latex(
                    i % 2 ? scarlet : green,
                    [x + 1.967 * s, 0.626, z - 2.116],
                    [x + 1.967 * s, 0.626, z + 2.112],
                    0.361,
                );
            }
        }

        for (let i = 0; i < 4; i++) {
            latex(
                yellow,
                [-6.33, 0.628, 6.581 - i * 4.431],
                [6.334, 0.628, 6.581 - i * 4.431],
                0.339,
            );
        }

        for (const s of sides) {
            for (let i = 0; i < 4; i++) {
                latex(
                    blue,
                    [6.443 * s, 0.644, 6.725 - i * 4.455],
                    [6.443 * s, 3.297, 6.725 - i * 4.455],
                    0.133,
                );
            }
        }

        for (const s of sides) {
            latex(blue, [6.443 * s, 3.222, 6.708], [6.443 * s, 3.222, -6.725], 0.168);
        }
    });
};

export const buildCentralParkAmusements = builder => {
    rail(builder);
    floodlights(builder);
    bouncy(builder);
};
