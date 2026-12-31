import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawMagnitLogo} from '../../../../city/shops/retail-logos.js';
import {buildGardenTable, buildFlowerPot} from '../../../../city/shops/summer-terrace.js';

import {
    podlipkiVestaWalls,
    podlipkiVestaPosts,
    podlipkiVestaTables,
    podlipkiVestaTubs,
    podlipkiVillaTubs,
} from './station-square-plan.js';
import {buildVestaCounter} from './vesta-counter.js';

const blue = 0x15_58_a5;
const cobalt = 0x06_43_83;
const navy = 0x12_37_5a;
const slate = 0x56_59_5f;
const iron = 0x31_34_3c;
const white = 0xff_f9_f0;
const milk = 0xe3_e2_d9;
const pink = 0xd5_1b_68;
const red = 0xe0_18_28;
const cream = 0xff_df_96;
const apricot = 0xf1_5f_1a;
const cafe = 0x47_36_33;
const bark = 0x74_44_26;
const brown = 0x5c_40_2c;

const tenants = [
    ['ФОТО', '183b5e', 'ffffff', 'ЦЕНТР ФОТОУСЛУГ И ПЕЧАТИ', 'normal 103px Arial'],
    'farmLand',
    ['МАГНИТ', 'e5182b', 'fffaf1', '', '900 89px Arial', drawMagnitLogo],
    ['КОСМЕТИК', 'd51b68', 'fffaf1', '', '900 80px Arial', drawMagnitLogo],
    ['farmLend.ru', '34743a', 'ffffff', '', 'bold 81px Arial'],
    ['ОПТИКА', '493459', 'fffdfa', '', 'normal 83px Arial'],
    [
        'Мясной дом',
        '17181e',
        '95ca38',
        'СЕТЬ МЯСНЫХ ФЕРМЕРСКИХ МАГАЗИНОВ',
        'italic bold 96px Arial',
    ],
    ['Ломбард', '117140', 'ffdd5f'],
    ['История со вкусом', '3b3334', 'f5efdd', '', 'normal 83px Georgia'],
    ['ПЕКАРНЯ ШАУРМА ШАШЛЫК', '422b27', 'ff727a'],
    ['Салон связи', '15151c', 'ffffff'],
    ['МЕСТО ДЛЯ РЕКЛАМЫ', '163474', 'ffffff'],
    ['ВЕСТА', 'ffeee4', '273451', 'ТОРГОВАЯ ГАЛЕРЕЯ'],
    ['СКИДКА 10%', '362f2e', 'f4e3bf'],
    ['МИКС', '142127', 'ee5985', 'ПОДКЛЮЧИТЬ ПОДПИСКУ'],
    ['МЕНЮ', 'efe1d9', '593428'],
    ['АРЕНДА', 'f6ecda', 'a42121', 'ТОРГОВАЯ ГАЛЕРЕЯ'],
    ['КОЛБАСЫ', '352929', 'fef3df'],
    ['ПЕКАРНЯ ВЕСТА', '17528c', 'fffbce', 'ЧЕБУРЕКИ'],
    ['ЧЕБУРЕКИ ВЕСТА', 'f6f5f0', 'b51c2a', 'История со вкусом'],
    ['9–21', '164fa0', 'ffaa2e'],
];

const nameOnRoof = (builder, x, y, z, w, a) => {
    const {box, metal, lamp} = builder;

    builder.pose(x, y, z, a, () => {
        for (const s of [-1, 1]) {
            const u = s * w * 0.42;
            box(metal, iron, u, 0.912, 0, 0.071, 1.836, 0.068);
            builder.rod(metal, slate, [u, 0, -1.621], [u, 1.822, -0.015], 0.05);

            box(
                lamp,
                builder.light(s > 0 ? blue : 0xd4_3a_32),
                -w * 0.428 + (s > 0 ? 0.258 : 0),
                1.363,
                0.062,
                0.395,
                0.952,
                0.168,
            );
        }

        for (const h of [0.822, 1.529]) {
            box(metal, slate, 0, h, -0.072, w, 0.049, 0.043);
        }

        buildChannelLetters(
            builder,
            'ТОРГОВАЯ ГАЛЕРЕЯ',
            0.236,
            0.476,
            0.071,
            w * 0.838,
            0.214,
            white,
            iron,
            0.072,
        );

        buildChannelLetters(
            builder,
            'ВЕСТА',
            w * 0.064,
            1.265,
            0.032,
            w * 0.79,
            1.016,
            0x1f_76_b4,
            0x12_37_4b,
            0.215,
        );
    });
};

// the low courses of split stone and the six tapering crowns frame the crossing
const villaPlanters = (builder, base) => {
    const {box, matte, level, drum} = builder;

    for (const [i, x] of podlipkiVillaTubs.entries()) {
        const z = 2.361;
        box(matte, 0x51_4b_44, x, base + 0.244, z, 0.569, 0.531, 0.559);
        const height = 1.382 + 0.087 * Math.sin(i * 12.361);

        drum(
            matte,
            0x2d_50_22,
            x,
            base + 0.497 + height * 0.384,
            z,
            0.326,
            height * 0.819,
            0.242,
            9,
        );

        drum(
            matte,
            0x49_70_25,
            x,
            base + 0.497 + height * 0.836,
            z,
            0.255,
            height * 0.552,
            0.061,
            9,
        );

        level(155);

        for (let j = 0; j < 7; j++) {
            box(
                matte,
                j % 2 ? 0x82_78_6b : 0x67_5e_58,
                x + 0.021 * Math.sin(j),
                base + 0.036 + j * 0.072,
                z,
                0.581,
                0.055,
                0.574,
            );

            const a = 2.39 * j;

            builder.orb(
                matte,
                j % 3 ? 0x3e_67_25 : 0x56_77_31,
                x + Math.cos(a) * 0.147,
                base + 0.894 + j * 0.118,
                z + Math.sin(a) * 0.148,
                0.201 - 0.011 * j,
                0.373,
                0.192 - 0.01 * j,
                6,
            );
        }

        level();
    }
};

const villa = (builder, w, base, sign) => {
    const {box, metal, matte} = builder;

    buildShopBay(builder, 0, 0.074, w - 0.121, base + 0.232, 2.994, {
        n: 7,
        door: 3,
        id: 11,
        sill: 0.388,
        doorFrame: blue,
        frame: cobalt,
        leaves: 1,
    });

    box(metal, cafe, 0, base + 3.696, 0.117, w + 0.33, 1.416, 0.467);
    box(metal, cafe, 0, base + 2.626, 0.281, w - 2.141, 0.716, 0.253);
    sign(8, 0, base + 2.659, 0.427, 5.486, 0.634, 0.01);

    for (const [i, t] of ['ВИЛЛА', 'ПОДЛИПКИ'].entries()) {
        buildChannelLetters(
            builder,
            t,
            0.322,
            base + 3.973 - i * 0.431,
            0.362,
            i ? 2.54 : 1.75,
            0.338,
            white,
            brown,
            0.087,
        );
    }

    for (const x of [-1.849, -1.108]) {
        box(metal, cream, x, base + 3.758, 0.427, 0.118, 0.818, 0.104);
    }

    box(metal, cream, -1.481, base + 3.668, 0.447, 0.344, 0.551, 0.081);
    box(metal, brown, -1.481, base + 3.664, 0.486, 0.218, 0.476, 0.039);

    for (let i = 0; i < 4; i++) {
        for (const side of [-1, 1]) {
            builder.rod(
                metal,
                cream,
                [-1.481, base + 3.524 + i * 0.088, 0.518],
                [-1.481 + side * 0.093, base + 3.565 + i * 0.088, 0.518],
                0.022,
            );
        }
    }

    for (const y of [3.419, 4.097]) {
        box(metal, cream, -1.481, base + y, 0.429, 0.775, 0.135, 0.107);
    }

    box(metal, brown, 0, base + 3.079, 0.651, 2.21, 0.085, 1.335, 0, 0.079);

    for (let i = 0; i < 3; i++) {
        box(
            builder.concrete,
            slate,
            0,
            base + 0.036 + i * 0.091,
            0.873 - 0.348 * i,
            3.975,
            0.105,
            0.357,
        );
    }

    box(matte, iron, 0, base + 0.052, 0.182, 2.587, 0.148, 0.39);
    builder.panel(builder.letters('11–22'), cream, 0, base + 1.907, 0.254, 0.699, 0.135);
    villaPlanters(builder, base);
};

const coffee = 0x38_28_20;

const poster = (builder, sign, key, x, y, z, width = 0.974) => {
    builder.box(builder.metal, navy, x, y, z, width + 0.147, 1.453, 0.047);

    builder.box(
        builder.matte,
        key === 16 || key === 12 ? 0xee_e9_e1 : coffee,
        x,
        y,
        z + 0.035,
        width,
        1.331,
        0.044,
    );

    sign(key, x, y + 0.31, z + 0.069, width, 0.421, 0);

    for (let i = 1; i < 5; i++) {
        builder.box(
            builder.matte,
            key === 16 || key === 12 ? 0x46_61_76 : 0xc2_aa_8d,
            x,
            y + 0.157 - i * 0.129,
            z + 0.071,
            width * (i === 4 ? 0.373 : 0.687),
            i === 4 ? 0.083 : 0.031,
            0.009,
        );
    }
};

// the frames with the paper menus alternate with clear panes
const shopGlass = (builder, sign, left, right, base, id, n, posters = []) => {
    const w = right - left;

    buildShopBay(builder, (left + right) * 0.5, 0.083, w - 0.03, base + 0.102, 2.911, {
        n,
        id,
        frame: cobalt,
        sill: 0.268,
        transom: 2.182,
        tint: 0x9c_a5_b5,
    });

    const step = w / n;
    const {box, metal} = builder;
    box(metal, navy, (left + right) * 0.5, base + 0.218, 0.161, w, 0.342, 0.111);
    builder.level(195);

    for (let i = 0; i < posters.length; i++) {
        const x = left + (i * 2 + 0.5) * step;
        box(metal, blue, x, base + 2.661, 0.199, step - 0.061, 0.707, 0.106);
        poster(builder, sign, posters[i], x, base + 1.411, 0.251, Math.min(1.071, step - 0.089));
    }

    builder.level();
};

const cafeFascia = (builder, x, w, base, side) => {
    const {box, metal, matte} = builder;
    const y = base + 3.717;
    const u = x + side * 1.099;
    box(metal, cafe, x, y, 0.113, w + 0.057, 1.421, 0.474);

    buildChannelLetters(
        builder,
        'КАФЕ',
        x - 0.471 * side,
        y,
        0.367,
        1.831,
        0.503,
        white,
        bark,
        0.099,
    );

    builder.orb(metal, brown, u, y, 0.394, 0.508, 0.514, 0.116, 20);
    builder.orb(matte, white, u, y, 0.442, 0.456, 0.471, 0.097, 20);
    builder.panel(builder.letters('11–22'), iron, u, y, 0.547, 0.629, 0.231);
};

const terrace = (builder, sign, base) => {
    const {box, metal, matte, light, level, lamp, rod} = builder;
    const mid = -11.977;

    buildShopBay(builder, mid, 0.078, 8.398, base + 0.096, 2.538, {
        n: 8,
        id: 4,
        door: 6,
        frame: coffee,
        doorFrame: brown,
        sill: 0.266,
        transom: 2.174,
    });

    box(matte, coffee, mid, base + 2.704, 0.159, 8.532, 0.647, 0.269);
    sign(9, mid, base + 2.766, 0.316, 8.238, 0.497, 0.022);
    box(metal, brown, mid, base + 2.428, 0.948, 8.562, 0.083, 1.866, 0, 0.108);
    box(metal, coffee, mid, base + 2.278, 1.862, 8.561, 0.126, 0.063);

    for (const u of podlipkiVestaTables) {
        buildGardenTable(builder, u, 0.846, base, {tone: iron, seat: bark});
    }

    for (const u of podlipkiVestaTubs) {
        buildFlowerPot(builder, u, 2.735, base, 0, 1.466, coffee);
    }

    level(177);

    for (let j = 0; j <= 8; j++) {
        const u = mid + (j - 4) * 1.01;

        if (j % 2 === 0) {
            rod(metal, iron, [u, base + 1.83, 0.133], [u, base + 2.317, 1.807], 0.031);
        }

        box(metal, iron, u, base + 2.206, 1.613, 0.015, 0.201, 0.015);
        builder.orb(lamp, light(0xff_df_8f), u, base + 2.097, 1.613, 0.067, 0.072, 0.062, 6);

        for (let i = 0; i < 4; i++) {
            builder.orb(
                lamp,
                light(0xff_db_9c),
                u,
                base + 1.14 + 0.27 * i,
                0.247,
                0.031,
                0.033,
                0.026,
                5,
            );
        }

        if (j % 2 === 1) {
            const x = u - 0.376;

            for (const s of [-1, 1]) {
                rod(
                    metal,
                    iron,
                    [x, base + 2.252, 1.617],
                    [x + s * 0.186, base + 1.874, 1.617],
                    0.015,
                );
            }

            builder.drum(matte, bark, x, base + 1.791, 1.617, 0.136, 0.164, 0.217, 9);

            for (let k = 0; k < 8; k++) {
                const angle = Math.PI * k * 0.25;

                const v = x + 0.16 * Math.cos(angle),
                    z = 1.617 + 0.149 * Math.sin(angle);

                builder.orb(matte, 0x46_70_39, v, base + 1.923, z, 0.112, 0.129, 0.114, 5);

                builder.orb(
                    matte,
                    k % 3 ? 0xcb_33_3c : 0xff_e6_c4,
                    v,
                    base + 1.996,
                    z,
                    0.067,
                    0.071,
                    0.074,
                    5,
                );
            }
        }
    }

    level();
};

const pharmacy = (builder, sign, base) => {
    const {box, metal, lamp, light} = builder;
    const y = base + 3.689;
    sign(0, -14.575, y, 0.397, 3.019, 0.749, 0.041);
    sign(1, -12.003, y, 0.396, 1.611, 0.501, 0.04);
    buildChannelLetters(builder, 'АПТЕКА', -9.212, y, 0.367, 3.417, 0.606, white, iron, 0.114);
    sign(4, -5.976, y, 0.429, 2.241, 0.497, 0.077);
    box(metal, milk, -4.342, y, 0.831, 0.137, 0.171, 0.998);
    box(metal, cobalt, -4.342, y, 0.392, 0.217, 0.472, 0.195);

    for (const [w, h] of [
        [0.366, 0.971],
        [0.992, 0.387],
    ]) {
        box(lamp, light(0x5b_c3_39), -4.342, y, 1.206, 0.134, h, w);
    }
};

const chainsFascia = (builder, sign, x, base, w, cosmetic, arrow = false) => {
    const {box, metal, rod} = builder;
    const y = base + 3.71;
    const inset = arrow ? 0.653 : 0;
    box(metal, cosmetic ? pink : red, x, y, 0.114, w + 0.013, 1.422, 0.477);
    sign(cosmetic ? 3 : 2, x + inset * 0.5, y, 0.378, w - 0.341 - inset, 0.702, 0.017);

    if (arrow) {
        const u = x - w * 0.5 + 0.449;
        box(metal, white, u + 0.126, y, 0.406, 0.515, 0.088, 0.084);

        for (const dir of [-1, 1]) {
            rod(metal, white, [u - 0.176, y, 0.411], [u + 0.042, y + dir * 0.204, 0.411], 0.084);
        }
    }
};

// the upper band advertises shops inside the gallery, above independent street windows
const front = (builder, sign, w, base) => {
    const {box, metal, lamp, light} = builder;
    const left = -w * 0.5;
    const right = w * 0.5;
    const y = base + 3.71;
    buildCladdingSheets(builder, 0x78_80_87, left + 0.262, 0.135, 0.557, base, 3.102, 0.702, 0.614);
    terrace(builder, sign, base);
    shopGlass(builder, sign, -7.77, -4.472, base, 2, 3, [16, 11]);
    sign(5, -6.116, base + 2.659, 0.392, 3.302, 0.648);
    shopGlass(builder, sign, -4.472, 2.691, base, 29, 7, [12, 14, 16]);
    box(metal, 0x15_15_1c, -0.897, base + 2.671, 0.262, 7.166, 0.651, 0.204);
    sign(10, -2.962, base + 2.753, 0.379, 1.61, 0.278, 0);
    builder.panel(builder.letters('t2'), white, 1.8, base + 2.641, 0.377, 1.014, 0.633);
    buildShutter(builder, 4.412, 0.089, 3.314, base + 0.089, 2.261, cobalt, true);
    sign(6, 4.412, base + 2.662, 0.402, 3.385, 0.645);
    shopGlass(builder, sign, 6.141, 12.331, base, 6, 7, [17, 13, 16]);
    sign(7, 9.247, base + 2.658, 0.387, 5.641, 0.659);
    shopGlass(builder, sign, 12.331, right, base, 11, 5, [15, 13]);

    box(metal, cobalt, (left - 1.189) * 0.5, y, 0.112, -1.189 - left, 1.421, 0.479);
    pharmacy(builder, sign, base);
    buildChannelLetters(builder, 'OZON', -2.81, y, 0.367, 2.53, 0.454, white, 0xa3_37_5f, 0.107);
    chainsFascia(builder, sign, 1.024, base, 4.426, false);
    chainsFascia(builder, sign, 5.411, base, 4.348, true);
    box(metal, red, 9.077, y, 0.114, 2.984, 1.419, 0.477);
    buildChannelLetters(builder, 'МТС', 9.077, y, 0.366, 2.317, 0.709, white, brown, 0.116);
    box(metal, cobalt, 11.715, y, 0.114, 2.292, 1.421, 0.477);
    cafeFascia(builder, (right + 12.861) * 0.5, right - 12.861, base, -1);

    builder.level(171);

    for (let x = -15.719; x < 16.499; x += 1.608) {
        box(lamp, light(0xff_f0_cf), x, base + 2.989, 0.316, 0.106, 0.043, 0.088);
    }

    builder.level();
};

const taxiSide = (builder, w, base, sign) => {
    const {box, metal} = builder;
    const left = -w * 0.5;
    shopGlass(builder, sign, left, -2.938, base, 11, 7, [13, 15, 13, 16]);
    cafeFascia(builder, left + 1.748, 3.497, base, 1);
    chainsFascia(builder, sign, -3.137, base, 5.276, false, true);
    chainsFascia(builder, sign, 1.842, base, 4.682, true);
    const width = w * 0.5 - 4.183;
    box(metal, blue, 4.183 + width * 0.5, base + 3.71, 0.114, width + 0.008, 1.422, 0.477);

    buildChannelLetters(
        builder,
        'ПЕКАРНЯ ВЕСТА',
        4.183 + width * 0.5,
        base + 3.711,
        0.368,
        width - 0.507,
        0.427,
        white,
        navy,
        0.095,
    );

    buildVestaCounter(builder, w, base, sign);
};

const serviceBay = (builder, base) => {
    const {box, metal, glass, rod} = builder;
    box(metal, 0x93_99_9b, 6.675, base + 1.486, 0.847, 3.126, 3.257, 1.699);
    box(metal, cobalt, 6.675, base + 3.176, 0.905, 3.217, 0.154, 1.923);
    box(metal, navy, 6.675, base + 2.017, 1.709, 2.428, 1.654, 0.119);
    box(glass, 0x30_3b_48, 6.675, base + 2.017, 1.782, 2.292, 1.505, 0.048);
    builder.level(164);

    for (let i = 0; i < 4; i++) {
        const x = 5.81 + i * 0.573;

        for (const d of [-1, 1]) {
            rod(
                metal,
                slate,
                [x - 0.281 * d, base + 1.322, 1.833],
                [x + 0.281 * d, base + 2.702, 1.833],
                0.03,
            );
        }
    }

    builder.level();
};

const tiledWall = (builder, i, w, base, top) => {
    const {box, metal, matte} = builder;
    const h = (top - base) / 7;
    const end = w * 0.5;
    const tiled = 0x9b_a0_a2;
    const edge = 0x46_4d_57;

    for (let j = 0; j < 7; j++) {
        const band = j === 0 || j === 4 || j === 6;
        const width = !band && i === 5 && j < 4 ? w - (4 - j) * 0.897 : w;
        const y = base + j * h;

        buildCladdingSheets(
            builder,
            band ? edge : tiled,
            (width - w) * 0.5,
            0.084,
            width,
            y,
            h - 0.012,
            0.89,
            h,
        );

        if (width < w) {
            box(metal, edge, width * 0.5, y + h * 0.5, 0.014, w - width, h, 0.143);
        }
    }

    if (i === 4) {
        box(metal, cobalt, 0, top - 0.713, 0.102, w + 0.393, 1.441, 0.482);
    } else if (i === 5) {
        const x = -end + 8.891;
        const y = base + 4.49 * h;
        box(matte, iron, x, y, 0.127, 2.145, h, 0.057);

        for (let j = -3; j <= 3; j++) {
            box(metal, slate, x, y + 0.081 * j, 0.169, 2.145, 0.042, 0.076, 0, 0.352);
        }

        for (let u = -end + 2.441; u < end; u += 6.883) {
            box(metal, iron, u, y + 0.204, 0.184, 0.083, 0.237, 0.221);
            builder.drum(metal, iron, u, y + 0.154, 0.305, 0.149, 0.106, 0.04, 5);

            builder.drum(
                builder.lamp,
                builder.light(0xff_dc_9d),
                u,
                y + 0.043,
                0.305,
                0.053,
                0.145,
                0.096,
                5,
            );
        }
    } else if (i === 0) {
        serviceBay(builder, base);

        for (const x of [-2.982, -0.54, 1.375, 3.972]) {
            buildCondenser(builder, x, base + 3.125, 0.059);
        }

        buildRainPipe(builder, -end + 0.184, top - base - 0.146, 0.209, base + 0.071);
    }
};

const chains = builder => {
    const {metal, rod, drum, level, ground} = builder;
    level(193);

    for (const row of podlipkiVestaPosts) {
        for (const [i, [x, z]] of row.entries()) {
            const y = ground(x, z);

            streetPart(
                builder,
                x,
                z,
                'bollard',
                () => {
                    drum(metal, cobalt, x, y + 0.498, z, 0.054, 1.032, 0.053, 7);

                    for (const h of [0.425, 0.867, 1.012]) {
                        drum(metal, apricot, x, y + h, z, 0.061, 0.037, 0.063, 7);
                    }

                    builder.orb(metal, apricot, x, y + 1.061, z, 0.069, 0.077, 0.069, 6);

                    const half = (to, k) => {
                        if (!to) {
                            return;
                        }

                        const [u, v] = to,
                            b = ground(u, v) - y;

                        let last = [x, y + 0.942, z];

                        for (let j = 1; j <= 4; j++) {
                            const t = j / 8;

                            const next = [
                                x + t * (u - x),
                                y + 0.942 + t * b - t * (1 - t) * k,
                                z + t * (v - z),
                            ];

                            rod(metal, milk, last, next, 0.036, 0.032);
                            last = next;
                        }
                    };

                    half(row[i - 1], 1.103);
                    half(row[i + 1], 1.103);
                },
                y,
            );
        }
    }

    level();
};

export const buildPodlipkiVesta = builder => {
    const {box, metal, ground} = builder;
    const sign = buildStoreStrips(builder, 'grabina-vesta', tenants);
    const base = ground(55, -61.989);

    buildArcadeShell(builder, podlipkiVestaWalls, base + 4.419, 0x84_95_9f, (i, w, floor) => {
        if (i === 1) {
            taxiSide(builder, w, floor, sign);
        } else if (i === 2) {
            villa(builder, w, floor, sign);
        } else if (i === 3) {
            front(builder, sign, w, floor);
        } else if (i === 0 || i === 4 || i === 5) {
            tiledWall(builder, i, w, floor, base + 4.419);
        } else {
            box(
                metal,
                cobalt,
                0,
                (base + 4.419 + floor) * 0.5,
                0.033,
                w + 0.011,
                base + 4.419 - floor,
                0.106,
            );

            if (i === 7) {
                buildShutter(builder, 6.682, 0.091, 1.377, floor + 0.024, 2.117, milk);
                buildRainPipe(builder, -w * 0.5 + 0.173, 4.114, 0.186, floor + 0.077);
            }
        }
    });

    nameOnRoof(builder, 56.416, base + 4.421, -62.511, 5.491, -0.0116);

    for (let j = 0; j < 4; j++) {
        box(metal, slate, 15 + j * 7.771, base + 4.574, -69.716, 3.683, 0.396, 2.951);
    }

    chains(builder);
};
