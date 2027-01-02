import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay, fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChainLetters} from '../../../../city/architecture/shopfronts/fixtures.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {bolshevoMarketGlobes} from './station-square-plan.js';

const iron = 0x5c_62_68;
const grey = 0x7d_8a_98;
const milk = 0xe7_eb_eb;
const ice = 0xf9_fa_fb;
const slate = 0x37_41_48;
const red = 0xc0_31_45;
const steel = 0xc6_ca_cf;
const clay = 0x8c_4f_3d;
const blue = 0x17_42_98;
const white = 0xe6_e1_d8;

const shops = [
    ['ЧЕБУРЕЧНАЯ', '19171a', 'fff4e4'],
    ['РЮМОЧНАЯ', '19171a', 'fff4e4'],
    ['КУЛИНАРИЯ', '7d1429', 'fff8f1'],
    'chilled',
    ['ОПТИКА', 'f7ede1', '17723e', '2 этаж'],
    ['Гостиница Вилль', '453622', 'fae19a', '', 'bold italic 83px Georgia'],
    ['УЛЫБКА РАДУГИ', '163581', 'ff8487', 'КОСМЕТИКА  •  БЫТОВАЯ ХИМИЯ'],
    ['ЭКОНОМ МАРКЕТ', '24409c', 'ffe8bb', 'ОДЕЖДА И ОБУВЬ ДЛЯ ВСЕЙ СЕМЬИ'],
    'fix',
    ['Familia', '4c2b63', 'ffffff', '', 'bold 97px Arial'],
    ['УЛЫБКА РАДУГИ', 'f7efe1', 'bd2737', 'КОСМЕТИКА  •  БЫТОВАЯ ХИМИЯ'],
    ['ВкусВилл', '30283f', '7fce41'],
    ['СТУДИЯ ЦВЕТОВ', '402447', 'f48dbf'],
    ['МАГАЗИН ПРОДУКТОВ ДЛЯ ЗДОРОВОГО ПИТАНИЯ', '293236', 'f3f5ef'],
];

const continuous = (builder, x, z, w, y, h, n, seed, rows = 1, tint = 0xb3_bd_c7) => {
    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z],
            [x + w * 0.5, z],
        ],
        y,
        y + h,
        {n, rows, silver: true, seed, tint, unit: 3},
    );

    builder.box(builder.metal, 0x64_6e_7c, x, y - 0.029, z - 0.093, w + 0.078, 0.095, 0.349);
};

const buildMarketDirectory = (builder, x, y, z) => {
    const {box, metal, panel, letters, level} = builder;
    box(metal, blue, x, y, z, 1.235, 2.073, 0.089);
    box(metal, white, x, y, z + 0.046, 1.169, 1.992, 0.038);
    level(152);

    for (let i = 0; i < 9; i++) {
        box(metal, blue, x, y + 0.775 - i * 0.192, z + 0.068, 1.156, 0.012, 0.017);

        for (let j = 0; j < 2; j++) {
            box(
                metal,
                grey,
                x + 0.219 * j - 0.023,
                y + 0.865 - i * 0.192,
                z + 0.069,
                j ? 0.404 : 0.316,
                0.029,
                0.022,
            );
        }
    }

    for (const [floor, h] of [
        ['1', -0.453],
        ['2', 0.113],
        ['3', 0.738],
    ]) {
        box(metal, red, x - 0.415, y + h, z + 0.078, 0.267, 0.326, 0.032);
        panel(letters(floor), ice, x - 0.415, y + h, z + 0.101, 0.145, 0.22);
    }

    level();
};

const buildCornerStairwell = (builder, w, base) => {
    const {box, metal, matte} = builder;
    continuous(builder, 0, 0.373, w - 0.231, 4.946, 12.021, 4, 0.837, 6, 0xa7_b9_d1);
    box(matte, 0xca_c9_c5, 0, 2.947, 0.221, w, 3.719, 0.041);
    box(metal, iron, -0.713, base + 1.182, 0.272, 1.436, 2.409, 0.119);
    box(metal, 0x6d_7a_85, -0.713, base + 1.169, 0.336, 1.372, 2.375, 0.038);
    box(metal, slate, -0.209, base + 1.137, 0.386, 0.034, 0.261, 0.049);
};

const buildOpenDoor = (builder, x, base) => {
    const {pose, box, metal, glass} = builder;

    pose(x, base, 0.458, -1.072, () => {
        box(glass, 0x50_5a_65, -0.469, 1.243, 0.056, 0.944, 2.435, 0.065);

        for (const t of [-0.905, -0.022]) {
            box(metal, milk, t, 1.249, 0.055, 0.067, 2.449, 0.102);
        }

        box(metal, milk, -0.461, 0.308, 0.057, 0.893, 0.615, 0.101);
        box(metal, milk, -0.461, 2.447, 0.057, 0.911, 0.084, 0.093);
        box(metal, milk, -0.796, 1.131, 0.187, 0.041, 0.508, 0.038);

        for (const h of [0.884, 1.379]) {
            box(metal, milk, -0.796, h, 0.119, 0.042, 0.034, 0.167);
        }
    });
};

const buildWestEntrance = (builder, w) => {
    const {panel, letters, metal, box} = builder;
    const x = -w * 0.5 + 0.585;
    buildMarketDirectory(builder, x, 2.727, 0.306);
    box(metal, milk, x + 1.368, 3.324, 0.335, 1.076, 0.276, 0.067);
    box(metal, 0x2a_40_79, x + 1.253, 3.324, 0.381, 0.834, 0.236, 0.043);
    panel(letters('Станционная'), ice, x + 1.253, 3.305, 0.413, 0.746, 0.104);
    panel(letters('площадь'), ice, x + 1.389, 3.39, 0.413, 0.32, 0.052);
    panel(letters('4'), blue, x + 1.793, 3.324, 0.384, 0.168, 0.201);
};

const street = (builder, w, base, ad) => {
    const {box, metal, lamp, light} = builder;

    buildWestEntrance(builder, w);
    const diner = -w * 0.5 + 7.748;
    box(metal, 0x19_17_1a, diner, 3.519, 0.537, 10.72, 0.746, 0.139);
    ad(0, diner - 2.321, 3.519, 0.614, 4.611, 0.697, 0);
    ad(1, diner + 2.321, 3.519, 0.614, 4.611, 0.697, 0);

    // six deep semicircular fanlights above the ground-floor arcade
    for (let k = 0; k < 6; k++) {
        const u = -w * 0.5 + 3.864 + 6.483 * k;
        const unit = 5.351;

        buildShopBay(
            builder,
            u + (k === 0 ? 0.735 : 0),
            0.329,
            k === 0 ? 4.141 : unit,
            base + 0.092,
            4.478,
            {
                n: k === 0 ? 4 : 5,
                id: [0, 0, 16, 20, 18, 12][k],
                door: [-1, -1, 1, -1, 4, 1][k],
                leaves: k === 2 ? 2 : 1,
                sill: k === 2 ? 0.075 : 1.142,
                frame: milk,
                doorFrame: milk,
                transom: k === 2 ? 2.871 : 2.685,
            },
        );

        fanlight(builder, u, 0.342, unit, 5.121, 2.973, {
            base: 0.241,
            n: 4,
            id: k % 2 ? 7 : 13,
            rail: 0.294,
        });

        if (k === 2) {
            buildOpenDoor(builder, u + unit * 0.5, base + 0.073);

            for (const s of [-1, 1]) {
                box(
                    lamp,
                    light(0xff_eb_bd, 0.917),
                    u + s * 0.932,
                    4.529,
                    0.654,
                    0.892,
                    0.051,
                    0.23,
                );
            }

            continue;
        }

        if (k < 2) {
            continue;
        }

        ad(k - 1, u, 3.519, 0.537, unit + 0.186, 0.793);

        if (k === 5) {
            buildRecessedEntry(
                builder,
                u + (2 * unit) / 5,
                base + 0.046,
                0.447,
                0.973,
                2.651,
                milk,
                1,
            );

            buildChannelLetters(
                builder,
                'ПОДАРКИ',
                u,
                8.589,
                0.317,
                2.091,
                0.318,
                0xe1_b2_2c,
                0x7f_5a_1f,
                0.113,
            );

            buildChannelLetters(
                builder,
                'ЧАЙ • КОФЕ',
                u,
                8.984,
                0.317,
                2.384,
                0.311,
                0xe1_b2_2c,
                0x7f_5a_1f,
                0.113,
            );
        }
    }

    const corner = w * 0.5 - 1.339;
    box(metal, steel, corner, 9.015, 0.263, 2.781, 16.257, 0.461);

    buildShopBay(builder, corner, 0.511, 2.448, base + 0.06, 3.218, {
        door: 1,
        n: 2,
        id: 5,
        frame: ice,
        doorFrame: milk,
        sill: 0.651,
    });

    ad(5, corner, 3.624, 0.731, 2.821, 0.561);
    const width = 3.339;
    continuous(builder, corner - 0.419, 0.527, width, 4.901, 10.684, 4, 0.593, 4);

    for (const [i, y, h] of [
        [6, 10.886, 1.343],
        [7, 9.219, 1.863],
        [8, 7.277, 1.681],
    ]) {
        box(metal, blue, corner - 0.419, y, 0.617, width, h + 0.036, 0.123);

        if (i === 8) {
            buildChainLetters(builder, 'fix', corner - 0.419, y, 0.719, width, 0.865, 'ffffff');
        } else {
            ad(i, corner - 0.419, y, 0.7, width - 0.032, 0.702, 0);
        }
    }

    box(metal, blue, corner - 0.419, 14.028, 0.596, width, 0.775, 0.121);
};

const longSide = (builder, w, base) => {
    const {box, metal, lamp, light} = builder;

    const n = 6,
        step = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * step;
        const width = step - 0.937;
        box(metal, grey, x - step * 0.5, 2.377, 0.401, 0.481, 4.814, 0.948);

        if (i === 0) {
            continue;
        }

        buildShopBay(builder, x, 0.312, width, base + 0.133, 3.652, {
            id: [6, 5, 21, 6, 3, 2][i],
            n: 5,
            frame: milk,
            doorFrame: ice,
            door: i % 2 ? 2 : 4,
            sill: 1.293,
            transom: 2.939,
        });

        fanlight(builder, x, 0.312, width, 3.775, 0.878, {id: 5, n: 5, base: 0.149, rail: 0});
        box(lamp, light(0xff_e6_c6, 0.64), x, 4.774, 0.779, 1.124, 0.043, 0.163);
    }

    box(metal, iron, 0, 4.958, 0.64, w, 0.311, 1.39);
    buildCladdingSheets(builder, steel, 0, 1.129, w, 4.885, 12.148, 1.617, 1.112);

    for (const [j, y] of [6.083, 7.94, 13.052].entries()) {
        let dy;

        if (j === 0) {
            dy = 0.955;
        } else {
            dy = j === 1 ? 0.762 : 1.644;
        }

        for (let i = 0; i < 8; i++) {
            const x = -w * 0.5 + 2.055 + (i * w) / 8;

            if (i < 2 && j < 2) {
                continue;
            }

            continuous(builder, x, 1.195, w / 8 - 0.694, y, dy, 3, 0.317 + i * 13.657 + j * 0.75);
        }
    }

    const start = -w * 0.5;
    buildChainLetters(builder, 'ozon', start + 2.626, 15.683, 1.269, 3.128, 0.697, 'ffffff');

    buildChannelLetters(
        builder,
        'НАПЁРСТОК',
        start + 8.29,
        15.784,
        1.271,
        4.692,
        0.648,
        slate,
        iron,
        0.108,
    );

    builder.panel(
        builder.letters('ВСЁ ДЛЯ ШИТЬЯ И РУКОДЕЛИЯ'),
        red,
        start + 8.29,
        15.319,
        1.316,
        4.674,
        0.196,
    );

    buildChainLetters(builder, 'fix', start + 14.811, 15.683, 1.27, 4.359, 0.948, 'eef2f5');

    buildChannelLetters(
        builder,
        'ЭКОНОМ МАРКЕТ',
        start + 22.978,
        15.679,
        1.264,
        5.872,
        0.64,
        0xd7_b1_6f,
        iron,
        0.121,
    );

    buildChannelLetters(
        builder,
        'Familia',
        start + 32.878,
        15.682,
        1.264,
        4.493,
        0.761,
        ice,
        slate,
        0.126,
    );
};

const loading = (builder, w, base, i) => {
    const {box, metal, matte} = builder;
    const sill = 5.173;
    const loadingWhite = 0xe6_e1_d6;
    const dock = i === 12 || i === 16;
    let top;

    if (dock) {
        top = i === 12 ? 3.649 : 3.202;
    } else {
        top = 0;
    }

    const wash = i === 14;
    const rear = i === 18;
    const height = sill - base;
    box(matte, loadingWhite, 0, base + height * 0.5, 0.087, w + 0.037, height + 0.028, 0.194);

    if (dock) {
        const n = i === 12 ? 5 : 4,
            step = w / n;

        box(metal, 0x64_65_65, 0, sill - 0.067, top * 0.5, w + 0.08, 0.225, top + 0.248);
        box(builder.concrete, steel, 0, base + 0.297, top * 0.5, w + 0.1, 0.751, top + 0.189);

        for (let j = 0; j <= n; j++) {
            const x = (j - n * 0.5) * step;
            box(matte, 0xdb_dc_d8, x, base + 0.513 * height, top - 0.083, 0.447, height, 0.487);
            box(metal, iron, x, base + 0.825, top - 0.083, 0.492, 0.171, 0.544);

            box(
                builder.lamp,
                builder.light(0xff_ed_cd, 0.674),
                x + 0.884,
                sill - 0.219,
                top - 0.578,
                1.161,
                0.057,
                0.168,
            );

            if (j === n) {
                continue;
            }

            const u = x + 0.5 * step,
                y = base + 0.698;

            if (i === 12 && j === 0) {
                box(metal, milk, u, y + 1.388, 1.697, step - 0.27, 2.773, 3.456);

                for (let v = -13; v <= 13; v++) {
                    box(metal, steel, u + v * 0.176, y + 1.388, 3.443, 0.055, 2.693, 0.043);
                }

                box(metal, iron, u, y + 2.764, 1.678, step, 0.084, 3.747);
            } else if (j === n - 1 || (i === 16 && !j)) {
                buildShutter(builder, u - 0.68, 0.224, 1.078, y, 2.364, slate);
                buildShutter(builder, u + 0.566, 0.224, 1.325, y, 2.347, steel);

                for (let k = 0; k < 4; k++) {
                    box(
                        builder.concrete,
                        grey,
                        u,
                        base + 0.054 + 0.081 * k,
                        top + 1.221 - k * 0.151,
                        2.462,
                        0.251 + k * 0.177,
                        0.394,
                    );
                }
            } else {
                continuous(
                    builder,
                    u,
                    0.244,
                    step - 0.84,
                    base + 1.893,
                    1.694,
                    3,
                    0.016 + j * 0.273,
                );

                for (let loopRow = 0; loopRow < 2; loopRow++) {
                    buildCondenser(
                        builder,
                        u - 1.651 + 1.671 * loopRow,
                        y + 0.568,
                        0.237,
                        1,
                        1.326,
                    );
                }

                if (j === 2) {
                    buildCondenser(builder, u - 1.651, y + 1.746, 0.237, 1, 1.326);
                }
            }
        }

        const a = top - 0.78;
        box(metal, iron, 0, 4.271, a, w, 0.491, 0.612);
        box(metal, steel, 0, 4.278, a + 0.289, w, 0.331, 0.174);

        for (let k = 0; k < 6; k++) {
            const x = ((k - 2.5) * w) / 6;
            box(metal, iron, x, 4.571, a, 0.139, 0.914, 0.755);
            box(metal, slate, x, 4.089, a, 0.179, 0.124, 0.817);
        }
    } else if (wash) {
        for (const x of [-3.365, -0.421, 2.538]) {
            continuous(builder, x, 0.269, 1.033, base + 2.414, 1.651, 1, 0.173);
        }

        for (let k = 0; k < 6; k++) {
            box(metal, 0xbf_b8_ab, (k - 2.5) * 1.547, base + 2.421, 0.199, 0.027, 4.801, 0.031);
        }

        box(builder.concrete, 0xa1_a0_95, 0, base + 0.352, 0.211, w + 0.061, 0.776, 0.337);
    } else if (rear) {
        for (let k = 0; k < 3; k++) {
            const x = w * 0.5 - 2.923 - k * 5.52;
            continuous(builder, x, 0.255, 3.823, base + 2.792, 1.811, 4, 0.397 + k * 0.742);
            buildCondenser(builder, x - 2.353, base + 3.282, 0.237, 1, 1.022);

            if (k === 1 || k === 2) {
                buildShutter(
                    builder,
                    x - 0.189,
                    0.191,
                    1.236,
                    base + 0.141,
                    2.573,
                    k === 1 ? milk : iron,
                );
            }

            if (!k) {
                for (const d of [1.874, 2.917]) {
                    buildCondenser(builder, x - 1.154, base + d, 0.284, 1, 1.004);
                }
            }
        }
    } else if (w > 3.548) {
        buildShutter(builder, 0, 0.209, 1.634, base + 0.202, 2.731, steel);

        if (i === 10 || i === 19) {
            buildCondenser(builder, -1.511, base + 3.118, 0.244);
        }
    }

    if (w > 4.961) {
        buildRainPipe(builder, w * 0.5 - 0.249, sill, 0.242, base + 0.178);
    }

    // return panels close the stepped canopy across the inset loading portals
    if (dock) {
        for (const s of [-1, 1]) {
            box(metal, steel, s * (w * 0.5 - 0.083), 11.098, top * 0.5, 0.219, 11.947, top + 0.027);
        }
    }

    const span = w;
    const depth = top + 0.156;

    if (dock) {
        box(matte, slate, 0, 8.558, top * 0.5, w, 5.527, top - 0.12);
        box(metal, 0x68_71_77, 0, 17.118, top * 0.5, w, 0.161, top + 0.116);
    }

    buildCladdingSheets(builder, steel, 0, depth, span, sill - 0.111, 12.042, 1.344, 1.221);
    buildCladdingSheets(builder, blue, 0, depth + 0.029, span, 9.618, 7.422, 1.307, 1.31);
    const n = Math.max(1, Math.round(w / 3.568));

    for (let j = 0; j < n; j++) {
        for (const [k, y] of [6.417, 10.48, 14.379].entries()) {
            const width = Math.min(w / n - 0.46, 3.457);

            continuous(
                builder,
                ((j - (n - 1) * 0.5) * w) / n,
                depth + 0.076,
                width,
                y,
                1.602,
                Math.max(1, Math.round(width / 1.005)),
                0.391 + k * 0.027 + 13.518 * j,
            );
        }
    }

    box(metal, iron, 0, 17.136, depth - 0.037, w + 0.097, 0.121, 0.448);
};

const hotelTower = (builder, w) => {
    const {box, metal} = builder;

    builder.pose(0, 0, -0.959, 0, () => {
        box(metal, blue, 0, 10.977, 0.816, w + 0.04, 11.947, 1.298);

        for (let j = 0; j < 5; j++) {
            box(metal, 0x17_37_7b, 0, 6.021 + j * 1.99, 1.47, w, 0.028, 0.064);
        }

        box(metal, red, 0, 17.832, -0.61, w + 0.04, 3.407, 4.259);

        for (const x of [-1.724, -0.394, 0.889, 2.139]) {
            box(metal, 0x1e_36_7a, x, 10.629, 1.479, 0.035, 11.084, 0.027);
        }

        buildChannelLetters(
            builder,
            'ГОСТИНИЦА',
            0,
            18.483,
            1.571,
            4.584,
            0.664,
            white,
            iron,
            0.104,
        );

        buildChainLetters(builder, 'ymarket', 0, 14.903, 1.529, 3.554, 0.684, 'ffffff');

        buildChannelLetters(
            builder,
            'WILDBERRIES',
            0,
            6.127,
            1.531,
            3.742,
            0.496,
            ice,
            slate,
            0.103,
        );
    });

    box(metal, steel, 0, 3.019, 0.206, w, 3.924, 0.16);
    buildMarketDirectory(builder, -w * 0.391, 2.74, 0.347);
};

const tallWindows = (builder, w, base, ad, i) => {
    const {box, metal} = builder;

    if (i === 2) {
        const l = w / 3;

        for (let k = 0; k < 3; k++) {
            const x = l * (k - 1);

            const span = (l - 0.637) * 0.5;

            for (const j of [0, 1]) {
                buildShopBay(
                    builder,
                    x + (j - 0.5) * span,
                    0.29,
                    span - 0.016,
                    base + 0.073,
                    3.519,
                    {
                        n: 2,
                        door: k === 1 ? 1 - j : j,
                        id: [
                            [6, 8],
                            [3, 3],
                            [3, 15],
                        ][k][j],
                        transom: 2.677,
                        sill: 0.822,
                        frame: ice,
                        doorFrame: milk,
                    },
                );
            }

            fanlight(builder, x, 0.29, l - 0.637, 3.707, 0.926, {
                n: 4,
                id: k + 5,
                base: 0.167,
                rail: 0,
            });

            if (k === 1) {
                ad(13, x, base + 3.121, 0.481, l - 0.587, 0.692);
            } else {
                ad(k === 0 ? 10 : 11, x - span * 0.5, base + 3.121, 0.481, span, 0.697);
                ad(k === 0 ? 12 : 9, x + span * 0.5, base + 3.121, 0.481, span, 0.697);
            }
        }
    } else if (i === 0) {
        continuous(builder, 0, 0.314, w - 0.778, 1.56, 6.544, 9, 0.571, 3);

        buildShopBay(builder, -w * 0.317, 0.389, 4.582, base + 0.073, 3.073, {
            door: 1,
            leaves: 2,
            frame: milk,
            id: 3,
        });
    }

    if (i === 2 || i === 0) {
        continuous(
            builder,
            0,
            0.366,
            w - 0.556,
            i === 2 ? 5.326 : 8.353,
            6.743,
            Math.round(w / 2.155),
            0.131,
            3,
            0xab_be_dc,
        );

        for (const s of [-1, 1]) {
            box(metal, 0xb7_ba_be, w * 0.491 * s, 8.514, 0.442, 0.284, 17.029, 0.727);
        }

        if (i === 2) {
            for (let k = 0; k < 3; k++) {
                continuous(
                    builder,
                    ((k - 1) * w) / 3,
                    0.283,
                    w / 3 - 1.024,
                    14.126,
                    1.884,
                    3,
                    0.43 + k * 0.791,
                );
            }
        }
    } else if (i === 6) {
        hotelTower(builder, w);
    } else if (i === 7) {
        continuous(builder, 0, 0.376, w - 0.318, 5.076, 11.967, 3, 0.771, 5, 0xa7_b9_d1);

        buildShopBay(builder, 0, 0.279, w - 0.33, base + 0.156, 3.163, {
            n: 3,
            door: 1,
            id: 16,
            frame: milk,
        });

        ad(3, 0, 3.63, 0.546, w - 0.312, 0.654);
    } else if (w > 2.317) {
        if (i === 3) {
            buildShutter(builder, 0, 0.27, 1.109, base + 0.168, 2.685);
        }

        for (const y of [5.771, 10.431, 14.117]) {
            continuous(builder, 0, 0.274, w - 0.525, y, 1.907, 3, 0.461);
        }
    }
};

const plaza = (builder, building) => {
    const {rod, box, metal, drum, orb, lamp, light, ground, level} = builder;

    for (const [u, v] of bolshevoMarketGlobes) {
        const x = u - building.x;
        const z = v - building.z;
        const y = ground(x, z);
        drum(metal, milk, x, y + 1.516, z, 0.067, 3.376, 0.051, 7);
        drum(metal, 0x6d_70_70, x, y + 0.217, z, 0.107, 0.628, 0.084, 8);
        drum(metal, grey, x, y + 3.073, z, 0.112, 0.187, 0.178, 8);
        orb(lamp, light(0xff_ef_d7, 0.993), x, y + 3.309, z, 0.239, 0.252, 0.239, 9);
    }

    const corner = [
        [-585.987, -1408.773],
        [-583.862, -1414.642],
        [-580.783, -1417.331],
        [-570.328, -1450.852],
        [-568.531, -1469.054],
    ];

    level(194);

    for (const [i, [a, c]] of corner.entries()) {
        if (!i) {
            continue;
        }

        const [u, v] = corner[i - 1];
        const n = Math.ceil(Math.hypot(u - a, v - c) / 1.182);

        for (let k = 0; k < n; k++) {
            const x = u + ((a - u) * (k + 0.5)) / n - building.x,
                z = v + ((c - v) * (k + 0.5)) / n - building.z;

            box(
                builder.concrete,
                k % 2 ? 0x35_36_39 : white,
                x,
                ground(x, z) + 0.007,
                z,
                Math.hypot(u - a, v - c) / n,
                0.213,
                0.174,
                Math.atan2(c - v, a - u),
            );
        }
    }

    for (const j of [1, 3, 5, 8, 11]) {
        const [u, v] = bolshevoMarketGlobes[j];
        const x = u - building.x - 0.671;
        const z = v - building.z - 0.314;
        const y = ground(x, z);
        drum(metal, iron, x, y + 0.327, z, 0.218, 0.707, 0.241, 10);
        drum(metal, slate, x, y + 0.683, z, 0.202, 0.036, 0.202, 10);
        rod(metal, grey, [x - 0.19, y + 0.679, z], [x + 0.19, y + 0.679, z], 0.061);
    }

    level();
};

export const buildBolshevoFarmersMarket = (builder, building) => {
    plaza(builder, building);
    const {box, metal, matte} = builder;
    const ad = buildStoreStrips(builder, 'farmers', shops);

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i >= 10) {
                loading(builder, w, base, i);
                return;
            }

            const south = i === 8 || i === 9;
            box(matte, clay, 0, 0.391, 0.089, w + 0.073, 2.098, 0.213);

            if (i !== 4) {
                buildCladdingSheets(builder, steel, 0, 0.174, w, 1.335, 15.747, 1.34, 1.462);
            }

            if (south) {
                buildCladdingSheets(builder, red, 0, 0.23, w, 13.418, 3.673, 1.014, 1.186);
                const n = i === 8 ? 12 : 1;
                const step = w / n;

                for (let j = 0; j < n; j++) {
                    const x = step * (j + 0.5 - n * 0.5);

                    for (const y of [10.318, 14.129]) {
                        continuous(builder, x, 0.266, step - 0.691, y, 1.868, 3, 0.0518 * j + y);
                    }
                }

                if (i === 8) {
                    street(builder, w, base, ad);
                } else {
                    buildCornerStairwell(builder, w, base);
                }
            } else if (i === 4) {
                longSide(builder, w, base);
            } else {
                tallWindows(builder, w, base, ad, i);
            }

            box(metal, iron, 0, building.height - 0.041, 0.193, w + 0.261, 0.176, 0.628);
        },
        steel,
        grey,
    );

    for (const [x, z, q] of [
        [-5, 21, 1],
        [-12.741, 27.761, 2],
        [9.551, -9.41, 1],
        [9, 9, 2],
    ]) {
        box(metal, iron, x, building.height + 0.672, z, 4.27, 1.437, 2.534);
        box(metal, steel, x, building.height + 1.451, z, 4.571, 0.191, 2.826);

        for (const d of [-1, 1]) {
            const u = x + d * 0.874;
            builder.drum(metal, slate, u, building.height + 1.665, z, 0.593, 0.722, 0.689, 10);
            builder.drum(metal, grey, u, building.height + 2.031, z, 0.766, 0.174, 0.521, 10);

            if (q > 1) {
                builder.drum(
                    metal,
                    iron,
                    u,
                    building.height + 2.052,
                    z + 1,
                    0.047,
                    3.213,
                    0.047,
                    7,
                );
            }
        }
    }
};
