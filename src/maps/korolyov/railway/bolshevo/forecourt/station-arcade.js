import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildCladdingSheets,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {random} from '../../../../../core/planar.js';
import {buildBolshevoStairOpening} from '../stair-opening.js';

import {buildFlowerCart, buildPharmacyCross, buildShopSteps} from './shop-fittings.js';

const {PI} = Math;
const iron = 0x31_32_33;
const cream = 0xec_e6_dc;
const wood = 0x64_3e_2e;
const coffee = 0x49_30_28;
const mustard = 0xea_aa_25;
const grey = 0x71_74_75;
const blue = 0x27_43_87;
const red = 0xd6_34_39;
const green = 0x45_b1_28;

const placeLettering = (builder, label, tint, x, y, z, w, h) => {
    const material = builder.letters(label);
    builder.panel(material, iron, x + 0.009, y - 0.027, z, w, h);
    builder.panel(material, builder.light(tint, 0.894), x, y, z + 0.038, w, h);
};

const buildRubbleFacing = (builder, x, z, w, top) => {
    const face = builder.graphic('square-cobblestone', 384, 512, (ctx, width, height) => {
        const rng = random(33_026);

        const tones = [
            '#79716a',
            '#634e47',
            '#988564',
            '#93776a',
            '#635950',
            '#65594c',
            '#776450',
            '#504a47',
        ];

        ctx.fillStyle = '#504946';
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = '#483e39';
        ctx.lineWidth = 1.6;

        for (let j = 0; j < 20; j++) {
            const y = j * 26;

            for (let u = -35 * rng(); u < width;) {
                const len = 19 + rng() * 35;
                ctx.fillStyle = tones[Math.floor(tones.length * rng())];
                ctx.beginPath();
                ctx.moveTo(u + 3, y + 3);
                ctx.lineTo(u + len * 0.52, y - 3 * rng());
                ctx.lineTo(u + len - 2, y + rng() * 5);
                ctx.lineTo(u + len, y + 20);
                ctx.lineTo(u + len * 0.83, y + 26);
                ctx.lineTo(u + 5, y + 26);
                ctx.lineTo(u, y + 15);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = 'rgba(233,208,169,.29)';
                ctx.fillRect(u + 6, y + 3, len * 0.53, 1.8);
                u += len;
            }
        }
    });

    builder.box(
        builder.granite,
        0x68_5a_50,
        x,
        top * 0.5 - 0.123,
        z - 0.117,
        w,
        top + 0.246,
        0.232,
    );

    builder.panel(face, 0xf1_ea_de, x, top * 0.5 - 0.082, z + 0.007, w, top + 0.151);
};

const buildPharmacy = (builder, base) => {
    const {box, metal, pose} = builder;
    buildRubbleFacing(builder, -12.237, 0.319, 1.961, 3.98);
    buildRubbleFacing(builder, -14.877, 0.312, 0.661, 3.982);
    buildRubbleFacing(builder, -11.171, 0.348, 0.394, 2.822);
    buildShutter(builder, -12.247, 0.373, 1.379, base + 0.104, 2.468, iron, true);

    for (let i = -3; i <= 3; i++) {
        box(metal, 0x26_29_27, -12.247 + i * 0.162, 1.492, 0.51, 0.041, 2.354, 0.047);
    }

    box(metal, coffee, -12.186, 2.753, 0.658, 2.248, 0.226, 1.266);
    box(metal, coffee, -9.558, 2.863, 0.702, 4.047, 0.665, 1.343);

    buildShopBay(builder, -9.487, 0.253, 3.118, base + 0.114, 2.452, {
        n: 4,
        id: 2,
        sill: 0.328,
        door: 2,
        frame: grey,
        doorFrame: grey,
        leaves: 2,
        transom: 2.144,
    });

    buildShopSteps(builder, -8.713, 0.385, 1.656, 0.154, base, grey);
    placeLettering(builder, 'аптека', cream, -10.996, 4.326, 0.462, 2.446, 0.717);
    placeLettering(builder, 'фармат', green, -8.338, 4.326, 0.462, 2.954, 0.717);

    for (const [x, y, tint] of [
        [-6.758, 4.311, red],
        [-6.587, 4.183, 0x14_61_be],
        [-6.931, 4.146, cream],
        [-6.69, 4.547, mustard],
    ]) {
        box(metal, tint, x, y, 0.494, 0.093, 0.094, 0.119);
        box(metal, tint, x, y, 0.495, 0.153, 0.031, 0.124);
    }

    for (const [x, y, z, at, k] of [
        [-12.562, 4.298, 0.478, 0, 0.548],
        [-14.951, 4.278, 0.452, 0, 0.553],
        [-13.851, 3.185, 0.645, PI * 0.5, 0.827],
        [-9.901, 1.717, 0.421, 0, 0.589],
    ]) {
        pose(x, y, z, at, () => buildPharmacyCross(builder, 0, 0, 0, 0.783), k);
    }
};

const buildDiscountEntrance = (builder, angle) => {
    const {box, metal, matte, rod} = builder;
    box(matte, 0xc0_b8_a8, 0.379, 2.44, 2.656, 3.201, 0.383, 0.214);
    box(matte, 0x5d_5d_56, 0.369, 1.134, 0.081, 2.155, 2.259, 0.116);

    for (let i = 0; i < 4; i++) {
        box(matte, 0x4e_4d_46, 0.369, 0.431 + i * 0.461, 0.148, 2.117, 0.01, 0.019);
    }

    box(metal, 0x82_7c_71, 0.369, 0.091, 2.819, 2.227, 0.158, 0.122);

    for (const s of [-1, 1]) {
        const x = 0.382 + s * 1.306;
        box(matte, 0xac_a6_99, x, 1.132, 1.383, 0.571, 2.349, 2.664);
        box(metal, 0xf7_cd_37, x, 1.193, 2.775, 0.584, 2.174, 0.091);

        for (const [label, y, tint] of [
            ['СМЕШНЫЕ', 0, blue],
            ['ЦЕНЫ', -0.163, blue],
            ['ОДЕЖДА', -1.378, red],
            ['и ОБУВЬ', -1.541, red],
        ]) {
            builder.panel(builder.letters(label), tint, x, 2.132 + y, 2.834, 0.511, 0.179);
        }

        rod(metal, iron, [0.38 + s * 0.936, 0.976, 2.591], [0.38 + s * 0.936, 0.129, 0.692], 0.044);
        box(metal, grey, x, 0.8, 2.843, 0.442, 0.024, 0.009);
    }

    buildBolshevoStairOpening(builder, 0.383, 0.173, 2.785, 2.045, 2.586, angle, true);
    box(metal, 0x9b_9a_91, 0.38, 3.548, 1.769, 3.449, 0.119, 3.473, 0, 0.134);

    for (let i = -8; i <= 8; i++) {
        box(metal, 0x74_73_69, 0.38 + i * 0.203, 3.609, 1.789, 0.047, 0.052, 3.501, 0, 0.134);
    }

    buildChannelLetters(builder, 'СМЕШНЫЕ', 0.38, 3.094, 2.934, 2.483, 0.332, mustard, iron, 0.094);
    buildChannelLetters(builder, 'ЦЕНЫ', 0.373, 2.751, 2.942, 1.525, 0.308, mustard, iron, 0.082);
};

const buildFlowerStand = (builder, base) => {
    const {box, metal, matte, level} = builder;

    buildShopBay(builder, -5.375, 2.596, 4.314, base + 0.107, 2.464, {
        n: 5,
        id: 8,
        door: 0,
        frame: coffee,
        sill: 0.169,
    });

    buildFlowerCart(builder, -5.574, 3.277, base + 0.084, 1);
    level(86);

    for (let j = 0; j < 6; j++) {
        for (let i = 0; i < 3; i++) {
            const y = 0.781 + j * 0.266;
            const x = -6.325 + i * 0.275;
            box(metal, iron, x, y, 2.851, 0.276, 0.032, 0.261);
            builder.orb(matte, 0x3f_61_35, x, y + 0.124, 2.859, 0.151, 0.142, 0.152, 6);

            builder.orb(
                matte,
                [0xca_3c_3c, 0xcc_80_9c, 0xfa_c3_47, cream, red][(j + 2 * i) % 5],
                x,
                y + 0.188,
                2.961,
                0.092,
                0.087,
                0.077,
                7,
            );
        }
    }

    level();
    placeLettering(builder, 'Цветы', green, -5.494, 2.951, 2.932, 2.381, 0.652);

    for (let i = 0; i < 5; i++) {
        const a = i * PI * 0.4;

        builder.orb(
            matte,
            red,
            -6.406 + 0.127 * Math.cos(a),
            3.181 + 0.128 * Math.sin(a),
            3.018,
            0.107,
            0.108,
            0.062,
            8,
        );
    }

    builder.orb(matte, mustard, -6.406, 3.181, 3.067, 0.08, 0.083, 0.064, 8);

    buildShopBay(builder, -2.208, 2.657, 1.736, base + 0.114, 2.47, {
        id: 29,
        n: 2,
        door: 0,
        frame: iron,
        doorFrame: cream,
        sill: 0.197,
    });

    buildChannelLetters(builder, 'РЕМОНТ', -2.161, 3.124, 2.936, 1.764, 0.267, 0xef_da_9e);
    buildChannelLetters(builder, 'СКУПКА', -2.161, 2.806, 2.937, 1.848, 0.308, 0xef_da_9e);
};

const buildBakery = (builder, base) => {
    const {box, rod, metal, matte} = builder;

    buildShopBay(builder, 3.466, 2.629, 2.771, base + 0.179, 2.431, {
        id: 4,
        n: 2,
        frame: coffee,
        sill: 0.875,
    });

    box(metal, grey, 3.491, 1.032, 2.816, 2.934, 0.057, 0.257);

    buildShopBay(builder, 6.874, 2.632, 3.666, base + 0.179, 2.431, {
        id: 0,
        n: 4,
        door: 1,
        frame: coffee,
        doorFrame: cream,
        sill: 0.152,
    });

    buildShopSteps(builder, 6.417, 2.719, 1.142, 0.206, base, coffee);
    placeLettering(builder, 'Шаурма', cream, 3.695, 2.924, 2.938, 2.413, 0.519);
    placeLettering(builder, 'пекарня', cream, 6.989, 2.924, 2.938, 2.464, 0.519);

    builder.pose(5.395, 2.984, 3.053, 0, () => {
        box(matte, mustard, 0, 0, 0, 0.26, 0.587, 0.105, 0, 0, -0.419);

        for (const s of [-1, 0, 1]) {
            builder.orb(
                matte,
                [0x57_92_35, 0xa9_33_23, 0x66_41_2c][s + 1],
                -0.106 + 0.092 * s,
                0.253 + 0.046 * s,
                0.011,
                0.08,
                0.092,
                0.059,
                7,
            );
        }
    });

    for (const x of [3.84, 8.071]) {
        builder.panel(builder.letters('ГРИЛЬ'), cream, x, 2.013, 2.8, 0.482, 0.168);
    }

    buildShopBay(builder, 11.876, 2.629, 5.738, base + 0.219, 2.409, {
        id: 17,
        n: 6,
        door: 4,
        frame: coffee,
        doorFrame: cream,
        sill: 0.138,
    });

    buildShopSteps(builder, 13.314, 2.773, 1.117, 0.24, base, coffee);
    placeLettering(builder, 'Табак', 0xe1_56_58, 10.399, 2.925, 2.936, 1.681, 0.523);
    placeLettering(builder, 'напитки', 0xe1_56_58, 13.016, 2.925, 2.936, 2.19, 0.48);

    builder.pose(14.947, 0, 1.408, -PI * 0.5, () => {
        box(matte, coffee, 0, 1.415, 0, 2.851, 3.133, 0.151);
        buildShopBay(builder, -0.714, 0.08, 1.116, base + 0.24, 2.344, {id: 17, frame: wood, n: 1});
        placeLettering(builder, 'ТАБАК', 0xe1_56_58, -0.721, 2.935, 0.157, 0.989, 0.277);
        placeLettering(builder, 'НАПИТКИ', 0xe1_56_58, 0.628, 2.936, 0.157, 1.237, 0.277);
    });

    rod(metal, 0xa4_a6_a6, [2.099, 3.395, 1.658], [5.3, 3.395, 1.658], 0.224);
    rod(metal, 0xac_b0_b2, [5.301, 3.399, 1.657], [5.471, 4.944, 1.61], 0.136);
};

const buildClubPanel = (builder, x, y, z, w, h, detail) => {
    const {box, metal} = builder;
    box(metal, 0x1d_20_29, x, y, z - 0.063, w, h, 0.154);
    const v = y + (detail ? 0.184 * h : 0);
    const k = detail ? 0.543 : 0.73;
    placeLettering(builder, 'Bet', red, x - w * 0.195, v, z + 0.037, w * 0.265, k * h);
    placeLettering(builder, 'Boom', mustard, x + w * 0.142, v, z + 0.038, w * 0.401, k * h);

    if (detail) {
        placeLettering(
            builder,
            'Букмекерский клуб',
            cream,
            x,
            y - 0.243 * h,
            z + 0.038,
            w * 0.881,
            0.344 * h,
        );

        builder.panel(
            builder.letters('24/7'),
            cream,
            x + w * 0.394,
            y + h * 0.196,
            z + 0.033,
            w * 0.092,
            0.169 * h,
        );
    }
};

const buildFront = (builder, w, base, angle) => {
    const {metal, box, matte, light, level, lamp} = builder;
    box(metal, coffee, -1.584, 4.264, 0.183, w - 3.119, 0.858, 0.483);
    buildRubbleFacing(builder, 13.587, 0.153, 3.226, 4.828);
    buildClubPanel(builder, 13.621, 5.179, 0.513, 3.308, 0.965, true);
    placeLettering(builder, 'Ломбард', mustard, 13.569, 4.278, 0.227, 2.966, 0.613);

    for (let i = 0; i < 8; i++) {
        box(metal, blue, 12.148 + i * 0.421, 5.869, 0.163, 0.279, 0.546, 0.362);
    }

    // the shop windows and stairwell project in front of the former stone facade
    box(metal, 0x78_73_68, 3.654, 3.176, 1.392, 22.656, 0.106, 2.763);
    box(metal, wood, 3.642, 2.914, 2.809, 22.632, 0.554, 0.216);
    box(matte, coffee, -4.519, 1.254, 1.338, 6.212, 2.942, 2.491);
    box(matte, coffee, 8.454, 1.236, 1.327, 12.951, 2.967, 2.517);

    for (const x of [-7.628, -3.138, -1.272, 1.978, 4.954, 8.804, 14.864]) {
        box(metal, wood, x, 1.18, 2.716, 0.146, 2.888, 0.207);
    }

    buildPharmacy(builder, base);
    buildFlowerStand(builder, base);
    buildDiscountEntrance(builder, angle);
    buildBakery(builder, base);

    for (const x of [-6.592, 5.876, 9.451, 11.653]) {
        buildCondenser(builder, x, 3.619, 0.273);
    }

    level(151);

    for (let i = 0; i < 16; i++) {
        box(lamp, light(0xff_ed_c9), -6.948 + i * 1.387, 2.632, 2.814, 0.113, 0.039, 0.121);
    }

    for (let i = -6; i < 7; i++) {
        box(metal, iron, -1.296 + i * 2.114, 4.257, 0.432, 0.017, 0.858, 0.023);
    }

    level();
};

const buildWesternEnd = (builder, w, base) => {
    const {box, metal, matte, pose} = builder;
    buildRubbleFacing(builder, -5.641, 0.211, 3.311, 4.914);
    buildClubPanel(builder, -5.766, 5.179, 0.283, 3.428, 0.964, true);
    box(matte, blue, -2.682, 2.019, 0.12, 2.752, 4.286, 0.233);
    box(matte, grey, 1.508, 2.107, 0.125, 5.473, 4.41, 0.235);
    box(metal, 0x97_95_91, 1.566, 4.652, 0.274, w - 3.132, 1.368, 0.409);
    box(metal, blue, -2.549, 4.652, 0.303, 3.271, 1.371, 0.434);

    for (let i = 0; i < 32; i++) {
        const x = -7.134 + 0.459 * i;
        const y = x < -4.148 ? 5.872 : 5.462;
        box(metal, x < -0.872 ? blue : 0x97_95_91, x, y, 0.296, 0.261, 0.516, 0.437);
    }

    buildRubbleFacing(builder, 2.436, 0.367, 1.742, 3.725);

    buildShopBay(builder, -0.647, 0.325, 2.462, base + 0.691, 2.494, {
        frame: iron,
        n: 2,
        door: 0,
        leaves: 2,
        id: 6,
    });

    buildShopSteps(builder, -0.644, 0.276, 2.893, 0.695, base, 0x57_57_59, true);
    box(metal, iron, -0.659, 3.412, 0.97, 3.487, 0.509, 1.947);
    buildClubPanel(builder, -0.659, 3.451, 2.006, 3.482, 0.503, false);

    pose(-2.39, 3.45, 0.963, PI * 0.5, () =>
        buildClubPanel(builder, 0, 0, 0.104, 1.935, 0.503, false),
    );

    buildShutter(builder, 5.939, 0.267, 1.778, base + 0.089, 2.59, grey, true);
};

const buildChimneys = builder => {
    const {box, metal, brick, rod} = builder;

    for (const x of [-6.872, -1.643]) {
        box(brick, 0xbb_6a_3e, x, 5.607, -4.401, 0.618, 2.327, 0.747);
        box(metal, iron, x, 6.783, -4.401, 0.733, 0.112, 0.855);
        box(metal, iron, x, 7.051, -4.401, 0.89, 0.131, 0.947);

        for (const s of [-1, 1]) {
            box(metal, coffee, x + s * 0.231, 6.916, -4.401, 0.067, 0.291, 0.092);
        }
    }

    for (const [x, r] of [
        [3.458, 0.463],
        [4.438, 0.367],
        [5.314, 0.325],
    ]) {
        box(metal, grey, x, 4.856, -5.476, 0.048, 0.734, 0.038);
        builder.orb(metal, 0xd3_c8_b0, x, 4.851, -5.528, r, r, 0.097, 13);
        rod(metal, grey, [x, 4.635, -5.551], [x, 4.832, -5.864], 0.032);
        box(metal, coffee, x, 4.832, -5.832, 0.096, 0.121, 0.169);
    }
};

export const buildStationArcade = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, base, angle) => {
            if (i === 2) {
                buildFront(builder, w, base, angle);
            } else if (i === 1) {
                buildWesternEnd(builder, w, base);
            } else if (i === 3) {
                buildCladdingSheets(builder, coffee, 0, 0.224, w, 3.749, 0.898, 1.893);
                builder.box(builder.metal, coffee, 3.412, 3.143, 1.223, 7.269, 0.649, 2.498);

                for (const x of [0.062, 6.575]) {
                    builder.box(builder.metal, iron, x, 1.273, 2.273, 0.087, 3.129, 0.083);
                }

                buildShopBay(builder, 2.937, 0.167, 3.944, base + 0.113, 2.511, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    id: 7,
                    frame: coffee,
                });

                buildRainPipe(builder, -6.707, 3.685, 0.187, base + 0.084);
            } else {
                buildCladdingSheets(builder, coffee, 0, 0.191, w, 3.745, 0.915, 1.841);
                buildRainPipe(builder, w * 0.5 - 0.382, 3.763, 0.267, base + 0.112);
                buildRainPipe(builder, -w * 0.5 + 0.392, 3.766, 0.266, base + 0.116);
            }
        },
        0xae_a1_8d,
        coffee,
        4.516,
    );

    buildChimneys(builder);
};
