import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildSteelRail} from '../../../../../city/architecture/mall-parts.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
    buildChainLetters,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {drawPyaterochkaLogo, drawMagnitLogo} from '../../../../../city/shops/retail-logos.js';
import {drawShowcaseImage} from '../../../../../city/shops/showcase.js';

import {kosmonavtov30BWings} from './shops-30b-plan.js';

const iron = 0x34_36_3a;
const alum = 0xc8_cd_cf;
const white = 0xf5_f2_eb;
const steel = 0x86_89_88;
const stone = 0xb9_b4_ac;
const red = 0xcc_27_2a;
const ruby = 0xb2_2a_2f;
const moss = 0x24_6e_3a;
const brick = 0x6d_42_38;
const ash = 0x5b_57_56;

const badge = (builder, symbol, x, y, z, size) => {
    const icon = builder.graphic(
        symbol === drawPyaterochkaLogo ? 'st-five' : 'st-m',
        272,
        272,
        ctx => {
            ctx.scale(2, 2);

            if (symbol === drawMagnitLogo) {
                ctx.fillStyle = '#cc2632';
                ctx.fillRect(0, 0, 136, 136);
            }

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.translate(-27, 0);
            symbol(ctx);
        },
        true,
    );

    builder.panel(icon, builder.light(white), x, y, z, size, size);
};

const slope = (builder, x, z, d, y, w) => {
    const {box, metal} = builder;
    const y0 = y * 0.5 - 0.037;
    const tilt = Math.atan2(y + 0.073, d);
    const len = Math.hypot(d, y + 0.073);
    box(metal, 0x67_69_6b, x, y0 - 0.058, z + d * 0.5, w, 0.116, len, 0, tilt);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.039);
        box(metal, steel, u, y0 + 0.017, z + d * 0.5, 0.054, 0.107, len, 0, tilt);
        buildSteelRail(builder, u, z, u, z + d, y, -0.066, 0.892, 1.076);
    }

    builder.level(96);

    for (let i = 1; i < 23; i++) {
        box(metal, steel, x, y - ((y + 0.074) * i) / 23, z + (d * i) / 23, w - 0.213, 0.017, 0.024);
    }

    builder.level();
};

const shopWing = (builder, small) => {
    const bright = small ? ruby : red,
        top = small ? 4.85 : 5.193;

    const h = top - 0.896;

    buildArcadeShell(builder, kosmonavtov30BWings[small ? 1 : 0], top, alum, (i, w) => {
        const {box, metal} = builder;
        const front = i === 0;
        buildCladding(builder, 0, 0.033, w, 0.262, h, alum, 1.147, 1.05, 0x89_8c_8e);
        box(metal, bright, 0, h + 0.408, 0.179, w + 0.112, 0.925, 0.439);
        box(metal, 0x9d_26_29, 0, h - 0.049, 0.222, w + 0.025, 0.053, 0.464);
        box(metal, 0x3c_40_41, 0, 0.188, 0.076, w, 0.497, 0.176);

        if (front && !small) {
            const offset = 4.208;
            buildCladding(builder, offset, 0.107, 9.49, 0.192, h, 0x31_89_43, 1.055, 1.02, moss);

            for (const s of [-1, 1]) {
                const end = w * 0.5 + s * -offset - 5.946;

                buildShopBay(
                    builder,
                    offset + s * (5.163 + end * 0.5),
                    0.131,
                    end,
                    0.334,
                    h - 0.548,
                    {n: Math.round(end / 1.683), id: 16, sill: 0.939, frame: steel, transom: 2.396},
                );
            }

            buildShopBay(builder, offset, 0.203, 5.083, 0.391, 2.577, {
                id: 17,
                n: 5,
                door: 2,
                frame: moss,
                doorFrame: moss,
                sill: 0.074,
            });

            box(metal, moss, offset, 3.636, 0.873, 9.609, 0.889, 1.775);
            box(metal, 0x9a_17_1a, offset, 4.087, 0.929, 9.759, 0.092, 1.803);
            box(metal, bright, offset, 4.542, 0.963, 9.794, 0.836, 1.802);
            buildEntryLights(builder, offset, 3.131, 1.432, 7.785, 4);
            buildChainLetters(builder, 'five', offset, 5.263, 1.917, 8.593, 1.271, 'df2328');
            buildStoop(builder, offset, 0.29, 5.876, 0.48, 4, 0.146, 0.947, false);

            buildSteelRail(
                builder,
                offset + 2.812,
                1.12,
                offset + 0.726,
                1.12,
                0.484,
                0.484,
                0.864,
            );

            slope(builder, offset - 2.189, 1.116, 2.899, 0.489, 1.273);

            for (const s of [-1, 1]) {
                box(metal, iron, offset + s * 3.419, 5.126, 1.41, 0.054, 1.91, 0.068);
            }
        } else if (front) {
            for (const s of [-1, 1]) {
                buildShopBay(builder, s * 5.176, 0.139, 5.076, 0.318, 2.924, {
                    id: 16,
                    n: 4,
                    sill: 0.699,
                    frame: white,
                });
            }

            const start = 0.328;

            buildShopBay(builder, 0, 0.137, 3.783, 0.442, 2.726, {
                id: 17,
                n: 4,
                door: 1,
                leaves: 2,
                frame: white,
                sill: 0.025,
            });

            box(metal, white, 0, 3.276, 0.867, 4.677, 0.137, 1.974);
            box(metal, red, 0, 3.599, 1.88, 4.776, 0.661, 0.19);

            for (const s of [-1, 1]) {
                box(metal, alum, s * 2.293, 1.894, 1.082, 0.114, 2.758, 1.793);
            }

            buildEntryLights(builder, 0, 3.137, 1.389, 4.112, 2);
            badge(builder, drawMagnitLogo, 1.414, 3.584, 1.997, 0.631);
            buildChainLetters(builder, 'magnit', 0.112, 4.392, 0.426, 6.391, 0.873, 'ffffff');
            buildStoop(builder, 0, start, 4.618, 0.462, 4, 0.152, 1.502, false);
            slope(builder, 1.638, 1.853, 4.633, 0.462, 1.31);
            buildSteelRail(builder, -2.131, 1.816, -2.131, 2.814, 0.455, -0.013, 0.893);
            addAddressPlate(builder, 'проспект Космонавтов', '30Б', -6.841, 3.579, 0.213);
        } else if (!small && (i === 1 || i === 3)) {
            const x = i === 1 ? w * 0.5 - 2.337 : -w * 0.5 + 2.338;
            badge(builder, drawPyaterochkaLogo, x, 4.638, 0.427, 1.274);

            const board = builder.graphic(
                'fresh-fruit-screen',
                316,
                354,
                (ctx, canvasWidth, canvasHeight) => {
                    drawShowcaseImage(ctx, builder.w, 13, 0, 0, canvasWidth, canvasHeight);
                    ctx.fillStyle = '#2e7335';
                    ctx.fillRect(0, canvasHeight - 58, canvasWidth, 58);
                    ctx.fillStyle = 'white';
                    ctx.font = 'bold 34px Arial';
                    ctx.fillText('Каждый день', 39, canvasHeight - 17);
                },
            );

            builder.panel(board, white, x, 2.119, 0.157, 3.218, 3.461);
        } else if (i === 2) {
            buildCargoDoor(builder, 0, 0.133, 3.656, 0.14, 3.129, steel);
            buildAirConditioner(builder, -w * 0.22, 3.271, 0.172);

            if (!small) {
                buildAirConditioner(builder, -w * 0.28, 3.262, 0.172);
            }
        } else if (small && i === 1) {
            buildAirConditioner(builder, 3.794, 2.644, 0.147);
            buildAirConditioner(builder, 2.694, 2.644, 0.147);
        }
    });
};

const labels = [
    'ymarket',
    ['ЗДРАВСИТИ   АПТЕКА', '238b4a', 'ffffff'],
    ['ФОТО', 'dddacf', '151720', 'КОПИИ  ДОКУМЕНТЫ'],
    ['РЕМОНТ  ОБУВИ', '922b27', 'f3f0e2'],
    ['ТОП-ЧИК', '24232a', 'e9d8b8', 'ПАРИКМАХЕРСКАЯ'],
    ['СЕРВИС', '2d313a', 'fcfcf6', 'РЕМОНТ КОМПЬЮТЕРОВ'],
];

const twoStorey = builder => {
    const sign = buildStoreStrips(builder, 'thirty-b', labels);
    const {box, metal} = builder;

    buildArcadeShell(builder, kosmonavtov30BWings[2], 7.823, stone, (i, w) => {
        buildElevation(builder, {
            w,
            z: 0.018,
            n: Math.max(1, Math.floor(w / 4.318)),
            rows: 1,
            h: 3.638,
            base: 3.982,
            width: w > 6 ? 1.77 : 0,
            height: 1.824,
            color: i > 6 ? 0xd4_c7_a6 : 0xd9_d3_c4,
            tile: i > 6 ? wallFinish.tile : wallFinish.silicate,
            seed: 0.731 * i,
            kind: wallStyle.flat,
        });

        buildElevation(builder, {
            w,
            z: 0.024,
            n: Math.max(1, Math.floor(w / 4.216)),
            base: 0.371,
            h: 3.629,
            width: w > 11 ? 1.544 : 0,
            height: 1.739,
            tile: wallFinish.whiteBrick,
            color: i === 8 ? 0xfc_f7_ed : 0xd2_c7_af,
            seed: i * 0.016,
        });

        box(metal, ash, 0, 7.641, 0.041, w + 0.143, 0.268, 0.348);
        box(metal, ash, 0, 0.218, 0.048, w + 0.011, 0.374, 0.114);

        if (i === 8) {
            buildShopBay(builder, -2.079, 0.106, 4.936, 0.196, 2.57, {
                id: 24,
                n: 5,
                door: 2,
                sill: 0.383,
                frame: white,
            });

            buildChannelLetters(
                builder,
                'WILDBERRIES',
                -1.446,
                3.237,
                0.258,
                6.788,
                0.522,
                0xe0_8d_cb,
                0x88_38_79,
                0.091,
            );

            buildStoop(builder, -2.079, 0.199, 2.861, 0.174, 2, 0.159, 0.835, false);
            sign(5, 4.741, 3.155, 0.17, 4.174, 0.721);
            buildAirConditioner(builder, 6.611, 3.997, 0.124);
            buildAirConditioner(builder, -4.516, 4.117, 0.078);
            return;
        }

        if (i === 0) {
            return;
        }

        if (i === 1 || i === 2) {
            if (i === 1) {
                buildCargoDoor(builder, 1.364, 0.135, 3.621);
            }

            for (const s of [-1, 1]) {
                buildAirConditioner(builder, s * w * 0.321, 4.226, 0.115);
            }

            if (i === 2) {
                sign(0, -2.427, 3.028, 0.208, 5.774, 0.807);
            }

            return;
        }

        const mount = i === 4 || i === 5 || i === 6;

        if (!mount) {
            if (i === 3) {
                buildShopBay(builder, -1.73, 0.148, 7.743, 0.317, 2.649, {
                    id: 24,
                    n: 6,
                    door: 2,
                    frame: white,
                });

                sign(0, -1.977, 3.342, 0.282, 7.646, 0.926);
            } else {
                sign(3, 0, 3.074, 0.174, 4.115, 0.636);
            }

            return;
        }

        buildCladding(
            builder,
            0,
            0.101,
            w,
            0.124,
            7.637,
            i === 4 ? moss : brick,
            1.326,
            1.063,
            ash,
        );

        buildShopBay(builder, 0, 0.171, w - 0.276, 4.113, 3.432, {
            n: Math.floor(w / 1.097),
            id: 6,
            frame: ash,
            transom: 2.781,
            sill: 0.144,
        });

        if (i === 5) {
            buildShopBay(builder, 0, 0.194, w - 0.54, 0.278, 2.781, {
                id: 6,
                n: 5,
                door: 3,
                frame: ash,
                sill: 0.224,
            });

            buildChainLetters(builder, 'fix', 0, 3.557, 0.37, w - 0.364, 0.947, 'f4f4ef');
            sign(2, -1.447, 1.821, 0.361, 1.846, 0.618);
            buildStoop(builder, 1.021, 0.312, 2.164, 0.242, 2, 0.153, 0.776, false);
        }

        if (i === 4) {
            sign(1, 0, 3.407, 0.322, w - 0.177, 0.598);

            buildShopBay(builder, 0, 0.199, 1.752, 0.252, 2.531, {
                n: 2,
                id: 2,
                door: 0,
                frame: alum,
                doorFrame: alum,
            });

            box(metal, iron, 0, 2.946, 0.667, 2.627, 0.139, 1.069, 0, 0.172);
            buildStoop(builder, 0, 0.277, 2.178, 0.238, 2, 0.183, 0.788, false);
        }

        if (i === 6) {
            buildShopBay(builder, 0.572, 0.183, 5.251, 0.328, 2.728, {
                id: 5,
                n: 4,
                door: 2,
                frame: iron,
            });

            sign(4, 0.398, 3.544, 0.249, 5.753, 0.93);
        }

        buildEntryLights(builder, 0, 2.917, 0.456, w * 0.856, 3);
    });
};

export const buildKosmonavtov30BShops = (builder, building) => {
    shopWing(builder, false);
    shopWing(builder, true);
    twoStorey(builder);

    for (const [x, z, width, y] of [
        [-0.83, -9.41, 7.616, 5.193],
        [31.26, 3.155, 4.364, 4.85],
        [-23.413, 9.781, 9.832, building.height],
    ]) {
        builder.box(builder.metal, ash, x, y + 0.178, z, width, 0.384, 2.594);
        builder.box(builder.metal, alum, x, y + 0.413, z, width + 0.121, 0.131, 2.775);

        for (let i = 0; i < Math.floor(width / 1.782); i++) {
            builder.drum(
                builder.metal,
                iron,
                x - width * 0.5 + 1.129 + i * 1.782,
                y + 0.498,
                z,
                0.476,
                0.089,
                0.425,
                10,
            );
        }
    }
};

// the small parcel counter is at a separate street address
export const buildStadionnayaPickupPoint = (builder, building) => {
    const {box, metal, matte} = builder;

    builder.pose(0, 0, 1.465, 0, () =>
        buildGabledRoof(builder, 12.328, 7.819, 3.151, 4.303, 0x6f_58_4b, 0x66_54_4c),
    );

    builder.pose(-0.386, 0, -3.479, 0, () =>
        buildGabledRoof(builder, 12.624, 4.043, 3.176, 3.808, 0x6e_58_47, 0x65_59_4f),
    );

    box(matte, 0xe1_cc_ad, 0, 1.439, 0, 10.987, 3.605, 10.036);
    box(builder.granite, 0x84_6b_51, 0, 0.117, 0, 11.06, 0.509, 10.111);
    box(matte, 0xde_c7_ab, -5.572, 1.442, -3.421, 0.889, 3.532, 3.292);

    builder.pose(-6.026, 0, -3.366, Math.PI * 0.5, () => {
        buildShopBay(builder, 0, 0.083, 1.664, 0.293, 2.214, {
            id: 24,
            n: 2,
            door: 1,
            frame: white,
            doorFrame: white,
            sill: 0.747,
        });

        buildStoop(builder, 0, 0.131, 2.134, 0.275, 2, 0.149, 0.784, false);
        box(metal, brick, 0, 2.812, 0.133, 2.914, 0.764, 0.301);

        buildChannelLetters(
            builder,
            'OZON',
            0,
            2.839,
            0.323,
            2.642,
            0.543,
            white,
            0x54_40_ae,
            0.101,
        );

        buildEntryLights(builder, 0, 2.484, 0.364, 1.293, 1);
    });

    builder.pose(-5.501, 0, 1.511, Math.PI * 0.5, () => {
        buildShopBay(builder, 0, 0.118, 2.784, 0.28, 2.198, {
            n: 3,
            id: 24,
            frame: white,
            sill: 0.896,
        });

        addAddressPlate(builder, building.street, building.number, 2.031, 2.691, 0.146);
        box(metal, 0x34_37_37, 3.114, 3.123, 0.191, 0.811, 0.446, 0.317);
        builder.panel(builder.letters('Я'), 0xee_bc_28, 3.111, 3.119, 0.368, 0.311, 0.32);
    });

    buildShopBay(builder, -2.677, 5.016, 3.287, 0.293, 2.276, {
        id: 24,
        n: 3,
        door: 1,
        frame: white,
        sill: 0.293,
    });

    const sign = buildStoreStrips(builder, 'stadionnaya-eight', [
        ['Яндекс Маркет', '272725', 'fdfad9'],
    ]);

    box(metal, 0x34_37_37, -2.763, 2.936, 5.488, 5.743, 0.214, 1.133);
    sign(0, -2.763, 2.783, 6.101, 5.966, 0.671);
    buildAirConditioner(builder, 3.118, 2.389, 5.098);

    for (const s of [-1, 1]) {
        box(metal, steel, s * 5.436, 1.761, 5.067, 0.109, 3.119, 0.138);
    }
};
