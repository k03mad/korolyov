import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xe7_c7_8d;
const ochre = 0xc8_95_60;
const top = 8.692;
const dark = 0x34_30_2c;
const white = 0xf5_f2_e7;
const chrome = 0xc5_c7_bf;
const rail = 0xb8_8a_42;

const outline = [
    [-20.28, -21.81],
    [3.69, -21.84],
    [3.67, -27.08],
    [20.28, -27.14],
    [20.28, 27.04],
    [5.89, 27.14],
    [5.79, -8.4],
    [-20.18, -8.33],
];

const sash = (builder, x, w, m, upper = false) => {
    const y = upper ? 4.946 : 1.425;
    const {box, metal} = builder;

    const a = x - w * 0.5,
        b = x + w * 0.5;

    buildGlassRibbon(
        builder,
        [
            [a, 0.068],
            [b, 0.068],
        ],
        y,
        y + 2.606,
        {n: m, rows: 1, split: false, unit: 3, tint: 0xbf_cb_cd, seed: x * 2.174},
    );

    box(metal, white, x, y + 0.589, 0.109, w, 0.088, 0.103);

    for (const z of [y, y + 2.606]) {
        box(metal, white, x, z, 0.096, w + 0.072, 0.092, 0.146);
    }

    box(metal, chrome, x, y - 0.086, 0.14, w + 0.188, 0.069, 0.296);
    builder.level(279);

    for (let i = 0; i <= m; i++) {
        box(metal, white, a + (w * i) / m, y + 1.303, 0.094, 0.069, 2.664, 0.117);
    }

    builder.level();
};

const plaque = (builder, x) => {
    const stone = builder.graphic('Толочков', 284, 472, (ctx, w, h) => {
        ctx.fillStyle = '#242124';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ded1b2';
        ctx.textAlign = 'center';
        ctx.font = '900 58px Georgia';
        ctx.fillText('♫', w * 0.5, 90);

        for (const [j, t] of [
            'В этой школе работал',
            'БОРИС',
            'АЛЕКСАНДРОВИЧ',
            'ТОЛОЧКОВ',
            'Дирижёр и педагог',
            '1970 – 2001',
        ].entries()) {
            ctx.font = j === 3 ? '900 35px Georgia' : 'bold 22px Georgia';
            ctx.fillText(t, w * 0.5, 153 + j * 46, w - 24);
        }
    });

    builder.box(builder.granite, dark, x, 2.438, 0.107, 0.687, 1.128, 0.128);
    builder.panel(stone, white, x, 2.438, 0.183, 0.638, 1.075);
    builder.level(94);

    for (const s of sides) {
        for (const d of sides) {
            builder.orb(
                builder.metal,
                rail,
                x + 0.281 * s,
                2.438 + 0.486 * d,
                0.19,
                0.018,
                0.018,
                0.013,
                6,
            );
        }
    }

    builder.level();
};

const porch = (builder, main) => {
    const {box, metal, granite, rod} = builder;
    const w = main ? 14.896 : 5.342;
    const b = main ? 2.944 : 2.021;
    const dy = main ? 0.896 : 0.832;
    box(granite, dark, 0, 0.082, b * 0.5, w - 0.353, 2 * (dy - 0.082), b + 0.056);

    for (let i = 0; i < 6; i++) {
        const y = dy - (i + 1) * 0.141;
        const width = w - 0.347 + 0.097 * i;
        box(granite, dark, 0, y - 0.204, b + 0.184 + i * 0.331, width, 0.407, 0.335);
        box(metal, 0x89_7d_6d, 0, y + 0.004, b + 0.348 + i * 0.331, width, 0.027, 0.049);
    }

    const ceiling = main ? 4.175 : 3.98;
    box(metal, ochre, 0, ceiling + 0.154, b * 0.627, w, 0.552, b * 1.275);
    box(metal, 0xf2_d6_a2, 0, ceiling - 0.091, b * 0.631, w - 0.09, 0.083, b * 1.248);
    box(metal, 0x96_72_43, 0, ceiling + 0.456, b * 0.627, w + 0.133, 0.107, b * 1.27 + 0.115);
    const posts = main ? [-7.18, -3.529, 3.713, 7.19] : [-2.331, 2.332];

    for (const x of posts) {
        const y = main ? 0.345 : 0.498;
        builder.drum(metal, rail, x, (ceiling + y) * 0.5, b * 1.168, 0.097, ceiling - y, 0.095, 9);
        builder.drum(granite, dark, x, y + 0.073, b * 1.168, 0.142, 0.239, 0.116, 9);
        builder.drum(metal, rail, x, ceiling - 0.107, b * 1.168, 0.142, 0.124, 0.166, 10);
    }

    for (const x of main ? [-4.234, 0, 4.234] : [0]) {
        buildShopBay(builder, x, 0.08, 2.556, dy, 2.747, {
            n: 3,
            door: 0,
            leaves: 2,
            frame: rail,
            doorFrame: rail,
            sill: 0.048,
            id: 2,
        });

        box(
            builder.lamp,
            builder.light(0xff_ed_cd),
            x,
            ceiling - 0.166,
            b * 0.583,
            0.782,
            0.083,
            0.392,
        );
    }

    const u = main ? 1.641 : -1.72;
    box(metal, rail, u, 2.783, 0.109, 0.642, 0.529, 0.099);
    builder.panel(builder.letters('ПОДЛИПКИ'), white, u, 2.82, 0.169, 0.557, 0.139);

    for (const x of main ? [-5.852, -2.116, 2.396, 5.87] : [-1.987, 1.985]) {
        for (const [v, y] of [
            [0.171, dy],
            [b - 0.159, dy],
            [b + 1.683, dy - 0.762],
        ]) {
            box(metal, chrome, x, y + 0.391, v, 0.046, 0.948, 0.046);
        }

        for (const y of [dy + 0.406, dy + 0.846]) {
            rod(metal, chrome, [x, y, 0.121], [x, y, b - 0.123], 0.047, 0.047, 6);
            rod(metal, chrome, [x, y, b - 0.123], [x, y - 0.801, b + 1.749], 0.047, 0.047, 6);
        }
    }
};

export const buildPodlipkiChoirSchool = builder => {
    const {box, pose, metal, granite} = builder;

    buildArcadeShell(
        builder,
        outline,
        top,
        yellow,
        (i, w, y) => {
            box(granite, 0x34_30_2e, 0, 0.163, -0.008, w + 0.064, 1.461, 0.147);

            for (const k of [1.341, 4.912]) {
                box(builder.matte, ochre, 0, k + 1.373, 0.008, w, 2.742, 0.044);
            }

            for (const k of [0.956, top - 0.116]) {
                box(metal, yellow, 0, k, 0.036, w + 0.081, 0.136, 0.172);
            }

            if (i === 2) {
                box(builder.matte, ochre, 0, 6.419, 0.152, w - 0.053, 5.257, 0.254);
                box(builder.matte, yellow, 0, 6.168, 0.292, 3.553, 2.203, 0.053);

                for (const x of [-1.912, 1.913]) {
                    box(metal, 0xb6_85_4f, x, 6.173, 0.341, 0.237, 2.536, 0.151);
                }

                box(metal, 0xa5_74_44, 0, 7.411, 0.33, 4.061, 0.267, 0.148);
                pose(0.487, 0, 0, 0, () => porch(builder, true));
            } else if (i === 0) {
                const windows = [
                    [-10.83, 1.561],
                    [-8.305, 1.627],
                    [-4.767, 2.222],
                    [-1.618, 1.96],
                    [1.665, 1.884],
                    [5.331, 2.011],
                    [9.326, 3.247],
                ];

                for (const [u, d] of windows) {
                    for (const upper of [false, true]) {
                        if (upper || u !== 1.665) {
                            let sashCount;

                            if (d > 3) {
                                sashCount = 4;
                            } else {
                                sashCount = d > 1.92 ? 3 : 2;
                            }

                            sash(builder, u, d, sashCount, upper);
                        }
                    }
                }

                plaque(builder, 6.943);
                pose(1.717, 0, 0.014, 0, () => porch(builder, false));
            } else if (i === 1) {
                sash(builder, 0, 4.223, 4);
                sash(builder, 0, 4.234, 4, true);
            } else {
                const n = [0, 0, 0, 15, 3, 9, 7, 2][i];

                for (let j = 0; j < n; j++) {
                    const x = w * ((j + 0.5) / n - 0.5);
                    const broad = w / n > 4.036 || j % 5 === 1;

                    for (const upper of [false, true]) {
                        if (j === 3 && i === 5 && !upper) {
                            buildShopBay(builder, x, 0.061, 2.322, 0.129, 2.581, {
                                door: 0,
                                n: 2,
                                id: 2,
                                frame: rail,
                            });
                        } else {
                            sash(
                                builder,
                                x,
                                broad ? Math.min(3.767, w / n - 0.43) : 1.854,
                                broad ? 4 : 2,
                                upper,
                            );
                        }
                    }
                }
            }

            if (i !== 1) {
                buildRainPipe(builder, -w * 0.5 + 0.222, top, 0.179, y + 0.123);

                if (w > 21) {
                    buildRainPipe(builder, i === 0 ? 3.521 : w * 0.13, top, 0.154, y + 0.128);
                }
            }
        },
        0xbb_af_a3,
    );

    for (const [x, z, w, d, a] of [
        [13.071, -0.056, 54.24, 14.641, PI * 0.5],
        [-5.732, -15.082, 28.831, 13.441, 0],
    ]) {
        pose(x, 0, z, a, () =>
            buildHippedRoof(builder, w, d, top + 0.036, {
                hip: 4.892,
                lift: 1.636,
                guards: false,
                tint: 0x9c_a5_a7,
                flues: w > 30 ? 3 : 1,
                flue: white,
            }),
        );
    }

    // accessible landing links the two entrances
    box(granite, dark, 1.211, 0.167, -22.827, 9.475, 1.431, 1.912);

    const h = 0.853,
        x = -3.519;

    box(granite, 0x49_47_41, x - 3.527, h * 0.5 - 0.089, -22.89, 7.206, 0.165, 1.927, 0, 0, 0.125);

    for (const v of [-23.713, -22.053]) {
        const innerRail = (x1, y1, x2, y2) =>
            builder.rod(metal, chrome, [x1, y1, v], [x2, y2, v], 0.052, 0.052, 6);

        for (const dy of [0.427, 0.883]) {
            innerRail(x - 7.085, dy - 0.042, x, h + dy);
            innerRail(x, h + dy, 5.622, h + dy);
        }

        for (let i = 0; i < 10; i++) {
            const u = x - 6.896 + i * 1.754;
            const y = h + Math.min(0, u - x) * 0.124;
            innerRail(u, y, u, y + 0.879);
        }
    }
};
