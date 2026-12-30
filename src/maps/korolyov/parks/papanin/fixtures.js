import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {buildOfficeLights} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {papaninParkPaths} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const coal = 0x2d_30_34;
const zinc = 0x93_96_98;
const iron = 0x38_40_43;
const chalk = 0xe6_e1_d3;
const larch = 0xb0_6d_38;
const pine = 0xd3_8c_4a;
const mat = 0x75_53_38;

export const buildPapaninParkLamp = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x98_57_27, 0, 2.573, 0, 0.177, 4.826, 0.179);
    box(metal, coal, 0, 0.345, 0, 0.203, 1.128, 0.201);
    box(metal, iron, 0, 4.964, 0, 0.208, 0.113, 0.209);
    box(metal, iron, 0, 4.672, 0.462, 0.081, 0.088, 1.167);
    box(metal, iron, 0, 4.571, 0.865, 0.045, 0.276, 0.047);
    builder.drum(metal, iron, 0, 4.385, 0.865, 0.333, 0.207, 0.097, 9);

    builder.drum(
        builder.lamp,
        builder.light(0xff_ec_c4, 1.49),
        0,
        4.272,
        0.865,
        0.234,
        0.065,
        0.247,
        8,
    );
};

export const buildPapaninPergola = (builder, enclosed = false) => {
    const {box, metal, matte} = builder;
    const w = enclosed ? 7.279 : 6.42;
    const d = enclosed ? 5.731 : 2.178;

    const b = w * 0.5,
        h = enclosed ? 3.381 : 2.877;

    const wood = pine;

    for (const s of [-1, 0, 1]) {
        const x = (b - 0.135) * s;

        builder.line(
            metal,
            coal,
            [
                [x, -0.179, -d * 0.5],
                [x, h - 0.661, -d * 0.5],
                [x, h - 0.313, -d * 0.5 + 0.113],
                [x, h - 0.089, -d * 0.5 + 0.362],
                [x, h, -d * 0.5 + 0.627],
                [x, h, d * 0.5],
            ],
            0.143,
            0.127,
        );

        if (enclosed) {
            box(metal, iron, x, h * 0.49, d * 0.462, 0.14, h * 1.151, 0.14);
        }
    }

    for (const y of [0.476, 0.81, 0.974]) {
        box(matte, mat, 0, y, -0.379, w - 0.363, 0.137, 0.116);
    }

    for (let i = 0; i < 5; i++) {
        box(matte, pine, 0, 0.493, -0.269 + i * 0.119, w - 0.315, 0.082, 0.107);
    }

    for (const x of [1.393 - b, b - 1.393, 0]) {
        box(metal, coal, x, 0.144, -0.027, 0.149, 0.612, 0.55);
    }

    box(matte, 0x61_4d_39, 0, h - 0.065, 0.347, w - 0.092, 0.071, d - 0.53);

    for (let y = 0.178; y < h - 0.582; y += 0.145) {
        box(matte, larch, 0, y, -d * 0.5 - 0.062, w, 0.111, 0.084);
    }

    for (let i = 0; i <= 6; i++) {
        const t = (i * PI) / 12;

        box(
            matte,
            i < 5 ? larch : wood,
            0,
            h - 0.61 + 0.667 * Math.sin(t),
            -d * 0.5 + 0.621 - 0.694 * Math.cos(t),
            w,
            0.139,
            0.084,
            0,
            t,
        );
    }

    for (let z = -d * 0.5 + 0.731; z < d * 0.5; z += 0.144) {
        box(matte, wood, 0, h + 0.062, z, w, 0.071, 0.122);
    }

    if (enclosed) {
        for (const x of [-1.6, 1.6]) {
            box(metal, iron, x, 0.288, 1.351, 0.18, 0.91, 0.19);
            box(matte, larch, x, 0.779, 1.351, 2.379, 0.131, 0.97);
        }

        for (const s of sides) {
            for (let y = 0.177; y < 1.17; y += 0.144) {
                box(matte, larch, b * s, y, 0, 0.084, 0.103, d);
            }
        }
    }
};

export const buildPapaninChessBench = builder => {
    const {box, metal, matte} = builder;

    for (const u of [-2.121, 2.121]) {
        for (const x of [-0.749, 0.749, 0]) {
            const table = x === 0,
                y = table ? 0.787 : 0.433;

            box(metal, iron, u + x, y * 0.448, 0, 0.161, y + 0.188, 0.272);

            box(
                matte,
                table ? coal : larch,
                u + x,
                y,
                0,
                table ? 0.806 : 0.477,
                0.092,
                table ? 0.821 : 0.469,
            );
        }

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                const x = u + (i - 3.5) * 0.084,
                    z = (j - 3.5) * 0.084;

                box(matte, (j + i) % 2 ? 0xa2_a7_99 : 0x36_38_34, x, 0.839, z, 0.083, 0.012, 0.083);

                if ((i < 2 || i > 5) && j !== 3) {
                    builder.drum(
                        metal,
                        i < 2 ? chalk : coal,
                        x,
                        0.878,
                        z,
                        0.024,
                        i === 1 || i === 6 ? 0.06 : 0.094,
                        0.014,
                        6,
                    );
                }
            }
        }
    }
};

export const buildPapaninExerciseEquipment = builder => {
    const {metal, rod} = builder;

    for (const x of [-5.073, -2.613, -1.099, 1.6, 3.825, 5.641]) {
        const h = x < 0 || x > 4 ? 2.822 : 2.311;
        builder.drum(metal, iron, x, h * 0.433, 0, 0.081, h * 1.186, 0.079, 8);

        for (const y of [0.166, h - 0.066, h - 0.271]) {
            builder.drum(metal, 0xb5_5d_2c, x, y, 0, 0.109, 0.121, 0.113, 8);
        }
    }

    for (const [x, u, h] of [
        [-5.072, -2.613, 2.561],
        [-2.613, -1.099, 2.714],
        [-1.099, 1.6, 2.17],
        [1.6, 3.825, 2.082],
        [3.825, 5.641, 2.276],
    ]) {
        rod(metal, zinc, [x, h, 0], [u, h, 0], 0.066, 0.066, 7);
    }

    for (let y = 0.259; y <= 2.651; y += 0.297) {
        rod(metal, zinc, [-2.613, y, 0], [-1.099, y, 0], 0.055, 0.052, 6);
    }

    for (const x of [2.651, 3.254]) {
        builder.line(
            metal,
            zinc,
            [
                [x, -0.155, 1.391],
                [x, 1.284, 1.391],
                [x, 1.287, 3.713],
                [x, -0.154, 3.713],
            ],
            0.073,
            0.073,
            7,
        );
    }

    for (const s of sides) {
        builder.drum(metal, iron, s * 4.83, 1.074, -2.713, 0.101, 2.718, 0.096, 9);

        builder.line(
            metal,
            zinc,
            [
                [s * 4.83, 2.233, -2.713],
                [s * 4.83, 2.488, -1.198],
                [s * 4.83, 2.368, 0],
            ],
            0.064,
        );
    }
};

export const buildPapaninDogRun = builder => {
    const {box, rod, metal, matte, drum} = builder;

    for (const x of [-9, -6, -3, 0, 3, 6, 9, 12]) {
        const z = 8.24;
        drum(metal, iron, x, builder.ground(x, z) + 0.452, z, 0.078, 1.427, 0.078, 7);

        for (const h of [0.346, 0.659, 0.929]) {
            drum(metal, 0xff_d3_37, x, builder.ground(x, z) + h, z, 0.082, 0.133, 0.081, 7);
        }
    }

    for (const x of [-7, 6]) {
        const z = -3.172;
        const y = builder.ground(x, z);

        builder.pose(x, y, z, 0.139, () => {
            for (const s of sides) {
                box(matte, 0x48_68_73, s * 1.664, 0.694, 0, 3.737, 0.121, 1.017, 0, 0, -s * 0.408);

                for (let i = 0; i < 11; i++) {
                    box(
                        matte,
                        0xf5_c4_37,
                        s * (0.184 + 0.292 * i),
                        1.457 - 0.126 * i,
                        0,
                        0.076,
                        0.056,
                        1.05,
                        0,
                        0,
                        -s * 0.408,
                    );
                }

                rod(metal, iron, [0, -0.213, s * 0.358], [0, 1.397, s * 0.358], 0.091);
            }
        });
    }

    for (let i = 0; i < 3; i++) {
        const x = -9.416 + 8.81 * i;
        const z = -10.64;
        const y = builder.ground(x, z);

        for (const s of sides) {
            rod(metal, iron, [x + s * 1.061, y - 0.146, z], [x + s * 1.061, y + 1.246, z], 0.086);
        }

        box(metal, 0x48_88_89, x, y + 0.31 + i * 0.183, z, 2.152, 0.167, 0.093);
        box(metal, chalk, x, y + 0.417 + i * 0.183, z, 2.152, 0.046, 0.097);
    }

    buildYardSeat(builder, -15.86, -1.175, -PI * 0.5, 0, pine);
};

const pz = z => 362 + z * 0.993;

const px = x => 256 + x * 0.993;

const parkSign = (builder, x, z) => {
    const {metal, box} = builder;

    const map = builder.graphic('papanin-tour', 448, 920, (ctx, w, h) => {
        ctx.fillStyle = '#eeeae4';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#307851';
        ctx.beginPath();
        ctx.arc(76, 49, 26, 0, PI * 2);
        ctx.fill();
        ctx.fillStyle = '#293331';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('ПАРКИ КОРОЛЁВА', 119, 57);
        ctx.font = 'bold 25px Arial';
        ctx.fillText('ПАПАНИНСКАЯ ДАЧА', 60, 121);

        ctx.fillStyle = '#b8d5a5';
        ctx.beginPath();

        for (const [a, b] of [
            [-53, -142],
            [61, -144],
            [83, -121],
            [93, 188],
            [-139, 199],
            [-159, 181],
            [-166, 42],
            [-119, 39],
            [-109, -41],
            [-54, -79],
        ]) {
            ctx.lineTo(px(a), pz(b));
        }

        ctx.fill();
        ctx.fillRect(px(-175), pz(-182), 312, 23);
        ctx.strokeStyle = '#fffcf6';

        for (const [v, walk] of papaninParkPaths) {
            ctx.beginPath();

            for (const [walkX, walkZ] of walk) {
                ctx.lineTo(px(walkX), pz(walkZ));
            }

            ctx.lineWidth = v;
            ctx.stroke();
        }

        ctx.fillStyle = '#357a55';

        for (const [graphicX, graphicZ] of [
            [2, -126],
            [-37, -99],
            [-14, -36],
            [-61, 190],
            [-127, 155],
            [-40, 73],
            [2, 5],
        ]) {
            ctx.beginPath();
            ctx.arc(px(graphicX), pz(graphicZ), 5.87, 0, PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#303738';
        ctx.font = 'bold 23px Arial';
        ctx.fillText('06:00 – 23:00', 63, 618);
        ctx.font = '17px Arial';

        const text = [
            'Кафе   •   Бюст И. Д. Папанина',
            'Сцена   •   Игровые площадки',
            'Зона отдыха   •   Шахматы',
            'Воркаут   •   Настольный теннис',
            'Площадка для выгула собак',
            'Велопарковка   •   Туалеты',
        ];

        for (let i = 0; i < text.length; i++) {
            ctx.fillText(text[i], 60, 668 + i * 36);
        }
    });

    box(metal, coal, x, 0.168, z, 1.039, 0.591, 0.161);
    box(metal, chalk, x, 1.458, z, 1.068, 2.184, 0.174);
    builder.panel(map, 0xff_ff_ff, x, 1.458, z + 0.096, 1.062, 2.174);
};

const blackTop = 0x20_23_23;

export const buildPapaninParkGate = (builder, parking) => {
    const {box, metal, rod, matte} = builder;
    parkSign(builder, 4.837, -1.847);
    const list = parking ? [-7.786, -5.818] : [-1.328, 1.263];

    for (const x of list) {
        builder.drum(metal, zinc, x, 0.367, 0.26, 0.066, 0.991, 0.066, 8);
        builder.drum(metal, chalk, x, 0.792, 0.26, 0.076, 0.057, 0.076, 8);
    }

    if (parking) {
        box(matte, 0x6d_6c_69, 0, 0.107, -1.152, 0.665, 0.367, 1.872);

        for (const s of sides) {
            const x = s * 0.112,
                z = -1.152 + s * 0.446;

            box(metal, iron, x, 0.716, z, 0.346, 1.113, 0.352);
            box(metal, 0x4e_99_68, x, 1.296, z, 0.318, 0.068, 0.361);

            for (let j = 0; j < 9; j++) {
                box(
                    metal,
                    j % 2 ? chalk : 0xd4_3a_2e,
                    x + s * (0.162 + j * 0.022),
                    1.36 + j * 0.414,
                    z,
                    0.101,
                    0.424,
                    0.064,
                    0,
                    0,
                    -s * 0.054,
                );
            }

            box(metal, blackTop, x + s * 0.203, 1.068, z, 0.081, 0.151, 0.177);

            box(
                builder.lamp,
                builder.light(0x7d_ff_9f),
                x,
                0.881,
                z + s * 0.181,
                0.181,
                0.052,
                0.034,
            );
        }

        for (let i = 0; i < 13; i++) {
            const x = -8.328 + i * 0.937;

            builder.pose(x, builder.ground(x, 3.885), 3.885, 0, () => {
                box(matte, 0xde_db_c8, 0, 0.061, 0, 0.473, 0.016, 2.576);
            });
        }
    } else {
        for (const s of sides) {
            const x = s * 2.844,
                z = -5.761;

            rod(metal, iron, [x, -0.172, z], [x, 3.661, z], 0.035);

            const points = [
                [0, 0.414],
                [0.112, 0.892],
                [0.167, 1.672],
                [0.241, 2.501],
                [0.287, 3.15],
                [0.237, 3.52],
                [0.028, 3.655],
            ];

            builder.skin(
                matte,
                s > 0 ? 0xa1_c4_44 : chalk,
                points.map(([u, y]) => [
                    [x + s * u, y, z],
                    [x + s * (u + 0.668 * (1 - Math.max(0, y - 3.02) * 1.311)), y, z - 0.052],
                ]),
            );
        }
    }
};

export const buildPapaninParkCabin = (builder, guard = false) => {
    const {box, metal, matte} = builder;
    const w = guard ? 2.753 : 6.827;
    const d = guard ? 3.347 : 3.686;
    box(matte, 0x90_72_52, 0, 1.439, 0, w, 3.429, d);

    for (let i = 0; i < 4; i++) {
        const width = i % 2 ? d : w,
            z = (i % 2 ? w : d) * 0.5;

        builder.pose(0, 0, 0, i * PI * 0.5, () => {
            box(metal, coal, 0, 2.969, z, width + 0.015, 0.491, 0.129);
            box(metal, iron, 0, 0.153, z, width + 0.04, 0.596, 0.132);
            const n = Math.floor(width / 0.117);

            for (let j = 0; j < n; j++) {
                box(
                    matte,
                    0xcd_ab_7e,
                    width * ((j + 0.5) / n - 0.5),
                    1.516,
                    z + 0.026,
                    0.099,
                    2.343,
                    0.073,
                );
            }

            if (!guard && i === 2) {
                box(metal, coal, 0, 1.744, z + 0.106, 1.192, 0.793, 0.088);

                buildChannelLetters(
                    builder,
                    'WC',
                    0,
                    1.766,
                    z + 0.169,
                    0.691,
                    0.323,
                    chalk,
                    iron,
                    0.028,
                );
            }

            if (guard && i < 2) {
                buildOfficeLights(builder, 0.578, z + 0.128, 1, 1.138, 1.094, 1.253, coal);
            }

            if (i) {
                return;
            }

            if (guard) {
                box(metal, iron, -0.684, 1.304, z + 0.128, 0.983, 2.411, 0.114);

                buildChannelLetters(
                    builder,
                    'ОХРАНА',
                    0,
                    2.979,
                    z + 0.138,
                    1.795,
                    0.232,
                    chalk,
                    coal,
                    0.035,
                );
            } else {
                for (let j = 0; j < 3; j++) {
                    const x = (j - 1) * 2.216;
                    box(metal, iron, x, 1.299, z + 0.096, 1.253, 2.379, 0.127);
                    box(metal, chalk, x, 1.828, z + 0.173, 0.339, 0.383, 0.047);

                    buildChannelLetters(
                        builder,
                        ['М', 'Ж', 'WC'][j],
                        x,
                        1.817,
                        z + 0.204,
                        0.258,
                        0.174,
                        iron,
                        iron,
                        0.015,
                        1.31,
                        false,
                    );

                    box(metal, zinc, x + 0.477, 1.127, z + 0.179, 0.074, 0.287, 0.093);
                }

                buildChannelLetters(
                    builder,
                    'ТУАЛЕТ',
                    0,
                    2.971,
                    z + 0.131,
                    2.431,
                    0.284,
                    chalk,
                    iron,
                    0.029,
                );
            }
        });
    }

    box(metal, coal, 0, 3.221, 0, w + 0.368, 0.157, d + 0.295);
};
