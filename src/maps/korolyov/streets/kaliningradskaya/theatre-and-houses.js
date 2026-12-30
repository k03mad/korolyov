import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {pokolenieStalls} from './pokolenie-pervykh-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x28_2c_33;
const stone = 0xbe_b9_ad;
const green = 0x9c_aa_78;
const cream = 0xe5_e5_de;
const maroon = 0x5f_39_30;
const grey = 0x94_94_8c;
const black = 0x29_2a_2b;

const playbills = builder => {
    const shows = [
        'ДЮЙМОВОЧКА',
        'ТЕРЕМОК',
        'ЗОЛОТОЙ|ЦЫПЛЁНОК',
        'КОТ В САПОГАХ',
        'СКАЗКИ|СЕВЕРНОГО ЛЕСА',
        'ФЕДОРИНО|ГОРЕ',
    ];

    const bg = ['#c85136', '#1a5d97', '#d09629', '#704288', '#1b6054', '#a12d48'];

    const ink = builder.graphic('Театр юного зрителя · репертуар', 1536, 768, ctx => {
        for (const [i, title] of shows.entries()) {
            ctx.save();
            ctx.translate((i % 3) * 512, Math.floor(i / 3) * 384);
            ctx.fillStyle = bg[i];
            ctx.fillRect(0, 0, 512, 384);
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, 512, 384);
            ctx.clip();
            ctx.translate(251, 218);
            ctx.fillStyle = '#ffeda6';
            ctx.beginPath();

            for (let j = 0; j < 90; j++) {
                const a = (j * PI) / 45;
                const r = j % 2 ? 54 : 237 + 71 * Math.sin(j * 716.3);
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }

            ctx.globalAlpha = 0.178;
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(0, 0, 74, 0, PI * 2);
            ctx.fill();
            ctx.fillStyle = '#201428';

            for (let k = -2; k <= 2; k++) {
                if ((k + i) % 2 === 0) {
                    continue;
                }

                const x = 83 * k;
                const top = 39 + 27 * Math.sin(i + k);
                const floor = 212;
                ctx.beginPath();
                ctx.moveTo(x, top - 72);
                ctx.lineTo(x + 36, top);
                ctx.lineTo(x + 28, top);
                ctx.lineTo(x + 29, floor);
                ctx.lineTo(x - 28, floor);
                ctx.lineTo(x - 28, top);
                ctx.lineTo(x - 34, top);
                ctx.fill();
                ctx.fillStyle = '#ffed72';
                ctx.fillRect(x - 8, top + 9, 16, 24);
                ctx.fillStyle = '#201428';
            }

            ctx.restore();
            ctx.fillStyle = '#fffef5';
            ctx.textAlign = 'center';
            ctx.font = 'bold 22px Arial';
            ctx.fillText('КОРОЛЁВСКИЙ  ТЮЗ', 256, 30);
            ctx.font = '900 57px Georgia';

            for (const [j, l] of title.split('|').entries()) {
                ctx.fillText(l, 256, 89 + j * 55, 466);
            }

            ctx.fillStyle = '#f9de8d';
            ctx.fillRect(0, 348, 512, 36);
            ctx.fillStyle = '#2c2131';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('КАЛИНИНГРАДСКАЯ, 12', 256, 374);
            ctx.restore();
        }
    });

    return (x, z, i) => {
        const y = 2.354;
        const w = 1.293;
        const h = 1.864;
        builder.box(builder.metal, 0x51_4b_47, x, y, z, w + 0.117, h + 0.124, 0.092);
        builder.box(builder.metal, cream, x, y, z + 0.055, w + 0.044, h + 0.072, 0.078);

        const u = (i % 3) / 3,
            v = 0.5 - Math.floor(i / 3) * 0.5;

        builder.skin(ink, 0xff_ff_ff, [
            [
                [x - w * 0.5, y - h * 0.5, z + 0.105, u, v],
                [x + w * 0.5, y - h * 0.5, z + 0.105, u + 1 / 3, v],
            ],
            [
                [x - w * 0.5, y + h * 0.5, z + 0.105, u, v + 0.5],
                [x + w * 0.5, y + h * 0.5, z + 0.105, u + 1 / 3, v + 0.5],
            ],
        ]);
    };
};

const marquee = builder => {
    const art = builder.graphic(
        'Королёвский ТЮЗ',
        1248,
        364,
        (ctx, w, h) => {
            ctx.fillStyle = '#deded2';
            ctx.beginPath();
            ctx.moveTo(0, h);
            ctx.bezierCurveTo(264, -87, 878, -84, 1180, h);
            ctx.fill();
            ctx.fillStyle = '#f5ac1e';
            ctx.beginPath();
            ctx.moveTo(68, h);
            ctx.bezierCurveTo(343, 21, 836, -50, 1140, h);
            ctx.fill();
            ctx.fillStyle = '#282122';
            ctx.font = 'bold 58px Arial';
            ctx.save();
            ctx.translate(67, 347);
            ctx.rotate(-0.671);
            ctx.fillText('КОРОЛЁВСКИЙ', 0, 0, 339);
            ctx.restore();
            ctx.fillStyle = '#d41456';
            ctx.beginPath();
            ctx.arc(1079, 195, 158, 0, 2 * PI);
            ctx.fill();
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(1083, 241);
            ctx.bezierCurveTo(934, 126, 1018, 72, 1085, 157);
            ctx.bezierCurveTo(1158, 37, 1221, 117, 1083, 241);
            ctx.stroke();
            ctx.fillStyle = 'white';
            ctx.font = 'bold 54px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('ТЮЗ', 1078, 296);
        },
        true,
    );

    builder.panel(art, builder.light(0xff_ff_ff, 0.91), 0.02, 5.708, 1.914, 8.448, 2.139);

    buildChannelLetters(
        builder,
        'ТЕАТР',
        0.324,
        5.956,
        1.958,
        3.951,
        0.879,
        0x29_25_27,
        0x48_3a_2d,
        0.171,
        1.326,
        false,
    );

    buildChannelLetters(
        builder,
        'ЮНОГО ЗРИТЕЛЯ',
        -0.109,
        4.981,
        1.971,
        4.238,
        0.467,
        0x39_31_33,
        0x59_46_30,
        0.118,
        1.316,
        false,
    );
};

const auditorium = builder => {
    const {box, metal, matte, level, light, lamp} = builder;
    const bill = playbills(builder);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 2; i++) {
            const x = s * (6.872 + i * 6.761);
            box(builder.concrete, stone, x, 4.232, 0.244, 6.886, 0.711, 0.556);

            for (let k = -5; k <= 5; k++) {
                const t = k * 0.588,
                    y = 3.664 - 0.054 * t * t;

                box(
                    matte,
                    0xc0_bb_ae,
                    x + t,
                    y + 0.194,
                    0.417,
                    0.661,
                    0.672,
                    0.357,
                    0,
                    0,
                    -t * 0.093,
                );
            }

            level(231);

            for (const d of [-1, 1]) {
                bill(x + d * 1.411, 0.198, (i * 2 + (s > 0 ? 2 : 0) + (d > 0 ? 1 : 0)) % 6);
            }

            level();
        }
    }

    for (const x of [-16.95, -10.193, -3.389, 3.389, 10.193, 16.952]) {
        box(builder.concrete, stone, x, 2.113, 0.421, 0.489, 4.878, 0.853);
        box(matte, 0x8c_86_7d, x, 0.283, 0.438, 0.552, 1.213, 0.951);
        box(matte, cream, x, 4.226, 0.491, 0.573, 0.184, 0.959);
    }

    for (const x of [-3.389, 3.389]) {
        box(builder.concrete, stone, x, 2.114, 1.074, 0.44, 4.901, 1.474);
        box(metal, 0x57_52_4c, x, 2.826, 1.879, 0.199, 0.619, 0.128);
        box(lamp, light(0xff_e6_bb), x, 2.811, 1.948, 0.135, 0.373, 0.063);
    }

    buildShopBay(builder, 0, 0.276, 4.741, 0.379, 3.564, {
        frame: maroon,
        n: 6,
        door: 2,
        leaves: 2,
        id: 6,
        sill: 0.027,
        tint: 0x8c_82_7e,
        transom: 2.315,
    });

    for (const y of [1.124, 1.878, 3.197]) {
        box(metal, maroon, 0, y, 0.477, 4.803, 0.082, 0.14);
    }

    for (let i = 0; i < 3; i++) {
        box(
            builder.concrete,
            grey,
            0,
            i * 0.16 - 0.017,
            1.198 + i * 0.429,
            6.271,
            0.241,
            3.193 - i * 0.844,
        );
    }

    box(matte, stone, 0, 4.432, 0.948, 7.128, 0.311, 2.208);
    box(metal, grey, 0, 4.561, 1.145, 7.338, 0.171, 2.047);
    box(lamp, light(0xff_e2_b9), 0, 4.271, 1.258, 0.757, 0.113, 0.291);
    marquee(builder);
};

const worksWall = (
    builder,
    w,
    rows,
    base,
    h = 3.598,
    n = Math.round(w / 5.33),
    tint = 0xb0_8a_62,
) => {
    const span = w / n;

    buildElevation(builder, {
        w,
        z: 0.031,
        h,
        n,
        rows,
        base,
        width: span * 0.757,
        height: h * 0.552,
        tile: wallFinish.stack,
        kind: wallStyle.transom,
        color: tint,
    });

    builder.level(216);

    for (let j = 0; j < n; j++) {
        const u = span * (j + 0.5 - n * 0.5);

        for (let k = 0; k < rows; k++) {
            const y = base + (k + 0.5) * h;
            builder.box(builder.metal, cream, u, y - h * 0.291, 0.083, span * 0.812, 0.106, 0.227);

            if (j % 4 === 0) {
                buildWallMountedAcUnit(builder, u + span * 0.454, y + 0.831, 0.069);
            }
        }
    }

    builder.level();
};

export const buildKorolyovYouthTheatre = builder => {
    const {box, matte, metal, pose, level} = builder;

    const sign = buildStoreStrips(builder, 'Калининградская12', [
        ['АТЕЛЬЕ', '38385a', 'fc846e'],
        ['СТРОЙКОНСТРУКЦИЯ', '50535a', 'f3f5ef'],
        ['Бюро пропусков', '305e81', 'f8f6ec'],
        ['Калининградская 12', '21415b', 'f3f5ef'],
    ]);

    const loop = [
        [-21.77, -19.1],
        [25.64, -19.11],
        [25.76, 19.11],
        [-21.75, 19.11],
        [-21.76, 14.91],
        [-25.76, 14.91],
        [-25.76, -15.4],
        [-21.76, -15.4],
    ];

    buildArcadeShell(
        builder,
        loop,
        9.391,
        stone,
        (i, w, y) => {
            if (i === 2) {
                const portal = 1.364;
                box(matte, grey, 0, 2.137, 0.087, w, 4.714, 0.191);
                box(matte, green, 0, 6.878, 0.066, w, 4.617, 0.128);
                box(metal, 0x79_7e_74, 0, 4.609, 0.201, w + 0.095, 0.158, 0.311);
                const span = w / 7;

                for (let j = -3; j <= 3; j++) {
                    const x = span * j;

                    buildShopBay(builder, x, 0.144, span - 0.977, 4.605, 3.689, {
                        n: 6,
                        frame: cream,
                        sill: 0.797,
                        transom: 3.006,
                        tint: 0x84_94_9a,
                        id: 6,
                    });

                    box(metal, cream, x, 5.361, 0.237, span - 0.794, 0.134, 0.242);
                }

                pose(portal, 0, 0, 0, () => auditorium(builder));

                for (const [j, x] of [-21.181, -17.677].entries()) {
                    buildShopBay(builder, x, 0.197, 2.696, y + 0.244, 3.439, {
                        n: 3,
                        id: 4,
                        frame: cream,
                        door: 1,
                        sill: 0.201,
                        transom: 2.329,
                    });

                    for (const v of [0.583, 0.922]) {
                        box(
                            matte,
                            0x3e_74_41,
                            x,
                            y + (v > 0.7 ? 0.013 : 0.137),
                            v,
                            2.759,
                            0.284,
                            0.811,
                        );
                    }

                    sign(j, x, 3.847, 0.287, 3.327, 0.532);
                }

                sign(3, -23.159, 3.374, 0.223, 1.163, 0.474);
                box(matte, 0x20_5d_61, -20.221, 4.494, 0.312, 7.103, 0.246, 0.578);

                for (const x of [19.767, 22.335]) {
                    buildShopBay(builder, x, 0.244, 2.11, 0, 3.551, {
                        n: 2,
                        id: 4,
                        frame: cream,
                        sill: 1.021,
                    });

                    sign(2, x, 3.873, 0.292, 2.238, 0.418);
                }
            } else if (i === 1) {
                box(matte, 0xa4_a6_9e, 0, 1.997, 0.027, w, 4.897, 0.099);
                box(matte, green, 0, 6.778, 0.028, w, 4.821, 0.098);

                for (const x of [-5.169, -0.624, 8.211]) {
                    buildShopBay(builder, x, 0.102, 1.206, 4.291, 3.429, {
                        n: 2,
                        sill: 0.947,
                        frame: cream,
                        id: 6,
                    });
                }

                buildShopBay(builder, -14.279, 0.103, 6.873, 0.29, 3.267, {
                    n: 5,
                    sill: 0.93,
                    frame: cream,
                    id: 6,
                });
            } else if (i === 4) {
                worksWall(builder, w, 2, 0.185, 4.463, 1, green);
            } else if (w > 12) {
                worksWall(builder, w, 2, 0.172, 4.439, Math.round(w / 5.842));
            }

            box(metal, 0x62_62_5b, 0, 9.329, 0.033, w + 0.132, 0.181, 0.252);
        },
        grey,
    );

    box(builder.concrete, stone, -0.869, 10.479, -3.337, 17.844, 2.388, 14.913);
    box(metal, grey, -0.869, 11.685, -3.337, 18.126, 0.196, 15.137);
    level(483);

    for (let j = -2; j <= 2; j++) {
        const x = 1.143 + j * 3.792;
        box(builder.concrete, grey, x, 10.56, 6.812, 1.242, 2.587, 1.526);
        box(metal, iron, x, 11.909, 6.809, 1.419, 0.154, 1.755);
    }

    level();
};

export const buildKaliningradskaya16 = (builder, building) => {
    const {w} = building,
        d = building.l;

    buildArcadeShell(
        builder,
        [
            [-w * 0.5, -d * 0.5],
            [w * 0.5, -d * 0.5],
            [w * 0.5, d * 0.5],
            [-w * 0.5, d * 0.5],
        ],
        7.763,
        stone,
        (i, width, y) => {
            worksWall(builder, width, 2, 0.192);

            if (i === 2 || i === 0) {
                const x = i === 2 ? 11.374 : -5.211;

                buildShopBay(builder, x, 0.154, 2.642, y, 2.742, {
                    n: 2,
                    door: 0,
                    id: 3,
                    frame: iron,
                    sill: 0.04,
                });

                builder.box(builder.metal, iron, x, y + 2.889, 0.625, 4.197, 0.253, 1.447);

                if (i === 2) {
                    builder.panel(
                        builder.letters('ПЕЧНОЙ ДОКТОР'),
                        cream,
                        x,
                        y + 3.379,
                        0.17,
                        4.938,
                        0.49,
                    );
                }
            }
        },
    );
};

const panelMark = builder => {
    const face = builder.letters('WB');
    builder.panel(face, 0x15_11_16, 0.118, 3.394, 0.333, 1.573, 0.723);
    builder.panel(face, builder.light(0xff_30_82, 1.113), 0.092, 3.425, 0.361, 1.574, 0.731);
};

const awning = builder => {
    const {box, pose, metal, matte} = builder;

    pose(100.517, 0, 10.996, -0.025, () => {
        box(metal, 0x44_46_4a, 0, 4.114, 0, 12.83, 0.223, 12.092);
        box(builder.corrugated, iron, 0, 4.614, 0, 13.016, 1.127, 12.316);

        for (const x of [-4.94, 4.731]) {
            builder.drum(metal, grey, x, 2.067, 4.937, 0.192, 4.542, 0.182, 14);
            builder.drum(matte, 0x77_79_76, x, 0.171, 4.937, 0.27, 0.831, 0.251, 14);
        }

        builder.level(186);

        for (let i = 0; i < 37; i++) {
            box(metal, black, 0, 3.985, -5.736 + i * 0.318, 12.811, 0.051, 0.041);
        }

        for (const x of [-4.314, -1.483, 1.478, 4.332]) {
            box(builder.lamp, builder.light(0xff_ec_c5), x, 3.929, 2.994, 1.671, 0.054, 0.14);
        }

        builder.level();
    });
};

export const buildKaliningradskaya12Passage = builder => {
    const {box, matte, metal, pose, level} = builder;

    const signs = buildStoreStrips(builder, 'Калининградская12А', [
        ['WB', '25252b', 'f145ac', '', 'bold 109px Arial'],
        ['ПЕКАРНЯ', '242127', 'fffdfa'],
        ['МЯСО', '65413a', 'fffdef', 'ХАЛЯЛЬ'],
        ['24', '272428', 'fff9e8'],
    ]);

    pose(123.549, 0.238, -4.497, -0.027, () => {
        const w = 44.336;
        const d = 14.416;
        box(matte, 0xe3_c8_b3, 0, 2.996, 0, w, 7.079, d);

        for (let i = 0; i < 4; i++) {
            const a = i * half,
                z = i % 2 ? w * 0.5 : d * 0.5;

            pose(-Math.sin(a) * z, 0, Math.cos(a) * z, a, () => {
                const len = i % 2 ? d : w;

                worksWall(
                    builder,
                    len,
                    i === 0 ? 1 : 2,
                    i === 0 ? 3.189 : 0.087,
                    3.084,
                    Math.round(len / 3.512),
                    0xea_c5_b9,
                );
            });
        }

        buildGabledRoof(builder, w + 0.442, d + 0.526, 6.372, 8.35, 0x6a_60_60, 0x8d_71_65);

        for (let j = 0; j < 7; j++) {
            box(metal, 0x89_85_7e, -17.514 + j * 5.813, 8.348, -0.915, 0.674, 1.817, 0.712);
        }
    });

    buildArcadeShell(
        builder,
        pokolenieStalls,
        3.78,
        0x92_63_52,
        (i, w, y) => {
            if (i === 7) {
                box(matte, 0xc3_ac_9c, 0, 1.566, 0.044, w, 3.174, 0.097);
                box(matte, 0xa1_27_62, 0, 0.346, 0.118, w, 0.986, 0.139);

                buildShopBay(builder, 0, 0.226, w - 0.62, y, 2.883, {
                    n: 8,
                    door: 2,
                    sill: 0.77,
                    transom: 2.286,
                    id: 6,
                    frame: cream,
                    tint: 0xba_c6_c8,
                });

                box(builder.corrugated, 0x20_21_26, 0, 3.432, 0.139, w + 0.027, 1.096, 0.311);
                panelMark(builder);
                level(212);

                for (let j = 0; j < 11; j++) {
                    box(metal, cream, (j - 5) * 0.748, 1.862, 0.395, 0.736, 0.589, 0.046);
                }

                for (let j = 0; j < 2; j++) {
                    box(matte, 0x90_21_57, (j - 3.414) * 0.987, 1.741, 0.427, 0.864, 0.623, 0.037);
                }

                level();
            }

            if (i === 5 || i === 3 || i === 4 || i === 6) {
                const front = i === 5;
                const n = Math.max(2, Math.round(w / 1.233));
                box(matte, black, 0, 3.319, 0.153, w + 0.167, 0.914, 0.489);

                let selectedDoor;

                if (i === 3) {
                    selectedDoor = 4;
                } else {
                    selectedDoor = front ? 1 : -1;
                }

                buildShopBay(builder, 0, 0.141, w - 0.228, y, 2.793, {
                    n,
                    id: front ? 4 : 18,
                    frame: iron,
                    sill: front ? 0.474 : 0.643,
                    door: selectedDoor,
                    tint: 0x9c_a6_aa,
                    transom: 2.27,
                });

                box(metal, 0x68_67_67, 0, 2.938, 0.85, w + 0.201, 0.13, 1.916);

                if (front) {
                    buildChannelLetters(
                        builder,
                        'ПЕКАРНЯ',
                        -0.653,
                        3.394,
                        0.409,
                        5.726,
                        0.598,
                        cream,
                        grey,
                        0.118,
                    );

                    signs(3, 5.136, 3.384, 0.386, 1.274, 0.724);

                    for (let j = 0; j < 7; j++) {
                        box(
                            matte,
                            0x79_75_6c,
                            -5.842 + j * 0.876,
                            0.385,
                            0.534,
                            0.043,
                            1.123,
                            0.042,
                        );
                    }
                } else if (i === 3) {
                    signs(2, -7.779, 3.378, 0.454, 5.408, 0.946);
                    box(matte, maroon, 4.637, 1.536, 0.281, 8.928, 3.013, 0.334);

                    buildShopBay(builder, 5.656, 0.472, 5.158, y, 2.631, {
                        n: 4,
                        door: 2,
                        tint: 0xba_b9_af,
                        id: 3,
                        frame: cream,
                    });
                } else if (i === 6) {
                    signs(1, 0, 3.418, 0.436, 3.414, 0.535);
                }
            }
        },
        iron,
    );

    awning(builder);
};
