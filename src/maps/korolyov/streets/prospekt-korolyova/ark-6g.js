import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGlassCove,
    buildGlassRibbon,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCloverSign, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {burgerDisc, buildBurgerSign} from '../../../../city/shops/fast-food.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math;
const pearl = 0xf5_eb_d8;
const white = 0xe8_ec_ed;
const blue = 0x20_39_51;
const denim = 0x59_75_99;
const tile = 0xff_e6_c6;
const steel = 0x9c_a5_a5;
const base = 0.549;
const top = 3.878;
const rim = 6.874;
const height = 9.338;

const bands = [
    [-87.91, -29.686],
    [-17.724, 32.594],
    [43.466, 79.726],
];

const pillars = [
    [-23.699, 11.937],
    [38.029, 10.917],
];

// sixteen metres of blue script over the centre of the arcade
const script = builder => {
    const type = builder.graphic(
        'ark-name',
        1400,
        304,
        (ctx, w, h) => {
            ctx.scale(w / 814, h / 187);
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.lineWidth = 18;
            ctx.strokeStyle = '#ffffff';

            const stroke = (x, y, path) => {
                ctx.beginPath();
                ctx.moveTo(x, y);

                for (const row of path) {
                    ctx.bezierCurveTo(...row);
                }

                ctx.stroke();
            };

            stroke(13, 111, [
                [77, 101, 77, 159, 153, 139],
                [198, 126, 207, 52, 244, 28],
                [224, 34, 205, 16, 168, 34],
            ]);

            stroke(318, 31, [
                [282, 24, 277, 91, 220, 86],
                [213, 86, 199, 80, 209, 75],
                [238, 61, 237, 157, 273, 151],
                [294, 149, 299, 137, 311, 128],
            ]);

            stroke(342, 98, [
                [292, 97, 283, 162, 326, 154],
                [380, 147, 375, 100, 341, 98],
                [364, 103, 386, 114, 399, 105],
            ]);

            stroke(400, 110, [
                [440, 92, 481, 34, 454, 35],
                [427, 35, 366, 150, 392, 157],
                [417, 165, 453, 104, 436, 105],
                [421, 104, 409, 132, 456, 117],
                [461, 115, 465, 108, 473, 103],
            ]);

            stroke(475, 103, [
                [486, 120, 501, 103, 521, 103],
                [502, 111, 462, 159, 488, 157],
                [500, 156, 520, 142, 540, 125],
                [577, 67, 619, 109, 586, 124],
                [569, 133, 547, 133, 546, 124],
                [527, 167, 586, 165, 614, 141],
                [636, 127, 640, 104, 660, 104],
                [689, 104, 626, 156, 658, 156],
                [677, 155, 687, 136, 709, 135],
                [738, 134, 765, 157, 801, 134],
            ]);

            ctx.lineWidth = 6;

            stroke(17, 114, [
                [74, 89, 82, 150, 149, 137],
                [188, 130, 206, 46, 242, 28],
            ]);
        },
        true,
    );

    builder.panel(type, 0x15_1c_35, 0.023, 8.071, 2.911, 16.293, 2.861);
    builder.panel(type, 0x1e_44_be, -0.043, 8.138, 2.969, 16.292, 2.861);
};

const wrapSign = (builder, text, x, y, z, w, h, color, spacing = 0) => {
    const plate = builder.graphic(
        `spread-${text}`,
        Math.max(282, 64 * text.length),
        102,
        (ctx, width) => {
            ctx.font = '900 86px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fffcf9';
            const s = width / text.length;

            [...text].forEach((letter, i) =>
                ctx.fillText(letter, (i + 0.5) * s, 56, s * (1 - spacing)),
            );
        },
        true,
    );

    builder.panel(plate, 0x31_34_3b, x + 0.027, y - 0.048, z - 0.047, w, h);
    builder.panel(plate, builder.light(color, 0.782), x, y, z, w, h);
};

const georgia = (builder, x, y, z, w) => {
    const logo = builder.graphic(
        'georgia-restaurant',
        984,
        271,
        (ctx, wi) => {
            ctx.translate(wi * 0.5, 0);
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.textAlign = 'center';

            for (const border of [true, false]) {
                ctx.strokeStyle = border ? '#332927' : '#fff3e1';
                ctx.lineWidth = border ? 33 : 10;
                ctx.beginPath();

                for (let j = 0; j < 4; j++) {
                    const a = -163 + j * 86;
                    ctx.moveTo(a, 78);
                    ctx.bezierCurveTo(a - 3, 35, a + 74, 13, a + 80, 74);
                    ctx.moveTo(a + 17, 19);
                    ctx.arc(a + 5, 19, 12, 0, 2 * PI);
                }

                ctx.moveTo(187, 21);
                ctx.arc(176, 21, 11, 0, 2 * PI);
                ctx.moveTo(-205, 79);
                ctx.lineTo(209, 79);
                ctx.stroke();

                for (const [text, font, v, max] of [
                    ['оджахури', 'bold 145px Trebuchet MS', 181, 889],
                    ['Ресторан грузинской кухни', 'bold 53px Arial', 243, 898],
                ]) {
                    ctx.font = font;

                    if (border) {
                        ctx.strokeText(text, 0, v, max);
                    } else {
                        ctx.fillStyle = ctx.strokeStyle;
                        ctx.fillText(text, 0, v, max);
                    }
                }
            }
        },
        true,
    );

    builder.panel(logo, builder.light(white), x, y, z, w, w * 0.289);
};

const avenueSigns = builder => {
    script(builder);
    georgia(builder, -82.33, 8.205, 2.976, 9.593);

    buildChannelLetters(
        builder,
        'СМЕШНЫЕ ЦЕНЫ',
        -71.362,
        8.137,
        2.909,
        10.031,
        0.714,
        0xa8_22_21,
        0x54_2a_24,
        0.148,
    );

    for (let i = 0; i < 3; i++) {
        const u = -66.044 + i * 0.513;
        builder.orb(builder.metal, 0x61_4d_23, u, 8.18, 2.931, 0.267, 0.267, 0.114, 16);

        builder.orb(
            builder.lamp,
            builder.light(0xff_cc_11),
            u,
            8.18,
            3.015,
            0.227,
            0.232,
            0.054,
            16,
        );

        builder.panel(builder.letters('• •'), 0x44_36_20, u, 8.216, 3.103, 0.259, 0.095);
    }

    buildBurgerSign(builder, -58.63, 8.129, 3.011, 11.06);
    buildCloverSign(builder, -42.373, 8.29, 2.922, 15.77, 1.682);
    wrapSign(builder, 'С ДОСТАВКОЙ И КАФЕ', -39.146, 7.404, 2.956, 7.688, 0.337, 0x27_78_49);

    const tool = builder.graphic(
        'tool-box',
        1134,
        132,
        ctx => {
            ctx.font = '900 114px Arial';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#be2224';
            ctx.fillText('ВсеИнструменты.', 0, 68, 991);
            ctx.beginPath();
            ctx.arc(1046, 65, 58, 0, PI * 2);
            ctx.strokeStyle = '#b82122';
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.font = '900 68px Arial';
            ctx.fillText('ру', 1001, 58, 89);
        },
        true,
    );

    builder.panel(tool, 0x6a_48_3a, 50.093, 8.107, 2.894, 11.133, 1.115);
    builder.panel(tool, builder.light(0xff_ff_ff), 50.056, 8.178, 2.973, 11.133, 1.115);
    wrapSign(builder, 'М У Ж С К А Я', 59.618, 8.264, 2.946, 5.723, 0.628, white);
    wrapSign(builder, 'О Д Е Ж Д А', 74.963, 8.269, 2.935, 6.097, 0.636, white);

    buildChannelLetters(
        builder,
        'СУДАРЬ',
        66.868,
        8.411,
        2.902,
        7.871,
        1.214,
        white,
        blue,
        0.162,
        2.63,
    );

    wrapSign(builder, 'MOSCOW', 66.85, 7.472, 2.976, 3.834, 0.459, white, 0.089);
};

const fascia = builder => {
    const {box, metal, matte} = builder;

    for (const [i, [start, end]] of bands.entries()) {
        const width = end - start,
            x = (end + start) * 0.5;

        builder.pose(x, 0, 0, 0, () => {
            const panes = Math.round(width / 1.713);
            buildGlassCove(builder, width, top, 3.018, 2.729, panes, 0.179 + i * 0.3836);

            box(
                builder.plaster,
                0xff_ff_ff,
                0,
                (height + rim) * 0.5,
                1.076,
                width,
                height - rim,
                3.471,
            );

            box(metal, pearl, 0, height - 0.032, 1.117, width + 0.082, 0.168, 3.573);

            for (let j = 0; j < 4; j++) {
                box(metal, 0xb7_b5_b1, 0, rim + 0.091 + j * 0.671, 2.818, width, 0.031, 0.042);
            }

            box(metal, white, 0, rim, 2.762, width, 0.131, 0.178);

            for (let j = 0; j <= panes; j++) {
                const a = width * (j / panes - 0.5);
                box(metal, 0xe5_e5_e5, a, 2.126, 0.076, 0.056, 3.608, 0.078);
            }

            builder.level(282);

            for (let j = 0; j <= panes; j += 3) {
                const a = width * (j / panes - 0.5);
                box(matte, 0xca_c7_c0, a, (height + rim) * 0.5, 2.823, 0.021, height - rim, 0.024);

                const path = Array.from({length: 8}, (_, k) => {
                    const u = (1.498 * k) / 7;

                    return [
                        a,
                        top + 3.015 * Math.sin(u),
                        0.037 + (2.715 * (1 - Math.cos(u))) / 0.927,
                    ];
                });

                builder.line(metal, 0xc1_cc_cd, path, 0.049, 0.048);
            }

            builder.level();
        });
    }

    avenueSigns(builder);
};

const gallery = (builder, west, width) => {
    const {box, metal, matte, lamp, light} = builder;

    if (west) {
        box(matte, 0x38_32_32, 0, 3.093, 2.407, width + 0.62, 0.827, 2.451);
        wrapSign(builder, 'КОВОРКИНГ', -0.78, 3.112, 3.718, 4.619, 0.368, white);
        wrapSign(builder, 'КОФЕЙНЯ', 3.399, 3.108, 3.714, 3.21, 0.462, white);
        wrapSign(builder, 'АРТ', -4.447, 3.1, 3.704, 2.146, 0.649, white);

        const m = builder.graphic('moller', 494, 95, ctx => {
            ctx.fillStyle = '#f9eed1';
            ctx.fillRect(0, 0, 494, 95);
            ctx.font = 'bold 92px Georgia';
            ctx.fillStyle = '#3d3b39';
            ctx.fillText('MOLLER', 49, 78, 433);
        });

        builder.box(metal, 0x39_38_34, width * 0.5 + 1.317, 3.12, 2.031, 3.223, 0.743, 3.137);
        builder.panel(m, white, width * 0.5 + 1.317, 3.113, 3.653, 3.121, 0.674);

        for (let i = 0; i < 6; i++) {
            box(metal, 0x59_46_37, -width * 0.461, 1.422, 1.126 + i * 0.358, 0.139, 2.743, 0.117);
        }
    } else {
        box(matte, 0x30_2a_25, 0, 3.074, 2.179, width + 0.822, 0.712, 2.861);

        for (let i = 0; i < 5; i++) {
            box(metal, 0xb4_a3_8d, 0, 2.742 + i * 0.137, 3.661, width + 0.886, 0.054, 0.096);
        }

        const red = 0x9e_19_1d;
        box(metal, red, -3.622, 1.495, 3.207, 2.364, 2.549, 0.212);

        buildShopBay(builder, -3.622, 3.343, 1.929, 0.267, 2.317, {
            n: 2,
            id: 0,
            frame: red,
            door: 0,
            leaves: 2,
            sill: 0.048,
        });

        for (const j of [-1, 1]) {
            const x = j * 2.176;
            builder.rod(metal, red, [x, 0.294, 3.312], [x - j * 1.066, 3.452, 3.812], 0.363, 0.478);
            builder.rod(metal, red, [x, 0.294, 3.312], [x, 2.72, 1.161], 0.361, 0.411);
        }

        buildChannelLetters(
            builder,
            'ТАНУКИ',
            0.221,
            3.271,
            3.946,
            7.377,
            0.983,
            0xce_20_23,
            0x77_1b_14,
            0.13,
            2.673,
        );

        for (let j = 0; j < 3; j++) {
            box(
                builder.concrete,
                denim,
                0,
                0.108 - j * 0.098,
                3.568 + j * 0.274,
                8.701,
                0.379,
                0.277,
            );

            box(metal, white, 0, 0.287 - j * 0.098, 3.698 + j * 0.274, 8.684, 0.032, 0.039);
        }

        box(matte, denim, 0, 0.058, 1.785, 8.513, 0.438, 3.366);

        for (const x of [-1.128, 3.457]) {
            builder.rod(metal, steel, [x, 1.243, 2.32], [x, 1.243, 3.46], 0.064, 0.067, 7);
            builder.rod(metal, steel, [x, 1.243, 3.46], [x, 0.905, 4.287], 0.065, 0.062, 7);

            for (const v of [2.351, 3.357, 4.197]) {
                box(metal, steel, x, 0.607, v, 0.054, v >= 4 ? 0.641 : 1.101, 0.051);
            }
        }
    }

    box(lamp, light(0xff_ed_b5), 0, 2.611, 3.221, width * 0.51, 0.054, 0.126);
};

const silverRail = 0xd1_d7_dc;

const atrium = (builder, x, width, seed) => {
    const {box, metal, matte, drum} = builder;
    const r = width * 0.5;
    const cy = 2.989;
    const cap = 11.889;

    builder.pose(x, 0, 0.103, 0, () => {
        const glass = ellipse(0, -0.331, r, 3.6, PI, 0, 16);
        buildGlassRibbon(builder, glass, cy, cap, {rows: 3, step: 1.55, seed, blue: true});

        drum(
            metal,
            blue,
            0,
            cy - 0.127,
            -0.331,
            r + 0.037,
            0.243,
            r + 0.037,
            32,
            0,
            3.648 / (r + 0.037),
        );

        drum(
            metal,
            0xb3_b6_b9,
            0,
            cap,
            -0.331,
            r + 0.043,
            0.117,
            r + 0.043,
            32,
            0,
            3.68 / (r + 0.043),
        );

        for (const s of [-1, 1]) {
            const u = s * (r - 0.48);
            box(matte, 0xef_e9_d7, u, 1.641, 0.365, 0.514, 3.637, 0.982);
            box(matte, denim, u, 0.215, 0.37, 0.599, 0.612, 1.018);
            box(metal, white, r * s, 6.498, -0.031, 0.207, 6.769, 0.471);
        }

        const back = seed < 0.52 ? 13 : 1,
            span = width - 2.418;

        box(matte, 0x44_52_60, 0, 1.114, -0.286, width, 4.212, 0.227);

        buildShopInterior(
            builder,
            back,
            0,
            1.587,
            -0.122,
            span + 0.11,
            2.541,
            0,
            0,
            2.19,
            0xe3_e9_e3,
        );

        const n = 6;

        for (let i = 0; i <= n; i++) {
            box(
                metal,
                i % 2 ? white : blue,
                span * (i / n - 0.5),
                1.519,
                -0.025,
                0.082,
                2.631,
                0.114,
            );
        }

        for (const u of [-0.124, 0.124]) {
            box(metal, white, u, 1.334, 0.063, 0.037, 0.745, 0.054);
        }

        box(matte, blue, 0, 0.043, 0.228, span + 0.16, 0.518, 1.043);
        box(matte, 0x84_96_ab, 0, 0.025, 0.993, span + 0.352, 0.211, 0.527);
        box(metal, white, 0, 2.627, 0.02, span + 0.23, 0.113, 0.124);
        gallery(builder, seed < 0.52, width);
        builder.level(237);

        for (let i = -2; i <= 2; i++) {
            const u = width * 0.179 * i;
            box(builder.lamp, builder.light(0xfd_f2_d1), u, 2.743, 1.894, 0.721, 0.043, 0.174);
        }

        builder.level();
        // a shallow glazed roof continues all the way to the service side
        const vault = ellipse(0, height - 0.051, r, cap - height + 0.051, PI, 0, 16);

        for (let i = 1; i < vault.length; i++) {
            const [u, y] = vault[i - 1],
                [v, t] = vault[i];

            const a = Math.atan2(t - y, v - u);

            box(
                builder.glass,
                0x49_6c_7e,
                (u + v) * 0.5,
                (y + t) * 0.5,
                -8.173,
                Math.hypot(u - v, y - t) + 0.058,
                0.096,
                15.417,
                0,
                0,
                a,
            );

            for (const z of [-1.242, -5.514, -10.22, -15.689]) {
                box(
                    metal,
                    silverRail,
                    (u + v) * 0.5,
                    (y + t) * 0.5 + 0.043,
                    z,
                    Math.hypot(u - v, y - t) + 0.07,
                    0.112,
                    0.127,
                    0,
                    0,
                    a,
                );
            }
        }

        const closing = y => vault.map(([u, t]) => [u, y ?? t, -0.419]);
        builder.skin(metal, silverRail, [closing(height - 0.116), closing()]);
    });
};

const awning = (builder, left, right, descend, show, labels) => {
    const {box, metal, matte} = builder;

    const w = right - left,
        x = (right + left) * 0.5;

    const n = Math.round(w / 1.76);
    const tint = 0x53_59_61;

    builder.pose(x, 0, 0, 0, () => {
        const delta = descend ? 0.392 : -0.341;
        box(matte, 0x67_66_69, 0, 0.032, 1.614, w, 0.488, 2.822, 0, 0, delta / w);

        for (const dir of [-1, 1]) {
            box(metal, 0x85_85_84, 0, 0.231, 1.621 + dir * 1.381, w, 0.207, 0.142, 0, 0, delta / w);
        }

        for (const j of [0, 1, 2]) {
            const y = j === 2 ? 1.282 : 0.591 + j * 0.343;
            box(metal, steel, 0, y, 2.939, w, 0.062, 0.059, 0, 0, delta / w);
        }

        for (let i = 0; i <= n; i++) {
            const u = w * (i / n - 0.5);
            const high = (u * delta) / w;
            const post = i % 3 === 0 || i === n;
            box(metal, tint, u, 2.983, 1.734, 0.081, 0.082, 3.319, 0, 0.139);
            box(metal, steel, u, 0.793 + high, 2.942, 0.054, 1.046, 0.048);

            if (!post) {
                continue;
            }

            box(metal, tint, u, 1.41, 2.72, 0.091, 2.786, 0.096);
            box(metal, tint, u, 2.919, 2.694, 0.083, 0.086, 1.668, 0, 0.181);
            box(builder.lamp, builder.light(0xff_f0_d8), u, 2.857, 1.92, 0.723, 0.062, 0.111);
        }

        box(builder.glass, 0x5d_72_7f, 0, 2.991, 1.688, w + 0.16, 0.049, 3.252, 0, 0.139);

        for (const v of [0.215, 1.78, 3.289]) {
            box(metal, tint, 0, 3.14 - 0.142 * (v - 0.323), v, w + 0.251, 0.104, 0.115);
        }

        box(metal, tint, 0, 2.723, 3.281, w + 0.236, 0.065, 0.132);
        const span = (w - 0.849) / labels.length;
        const l = span * 0.479;

        for (let j = 0; j < labels.length; j++) {
            const u = span * (j - (labels.length - 1) * 0.5);
            show(labels[j], u, 1.788, 0.308, l * 1.97, 0.843, 0.113);
        }

        box(matte, 0xe5_e2_dd, 0, 1.783, 0.207, w - 0.761, 0.979, 0.062);
    });
};

const fronts = builder => {
    const {box, metal, matte} = builder;
    const wood = 0x77_52_3e;
    const red = 0xb6_29_23;

    const show = buildStoreStrips(builder, 'ark-tenants', [
        ['СМЕШНЫЕ ЦЕНЫ', 'f1f0e2', 'c8272a'],
        ['OZON', 'f1f0e2', '5e5554'],
        ['● Маркет', 'f1f0e2', '383131'],
        ['ВЕТЕРИНАРНАЯ', 'f1f0e2', '28786b', 'КЛИНИКА'],
        ['WB', 'f1f0e2', '822e72'],
        ['ЗООАПТЕКА', 'f1f0e2', '226b5c'],
        ['ЛОМБАРД', 'f1f0e2', '67282f'],
        ['ТАТУ', 'f1f0e2', '6d2528', 'VIOLET SHARK'],
        ['КОСМЕТИКА', '202125', 'f9e96f'],
        ['УЛЫБКА РАДУГИ', '38322c', 'f03932'],
        ['ТОВАРЫ ДЛЯ ДОМА', '202125', 'f4c99d'],
        ['АПТЕКА', '144783', 'eeefcb'],
        ['ТАБАК', 'eeeddd', 'a42126'],
        ['ОПТИКА  РЕМАР', '32315a', 'f7edea'],
        ['ЦВЕТЫ', '922722', 'ffffff'],
        ['ДАРЫ АРМЕНИИ', '9b1d24', 'fffcfa'],
        ['КОСТРОМСКОЕ ПИВО', '332f26', 'e8d2b1'],
        ['ОДЖАХУРИ', '403837', 'f24126', 'РЕСТОРАН'],
        ['СУДАРЬ', '302b26', 'ffffff', 'MOSCOW'],
        ['ВТОРОЕ ПОЛО', 'eeece7', '353535', '−50%'],
        ['ХИМЧИСТКА', 'eeece7', '454441', 'ПРАЧЕЧНАЯ'],
        ['ANEX', 'f3f0e3', 'a42422'],
        ['ФОТО-С | Pedant.ru', '233272', 'eac34b'],
        ['СМЕШНЫЕ ЦЕНЫ', 'a8201f', 'ffec2c'],
    ]);

    for (const [i, [start, end]] of bands.entries()) {
        const width = end - start,
            x = (end + start) * 0.5;

        box(matte, 0x29_3d_4d, x, 1.874, -0.49, width, 4.311, 0.858);
        box(matte, 0x52_67_83, x, 0.148, -0.043, width, 0.837, 0.238);
        box(metal, white, x, base, 0.123, width, 0.112, 0.114);
        box(metal, white, x, 2.073, 0.089, width, 0.061, 0.084);
        box(metal, white, x, 3.892, 0.071, width, 0.106, 0.114);

        const ids = [
            [20, 21, 0, 8, 2, 17, 6],
            [12, 17, 6, 0, 24, 24],
            [23, 23, 23, 7, 23],
        ][i];

        const n = ids.length;

        for (let j = 0; j < n; j++) {
            const a = start + (width * (j + 0.5)) / n,
                w = width / n;

            let interiorColor;

            if (j % 5 === 1) {
                interiorColor = 0xae_a6_98;
            } else {
                interiorColor = j % 4 ? 0x82_93_98 : 0x9c_a5_a6;
            }

            buildShopInterior(
                builder,
                ids[j],
                a,
                (top + base) * 0.5,
                0.021,
                w + 0.018,
                top - base,
                0,
                0,
                1.267,
                interiorColor,
            );

            box(
                metal,
                0xd3_da_db,
                a - w * 0.5,
                (top + base) * 0.5,
                0.036,
                0.089,
                top - base,
                0.126,
            );
        }
    }

    show(17, -82.857, 3.319, 0.277, 6.432, 0.724);
    box(matte, wood, -72.125, 1.809, 0.226, 3.599, 3.498, 0.398);
    georgia(builder, -76.273, 3.467, 0.524, 6.741);

    for (const [x, w, id] of [
        [-83.578, 3.153, 20],
        [-75.557, 3.426, 21],
        [-50.914, 3.061, 8],
        [67.418, 3.181, 23],
    ]) {
        box(metal, steel, x, 0.091, 0.413, w + 0.143, 0.521, 1.188);
        buildShopBay(builder, x, 0.263, w, 0.233, 2.759, {n: 3, door: 1, id, sill: 0.014});
        buildStoop(builder, x, 0.374, w + 0.546, 0.234, 2);
    }

    box(matte, wood, -61.372, 3.392, 0.437, 17.264, 0.913, 0.954);
    box(metal, red, -61.372, 2.934, 0.442, 17.277, 0.129, 0.978);

    for (let i = 0; i < 5; i++) {
        box(metal, 0x51_36_27, -61.372, 3.039 + i * 0.167, 0.922, 17.228, 0.015, 0.022);
    }

    buildBurgerSign(builder, -59.143, 3.394, 0.95, 7.138, false);
    box(matte, wood, -67.941, 3.754, 0.574, 4.186, 1.538, 1.191);
    burgerDisc(builder, -67.939, 3.771, 1.188, 1.351);

    buildShopBay(builder, -67.847, 0.429, 3.773, 0.167, 2.655, {
        n: 3,
        door: 1,
        id: 21,
        frame: blue,
        sill: 0.071,
    });

    box(metal, 0x3f_34_30, -67.832, 0.036, 0.677, 4.212, 0.296, 1.534);
    buildShowcase(builder, 8, -66.63, 1.847, 0.617, 0.892, 0.757);
    buildShowcase(builder, 10, -69.116, 1.691, 0.617, 0.883, 1.241);

    for (const s of [-1, 1]) {
        box(metal, wood, -67.956 + 2.059 * s, 1.591, 0.584, 0.129, 2.826, 0.251);
    }

    for (const [i, x, y, w, h] of [
        [14, -50.983, 3.318, 3.47, 0.711],
        [12, -45.557, 3.278, 5.448, 0.792],
        [21, -45.557, 2.56, 5.448, 0.651],
        [13, -45.557, 1.907, 5.448, 0.637],
        [16, -40.711, 3.307, 4.103, 0.648],
        [11, -36.773, 2.574, 3.781, 0.718],
        [22, -36.773, 3.368, 3.793, 0.777],
        [15, -32.117, 3.385, 4.933, 0.711],
        [18, 67.183, 3.368, 6.223, 0.768],
        [19, 75.584, 3.383, 6.715, 0.702],
        [8, -5.491, 3.281, 3.175, 0.507],
        [9, -0.538, 3.28, 6.655, 0.512],
        [10, 5.336, 3.28, 4.993, 0.514],
    ]) {
        show(i, x, y, 0.232, w, h);
    }

    awning(builder, -36.333, -18.281, true, show, [0, 1, 2, 3, 4]);
    awning(builder, 8.973, 32.003, false, show, [5, 6, 2, 7, 1]);
    addAddressPlate(builder, 'проспект Королёва', '6Г', 78.123, 2.516, 0.264);
    builder.level(188);

    const lines = [
        [-47.835, -37.161],
        [-16.673, -10.318],
        [44.33, 55.971],
    ];

    for (const [a, b] of lines) {
        const len = b - a;
        box(matte, 0x96_94_93, (a + b) * 0.5, 0.033, 0.946, len, 0.315, 1.961, 0, 0, -0.223 / len);

        for (const dy of [0.59, 1.178]) {
            box(metal, steel, (a + b) * 0.5, dy, 1.866, len, 0.046, 0.048, 0, 0, -0.223 / len);
        }

        for (let i = 0; i < 7; i++) {
            box(
                metal,
                steel,
                a + (len * i) / 6,
                0.53 + (3 - i) * 0.036,
                1.861,
                0.043,
                1.274,
                0.041,
            );
        }
    }

    for (const x of [59.549, -55.47]) {
        for (let i = 0; i <= 6; i++) {
            const u = x + (i - 3) * 0.286;

            builder.line(
                metal,
                steel,
                [
                    [u, -0.171, 0.624],
                    [u, 0.454, 0.624],
                    [u, 0.524, 0.696],
                    [u, 0.524, 1.479],
                    [u, 0.454, 1.547],
                    [u, -0.171, 1.547],
                ],
                0.047,
                0.047,
                6,
            );
        }

        for (const z of [0.645, 1.513]) {
            box(metal, 0x73_76_75, x, 0.093, z, 1.946, 0.042, 0.071);
        }
    }

    builder.level();
};

const serviceYard = builder => {
    const {box, matte, metal} = builder;
    const width = 179.948;
    const depth = 15.697;
    box(matte, 0xc4_bd_a8, 0, 4.342, 0.912, width - 0.09, 9.854, depth - 0.08);
    box(metal, 0x93_96_98, 0, height - 0.107, 0.929, width + 0.089, 0.269, depth + 0.093);

    for (const s of [-1, 1]) {
        builder.pose(89.968 * s, 0, 0.917, -PI * 0.5 * s, () => {
            buildElevation(builder, {
                w: depth + 0.131,
                n: 9,
                h: height - 0.43,
                tile: wallFinish.tile,
                color: tile,
                base: 0.43,
                width: 0,
            });

            box(matte, denim, 0, -0.039, 0, depth, 0.989, 0.17);

            if (s === -1) {
                box(matte, 0x38_3a_39, -3.314, 1.3, 0.092, 6.331, 3.113, 0.364);
                box(metal, blue, -3.307, 3.227, 0.973, 7.41, 0.577, 2.184);

                for (let j = -1; j <= 1; j++) {
                    box(matte, 0x65_72_7c, -3.334 + j * 1.939, 1.341, 0.287, 1.871, 2.633, 0.113);

                    for (let k = 1; k < 11; k++) {
                        box(
                            metal,
                            0xaa_b7_be,
                            -3.334 + j * 1.939,
                            0.223 * k,
                            0.414,
                            1.886,
                            0.038,
                            0.034,
                        );
                    }
                }
            }

            box(metal, white, 0, height - 0.026, 0, depth + 0.21, 0.122, 0.292);
        });
    }

    for (const [x, z, r] of [
        [-57, -3.687, 0.112],
        [-73.331, 4.883, 0.047],
        [63.63, 3.91, 0.163],
        [0.187, 2.11, -0.206],
    ]) {
        box(metal, 0x96_94_93, x, height + 0.607, z, 4.437, 1.309, 2.244, r);

        for (let k = -1; k <= 1; k++) {
            builder.drum(metal, blue, x + k * 1.081, height + 1.313, z, 0.506, 0.173, 0.509);
        }
    }

    builder.pose(0, 0, 8.781, 0, () => {
        const step = width / 16;

        for (let i = 0; i < 16; i++) {
            const x = (i - 7.5) * step;
            box(metal, 0xa6_a0_90, x - step * 0.5, 4.74, 0.116, 0.195, 9.202, 0.21);
            box(matte, 0x73_77_75, x, 0.218, 0.088, step, 1.015, 0.247);

            buildElevation(builder, {
                x,
                z: 0.078,
                w: step,
                base: 0.683,
                rows: 2,
                n: 3,
                h: 4.29,
                tile: wallFinish.tile,
                kind: wallStyle.modern,
                color: 0xe9_cc_ab,
                width: i % 3 === 0 ? 0 : 2.983,
                height: 1.381,
                seed: i * 0.171 + 0.321,
            });

            if (i === 4 || i === 10) {
                box(metal, blue, x, 1.5, 0.16, 7.151, 3.471, 0.183);

                for (let j = 0; j < 4; j++) {
                    buildShopInterior(
                        builder,
                        j % 2 ? 7 : 1,
                        x + (j - 1.5) * 1.726,
                        1.506,
                        0.265,
                        1.621,
                        2.765,
                    );
                }

                box(metal, denim, x, 3.138, 0.996, 7.423, 0.26, 2.1, 0, 0.041);
            }

            if (i % 3 === 0) {
                box(matte, 0x55_5d_5e, x, 1.705, 0.164, 2.369, 3.352, 0.126);

                for (let j = 0; j < 9; j++) {
                    box(metal, 0x92_98_9a, x, 0.231 + j * 0.34, 0.238, 2.311, 0.298, 0.092);
                }
            }

            if (i % 2 === 1) {
                buildCondenser(builder, x - 3.758, 5.691, 0.166);
                buildCondenser(builder, x - 2.418, 5.692, 0.166);
            }
        }
    });
};

export const buildKorolyova6G = builder => {
    serviceYard(builder);

    builder.pose(0, 0, -6.956, PI, () => {
        fascia(builder);
        fronts(builder);

        for (const [i, [x, width]] of pillars.entries()) {
            atrium(builder, x, width, 0.311 + i * 0.36);
        }

        builder.pose(84.832, 0, 0, 0, () => {
            const width = 10.287;
            builder.box(builder.metal, 0x64_57_54, 0, 1.835, 0.139, width, 3.824, 0.296);

            for (let j = 0; j < 21; j++) {
                builder.box(
                    builder.metal,
                    0x9a_8b_7b,
                    0,
                    0.112 + j * 0.177,
                    0.307,
                    width - 0.088,
                    0.059,
                    0.023,
                );
            }

            builder.box(builder.matte, 0xf5_f0_e4, 0.255, 1.796, 0.359, 3.711, 3.61, 0.096);
            builder.box(builder.matte, 0x27_23_26, 0.277, 2.393, 0.413, 2.727, 1.273, 0.045);
            wrapSign(builder, 'СУДАРЬ', 0.286, 2.419, 0.478, 2.364, 0.534, white);

            builder.box(
                builder.matte,
                0xbe_69_5a,
                0.864,
                0.689,
                0.455,
                2.353,
                1.059,
                0.024,
                0,
                0,
                0.36,
            );

            builder.box(builder.metal, blue, 0, 3.815, 0.944, width, 0.348, 2.916);

            buildGlassRibbon(
                builder,
                [
                    [-width * 0.5, 0.014],
                    [width * 0.5, 0.014],
                ],
                3.761,
                5.121,
                {n: 8, blue: true},
            );

            buildGlassCove(builder, width, 5.119, 1.082, 1.367, 8, 0.411);
            builder.box(builder.metal, 0x76_96_a2, 0, 6.343, 0.629, width, 0.301, 1.541);

            buildElevation(builder, {
                w: width,
                n: 7,
                z: 0.047,
                h: 3.119,
                tile: wallFinish.tile,
                color: tile,
                base: 6.183,
                width: 0,
            });
        });

        for (const x of [-88.946, 79.7]) {
            builder.box(
                builder.matte,
                0xef_c6_92,
                x,
                4.69,
                0.872,
                x < 0 ? 2.057 : 0.275,
                9.393,
                2.129,
            );
        }

        for (const x of [-87.782, -29.614, -17.749, 32.469, 43.435, 79.65]) {
            builder.box(builder.metal, pearl, x, 4.831, 0.087, 0.184, 9.071, 0.317);
            builder.box(builder.plaster, 0xff_ff_ff, x, 7.948, 1.366, 0.143, 2.887, 2.896);
        }
    });
};
