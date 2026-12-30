import {siteLamp, streetPart} from '../../../../city/furniture/fixture-parts.js';
import {mat, buildSchoolTrack} from '../../../../city/furniture/sports-ground.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildChaikinaGatehouse} from './houses.js';
import {
    chaikinaOrigin,
    chaikinaPlazaCenter,
    chaikinaAlleys,
    chaikinaSeats,
    chaikinaPathLamps,
    chaikinaPlazaArcs,
    chaikinaFitnessPosition,
    chaikinaPlaygroundPosition,
    chaikinaSignPosition,
    school20RunningTrack,
    chaikinaPlayAreas,
    school20WestGate,
    school20EastGate,
    chaikinaWarningSigns,
    chaikinaYardLamps,
} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const wood = 0xb5_7d_4b;
const larch = 0xcd_92_54;
const oak = 0x87_54_34;
const iron = 0x30_34_35;
const steel = 0x77_7e_81;
const white = 0xe6_e4_dd;
const red = 0xc7_42_32;
const teal = 0x34_80_73;
const blue = 0x31_5e_9d;

const lighting = builder => {
    const {box, metal, lamp} = builder;

    for (const [x, z, a] of chaikinaPathLamps) {
        siteLamp(builder, x, z, a + PI * 0.5, {side: -1, reach: 0.844}, () =>
            builder.pose(x, builder.ground(x, z), z, a, () => {
                box(metal, iron, 0, 1.982, 0, 0.129, 4.583, 0.129);
                box(metal, iron, 0, 0.124, 0, 0.185, 0.347, 0.183);
                box(metal, iron, 0, 4.186, 0.561, 0.139, 0.118, 1.22);
                box(lamp, builder.light(0xff_e6_c1, 1.624), 0, 4.112, 0.837, 0.095, 0.044, 0.572);
            }),
        );
    }
};

const yardLights = (builder, lights) => {
    for (const [x, z] of lights) {
        siteLamp(builder, x, z, PI * 0.5, {side: -1, reach: 0.661}, () =>
            builder.pose(x, builder.ground(x, z), z, 0, () => {
                builder.drum(builder.metal, iron, 0, 2.38, 0, 0.092, 5.451, 0.051, 8);

                builder.line(
                    builder.metal,
                    iron,
                    [
                        [0, 4.618, 0],
                        [0, 5.052, 0.398],
                        [0, 5.162, 0.866],
                    ],
                    0.052,
                );

                builder.box(builder.metal, iron, 0, 5.161, 0.717, 0.298, 0.072, 0.647, 0, -0.224);

                builder.box(
                    builder.lamp,
                    builder.light(0xff_e7_c2),
                    0,
                    5.122,
                    0.721,
                    0.24,
                    0.046,
                    0.528,
                    0,
                    -0.224,
                );
            }),
        );
    }
};

const seat = (builder, arc) => {
    const {box, metal, matte} = builder;

    streetPart(builder, 0, 0, 'bench', () => {
        const n = arc ? 12 : 21;

        for (const s of sides) {
            box(metal, iron, (arc ? 0.377 : 0.874) * s, 0.191, 0, 0.076, 0.494, 0.514);
        }

        box(metal, iron, 0, 0.333, 0, n * 0.097, 0.094, 0.556);

        for (let i = 0; i < n; i++) {
            box(
                matte,
                i % 3 === 0 ? 0xc6_8a_53 : wood,
                (i + 0.5 - n * 0.5) * 0.099,
                0.423,
                0,
                0.093,
                0.109,
                0.632,
            );
        }

        if (arc) {
            return;
        }

        for (const x of [-0.914, 0, 0.914]) {
            box(metal, iron, x, 0.631, -0.306, 0.073, 0.607, 0.073, 0, -0.196);
        }

        for (let i = 0; i < 4; i++) {
            box(
                matte,
                wood,
                0,
                0.567 + i * 0.1,
                -0.217 - i * 0.018,
                2.032,
                0.094,
                0.078,
                0,
                -0.157,
            );
        }
    });

    if (arc) {
        return;
    }

    streetPart(builder, 1.543, 0.008, 'bin', () => {
        box(metal, iron, 1.543, 0.332, 0.008, 0.422, 0.727, 0.418);

        for (const s of sides) {
            for (let i = 0; i < 5; i++) {
                const d = (i - 2) * 0.078;
                box(matte, oak, 1.543 + d, 0.325, 0.008 + 0.215 * s, 0.069, 0.661, 0.041);
                box(matte, wood, 1.543 + 0.215 * s, 0.325, 0.008 + d, 0.041, 0.661, 0.069);
            }
        }

        box(metal, 0x15_15_14, 1.543, 0.7, 0.008, 0.31, 0.033, 0.31);
    });
};

const board = builder => {
    const sign = builder.graphic('chaikina-park', 361, 559, (ctx, w, h) => {
        ctx.fillStyle = '#deded7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#d87428';
        ctx.fillRect(6, 5, w - 12, 94);
        ctx.fillStyle = '#fffef5';
        ctx.font = '700 27px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('СКВЕР ИМЕНИ', w * 0.5, 42);
        ctx.fillText('ЛИЗЫ ЧАЙКИНОЙ', w * 0.5, 76);
        ctx.fillStyle = '#545358';
        ctx.font = '700 15px Arial';
        ctx.fillText('КОРОЛЁВ    •    МОСКОВСКАЯ ОБЛАСТЬ', w * 0.5, 122, 326);
        ctx.fillStyle = '#c1cdb1';
        ctx.fillRect(17, 158, 327, 244);
        ctx.save();
        ctx.translate(185, 268);
        ctx.scale(2.444, 2.346);
        ctx.lineWidth = 2.965;
        ctx.strokeStyle = '#fcf1d7';
        ctx.beginPath();

        for (const lane of chaikinaAlleys) {
            ctx.moveTo(...lane[0]);

            for (const q of lane.slice(1)) {
                ctx.lineTo(...q);
            }
        }

        ctx.stroke();
        ctx.fillStyle = '#fcf1d7';
        ctx.beginPath();
        ctx.arc(...chaikinaPlazaCenter, 8, 0, PI * 2);
        ctx.fill();

        for (const q of [chaikinaPlaygroundPosition, chaikinaFitnessPosition]) {
            ctx.fillStyle = '#b98143';
            ctx.fillRect(q[0] - 7.4, q[1] - 3.2, 15, 7);
        }

        ctx.restore();
        ctx.fillStyle = '#4b4d51';
        ctx.font = '600 17px Arial';
        ctx.fillText('ПРАВИЛА ПОСЕЩЕНИЯ СКВЕРА', 181, 449);
        ctx.font = '15px Arial';
        ctx.fillText('Берегите деревья и цветники', 181, 481);
        ctx.fillText('Соблюдайте чистоту и тишину', 181, 507);
        ctx.fillStyle = '#ca6429';
        ctx.fillRect(7, 535, 347, 15);
    });

    streetPart(builder, 0, 0, 'sign', () => {
        for (const x of [-0.433, 0.433]) {
            builder.box(builder.metal, steel, x, 0.969, 0, 0.057, 2.497, 0.057);
        }

        builder.box(builder.metal, 0xc0_c0_b9, 0, 1.458, 0, 0.963, 1.475, 0.081);
        builder.panel(sign, 0xff_ff_ff, 0, 1.454, 0.046, 0.904, 1.399);
    });
};

const warning = (builder, i) => {
    const arrow = i === 3,
        speed = i === 2;

    let textureKey;

    if (arrow) {
        textureKey = 'west-arrow';
    } else {
        textureKey = speed ? 'zone-20' : 'school-front';
    }

    const emblem = builder.graphic(textureKey, 216, 216, ctx => {
        if (arrow) {
            ctx.fillStyle = '#1762a9';
        } else {
            ctx.fillStyle = speed ? '#e4e6e1' : '#d7e348';
        }

        ctx.fillRect(0, 0, 216, 216);

        if (arrow) {
            ctx.fillStyle = '#fff';
            ctx.beginPath();

            for (const [x, y] of [
                [108, 19],
                [178, 105],
                [129, 105],
                [129, 192],
                [87, 192],
                [87, 105],
                [38, 105],
            ]) {
                ctx.lineTo(x, y);
            }

            ctx.closePath();
            ctx.fill();
            return;
        }

        ctx.strokeStyle = '#ba3027';
        ctx.fillStyle = '#fbfbf2';
        ctx.lineWidth = 14;
        ctx.lineJoin = 'round';
        ctx.beginPath();

        if (speed) {
            ctx.arc(108, 108, 97, 0, PI * 2);
        } else {
            ctx.moveTo(108, 22);
            ctx.lineTo(199, 180);
            ctx.lineTo(17, 180);
            ctx.closePath();
        }

        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#25262b';

        if (speed) {
            ctx.font = '700 121px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('20', 107, 152);
            return;
        }

        ctx.strokeStyle = '#242627';

        for (const [x, y, k] of [
            [110, 71, 1],
            [84, 98, 0.728],
        ]) {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(k, k);
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, 2 * PI);
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.beginPath();

            for (const row of [
                [
                    [1, 13],
                    [15, 45],
                    [-1, 69],
                    [-20, 79],
                ],
                [
                    [14, 44],
                    [31, 55],
                    [47, 81],
                ],
                [
                    [-17, 32],
                    [5, 18],
                    [25, 24],
                    [39, 13],
                ],
            ]) {
                ctx.moveTo(...row[0]);

                for (const v of row.slice(1)) {
                    ctx.lineTo(...v);
                }
            }

            ctx.stroke();
            ctx.restore();
        }
    });

    streetPart(builder, 0, 0, 'sign', () => {
        builder.drum(builder.metal, steel, 0, 1.372, 0, 0.043, 3.519, 0.045, 7);
        builder.box(builder.metal, steel, 0, 2.639, 0.059, 0.873, 0.873, 0.056);
        builder.panel(emblem, 0xff_ff_ff, 0, 2.639, 0.092, 0.872, 0.872);

        if (!arrow) {
            builder.box(builder.matte, white, 0, 1.973, 0.066, 0.813, 0.317, 0.055);

            builder.panel(
                builder.letters(speed ? '↑ 200 м ↑' : '↑ 300 м ↑'),
                0x1d_1d_1f,
                0,
                1.981,
                0.106,
                0.639,
                0.153,
            );
        }
    });
};

const rides = builder => {
    const {drum, rod, metal, matte} = builder;

    for (let i = 0; i < 3; i++) {
        const x = -10.22 + i * 2.236;
        drum(matte, larch, x, 1.352, 0.36, 0.176, 3.538, 0.173, 10);
        drum(metal, steel, x, 0.079, 0.36, 0.185, 0.524, 0.186, 9);

        if (i === 2) {
            break;
        }

        for (const s of [-1, 0, 1]) {
            const u = x + 1.118 + s * 0.566;
            rod(matte, iron, [u, 2.913, 0.36], [u, 0.53, 0.36], 0.021, 0.021, 6);
            drum(matte, iron, u, 0.523, 0.36, 0.187, 0.055, 0.164, 14);
        }
    }

    rod(matte, wood, [-10.348, 3.006, 0.36], [-5.619, 3.006, 0.36], 0.292, 0.29, 10);
    const levels = [0, 0.234, 0.328, 0.557, 0.471, 0.639, 0.405, 0.736, 0.57, 0.329];

    for (const [i, t] of levels.entries()) {
        const x = 6.611 + 2.271 * Math.cos(i * 0.418 + 0.16),
            z = 0.133 + 2.269 * Math.sin(i * 0.418 + 0.16);

        drum(matte, oak, x, t * 0.5 - 0.093, z, 0.199, t + 0.266, 0.169, 9);
        drum(matte, larch, x, t + 0.041, z, 0.203, 0.047, 0.198, 9);
    }

    for (const x of [4.997, 8.225]) {
        for (const z of [-1.472, 1.758]) {
            drum(matte, larch, x, 1.072, z, 0.142, 2.877, 0.146, 9);
        }
    }

    for (const x of [4.997, 8.225]) {
        for (let i = 0; i < 6; i++) {
            rod(
                matte,
                iron,
                [x, 0.456 + i * 0.324, -1.472],
                [x, 0.456 + i * 0.324, 1.758],
                0.044,
                0.045,
                5,
            );
        }
    }

    for (let j = 0; j < 10; j++) {
        const z = -1.426 + j * 0.349;
        rod(matte, iron, [4.997, 2.223, z], [8.225, 2.223, z], 0.04, 0.04);
        rod(matte, iron, [4.997, 0.441, z], [4.997, 2.229, z], 0.036, 0.036);
    }
};

const workout = builder => {
    const {drum, metal, matte, rod} = builder;

    for (const x of [-6.396, -4.664, -2.932]) {
        for (const z of [-2.471, -0.267]) {
            drum(matte, wood, x, 1.042, z, 0.116, 2.793, 0.113, 9);
            drum(metal, steel, x, 2.433, z, 0.119, 0.066, 0.117, 9);
        }
    }

    for (const z of [-2.471, -0.267]) {
        rod(metal, iron, [-6.396, 2.271, z], [-2.932, 2.271, z], 0.071, 0.074, 6);
    }

    for (let i = 0; i < 10; i++) {
        const x = -6.33 + i * 0.369;
        rod(metal, iron, [x, 2.238, -2.471], [x, 2.238, -0.267], 0.059, 0.063, 6);
    }

    for (let i = 0; i < 8; i++) {
        rod(
            metal,
            steel,
            [-6.396, 0.278 + i * 0.265, -2.471],
            [-6.396, 0.278 + i * 0.265, -0.267],
            0.057,
            0.059,
            6,
        );
    }

    for (let i = 0; i < 4; i++) {
        const x = 3.769 + i * 1.431;
        const h = 1.377 + 0.397 * i;
        drum(matte, larch, x, h * 0.5 - 0.097, 1.44, 0.113, h + 0.373, 0.095, 9);

        if (i) {
            rod(metal, iron, [x - 1.431, h - 0.459, 1.44], [x, h - 0.459, 1.44], 0.052, 0.052, 6);
        }
    }
};

export const buildChaikinaSlides = (builder, idx = 0) => {
    const {box, metal, matte} = builder;

    const shade = [teal, blue, 0x57_a1_96][idx % 3],
        tint = [0xbc_62_66, 0xc4_83_5c, 0x98_69_80][idx % 3];

    mat(builder, -10.318, -5.267, 10.191, 7.618, tint);
    mat(builder, -8.156, -3.873, -3.695, 5.013, 0x80_69_a5, 0.044);
    mat(builder, 3.483, -3.338, 8.632, 5.073, 0xcc_6c_54, 0.045);

    for (const x of [-2.079, 1.288]) {
        for (const s of sides) {
            for (const d of sides) {
                box(matte, wood, x + 0.736 * s, 1.09, 0.77 * d, 0.092, 2.736, 0.092);
            }
        }

        box(matte, wood, x, 1.119, 0, 1.624, 0.101, 1.682);

        for (const s of sides) {
            box(matte, shade, x + 0.448 * s, 2.797, 0, 1.041, 0.094, 1.925, 0, 0, -s * 0.49);
            box(matte, 0xca_97_5b, x + 0.69 * s, 1.637, 0.797, 0.232, 0.925, 0.055);
            box(matte, shade, x + 0.736 * s, 1.627, 0, 0.084, 0.775, 1.136);
        }

        box(matte, red, x, 2.753, -0.928, 0.419, 0.233, 0.128);
        box(metal, red, x, 0.811, 1.983, 0.693, 0.091, 2.672, 0, 0.393);
        box(metal, red, x, 0.316, 3.567, 0.692, 0.095, 0.727, 0, 0.129);

        for (const s of sides) {
            builder.line(
                metal,
                0xa4_30_27,
                [
                    [x + s * 0.36, 1.31, 0.678],
                    [x + s * 0.36, 0.441, 3.248],
                    [x + s * 0.36, 0.376, 3.918],
                ],
                0.058,
                0.175,
            );
        }

        for (let i = 0; i < 5; i++) {
            box(matte, wood, x, 0.19 + i * 0.211, -2.247 + i * 0.301, 0.925, 0.127, 0.319);
        }
    }

    box(matte, wood, -0.371, 1.137, 0, 1.975, 0.173, 1.306);

    for (const s of sides) {
        box(matte, teal, -0.369, 1.604, 0.638 * s, 1.797, 0.738, 0.083);
    }

    for (let i = 0; i < 4; i++) {
        builder.pose(6.32, 0.19, 1.48, i * PI * 0.5, () => {
            box(matte, [teal, red, blue, 0xe7_b1_59][i], 0, 0, 1.267, 2.836, 0.312, 0.229);
        });
    }

    builder.drum(matte, 0xcc_aa_77, 6.32, 0.075, 1.48, 1.616, 0.124, 1.676, 4, PI * 0.25);
};

const paving = builder => {
    const point = (x, z) => [x, builder.ground(x, z) - 0.003, z];

    const strip = (x, z, u, v, tone) => {
        const count = Math.ceil(Math.hypot(u - x, v - z) / 2.133);

        const row = Array.from({length: count + 1}, (_, i) =>
            point(x + ((u - x) * i) / count, z + ((v - z) * i) / count),
        );

        builder.line(builder.matte, tone, row, 0.134, 0.03);
    };

    for (let i = 0; i < 18; i++) {
        strip(-21.047 + 2.908 * i, -7.075, -21.047 + 2.908 * i, 6.237, 0xb3_95_68);
    }

    for (let i = 0; i < 5; i++) {
        strip(-21.047, -6.192 + 2.916 * i, 28.39, -6.192 + 2.916 * i, 0xb6_8b_6f);
    }
};

const wicket = builder => {
    const {box, metal} = builder;

    for (const x of [-3.455, -1.637, 0.837, 3.449]) {
        box(metal, iron, x, 1.06, 0, 0.116, 2.456, 0.117);
    }

    for (let i = -21; i <= 21; i++) {
        box(metal, iron, 0.158 * i, 1.031, 0, 0.026, 2.253, 0.034);
    }

    for (const y of [0.098, 2.028, 2.173]) {
        box(metal, iron, 0, y, 0, 6.94, 0.054, 0.06);
    }

    box(metal, steel, -1.742, 1.294, 0.096, 0.382, 0.154, 0.172);
    box(metal, white, -2.554, 1.58, 0.087, 1.026, 0.573, 0.048);
    box(metal, blue, -2.559, 1.699, 0.116, 0.953, 0.295, 0.033);
    builder.panel(builder.letters('МБОУ СОШ № 20'), 0xff_ed_ab, -2.555, 1.703, 0.142, 0.822, 0.111);
    box(metal, 0xe1_8a_32, -1.817, 0.504, -0.395, 0.209, 1.231, 0.211);
};

export const buildChaikinaPark = site => {
    const f = createSiteFrame(chaikinaOrigin.x, chaikinaOrigin.z);

    const place = ([x, z, a], fn, range, extent = 3) =>
        site(createSiteFrame(...f.at(x, z), a), fn, range, extent);

    site(f, lighting, 336, 83);

    place(
        [0, 151],
        p => {
            const local = chaikinaYardLamps.map(([x, z]) => [x, z - 151]);
            yardLights(p, local);
        },
        318,
        106,
    );

    for (const q of chaikinaSeats) {
        place(q, p => seat(p, false), 196);
    }

    for (const q of chaikinaPlazaArcs) {
        place(q, p => seat(p, true), 189);
    }

    place([66.129, 108.631, -1.557], buildChaikinaGatehouse, 417, 8);
    place(chaikinaSignPosition, board, 209);

    for (const [i, q] of chaikinaWarningSigns.entries()) {
        place(q, p => warning(p, i), 218);
    }

    place(chaikinaPlaygroundPosition, rides, 276, 12);
    place(chaikinaFitnessPosition, workout, 236, 12);
    place([-30.391, 115.978, 0.084], paving, 159, 28);
    place(school20RunningTrack, buildSchoolTrack, 555, 39);

    for (const gate of [school20WestGate, school20EastGate]) {
        place(gate, wicket, 221, 4);
    }

    for (const [i, q] of chaikinaPlayAreas.entries()) {
        place(q, p => buildChaikinaSlides(p, i), 301, 12);
    }
};
