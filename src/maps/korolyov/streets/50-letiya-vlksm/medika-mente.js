import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {vlksmClinicDoors, vlksmClinicLights, vlksmClinicGates} from './clinic-plan.js';

const {PI} = Math;
const steel = 0x9c_a5_a5;
const white = 0xe6_e5_de;
const bronze = 0x52_40_3b;
const brown = 0x62_3d_30;
const beige = 0xd9_c1_97;

const angle = 0.010167,
    entry = vlksmClinicDoors[0],
    z = 18.364;

const inset = x => z + Math.sin(angle) * (x - entry);
const floor = -0.362;

const name = builder => {
    const logo = builder.graphic(
        'med centre',
        1152,
        226,
        ctx => {
            ctx.lineJoin = 'round';
            ctx.save();
            ctx.translate(110, 113);
            ctx.rotate(PI * 0.25);
            ctx.fillStyle = '#98c52e';
            ctx.fillRect(-75, -75, 150, 150);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-51, -51, 124, 124);
            ctx.restore();
            ctx.fillStyle = '#214d93';

            const circle = (x, y, r) => {
                ctx.beginPath();
                ctx.arc(x, y, r, 0, PI * 2);
                ctx.fill();
            };

            circle(104, 95, 13);
            circle(134, 81, 9);
            ctx.fillRect(93, 126, 21, 80);

            for (const s of [-1, 1]) {
                ctx.beginPath();
                ctx.lineWidth = 15;
                ctx.moveTo(104 + s * 36, 141);
                ctx.quadraticCurveTo(104 + s * 36, 117, 104, 121);
                ctx.strokeStyle = '#214d93';
                ctx.stroke();
            }

            for (const [text, x, fill] of [
                ['Medica', 236, '#2151a0'],
                ['Mente', 711, '#99c630'],
            ]) {
                ctx.font = '900 145px Georgia, serif';
                ctx.lineWidth = 8;
                ctx.strokeStyle = '#e2e3dd';
                ctx.strokeText(text, x, 158, 455);
                ctx.fillStyle = fill;
                ctx.fillText(text, x, 158, 455);
            }
        },
        true,
    );

    builder.panel(logo, 0x64_58_49, entry + 7.809, 3.567, z + 0.398, 5.963, 1.026, angle);

    builder.panel(
        logo,
        builder.light(0xff_ff_ff),
        entry + 7.767,
        3.617,
        z + 0.443,
        5.963,
        1.026,
        angle,
    );
};

const band = (builder, x, w, height, h, d, offset = 0, col = 0xff_cf_82) => {
    const {box, metal, matte} = builder;
    box(matte, col, x, height, offset, w, h, d);
    box(metal, 0xb1_85_5d, x, height + h * 0.5, offset, w + 0.077, 0.057, d + 0.074);
    box(metal, beige, x, height - h * 0.5, offset, w + 0.033, 0.043, d + 0.023);
    builder.level(208);
    const n = Math.round(w / 1.055);
    const m = Math.round(d / 1.068);

    for (let i = 1; i < n; i++) {
        box(metal, 0xad_87_5a, x + w * (i / n - 0.5), height, offset + d * 0.5, 0.014, h, 0.019);
    }

    for (const s of [-1, 1]) {
        for (let i = 1; i < m; i++) {
            box(
                metal,
                0x98_72_4e,
                x + w * 0.5 * s,
                height,
                offset + d * (i / m - 0.5),
                0.016,
                h,
                0.016,
            );
        }

        box(metal, 0xaf_86_55, x + w * 0.5 * s, height, offset, 0.017, 0.013, d + 0.023);
    }

    box(metal, 0xba_92_63, x, height, offset + d * 0.5, w, 0.019, 0.016);
    builder.level();
};

const glazing = (builder, x, w, i, turn = 0) => {
    const {box, metal, matte} = builder;

    const sill = 0.896,
        top = 3.012;

    builder.pose(x, 0, 0, turn, () => {
        box(matte, 0x5e_44_3a, 0, 0.068, -0.111, w, 1.702, 0.278);
        box(matte, 0x77_6b_59, 0, 3.048, -0.116, w, 0.191, 0.266);

        const n = Math.max(1, Math.round(w / 3.89)),
            span = w / n;

        for (let j = 0; j < n; j++) {
            const a = span * (j + 0.5 - n * 0.5);
            const id = i * 3 + j;
            const pane = span - 0.277;

            let shopId;

            if (id % 4 === 0) {
                shopId = 2;
            } else if (id % 4 === 1) {
                shopId = 17;
            } else {
                shopId = id % 4 === 2 ? 24 : 7;
            }

            buildShopInterior(
                builder,
                shopId,
                a,
                1.963,
                -0.113,
                pane,
                2.139,
                0,
                0,
                2.179,
                0xc3_e1_e9,
            );

            box(
                metal,
                0xcc_b3_97,
                a + span * 0.5,
                (top + sill) * 0.5,
                -0.009,
                0.279,
                top - sill,
                0.191,
            );

            for (let k = 0; k <= 3; k++) {
                box(metal, white, a + pane * (k / 3 - 0.5), 1.976, -0.04, 0.068, 2.075, 0.134);

                if (k < 3 && k !== id % 3) {
                    box(
                        metal,
                        white,
                        a + ((k - 1) * pane) / 3,
                        2.405,
                        -0.04,
                        pane / 3,
                        0.056,
                        0.079,
                    );
                }
            }

            builder.level(168);

            if (id % 5 !== 3) {
                const blinds = builder.graphic('aqua slats', 288, 110, ctx => {
                    for (let t = 0; t < 24; t++) {
                        ctx.fillStyle = t % 3 === 0 ? '#84aeb6' : '#91b3c2';
                        ctx.fillRect(t * 12, 0, 8, 110);
                        ctx.fillStyle = '#5e7b90';
                        ctx.fillRect(t * 12 + 8, 0, 1.5, 110);
                    }
                });

                blinds.alphaTest = 0.486;
                blinds.userData.shadow = false;
                const height = id % 5 === 1 ? 1.509 : 1.946;

                builder.panel(
                    blinds,
                    0x94_bd_ca,
                    a,
                    2.948 - height * 0.5,
                    -0.102,
                    pane - 0.086,
                    height,
                );
            }

            if (id % 3 === 1 && i !== 1) {
                buildCondenser(builder, a + 0.288, 0.644, 0, 1, 0.915);
            }

            builder.level();
        }

        for (const s of [-1, 1]) {
            box(metal, beige, w * 0.5 * s, 1.967, -0.015, 0.263, 2.189, 0.23);
        }

        box(metal, white, 0, sill, 0.038, w, 0.083, 0.237);
        box(metal, white, 0, top - 0.044, 0.037, w, 0.093, 0.198);
        box(metal, 0x77_58_3e, 0, 0.779, 0.056, w, 0.053, 0.085);
    });
};

const doors = (builder, main, x) => {
    const {box, matte, metal, level, lamp, light, line} = builder;
    const outer = main ? 4.421 : 3.413;

    builder.pose(x, 0, 0, 0, () => {
        const depth = main ? 3.553 : 3.446;

        band(
            builder,
            0,
            outer * 2,
            main ? 3.983 : 3.702,
            main ? 1.202 : 0.898,
            depth,
            depth * 0.5 - 0.026,
        );

        const ceiling = main ? 3.374 : 3.232;

        box(
            metal,
            0x82_79_74,
            0,
            ceiling - 0.08,
            depth * 0.5,
            outer * 2 - 0.061,
            0.171,
            depth - 0.075,
        );

        for (let j = -1; j <= 1; j++) {
            box(
                lamp,
                light(0xff_ef_d7),
                j * outer * 0.644,
                ceiling - 0.178,
                1.952,
                0.597,
                0.059,
                0.203,
            );
        }

        if (main) {
            buildChannelLetters(
                builder,
                'АПТЕКА',
                0,
                3.982,
                depth + 0.008,
                4.145,
                0.623,
                0x1d_96_51,
                0x12_4d_3e,
                0.168,
                1.027,
            );
        }

        const pitch = main ? 1.753 : 2.021;
        const age = main ? 0.46 : 0.341;
        box(matte, 0xd1_bb_93, 0, 1.576, -0.207, 3.879, 3.179, 0.341);

        buildShopInterior(
            builder,
            main ? 2 : 24,
            0,
            1.73,
            0.014,
            2.391,
            2.464,
            0,
            0,
            2.334,
            0xb8_cd_d5,
        );

        for (const s of [-1, 1]) {
            box(
                metal,
                brown,
                pitch * s,
                ceiling * 0.5 + 0.053,
                depth - 0.227,
                0.239,
                ceiling - 0.102,
                0.261,
            );

            box(metal, 0x3e_32_2f, pitch * s, 0.36, depth - 0.218, 0.294, 0.533, 0.325);
            box(metal, white, s * 0.529, 0.814, 0.087, 1.037, 0.829, 0.093);
            box(metal, white, s * 0.537, 2.584, 0.091, 1.056, 0.139, 0.108);
            box(metal, 0xde_db_d4, s * 1.153, 1.686, 0.083, 0.181, 2.594, 0.113);
            box(metal, white, s * 0.068, 1.543, 0.124, 0.068, 2.274, 0.127);
            box(matte, 0xc7_b5_98, s * 1.552, 1.698, 0.088, 0.624, 2.906, 0.234);

            line(
                metal,
                steel,
                [
                    [s * 0.212, 1.331, 0.162],
                    [s * 0.212, 1.331, 0.273],
                    [s * 0.212, 1.854, 0.273],
                    [s * 0.212, 1.854, 0.162],
                ],
                0.041,
                0.051,
                6,
            );

            const r = main ? 2.151 : 1.978;
            const edge = main ? 4.11 : 2.706;

            box(
                builder.concrete,
                0xa5_a2_9d,
                s * 0.5 * (edge + r),
                age * 0.5 - 0.058,
                1.891,
                edge - r,
                age + 0.07,
                3.783,
                0,
                0.108,
            );

            const rail = u =>
                line(
                    metal,
                    steel,
                    [
                        [u, age + 0.072, 0.351],
                        [u, age + 0.96, 0.351],
                        [u, age + 0.96, 2.33],
                        [u, 0.984, 3.729],
                        [u, 0.069, 3.729],
                    ],
                    0.066,
                    0.072,
                    7,
                );

            rail(s * edge);
            rail(s * 1.46);
            box(metal, steel, s * edge, age + 0.477, 2.293, 0.043, 0.953, 0.051);
            box(metal, steel, s * 1.46, age + 0.49, 2.293, 0.058, 0.914, 0.064);
            box(metal, steel, s * 1.46, age + 0.489, 1.36, 0.046, 0.048, 2.018);
        }

        box(metal, white, 0, 2.913, 0.094, 2.341, 0.143, 0.143);
        box(builder.concrete, 0xae_a4_9a, 0, 0.116, 1.231, 4.348, 2 * age - 0.213, 2.427);

        for (let j = 0; j < 3; j++) {
            const high = age * (3 - j) * 0.25;

            box(
                builder.concrete,
                0xb5_ad_a1,
                0,
                high * 0.5 - 0.094,
                2.624 + j * 0.412,
                3.017,
                high + 0.169,
                0.436,
            );

            box(metal, 0x79_72_67, 0, high - 0.026, 2.819 + j * 0.412, 3.007, 0.048, 0.079);
        }

        level(198);

        for (let i = 0; i < 32; i++) {
            box(
                metal,
                0x97_8d_81,
                outer * ((i + 0.5) / 16 - 1),
                ceiling - 0.173,
                depth * 0.498,
                0.014,
                0.025,
                depth - 0.109,
            );
        }

        const sign = builder.graphic('clinic door', 255, 336, (ctx, w, h) => {
            ctx.fillStyle = '#e1eced';
            ctx.fillRect(0, 0, w, h);
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#514940';
            ctx.beginPath();
            ctx.roundRect(11, 10, w - 22, h - 20, 13);
            ctx.stroke();
            ctx.font = 'bold 22px Georgia';
            ctx.fillStyle = '#322e2b';
            ctx.textAlign = 'center';

            for (const [i, caption] of ['МЕДИКА МЕНТЕ', 'АПТЕЧНЫЙ ПУНКТ'].entries()) {
                const y = 77 + 131 * i;
                ctx.fillText(caption, 128, y, 214);
                ctx.font = 'bold 13px Georgia';
                ctx.fillText('РЕЖИМ РАБОТЫ', 128, y + 21);
                ctx.font = 'bold 18px Georgia';
                ctx.fillText('Пн–Сб  9–21', 128, y + 45);
                ctx.fillText('Вс  9–20', 128, y + 65);
                ctx.fillRect(22, y + 76, w - 44, 2);
                ctx.font = 'bold 20px Georgia';
            }

            ctx.font = '12px Georgia';
            ctx.fillText('50-летия ВЛКСМ, 2А', 123, 305);
            ctx.font = 'bold 13px Georgia';
            ctx.fillText('MedicaMente', 84, 34);
        });

        builder.panel(sign, 0xff_ff_ff, -1.558, 1.997, 0.222, 0.569, 0.779);
        box(matte, 0x36_32_32, 0, age + 0.009, 0.519, 1.967, 0.044, 0.896);

        for (let i = 0; i < 6; i++) {
            box(matte, 0x76_70_6a, 0, age + 0.034, 0.129 + 0.143 * i, 1.942, 0.009, 0.028);
        }

        const d = main ? -1 : 1;
        builder.drum(metal, steel, d * 1.758, age + 0.397, 0.438, 0.171, 0.77, 0.19, 12);
        builder.drum(matte, 0x45_37_31, d * 1.758, age + 0.793, 0.438, 0.148, 0.029, 0.147, 12);

        const decal = builder.graphic('clinic notice', 148, 178, ctx => {
            ctx.fillStyle = '#ede3ce';
            ctx.fillRect(0, 0, 148, 178);
            ctx.textAlign = 'center';
            ctx.font = 'bold 33px Georgia';
            ctx.fillStyle = '#322e2b';
            ctx.fillText('ВХОД', 74, 97);
        });

        builder.panel(decal, white, -0.663, 1.526, 0.158, 0.241, 0.287);
        box(metal, 0xe5_e3_d6, -1.617, 2.68, 0.251, 0.129, 0.19, 0.075);
        box(metal, 0xce_33_23, -1.617, 2.699, 0.297, 0.073, 0.067, 0.047);
        box(metal, white, -1.005, 1.99, 0.127, 0.067, 1.878, 0.093);
        box(metal, white, -1.076, 1.412, 0.124, 0.184, 0.324, 0.104);
        level();
    });
};

const streetName = 'улица 50-летия ВЛКСМ';

const elevationAtEnd = (builder, w) => {
    const {box, metal, matte} = builder;
    band(builder, 0, w, 3.659, 1.201, 0.637);
    box(builder.plaster, 0xc1_b4_99, 0, 1.251, -0.211, w, 4.269, 0.571);
    box(matte, bronze, 0.47, 0.931, 0.12, 1.597, 2.159, 0.187);
    box(metal, 0x42_45_47, 0.473, 2.164, 0.543, 2.287, 0.127, 1.196, 0, 0.109);

    for (const s of [-1, 1]) {
        box(metal, 0x56_49_3f, s * 2.114, 2.007, 0.054, 1.324, 0.908, 0.146);
    }

    addAddressPlate(builder, streetName, '2А', 0.549, 3.562, 0.443);
};

const annex = builder => {
    const {box, metal, matte} = builder;
    const west = -80.443;
    const east = -20.776;

    builder.pose(0, floor, 0, 0, () => {
        builder.pose(entry, 0, z, angle, () => {
            const next = vlksmClinicDoors[1] - entry;
            const w = east - west;
            box(matte, 0x58_4f_48, 0, 4.102, -5.911, w, 0.412, 12.302);
            box(metal, 0x53_46_3f, 0, 4.343, -5.839, w + 0.144, 0.083, 12.273);
            band(builder, 0, w + 0.142, 3.555, 1.091, 0.543, 0.016);

            for (let j = 0; j < 3; j++) {
                const a = [west - entry, 1.873, next + 1.873][j];
                const b = [-1.858, next - 1.858, east - entry][j];
                glazing(builder, (a + b) * 0.5, b - a, j);
            }

            for (const x of [-10.832, -4.434, 2.427, 6.163, 14.315, 18.414]) {
                buildCondenser(builder, x, 0.543, 0.064, x < 0 ? 1 : -1, 0.894);
            }

            for (const [i, x] of [0, next].entries()) {
                doors(builder, !i, x);
            }

            for (const [x, width] of [
                [-13.108, 11.753],
                [14.992, 7.53],
            ]) {
                buildChannelLetters(
                    builder,
                    'МЕДИЦИНСКИЙ ЦЕНТР',
                    x,
                    3.622,
                    0.332,
                    width,
                    0.517,
                    0x1d_4e_a0,
                    0xe3_ef_f5,
                    0.105,
                );
            }

            for (const x of [-28.49, -21.327, -11.214, -0.434, 16.832, 28.599]) {
                box(builder.matte, 0x9b_97_92, x, 4.719, -2.841, 1.442, 1.162, 1.024);
                box(metal, 0x44_46_4a, x, 5.156, -2.841, 1.066, 0.586, 0.819);
                box(metal, 0x81_7e_76, x, 5.493, -2.841, 1.682, 0.098, 1.194);
            }
        });

        name(builder);

        for (const s of [-1, 1]) {
            const x = s > 0 ? east : west;
            const front = inset(x);
            const back = s > 0 ? 6.455 : -2.532;
            const span = front - back;

            builder.pose(x, 0, (front + back) * 0.5, -s * PI * 0.5, () => {
                band(builder, 0, span + 0.16, 3.555, 1.101, 0.559, 0.011);
                box(matte, 0x6d_64_59, 0, 4.082, -3.767, span, 0.398, 7.931);
                box(metal, 0x51_48_40, 0, 4.316, -3.767, span + 0.078, 0.104, 7.933);

                if (s < 0) {
                    box(builder.plaster, 0xc0_ad_9b, 0, 1.238, -0.144, span, 4.404, 0.311);
                    glazing(builder, span * 0.128, span * 0.747, 4);
                    box(matte, brown, -8.245, 1.316, 0.147, 1.514, 2.388, 0.166);
                    addAddressPlate(builder, streetName, '2А', -5.678, 3.546, 0.428);
                } else {
                    glazing(builder, 0, span, 6);
                }
            });
        }

        builder.pose(-76.603, 0, -2.394, PI, () => {
            elevationAtEnd(builder, 7.984);
        });
    });
};

const parkingSigns = builder => {
    const accessible = builder.graphic(
        'wheelchair',
        171,
        171,
        ctx => {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#ffffff';
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.lineWidth = 15;
            ctx.beginPath();
            ctx.arc(61, 23, 13, 0, PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(60, 49);
            ctx.lineTo(67, 93);
            ctx.lineTo(112, 93);
            ctx.lineTo(131, 137);
            ctx.lineTo(155, 126);
            ctx.moveTo(65, 64);
            ctx.lineTo(99, 64);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(61, 111, 42, 0.289, 4.014);
            ctx.stroke();
        },
        true,
    );

    const blue = builder.graphic('reserved parking', 256, 256, (ctx, w, h) => {
        ctx.fillStyle = '#ebede8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0c499b';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.textAlign = 'center';
        ctx.font = 'bold 220px Arial';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('Р', 124, 205);
    });

    for (const u of vlksmClinicLights.slice(2, 4)) {
        const parkingSignsZ = 22.51;
        const y = builder.ground(u, parkingSignsZ);
        builder.box(builder.metal, steel, u, y + 2.997, parkingSignsZ, 0.747, 0.717, 0.065);
        builder.panel(blue, 0xff_ff_ff, u, y + 3.001, parkingSignsZ + 0.036, 0.731, 0.717);
        builder.box(builder.metal, white, u, y + 2.416, parkingSignsZ, 0.747, 0.389, 0.072);
        builder.panel(accessible, 0x1e_24_26, u, y + 2.416, parkingSignsZ + 0.042, 0.369, 0.366);
    }

    for (const [i, x] of [-53.386, -48.638].entries()) {
        const v = i ? 31.598 : 31.521,
            y = builder.ground(x, v);

        builder.panel(accessible, 0xbb_bb_b8, x, y + 0.015, v, 1.172, 1.459, PI, -PI * 0.5);

        for (const s of [-1, 1]) {
            builder.box(
                builder.matte,
                0xbf_be_b8,
                x + s * 0.812,
                y + 0.011,
                v,
                0.092,
                0.008,
                1.816,
                0,
                0.006,
            );

            builder.box(
                builder.matte,
                0xbf_be_b8,
                x,
                y + 0.011 - s * 0.004,
                v + s * 0.901,
                1.644,
                0.008,
                0.087,
                0,
                0.006,
                0.003,
            );
        }
    }
};

const darkSteel = 0x32_37_36;

const forecourt = builder => {
    const {box, metal, matte, lamp, light, line, level, ground} = builder;
    level(325);

    for (const [i, x] of vlksmClinicLights.entries()) {
        const v = 22.383,
            y = ground(x, v);

        const s = i % 2 === 0 ? -1 : 1;

        line(
            metal,
            0x34_39_36,
            [
                [x, y, v],
                [x, y + 3.821, v],
                [x + s * 0.736, y + 4.352, v + 0.265],
            ],
            0.138,
            0.134,
        );

        builder.rod(
            lamp,
            light(0xff_e6_c6),
            [x + s * 0.077, y + 3.801, v + 0.053],
            [x + s * 0.719, y + 4.26, v + 0.282],
            0.079,
            0.082,
        );

        box(metal, darkSteel, x, y + 0.152, v, 0.239, 0.278, 0.215);
    }

    for (const [i, [x, v, a]] of vlksmClinicGates.entries()) {
        builder.pose(x, ground(x, v), v, a, () => {
            const s = i ? 1 : -1;

            for (const k of [-1, 1]) {
                const u = k * 2.342;
                box(metal, 0x39_46_4d, u, 0.497, 0, 0.394, 1.121, 0.449);
                box(matte, 0xc3_32_20, u, 0.686, 0, 0.434, 0.552, 0.469);
                box(metal, 0x42_40_42, u, 1.059, 0, 0.464, 0.092, 0.494);
                box(lamp, light(0x82_e6_6a), u, 0.941, 0.248, 0.239, 0.077, 0.044);
                box(matte, 0x65_5f_59, u, 0.043, 0, 0.667, 0.161, 0.748);
            }

            {
                const u = s * 2.122;

                line(
                    metal,
                    0xde_db_d2,
                    [
                        [u, 0.961, 0],
                        [u - s * 0.958, 4.921, 0],
                    ],
                    0.097,
                    0.071,
                );

                for (let j = 0; j < 6; j++) {
                    const t = j * 0.157;

                    builder.rod(
                        matte,
                        0xe1_34_22,
                        [u - s * 0.958 * t, 0.961 + 3.96 * t, 0],
                        [u - s * 0.958 * (t + 0.078), 0.961 + 3.96 * (t + 0.078), 0],
                        0.111,
                        0.085,
                    );
                }

                builder.drum(metal, 0x8b_81_78, u, 0.987, 0, 0.163, 0.285, 0.161, 9);
            }
        });
    }

    const tile = builder.concrete;
    const col = 0xb5_ab_9c;

    for (let i = 0; i < 20; i++) {
        const u = -80.81 + (i + 0.5) * 3.016;
        const y = ground(u, 20.33);
        box(tile, col, u, y - 0.136, 20.333, 3.015, 0.331, 4.997, 0, 0.006, 0.0044);

        if (Math.abs(u - entry) > 2.498) {
            box(
                matte,
                col,
                u,
                ground(u, 22.871) - 0.023,
                22.868,
                3.017,
                0.162,
                0.178,
                0,
                0,
                0.0044,
            );
        }
    }

    for (const [i, d] of [
        23.218, 24.117, 25.016, 25.915, 26.814, 27.713, 28.612, 29.511,
    ].entries()) {
        const y = ground(entry, d);

        box(
            matte,
            0xd6_d2_c2,
            entry,
            y - 0.008 + (i > 4 ? 0.019 : 0),
            d,
            4.025,
            0.008,
            0.464,
            0,
            0.006,
            0.0047,
        );
    }

    for (const x of [-54.087, -50.649, -47.271]) {
        box(matte, 0xc7_c8_c0, x, ground(x, 31.825) + 0.012, 31.825, 0.108, 0.009, 5.615, 0, 0.005);
    }

    parkingSigns(builder);
    level();
};

export const buildMedikaMenteClinic = builder => {
    annex(builder);
    forecourt(builder);
};
