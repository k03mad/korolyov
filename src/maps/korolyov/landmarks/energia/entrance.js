import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    configureBillboardSequence,
    buildBillboardDisplay,
} from '../../../../city/furniture/digital-billboards.js';
import {random} from '../../../../core/planar.js';

import {ENERGIA_CIRCLE_X} from './square-plan.js';

const stone = 0xa5_98_89;
const ivory = 0xef_e1_c9;
const chalk = 0xf8_eb_d9;
const bronze = 0x48_3a_30;
const ash = 0xae_a4_9a;
const silver = 0xda_dd_da;

const sides = [-1, 1],
    {PI} = Math;

const orbitalScreens = builder => {
    const cards = [
        ['Первый спутник', '4 октября 1957'],
        ['«Луна-2»', '14 сентября 1959'],
        ['«Восток»', '12 апреля 1961'],
        ['«Восток-6»', '16 июня 1963'],
        ['Первый выход', '18 марта 1965'],
        ['«Луноход-1»', '17 ноября 1970'],
    ];

    const screen = builder.graphic(
        'orbital-slides',
        1152,
        1008,
        ctx => {
            const seed = random(374_664);

            for (const [i, [heading, line]] of cards.entries()) {
                ctx.save();
                ctx.translate((i % 2) * 576, Math.floor(i / 2) * 336);
                ctx.beginPath();
                ctx.rect(0, 0, 576, 336);
                ctx.clip();
                ctx.fillStyle = '#06152a';
                ctx.fillRect(0, 0, 576, 336);

                for (let j = 0; j < 288; j++) {
                    ctx.fillStyle = seed() < 0.4 ? '#8092c4' : '#dae5ff';
                    ctx.fillRect(576 * seed(), 336 * seed(), seed() * 2, seed() * 2);
                }

                const moon = i === 1 || i === 5;

                const ring = (x, y, r, dark, light, edge, offset = -0.42) => {
                    ctx.save();

                    const gradient = ctx.createRadialGradient(
                        x + offset * r,
                        y - 0.514 * r,
                        0.171 * r,
                        x,
                        y,
                        r,
                    );

                    gradient.addColorStop(0, light);
                    gradient.addColorStop(0.83, dark);
                    gradient.addColorStop(1, edge);
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(x, y, r, 0, 2 * PI);
                    ctx.fill();
                    ctx.restore();
                };

                ring(433, 621, 409, '#102046', '#0a1120', '#77dffb');
                ring(438, 624, 403, '#09377a', '#102952', '#d3f0ff');
                ctx.strokeStyle = '#e8faff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.ellipse(315, 206, 348, 54, -0.307, 0, 2 * PI);
                ctx.stroke();

                const x = 437,
                    y = 137;

                if (moon) {
                    ring(x, y, 83, '#2b2d3b', '#fff7dc', '#786e64');

                    for (let j = 0; j < 95; j++) {
                        const a = seed() * 2 * PI,
                            r = seed() * 76;

                        ctx.fillStyle = '#3f435045';
                        ctx.beginPath();
                        ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, seed() * 7, 0, PI * 2);
                        ctx.fill();
                    }
                } else if (i) {
                    ctx.save();
                    ctx.translate(x, y);
                    ctx.rotate(0.49);
                    ctx.fillStyle = '#c2d2e0';
                    ctx.fillRect(-39, -6, 78, 59);
                    ctx.fillStyle = '#454a55';
                    ctx.fillRect(-46, 33, 92, 12);
                    ctx.fillStyle = '#d19951';
                    ctx.fillRect(-44, -1, 88, 15);
                    ring(0, -29, 52, '#1b2b35', '#e6e1d3', '#abbed9');
                    ring(13, -34, 19, '#9b9f9e', '#fdfefa', '#454457');
                    ring(13, -34, 14, '#1d334c', '#8298b0', '#252635');
                    ctx.restore();
                } else {
                    ctx.lineWidth = 3;

                    for (let j = 0; j < 4; j++) {
                        ctx.beginPath();
                        ctx.moveTo(x, y);
                        ctx.lineTo(x - 23 - j * 36, y - 156 + j * 33);
                        ctx.stroke();
                    }

                    ring(x, y, 60, '#2d4979', '#fbfbfb', '#cfebff');
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.ellipse(x, y, 63, 18, -0.399, -0.18, 3.291);
                    ctx.stroke();
                }

                ctx.fillStyle = '#faf8f3';
                ctx.font = '900 41px Arial';
                ctx.fillText(heading, 36, 131, 304);
                ctx.fillStyle = '#c9e6ff';
                ctx.font = 'bold 27px Arial';
                ctx.fillText(line, 39, 176);
                ctx.fillStyle = '#faf8f3';
                ctx.font = 'bold 20px Arial';
                ctx.fillText('КОРОЛЁВ', 39, 57);
                ctx.fillStyle = '#f9b442';
                ctx.fillRect(39, 70, 98, 4);
                ctx.restore();
            }
        },
        true,
    );

    return configureBillboardSequence(builder, screen);
};

const portalSign = builder => {
    const mark = builder.graphic(
        'energia-emblem',
        896,
        288,
        ctx => {
            ctx.lineJoin = 'round';
            ctx.save();
            ctx.transform(1, 0, -0.21, 1, 0, 0);
            ctx.font = '900 119px Arial';
            const text = 'ЭНЕРГИЯ';
            ctx.strokeStyle = '#4b453f';
            ctx.lineWidth = 7;
            ctx.strokeText(text, 77, 202, 602);
            ctx.fillStyle = '#fffbec';
            ctx.fillText(text, 73, 198, 602);
            ctx.restore();

            for (const [w, col] of [
                [31, '#454139'],
                [20, '#fbfff4'],
            ]) {
                ctx.strokeStyle = col;
                ctx.lineWidth = w;
                ctx.beginPath();
                ctx.moveTo(461, 117);
                ctx.bezierCurveTo(631, 19, 838, 27, 841, 92);
                ctx.bezierCurveTo(846, 175, 682, 244, 543, 259);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(662, 220);
                ctx.bezierCurveTo(722, 183, 795, 106, 747, 65);
                ctx.bezierCurveTo(688, 22, 604, 53, 548, 86);
                ctx.stroke();
            }
        },
        true,
    );

    builder.panel(mark, 0xee_e9_df, 0, 8.678, 1.688, 4.198, 1.441);
};

const face = builder => {
    const {box, metal, matte} = builder;

    const dial = builder.graphic(
        'wall-clock-energy',
        256,
        256,
        (ctx, w, h) => {
            ctx.translate(0.5 * w, 0.5 * h);

            for (const [r, tint] of [
                [127, '#514739'],
                [121, '#e1cfa7'],
                [117, '#edeae1'],
            ]) {
                ctx.fillStyle = tint;
                ctx.beginPath();
                ctx.arc(0, 0, r, 0, PI * 2);
                ctx.fill();
            }

            for (let i = 0; i < 60; i++) {
                ctx.save();
                ctx.rotate((i * PI) / 30);
                ctx.fillStyle = '#242938';
                ctx.fillRect(i % 5 ? -1 : -3, -112, i % 5 ? 2 : 6, i % 5 ? 7 : 16);

                if (i % 5) {
                    ctx.restore();
                    continue;
                }

                ctx.translate(0, -81);
                ctx.rotate((-i * PI) / 30);
                ctx.font = 'bold 22px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(String(i / 5 || 12), 0, 8);
                ctx.restore();
            }

            for (const [a, width, len] of [
                [5.429, 9, 65],
                [1.257, 6, 96],
            ]) {
                ctx.save();
                ctx.rotate(a);
                ctx.fillRect(-width * 0.5, -len, width, len + 9);
                ctx.restore();
            }

            ctx.fillStyle = '#952d1c';
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, PI * 2);
            ctx.fill();
        },
        true,
    );

    builder.pose(
        0,
        3.319,
        -3.266,
        0,
        () => builder.drum(metal, 0x51_48_3e, 0, 0, 0, 0.745, 0.104, 0.746, 36),
        1,
        PI / 2,
    );

    builder.panel(dial, 0xfd_fd_fd, 0, 3.319, -3.189, 1.462, 1.462);

    for (const s of sides) {
        box(matte, 0xe1_d2_b9, s * 4.667, 3.138, -3.418, 1.772, 1.789, 0.049);
        box(metal, 0x62_4b_3a, s * 4.667, 3.339, -3.355, 1.134, 0.744, 0.075);

        builder.panel(
            builder.letters('РКК «ЭНЕРГИЯ»'),
            0xd6_b8_70,
            s * 4.667,
            3.363,
            -3.299,
            1.016,
            0.138,
        );
    }
};

const rotunda = builder => {
    const {box, metal, cream, matte} = builder;
    box(cream, ivory, 0, 4.02, -11.02, 16.182, 8.944, 15.123);

    const cladding = (x, w, n) => {
        buildElevation(builder, {
            w,
            n,
            x,
            z: -3.418,
            base: -0.429,
            rows: 2,
            h: 4.021,
            height: 2.247,
            width: 1.381,
            color: ivory,
            kind: wallStyle.classical,
            tile: wallFinish.travertine,
        });
    };

    cladding(0, 6.136, 3);

    for (const s of sides) {
        cladding(s * 6.724, 2.533, 1);
    }

    for (const s of sides) {
        for (const x of [3.632, 5.451, 7.777]) {
            box(builder.porcelain, chalk, s * x, 3.862, -3.299, 0.433, 8.024, 0.457);
        }

        for (const z of [-3.009, -1.149, 0.771]) {
            const x = s * 3.93;
            box(builder.porcelain, chalk, x, 3.731, z, 0.611, 8.027, 0.61);

            for (const y of [0.221, 2.621, 6.744]) {
                box(matte, ivory, x, y, z, 0.687, 0.339, 0.692);
            }

            box(metal, ash, x, 0.141, z, 0.708, 0.377, 0.707);
        }
    }

    face(builder);

    for (const y of [0.141, 0.553]) {
        box(matte, 0x77_73_6a, 0, y, -3.292, 16.249, 0.137, 0.426);
    }

    box(matte, 0xcb_bb_9e, 0, 7.311, -1.168, 7.993, 0.527, 4.902);
    box(builder.porcelain, ivory, 0, 8.448, -1.273, 8.475, 2.851, 4.586);

    const arc = (mat, col, y, h, depth, swell) => {
        const row = (t, d) =>
            Array.from({length: 25}, (_, j) => {
                const x = (j / 12 - 1) * 4.315;
                return [x, t, 0.953 + d + swell * (1 - (x * x) / 18.62), j * 0.25, t / 6];
            });

        builder.skin(mat, col, [row(y, depth), row(y + h, depth)]);
        builder.skin(mat, col, [row(y + h, depth), row(y + h, -0.991)]);
        builder.skin(mat, col, [row(y, -0.991), row(y, depth)]);
    };

    arc(builder.porcelain, ivory, 7.064, 2.866, 0.045, 0.534);
    arc(matte, 0x99_8e_7c, 7.03, 0.095, 0.134, 0.526);
    arc(metal, 0x86_79_69, 9.875, 0.14, 0.163, 0.543);
    arc(matte, chalk, 9.558, 0.134, 0.091, 0.529);

    for (const s of sides) {
        box(builder.porcelain, ivory, s * 4.186, 8.504, -1.493, 0.253, 2.836, 5.026);
        box(metal, silver, s * 3.914, 7.643, 0.914, 0.058, 0.099, 0.847);

        for (const t of [-1, 1]) {
            const y = 8.219,
                z = -11.491 + 4.087 * t;

            box(metal, 0xae_b4_b6, s * 4.067, y + 0.774, z, 8.455, 0.171, 8.619, 0, 0.273 * t);
            builder.level(254);

            for (let i = 0; i < 10; i++) {
                box(
                    metal,
                    0x76_79_77,
                    s * (0.317 + i * 0.85),
                    y + 0.863,
                    z,
                    0.042,
                    0.083,
                    8.678,
                    0,
                    0.273 * t,
                );
            }

            builder.level();
        }
    }

    box(metal, 0x7d_81_7f, 0, 10.156, -11.501, 16.527, 0.193, 0.323);

    for (const x of [-4.277, 1.803, 6.029]) {
        box(matte, ash, x, 9.714, -11.953, 0.931, 1.467, 0.734);
        box(metal, 0x6f_77_76, x, 10.406, -11.953, 1.062, 0.137, 0.779);
    }

    portalSign(builder);
};

const entry = (builder, x) => {
    const {box, metal, matte} = builder;
    box(matte, 0x38_34_30, x, 1.712, -2.631, 2.066, 3.491, 0.089);
    box(builder.glass, 0x89_a1_a0, x, 1.68, -2.546, 1.892, 3.329, 0.116);
    buildRecessedEntry(builder, x, 0.047, -2.443, 1.926, 2.37, bronze);
    box(metal, bronze, x, 2.939, -2.433, 0.061, 1.043, 0.152);

    for (const s of sides) {
        box(metal, bronze, x + 0.979 * s, 2.939, -2.454, 0.088, 1.089, 0.154);
    }

    box(metal, bronze, x, 3.426, -2.442, 2.047, 0.121, 0.189);
    box(metal, 0x93_86_7a, x, 0.007, -2.102, 2.153, 0.125, 0.644);
    box(builder.lamp, builder.light(0xff_ed_c2, 0.748), x, 4.779, -1.128, 0.781, 0.077, 0.389);
};

const wall = (builder, s, screen) => {
    const {box, cream, metal, matte} = builder;
    const cap = 0x71_6c_63;
    box(cream, 0x8c_82_75, s * 16.176, 3.167, -9.438, 18.818, 7.488, 13.445);
    box(matte, 0x75_64_53, s * 16.11, 4.278, -2.721, 18.363, 1.313, 0.276);
    box(cream, 0xb6_ab_99, s * 16.117, 5.891, -1.879, 18.543, 2.027, 3.612);
    box(matte, 0xd1_c4_af, s * 16.211, 5.032, -1.289, 18.943, 0.29, 2.753);
    box(metal, cap, s * 16.221, 6.949, -8.19, 19.316, 0.099, 16.428);

    for (let i = 0; i < 5; i++) {
        const x = (8.931 + i * 4.033) * s;
        box(builder.porcelain, ivory, x, 3.423, -0.54, 1.342, 7.657, 2.394);
        box(matte, 0x7d_70_61, x, 0.182, -0.508, 1.358, 0.497, 2.433);
        box(metal, cap, x, 7.267, -0.545, 1.35, 0.124, 2.431);
        builder.level(260);

        for (let y = 0.984; y < 7.15; y += 0.864) {
            box(matte, ash, x, y, 0.663, 1.338, 0.011, 0.019);
        }

        box(metal, 0x65_5f_59, x, 3.868, 0.74, 0.116, 0.274, 0.121);

        if (i === 2) {
            box(builder.lamp, 0xff_ec_c7, x, 3.839, 0.801, 0.081, 0.224, 0.029);
        }

        builder.level();

        if (i < 4) {
            entry(builder, x + s * 2.016);
        }
    }

    const u = s * 29.31;
    box(cream, stone, u, 3.248, -7.983, 8.072, 7.137, 15.803);
    box(metal, cap, u, 6.883, -7.951, 8.112, 0.137, 15.913);

    buildElevation(builder, {
        w: 7.628,
        n: 2,
        x: u,
        z: -0.038,
        base: -0.164,
        h: 3.781,
        rows: 1,
        width: 1.083,
        height: 2.037,
        tile: wallFinish.granite,
        color: stone,
        kind: wallStyle.flat,
    });

    box(matte, 0x26_25_24, u, 5.12, 0.069, 4.513, 2.697, 0.273);
    buildBillboardDisplay(builder, u, 5.12, 0.228, 4.276, 2.443, 0, 1.39, screen);

    for (let i = 0; i < 8; i++) {
        box(matte, 0x87_7b_69, u, 0.286 + i * 0.836, -0.061, 7.76, 0.018, 0.044);
    }
};

export const buildEnergiaEntrance = builder => {
    const {box, metal, matte} = builder;

    builder.pose(ENERGIA_CIRCLE_X, builder.ground(ENERGIA_CIRCLE_X, -196.82), -196.82, 0, () => {
        rotunda(builder);
        const screen = orbitalScreens(builder);

        for (const s of sides) {
            wall(builder, s, screen);
        }

        box(builder.cream, 0xb9_af_a0, 45.069, 2.783, -8.471, 23.863, 6.813, 15.655);

        buildElevation(builder, {
            x: 45.089,
            z: -0.58,
            w: 23.523,
            base: -0.481,
            h: 4.794,
            width: 1.587,
            n: 8,
            rows: 1,
            height: 2.167,
            kind: wallStyle.flat,
            tile: wallFinish.travertine,
            color: 0xb8_ab_96,
        });

        box(metal, 0x79_77_6d, 45.128, 6.173, -8.489, 23.928, 0.18, 15.926);
        box(matte, 0x77_6b_5e, 57.943, 1.036, -0.516, 2.477, 2.728, 0.538);

        for (const x of [-5.939, 5.939]) {
            box(metal, 0x83_81_82, x, 0.566, 0.028, 0.16, 1.358, 0.17);

            builder.orb(
                builder.lamp,
                builder.light(0xff_e6_be, 0.671),
                x,
                1.267,
                0.028,
                0.111,
                0.111,
                0.111,
            );
        }
    });
};

export const buildEnergiaSquareKiosk = builder => {
    const {box, matte, metal} = builder;
    box(builder.cream, 0xdb_d1_b3, 0, 1.278, 0, 6.468, 3.293, 3.211);
    box(matte, 0x74_6e_64, 0, 0.351, 0, 6.53, 1.055, 3.337);
    box(metal, 0x90_a5_78, 0, 2.881, 0, 6.677, 0.349, 3.412);
    box(matte, 0x77_79_74, 0, 3.117, 0, 6.794, 0.127, 3.518);

    for (const a of [0, PI]) {
        builder.pose(0, 0, 0, a, () => {
            for (const x of [-2.856, 0.05, 2.819]) {
                box(metal, 0xaf_ab_9f, x, 1.568, 1.62, 0.128, 2.252, 0.119);
            }

            for (const x of [-1.479, 1.475]) {
                box(metal, 0x8f_8c_81, x, 1.787, 1.63, 2.406, 1.591, 0.068);
                box(matte, 0xd0_cc_b9, x, 1.781, 1.68, 2.301, 1.495, 0.052);
                builder.level(96);

                for (let i = 0; i < 22; i++) {
                    box(metal, 0xc3_bf_ae, x, 1.073 + 0.064 * i, 1.712, 2.293, 0.013, 0.024);
                }

                builder.level();
            }
        });
    }

    for (const s of sides) {
        box(metal, 0x5d_5a_50, s * 3.277, 1.187, 0, 0.146, 2.317, 1.144);
        box(metal, 0xab_9f_8c, s * 3.372, 1.126, 0, 0.071, 2.181, 1.029);
        box(metal, 0xa6_98_83, s * 3.524, 2.483, 0.873, 0.543, 0.053, 0.054);

        builder.orb(
            builder.lamp,
            builder.light(0xff_e2_a2, 1.16),
            s * 3.713,
            2.558,
            0.87,
            0.23,
            0.234,
            0.234,
        );
    }
};
