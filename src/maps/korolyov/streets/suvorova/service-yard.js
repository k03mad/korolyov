import {
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {suvorovaServiceBoundary} from './block-plan.js';

const {PI} = Math;
const trim = 0x66_5c_56;
const rust = 0x73_42_37;
const zinc = 0x9d_99_90;
const cherry = 0x87_3f_38;
const bronze = 0x58_38_35;

const cream = 0xe7_d8_c6,
    graphite = 0x37_3c_3c;

// shadowed diamond panels on the concrete fence at the management office
const precast = builder => {
    const {box, concrete, panel} = builder;

    const stamp = builder.graphic('service-cast', 512, 288, (ctx, w, h) => {
        ctx.fillStyle = '#babcb8';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 3; j++) {
                const a = (i * w) / 6 + 3,
                    b = (j * h) / 3 + 3,
                    u = a + w / 6 - 6,
                    v = b + h / 3 - 6;

                const x = (a + u) * 0.5,
                    y = (b + v) * 0.5 - 2;

                const edge = [
                    [a, b],
                    [u, b],
                    [u, v],
                    [a, v],
                ];

                for (let k = 0; k < 4; k++) {
                    ctx.fillStyle = ['#dcdeda', '#aaadaa', '#8c8f89', '#c9cbc7'][k];
                    ctx.beginPath();
                    ctx.moveTo(...edge[k]);
                    ctx.lineTo(...edge[(k + 1) % 4]);
                    ctx.lineTo(x, y);
                    ctx.fill();
                }
            }
        }
    });

    for (const [x, z, u, v] of suvorovaServiceBoundary) {
        const len = Math.hypot(u - x, v - z),
            n = Math.max(1, Math.round(len / 3.337)),
            w = len / n;

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;
            const a = x + (u - x) * t;
            const b = z + (v - z) * t;

            builder.pose(a, builder.ground(a, b), b, Math.atan2(v - z, u - x), () => {
                box(concrete, 0xa9_ab_a8, 0, 0.957, 0, w, 2.407, 0.154);
                box(concrete, 0xc0_c1_bf, 0, 2.176, 0, w + 0.006, 0.114, 0.21);
                box(concrete, 0xc1_bf_b7, -w * 0.5, 1.016, 0, 0.186, 2.467, 0.241);
                box(concrete, 0x93_93_91, 0, 0.195, 0, w, 0.099, 0.228);
                builder.level(278);

                for (const s of [-1, 1]) {
                    panel(stamp, 0xff_ff_ff, 0, 1.167, s * 0.079, w - 0.19, 1.754, s > 0 ? 0 : PI);
                }

                builder.level();
            });
        }
    }
};

const serviceGate = (builder, sign) => {
    const {box, metal, lamp} = builder;
    const z = 15.327;

    builder.pose(-0.192, builder.ground(-0.192, z), z, 0, () => {
        box(metal, bronze, 0, 1.356, 0, 6.143, 2.951, 0.152);

        for (const x of [-3.033, -0.759, 1.463, 2.992]) {
            box(metal, graphite, x, 1.46, 0.079, 0.086, 3.396, 0.152);
        }

        for (const x of [-1.316, -0.24]) {
            box(metal, 0xbf_b8_a1, x, 1.286, 0.147, 0.037, 0.317, 0.045);
        }

        box(metal, 0x49_36_35, -0.761, 3.082, 0, 4.702, 0.879, 0.211);
        box(metal, 0x60_45_36, -0.756, 3.524, 0, 4.856, 0.094, 0.355);
        sign(0, -0.753, 3.105, 0.161, 4.544, 0.733, 0.054);
        sign(1, 2.205, 2.117, 0.141, 1.093, 0.486, 0.048);
        box(lamp, builder.light(0xff_e6_ce), 2.21, 2.49, 0.195, 0.559, 0.086, 0.173);
        builder.level(197);

        for (let j = 0; j < 50; j++) {
            box(metal, 0x61_3f_34, -2.962 + j * 0.12, 1.313, 0.087, 0.033, 2.692, 0.036);
        }

        box(metal, 0xca_c1_ab, 1.671, 1.176, 0.154, 0.038, 0.216, 0.054);
        builder.level();
    });
};

const stair = (builder, y) => {
    const {box, metal, matte} = builder;
    const base = y + 0.815;
    box(matte, 0xa7_8a_76, -0.85, y + 0.297, 1.045, 3.613, 0.999, 2.224);
    box(metal, 0x5c_3b_33, 0, base + 1.153, 0.103, 1.176, 2.36, 0.109);
    box(metal, 0xc3_b0_91, -0.428, base + 0.966, 0.178, 0.035, 0.373, 0.061);

    for (let i = 0; i < 5; i++) {
        box(
            builder.concrete,
            0xb0_6a_5d,
            0,
            y + 0.024 + (4 - i) * 0.163,
            2.167 + i * 0.32,
            1.718,
            0.23,
            0.365,
        );

        box(
            metal,
            0xb4_ad_a4,
            0,
            y + 0.141 + (4 - i) * 0.163,
            2.182 + i * 0.32,
            1.734,
            0.039,
            0.334,
        );
    }

    for (const u of [-2.57, 0.877]) {
        box(metal, rust, u, base + 1.356, 2.039, 0.073, 2.921, 0.078);
        box(metal, rust, u, base + 0.845, 1.067, 0.05, 0.072, 2.034);

        for (let i = 0; i < 6; i++) {
            box(metal, rust, u, base + 0.413, 0.118 + i * 0.338, 0.05, 0.856, 0.051);
        }
    }

    box(metal, rust, -1.689, base + 0.845, 2.062, 1.709, 0.059, 0.059);

    for (let i = 0; i < 5; i++) {
        box(metal, rust, -2.354 + i * 0.303, base + 0.394, 2.062, 0.047, 0.891, 0.049);
    }

    box(metal, 0x77_48_3b, -0.871, base + 2.688, 1.185, 4.732, 0.186, 2.569, 0, 0.068);
    box(metal, trim, -0.871, base + 2.935, 1.193, 4.765, 0.429, 2.577, 0, 0.068);
    box(builder.lamp, builder.light(0xff_e4_c3), -0.155, base + 2.544, 0.739, 0.535, 0.061, 0.17);
};

export const buildZhilservisOffice = (builder, building) => {
    const sign = buildStoreStrips(builder, 'suvorova-office', [
        ['ЖИЛСЕРВИС', '293040', '459adb', 'УПРАВЛЯЮЩАЯ КОМПАНИЯ'],
        ['ЖИЛСЕРВИС', '7b1721', 'f2d394', 'ПРИЁМНАЯ'],
    ]);

    const {box, matte} = builder;
    const {w} = building;
    const d = building.l;
    const base = 0.948;
    const h = 3.176;
    const top = base + h * 2 + 0.534;

    buildHippedRoof(builder, w, d, top, {
        hip: 6.251,
        lift: 2.351,
        tint: 0x93_8f_86,
        flues: 3,
        guards: false,
    });

    for (const s of [-1, 1]) {
        for (const end of [true, false]) {
            const span = end ? d : w;

            let selectedRotation;

            if (end) {
                selectedRotation = -s * PI * 0.5;
            } else {
                selectedRotation = s > 0 ? 0 : PI;
            }

            builder.pose(end ? s * w * 0.5 : 0, 0, end ? 0 : s * d * 0.5, selectedRotation, () => {
                buildPlinth(builder, span, 0, base, -0.746, cherry);

                const n = end ? 4 : 9,
                    step = span / n;

                const front = s > 0 && !end;

                const wall = {
                    base,
                    h,
                    tile: wallFinish.render,
                    kind: wallStyle.classical,
                    color: cream,
                    w: step,
                    width: 1.523,
                    height: 1.685,
                };

                for (let i = 0; i < n; i++) {
                    const x = (i + 0.5 - n * 0.5) * step;
                    const seed = building.seed + i * 0.3361 + s * 0.227 + (end ? 0.667 : 0);

                    if (front && i === 4) {
                        buildElevation(builder, {...wall, width: 0, x, seed});
                        buildElevation(builder, {...wall, x, base: base + h, seed});
                        stair(builder, builder.ground(0, d * 0.5 + 2));
                    } else {
                        buildElevation(builder, {...wall, x, seed, rows: 2});
                    }

                    builder.level(138);

                    if (i !== 4 || !front) {
                        for (let j = -4; j <= 4; j++) {
                            box(
                                builder.metal,
                                0x40_3f_3c,
                                x + j * 0.156,
                                base + h * 0.495,
                                0.087,
                                0.022,
                                1.671,
                                0.036,
                            );
                        }

                        for (const y of [1.315, 1.862]) {
                            box(builder.metal, 0x40_3f_3c, x, base + y, 0.091, 1.465, 0.035, 0.037);
                        }
                    }

                    builder.level();
                }

                buildElevation(builder, {
                    ...wall,
                    w: span,
                    width: 0,
                    base: base + h * 2,
                    h: 0.546,
                });

                for (const y of [base + h - 0.122, base + h + 0.047, top - 0.136]) {
                    box(matte, 0xc8_b7_a3, 0, y, 0.033, span + 0.127, 0.106, 0.192);
                }

                buildRainPipe(builder, -span * 0.5 + 0.412, top, 0.169);

                if (front) {
                    addAddressPlate(builder, building.street, '16', 9.523, 3.322, 0.154);
                }
            });
        }
    }

    precast(builder);
    serviceGate(builder, sign);
};

// the unnumbered industrial openings face the carriageway
export const buildSuvorovaHeatingStation = (builder, building) => {
    const {box, metal, matte} = builder;

    const {w} = building,
        d = building.l,
        top = building.height;

    box(matte, 0xa3_94_76, 0, top * 0.5 - 0.554, 0, w, top + 0.955, d);
    box(builder.concrete, 0x88_7e_6b, 0, top - 0.129, 0, w + 0.464, 0.269, d + 0.443);

    for (const s of [-1, 1]) {
        for (const end of [true, false]) {
            const span = end ? d : w;

            let rotation;

            if (end) {
                rotation = -s * PI * 0.5;
            } else {
                rotation = s > 0 ? 0 : PI;
            }

            builder.pose(end ? s * w * 0.5 : 0, 0, end ? 0 : s * d * 0.5, rotation, () => {
                const wall = {w: span + 0.034, z: 0.047, tile: wallFinish.stucco, width: 0};
                buildElevation(builder, {...wall, base: -1.146, h: 3.415, color: 0x6a_b6_ac});

                buildElevation(builder, {
                    ...wall,
                    base: 2.267,
                    h: top - 2.354,
                    color: 0xd9_ac_77,
                });

                box(metal, zinc, 0, top - 0.176, 0.126, span + 0.311, 0.179, 0.236);
                box(matte, 0x70_68_5d, 0, 0.071, 0.085, span, 0.252, 0.117);

                if (end) {
                    return;
                }

                const door = s > 0 ? -4.251 : 6.096;
                buildShutter(builder, door, 0.115, 3.571, -0.012, 3.284, 0x7f_88_82);
                box(metal, trim, door, 1.755, 0.214, 0.048, 3.333, 0.074);

                for (const u of [-1, 1]) {
                    box(metal, graphite, door + u * 0.181, 1.295, 0.216, 0.048, 0.314, 0.065);
                }

                for (const x of [door - 1.865, door + 1.875, door > 0 ? -12.07 : 10.512]) {
                    box(matte, 0x34_3e_3c, x, 4.158, 0.085, 1.695, 0.602, 0.115);
                    builder.level(182);

                    for (let i = 0; i < 6; i++) {
                        box(
                            metal,
                            0x55_4c_40,
                            x,
                            3.876 + i * 0.103,
                            0.134,
                            1.663,
                            0.033,
                            0.062,
                            0,
                            0.245,
                        );
                    }

                    builder.level();
                }

                box(metal, 0x6f_58_42, door, 3.51, 0.436, 4.217, 0.083, 0.941, 0, 0.104);

                box(
                    builder.lamp,
                    builder.light(0xff_e9_ae),
                    door,
                    3.37,
                    0.306,
                    0.591,
                    0.102,
                    0.124,
                );

                if (s > 0) {
                    buildShutter(builder, -11.386, 0.088, 1.118, 0.16, 2.362, 0x84_7b_69);
                    box(metal, 0x20_3e_6e, 2.132, 2.411, 0.149, 2.046, 0.646, 0.092);

                    buildChannelLetters(
                        builder,
                        'ЦТП 14',
                        2.132,
                        2.408,
                        0.211,
                        1.726,
                        0.398,
                        0xe9_e9_df,
                        0x18_2b_48,
                        0.035,
                    );
                }

                buildRainPipe(builder, span * 0.5 - 0.636, top, 0.249);
            });
        }
    }

    for (const x of [-7.383, 11.337]) {
        box(matte, 0xa7_8c_6f, x, top + 0.399, 1.781, 2.74, 0.886, 1.386);
        box(metal, graphite, x, top + 0.99, 1.781, 2.481, 0.342, 1.283);
        box(metal, zinc, x, top + 1.177, 1.781, 3.043, 0.108, 1.663);
    }
};
