import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    sides = [-1, 1];

const plaster = 0xf0_f0_ec;
const graphite = 0x32_31_32;
const ink = 0x31_24_23;
const chestnut = 0x67_3d_2e;
const mahogany = 0x4c_27_1d;
const black = 0x21_1c_1b;

const sign = (builder, x, y, z, w) => {
    const color = builder.light(0xff_f8_e1, 1.203);

    const map = builder.graphic(
        'Вывеска пловной',
        768,
        178,
        ctx => {
            ctx.fillStyle = '#fff9eb';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '900 110px Georgia';
            ctx.fillText('ПЛ', 116, 98, 209);
            ctx.fillText('ВНАЯ', 573, 98, 376);
            ctx.beginPath();
            ctx.arc(300, 88, 70, 0, 2 * PI);
            ctx.lineWidth = 7;
            ctx.strokeStyle = '#fffbec';
            ctx.stroke();
            ctx.font = 'bold 54px Georgia';
            ctx.fillText('№1', 301, 67, 103);
            ctx.beginPath();
            ctx.arc(300, 97, 51, 0, PI);
            ctx.closePath();
            ctx.fillStyle = '#d29635';
            ctx.fill();

            for (let i = 0; i < 36; i++) {
                const u = Math.sin(i * 1.418) * 46;
                const h = Math.sqrt(51 * 51 - u * u);
                ctx.fillStyle = ['#a94128', '#e9c572', '#aa983b', '#783621'][i % 4];
                ctx.fillRect(298 + u, 96 + h * ((i * 0.181) % 1), 6, 4);
            }
        },
        true,
    );

    builder.panel(map, 0x42_34_2d, x + 0.042, y - 0.037, z, w, w * 0.231);
    builder.panel(map, color, x, y, z + 0.064, w, w * 0.231);
};

const service = (builder, x, y, z, w) => {
    const {box, metal} = builder;
    box(metal, 0x94_90_8c, x, y + 1.094, z + 0.117, w + 0.186, 2.351, 0.167);
    box(metal, plaster, x, y + 1.132, z + 0.217, w, 2.243, 0.127);
    box(metal, 0x63_55_4b, x + 0.388, y + 1.169, z + 0.327, 0.069, 0.409, 0.081);
};

const pavilion = (builder, i, w, y) => {
    const {box, metal} = builder;
    const main = i === 2 || i === 1 || i === 3;

    buildCladdingSheets(
        builder,
        main ? plaster : 0xe1_d6_c6,
        0,
        0.084,
        w + 0.088,
        -0.212,
        4.439,
        1.384,
        0.99,
        0x76_70_6a,
    );

    buildCladdingSheets(builder, graphite, 0, 0.113, w + 0.107, -0.463, 0.99, 1.38);
    const t = main ? chestnut : 0x6d_4a_3e;
    buildCladdingSheets(builder, t, 0, 0.223, w + 0.352, 3.239, 1.294, 0.213, 1.397, mahogany);
    box(metal, graphite, 0, 4.551, 0.063, w + 0.43, 0.095, 0.493);
    box(metal, mahogany, 0, 3.207, 0.11, w + 0.183, 0.106, 0.313);

    if (i === 2) {
        buildShopBay(builder, -8.868, 0.138, 6.918, 0.31, 2.867, {
            id: 21,
            n: 5,
            frame: plaster,
            sill: 0.227,
            transom: 1.858,
        });

        buildShopBay(builder, -4.141, 0.135, 2.454, 0.44, 2.693, {
            id: 23,
            n: 2,
            frame: plaster,
            sill: 0.73,
        });

        sign(builder, -7.453, 3.913, 0.247, 5.057);
        box(metal, 0x44_3f_3c, -4.164, 1.887, 0.22, 2.386, 1.399, 0.076);

        for (let m = 0; m < 14; m++) {
            box(metal, 0x53_51_51, -4.169, 1.281 + m * 0.094, 0.266, 2.396, 0.026, 0.067);
        }

        buildCladdingSheets(builder, plaster, 0.27, 0.374, 6.197, 0.082, 3.146, 3.123, 0.932);

        buildCladdingSheets(
            builder,
            0x65_37_29,
            0.284,
            0.444,
            6.263,
            3.21,
            1.727,
            0.171,
            1.927,
            0x49_20_1a,
        );

        box(metal, graphite, 0.27, 4.979, 0.214, 6.303, 0.094, 0.584);
        box(metal, graphite, 0.27, 3.19, 0.334, 6.327, 0.153, 0.279);

        buildChannelLetters(
            builder,
            '24',
            -0.095,
            4.093,
            0.509,
            1.898,
            0.993,
            0xff_fc_f6,
            ink,
            0.163,
        );

        buildChannelLetters(
            builder,
            'Ч',
            1.016,
            4.103,
            0.517,
            0.554,
            0.611,
            0xff_f6_e1,
            ink,
            0.149,
        );

        box(metal, black, 0.269, 1.594, 0.427, 1.671, 2.083, 0.113);
        buildShowcase(builder, 11, 0.267, 1.955, 0.498, 1.52, 1.186);

        builder.panel(
            builder.letters('ЛЮЛЯ · ШАШЛЫК'),
            0xf2_bd_75,
            0.271,
            1.198,
            0.517,
            1.331,
            0.264,
        );

        builder.panel(builder.letters('НА УГЛЯХ'), 0xff_ff_ff, 0.266, 0.93, 0.516, 1.094, 0.184);

        buildShopBay(builder, 7.931, 0.142, 8.658, 0.15, 3.014, {
            id: 23,
            n: 7,
            door: 5,
            frame: plaster,
            transom: 2.361,
            sill: 0.183,
            tint: 0xe1_d8_cc,
        });

        sign(builder, 8.256, 3.906, 0.247, 5.026);

        for (const x of [3.607, 12.614]) {
            box(metal, chestnut, x, 1.651, 0.27, 0.239, 3.217, 0.354);
            box(metal, mahogany, x, 3.698, 0.261, 0.137, 1.133, 0.176);
        }

        for (const x of [-11.193, -5.631, 6.647, 10.578]) {
            box(metal, ink, x, 3.14, 0.28, 0.435, 0.115, 0.374);
            box(builder.lamp, builder.light(0xff_dc_98, 0.93), x, 3.078, 0.313, 0.32, 0.052, 0.281);
        }

        box(builder.concrete, 0xba_ae_a3, 10.419, 0.066, 0.671, 3.014, 0.266, 1.107);

        for (const x of [3.643, 12.657]) {
            builder.pose(x, 3.107, 0.351, 0, () => {
                builder.rod(metal, 0x9e_92_7e, [0, 0, 0], [0.037, 0.856, 0.734], 0.046);

                builder.skin(builder.matte, 0xca_2a_31, [
                    [
                        [0, 0.031, 0],
                        [0, -0.331, 0.411],
                        [0, -0.633, 0.747],
                    ],
                    [
                        [0, 0.608, 0.522],
                        [0.096, 0.387, 0.906],
                        [0.046, 0.028, 1.318],
                    ],
                ]);
            });
        }

        return;
    }

    if (i === 1) {
        sign(builder, 1.442, 3.93, 0.246, 4.818);

        for (const x of [-2.114, 4.571]) {
            buildShopBay(builder, x, 0.178, 5.658, 0.398, 2.757, {
                n: 4,
                id: 21,
                frame: plaster,
                transom: 1.779,
            });
        }

        box(metal, ink, 8.784, 1.628, 0.179, 1.802, 2.016, 0.208);
        buildShowcase(builder, 9, 8.78, 1.628, 0.315, 1.681, 1.872);
        return;
    }

    if (i === 3) {
        for (const x of [-3.724, 2.641]) {
            buildShopBay(builder, x, 0.137, 4.968, 0.435, 2.673, {
                n: 4,
                id: 23,
                frame: plaster,
                transom: 1.81,
            });
        }
    }

    if (i === 4) {
        buildShutter(builder, 2.957, 0.157, 3.154, y, 2.72);
        service(builder, -0.148, y, 0.134, 1.119);

        for (const x of [-5.768, -4.511]) {
            buildCondenser(builder, x, 2.432, 0.131);
        }
    }

    if (i === 0) {
        service(builder, -3.836, y, 0.131, 1.174);

        for (const x of [2.83, 4.164]) {
            buildCondenser(builder, x, 2.639, 0.134);
        }
    }
};

export const buildTsiolkovskogoPlovCafe = builder => {
    const {box, metal} = builder;

    buildArcadeShell(
        builder,
        [
            [12.702, -10.322],
            [13.375, 10.324],
            [-13.351, 10.324],
            [-13.381, -3.847],
            [0.777, -4.081],
            [0.57, -9.991],
        ],
        4.408,
        plaster,
        (i, w, y) => pavilion(builder, (i + 1) % 6, w, y),
    );

    for (const [x, z, rise] of [
        [-5.276, 0.817, 0.801],
        [3.821, -0.314, 1.081],
        [7.963, -4.19, 1.478],
    ]) {
        box(metal, 0x8c_89_87, x, 4.72, z, 1.193, 0.697, 0.932);
        builder.drum(metal, 0xa8_a7_a4, x, 4.946 + rise * 0.5, z, 0.303, rise, 0.318, 11);
        builder.drum(metal, ink, x, 5.017 + rise, z, 0.296, 0.243, 0.291, 11);
        builder.drum(metal, 0x8d_89_85, x, 5.216 + rise, z, 0.462, 0.232, 0.082, 11);
    }

    for (const s of sides) {
        box(metal, 0x83_7e_76, 0.268, 4.594 + s * 0.236, 10.276, 6.194, 0.265, 0.649);
    }
};
