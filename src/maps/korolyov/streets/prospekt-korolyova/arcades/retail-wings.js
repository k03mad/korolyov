import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildPharmacySign,
    buildStoop,
    buildEntryLights,
    buildCladding,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';
import {buildPyaterochkaPoster} from '../../suvorova/pyaterochka.js';

const {PI} = Math;
const steel = 0xa2_a8_ad;
const iron = 0x42_48_4c;
const ash = 0x68_69_67;
const sand = 0xdf_d7_bf;
const red = 0xc6_29_23;
const grey = 0xc5_c6_c1;
const navy = 0x13_43_85;
const blue = 0x1e_51_87;
const plum = 0x55_32_37;
const green = 0x08_a0_3a;
const silver = 0xda_dc_d9;
const purple = 0x65_48_86;
const white = 0xf5_f2_eb;
const orange = 0xf7_4b_0b;
const ink = 0x28_27_2a;
const cedar = 0x61_39_30;
const stone = 0xab_a9_a4;

// segments are ordered along the avenue, from the roundabout to the canal
const arcades = {
    1: [
        [
            ['flowers', 0.18, 8, plum],
            ['bristol', 0.325, 17, red],
            ['bouquet', 0.347, 8, red],
            ['pizza', 0.148, 21, 0x44_37_38],
        ],
        [
            ['ermolino', 0.236, 18, white],
            ['textile', 0.508, 23, white],
            ['avocado', 0.256, 16, white],
        ],
    ],
    3: [
        [
            ['dixy', 0.735, 17, orange],
            ['orteka', 0.265, 2, white],
        ],
        [
            ['snacks', 0.193, 20, 0x8c_4c_36],
            ['butchery', 0.807, 18, white],
        ],
    ],
    5: [
        [
            ['five', 0.646, 16, green],
            ['cityDrug', 0.354, 2, 0x00_69_52],
        ],
    ],
    7: [
        null,
        [
            ['five', 0.523, 16, green],
            ['blind', 0.477, 0, green],
        ],
    ],
    9: [
        [
            ['antique', 0.182, 7, 0x35_2f_24],
            ['fabric', 0.282, 23, white],
            ['furniture', 0.288, 23, white],
            ['capitalDrug', 0.248, 2, white],
        ],
        [
            ['studio', 0.19, 6, 0x84_b9_b1],
            ['jeans', 0.81, 23, 0x22_47_80],
        ],
    ],
    11: [
        [
            ['dixy', 0.701, 17, orange],
            ['household', 0.299, 25, 0xe2_be_64],
        ],
        [
            ['bakery', 0.192, 20, 0x53_46_3f],
            ['vita', 0.184, 2, 0xe7_4c_12],
            ['travel', 0.177, 6, blue],
            ['post', 0.213, 24, navy],
            ['berries', 0.106, 24, navy],
            ['ozon', 0.128, 24, navy],
        ],
    ],
};

const boards = {
    flowers: ['ЦВЕТЫ', '503039', 'ffefef'],
    bouquet: ['Городская База Цветов', 'ca241e', 'ffffff'],
    pizza: ['Pizza', '39282a', 'fff4ea', '', 'italic bold 102px Georgia'],
    ermolino: ['ЕРМОЛИНО', 'eeeae5', 'bf3024', 'НАТУРАЛЬНЫЕ ПРОДУКТЫ'],
    textile: ['ИВАНОВСКИЙ   ТЕКСТИЛЬ', 'f5f3eb', '16804c'],
    avocado: ['авокадо', '363f35', 'f7e92b'],
    orteka: ['ОРТЕКА', 'ecefe9', 'e24928', 'ОРТОПЕДИЧЕСКИЙ САЛОН'],
    snacks: ['ПЕКАРНЯ', '85362d', 'fff7cd', 'СВЕЖАЯ ВЫПЕЧКА'],
    antique: ['АНТИКВАРИАТ', '3e332a', 'f1bd42', '', 'bold 94px Georgia'],
    furniture: ['МЕБЕЛЬ', 'efeee7', '2a409a'],
    fabric: ['ТКАНИ', 'f1efe6', 'cb2273'],
    studio: ['САЛОН КРАСОТЫ', '8bb2ad', '354a53'],
    jeans: ['GLORIA JEANS', '21457f', 'ffffff', '', 'bold italic 94px Georgia'],
    household: ['ХОЗТОВАРЫ', 'e9c76d', '71334f'],
    bakery: ['Пекарня   Хлебница', '554941', 'fff0e4', '', 'bold 89px Georgia'],
    travel: ['АВИА  И  Ж/Д', '1c518f', 'ffffff'],
    optician: ['ОПТИКА', '25595c', 'f4ffff'],
    beer: ['Пивная №1', '463332', 'e9ece9', 'СЕТЬ МАГАЗИНОВ'],
    repair: ['ЦИРЮЛЬНЯ', '727573', 'eb2754'],
    order: 'ozon',
    wb: 'berries',
    discount: ['СЕТЬ МАГАЗИНОВ «У ДОМА»', 'c32b22', 'ffffff'],
    vita: ['АПТЕКА  ◉  ВИТА', 'd9400d', 'ffffff', 'ЭКСПРЕСС'],
    stoli: ['АПТЕКА Столички', 'efefec', '148657', 'СОЦИАЛЬНЫЕ АПТЕКИ'],
    plus: ['АПТЕКИ  ✚  ГОРЗДРАВ', '056d55', 'ffffff'],
    gio: ['GeeJay', '224780', 'ffffff'],
    children: ['ОДЕЖДА', '224780', 'ffffff'],
    sign: ['GJ', 'ce161c', 'ffffff', '', 'italic bold 114px Arial'],
    rica: ['R I C A', '382d30', 'dfbf98', 'САЛОН КРАСОТЫ'],
};

const boardKeys = Object.keys(boards);

const letterset = builder => {
    const show = buildStoreStrips(builder, 'korolyova-wings', Object.values(boards));
    return (key, ...rest) => show(boardKeys.indexOf(key), ...rest);
};

const deck = (builder, x, w, y, roof = false) => {
    buildStoop(builder, x, 0.247, w, y, Math.round(y / 0.152), 0.148, roof ? 1.411 : 0.815, roof);

    if (roof) {
        builder.box(builder.metal, steel, x, 3.151, 0.948, w + 0.072, 0.133, 1.682);

        for (const s of [-1, 1]) {
            builder.box(
                builder.metal,
                steel,
                x + s * (w * 0.5 - 0.135),
                1.667,
                1.708,
                0.079,
                2.994,
                0.081,
            );
        }

        buildEntryLights(builder, x, 3.067, 1.312, w * 0.647, 2);
    }
};

const postBox = (builder, x, z, y) => {
    builder.box(builder.metal, 0x17_51_ac, x, y + 0.9, z, 0.417, 0.641, 0.246);
    builder.box(builder.matte, ink, x, y + 1.053, z + 0.128, 0.338, 0.046, 0.026);
    builder.box(builder.metal, white, x, y + 0.789, z + 0.131, 0.26, 0.119, 0.021);
    builder.box(builder.metal, navy, x, y + 1.256, z + 0.023, 0.458, 0.046, 0.351, 0, 0.123);
};

const returnWall = (builder, num, s, d, h, show) => {
    const {box, metal} = builder;

    if ((num === 11 && s > 0) || (num === 1 && s < 0)) {
        const longer = num === 11;
        const w = d * 0.935;
        const n = Math.round(w / 1.53);
        const door = longer ? n - 3 : 2;
        const pos = w * ((door + 0.5) / n - 0.5);
        const base = longer ? 0.438 : 0.233;
        box(metal, grey, 0, base * 0.5, 0.087, d, 0.32 + base, 0.247);

        buildShopBay(builder, 0, 0.127, w, base, h - 0.794 - base, {
            id: 24,
            n,
            door,
            frame: silver,
            sill: 0.162,
        });

        box(metal, navy, 0, h - 0.409, 0.303, d + 0.192, 0.827, 0.614);
        buildChainLetters(builder, 'post', -0.973, h - 0.381, 0.673, 6.519, 0.805);
        deck(builder, pos, 3.683, base, longer);
        postBox(builder, pos + (longer ? -2.17 : 2.17), 0.387, base);
        return;
    }

    if ((num === 3 && s === 1) || (num === 1 && s === 1) || num === 7) {
        let sign;

        if (num === 1) {
            sign = 'order';
        } else {
            sign = num === 3 ? 'beer' : 'rica';
        }

        let color;

        if (num === 3) {
            color = cedar;
        } else {
            color = num === 1 ? blue : ink;
        }

        box(metal, color, -d * 0.231, 1.875, 0.068, d * 0.451, 3.834, 0.257);

        let localId;

        if (num === 3) {
            localId = 17;
        } else {
            localId = num === 1 ? 24 : 6;
        }

        buildShopBay(builder, -d * 0.206, 0.233, d * 0.344, 0.223, 2.787, {
            door: 2,
            n: 5,
            id: localId,
            frame: ash,
        });

        show(sign, -d * 0.223, 3.442, 0.353, Math.min(d * 0.34, 5.121), 0.841);
        deck(builder, -d * 0.206, 2.492, 0.223);

        if (num === 3) {
            buildShopBay(builder, d * 0.221, 0.103, d * 0.371, 0.279, 2.716, {
                id: 24,
                n: 5,
                door: 2,
                frame: white,
            });

            show('wb', d * 0.221, 3.393, 0.44, 4.873, 0.738);
        }
    } else if (num === 9 && s < 0) {
        box(metal, 0xd3_c8_b7, 0, 1.978, 0.105, d, 3.964, 0.193);

        buildShopBay(builder, 1.763, 0.208, 7.369, 0.293, 2.734, {
            n: 5,
            door: 2,
            id: 24,
            frame: iron,
        });

        show('order', 1.731, 3.402, 0.327, 4.92, 0.754);
        deck(builder, 1.763, 2.963, 0.293);
    } else {
        let selectedId;

        if (num === 9) {
            selectedId = 23;
        } else {
            selectedId = num === 5 ? 2 : 17;
        }

        buildShopBay(builder, 0, 0.143, d * 0.724, 0.208, h - 1.024, {
            id: selectedId,
            n: Math.round(d * 0.475),
            frame: steel,
            sill: 0.347,
        });

        let bar;

        if (num === 5) {
            bar = 0x00_69_52;
        } else if (num === 9) {
            bar = 0x21_47_7c;
        } else {
            bar = num === 3 || num === 11 ? orange : grey;
        }

        box(metal, bar, 0, h - 0.423, 0.154, d + 0.085, 0.883, 0.383);

        if (num === 11 || num === 3) {
            buildChainLetters(builder, 'dixy', 0, h - 0.412, 0.363, 5.26, 0.775, 'ffffff');
        }

        if (num === 9) {
            show('jeans', 0, h - 0.407, 0.376, 5.513, 0.788);
        }

        if (num === 5) {
            buildPharmacySign(builder, 0, h - 0.421, 0.346, 5.576, 0.73);
        }
    }
};

const discount = (builder, num, w, h) => {
    const {box, metal, matte} = builder;
    const side = num === 5 ? 1 : -1;

    const doorX = side * (w * 0.5 - 2.423),
        front = num === 5 ? 0.971 : 0.496;

    const span = 4.345,
        top = num === 5 ? h + 1.464 : h;

    const n = Math.max(4, Math.round((w - span - 0.646) / 1.467));

    buildShopBay(builder, -side * span * 0.51, 0.094, w - span - 0.635, 0.138, h - 0.868, {
        id: 16,
        n,
        frame: grey,
        sill: 0.847,
    });

    box(matte, silver, 0, 0.387, 0.287, w, 0.993, 0.357);
    box(metal, green, 0, h - 0.368, 0.388, w + 0.033, 0.854, 0.537);

    box(
        metal,
        num === 5 ? 0x6b_b7_36 : 0x2d_96_2c,
        doorX,
        top * 0.5,
        front * 0.5,
        span,
        top,
        front,
    );

    const half = span * 0.5;

    for (const s of [-1, 1]) {
        box(metal, 0x4e_a6_2f, doorX + s * (half - 0.295), 1.525, front + 0.16, 0.59, 3.068, 0.49);
    }

    buildShopBay(builder, doorX, front + 0.039, span - 1.24, 0.106, 2.814, {
        n: 3,
        door: 1,
        id: 16,
        leaves: 2,
        frame: 0x18_8c_48,
        sill: 0.11,
    });

    if (num === 5) {
        for (let i = 0; i < 5; i++) {
            box(metal, 0x44_7e_2f, doorX, 3.059 + i * 0.528, front + 0.014, span, 0.023, 0.032);
        }
    }

    const main = num === 5 ? -w * 0.5 + 4.593 : doorX + 1.465;

    if (num === 7) {
        box(metal, green, main, h - 0.331, 0.657, 7.365, 0.877, 0.052);
    }

    buildChainLetters(
        builder,
        'five',
        main,
        h - 0.331,
        num === 5 ? 0.707 : front + 0.187,
        7.194,
        0.957,
    );

    buildEntryLights(builder, doorX, 2.94, front + 0.183, 2.722, 2);

    if (num === 5) {
        for (let i = 0; i < 3; i++) {
            buildPyaterochkaPoster(builder, i, -w * 0.5 + 3 + i * 5.22, 1.832, 0.281, 0.826, 1.147);
        }
    } else {
        const offers = builder.graphic(
            'avenue-offers',
            896,
            208,
            ctx => {
                for (let j = 0; j < 4; j++) {
                    ctx.fillStyle = '#fffbec';
                    ctx.beginPath();
                    ctx.arc(112 + 224 * j, 104, 96, 0, 2 * PI);
                    ctx.fill();
                    ctx.fillStyle = j ? '#cb7919' : '#c63423';
                    ctx.font = '900 91px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(['−30%', '7⁹⁹', '49⁹⁹', '79⁹⁹'][j], 112 + 224 * j, 148, 167);
                }
            },
            true,
        );

        builder.panel(offers, 0xe8_e5_e2, 1.823, 1.85, 0.313, w * 0.646, 1.423);
    }

    deck(builder, doorX, 3.657, 0.157);
};

const drawFront = (builder, num, key, id, color, w, h, show) => {
    if (key === 'five') {
        return discount(builder, num, w, h);
    }

    const {box, metal, matte, level} = builder;

    if (key === 'blind') {
        buildCladding(builder, 0, 0.149, w, -0.273, h - 0.743, 0xbf_bf_c1, 1.116, 0.977, steel);
        box(metal, green, 0, h - 0.368, 0.388, w + 0.033, 0.854, 0.537);
        box(metal, ash, -w * 0.421, 1.187, 0.228, 1.026, 2.528, 0.121);

        for (let i = 0; i < 3; i++) {
            box(metal, iron, (i - 1) * 5.667, h + 0.017, 0.716, 0.129, 0.19, 0.236, 0, -0.418);
        }

        return;
    }

    const shade = key === 'dixy' || key === 'household';
    const right = key === 'bristol' || key === 'dixy' || key === 'textile' || key === 'bouquet';
    const double = key === 'furniture' || key === 'dixy' || key === 'butchery';
    const left = key === 'jeans' || key === 'household' || key === 'ermolino';
    let offset;

    if (num === 11 && color !== orange) {
        offset = 0.364;
    } else {
        offset = num === 9 ? 0.214 : 0.168;
    }

    let sill;

    if (key === 'cityDrug') {
        sill = 0.83;
    } else {
        sill = key === 'butchery' ? 0.439 : 0.178;
    }

    const ivory = (num === 9 && key !== 'jeans') || key === 'cityDrug';

    let tint;

    if (key === 'butchery') {
        tint = 0x9b_62_49;
    } else if (ivory) {
        tint = sand;
    } else if (shade) {
        tint = 0x72_56_86;
    } else {
        tint = key === 'textile' ? 0x2d_73_77 : steel;
    }

    let frame;

    if (ivory || (num === 11 && id !== 17)) {
        frame = white;
    } else {
        frame = key === 'textile' ? navy : ash;
    }

    const span = w - 0.331;
    const n = Math.max(Math.round(span / (double ? 1.193 : 1.482)), 3);
    const leaves = double ? 2 : 1;
    let door;

    if (right) {
        door = n - 1 - leaves;
    } else {
        door = left ? 1 : Math.floor((n - leaves) * 0.5);
    }

    const pos = span * ((door + leaves * 0.5) / n - 0.5);
    const y = h - 0.327;
    let front;

    if (key === 'vita') {
        front = 1.633;
    } else if (ivory) {
        front = 0.932;
    } else {
        front = shade ? 0.814 : 0.627;
    }

    box(matte, tint, 0, h * 0.5 - 0.194, 0.04, w - 0.011, h + 0.252, 0.226);
    box(matte, tint, 0, offset * 0.5 - 0.162, 0.178, w - 0.043, offset + 0.348, 0.133);

    if (key === 'fabric') {
        buildCladding(builder, 0, 0.17, w - 0.05, -0.322, h - 0.589, silver, w / 7, 0.512, steel);
    } else {
        buildShopBay(builder, 0, 0.17, span, offset, h - 0.719 - offset, {
            n,
            door,
            id,
            leaves,
            frame,
            sill,
        });

        if (key === 'butchery') {
            box(builder.brick, tint, 0, 0.159, 0.229, w, 0.896, 0.191);

            for (let j = 0; j <= n; j += 3) {
                if (j > door && j < door + leaves) {
                    continue;
                }

                box(builder.brick, tint, span * (j / n - 0.5), 1.588, 0.235, 0.332, 3.315, 0.204);
            }
        }

        const sign = key === 'vita';
        const size = Math.max(2.441, (leaves * span) / n + 0.591);
        deck(builder, pos, size, offset);

        if (sign) {
            for (const s of [-1, 1]) {
                box(metal, 0xa6_66_45, pos + s * size * 0.5, 1.53, 1.47, 0.112, 3.18, 0.112);
                buildAirConditioner(builder, pos + s * size * 0.92, 2.732, 0.28);
            }
        }
    }

    const over = key === 'vita' ? 0.391 : 0;
    box(metal, frame, 0, h - 0.758, 0.13 + front * 0.5, w, 0.081, front + 0.27);
    box(metal, color, 0, y + over * 0.5, front * 0.5, w + 0.008, 0.814 + over, front);
    level(247);

    if (w > 6.36) {
        const cuts = Math.ceil(w / 1.472);

        for (let i = 1; i < cuts; i++) {
            box(metal, color, (i * w) / cuts - w * 0.5, y, front + 0.009, 0.012, 0.807, 0.036);
        }
    }

    if (key === 'bakery') {
        for (let i = 0; i < 41; i++) {
            const u = w * ((i + 0.5) / 41 - 0.5);

            box(
                metal,
                i % 2 ? 0xef_e3_c9 : white,
                u,
                h - 0.825,
                front + 0.166,
                w / 41,
                0.229,
                0.465,
                0,
                0.327,
            );
        }
    }

    buildEntryLights(
        builder,
        pos,
        h - 0.826,
        front * 0.746,
        Math.min(w * 0.624, 3.37),
        Math.ceil(w / 10),
    );

    level();
    const z = front + 0.093;

    if (shade) {
        box(metal, purple, 0, h - 0.766, front + 0.012, w, 0.169, 0.087);
    }

    if (key === 'dixy') {
        buildChainLetters(builder, 'dixy', w * 0.103, y, z, 6.617, 0.932, 'ffffff');

        if (num === 3) {
            buildChannelLetters(
                builder,
                'КОФЕ',
                -w * 0.319,
                y,
                z,
                1.918,
                0.331,
                white,
                iron,
                0.088,
            );
        }

        for (let j = -1; j < 2; j++) {
            buildPyaterochkaPoster(builder, 1 - j, -2.613 + j * 5.744, 1.625, 0.323, 0.867, 1.097);
        }
    } else if (key === 'butchery') {
        for (let i = 0; i < 2; i++) {
            const u = w * (-0.165 + i * 0.31);
            builder.orb(builder.metal, 0x3c_94_2f, u, y, z + 0.016, 0.578, 0.578, 0.102, 20);
            builder.panel(builder.letters('♧'), white, u, y, z + 0.132, 0.697, 0.671);
        }

        buildChannelLetters(
            builder,
            'ОТДОХНИ',
            -w * 0.32,
            y,
            z,
            5.673,
            0.547,
            0x9b_22_2a,
            white,
            0.112,
        );

        buildChannelLetters(builder, 'КУУЛКЛЕВЕР', 0, y, z, 7.678, 0.512, 0x43_86_18, white, 0.118);

        buildChannelLetters(
            builder,
            'МЯСНОВЪ',
            w * 0.317,
            y,
            z,
            6.258,
            0.571,
            0x85_2d_2c,
            silver,
            0.127,
        );
    } else if (key === 'jeans') {
        for (const [u, label, size] of [
            [-0.439, 'sign', 1.117],
            [-0.273, 'children', 3.015],
            [-0.098, 'jeans', 5.862],
            [0.062, 'sign', 1.146],
            [0.204, 'gio', 4.212],
            [0.394, 'children', 2.472],
        ]) {
            show(label, u * w, y, z, size, label === 'sign' ? 0.862 : 0.675);
        }

        box(metal, red, 0, h - 0.764, front + 0.01, w, 0.108, 0.122);
    } else if (key === 'cityDrug') {
        show('plus', 0.097 * w, y, z, 7.374, 0.876);

        for (const s of [-1, 1]) {
            const u = s * (w * 0.5 - 0.699);

            for (const k of [0, 1]) {
                box(
                    builder.lamp,
                    builder.light(0x86_fc_72, 1.28),
                    u,
                    y,
                    z + 0.061 + 0.01 * k,
                    k ? 0.963 : 0.289,
                    k ? 0.298 : 0.957,
                    0.127,
                );
            }
        }

        for (const x of [w * 0.212, w * 0.39]) {
            buildPyaterochkaPoster(builder, 0, x, 1.6, 0.347, 0.742, 1.076);
        }
    } else if (key === 'capitalDrug') {
        show('stoli', -0.387, y, z, 7.435, 0.807);

        for (const k of [0, 1]) {
            box(
                builder.lamp,
                builder.light(0x00_b4_62, 1.571),
                w * 0.426,
                y,
                z + 0.148 + 0.016 * k,
                k ? 1.035 : 0.316,
                k ? 0.342 : 1.054,
                0.129,
            );
        }
    } else if (key === 'bristol') {
        show('discount', -w * 0.245, y, z, w * 0.46, 0.745);
        buildChainLetters(builder, key, w * 0.219, y, z, w * 0.445, 0.917, 'fff7e2');
    } else if (key === 'post' || key === 'berries' || key === 'ozon') {
        if (key === 'post') {
            buildChainLetters(builder, 'post', 0, y, z, 6.317, 0.79);
            postBox(builder, pos + 1.79, 0.416, offset);
        } else {
            show(key === 'berries' ? 'wb' : 'order', 0, y, z, w * 0.847, 0.608);
        }
    } else {
        const width = Math.min(w * 0.86, key === 'bouquet' || key === 'textile' ? 10.371 : 6.303);

        if (key === 'travel') {
            show(key, -w * 0.153, y, z, w * 0.598, 0.747);
            show('optician', w * 0.303, y, z, w * 0.381, 0.696);
        } else {
            show(key, 0, y + over * 0.716, z, width, 0.78);
        }

        if (key === 'bouquet') {
            buildShowcase(builder, 15, -w * 0.312, 1.688, 0.336, 1.507, 1.928);

            const face = builder.graphic('avenue-all-day', 256, 256, ctx => {
                ctx.fillStyle = '#fe6417';
                ctx.beginPath();
                ctx.arc(128, 128, 121, 0, PI * 2);
                ctx.fill();
                ctx.fillStyle = 'white';
                ctx.font = '900 147px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('24', 128, 180);
            });

            builder.panel(face, white, 0, 1.78, 0.347, 1.224, 1.224);
        } else if (key === 'bakery') {
            buildShowcase(builder, 12, -w * 0.312, 1.827, 0.326, 1.108, 1.423);
        }
    }
};

const loading = (builder, span, top) => {
    const {box, concrete, matte, metal} = builder;
    const length = span * 0.711;
    box(concrete, stone, 0, 0.213, 0.177, span, 0.982, 0.592);
    box(matte, 0x56_59_5d, 0, 1.768, 0.092, length, 2.618, 0.132);

    for (let i = 0; i < 15; i++) {
        box(metal, 0x95_97_97, 0, 0.653 + i * 0.162, 0.17, length, 0.142, 0.043);
    }

    box(metal, iron, 0, top - 0.659, 0.377, length + 0.73, 0.143, 1.387, 0, 0.151);

    for (const s of [-1, 1]) {
        box(metal, ash, s * length * 0.5, 1.721, 0.173, 0.162, 2.667, 0.131);
        box(metal, red, s * (length * 0.5 - 0.34), 1.811, 0.24, 0.25, 0.268, 0.034);
    }
};

// a shallow retail wing extends the main block, with separate loading bays in the courtyard
export const buildAvenueRetailWings = (builder, building, [x0, z0, x1, z1], core, s) => {
    const {box, matte, metal, level} = builder;
    const num = Number(building.number);
    const n = num * 11 + s + 19;
    const w = x1 - x0;
    const d = z1 - z0;
    const x = (x0 + x1) * 0.5;
    const z = (z0 + z1) * 0.5;
    const y = builder.ground(x, z1);
    const h = 3.864 + (n % 3) * 0.081;

    let tint;

    if (num === 1) {
        tint = 0xe2_de_ce;
    } else if (num === 7) {
        tint = 0xb7_b5_af;
    } else {
        tint = num === 3 ? 0xe9_b5_96 : 0xb8_ab_96;
    }

    let cladding;

    if (num === 3) {
        cladding = wallFinish.brick;
    } else {
        cladding = num === 1 ? wallFinish.whiteBrick : wallFinish.slab;
    }

    const term = arcades[num][s < 0 ? 0 : 1];
    const show = letterset(builder);

    const band = term[0][3],
        other = tint;

    const wall = (l, k) => {
        buildElevation(builder, {
            w: l,
            n: Math.round(l / 3.6),
            width: 0,
            h: h + 0.996,
            base: -0.996,
            tile: cladding,
            kind: wallStyle.flat,
            color: tint,
            seed: building.seed + 0.174 * k,
        });

        box(metal, k === 1 ? band : other, 0, h - 0.276, 0.043, l + 0.073, 0.523, 0.188);
        box(matte, 0xd7_d1_c5, 0, h + 0.01, 0.06, l + 0.248, 0.116, 0.29);
        box(builder.concrete, stone, 0, -0.078, 0.014, l + 0.089, 0.396, 0.128);
    };

    box(matte, 0x64_5f_5b, x, y + h - 0.151, z, w + 0.086, 0.197, d + 0.094);

    for (const side of [-1, 1]) {
        box(matte, ash, x + side * (w * 0.5 - 0.102), y + h + 0.029, z, 0.241, 0.179, d + 0.029);
        box(metal, iron, x + side * 6.097, y + h + 0.417, z + 0.52, 2.682, 0.974, 1.83);
    }

    builder.pose(x, y, z1, 0, () => {
        wall(w, 1);
        let lo = -w * 0.5;

        for (const [key, fraction, id, color] of term) {
            const width = w * fraction;

            builder.pose(lo + width * 0.5, 0, 0, 0, () =>
                drawFront(builder, num, key, id, color, width, h, show),
            );

            lo += width;
        }

        level(198);

        for (let j = 0; j < Math.ceil(w / 2.1); j++) {
            const u = ((j + 0.5) * w) / Math.ceil(w / 2.1) - w * 0.5;

            box(
                builder.concrete,
                stone,
                u,
                -0.146,
                0.614,
                w / Math.ceil(w / 2.1) - 0.008,
                0.401,
                1.341,
            );
        }

        level();
    });

    const edge = s < 0 ? x0 : x1;

    builder.pose(edge, y, z, -s * PI * 0.5, () => {
        wall(d, 0);
        returnWall(builder, num, s, d, h, show);
        buildRainPipe(builder, d * 0.5 - 0.414, h, 0.126);
        buildRainPipe(builder, -d * 0.5 + 0.426, h, 0.126);
    });

    const depth = z1 - core[3];

    builder.pose(edge - s * w, y, z1 - depth * 0.5, s * PI * 0.5, () => {
        wall(depth, 2);

        let returns;

        if (num === 3) {
            returns = 0x99_71_49;
        } else if (num === 11) {
            returns = navy;
        } else if (num === 7) {
            returns = green;
        } else {
            returns = num === 5 ? 0x00_69_52 : grey;
        }

        const id = term[s < 0 ? term.length - 1 : 0][2];

        buildShopBay(builder, 0, 0.139, depth - 0.98, 0.113, h - 1.08, {
            id,
            n: Math.round(depth / 1.82),
            sill: 0.531,
            frame: ash,
        });

        box(metal, returns, 0, h - 0.419, 0.123, depth + 0.178, 0.915, 0.438);

        if (num === 3 && s < 0) {
            buildChannelLetters(
                builder,
                'ТАБАК',
                0,
                h - 0.418,
                0.426,
                3.291,
                0.459,
                white,
                iron,
                0.076,
            );
        }

        if (num === 5) {
            show('repair', 0, h - 0.413, 0.413, 4.478, 0.853);
        }
    });

    const gap = Math.abs(edge - core[s < 0 ? 0 : 2]);

    builder.pose(edge - s * gap * 0.5, y, z0, PI, () => {
        wall(gap, 2);
        level(227);
        builder.pose(s * gap * 0.267, 0, 0, 0, () => loading(builder, 8.318, h));
        builder.pose(-s * gap * 0.182, 0, 0, 0, () => loading(builder, 6.121, h));

        for (const j of [1, 2, 3, 4]) {
            const innerX = (j - 2.5) * 2.327;
            box(metal, 0x7d_84_85, innerX, 0.527, 0.931, 1.644, 1.034, 1.037);

            box(
                metal,
                j % 2 ? 0x31_57_47 : 0x57_53_4c,
                innerX,
                1.029,
                0.931,
                1.751,
                0.106,
                1.084,
                0,
                0.071,
            );
        }

        level();
    });
};
