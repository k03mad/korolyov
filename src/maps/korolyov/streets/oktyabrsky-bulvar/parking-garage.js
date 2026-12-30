import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math;
const grey = 0x9c_a4_9a;
const light = 0xe0_de_d8;
const roof = 0x4a_51_4f;
const green = 0x0d_55_49;

const clerestory = (builder, x, y, z, w = 2.842, h = 0.693, n = 4) => {
    const {box, metal, glass, matte} = builder;
    box(matte, 0x44_48_43, x, y, z, w + 0.112, h + 0.077, 0.163);
    box(glass, 0x39_45_4a, x, y, z + 0.089, w, h, 0.029);
    builder.level(241);

    for (const s of [-1, 1]) {
        box(metal, light, x, y + h * 0.5 * s, z + 0.12, w + 0.108, 0.046, 0.048);
    }

    for (let i = 0; i <= n; i++) {
        box(metal, light, x + w * (i / n - 0.5), y, z + 0.101, 0.044, h, 0.088);
    }

    builder.level();
};

// the two staggered bands of dark green panels continue around the end of the bulky service wing
const panels = (builder, w, h, end = false) => {
    const {metal, box} = builder;
    const splits = [0, 3.713, 6.261, 8.448, h];
    const step = Math.round(w / 5.276);

    for (let i = 1; i < splits.length; i++) {
        const height = splits[i] - splits[i - 1];
        const base = splits[i - 1];

        for (let j = 0; j < step; j++) {
            const cold = (j + 2 * i + (end ? 1 : 0)) % 5;

            let color;

            if (base === 0) {
                color = 0x39_83_45;
            } else if (i === 4) {
                color = 0x50_96_4c;
            } else {
                color = cold < 2 ? 0x23_78_74 : 0x5c_a2_42;
            }

            const x = w * ((j + 0.5) / step - 0.5);
            const off = cold < 2 ? 0.093 : 0.018;

            box(
                metal,
                color,
                x,
                base + 0.5 * height,
                off - 0.091,
                w / step + 0.003,
                height + 0.007,
                0.182,
            );
        }

        box(metal, 0x19_44_39, 0, base, 0.073, w + 0.012, 0.023, 0.052);
    }

    builder.level(196);

    for (let i = 0; i < step; i++) {
        box(metal, 0x29_63_45, w * (i / step - 0.5), h * 0.5, 0.029, 0.018, h, 0.066);
    }

    for (let i = 1; i < h; i++) {
        box(metal, 0x28_76_44, 0, i, 0.015, w, 0.017, 0.024);
    }

    builder.level();
};

export const buildOktyabrskiy2Parking = (builder, building) => {
    const {metal, matte, concrete, box, pose, level} = builder;
    const {w} = building;
    const d = building.l;
    const half = w * 0.5;
    const edge = d * 0.5;
    const height = 10.964;
    const screenEnd = 12.524;
    const span = half + screenEnd;
    const middle = (screenEnd - half) * 0.5;
    box(concrete, 0xa9_a7_a5, 0, -0.071, 0, w, 0.948, d);
    box(matte, 0x4a_86_56, middle, height * 0.5, 0, span, height, d - 0.291);
    box(metal, roof, middle, height, 0, span + 0.271, 0.154, d + 0.277);

    for (const v of [-1, 1]) {
        pose(middle, 0, edge * v, v < 0 ? PI : 0, () => panels(builder, span, height));
    }

    pose(-half, 0, 0, PI * 0.5, () => panels(builder, d, height, true));
    pose(screenEnd, 0, 0, -PI * 0.5, () => panels(builder, d, height, true));

    const eave = 3.294;
    const cap = 6.911;

    const east = 8.122,
        start = 13.276;

    const lower = half - east;
    const lo = (half + east) * 0.5;
    const upper = half - start;
    const hi = (half + start) * 0.5;
    box(metal, 0xf6_c0_2f, lo, 1.764, 0, lower, 3.096, d + 0.241);
    box(metal, 0x2d_68_63, lo, eave, 0, lower + 0.071, 0.369, d + 0.341);
    box(metal, 0xe6_dd_c9, hi, (cap + eave) * 0.5, 0, upper, cap - eave + 0.133, d + 0.594);
    box(metal, roof, hi, cap, 0, upper + 0.486, 0.117, d + 0.834);

    for (const s of [-1, 1]) {
        pose(lo, 0, s * (edge + 0.133), s < 0 ? PI : 0, () => {
            buildElevation(builder, {
                w: lower,
                base: 0.241,
                h: 3.027,
                width: 0,
                tile: wallFinish.fluted,
                color: 0xff_de_33,
            });

            for (let j = 0; j <= 7; j++) {
                const x = lower * (j / 7 - 0.5);
                box(metal, 0xdc_ce_ab, x, 1.622, 0.049, 0.119, 3.107, 0.145);

                if (j < 7) {
                    clerestory(builder, x + 2.446, 2.52, 0.111, 2.016, 0.434, 3);
                }
            }

            box(concrete, 0xaa_a7_9c, 0, 0.197, 0.172, lower + 0.177, 0.349, 0.389);
        });

        pose(hi, 0, s * (edge + 0.317), s < 0 ? PI : 0, () => {
            buildElevation(builder, {
                w: upper,
                base: eave,
                h: cap - eave,
                width: 0,
                tile: wallFinish.fluted,
                color: 0xff_f8_ea,
            });

            const n = 7;

            for (let j = 0; j < n; j++) {
                const x = upper * ((j + 0.5) / n - 0.5);

                if (s < 0 || j % 3 !== 2) {
                    clerestory(builder, x, 5.631, 0.044, 2.945, 0.707);
                }

                box(metal, 0xdb_d6_c6, x + (upper * 0.5) / n, 5.049, 0.011, 0.061, 3.477, 0.059);
            }

            box(metal, 0x85_85_79, 0, eave - 0.07, 0.031, upper + 0.111, 0.089, 0.147);
        });
    }

    pose(half, 0, 0, -PI * 0.5, () => {
        buildElevation(builder, {
            w: d,
            base: 0.15,
            h: 3.093,
            width: 0,
            tile: wallFinish.fluted,
            color: 0xd1_9c_39,
        });

        buildElevation(builder, {
            w: d,
            base: eave,
            h: cap - eave,
            width: 0,
            tile: wallFinish.fluted,
            color: 0xeb_e7_d8,
        });

        clerestory(builder, -1.7, 5.67, 0.053, 2.764, 0.71);
        addAddressPlate(builder, 'Октябрьский бульвар', '2', -3.441, 3.702, 0.191);
    });

    level(263);

    for (let j = 0; j <= 3; j++) {
        const x = half - ((upper - 1.771) * j) / 3 - 0.993;

        for (const s of [-1, 1]) {
            const z = (edge + 0.482) * s;

            builder.line(
                metal,
                0x89_84_7c,
                [
                    [x, 0.208, z],
                    [x, cap - 0.098, z],
                    [x, cap, z - s * 0.341],
                ],
                0.087,
                0.094,
                6,
            );
        }
    }

    for (const x of [-43.21, -25.13, -6.79, 4.217, 21.43, 41.28]) {
        const y = x < screenEnd ? height : cap;
        box(metal, 0x88_8a_82, x, y + 0.34, -0.726, 1.364, 0.603, 1.484);
        box(metal, 0x5b_62_5e, x, y + 0.815, -0.726, 1.229, 0.446, 1.399);
        box(metal, light, x, y + 1.031, -0.726, 1.611, 0.106, 1.794);
    }

    for (let j = 0; j < 20; j++) {
        const x = lo + lower * ((j + 0.5) / 20 - 0.5),
            z = edge + 0.692;

        box(concrete, 0xb7_b1_a7, x, 0.093, z, lower / 20, 0.216, 1.177, 0, 0.034);
        box(concrete, 0xad_a8_98, x, 0.008, z + 0.821, lower / 20, 0.204, 0.512);
    }

    level();
};

// covered mouth of the underground parking garage
export const buildBoulevardGarageEntrance = (builder, building) => {
    const {w: d, l: w} = building;
    const {matte, metal, lamp, light: lit, box, pose, rod, level} = builder;
    const high = 4.331;
    box(metal, 0x69_71_6b, 0, high, 0, w + 0.342, 0.168, d + 0.124);

    for (const s of [-1, 1]) {
        const x = (w * 0.5 - 0.169) * s;
        box(metal, grey, x, 2.067, 0, 0.146, 4.282, d);

        for (const z of [-d * 0.5 + 0.169, 0, d * 0.5 - 0.169]) {
            box(metal, light, x, 2.072, z, 0.237, 4.344, 0.237);
            box(metal, 0x64_5d_53, x, 0.279, z, 0.272, 0.766, 0.288);
        }
    }

    pose(0, 0, d * 0.5 - 0.064, 0, () => {
        box(metal, 0x31_44_3f, 0, 1.416, -0.237, w - 0.24, 3.368, 0.227);

        buildElevation(builder, {
            w: w - 0.368,
            z: -0.099,
            h: 3.077,
            width: 0,
            tile: wallFinish.metal,
            color: 0x38_76_6b,
        });

        box(metal, green, 0, 2.496, -0.038, w - 0.15, 0.077, 0.068);
        box(metal, 0x27_3b_36, 0, 1.514, -0.054, 0.097, 3.187, 0.09);
        box(metal, 0x53_6e_64, 0, 3.141, -0.077, w, 0.174, 0.194);

        for (const x of [-1.794, 1.794]) {
            box(lamp, lit(0xff_cd_6b), x, 3.017, -0.072, 0.409, 0.083, 0.073);
        }

        const sign = builder.graphic('no entry portal', 162, 162, ctx => {
            ctx.fillStyle = '#eee';
            ctx.beginPath();
            ctx.arc(81, 81, 80, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#c42821';
            ctx.beginPath();
            ctx.arc(81, 81, 74, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.fillRect(23, 67, 116, 28);
        });

        builder.panel(sign, light, -1.524, 1.729, 0.017, 0.471, 0.471);
        box(matte, 0x35_3c_3a, 0, 3.776, -0.261, w, 1.167, 0.183);

        buildChannelLetters(
            builder,
            'ПАРКИНГ',
            0,
            3.767,
            0.087,
            4.684,
            0.711,
            0xff_b4_3d,
            0xc1_7a_22,
            0.108,
        );

        for (const s of [-1, 1]) {
            const x = w * 0.5 * s;
            rod(metal, light, [x, 3.206, 0.031], [x - s * 1.14, 4.257, 0.031], 0.122, 0.107);
            rod(metal, light, [x - s * 1.193, 3.206, 0.031], [x, 4.257, 0.031], 0.116, 0.107);
        }

        level(192);

        for (const x of [-0.24, 0.24]) {
            box(metal, 0x40_44_40, x, 1.347, -0.029, 0.184, 0.078, 0.164);
        }

        for (let i = 0; i < 24; i++) {
            box(metal, 0x18_3f_3b, 0, i * 0.133, -0.064, w - 0.204, 0.021, 0.022);
        }

        const plate = builder.graphic('parking arrow', 136, 198, ctx => {
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, 136, 198);
            ctx.fillStyle = '#265597';
            ctx.fillRect(6, 6, 124, 186);
            ctx.fillStyle = '#fff';
            ctx.font = '900 110px Arial';
            ctx.fillText('Р', 31, 104);
            ctx.fillRect(61, 124, 16, 41);
            ctx.beginPath();
            ctx.moveTo(44, 150);
            ctx.lineTo(68, 177);
            ctx.lineTo(93, 150);
            ctx.fill();
        });

        box(metal, grey, w * 0.5 + 0.294, 1.922, 0.146, 0.069, 3.836, 0.068);
        builder.panel(plate, 0xff_ff_ff, w * 0.5 + 0.294, 3.387, 0.193, 0.688, 0.999);
        level();
    });
};

export const buildBoulevardTyreShed = (builder, building) => {
    const {w, l: d} = building;
    const {metal, matte, box, level, pose, rod} = builder;
    const high = 3.276;
    box(metal, 0x32_5d_42, 0, 1.296, 0, w, 3.834, d);
    const ridge = 0.689;

    for (const s of [-1, 1]) {
        box(
            metal,
            0x60_44_3c,
            0,
            high + ridge * 0.5,
            d * 0.25 * s,
            w + 0.57,
            0.178,
            d * 0.5 + 0.474,
            0,
            s * 0.199,
        );

        pose(0, 0, d * 0.5 * s, s < 0 ? PI : 0, () => {
            buildElevation(builder, {
                w,
                z: 0.034,
                h: high,
                width: 0,
                tile: wallFinish.fluted,
                color: 0x33_8f_51,
            });

            for (let i = 0; i < 9; i++) {
                const x = w * ((i + 0.5) / 9 - 0.5);
                box(metal, 0x36_55_4a, x, 1.293, 0.085, 4.888, 2.909, 0.097);
                box(metal, 0x24_68_42, x, 1.363, 0.144, 4.628, 2.704, 0.094);
                box(metal, 0x12_47_30, x, 1.379, 0.199, 0.055, 2.681, 0.079);

                for (const y of [0.828, 2.271]) {
                    box(metal, green, x, y, 0.197, 4.523, 0.069, 0.056);
                }
            }

            if (s > 0) {
                const x = w * 0.5 - 7.374;
                box(matte, 0x23_54_3e, x, 2.946, 0.377, 9.24, 0.801, 0.146);

                builder.panel(
                    builder.letters('АВТОСЕРВИС'),
                    0xe7_dc_b6,
                    x,
                    2.989,
                    0.476,
                    6.127,
                    0.559,
                );

                level(182);

                for (let i = 0; i < 5; i++) {
                    const innerX = w * ((i + 0.5) / 5 - 0.5);
                    rod(metal, grey, [innerX, 3.085, 0.137], [innerX, 3.567, 0.682], 0.066);

                    box(
                        builder.lamp,
                        builder.light(0xff_e6_bc),
                        innerX,
                        3.557,
                        0.708,
                        0.377,
                        0.092,
                        0.211,
                    );
                }

                level();
            }
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            builder.skin(metal, 0x27_76_46, [
                [
                    [-d * 0.5, 3.007, 0.03],
                    [d * 0.5, 3.007, 0.03],
                ],
                [
                    [0, high + ridge, 0.03],
                    [0.01, high + ridge, 0.03],
                ],
            ]);
        });
    }
};
