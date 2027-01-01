import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

import {bolshevoHotelArrow} from './east-square-plan.js';
import {buildHotelArrow, buildServiceYard} from './forecourt/service-yard.js';

const {PI} = Math;
const cast = 0x59_40_40;
const copper = 0x98_3f_2e;
const buff = 0xd6_ac_91;
const sand = 0xdf_da_bf;
const brick = {kind: wallStyle.flat, tile: wallFinish.brick, color: 0xdf_80_5f};
const trim = 0xb5_59_3d;
const frame = 0x46_33_33;

const charcoal = 0x3e_38_36,
    cream = 0xe6_dd_cd;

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

const buildRamp = builder => {
    const {box, concrete, metal, rod, level} = builder;

    const drop = 1.073,
        run = 4.842;

    const start = 1.53;
    const end = start + run;

    const x = 5.351;
    const width = 1.409;
    const c = 0x9b_92_88;
    box(concrete, c, x, 0.453, 0.715, width + 0.244, 1.327, 1.683);

    box(
        concrete,
        c,
        x,
        0.458,
        start + run * 0.5,
        width,
        0.268,
        Math.hypot(run, drop) + 0.089,
        0,
        Math.atan2(drop, run),
    );

    for (const s of [-1, 1]) {
        const u = x + s * (width * 0.5 - 0.017);

        builder.skin(
            concrete,
            0x89_80_72,
            [
                [
                    [u, -0.233, start],
                    [u, -0.233, end],
                ],
                [
                    [u, 1.086, start],
                    [u, 0.013, end],
                ],
            ],
            true,
        );

        for (const y of [0.322, 0.605, 0.925]) {
            const top = 1.12 + y;
            const size = y > 0.8 ? 0.043 : 0.024;
            rod(metal, charcoal, [u, top, start], [u, top - drop, end], size);

            if (s === 1) {
                box(metal, charcoal, u, top, start * 0.5, size, size, start);
            }
        }

        level(124);

        for (let i = 0; i <= 15; i++) {
            const t = i / 15;
            const w = i % 5 ? 0.024 : 0.048;
            box(metal, charcoal, u, 1.568 - drop * t, start + run * t, w, 0.953, w);
        }

        level();
    }
};

const pickupBlue = 0x31_53_c7;
const pickupPink = 0xbd_26_96;

const buildPickupBlade = (builder, x, z, isOzon) => {
    const {metal, box, panel, light, letters} = builder;
    box(metal, cream, x + (isOzon ? 0.186 : -0.186), 4.588, z - 0.135, 0.627, 0.168, 0.269);
    box(metal, isOzon ? pickupBlue : pickupPink, x, 4.608, z, 0.541, 0.529, 0.164);

    if (isOzon) {
        for (const y of [-0.134, 0.124]) {
            box(metal, pickupPink, x, 4.608 + y, z + 0.093, 0.487, 0.116, 0.031, 0, 0, -0.241);
        }
    }

    panel(
        letters(isOzon ? 'OZON' : 'WB'),
        light(0xff_fa_f5),
        x,
        4.607,
        z + 0.126,
        0.492,
        isOzon ? 0.194 : 0.303,
    );
};

const buildCanopy = (builder, x) => {
    const {metal, matte, light, letters, panel, box, rod, lamp} = builder;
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

    for (const sign of [-1, 1]) {
        const u = x + sign * 3.097;

        for (const s of [-1, 1]) {
            rod(metal, frame, [u, 0.688, 3.664], [u + s * 0.568, 4.186, 4.432], 0.101);
        }

        box(lamp, light(0xff_ff_eb), x + sign * 1.562, 3.995, 2.489, 1.598, 0.066, 0.091);
    }

    const white = light(0xff_f8_ef, 1.054);

    builder.pose(x + 3.763, 0, 2.416, -PI * 0.5, () => {
        box(metal, cast, 0, 4.372, 0.03, 4.859, 0.773, 0.109);
        box(metal, pickupBlue, 0.403, 4.379, 0.102, 3.541, 0.669, 0.073);

        for (const i of [-1, 0, 1]) {
            box(
                metal,
                pickupPink,
                0.405 + i * 1.175,
                4.378,
                0.148,
                1.003,
                0.404,
                0.036,
                0,
                0,
                -0.247,
            );
        }

        panel(letters('OZON'), white, 0.402, 4.378, 0.177, 3.073, 0.647);
        box(metal, pickupPink, -1.873, 4.371, 0.106, 0.937, 0.682, 0.07);
        panel(letters('WB'), white, -1.874, 4.379, 0.172, 0.783, 0.471);
    });

    box(metal, pickupPink, x + 2.982, 4.388, 4.931, 1.132, 0.68, 0.086);
    panel(letters('OZON'), white, x + 2.982, 4.392, 5.002, 1.054, 0.391);
};

const shopPorch = builder => {
    const {box, concrete, metal, rod} = builder;
    const x = 0.859;
    const levelY = 1.139;
    box(concrete, 0xa2_96_87, x, 0.419, 1.321, 7.461, 1.398, 2.748);

    for (let i = 0; i < 7; i++) {
        const z = 2.866 + 0.351 * i;
        box(concrete, 0xbc_b5_a9, x, levelY - 0.233 - i * 0.157, z, 7.472, 0.387, 0.362);
        box(metal, 0x90_86_79, x, levelY - 0.078 - i * 0.157, z + 0.173, 7.511, 0.046, 0.078);
    }

    for (let i = 0; i < 3; i++) {
        box(concrete, 0xca_c0_b2, x, 0.068 - i * 0.034, 5.432 + 0.458 * i, 5.579, 0.158, 0.489);
    }

    buildRamp(builder);

    for (const s of [-1, 1]) {
        const u = x + s * 3.527;

        if (s < 0) {
            for (const h of [1.507, 1.853, 2.146]) {
                box(metal, charcoal, u, h, 1.337, 0.059, 0.058, 2.568);
            }
        }

        for (const h of [1.499, 1.838, 2.142]) {
            rod(metal, charcoal, [u, h, 2.568], [u, h - 1.024, 5.127], 0.052);
        }

        for (let i = 0; i < 4; i++) {
            box(metal, charcoal, u, 1.623 - 0.341 * i, 2.567 + 0.853 * i, 0.055, 1.067, 0.054);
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

    buildCanopy(builder, x);
};

export const buildBolshevoDomByta = builder => {
    const {box, metal, matte, lamp, pose, concrete, panel, letters, light, level, rod} = builder;
    const w = 16.722;
    const d = 12.601;
    const top = 8.947;
    const base = 1.175;
    const rise = 3.511;
    buildHotelArrow(builder, ...bolshevoHotelArrow);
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
                const left = 6.688;

                buildElevation(builder, {
                    ...brick,
                    x: -w * 0.5 + left * 0.5,
                    z: 0.068,
                    w: left,
                    width: 0,
                    base: 1.092,
                    h: 6.967,
                });

                panel(letters('WB'), light(0xe3_21_92), -6.911, 4.464, 0.191, 1.249, 0.493);

                buildCondenser(builder, 1.149, 4.831, 0.093);

                for (const x of [0, 3.344, 6.689]) {
                    for (const y of [1.811, 5.321]) {
                        box(metal, sand, x, y, 0.081, 1.966, 0.047, 0.119);
                    }
                }
            } else {
                shopPorch(builder);
            }

            buildRainPipe(builder, w * 0.5 - 0.337, 8.739, 0.19);
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            const wide = s === -1;
            buildElevation(builder, {...brick, w: d, base: 1.014, h: 7.921, width: 0});

            masonry(builder, d, 0, top);

            if (wide) {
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

                for (const u of [mid - 1.381, mid + 0.019, mid + 1.355]) {
                    box(metal, frame, u, 9.734, 0.82, 0.047, 1.395, 0.057);
                }

                for (const y of [9.671, 10.421]) {
                    box(metal, frame, mid, y, 0.866, 3.843, 0.058, 0.067);
                }

                const arch = [];

                for (let j = 0; j <= 16; j++) {
                    const angle = (PI * j) / 16;

                    arch.push([
                        mid + 2.002 * Math.cos(angle),
                        9.339 + 1.654 * Math.sin(angle),
                        0.806,
                    ]);
                }

                builder.line(metal, cast, arch, 0.027, 0.027);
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
                    box(metal, frame, 0, 6.248, 0.019, 2.411, 2.882, 0.063);
                    box(matte, 0x55_59_5c, 0, 6.241, 0.062, 2.314, 2.729, 0.052);

                    for (const y of [5.744, 7.034]) {
                        box(metal, frame, 0, y, 0.127, 2.338, 0.058, 0.063);
                    }

                    box(metal, frame, 0, 6.241, 0.129, 0.066, 2.744, 0.073);

                    panel(
                        letters('САЛОН'),
                        light(0xe4_e7_de, 0.784),
                        -0.588,
                        6.546,
                        0.158,
                        1.01,
                        0.652,
                    );

                    panel(
                        letters('КРАСОТЫ'),
                        light(0xe4_e7_de, 0.784),
                        0.593,
                        6.546,
                        0.158,
                        1.012,
                        0.652,
                    );

                    panel(
                        letters('РЕМОНТ'),
                        light(0xfb_4d_41, 0.951),
                        0,
                        5.291,
                        0.14,
                        2.131,
                        0.598,
                    );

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

                buildPickupBlade(builder, mid - 2.283, 1.121, true);
                buildPickupBlade(builder, mid + 2.274, 1.116, false);
                box(matte, cream, -5.398, 2.699, 0.034, 1.565, 0.302, 0.055);

                panel(
                    letters('Станционная пл. 26А'),
                    0x3e_36_2b,
                    -5.398,
                    2.705,
                    0.084,
                    1.489,
                    0.178,
                );

                box(lamp, light(0xff_ea_ce, 0.49), mid, 8.189, 1.232, 3.113, 0.047, 0.032);
            } else {
                buildServiceYard(builder);
            }
        });
    }
};
