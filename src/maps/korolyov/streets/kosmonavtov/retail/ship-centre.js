import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildFascia,
    buildCurvedLabel,
    buildSteelRail,
    createLetterAtlas,
    buildMallWall,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {
    buildEntryLights,
    buildCladding,
    buildAirConditioner,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildGardenTable, buildFlowerPot} from '../../../../../city/shops/summer-terrace.js';

import {shipCentreFrontage} from './ship-centre-plan.js';

const {PI} = Math;
const half = PI * 0.5;
const top = 13.827;
const steel = 0x9c_a5_a5;
const alum = 0xd4_d8_da;
const grey = 0x9c_a1_a5;
const tin = 0xe7_e5_dd;
const white = 0xf9_f7_f1;
const dark = 0x30_31_34;
const red = 0xd3_33_2b;
const navy = 0x0d_48_93;
const blue = 0x0e_58_ae;
const brick = 0x9f_44_32;
const moss = 0x17_51_38;
const marble = 0x94_90_8e;
const glass = 0x24_45_57;
const tobacco = 0x4e_37_2e;
const {curve, pose} = shipCentreFrontage;

const labels = [
    ['ВЫХОД ЕСТЬ', '9aad53', '1d5624', 'БАНКРОТСТВО ФИЗИЧЕСКИХ ЛИЦ'],
    ['СОЛИС-Н', 'ebebdf', '705887', 'СТУДИЯ НЕДВИЖИМОСТИ'],
    ['САНПЛАН', 'edeeea', '61584f', 'ТУРИСТИЧЕСКОЕ АГЕНТСТВО'],
    ['DNS', 'eee1c2', 'f36016'],
    ['ГИПЕР', 'ca2068', 'fffeff'],
    ['ЦИФРОВАЯ И БЫТОВАЯ ТЕХНИКА', 'eee1c2', 'e9671a'],
    ['РЫБНЫЙ', 'e6e5e3', '1d5e9f'],
    ['КЛИНИКА', 'e6e5e3', '322626', 'ЗДОРОВЬЕ'],
    ['МЯСО', 'e6e5e3', 'ae2e23'],
    ['ФЕРМЕРСКИЙ ПАССАЖ', 'e6e5e3', 'be3129'],
    ['НЕЗАВИСИМАЯ', '4d5458', 'efece8', 'ОЦЕНКА'],
    ['БАНКРОТСТВО', 'e7e1d9', '1a5835'],
    ['РЕМОНТ', '383a3f', 'e2e0d9', 'ТЕЛЕФОНОВ'],
    ['КОСМЕТОЛОГИЯ', 'cb6ba1', 'ffffff'],
    ['СОЛЯРИЙ', 'f4ce1e', '463930'],
    ['АВТОШКОЛА', 'e4c741', 'c53525', 'СВОЙ АВТОДРОМ     ПОДАРОЧНЫЕ СЕРТИФИКАТЫ'],
    ['ЯПОНСКАЯ КУХНЯ', '46362e', 'f0756a'],
    ['SHAMROCK', '24502b', 'ebcd7e', 'IRISH PUB', 'bold 83px Georgia'],
    ['Альфа Банк', 'e6ebf0', 'db1d24'],
    ['ЦВЕТЫ', '331f22', 'ffe5de'],
];

const porthole = (builder, x, y, z, r) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.drum(builder.metal, 0x59_63_73, 0, 0, 0, r, 0.119, r, 24);
            builder.drum(builder.metal, white, 0, 0.074, 0, r * 0.943, 0.043, r * 0.943, 24);
            builder.drum(builder.glass, glass, 0, 0.114, 0, r * 0.89, 0.065, r * 0.89, 24);
        },
        1,
        half,
    );

    builder.box(builder.metal, grey, x, y, z + 0.155, 0.047, 1.774 * r, 0.054);
    builder.box(builder.metal, grey, x, y - 0.114, z + 0.154, 1.737 * r, 0.047, 0.054);
};

const pub = (builder, show) => {
    const first = curve(0, 8.981, 0.112);
    buildFascia(builder, first, 4.627, 1.11, tobacco, 0.156);
    const localPub = createLetterAtlas(builder, 'irish-lettering', 'ИРЛАНДСКИЙ ПАБ');

    buildCurvedLabel(
        builder,
        curve(1.047, 7.674, 0.257),
        4.664,
        0.657,
        localPub,
        builder.light(0xff_9d_64),
    );

    pose(builder, 8.133, 0.203, () => show(17, 0, 4.686, 0.047, 1.423, 0.682));

    pose(builder, 1.116, 0.351, () => {
        for (const a of [-half, 0, half]) {
            builder.orb(
                builder.lamp,
                builder.light(0x10_83_46),
                Math.sin(a) * 0.247,
                4.647 + Math.cos(a) * 0.269,
                0.051,
                0.23,
                0.232,
                0.082,
                14,
            );
        }

        builder.box(builder.metal, 0xc3_a0_5c, 0, 4.428, 0.034, 0.1, 0.547, 0.084, 0, 0, -0.394);
    });

    // the terrace is tucked into the pointed end, underneath the upper floor
    pose(builder, 4.687, -1.172, () => {
        const {box, metal, matte} = builder;
        box(matte, marble, 0, 0.244, 0.315, 8.973, 1.189, 2.411);
        box(matte, navy, 0, 3.966, 0.238, 8.983, 0.162, 2.448);
        box(matte, navy, 0, 2.396, -0.872, 8.986, 3.307, 0.223);

        for (const x of [-4.112, 3.916]) {
            box(metal, blue, x, 2.198, 1.188, 0.753, 4.181, 0.774);
        }

        buildShopBay(builder, 1.124, -0.721, 5.345, 0.859, 2.846, {
            n: 5,
            id: 0,
            door: 2,
            frame: navy,
        });

        for (let i = 0; i < 5; i++) {
            box(
                builder.lamp,
                builder.light(0xff_e6_b5),
                -2.944 + i * 1.471,
                3.831,
                0.651,
                0.151,
                0.044,
                0.154,
            );
        }

        for (const x of [-2.397, 2.348]) {
            buildGardenTable(builder, x, 0.316, 0.847, {
                at: half,
                oval: true,
                tone: dark,
                seat: tobacco,
            });

            buildFlowerPot(builder, x, 1.327, 0.847, 0, 2.493, moss);
        }

        buildStoop(builder, 0, 1.399, 2.545, 0.837, 6, 0.144, 0.423, true);

        for (const s of [-1, 1]) {
            buildFlowerPot(builder, s * 2.813, 1.925, 0.013, 0, 2.871, 0x55_38_32);
        }
    });
};

const sushi = builder => {
    const strip = curve(8.539, 41.597, 0, 22);
    buildGlassRibbon(builder, strip, 1.096, 4.093, {n: 22, rows: 2, split: false, seed: 0.379});
    buildFascia(builder, strip, 0.328, 1.537, marble, 0.214, builder.matte);
    buildFascia(builder, strip, 1.147, 0.357, blue, 0.283);
    buildFascia(builder, strip, 4.689, 1.038, tobacco, 0.241);
    buildFascia(builder, strip, 5.214, 0.063, alum, 0.312);
    const name = createLetterAtlas(builder, 'sushi-name', 'Якитория', 'bold 125px Arial');

    buildCurvedLabel(
        builder,
        curve(11.378, 16.037, 0.234),
        4.707,
        0.777,
        name,
        builder.light(white),
    );

    pose(builder, 16.722, 0.174, () => {
        builder.orb(
            builder.lamp,
            builder.light(0xd5_21_23),
            0,
            4.694,
            0.095,
            0.412,
            0.398,
            0.129,
            20,
        );

        builder.panel(builder.letters('╱'), builder.light(white), 0, 4.699, 0.235, 0.477, 0.561);
    });

    pose(builder, 25.137, 0.202, () =>
        buildChannelLetters(
            builder,
            'ИРЛАНДСКИЙ ПАБ',
            0,
            10.43,
            0.16,
            8.611,
            0.485,
            0xd6_6a_35,
            tobacco,
            0.124,
        ),
    );

    const line = createLetterAtlas(builder, 'sushi-kitchen', 'ЯПОНСКАЯ КУХНЯ');

    buildCurvedLabel(
        builder,
        curve(31.912, 38.633, 0.282),
        4.668,
        0.524,
        line,
        builder.light(0xe3_54_3f),
    );

    pose(builder, 38.449, 0.223, () => {
        builder.box(builder.metal, blue, 0, 2.447, -0.192, 7.061, 3.497, 0.561);

        buildShopBay(builder, 1.772, 0.146, 2.916, 0.878, 2.939, {
            n: 3,
            door: 1,
            id: 0,
            frame: alum,
        });

        builder.box(builder.metal, dark, -1.711, 2.369, 0.182, 2.974, 2.093, 0.216);

        const menu = builder.graphic('fish-rice', 508, 381, ctx => {
            ctx.fillStyle = '#2e3031';
            ctx.fillRect(0, 0, 508, 381);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fbf6ea';
            ctx.font = 'bold 45px Arial';
            ctx.fillText('Якитория', 246, 58);

            for (let j = 0; j < 2; j++) {
                for (let i = 0; i < 3; i++) {
                    ctx.fillStyle = '#9d9a8d';
                    ctx.beginPath();
                    ctx.ellipse(59 + i * 79 + j * 242, 228, 39, 33, -0.218, 0, 2 * PI);
                    ctx.fill();
                    ctx.fillStyle = j ? '#bf372b' : '#f9eee1';
                    ctx.beginPath();
                    ctx.ellipse(63 + i * 79 + j * 242, 201, 41, 33, -0.218, 0, 2 * PI);
                    ctx.fill();
                    ctx.fillStyle = i === 1 ? '#e98b5f' : '#9f5128';
                    ctx.beginPath();
                    ctx.ellipse(65 + i * 79 + j * 242, 197, 21, 17, -0.218, 0, 2 * PI);
                    ctx.fill();
                }
            }

            ctx.fillStyle = '#ffe9e2';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('ОБЕДЫ     •     СУШИ     •     РОЛЛЫ', 254, 336);
        });

        builder.panel(menu, builder.light(white), -1.724, 2.378, 0.316, 2.778, 1.923);
    });
};

const ash = 0x5b_57_57,
    iron = 0x33_37_43,
    silver = 0xbb_bd_bf;

const entry = (builder, show) => {
    const {box, metal, matte} = builder;

    pose(builder, 56.096, 0.006, () => {
        box(matte, navy, 0, 2.318, -0.218, 30.331, 5.742, 0.463);

        for (const x of [-15.079, -7.792, -0.289, 7.193, 14.622]) {
            box(metal, brick, x, 2.494, 0.312, 0.654, 4.918, 0.827);
            box(metal, red, x, 4.568, 0.498, 0.659, 0.864, 1.183, 0, 0.513);
        }

        buildShopBay(builder, -4.132, 0.081, 4.92, 0.882, 2.214, {
            n: 4,
            door: 1,
            leaves: 2,
            id: 16,
            frame: grey,
        });

        for (const x of [-11.291, 3.456, 10.919]) {
            box(metal, 0x24_4c_8a, x, 2.051, 0.065, 6.78, 4.128, 0.117);

            for (const y of [0.64, 1.793, 2.946]) {
                box(metal, 0x1d_37_67, x, y, 0.137, 6.792, 0.027, 0.024);
            }
        }

        box(metal, 0xd7_d4_c5, -4.132, 3.616, 0.259, 4.241, 0.936, 0.224);

        for (let i = 0; i < 3; i++) {
            const y = 3.901 - i * 0.281;
            builder.panel(builder.letters(String(3 - i)), red, -5.936, y, 0.384, 0.16, 0.228);

            for (let j = 0; j < 3; j++) {
                const x = -5.687 + 1.148 * j;
                box(metal, j === i ? red : iron, x + 0.09, y, 0.387, 0.172, 0.133, 0.024);

                for (let k = 0; k < 2; k++) {
                    box(
                        metal,
                        grey,
                        x + 0.491,
                        y + 0.042 - k * 0.085,
                        0.386,
                        0.523 - k * 0.06,
                        0.035,
                        0.018,
                    );
                }
            }
        }

        for (let j = 0; j < 6; j++) {
            const z = 1.179 + j * 0.314;
            const y = 0.771 - j * 0.149;
            box(builder.concrete, marble, -5.433, y - 0.116, z, 27.054, 0.341, 0.396);
            box(metal, 0xb3_b6_b1, -5.433, y + 0.056, z + 0.164, 27.034, 0.044, 0.045);
        }

        box(builder.concrete, marble, -5.433, 0.321, 0.514, 27.068, 1.111, 1.139);

        for (const x of [-18.79, -13.968, -7.941, -0.15, 7.197]) {
            buildSteelRail(builder, x, 1.172, x, 2.971, 0.903, -0.014);
            box(metal, red, x, 0.778, 1.266, 0.106, 0.64, 0.111);
        }

        for (const [u, i] of [
            [-2.973, 6],
            [1.713, 8],
        ]) {
            show(i, u, 4.671, 1.216, i === 8 ? 3.622 : 4.942, 0.844);
        }

        buildChannelLetters(
            builder,
            'АПТЕКА',
            -11.132,
            4.741,
            1.119,
            5.589,
            0.626,
            white,
            iron,
            0.13,
        );

        for (const s of [-1, 1]) {
            box(
                builder.lamp,
                builder.light(0x00_94_4e),
                -6.718,
                4.712,
                1.146 + s * 0.011,
                s > 0 ? 0.711 : 0.214,
                s > 0 ? 0.219 : 0.732,
                0.074,
            );
        }

        buildChannelLetters(builder, 'ристоль', 7.57, 4.557, 1.098, 4.729, 0.71, red, iron, 0.126);

        builder.orb(metal, 0xf6_f2_ea, 4.585, 4.67, 1.134, 0.562, 0.562, 0.125, 14);
        builder.panel(builder.letters('Б'), red, 4.585, 4.668, 1.28, 1.104, 0.842);
        builder.panel(builder.letters('АЛКОМАРКЕТ У ДОМА'), red, 7.518, 5.038, 1.235, 4.599, 0.169);

        box(metal, 0xff_cf_1b, 10.044, 1.163, 1.831, 2.047, 2.301, 1.387);
        box(metal, 0xa2_2e_21, 10.044, 2.761, 1.856, 2.402, 0.118, 1.779);
        builder.panel(builder.letters('ГОРЯЧАЯ'), red, 10.044, 0.705, 2.548, 1.638, 0.234);
        builder.panel(builder.letters('КУКУРУЗА'), red, 10.044, 0.262, 2.549, 1.685, 0.242);

        for (const s of [-1, 1]) {
            builder.pose(10.044 + s * 1.034, 0, 1.831, (-s * PI) / 2, () => {
                builder.panel(builder.letters('КВАС'), red, 0, 2.479, 0.113, 1.387, 0.381);
                builder.orb(matte, 0xe5_8f_13, 0, 1.332, 0.033, 0.255, 0.524, 0.043, 9);

                for (const t of [-1, 1]) {
                    box(
                        matte,
                        0x68_8a_35,
                        t * 0.221,
                        1.077,
                        0.106,
                        0.196,
                        0.688,
                        0.058,
                        0,
                        0,
                        -0.502 * t,
                    );
                }
            });
        }

        buildShutter(builder, 10.065, 2.523, 1.861, 0.899, 1.346, 0xe9_e5_d7, true);
        box(metal, 0xec_a1_1c, 10.044, 2.417, 1.904, 2.254, 0.602, 1.567);

        buildChannelLetters(
            builder,
            'КВАС',
            10.044,
            2.472,
            2.729,
            1.712,
            0.384,
            0x9e_21_1c,
            0x66_1e_10,
            0.065,
        );

        box(metal, 0xe6_e1_d5, -0.228, 4.751, 0.426, 29.851, 1.066, 1.184);
        box(metal, 0xf2_ee_e6, 0, 5.994, 0.276, 31.483, 1.428, 0.974);

        buildChannelLetters(
            builder,
            'ФЕРМЕРСКИЙ ПАССАЖ',
            -0.289,
            6.077,
            0.823,
            23.811,
            0.994,
            0x30_93_35,
            0x40_64_36,
            0.198,
        );

        box(metal, 0xe2_d6_ad, -0.102, 7.73, 0.226, 30.639, 1.938, 0.692);
        const dns = createLetterAtlas(builder, 'digital-shop', 'DNS', '900 129px Arial');
        builder.panel(dns, 0x73_2f_18, -8.843, 7.592, 0.672, 9.273, 1.513);
        builder.panel(dns, builder.light(0xfa_64_08), -8.877, 7.643, 0.775, 9.273, 1.521);
        show(4, -1.441, 7.687, 0.753, 5.522, 1.434);
        show(5, 7.543, 7.722, 0.752, 12.266, 1.479);

        for (let i = 0; i < 3; i++) {
            show(i, -10.067 + 10.111 * i, 12.641, 0.493, 9.733, 1.427);
        }

        buildEntryLights(builder, -3.531, 4.133, 0.714, 21.056, 8);
        box(metal, 0xef_e7_d4, 15.868, 7.193, 0.365, 2.666, 14.886, 0.822);

        for (let j = 0; j < 5; j++) {
            show(10 + j, 15.874, 12.478 - j * 1.517, 0.932, 2.269, 1.312);
        }

        buildChannelLetters(
            builder,
            'А',
            15.813,
            13.844,
            0.941,
            1.298,
            0.908,
            red,
            0x7d_30_29,
            0.138,
        );

        box(metal, red, 15.852, 13.212, 0.984, 1.413, 0.152, 0.135);
    });
};

const bank = (builder, show) => {
    const {box, metal, matte} = builder;

    // a lower rounded blue wing below the tower, part of the end is a covered walk
    const lip = [
        [-22.719, -14.989],
        [-25.821, -17.895],
        [-29.071, -20.264],
        [-32.268, -21.236],
        [-34.543, -21.309],
        [-36.46, -20.201],
        [-37.181, -18.427],
        [-37.391, -15.638],
        [-37.402, -9.173],
    ];

    buildGlassRoof(builder, lip, 8.82, 4.27, blue, grey);

    for (const y of [5.883, 7.297, 8.771]) {
        buildFascia(builder, lip, y, 0.062, navy, 0.241);
    }

    box(metal, blue, -35.692, 2.38, -19.046, 1.016, 4.541, 1.047);

    shipCentreFrontage.pose(builder, 78.723, -0.88, () => {
        box(matte, grey, 0, 2.18, -0.529, 11.376, 4.789, 1.238);

        buildShopBay(builder, -0.227, 0.133, 10.479, 0.786, 3.257, {
            id: 5,
            n: 8,
            door: 2,
            leaves: 2,
            frame: silver,
        });

        for (const x of [-5.47, 0.687, 5.434]) {
            box(metal, alum, x, 2.507, 0.179, 0.935, 4.091, 0.687);
        }

        box(builder.concrete, marble, -1.482, 0.178, 0.527, 8.031, 1.182, 1.411);
        buildStoop(builder, -3.863, 1.107, 3.137, 0.782, 5, 0.149, 0.246, true);
        box(builder.concrete, marble, 2.313, 0.186, 1.512, 8.266, 0.404, 1.584, 0, 0, -0.093);

        for (const z of [0.77, 2.277]) {
            buildSteelRail(builder, -1.762, z, 6.415, z, 0.794, 0.028);
        }

        addAddressPlate(builder, 'проспект Космонавтов', '27Б', 4.695, 3.147, 0.549);
        buildEntryLights(builder, -0.271, 4.127, 0.967, 9.713, 4);
    });

    buildMallWall(builder, lip[0], lip[2], w => {
        const tint = builder.graphic(
            'red-bank',
            968,
            168,
            ctx => {
                ctx.font = '900 131px Arial';
                ctx.fillStyle = '#ff331e';
                ctx.textAlign = 'center';
                ctx.fillText('Альфа Банк', 484, 126, 934);
            },
            true,
        );

        builder.panel(tint, builder.light(white), 0.153, 6.567, 0.567, w * 0.869, 1.53);
    });

    buildMallWall(builder, lip[2], lip[5], w => show(15, 0.249, 6.89, 1.323, w - 0.747, 2.691));

    shipCentreFrontage.pose(builder, 69.495, 2.299, () => {
        box(matte, 0xf4_dd_af, 0, 1.537, 0, 2.441, 3.282, 2.141);
        buildShutter(builder, 0, 1.079, 2.086, 0.034, 2.558, ash, true);
        box(matte, 0x38_2e_27, 0, 2.944, 0, 2.568, 0.609, 2.38);

        buildChannelLetters(
            builder,
            'МЁД',
            0,
            2.947,
            1.224,
            1.859,
            0.381,
            0xff_cb_43,
            tobacco,
            0.066,
        );
    });
};

const salon = builder => {
    const from = curve(0, 43.63, 0, 27);

    const slab = (a, b, y, h, c, depth = 0.217) =>
        buildFascia(builder, curve(a, b, 0.054), y, h, c, depth);

    slab(0, 43.693, 9.527, 8.692, alum);

    for (const y of [6.537, 7.811, 9.106, 10.471, 11.833, 13.114]) {
        slab(0, 43.6, y, 0.017, grey, 0.26);
    }

    builder.level(379);

    for (let i = 0; i < 27; i++) {
        pose(builder, (43.63 * i) / 27, 0.186, () =>
            builder.box(builder.metal, grey, 0, 9.568, 0, 0.017, 8.523, 0.043),
        );
    }

    builder.level();

    for (const [a, b] of [
        [0, 18.127],
        [18.073, 43.631],
    ]) {
        const len = b - a;

        if (a) {
            slab(a, b, 5.944, 1.343, blue, 0.291);
            slab(a, b, 7.173, 1.174, red, 0.291);

            for (let j = 0; j < 6; j++) {
                const d = a + ((j + 0.53) * len) / 6;

                buildGlassRibbon(builder, curve(d - 1.024, d + 1.024, 0.236), 5.295, 7.773, {
                    n: 1,
                    rows: 1,
                    split: false,
                    seed: 0.36 + j * 0.021,
                });
            }
        } else {
            buildGlassRibbon(builder, curve(a, b, 0.219), 5.287, 7.773, {
                n: 12,
                rows: 2,
                split: false,
                seed: 0.917,
            });

            buildGlassRibbon(builder, curve(a, b, 0.216), 9.253, 12.068, {
                n: 12,
                rows: 2,
                split: false,
                seed: 0.181,
            });
        }
    }

    for (const d of [33.508, 43.755, 50.31, 56.857, 63.881, 69.343]) {
        pose(builder, d, 0.213, () => porthole(builder, 0, 10.361, 0, 0.878));
    }

    slab(0, 43.593, 13.368, 0.83, white, 1.37);
    const start = [1.36, 0.81];
    const end = [-22.703, -14.75];

    buildMallWall(builder, start, end, w => {
        buildCladding(builder, 0, 0.028, w, 5.261, top, alum, 1.268, 0.963, steel);
        builder.box(builder.metal, tin, 0, 13.62, 0.128, w, 0.412, 0.398);
    });

    for (const [a, b] of [
        [0, 43.628],
        [43.627, 72.349],
    ]) {
        for (const z of [-0.35, 0.612]) {
            buildFascia(builder, curve(a, b, z), 14.434, 0.066, dark, 0.094);
        }

        for (let i = a; i <= b; i += 1.622) {
            pose(builder, i, 0, () => {
                builder.rod(builder.metal, dark, [0, 13.791, -0.212], [0, 14.475, 0.602], 0.038);
                builder.box(builder.metal, dark, 0, 14.423, 0.138, 0.047, 0.049, 1.045);
            });
        }
    }

    const ridge = [
        ...from,
        [-22.776, -14.801],
        [-24.624, -9.885],
        [-37.519, -9.029],
        [-37.51, 23.707],
    ];

    buildGlassRoof(builder, ridge, top, 0.131, alum, 0x74_77_78);
};

const service = builder => {
    const {box, matte, metal} = builder;

    buildMallWall(builder, [-37.52, -9.023], [-37.52, 23.68], w => {
        buildCladding(builder, 0, 0.099, w, -0.542, 5.778, navy, 1.871, 1.277, navy);
        buildCladding(builder, 0, 0.131, w, 5.781, 13.766, alum, 1.689, 1.169, grey);

        for (let i = 0; i < 4; i++) {
            buildShutter(builder, 9.355 - 5.828 * i, 0.201, 4.574, 0.172, 3.616, 0x55_43_40, true);

            buildGlassRibbon(
                builder,
                [
                    [8.261 - 5.828 * i, 0.186],
                    [10.124 - 5.828 * i, 0.186],
                ],
                7.947,
                9.062,
                {n: 2, rows: 1, split: false, seed: 0.131 * i},
            );
        }

        buildShopBay(builder, 13.497, 0.216, 3.954, 0.579, 2.674, {
            n: 3,
            id: 1,
            door: 1,
            frame: grey,
        });

        buildStoop(builder, 13.491, 0.316, 3.471, 0.561, 4);

        buildGlassRibbon(
            builder,
            [
                [13.198, 0.209],
                [16.011, 0.209],
            ],
            6.117,
            13.589,
            {n: 2, rows: 5, split: false, seed: 0.572},
        );
    });

    buildMallWall(builder, [-37.504, 23.705], [37.514, 23.705], w => {
        const back = w - 5.731;
        box(matte, marble, -2.841, 0.227, -0.066, back, 0.985, 0.381);
        buildCladding(builder, -2.841, 0.034, back, 0.659, 5.342, navy, 1.337, 1.11, 0x11_46_8c);
        buildCladding(builder, 0, 0.121, w, 5.318, 13.764, alum, 1.274, 0.917, grey);
        box(metal, blue, 15.616, 5.966, 0.193, 43.71, 1.163, 0.194);
        box(metal, red, 15.616, 7.162, 0.184, 43.71, 1.201, 0.186);

        buildGlassRibbon(
            builder,
            [
                [16.046, 0.237],
                [36.931, 0.237],
            ],
            10.573,
            12.823,
            {n: 18, rows: 2, split: false, seed: 0.213},
        );

        buildGlassRibbon(
            builder,
            [
                [31.072, 0.246],
                [37.115, 0.246],
            ],
            5.562,
            8.963,
            {n: 4, rows: 2, split: false, seed: 0.237},
        );

        for (let i = 0; i < 7; i++) {
            const a = i * 5.313 - 33.671;

            buildGlassRibbon(
                builder,
                [
                    [a, 0.221],
                    [a + 1.982, 0.221],
                ],
                6.838,
                7.946,
                {n: 2, rows: 1, split: false, seed: 0.591},
            );

            buildGlassRibbon(
                builder,
                [
                    [a, 0.105],
                    [a + 1.738, 0.105],
                ],
                2.667,
                3.726,
                {n: 2, rows: 1, split: false, seed: 0.633},
            );
        }

        for (const x of [-34.161, -31.929, -30.871, -26.441]) {
            buildAirConditioner(builder, x, 4.191, 0.12);
        }

        box(matte, marble, -16.418, 0.609, 0.933, 15.273, 1.471, 1.976);
        box(metal, alum, -16.423, 4.489, 1.023, 15.431, 0.233, 2.161);
        buildShutter(builder, -16.782, 0.149, 4.991, 1.293, 2.949, grey, true);

        for (const y of [8.721, 10.634]) {
            porthole(builder, 11.461, y, 0.247, 0.689);
        }
    });

    buildMallWall(builder, [-22.736, -14.787], [-24.625, -9.885], w =>
        buildCladding(builder, 0, 0.134, w, 8.76, 13.764, tin),
    );

    buildMallWall(builder, [-24.625, -9.885], [-37.52, -9.025], w =>
        buildCladding(builder, 0, 0.128, w, 8.76, 13.764, tin),
    );

    for (const [x, z, r] of [
        [-13, 12, 0.413],
        [1, 14, 0.627],
        [-26, 4, 0.083],
    ]) {
        builder.pose(x, top, z, r, () => {
            box(metal, grey, 0, 0.595, 0, 5.627, 1.387, 2.397);

            for (const s of [-1, 0, 1]) {
                builder.drum(metal, ash, s * 1.691, 1.287, 0, 0.649, 0.127, 0.657, 17);
                builder.drum(metal, dark, s * 1.691, 1.371, 0, 0.564, 0.056, 0.568, 16);
            }
        });
    }
};

export const buildShipCentre = builder => {
    const show = buildStoreStrips(builder, 'ship-front', labels);
    salon(builder);
    pub(builder, show);
    sushi(builder);
    entry(builder, show);
    bank(builder, show);
    service(builder);
};
