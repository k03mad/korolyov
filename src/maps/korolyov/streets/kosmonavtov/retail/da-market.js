import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
    buildCargoDoor,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';
import {drawPath} from '../../../../../engine/canvas.js';

import {daStoreOutline, meatMarketOutline, daMarketStalls} from './da-market-plan.js';

const {PI} = Math;
const cream = 0xef_e9_dc;
const linen = 0xde_db_d2;
const iron = 0x28_28_27;
const steel = 0x92_90_8c;
const shadow = 0x55_54_53;
const ash = 0x56_49_3f;
const moss = 0x41_88_26;
const wood = 0xb0_6a_42;
const oak = 0x90_4d_2b;
const gold = 0xf5_bd_3a;
const ruby = 0xb3_2c_22;
const ink = 0x25_23_27;

// one sign faces the avenue, the other reads out across the customer parking
const rooftop = (builder, x, y, z, width, reverse) => {
    const symbol = builder.graphic(
        'da supermarket brand',
        819,
        296,
        (ctx, w, h) => {
            ctx.fillStyle = '#82c52f';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#d21d27';
            ctx.beginPath();
            ctx.moveTo(w, 0);
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.fill();
            ctx.font = '900 282px Arial';
            ctx.lineJoin = 'round';
            ctx.fillStyle = '#fff';
            ctx.strokeStyle = '#272540';
            ctx.lineWidth = 28;
            ctx.strokeText('ДА!', 9, 244, 513);
            ctx.fillText('ДА!', 9, 244, 513);

            const shape = d => {
                const path = new Path2D(d);
                ctx.stroke(path);
                drawPath(ctx, path, ctx.fillStyle);
            };

            ctx.lineWidth = 11;
            shape('M532 73H755L713 172H594Z');
            shape('M766 31H806V54H781L718 195H588V180H700Z');
            ctx.fillStyle = '#84b22d';
            shape('M623 72Q604 3 681 29Q705 5 720 15Q752 34 724 72Z');
            ctx.fillStyle = '#cc281e';
            shape('M544 74Q535 34 578 34Q637 29 629 74Z');
            ctx.fillStyle = '#fff';

            for (const graphicX of [616, 692]) {
                ctx.beginPath();
                ctx.arc(graphicX, 230, 20, 0, 2 * PI);
                ctx.fill();
                ctx.stroke();
            }
        },
        true,
    );

    const h = width * 0.113,
        k = reverse ? 1 : -1;

    const head = x + width * k * 0.167;
    const mark = x - width * k * 0.337;

    const c = builder.graphic(
        'da supermarket header',
        1440,
        208,
        ctx => {
            ctx.lineWidth = 11;
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#151324';
            ctx.font = 'bold 174px Arial';

            for (const [text, graphicX, w, fg] of [
                ['Супер', 17, 658, '#d72b28'],
                ['маркет', 680, 744, '#fefbf5'],
            ]) {
                ctx.save();
                ctx.translate(graphicX, 0);
                ctx.scale(w / ctx.measureText(text).width, 1);
                ctx.strokeText(text, 0, 168);
                ctx.fillStyle = fg;
                ctx.fillText(text, 0, 168);
                ctx.restore();
            }
        },
        true,
    );

    builder.box(builder.metal, ink, mark, y, z - 0.076, width * 0.321, h, 0.139);
    builder.panel(symbol, builder.light(cream, 1.173), mark, y, z + 0.016, width * 0.323, h);

    for (const [u, t] of [
        [-0.101, ink],
        [0.016, builder.light(cream, 1.178)],
    ]) {
        builder.panel(c, t, head, y - 0.06 * h, z + u, width * 0.667, 0.943 * h);
    }

    builder.box(builder.metal, iron, x, y - 0.56 * h, z - 0.206, width, 0.088, 0.11);

    for (let i = 0; i < 8; i++) {
        const u = x + ((i + 0.5) / 8 - 0.5) * width;
        builder.box(builder.metal, iron, u, y - 0.22 * h, z - 0.229, 0.071, h * 0.927, 0.076);

        builder.rod(
            builder.metal,
            shadow,
            [u, y + 0.09 * h, z - 0.246],
            [u, y - 0.666 * h, z - 0.928],
            0.066,
            0.054,
        );
    }
};

const carts = builder => {
    const {box, metal} = builder;
    builder.level(154);

    for (let j = 0; j < 12; j++) {
        const u = j * 0.443 - 2.541;

        for (const s of [-1, 1]) {
            const z = s * 0.228;

            builder.line(
                metal,
                steel,
                [
                    [u - 0.339, 0.226, z],
                    [u + 0.343, 0.177, z],
                    [u + 0.492, 1.076, z],
                ],
                0.039,
                0.042,
            );

            for (const row of [0.551, 0.887]) {
                box(metal, steel, u, row, z, 0.728, 0.023, 0.032);
            }

            for (const x of [-0.298, 0.313]) {
                box(metal, iron, u + x, 0.088, z, 0.131, 0.171, 0.087);
            }

            for (let i = 0; i < 5; i++) {
                box(metal, steel, u + (i - 2) * 0.173, 0.727, z, 0.023, 0.332, 0.022);
            }
        }

        box(metal, steel, u, 0.547, 0, 0.746, 0.028, 0.496);
        box(metal, steel, u - 0.358, 0.866, 0, 0.034, 0.042, 0.467);
        box(metal, j % 3 ? ruby : moss, u + 0.51, 1.063, 0, 0.082, 0.08, 0.608);
    }

    builder.level();
};

export const buildKosmonavtov26BDa = (builder, building) => {
    const {box, metal, matte} = builder;
    const dark = 0x4b_48_46;

    buildArcadeShell(builder, daStoreOutline, 5.977, linen, (i, w) => {
        if (i === 2 || i === 3) {
            const door = i === 3;

            buildShopBay(builder, 0, 0.152, w - 0.132, 0.096, 4.583, {
                id: 17,
                n: door ? 10 : 13,
                frame: iron,
                sill: 0.102,
                door: door ? 3 : -1,
                leaves: 2,
                transom: 2.616,
                depth: 4.617,
                tint: 0xd9_cc_b9,
            });

            return;
        }

        buildCladding(builder, 0, 0.066, w, 0.491, 5.837, cream, 2.673, 1.362, steel);
        box(metal, ink, 0, 0.157, 0.021, w + 0.036, 0.732, 0.309);

        if (i === 0) {
            buildCargoDoor(builder, -1.655, 0.166, 2.189, 0.137, 3.151, dark, true);
        } else if (i === 5) {
            const x = w * 0.5 - 5.351;
            buildCladding(builder, x, 0.231, 10.711, 0.425, 5.854, wood, 1.472, 0.216, oak);

            addAddressPlate(
                builder,
                building.street,
                building.number,
                -w * 0.5 + 1.876,
                3.724,
                0.294,
            );

            box(metal, iron, -w * 0.5 + 0.036, 2.997, 0.188, 0.113, 5.811, 0.146);
        } else if (i === 7) {
            buildCargoDoor(builder, 0, 0.111, 4.078, 0.164, 2.989, dark, false);
        } else if (i === 8) {
            buildCargoDoor(builder, -0.372, 0.106, 2.116, 0.091, 3.074, dark);
            addAddressPlate(builder, building.street, building.number, -3.024, 4.196, 0.268);
        }
    });

    // the roof extends over a glass corner with a single free-standing column
    box(matte, 0x80_64_55, 20.724, 5.478, 2.439, 16.384, 1.438, 20.333);
    box(metal, cream, 20.726, 5.576, 12.58, 16.688, 1.522, 0.291);
    box(metal, cream, 28.882, 5.576, 1.101, 0.291, 1.535, 23.058);
    box(matte, cream, 28.182, 2.427, 11.86, 1.493, 5.657, 1.522);
    box(matte, ink, 28.188, 0.293, 11.86, 1.541, 0.721, 1.56);

    for (const y of [1.672, 2.871, 4.07]) {
        box(metal, steel, 28.179, y, 11.862, 1.525, 0.038, 1.564);
    }

    buildGlassRoof(
        builder,
        [
            [-28.841, -12.635],
            [28.886, -12.613],
            [28.893, 12.624],
            [-22.672, 12.632],
            [-22.661, -3.604],
            [-28.855, -3.632],
        ],
        building.height,
        0.242,
        iron,
        0x7d_7a_74,
    );

    for (const [x, z, w, d] of [
        [-0.372, 4.414, 25.806, 1.47],
        [4.922, -8.439, 4.156, 3.967],
        [-14.458, -8.311, 5.213, 2.398],
    ]) {
        box(metal, steel, x, 6.759, z, w, 0.739, d);
        box(metal, 0xb7_b8_b9, x, 7.143, z, w + 0.113, 0.076, d + 0.143);

        if (w < 6) {
            for (const s of [-1, 1]) {
                builder.drum(metal, ink, x + s * w * 0.259, 7.239, z, 0.827, 0.115, 0.826, 14);
            }
        }
    }

    for (const x of [14.085, 17.386, 20.657, 24.731]) {
        buildEntryLights(builder, x, 4.696, 10.433, 1.26, 1);
    }

    for (let z = -7; z < 10; z += 3.119) {
        buildEntryLights(builder, 27.086, 4.64, z, 1.1, 1);
    }

    builder.pose(26.626, 0, -0.967, -PI * 0.5, () => carts(builder));
    rooftop(builder, 16.803, 7.824, 12.611, 23.487, false);
    builder.pose(28.88, 0, 0.344, -PI * 0.5, () => rooftop(builder, 0, 7.805, 0, 22.663, true));
};

export const buildKosmonavtov26AMeatMarket = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, meatMarketOutline, 4.753, 0xd1_cd_c0, (i, w) => {
        buildCladding(builder, 0, 0.047, w, 0.264, 3.735, linen, 1.137, 1.678, 0xa7_a6_a4);
        box(metal, ink, 0, 0.209, 0.081, w, 0.489, 0.141);
        box(metal, i === 3 ? 0x57_48_3c : shadow, 0, 4.206, 0.217, w + 0.547, 1.077, 0.591);

        if (i === 3) {
            for (const [u, n] of [
                [-13.711, 3],
                [-3.861, 4],
                [12.473, 4],
            ]) {
                buildShopBay(builder, u, 0.146, n * 1.632, 0.387, 2.548, {
                    id: 18,
                    n,
                    sill: 0.862,
                    transom: 2.019,
                    frame: ash,
                });
            }

            for (const [j, x] of [-9.599, 6.63].entries()) {
                buildShopBay(builder, x, 0.178, 2.651, 0.436, 2.614, {
                    id: j ? 16 : 18,
                    door: 0,
                    n: 2,
                    frame: j ? ash : cream,
                    doorFrame: j ? iron : cream,
                    sill: 0.048,
                });

                buildStoop(builder, x, 0.167, 2.864, 0.457, 4, 0.146, 0.974, true);
                buildEntryLights(builder, x, 3.028, 0.617, 2.234, 2);
            }

            const mark = buildStoreStrips(builder, 'separate-meat', [
                ['ОТДОХНИ', 'f5f2e3', '318534'],
                ['ХОЗТОВАРЫ', '3c332b', 'fff1ca'],
            ]);

            mark(0, -9.6, 3.847, 0.687, 7.893, 0.948);

            buildChannelLetters(
                builder,
                'МЯСНОВЪ',
                -9.418,
                4.829,
                0.582,
                6.734,
                0.73,
                0x9e_25_24,
                iron,
                0.135,
            );

            buildChannelLetters(
                builder,
                'КуулКлевер',
                -2.887,
                4.05,
                0.613,
                5.174,
                0.495,
                moss,
                iron,
                0.068,
            );

            mark(1, 6.667, 4.133, 0.57, 8.489, 0.919);
            addAddressPlate(builder, building.street, building.number, 15.641, 3.366, 0.249);
        } else if (i === 0 || i === 5) {
            buildCargoDoor(builder, -1.258, 0.087, 3.032, 0.164, 2.815, iron);
            buildAirConditioner(builder, 2.082, 2.836, 0.213);
        } else if (i === 4) {
            buildShopBay(builder, 1.022, 0.117, 4.344, 0.32, 2.687, {
                id: 18,
                sill: 1.04,
                frame: cream,
            });
        }
    });

    for (const s of [-1, 1]) {
        box(metal, shadow, s * 6.157, 5.091, 2.475, 3.817, 0.888, 1.674);
        box(metal, steel, s * 6.157, 5.529, 2.475, 3.922, 0.097, 1.779);
    }
};

const kiosks = (builder, front, labels) => {
    const {box, metal} = builder;

    if (front) {
        buildShopBay(builder, -2.61, 0.114, 4.658, 0.089, 2.669, {
            n: 4,
            id: 6,
            door: 2,
            sill: 0.106,
            frame: iron,
        });

        buildChannelLetters(
            builder,
            'СТОЛОТО',
            -2.461,
            3.051,
            0.367,
            4.102,
            0.405,
            gold,
            iron,
            0.107,
        );

        buildShopBay(builder, 2.317, 0.123, 4.759, 0.103, 2.669, {
            n: 4,
            id: 8,
            door: 1,
            sill: 0.134,
            frame: cream,
        });

        labels(0, 2.366, 3.079, 0.356, 5.463, 0.745);

        for (const s of [-1, 1]) {
            box(metal, 0xff_ed_a2, 2.43 + s * 1.781, 1.687, 0.223, 0.037, 2.075, 0.046);
        }

        return;
    }

    buildShopBay(builder, -4.653, 0.114, 3.064, 0.108, 2.626, {
        n: 3,
        id: 27,
        door: 2,
        sill: 0.255,
        frame: iron,
    });

    buildChannelLetters(builder, 'ТАБАК', -4.628, 3.077, 0.318, 2.283, 0.424, ruby, iron, 0.153);

    buildShopBay(builder, 1.737, 0.121, 8.448, 0.097, 2.638, {
        n: 7,
        id: 0,
        door: 2,
        frame: iron,
        sill: 0.176,
        transom: 1.877,
    });

    labels(1, 1.754, 3.097, 0.332, 8.538, 0.777);
    box(metal, cream, 6.238, 1.614, 0.268, 0.594, 3.838, 0.617);
    builder.level(171);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 11; i++) {
            box(
                builder.lamp,
                builder.light(0xff_de_93),
                1.729 + s * 4.211,
                0.159 + i * 0.223,
                0.327,
                0.038,
                0.057,
                0.062,
            );
        }
    }

    for (let i = 0; i < 36; i++) {
        box(
            builder.lamp,
            builder.light(0xff_de_93),
            -2.461 + i * 0.238,
            2.673,
            0.311,
            0.061,
            0.053,
            0.041,
        );
    }

    builder.level();
};

export const buildDaMarketFlorists = (builder, building) => {
    const {box, metal} = builder;
    const florist = building.id === 5108;

    const labels = buildStoreStrips(builder, 'flower-row', [
        ['Цветочная Галерея', 'f8ecd8', 'ae3925', '', 'bold italic 90px Georgia'],
        ['ДОМ    ✤    ШАШЛЫКА', '332829', 'fff7e2'],
        ['КОЛБАСЫ', '383637', 'fadd81'],
        ['МЯСО    ПТИЦА', 'fff7e3', 'a8242f'],
        ['ИВАНОВСКИЙ ТЕКСТИЛЬ', '414244', 'ffe5a0'],
    ]);

    const bounds = daMarketStalls[building.id];

    if (!florist) {
        box(metal, shadow, -1.082, 3.444, 0, 3.217, 0.749, 4.524);
    }

    for (const [j, [l, r, t, d]] of bounds.entries()) {
        const w = r - l,
            z = (t + d) * 0.5;

        buildArcadeShell(
            builder,
            [
                [l, t],
                [r, t],
                [r, d],
                [l, d],
            ],
            building.height,
            shadow,
            (i, len) => {
                box(metal, iron, 0, building.height - 0.44, 0.044, len + 0.022, 0.848, 0.173);

                if (i === 2) {
                    if (florist) {
                        kiosks(builder, !j, labels);
                    } else if (j) {
                        buildShopBay(builder, 0, 0.136, len - 0.372, 0.194, 2.812, {
                            id: 15,
                            n: 9,
                            door: 6,
                            frame: linen,
                            sill: 0.477,
                        });

                        labels(4, 0, 3.344, 0.272, 9.803, 0.633);
                    } else {
                        buildShopBay(builder, -2.671, 0.093, 4.116, 0.134, 2.873, {
                            id: 18,
                            n: 4,
                            door: 0,
                            frame: cream,
                            sill: 0.348,
                        });

                        buildShopBay(builder, 1.988, 0.102, 5.01, 0.137, 2.88, {
                            id: 18,
                            n: 5,
                            door: 0,
                            frame: cream,
                            sill: 0.307,
                        });

                        labels(2, -2.686, 3.401, 0.261, 4.241, 0.639);
                        labels(3, 2.066, 3.299, 0.282, 5.34, 0.919);
                        buildShowcase(builder, 9, 3.484, 1.618, 0.236, 1.394, 1.786);
                    }

                    let positions;

                    if (florist) {
                        positions = j ? -2.854 : -0.146;
                    } else {
                        positions = -0.312;
                    }

                    for (const u of [-len * 0.5 + 0.144, positions, len * 0.5 - 0.164]) {
                        for (let k = 0; k < 4; k++) {
                            box(
                                metal,
                                k % 2 ? wood : oak,
                                u + (k - 1.5) * 0.136,
                                1.445,
                                0.259,
                                0.126,
                                2.877,
                                0.158,
                            );
                        }
                    }
                } else if (!i) {
                    buildCargoDoor(builder, len * 0.261, 0.061, 1.13, 0.098, 2.312, shadow, false);
                } else if (florist && j && i === 1) {
                    buildShopBay(builder, 0, 0.144, len - 0.616, 0.144, 2.643, {
                        id: 0,
                        n: 3,
                        frame: iron,
                        sill: 0.226,
                    });

                    labels(1, 0, 3.094, 0.313, len - 0.215, 0.527);
                }
            },
        );

        for (const u of [l + w * 0.247, r - w * 0.292]) {
            builder.pose(u, building.height - 0.873, z, 0, () =>
                buildAirConditioner(builder, 0, 1.316, -0.19),
            );

            box(metal, iron, u, building.height + 0.077, z, 0.963, 0.123, 0.695);
        }
    }
};
