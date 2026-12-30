import {Color} from 'three';

import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const zinc = 0x9b_9a_91;
const white = 0xe6_e5_e3;
const charcoal = 0x22_25_2c;
const red = 0xb7_26_28;
const biscuit = new Color(0xff_f6_d2).multiplyScalar(1.745);
const straw = new Color(0xff_f5_bb).multiplyScalar(1.752);
const china = new Color(0xe4_eb_e2).multiplyScalar(1.978);
const H = 8.203;

// one painted directory for the four shop buildings
const boards = [
    ['ВЕРСАЛЬ', 'парикмахерская', '#622941'],
    ['ЖАЛЮЗИ', 'на заказ', '#f0c958', '#612332'],
    ['ФОТО', 'копировальный центр', '#9d2c28'],
    ['ЛИРА', 'дом текстиля', '#065262'],
    ['МЕБЕЛЬ', 'ПО РАЗМЕРАМ', '#1f4575'],
    ['РЕМОНТ', 'ЧАСЫ • ОБУВЬ', '#495386'],
    ['АВТОШКОЛА', 'перекрёсток', '#eee2d5', '#b72926'],
    ['турагентство', 'ОТПУСК', '#1d4c83', '#ffe196'],
    ['ТОРГОВЫЙ КОМПЛЕКС', 'МЕГАПОЛИС 2', '#982829', '#ffe9b9'],
    ['Пивная №1', 'сеть магазинов', '#2d2726'],
    ['ОВОЩИ', 'и фрукты', '#6a2a3b', '#ffe6cf'],
    ['САЛОН', 'ПАРИКМАХЕРСКАЯ', '#eed4c0', '#a52436'],
    ['КОФЕЙНЯ', 'десерты  •  выпечка', '#1e2025'],
    ['КОСМО КОФЕ', '', '#282a2d'],
    ['ЗООМАГАЗИН', 'У МЕНЯ ЛАПКИ', '#3d4641', '#fcdeb8'],
    ['ОПТИКА', 'ОЧКИ И ЛИНЗЫ', '#f3e7dd', '#256642'],
    ['МУЖСКАЯ ОДЕЖДА', '', '#322c34', '#ffe9dc'],
    ['СДЭК', 'пункт выдачи', '#16855d'],
    ['ЦВЕТЫ • ДАЧА', '', '#3e5228'],
    ['РЭЙ', 'галерея', '#e4dfcb', '#273137'],
    ['АПТЕКА', '', '#19683e'],
    ['Здравсити', 'аптека', '#f7f6ec', '#206246'],
    ['МЕЧТА', 'ОДЕЖДА', '#4c202d'],
    ['КНИГИ', 'для всей семьи', '#29669a'],
    ['КОСМЕТИКА', '', '#e9d1c5', '#843962'],
    ['ЦВЕТЫ 24', '', '#27232d'],
    ['МЕГА • МАРКЕТ', '', '#d7c6ae', '#40261e'],
    ['ДЖИНСЫ', 'для мужчин и женщин', '#40577c'],
    ['ФЕДЕРАЛЬНЫЙ ЦЕНТР', 'КРЕДИТНЫХ РЕШЕНИЙ', '#444953'],
    ['БЕЗЕ', 'кондитерская', '#fff3e5', '#a43352'],
    ['ПРОДУКТЫ', '', '#97302d'],
    ['ЧАСЫ РАБОТЫ', '10–20', '#8e242a', '#ffe8cb'],
];

const getContent = i => {
    if (i === 9 || i === 22) {
        return 'bold italic ';
    }

    return i === 15 ? 'bold ' : '900 ';
};

const posters = ctx => {
    ctx.textAlign = 'center';

    for (let i = 0; i < boards.length; i++) {
        const [main, small, bg, fg = '#fff'] = boards[i];

        const x = (i % 2) * 512,
            y = Math.floor(i / 2) * 112;

        ctx.fillStyle = bg;
        ctx.fillRect(x, y, 512, 112);
        ctx.save();
        ctx.translate(x + 256, y + 56);
        ctx.fillStyle = fg;

        ctx.font = `${getContent(i) + (small ? '61px' : '70px')} Arial`;

        ctx.fillText(main, 0, small ? 5 : 23, 468);

        if (small) {
            ctx.font = 'bold 30px Arial';
            ctx.fillText(small, 0, 41, 433);
        }

        if (i === 22 || i === 28 || i === 8) {
            ctx.strokeStyle = fg;
            ctx.lineWidth = 2;
            ctx.strokeRect(-244, -48, 488, 96);
        }

        ctx.restore();
    }
};

export const buildShopPlacard = (builder, k, x, y, z, w, h) => {
    const mat = builder.graphic('Вывески «Мегаполиса»', 1024, 1792, posters, true);

    const point = (i, j) => [
        x + w * (i - 0.5),
        y + h * (j - 0.5),
        z + 0.066,
        ((k % 2) + 0.012 + 0.976 * i) * 0.5,
        (15 - Math.floor(k / 2) + 0.022 + 0.956 * j) / 16,
    ];

    builder.box(builder.metal, 0x64_5d_56, x, y, z, w + 0.046, h + 0.043, 0.117);

    builder.skin(mat, 0xec_ea_e6, [
        [point(0, 0), point(1, 0)],
        [point(0, 1), point(1, 1)],
    ]);
};

const sheet = (builder, a, y, b, h, tint = biscuit, z = 0.222, top = H) => {
    const point = (x, pointY) => [x, pointY, z, x * 1.168, pointY * 0.663];

    builder.skin(builder.corrugated, tint, [
        [point(a, y), point(b, h)],
        [point(a, top), point(b, top)],
    ]);

    if (y !== h && b - a > 0.101) {
        builder.rod(builder.metal, 0x77_6b_57, [a, y, z], [b, h, z], 0.081, 0.061);
    }
};

const leaf = (builder, x, z, base = 0.347, w = 1.928) => {
    const {box, metal, lamp} = builder;

    builder.pose(x, base, z, 0, () => {
        box(metal, white, 0, 1.187, 0.067, w, 2.411, 0.115);

        for (const s of [-1, 1]) {
            const u = w * s * 0.25;

            buildShopInterior(
                builder,
                15,
                u,
                1.428,
                0.128,
                w * 0.5 - 0.147,
                1.702,
                0,
                0,
                1.339,
                0x9a_ac_b1,
            );

            box(metal, zinc, 0.093 * s, 1.174, 0.187, 0.041, 0.417, 0.093);
            box(metal, 0x9a_8e_83, u, 0.227, 0.151, w * 0.5 - 0.136, 0.043, 0.033);
        }

        box(lamp, builder.light(0xff_df_b8), 0, 2.451, 0.199, 0.629, 0.103, 0.144);
    });
};

const stoop = (builder, x, z, stoopRed = false, m = 3.19) => {
    const tint = stoopRed ? 0x92_46_37 : 0xaf_a5_95;
    const stone = builder.concrete;

    for (let i = 0; i < 3; i++) {
        const h = 0.425 - 0.123 * i;

        builder.box(
            stone,
            tint,
            x,
            h - 0.329,
            z + 0.556 + i * 0.301,
            m + i * 0.216,
            0.654,
            1.046 + i * 0.079,
        );

        builder.box(
            builder.metal,
            0x7f_7d_73,
            x,
            h - 0.023,
            z + 1.062 + i * 0.339,
            m + i * 0.216,
            0.052,
            0.049,
        );
    }
};

const letters = (builder, second) => {
    const {box, metal, rod} = builder;
    const w = second ? 12.447 : 13.12;
    const height = H + 1.019;

    for (const s of [-1, 1]) {
        box(metal, 0x5c_57_50, 0, height + s * 0.421, -0.378, w + 0.051, 0.054, 0.072);
    }

    for (let i = 0; i <= 7; i++) {
        const x = w * (i / 7 - 0.5);
        box(metal, zinc, x, H + 0.818, -0.424, 0.063, 1.676, 0.068);
        rod(metal, 0x59_57_53, [x, height + 0.402, -0.42], [x, H, -1.723], 0.043, 0.044);
    }

    buildChannelLetters(
        builder,
        second ? 'МЕГАПОЛИС 2' : 'МЕГАПОЛИС',
        0,
        height,
        -0.249,
        w,
        1.362,
        red,
        0x8c_1f_24,
        0.17,
        1.438,
    );
};

const archway = (builder, x, y, z, r) => {
    const pt = i => [x + Math.cos((i * PI) / 24) * r, y + Math.sin((i * PI) / 24) * r, z];
    const pts = Array.from({length: 25}, (_, i) => pt(i));
    builder.skin(builder.glass, 0x44_3d_35, [pts, pts.map(q => [q[0], y, z])]);
    builder.line(builder.metal, white, pts, 0.123, 0.085);

    for (const s of [-1, 1]) {
        const u = x + r * s * 0.49;
        builder.box(builder.metal, white, u, y + r * 0.428, z + 0.07, 0.093, r * 0.859, 0.112);
        builder.box(builder.metal, white, x + r * s, y - 1.97, z, 0.125, 3.994, 0.109);
    }

    builder.box(builder.metal, white, x, y, z + 0.046, r * 2, 0.087, 0.11);
};

// four sloping blind panels leave a pair of tall windows and a band of glazing at each corner
const flank = (builder, w, east, outside) => {
    const {metal, box} = builder;

    const edge = w * 0.5,
        plinth = 1.019;

    const tile = east ? 0xb4_51_39 : 0x76_42_39;
    const windows = east ? [3, 21, 15, 28] : [3, 15, 10, 5];
    box(builder.concrete, tile, 0, 0.346, 0.033, w + 0.132, 1.418, 0.296);
    box(builder.concrete, 0xa5_9a_89, 0, -0.071, 0.153, w + 0.104, 0.657, 0.125);
    const unit = w * 0.25;
    const n = 7;

    for (let i = 0; i < 4; i++) {
        const h = 7.351;
        const at = (i - 1.5) * unit;
        const light = outside && !east ? 0x96_85_78 : 0x68_67_6b;

        buildShopInterior(
            builder,
            windows[i],
            at,
            (h + plinth) * 0.5,
            0.027,
            unit,
            h - plinth,
            0,
            0,
            3.575,
            light,
        );

        for (let j = 0; j < n; j++) {
            const x = at + unit * (j / n - 0.5);
            box(metal, zinc, x, (h + plinth) * 0.5, 0.089, 0.057, h - plinth, 0.114);
        }

        for (const y of [plinth, 2.031, 3.264, 4.582, 5.982, h]) {
            box(metal, zinc, at, y, 0.112, unit, 0.059, 0.126);
        }

        const a = at - unit * 0.5,
            b = at + unit * 0.5,
            s = i % 2 ? 1 : -1;

        const x = s > 0 ? a : b;
        const key = x - s * 0.026;

        const start = s > 0 ? key + 1.061 : a,
            stop = s > 0 ? b : key - 1.038;

        sheet(
            builder,
            start,
            s > 0 ? 0.897 : 7.241,
            stop,
            s > 0 ? 7.241 : 0.897,
            east ? straw : china,
        );
    }

    for (const s of [-1, 1]) {
        const x = s * unit;
        const hi = east ? 6.931 : 7.146;
        const width = 1.976;
        sheet(builder, x - 1.327, 0.941, x + 1.327, 0.941, east ? straw : china, 0.239);

        buildShopInterior(
            builder,
            19,
            x,
            (hi + plinth) * 0.5,
            0.276,
            width,
            hi - plinth,
            0,
            0,
            2.216,
            0x76_70_6a,
        );

        for (const k of [-1, 1]) {
            box(
                metal,
                charcoal,
                x + k * 0.993,
                (hi + plinth) * 0.5,
                0.271,
                0.069,
                hi - plinth,
                0.16,
            );
        }

        for (let j = 0; j <= 4; j++) {
            box(metal, zinc, x, plinth + ((hi - plinth) * j) / 4, 0.317, width, 0.068, 0.094);
        }

        if (!outside && s > 0) {
            leaf(builder, x, 0.334, 0.171);
        }
    }

    if (outside && !east) {
        const x = 1.38;

        builder.pose(x, 0, 0, 0, () => {
            sheet(builder, -3.249, 1.747, 3.236, 1.747, china, 0.347);
            box(builder.corrugated, china, 0, 2.017, 0.371, 6.476, 3.691, 0.084);
            buildShopInterior(builder, 10, 0, 3.386, 0.441, 3.617, 5.859, 0, 0, 3.245, 0x7c_6c_5a);
            archway(builder, 0, 6.111, 0.459, 1.781);
            leaf(builder, 0, 0.721, 0.411, 2.078);
            stoop(builder, 0, 0.663);
        });

        for (const [flankX, y, z] of [
            [-5.111, 4.256, 0.239],
            [8.045, 4.527, 0.242],
            [15.689, 3.831, 0.236],
        ]) {
            buildCondenser(builder, flankX, y, z, flankX < 0 ? 1 : -1);
        }

        builder.level(186);
        buildShopPlacard(builder, 11, edge - 2.275, 4.59, 0.197, 3.291, 0.694);
        buildShopPlacard(builder, 10, edge - 2.201, 3.612, 0.174, 3.829, 0.838);
        builder.level();
    }

    if (outside && east) {
        for (const x of [-18.279, -9.173]) {
            buildCondenser(builder, x, 5.038, 0.249);
        }

        builder.level(186);
        buildShopPlacard(builder, 6, edge - 4.472, 7.526, 0.263, 6.781, 0.858);
        builder.level();
    }

    box(metal, 0x92_85_71, 0, H, 0.117, w + 0.177, 0.171, 0.344);
};

const face = (builder, w, east, main) => {
    const {box, metal, lamp, light, level} = builder;
    const side = w * 0.5;
    const opening = east ? 1.158 : 1.381;
    const sill = east ? 1.132 : 0.984;
    box(builder.concrete, east ? 0xb6_54_47 : 0x7d_46_30, 0, 0.298, 0.06, w + 0.071, 1.644, 0.291);
    box(builder.concrete, 0xa0_98_87, 0, -0.041, 0.227, w + 0.079, 0.601, 0.123);

    for (const sign of [-1, 1]) {
        const a = sign * opening,
            b = sign * side,
            t = (a + b) * 0.5;

        const width = Math.abs(b - a);
        let shop;

        if (east) {
            shop = sign > 0 ? 24 : 15;
        } else if (main) {
            shop = sign < 0 ? 4 : 6;
        } else {
            shop = sign < 0 ? 13 : 3;
        }

        buildShopInterior(builder, shop, t, 4.323, 0.023, width, 6.411, 0, 0, 3.796, 0xa5_9c_82);

        for (let i = 0; i < 5; i++) {
            const u = b + ((a - b) * i) / 5;
            box(metal, white, u, 4.224, 0.091, 0.092, 6.668, 0.117);
        }

        for (const y of [sill, 2.273, 3.46, 4.773, 6.102]) {
            box(metal, zinc, t, y, 0.119, width, 0.079, 0.13);
        }

        const color = east ? straw : china;

        if (sign > 0) {
            sheet(builder, a, sill, b, 7.351, color);
        } else {
            sheet(builder, b, 7.351, a, sill, color);
        }
    }

    const hi = east ? 6.62 : 5.921;
    const mullion = east ? charcoal : white;

    buildShopInterior(
        builder,
        east ? 15 : 4,
        0,
        3.413,
        0.022,
        opening * 2.114,
        6.624,
        0,
        0,
        2.93,
        0x64_64_5b,
    );

    sheet(builder, -opening, hi, opening, hi, east ? straw : china);

    if (!east) {
        archway(builder, 0, hi, 0.306, opening);
    }

    for (const s of [-1, 1]) {
        box(metal, mullion, s * opening, (hi + 0.391) * 0.5, 0.202, 0.097, hi - 0.391, 0.132);
        box(metal, zinc, s * opening * 0.51, (hi + 2.538) * 0.5, 0.139, 0.065, hi - 2.538, 0.104);
    }

    for (const y of [hi, 4.918, 3.391]) {
        box(metal, zinc, 0, y, 0.151, opening * 2, 0.081, 0.099);
    }

    leaf(builder, 0, 0.322, 0.389, 2.033);
    stoop(builder, 0, 0.269, east);
    box(metal, zinc, 0, H, 0.133, w + 0.184, 0.137, 0.292);

    if (main) {
        letters(builder, east);
    } else if (east) {
        for (let i = 0; i < 6; i++) {
            box(metal, zinc, (i - 2.5) * 2.831, H + 0.628, -0.219, 0.061, 1.35, 0.061);
        }

        for (let j = 0; j < 2; j++) {
            box(metal, zinc, 0, H + 0.051 + 1.101 * j, -0.199, 14.611, 0.064, 0.071);
        }

        for (const s of [-1, 1]) {
            const a = s * 6.105;

            for (let j = 0; j < 4; j++) {
                box(metal, white, a + (j - 1.5) * 1.324, 2.073, 0.139, 0.118, 1.95, 0.104);
            }

            for (const y of [1.209, 2.307, 3.059]) {
                box(metal, white, a, y, 0.144, 4.011, 0.123, 0.123);
            }
        }
    }

    if (east) {
        buildShopPlacard(builder, 8, 0, 3.421, 0.316, 2.075, 0.928);

        if (main) {
            level(242);

            for (const s of [-1, 1]) {
                for (let i = 0; i < 5; i++) {
                    const slot = s < 0 ? [3, 1, 2, 7, 0][i] : [5, 4, 0, 2, 1][i];

                    buildShopPlacard(
                        builder,
                        slot,
                        2.627 * s,
                        3.689 + 0.896 * i,
                        0.312,
                        1.617,
                        0.835,
                    );
                }
            }

            buildShopPlacard(builder, 6, 6.413, 7.578, 0.343, 5.237, 0.81);
            buildShopPlacard(builder, 9, 7.152, 3.672, 0.311, 5.461, 0.899);
            level();
        } else {
            buildShopPlacard(builder, 6, side - 3.077, 7.548, 0.323, 5.341, 0.842);
            leaf(builder, 5.764, 0.277, 0.386, 1.452);
            stoop(builder, 5.764, 0.213, true, 2.466);
        }
    } else if (main) {
        const dark = 0x5d_59_4b;
        box(metal, dark, 0, 3.011, 1.31, 4.221, 0.272, 2.437);
        box(builder.corrugated, biscuit, 0, 3.286, 2.439, 4.277, 0.623, 0.166);

        for (const s of [-1, 1]) {
            box(builder.corrugated, biscuit, s * 2.057, 3.282, 1.306, 0.169, 0.621, 2.302);
        }

        box(lamp, light(0xff_ec_c9), 0, 2.851, 1.045, 0.403, 0.141, 0.403);
        buildShopPlacard(builder, 12, -side + 2.325, 3.217, 0.215, 4.617, 0.702);
        buildShopPlacard(builder, 13, -side + 5.556, 3.217, 0.237, 1.771, 0.696);
        buildShopPlacard(builder, 15, side - 2.562, 3.089, 0.265, 4.647, 0.757);
        buildShopPlacard(builder, 28, -5.072, 6.62, 0.307, 3.904, 0.837);
        buildShopPlacard(builder, 14, -4.889, 7.521, 0.321, 3.854, 0.724);
        buildShopPlacard(builder, 17, 4.181, 6.546, 0.342, 2.036, 0.671);
        buildShopPlacard(builder, 29, 6.281, 6.546, 0.324, 1.969, 0.672);
        buildShopPlacard(builder, 16, 5.396, 7.313, 0.32, 4.451, 0.681);
    } else {
        buildChannelLetters(
            builder,
            'МЕГАПОЛИС',
            4.981,
            6.476,
            0.312,
            4.191,
            0.482,
            red,
            0x4c_49_46,
            0.067,
        );
    }
};

export const buildMegapolisCentre = (builder, building) => {
    // the two complex entrances face one another obliquely across the food hall
    const east = building.id === 3130;
    const w = building.w - 0.036;
    const d = building.l - 0.073;
    const {box, pose, metal} = builder;
    box(metal, 0x70_6f_6b, 0, H - 0.091, 0, w, 0.226, d);

    for (const s of [-1, 1]) {
        pose(0, 0, d * 0.5 * s, s < 0 ? PI : 0, () => flank(builder, w, east, s > 0));

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            const main = east ? s > 0 : s < 0;
            face(builder, d, east, main);

            if (main) {
                addAddressPlate(
                    builder,
                    'ул. 50-летия ВЛКСМ',
                    building.number,
                    2.296,
                    2.081,
                    0.407,
                );
            }
        });

        for (let j = 0; j < 3; j++) {
            const u = (j - 1) * w * 0.282,
                v = s * 3.546;

            box(metal, 0x92_8e_81, u, H + 0.342, v, 1.921, 0.675, 1.024);
            box(metal, 0x53_50_4d, u, H + 0.569, v + 0.541, 1.673, 0.268, 0.093);
            box(metal, zinc, u, H + 0.757, v, 2.233, 0.166, 1.234, 0, 0.133);
        }
    }
};

const arcade = (builder, width, east) => {
    const {box, metal, matte, level, pose} = builder;
    const n = 6;
    const h = 6.126;
    const bay = width / n;
    const shops = east ? [21, 20, 24, 16, 25, 30] : [22, 27, 22, 25, 23, 20];
    const shopIds = east ? [1, 1, 24, 15, 18, 16] : [15, 15, 15, 18, 10, 1];
    box(builder.corrugated, biscuit, 0, 4.474, -0.097, width, 3.248, 0.242);
    box(builder.concrete, 0x96_4e_38, 0, 0.263, 0.004, width, 1.146, 0.218);
    box(metal, 0x6c_68_5b, 0, h, 0.024, width + 0.076, 0.127, 0.289);

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n * 0.5) * bay;
        const j = east ? i : n - 1 - i;

        pose(u, 0, 0, 0, () => {
            const k = east && i < 2;

            buildShopInterior(
                builder,
                shopIds[i],
                0,
                1.932,
                0.015,
                bay - 0.098,
                2.246,
                0,
                0,
                2.53,
                0xab_9e_91,
            );

            for (let loopRow = 0; loopRow < 4; loopRow++) {
                box(metal, white, bay * (loopRow / 4 - 0.5), 1.816, 0.099, 0.074, 2.497, 0.067);
            }

            box(metal, zinc, 0, 1.81, 0.101, bay, 0.063, 0.078);
            box(metal, 0x8e_89_7a, 0, 3.084, 0.146, bay, 0.129, 0.19);

            pose(
                0,
                4.787,
                0.105,
                0,
                () => {
                    builder.drum(metal, white, 0, 0, 0, 0.683, 0.163, 0.683, 24, 0, 1.027);
                    builder.drum(builder.glass, 0x3e_44_44, 0, 0.093, 0, 0.598, 0.055, 0.598, 24);
                },
                1,
                PI * 0.5,
            );

            box(metal, white, 0, 4.796, 0.259, 1.136, 0.056, 0.063);
            box(metal, white, 0, 4.796, 0.257, 0.056, 1.136, 0.067);

            if (i === 2 || i === 4) {
                leaf(builder, east ? -1.731 : 1.692, 0.237, 0.184, 1.638);

                box(
                    builder.concrete,
                    0xc0_ad_9d,
                    east ? -1.731 : 1.692,
                    0.029,
                    0.789,
                    2.461,
                    0.336,
                    1.212,
                );
            }

            buildShopPlacard(
                builder,
                shops[i],
                0,
                k ? 3.544 : 3.557,
                0.222,
                bay - 0.514,
                k ? 0.727 : 0.655,
            );

            if (j !== 1 && j !== 3) {
                return;
            }

            level(219);
            box(matte, 0x4c_4a_4b, bay * 0.493, 3.096, 0.117, 0.089, 6.067, 0.133);
            level();
        });
    }
};

// the service sides use sealed wall panels and a narrow loading door
export const buildMegapolisShops = (builder, building) => {
    const east = building.id === 3129;

    const outline = east
        ? [
              [-13.12, 4.391],
              [-22.883, -5.18],
              [22.212, -5.18],
              [22.883, 5.18],
          ]
        : [
              [23.758, -5.349],
              [14.411, 5.062],
              [-23.758, 5.349],
              [-22.704, -5.349],
          ];

    buildGlassRoof(builder, outline, 6.127, 0.211, 0xad_ad_a1, 0x7d_7b_6e);
    const {pose, box, metal} = builder;

    for (let j = 0; j < 4; j++) {
        const [u, v] = outline[j],
            [x, z] = outline[(j + 1) % 4];

        const w = Math.hypot(x - u, z - v);
        const a = Math.atan2(v - z, u - x);

        pose((u + x) * 0.5, 0, (v + z) * 0.5, a, () => {
            if (j === (east ? 3 : 1)) {
                arcade(builder, w, east);
            } else {
                box(
                    builder.corrugated,
                    j === 0 ? china : biscuit,
                    0,
                    3.211,
                    -0.096,
                    w,
                    5.856,
                    0.218,
                );

                box(builder.concrete, 0x98_75_54, 0, -0.167, -0.027, w, 1.398, 0.238);
                box(metal, 0x92_89_7b, 0, 5.981, 0.058, w + 0.083, 0.141, 0.177);

                if (w < 23) {
                    if (j !== 0) {
                        return;
                    }

                    for (const s of [-1, 1]) {
                        const innerU = 3.73 + 0.559 * s;
                        box(metal, 0x54_53_56, innerU, 2.861, 0.08, 0.063, 5.342, 0.068);
                        box(metal, white, innerU, 2.421, 0.119, 0.436, 0.671, 0.235);
                        box(metal, charcoal, innerU, 2.448, 0.258, 0.316, 0.101, 0.047);
                    }

                    return;
                }

                for (const innerX of [-11.362, -4.973, 8.941]) {
                    box(metal, zinc, innerX, 1.209, 0.067, 1.376, 2.622, 0.137);
                    box(metal, 0x4e_57_55, innerX, 1.264, 0.146, 1.161, 2.416, 0.062);
                    box(metal, zinc, innerX, 2.608, 0.476, 1.732, 0.124, 1.043, 0, 0.179);
                }

                for (const innerX of [-16.871, -3.626, 11.71]) {
                    buildCondenser(builder, innerX, 3.615, 0.014);
                }
            }
        });
    }
};
