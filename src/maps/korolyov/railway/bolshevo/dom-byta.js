import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math;
const cast = 0x59_40_40;
const copper = 0x98_3f_2e;
const buff = 0xd6_ac_91;
const sand = 0xdf_da_bf;
const brick = {kind: wallStyle.flat, tile: wallFinish.brick, color: 0xdf_80_5f};
const trim = 0xb5_59_3d;
const frame = 0x46_33_33;

const charcoal = 0x3e_38_36,
    cream = 0xe6_dd_cd,
    zinc = 0xb0_a9_a0;

// the stepped brick frieze is continuous around the shop and above the three-sided bay
const masonry = (builder, w, z, h, bay = false) => {
    const {box, matte, level} = builder;
    const n = Math.round(w / 0.477);
    box(matte, trim, 0, h - 0.666, z + 0.061, w + 0.078, 0.111, 0.149);
    box(matte, copper, 0, h - 0.049, z + 0.098, w + 0.238, 0.142, 0.318);
    box(matte, buff, 0, h + 0.056, z + 0.144, w + 0.302, 0.065, 0.331);
    level(158);

    for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5);
        box(matte, 0x96_43_2f, u, h - 0.46, z + 0.047, 0.178, 0.317, 0.103);
        box(matte, trim, u, h - 0.379, z + 0.083, 0.268, 0.181, 0.164);
        box(matte, 0x97_47_37, u, h - 0.251, z + 0.112, 0.396, 0.13, 0.231);

        if (bay) {
            box(matte, copper, u, h - 0.84, z + 0.076, 0.14, 0.369, 0.109);
        }
    }

    level();
};

const shopPorch = builder => {
    const {box, concrete, matte, metal, lamp, panel, letters, light, rod, level} = builder;
    const x = 0.859;
    const levelY = 1.156;
    box(concrete, 0xa2_96_87, x, 0.419, 1.321, 7.461, 1.398, 2.748);

    for (let i = 0; i < 7; i++) {
        const z = 2.866 + 0.351 * i;
        box(concrete, 0xbc_b5_a9, x, levelY - 0.233 - i * 0.157, z, 7.472, 0.387, 0.362);
        box(metal, 0x90_86_79, x, levelY - 0.078 - i * 0.157, z + 0.173, 7.511, 0.046, 0.078);
    }

    box(concrete, 0xb4_a8_9c, x, 0.021, 5.854, 5.722, 0.158, 1.625);

    for (let i = 0; i < 3; i++) {
        box(concrete, 0xca_c0_b2, x, 0.116 - i * 0.059, 5.432 + 0.458 * i, 5.579, 0.158, 0.43);
    }

    for (const s of [-1, 1]) {
        const u = x + s * 3.527;
        box(metal, charcoal, u, 1.682, 1.337, 0.062, 1.113, 2.568);
        rod(metal, charcoal, [u, 2.194, 2.568], [u, 1.07, 5.47], 0.067);

        for (let i = 0; i < 4; i++) {
            box(metal, charcoal, u, 1.679 - 0.367 * i, 2.567 + 0.968 * i, 0.053, 1.057, 0.052);
        }
    }

    buildShopBay(builder, x, 0.119, 3.911, levelY, 2.769, {
        door: 1,
        leaves: 2,
        n: 4,
        id: 1,
        sill: 0.023,
        frame: cast,
        transom: 2.144,
    });

    box(metal, cast, x, 4.234, 2.409, 7.462, 0.328, 4.835);
    box(matte, cream, x, 4.057, 2.233, 7.387, 0.077, 4.392);
    box(metal, 0x78_3c_39, x, 4.383, 4.757, 7.513, 0.789, 0.263);

    for (let i = 0; i < 37; i++) {
        box(
            metal,
            i % 2 ? cast : 0x89_49_44,
            x + (7.385 * (i - 18)) / 37,
            4.385,
            4.891,
            0.093,
            0.764,
            0.032,
        );
    }

    for (const s of [-1, 1]) {
        rod(metal, frame, [x - 2.886, 1.107, 3.667], [x - 2.886 + s * 0.773, 4.186, 4.432], 0.102);
    }

    for (const u of [-1.565, 0.88, 3.311]) {
        box(lamp, light(0xff_ff_eb), u, 3.991, 2.924, 1.264, 0.062, 0.096);
    }

    const glow = light(0xe6_f4_ff, 1.172);
    panel(letters('WB'), light(0xcc_73_f3, 1.33), x - 2.775, 4.343, 4.959, 1.413, 0.653);
    panel(letters('OZON'), light(0x07_3f_bc, 1.18), x - 0.093, 4.374, 4.948, 3.298, 0.746);
    panel(letters('OZON'), glow, x - 0.093, 4.374, 4.978, 3.213, 0.657);
    box(matte, 0x24_4b_eb, x + 2.617, 4.388, 4.931, 1.052, 0.668, 0.082);
    box(matte, 0xec_2c_73, x + 2.617, 4.237, 4.99, 1.062, 0.288, 0.024);
    panel(letters('БАНК'), glow, x + 2.617, 4.29, 5.012, 0.898, 0.237);
    level(97);

    for (const s of [-1, 1]) {
        const u = x + 2.876 * s;
        box(matte, s > 0 ? 0x71_25_7a : 0x1e_6b_a2, u, 2.878, 0.161, 0.607, 0.965, 0.069);
        panel(letters(s > 0 ? 'WB' : 'OZON'), glow, u, 2.989, 0.219, 0.558, 0.204);
        box(matte, cream, u, 2.682, 0.238, 0.475, 0.052, 0.022);
    }

    level();
};

export const buildBolshevoDomByta = builder => {
    const {box, metal, matte, lamp, pose, concrete, panel, letters, light, level, rod} = builder;
    const w = 16.722;
    const d = 12.601;
    const top = 8.947;
    const base = 1.175;
    const rise = 3.511;
    box(concrete, frame, 0, 0.331, 0, w + 0.047, 1.743, d + 0.118);
    box(matte, charcoal, 0, top - 0.161, 0, w, 0.237, d);

    for (const s of [-1, 1]) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                ...brick,
                base: 0.991,
                h: rise,
                w,
                rows: 2,
                n: 5,
                width: 1.885,
                height: 1.917,
            });

            buildElevation(builder, {...brick, base: 7.912, w, width: 0, h: 1.127});
            masonry(builder, w, 0, top);
            box(matte, copper, 0, base, 0.058, w + 0.231, 0.177, 0.167);

            if (s > 0) {
                const left = 5.173;

                buildElevation(builder, {
                    ...brick,
                    x: -w * 0.5 + left * 0.5,
                    z: 0.068,
                    w: left,
                    width: 0,
                    base: 1.092,
                    h: 6.967,
                });

                panel(letters('WB'), light(0xac_26_76), -6.911, 4.174, 0.191, 1.249, 0.493);

                for (const y of [2.019, 5.803]) {
                    box(metal, sand, 0.896, y, 0.085, 1.947, 0.047, 0.115);
                }
            } else {
                shopPorch(builder);
            }

            buildRainPipe(builder, w * 0.5 - 0.337, 8.739, 0.19);
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            const wide = s === -1;
            buildElevation(builder, {...brick, w: d, base: 1.014, h: 7.921, width: 0});

            buildElevation(builder, {
                ...brick,
                w: 4.996,
                x: 3.413,
                z: 0.013,
                base: 1.137,
                h: rise,
                n: 1,
                rows: 2,
                width: 2.813,
                height: 1.942,
            });

            masonry(builder, d, 0, top);

            if (wide) {
                const mid = -1.873;

                const plan = [
                    [-4.317, 0],
                    [-3.689, 1.132],
                    [-0.048, 1.132],
                    [0.643, 0],
                ];

                for (let i = 0; i < 3; i++) {
                    const [x, z] = plan[i],
                        [u, v] = plan[i + 1],
                        l = Math.hypot(u - x, v - z);

                    pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
                        buildElevation(builder, {
                            ...brick,
                            w: l,
                            h: rise,
                            base,
                            rows: 2,
                            width: i === 1 ? 2.36 : 0.674,
                            height: 2.711,
                        });

                        buildElevation(builder, {...brick, w: l, h: 1.174, base: 8.069, width: 0});
                        box(matte, copper, 0, 1.037, 0.005, l, 0.327, 0.088);

                        for (const y of [1.715, 4.736, 8.035]) {
                            box(matte, trim, 0, y, 0.077, l + 0.05, 0.109, 0.131);
                        }

                        masonry(builder, l, 0.041, 9.173, true);
                    });
                }

                box(matte, frame, mid, 9.082, 0.521, 3.828, 0.269, 1.104);
                box(concrete, frame, mid, 0.357, 0.513, 4.122, 1.469, 0.971);
                const title = light(0xb7_2d_36, 1.118);

                for (const u of [mid - 1.583, mid + 0.019, mid + 1.524]) {
                    box(metal, frame, u, 9.993, 0.82, 0.055, 2.194, 0.067);
                }

                for (const y of [9.671, 10.421]) {
                    box(metal, frame, mid, y, 0.866, 3.843, 0.058, 0.067);
                }

                panel(letters('ДОМ'), title, mid, 10.697, 0.986, 2.547, 0.621);
                panel(letters('БЫТА'), title, mid, 9.932, 0.986, 3.497, 0.784);
                level(139);

                for (const innerSide of [-1, 1]) {
                    rod(
                        metal,
                        cast,
                        [mid + innerSide * 2.169, 9.139, 0.883],
                        [mid + innerSide * 1.082, 10.923, 0.934],
                        0.042,
                    );
                }

                builder.pose(mid, 0, 1.215, 0, () => {
                    box(matte, 0x25_41_96, 0, 6.382, 0.02, 2.166, 2.455, 0.063);

                    for (const [i, t] of [
                        '2 этаж',
                        'РЕМОНТ ОДЕЖДЫ',
                        'ОБУВЬ  •  ОКНА',
                        'СТОК',
                    ].entries()) {
                        box(matte, 0xb6_cc_d7, 0, 7.286 - i * 0.576, 0.064, 2.076, 0.501, 0.04);

                        panel(
                            letters(t),
                            0x25_53_86,
                            0,
                            7.286 - i * 0.576,
                            0.114,
                            1.929,
                            i === 3 ? 0.441 : 0.339,
                        );
                    }

                    for (let i = -6; i <= 6; i++) {
                        box(metal, cast, i * 0.172, 2.96, 0.114, 0.021, 2.589, 0.022);
                    }

                    for (let i = 0; i < 9; i++) {
                        box(metal, cast, 0, 1.943 + i * 0.253, 0.131, 2.287, 0.019, 0.027);
                    }
                });

                level();

                for (const u of [-5.826, 5.838]) {
                    box(matte, trim, u, 9.237, 0, 0.317, 0.749, 0.317);
                    box(matte, copper, u, 9.763, 0, 0.476, 0.548, 0.425, 0, 0, PI * 0.25);
                }

                box(matte, 0x23_4f_95, -5.431, 2.699, 0.034, 1.433, 0.378, 0.055);
                panel(letters('26А'), 0xe8_ed_fa, -5.423, 2.71, 0.091, 0.762, 0.256);
                box(lamp, light(0xff_ea_ce, 0.49), mid, 8.189, 1.232, 3.113, 0.047, 0.032);
            } else {
                buildElevation(builder, {
                    ...brick,
                    w: 5.588,
                    x: -3.058,
                    z: 0.013,
                    base: 1.137,
                    h: rise,
                    n: 2,
                    rows: 2,
                    width: 1.547,
                    height: 1.794,
                });

                buildCondenser(builder, 2.153, 3.759, 0.04);
            }
        });
    }
};

// the old brick walls and red curtains remain behind the light summer veranda
export const buildBolshevoTeahouse = (builder, building) => {
    const {box, metal, matte, panel, letters, pose, light, lamp, level} = builder;
    const {w} = building;
    const d = building.l;
    const red = 0x95_39_31;
    const h = 3.169;
    box(matte, 0xb5_a1_80, 0, 1.36, 0, w, 3.466, d);

    pose(0, 0, -1.774, 0, () =>
        buildGabledRoof(builder, w + 0.459, 9.576, 3.109, 5.126, 0x57_49_47, 0x98_4f_44),
    );

    box(metal, 0x93_59_44, 0, 3.143, 4.334, w + 0.459, 0.142, 4.274, 0, 0.046);

    for (const s of [-1, 1]) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.042,
                base: -0.424,
                width: 0,
                h: 3.685,
                color: 0xd9_bf_93,
                tile: wallFinish.silicate,
            });

            box(metal, red, 0, 2.925, 0.141, w + 0.242, 0.416, 0.266);
            box(metal, 0x59_49_40, 0, 0.168, 0.117, w, 0.34, 0.154);

            if (s > 0) {
                buildShopBay(builder, -0.372, 0.164, 1.158, 0.013, 1.215, {
                    n: 1,
                    id: 2,
                    sill: 0.526,
                });

                buildWallMountedAcUnit(builder, 3.469, 3.588, 0.043);
                box(metal, red, 0.484, 3.481, -1.92, 1.291, 0.752, 1.463);
            } else {
                const curtains = builder.graphic(
                    'burgundy-folds',
                    240,
                    135,
                    (ctx, canvasWidth, canvasHeight) => {
                        for (let i = 0; i < canvasWidth; i++) {
                            const graphicLight =
                                63 + 31 * Math.cos(i * 0.33) + 34 * Math.sin(i * 0.22);

                            ctx.fillStyle = `rgb(${106 + graphicLight},${Math.max(3, graphicLight * 0.18)},${
                                34 + graphicLight * 0.32
                            })`;

                            ctx.fillRect(i, 0, 1, canvasHeight);
                        }
                    },
                );

                for (const x of [-3.764, -1.36, 1.268, 4.431]) {
                    box(matte, buff, x, 1.524, 0.13, 1.603, 1.889, 0.118);
                    panel(curtains, light(0xff_79_85, 0.561), x, 1.519, 0.229, 1.481, 1.719);

                    for (const u of [-0.744, 0, 0.744]) {
                        box(metal, cream, x + u, 1.543, 0.244, 0.056, 1.786, 0.061);
                    }

                    box(metal, cream, x, 0.632, 0.247, 1.581, 0.076, 0.073);
                }

                buildShopBay(builder, 2.97, 0.227, 1.106, 0.037, 2.367, {
                    n: 1,
                    id: 4,
                    door: 0,
                    sill: 0.029,
                    frame: zinc,
                });

                buildWallMountedAcUnit(builder, 3.126, 3.329, 0.308);
                box(matte, 0x49_30_3a, -4.58, 2.71, 0.148, 2.786, 0.614, 0.245);
                panel(letters('Омар Хайям'), light(0xfa_c7_55), -4.58, 2.71, 0.314, 2.632, 0.359);

                const neon = builder.graphic(
                    'omar-tea',
                    670,
                    88,
                    ctx => {
                        ctx.fillStyle = '#ffeb42';
                        ctx.font = 'italic 900 78px Georgia';
                        ctx.fillText('Омар Хайям', 6, 69, 466);
                        ctx.fillStyle = '#ebfaff';
                        ctx.font = '900 33px Arial';
                        ctx.fillText('ЧАЙХАНА', 488, 42, 162);
                        ctx.fillStyle = '#82d5fe';
                        ctx.fillText('24 ЧАСА', 488, 78, 157);
                    },
                    true,
                );

                panel(neon, light(0xff_ff_e6, 1.377), -2.701, 5.545, -4.182, 6.676, 0.726);

                for (const x of [-5.741, -3.563, -1.462, 0.281]) {
                    box(metal, cast, x, 5.293, -4.363, 0.048, 1.153, 0.047);
                    box(lamp, light(0xff_d7_35), x, 5.167, -4.141, 0.621, 0.038, 0.047);
                }

                box(metal, frame, -2.628, 5.212, -4.273, 6.472, 0.053, 0.087);

                for (const x of [-5.74, 0.284]) {
                    builder.rod(metal, cast, [x, 5.736, -4.366], [x, 4.366, -5.854], 0.045);
                }

                box(metal, frame, 4.124, 2.822, 0.695, 4.398, 0.137, 1.534, 0, 0.108);
                box(lamp, light(0xff_ed_b5), 3.051, 2.758, 1.407, 1.625, 0.058, 0.099);
            }
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.017,
                base: -0.433,
                width: 0,
                h: 3.552,
                color: 0xda_ba_92,
                tile: wallFinish.silicate,
            });

            box(metal, red, 0, h - 0.084, 0.056, d + 0.221, 0.501, 0.154);

            if (s > 0) {
                box(metal, 0x54_4e_45, 2.954, 1.123, 0.067, 1.122, 2.331, 0.096);
                buildWallMountedAcUnit(builder, -0.128, 2.374, 0.16);
                buildWallMountedAcUnit(builder, 1.625, 4.091, 0.122);
                box(matte, zinc, 2.941, 1.122, 0.132, 0.276, 0.038, 0.031);
            } else {
                for (let j = 0; j < 5; j++) {
                    const x = -4.32 + j * 2.172;

                    buildShopBay(builder, x, 0.19, 2.066, 0, 2.563, {
                        n: 2,
                        id: 4,
                        frame: cream,
                        sill: 0.918,
                        transom: 2.521,
                    });

                    box(metal, copper, x, 0.416, 0.124, 2.159, 0.963, 0.096);
                    box(metal, cream, x - 1.078, 1.409, 0.281, 0.064, 2.727, 0.069);
                }

                box(metal, red, 0, 2.774, 0.353, d + 0.144, 0.188, 0.897, 0, 0.17);
                box(lamp, light(0x5e_ff_b3, 0.611), 0, 2.665, 0.794, d - 0.126, 0.039, 0.037);
                level(131);

                for (let i = -2; i <= 2; i++) {
                    builder.orb(
                        lamp,
                        light(0xff_c4_48),
                        i * 2.201,
                        2.366,
                        0.389,
                        0.136,
                        0.146,
                        0.138,
                        8,
                    );
                }

                level();
            }
        });
    }
};
