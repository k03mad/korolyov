import {buildShutter} from '../../architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../shops/channel-letters.js';
import {buildShopInterior} from '../../shops/interior-glass.js';

const {PI} = Math;
const steel = 0x9b_9d_9a;
const edge = 0x55_58_5a;
const ivory = 0xde_df_dc;
const white = 0xe7_e6_de;
const black = 0x21_25_28;

const glazing = (builder, w, z, s, art) => {
    const {box, metal, lamp, light, level, matte, pose} = builder;
    const cafe = art.i === 3;
    const narrow = w < 9;
    let top;

    if (cafe) {
        top = 2.988;
    } else {
        top = narrow ? 2.425 : 2.73;
    }

    const h = top - 0.232;
    const post = cafe ? black : edge;
    let windows;

    if (narrow) {
        windows = 2;
    } else if (w < 15) {
        windows = 6;
    } else {
        windows = w < 20 ? 8 : 12;
    }

    const pitch = w / (windows + 2);
    const door = windows * 0.5 * pitch;

    for (const sign of [-1, 1]) {
        const n = windows * 0.5;
        const width = n * pitch;
        const x = sign * (w * 0.5 - width * 0.5);
        let id = sign === 1 ? 16 : 11;

        if (art.i === 5 || art.i === 7) {
            id = sign === 1 ? 26 : 7;
        } else if (cafe) {
            id = sign === 1 ? 4 : 11;
        } else if (sign === -1) {
            id = [11, 17, 26, 4, 11, 17][s.index % 6];
        }

        buildShopInterior(
            builder,
            id,
            x,
            0.265 + h * 0.5,
            z,
            width,
            h,
            0,
            0,
            narrow ? 1.071 : 1.877,
            0xde_dd_d5,
        );

        box(metal, 0x64_65_5f, x, 0.214, z, width, 0.103, 0.188);

        for (let i = 0; i < n; i++) {
            const u = sign * (w * 0.5 - pitch * i);
            box(metal, post, u, top * 0.5, z + 0.022, 0.096, top, 0.09);
        }

        level(157);

        for (let j = 0; j < n; j++) {
            const u = sign * (w * 0.5 - pitch * (j + 0.5));
            box(matte, 0xca_cc_cd, u, 0.378, z + 0.066, 0.208, 0.073, 0.028);
            box(metal, steel, u, 0.919, z + 0.065, pitch, 0.014, 0.025);

            if (!narrow && j % 3 === 1) {
                box(lamp, light(0xff_df_9a, 0.462), u, top - 0.116, z + 0.012, 0.697, 0.023, 0.027);
            }
        }

        level();
    }

    buildShopInterior(
        builder,
        cafe ? 0 : 17,
        0,
        0.117 + top * 0.5,
        z + 0.052,
        pitch * 2,
        top - 0.196,
        0,
        0,
        2.4,
    );

    for (const i of [-1, 0, 1]) {
        box(metal, black, i * pitch, top * 0.5, z + 0.123, 0.092, top, 0.094);
    }

    for (const y of [0.123, 2.171]) {
        box(metal, black, 0, y, z + 0.134, pitch * 2 + 0.112, 0.126, 0.101);
    }

    box(metal, post, 0, 2.187, z + 0.068, w, 0.087, 0.114);
    box(metal, steel, 0, 0.069, z + 0.146, pitch * 2.39, 0.14, 0.426);
    box(metal, post, 0, top + 0.036, z + 0.078, w + 0.081, 0.138, 0.136);
    level(129);

    for (const sign of [-1, 1]) {
        box(metal, steel, sign * 0.138, 1.176, z + 0.303, 0.033, 0.671, 0.028);

        for (const y of [0.91, 1.434]) {
            box(metal, steel, sign * 0.138, y, z + 0.235, 0.04, 0.034, 0.145);
        }

        box(metal, 0xec_c6_3c, sign * pitch * 0.5, 1.338, z + 0.073, 0.132, 0.113, 0.021);
    }

    pose(-door + pitch * 0.43, 1.713, z + 0.124, 0, () =>
        art.face([1762, 1282, 284, 252], 0, 0, 0, 0.29, 0.26),
    );

    level();
};

// stacks of seasonal fluids, a slatted bin, and the freezer outside the mini-market
const crates = (builder, x, z, a, water = false) => {
    const {metal, matte, box, pose, drum} = builder;

    pose(x, 0.051, z, a, () => {
        const w = water ? 2.346 : 0.713;
        box(matte, black, 0, 0.302, 0, w, 0.578, 0.562);

        for (let i = 0; i < 8; i++) {
            box(
                metal,
                i % 2 ? 0xa6_69_31 : 0x9a_65_2e,
                0,
                0.069 + i * 0.063,
                0.293,
                w - 0.064,
                0.048,
                0.042,
            );
        }

        box(metal, 0x43_33_2a, 0, 0.616, 0, w + 0.047, 0.058, 0.607);

        if (!water) {
            box(matte, black, 0, 0.787, 0, 0.696, 0.284, 0.56);
            box(metal, 0x54_4d_42, 0, 0.952, 0, 0.717, 0.061, 0.581);
            return;
        }

        for (let j = 0; j < 10; j++) {
            const u = 0.213 * (j - 4.5);

            const col = [0x8a_c9_70, 0x78_ae_4a, 0xf6_c0_2f, 0xe7_a6_29, 0xe2_6e_5f, 0xb6_4c_5b][
                Math.floor(j * 0.6)
            ];

            box(matte, col, u, 0.813, 0.049, 0.188, 0.299, 0.233);
            drum(matte, col, u, 0.967, 0.058, 0.097, 0.083, 0.045, 7);
            drum(matte, 0x30_33_38, u, 1.023, 0.058, 0.041, 0.045, 0.042, 7);
            box(matte, j % 2 ? 0xfe_e8_c5 : 0xbc_e0_cd, u, 0.826, 0.172, 0.181, 0.085, 0.023);
        }

        box(matte, 0x30_77_34, 0, 0.624, 0.312, 0.526, 0.21, 0.023);
    });
};

// the wash bay opens onto the exit lane and has two display windows along the road
const buildServiceBay = (builder, x, z) => {
    const {box, metal, glass, pose, lamp, light} = builder;
    const blue = 0x46_a3_cf;
    const blueLamp = light(0x71_c7_f4, 1.14);
    const frame = 0x27_2d_2e;

    const windowAt = (u, w) => {
        box(metal, frame, u, 1.821, 0.135, w, 2.184, 0.121);
        box(glass, 0x52_5c_62, u, 1.821, 0.207, w - 0.19, 2.007, 0.043);

        for (const s of [-1, 1]) {
            box(metal, frame, u + (s * w) / 6, 1.821, 0.241, 0.077, 2.032, 0.053);
        }
    };

    const trim = (cx, w) => {
        box(metal, blue, cx, 3.319, 0.144, w, 0.171, 0.143);
        box(lamp, blueLamp, cx, 3.319, 0.227, w, 0.034, 0.057);
    };

    for (const dir of [-1, 1]) {
        pose(0, 0, -dir * z, dir === 1 ? PI : 0, () => {
            const doorX = (3.912 - x) * dir;
            buildShutter(builder, doorX, 0.163, 3.944, 0.038, 3.021, 0x42_49_4b, true);
            trim((4.457 - x) * dir, 9.227);
            box(metal, blue, (9.013 - x) * dir, 1.685, 0.17, 0.157, 3.373, 0.174);

            buildChannelLetters(
                builder,
                'Авто',
                doorX - 1.189,
                3.956,
                0.196,
                1.711,
                0.616,
                0x3f_b7_e5,
                black,
                0.093,
            );

            buildChannelLetters(
                builder,
                'Мойка',
                doorX + 0.936,
                3.956,
                0.196,
                2.471,
                0.629,
                white,
                black,
                0.093,
            );

            if (dir === 1) {
                windowAt(0.319, 3.486);
            }

            for (const sign of [-1, 1]) {
                const u = doorX + sign * 2.186;
                box(metal, black, u, 0.497, 0.373, 0.163, 1.208, 0.166);

                for (let j = 0; j < 4; j++) {
                    box(
                        metal,
                        0xff_bb_1d,
                        u,
                        0.234 + 0.212 * j,
                        0.468,
                        0.165,
                        0.086,
                        0.049,
                        0,
                        0,
                        0.389,
                    );
                }
            }
        });
    }

    pose(x, 0, 0, -PI * 0.5, () => {
        trim(0, 2 * z + 0.328);

        for (const s of [-1, 1]) {
            windowAt(s * 3.077, 3.617);
        }
    });
};

// the entrance faces the dispensers, with the two blue service doors facing the road
const optiShop = (builder, e, tone) => {
    const {box, metal, matte, glass, level, pose} = builder;
    const front = e.d * 0.5;
    const side = e.w * 0.5;
    box(matte, 0xca_cd_d0, 0, e.h * 0.5 - 0.215, 0, e.w, e.h + 0.416, e.d);
    box(metal, tone, 0, e.h - 0.482, 0, e.w + 0.303, 0.954, e.d + 0.298);
    box(metal, 0x0b_50_95, 0, e.h - 0.968, 0, e.w + 0.305, 0.063, e.d + 0.301);
    box(metal, steel, 0, e.h + 0.027, 0, e.w + 0.267, 0.055, e.d + 0.255);

    pose(0, 0, front, 0, () => {
        level(223);
        builder.panel(builder.letters('Магазин'), white, -1.307, e.h - 0.482, 0.16, 2.218, 0.329);
        box(metal, edge, -1.307, 1.228, 0.029, 1.832, 2.517, 0.182);

        for (const dir of [-1, 1]) {
            const u = -1.307 + dir * 0.426;
            box(metal, ivory, u, 1.246, 0.143, 0.843, 2.329, 0.073);
            box(glass, 0x36_44_44, u, 1.284, 0.182, 0.707, 2.042, 0.029);
            box(metal, white, u - dir * 0.264, 1.118, 0.224, 0.059, 0.464, 0.053);

            for (const h of [0.916, 1.321]) {
                box(metal, steel, u - dir * 0.264, h, 0.218, 0.048, 0.052, 0.086);
            }
        }

        box(matte, steel, -1.307, 0.073, 0.262, 2.197, 0.168, 0.569);
        box(metal, steel, -3.491, 1.581, 0.043, 1.197, 1.448, 0.187);
        box(glass, 0x36_42_49, -3.491, 1.596, 0.167, 1.026, 1.276, 0.082);
        box(metal, white, -3.487, 0.89, 0.172, 1.311, 0.073, 0.295);
        box(metal, tone, 1.758, 1.488, 0.124, 3.588, 1.594, 0.129);
        buildShutter(builder, 1.758, 0.199, 3.423, 0.773, 1.461, 0x8e_94_94, true);
        level();
    });

    level(154);

    for (const dir of [-1, 1]) {
        pose(dir * side, 0, 0, -dir * PI * 0.5, () => {
            for (let j = 1; j < 10; j++) {
                box(metal, steel, (j / 10 - 0.5) * e.d, 1.414, 0.008, 0.019, 2.853, 0.024);
            }

            for (let j = 1; j < 4; j++) {
                box(metal, steel, 0, j * 0.712, 0.011, e.d, 0.021, 0.022);
            }

            if (dir > 0) {
                return;
            }

            for (const x of [2.242, 4.646]) {
                box(metal, edge, x, 1.274, 0.036, 1.206, 2.37, 0.132);
                box(metal, 0x14_48_8d, x, 1.256, 0.112, 1.089, 2.267, 0.093);
                box(metal, steel, x - 0.413, 1.156, 0.183, 0.129, 0.054, 0.072);
                box(matte, steel, x, 0.062, 0.197, 1.432, 0.142, 0.514);
            }
        });
    }

    level();
};

const outlet = (builder, s, art, e) => {
    const {level, metal, matte, box, lamp, light, pose} = builder;
    const {i, tone} = art;
    const z = e.d * 0.5;
    const x = e.w * 0.5;
    const {h} = e;
    const cafe = i === 3;
    const wood = i === 0 || i === 4;
    const bay = art.i === 1;
    let side;

    if (bay) {
        side = 0x44_46_43;
    } else if (cafe) {
        side = 0x21_50_8a;
    } else {
        side = i === 7 ? 0x9a_ac_ba : 0xd9_da_d7;
    }

    const top = wood ? 0.913 : 0.664;
    let u;

    if (cafe) {
        u = e.w - 0.438;
    } else {
        u = e.w < 11 ? e.w - 0.721 : e.w - 1.383;
    }

    let front;

    if (i === 7) {
        front = 0.864;
    } else {
        front = bay ? 0.401 : 1;
    }

    box(matte, side, 0, h * 0.5 - 0.186, 0, e.w, h + 0.298, e.d);
    box(matte, edge, 0, 0.067, 0, e.w + 0.067, 0.342, e.d + 0.097);
    box(metal, side, 0, h - 0.57, 0.028, e.w + 0.276, 1.119, e.d + 0.277);
    box(metal, steel, 0, h + 0.016, 0, e.w + 0.316, 0.086, e.d + 0.341);

    if (!(s.index === 11 || s.index === 4)) {
        for (let k = 0; k < 2; k++) {
            const r = e.w * (k - 0.5) * 0.546;
            box(metal, steel, r, h + 0.233, -z * 0.472, 0.787, 0.326, 0.823);
            box(matte, edge, r, h + 0.429, -z * 0.472, 0.76, 0.151, 0.799);
            box(metal, ivory, r, h + 0.541, -z * 0.472, 0.899, 0.089, 0.908);
        }
    }

    const span = u * front;
    const shift = bay ? -e.w * 0.261 : 0;

    pose(shift, 0, z, 0, () => {
        glazing(builder, span, 0.058, s, art);

        if (wood) {
            box(matte, 0x74_4f_38, 0, 3.141, 0.088, span + 0.124, 0.732, 0.107);

            for (const dy of [-1, 1]) {
                box(metal, steel, 0, 3.145 + dy * 0.371, 0.158, span + 0.144, 0.065, 0.132);
            }

            level(145);

            for (let j = 0; j < 8; j++) {
                box(matte, 0x5c_39_24, 0, 2.833 + j * 0.083, 0.146, span + 0.075, 0.012, 0.014);
            }

            level(322);

            buildChannelLetters(
                builder,
                'МИНИМАРКЕТ',
                0,
                3.164,
                0.176,
                Math.min(span - 1.3, 4.914),
                0.349,
                0xff_fc_f4,
                0x57_38_27,
                0.051,
            );
        } else if (cafe) {
            box(metal, 0x00_53_a9, 0, 3.782, 0.135, e.w + 0.227, 1.335, 0.236);
            box(lamp, light(0x27_94_ee), 0, 3.145, 0.251, e.w + 0.262, 0.076, 0.044);
            level(372);

            const mark = builder.graphic(
                'Кафе у АЗС',
                1200,
                223,
                ctx => {
                    ctx.fillStyle = '#ff700b';
                    ctx.save();
                    ctx.transform(1, 0, -0.196, 1, 39, 0);
                    ctx.font = '900 177px Arial';
                    ctx.fillText('G-Drive', 36, 171, 623);
                    ctx.restore();
                    ctx.fillStyle = '#f9ffff';
                    ctx.font = 'bold 143px Arial';
                    ctx.fillText('кафе', 702, 158, 477);
                },
                true,
            );

            builder.panel(mark, light(0xff_ff_ff, 1.32), 0.041, 3.841, 0.268, 6.803, 1.074);
        } else {
            const k = e.h - 0.494;
            box(metal, tone, 0, k, 0.125, e.w * (bay ? 0.398 : 1.029), top + 0.126, 0.24);
            level(265);

            art.face(art.logo, 0, k, 0.257, Math.min(e.w * 0.641, 4.176), 0.609);
        }

        level(124);

        if (e.w > 9.6) {
            crates(builder, -span * 0.5 + 1.771, 0.413, 0, true);
            crates(builder, Math.min(2.07, span * 0.412), 0.421, 0.066);

            if (e.w > 14.1 && i !== 1) {
                crates(builder, span * 0.489 - 1.226, 0.415, 0, true);
            }
        }

        level();
    });

    if (bay) {
        buildServiceBay(builder, x, z);
    }

    if (i === 7) {
        const y = 1.55;
        box(metal, steel, 0, 2.71, z + 0.54, e.w + 0.163, 0.186, 1.192);
        box(metal, tone, 0, 2.753, z + 1.172, e.w + 0.192, 0.376, 0.207);

        for (let j = -1; j <= 1; j++) {
            box(metal, ivory, j * 1.436, y, z + 0.243, 0.067, 2.334, 0.096);
        }
    }

    // jointed composite panels and service entry at the rear
    level(202);

    for (const dir of [-1, 1]) {
        pose(dir * x, 0, 0, -dir * PI * 0.5, () => {
            const n = Math.max(2, Math.round(e.d / 1.53));

            for (let j = 1; j < n; j++) {
                box(metal, steel, e.d * (j / n - 0.5), h * 0.5, 0.014, 0.018, h - 0.178, 0.021);
            }

            if (bay && dir === 1) {
                return;
            }

            const seesWindow =
                (s.index === 3 && dir === -1) || s.index === 0 || s.index === 5 || i === 6;

            if (seesWindow) {
                const r = z * (dir === 1 ? 0.438 : -0.39);
                box(metal, black, r, 1.791, 0.028, 1.543, 1.36, 0.097);
                box(builder.glass, 0x53_5f_68, r, 1.791, 0.082, 1.391, 1.209, 0.033);
                box(metal, ivory, r, 1.791, 0.113, 0.07, 1.296, 0.035);
                box(metal, white, r, 1.117, 0.141, 1.629, 0.061, 0.245);
            }

            if (s.index === 3 && dir === -1) {
                const half = z * 0.468,
                    innerU = z - half - 0.024;

                buildShopInterior(builder, 26, innerU, 1.469, 0.067, half * 2, 2.545, 0, 0, 1.622);
                box(matte, 0x76_51_3a, innerU, 2.96, 0.102, 2 * half, 0.438, 0.137);
                box(metal, edge, innerU, 0.122, 0.138, 2 * half, 0.147, 0.176);

                for (let j = 0; j <= 5; j++) {
                    box(
                        metal,
                        edge,
                        innerU + half * (j * 0.4 - 1),
                        1.467,
                        0.122,
                        0.08,
                        2.543,
                        0.062,
                    );
                }

                box(metal, edge, innerU, 2.196, 0.124, 2 * half, 0.083, 0.061);
            }

            if (cafe || i === 5) {
                box(metal, tone, 0, h - 0.788, 0.121, e.d + 0.246, 1.228, 0.115);

                box(
                    metal,
                    cafe ? 0xde_6d_2a : steel,
                    z * 0.692,
                    h * 0.5,
                    0.071,
                    0.466,
                    h - 0.066,
                    0.216,
                );
            }
        });
    }

    pose(0, 0, -z, PI, () => {
        const n = Math.floor(e.w / 1.616);

        for (let j = 1; j < n; j++) {
            box(metal, steel, e.w * (j / n - 0.5), h * 0.5, 0.019, 0.021, h - 0.144, 0.028);
        }

        const door = bay ? x * 0.634 : -x * 0.562;
        box(metal, edge, door, 1.13, 0.061, 1.193, 2.355, 0.126);
        box(matte, steel, door, 1.117, 0.148, 1.062, 2.262, 0.055);
        box(metal, edge, door + 0.412, 1.152, 0.191, 0.188, 0.047, 0.122);
        box(metal, steel, door, 2.517, 0.424, 1.641, 0.121, 0.91, 0, 0.087);
        box(metal, white, 0.16 * x, 2.764, 0.277, 0.973, 0.728, 0.431);

        pose(
            0.16 * x,
            2.747,
            0.517,
            0,
            () => builder.drum(matte, 0x5d_61_64, 0, 0, 0, 0.279, 0.041, 0.287, 11),
            1,
            PI * 0.5,
        );

        box(metal, steel, 0.17 * x, 2.777, 0.522, 0.611, 0.041, 0.044);
    });

    for (const dir of [-1, 1]) {
        for (const outletSide of [-1, 1]) {
            box(metal, 0xc9_cb_c8, x * dir, h * 0.5, outletSide * z, 0.106, h, 0.152);
        }
    }

    level();
};

const office = (builder, e) => {
    const {box, metal, matte, glass, pose, level} = builder;
    box(matte, 0xd0_ce_ca, 0, 3.252, 0, e.w, 6.937, e.d);
    box(metal, 0xc1_c5_c4, 0, 6.693, 0, e.w + 0.423, 0.332, e.d + 0.422);

    for (let k = 0; k < 4; k++) {
        const side = k % 2;
        const w = side ? e.d : e.w;
        const l = side ? e.w : e.d;

        pose(0, 0, 0, k * PI * 0.5, () => {
            box(matte, 0xab_af_af, 0, 3.51, l * 0.5, w + 0.253, 0.362, 0.283);
            const n = side ? 6 : 8;

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                for (let r = 0; r < 2; r++) {
                    const door = r === 0 && (j === 2 || j === 5) && k === 0;

                    if (!r && j % 2 && !door) {
                        continue;
                    }

                    const y = door ? 1.211 : 1.734 + r * 3.47;
                    const h = door ? 2.413 : 1.484;
                    box(metal, white, x, y, l * 0.5 + 0.057, 1.756, h, 0.114);
                    box(glass, 0x4c_56_5d, x, y, l * 0.5 + 0.119, 1.603, h - 0.154, 0.062);
                    level(196);
                    box(metal, ivory, x, y, l * 0.5 + 0.159, 0.076, h, 0.023);
                    box(metal, steel, x, y - h * 0.5, l * 0.5 + 0.171, 1.83, 0.098, 0.317);
                    level();
                }
            }
        });
    }
};

export const buildFuelStationShop = (builder, s, art) => {
    for (const e of [s.shop, s.office]) {
        if (!e) {
            continue;
        }

        builder.pose(e.x, builder.ground(e.x, e.z), e.z, e.a, () => {
            if (e === s.office) {
                office(builder, e);
            } else if (art.i === 2) {
                optiShop(builder, e, art.tone);
            } else {
                outlet(builder, s, art, e);
            }
        });
    }
};
