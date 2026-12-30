import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildRecessedEntry,
    buildStoreStrips,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {createGalleryMosaicMaterial} from './gallery-mosaics.js';
import {greatWallShopfronts, greatWallEntrances, greatWallWings} from './great-wall-plan.js';

const street = 'улица 50-летия ВЛКСМ';

const {PI} = Math,
    iron = 0x57_52_50,
    porcelain = 0xe6_e5_dc,
    stone = 0xaf_af_a9;

const fascia = [
    ['ПРОДУКТЫ', '447a43', 'fbe59b', 'ОВОЩИ • ФРУКТЫ'],
    ['М А С Т Е Р', '334658', 'e5eff9', 'ремонт и мастерская'],
    ['ДОМОВОЙ', '495755', 'f0dfc7', 'всё для дома'],
    ['ХОЗТОВАРЫ', 'a88556', 'f3ece0'],
    ['АПТЕКА', '218060', 'faf7ec', '+   лекарства и здоровье'],
    ['ВЫМПЕЛ', 'e4e6ed', '283365', 'СПОРТИВНАЯ ШКОЛА'],
    ['КОРЕЙКО', '25417b', 'f3f6fa', 'А В Т О З А П Ч А С Т И'],
    ['ОПТИКА', 'e6e2d9', '295677', 'подбор очков'],
    ['КОФЕ', '533828', 'f3e5cf', 'каждый день', 'bold 92px Georgia'],
    ['К О С М Е Т И К А', 'e5d4cb', '534242', '', 'bold 73px Arial'],
    ['TATTLERS', '37362f', 'f5e1b4', '', 'bold 97px Georgia'],
    [
        'ДЕТСКАЯ БИБЛИОТЕКА',
        'd7d2c2',
        '8a2c28',
        'имени Бориса Заходера',
        'bold 63px Arial',
        ctx => {
            ctx.fillStyle = '#ab3027';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(162, 136);
            ctx.lineTo(0, 136);
            ctx.fill();
        },
    ],
    ['ЮНОШЕСКАЯ БИБЛИОТЕКА', '2f3645', 'f4f3e5', 'имени Олега Куваева', 'bold 62px Arial'],
    ['ПРОГРЕСС', '88533d', 'faf0dc', 'книги и канцтовары'],
];

const landing = (builder, x, z, w, y, ramp = false) => {
    const {box, metal, matte, line, level} = builder;
    const top = y + 0.477;

    const left = x - w * 0.5 - 0.646,
        right = x + w * 0.5 + 0.646;

    for (let i = 0; i < 3; i++) {
        box(
            builder.concrete,
            stone,
            x,
            y + 0.152 * (i + 1) - 0.132,
            z + 0.79 - 0.15 * i,
            w + 1.316,
            0.289,
            1.932 - 0.301 * i,
        );

        box(
            matte,
            0x90_86_79,
            x,
            y + 0.148 + i * 0.152,
            z + 1.743 - i * 0.3,
            w + 1.307,
            0.087,
            0.039,
        );

        if (ramp) {
            box(
                metal,
                0xd7_b6_52,
                x,
                y + 0.18 + i * 0.152,
                z + 1.58 - i * 0.3,
                w + 0.889,
                0.034,
                0.064,
            );
        }
    }

    if (!ramp) {
        return;
    }

    const len = 5.796;
    const x0 = left - len;
    const depth = 1.219;
    const silver = ramp === 1 ? 0x54_57_54 : 0xbf_c4_c6;

    box(
        metal,
        silver,
        left - len * 0.5,
        y + 0.183,
        z + 0.713,
        len + 0.091,
        0.096,
        depth,
        0,
        0,
        0.078,
    );

    for (const s of [-1, 1]) {
        const v = z + 0.713 + s * depth * 0.5;
        box(metal, silver, left - len * 0.5, y + 0.273, v, len + 0.053, 0.167, 0.064, 0, 0, 0.078);

        line(
            metal,
            silver,
            [
                [x0, y + 0.031, v],
                [x0, y + 0.864, v],
                [left, top + 0.849, v],
                [left, top, v],
            ],
            0.055,
            0.052,
            6,
        );

        for (const k of [0.33, 0.667]) {
            box(metal, silver, x0 + len * k, y + 0.391 + k * 0.319, v, 0.042, 1.116, 0.043);
        }
    }

    line(
        metal,
        silver,
        [
            [right - 0.167, y + 0.582, z + 0.307],
            [right - 0.167, top + 0.849, z + 0.307],
            [right - 0.167, top + 0.849, z + 1.185],
            [right - 0.167, y + 0.938, z + 1.711],
            [right - 0.167, y + 0.124, z + 1.711],
        ],
        0.054,
    );

    level(96);

    for (let i = 0; i < 48; i++) {
        const u = (i + 0.5) / 48;

        box(
            metal,
            0x74_74_70,
            x0 + u * len,
            y + 0.003 + 0.449 * u,
            z + 0.713,
            0.046,
            0.039,
            depth - 0.044,
        );
    }

    level();
};

const ledge = builder => {
    const {pose, box, metal, matte, level} = builder;

    for (const {start, end} of greatWallWings) {
        const len = end - start,
            x = (end + start) * 0.5;

        box(builder.concrete, stone, x, 4.052, 8.589, len, 0.398, 4.904);
        box(metal, 0x60_59_53, x, 4.407, 8.641, len, 0.097, 4.771);
        box(builder.concrete, 0xd1_cd_c4, x, 4.336, 11.027, len, 0.878, 0.209);
        box(metal, 0x64_59_54, x, 4.786, 11.084, len, 0.084, 0.257);
        const n = Math.floor(len / 3.167);

        for (let i = 0; i <= n; i++) {
            const u = start + ((end - start) * i) / n;
            box(matte, 0x87_84_7d, u, 3.813, 8.422, 0.144, 0.179, 4.398);
            level(208);
            box(metal, 0x79_74_70, u, 4.342, 11.136, 0.032, 0.841, 0.016);
            level();
        }

        for (const s of [-1, 1]) {
            const u = s < 0 ? start : end;
            const outer = Math.abs(u) > 160;
            const span = outer ? 4.649 : 4.162;

            pose(u, 0, 6.51 + span * 0.5, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: span,
                    h: 5.668,
                    base: -1.227,
                    tile: wallFinish.whiteBrick,
                    color: 0xdf_b2_87,
                    width: 0,
                });

                box(matte, 0x60_4e_4a, 0, -0.418, 0.033, span, 1.273, 0.165);
                box(metal, 0x7e_77_6c, 0, 4.453, 0.084, span + 0.16, 0.118, 0.282);
            });
        }
    }

    for (const [a, b, z] of greatWallShopfronts) {
        const x = (a + b) * 0.5;
        box(matte, 0x47_44_45, x, 1.315, (z + 6.382) * 0.5, b - a, 5.121, z - 6.454);
        box(matte, 0x49_40_46, x, 0.278 + builder.ground(x, z), z - 0.039, b - a, 0.611, 0.244);
        box(metal, 0x68_60_61, x, 3.758, z, b - a, 0.192, 0.127);
    }
};

const tesserae = builder => {
    // artwork shares a padded atlas, including the wrap around the jamb of the auto parts shop
    const sheet = createGalleryMosaicMaterial(builder);

    const panel = (id, x, y, z, width, height, dir, a = 0, b = 1) => {
        const v = (id < 3 ? 0.501 : 0.001) + 0.003;
        const u = ((id % 3) + 0.011) / 3;

        const l = u + 0.326 * a,
            r = u + 0.326 * b;

        builder.pose(x, y, z, dir, () => {
            builder.skin(sheet, 0xed_ec_e3, [
                [
                    [-width * 0.5, 0, 0, l, v],
                    [width * 0.5, 0, 0, r, v],
                ],
                [
                    [-width * 0.5, height, 0, l, v + 0.491],
                    [width * 0.5, height, 0, r, v + 0.491],
                ],
            ]);
        });
    };

    for (const [i, x, z, w] of [
        [4, -145.965, 10.184, 4.508],
        [1, -114.157, 10.177, 3.841],
        [3, -13.625, 9.429, 5.774],
        [2, 50.019, 10.348, 5.573],
        [0, 127.651, 10.124, 4.196],
    ]) {
        const y = builder.ground(x, z);
        const hi = (i === 3 ? 2.846 : 3.626) - y - 0.417;

        builder.box(
            builder.matte,
            0xc0_b2_9e,
            x,
            y + 0.5 * hi + 0.408,
            z - 0.099,
            w + 0.171,
            hi + 0.171,
            0.201,
        );

        panel(i, x, y + 0.417, z + 0.019, w, hi, 0, 0, i === 3 ? 0.781 : 1);

        if (i === 3) {
            panel(i, x + w * 0.5 + 0.087, y + 0.417, z - 0.382, 0.856, hi, -PI * 0.5, 0.781, 1);
            const u = x + w * 0.5;
            builder.box(builder.matte, 0x48_41_45, x, 3.257, z - 0.039, w, 0.887, 0.123);
            buildShopInterior(builder, 26, x, 3.252, z + 0.034, w - 0.14, 0.787);

            for (const q of [-1.427, 0, 1.427]) {
                builder.box(builder.metal, 0x6c_60_59, x + q, 3.24, z + 0.129, 0.069, 0.891, 0.091);
            }

            builder.box(builder.matte, 0x8e_84_77, x, 2.847, z + 0.09, w, 0.121, 0.113);
            builder.box(builder.metal, 0xa9_9d_83, x, 3.283, z + 0.167, 2.041, 0.714, 0.063);

            builder.panel(
                builder.letters('АВТОЗАПЧАСТИ'),
                0x8d_29_24,
                x,
                3.291,
                z + 0.222,
                1.812,
                0.229,
            );

            builder.box(builder.matte, 0x53_47_44, u + 0.079, 3.282, z - 0.651, 0.097, 0.87, 1.392);
        }

        for (let j = 0; j < 3; j++) {
            builder.box(
                builder.matte,
                0x5c_53_50,
                x,
                y + 0.09 + j * 0.127,
                z + 0.018,
                w + 0.083,
                0.121,
                0.014,
            );
        }
    }

    panel(5, -38.658, 2.526, 10.504, 1.181, 1.171, 0);
};

const plainShops = (builder, sign) => {
    const {box, metal, matte} = builder;

    // interrupted shop windows in the older southern part
    for (const [a, b, z, shop, roomId, x, w] of [
        [-161.675, -148.312, 10.473, 0, 3, -151.478, 2.073],
        [-143.582, -116.123, 10.096, 1, 28, -130.051, 2.106],
        [-112.161, -91.614, 9.876, 2, 30, -103.245, 2.227],
        [-91.614, -82.673, 9.038, 3, 28, -88.319, 1.687],
        [-71.177, -55.574, 9.501, 4, 2, -61.163, 1.662],
        [-10.709, -5.547, 8.739, 6, 26, -8.467, 1.511],
        [5.949, 17.093, 9.122, 7, 12, 13.016, 1.749],
        [17.093, 32.858, 10.224, 8, 11, 23.601, 1.819],
        [32.858, 42.007, 10.238, 9, 14, 39.174, 1.288],
        [118.732, 125.596, 9.982, 13, 10, 121.183, 1.744],
    ]) {
        const y = builder.ground(x, z);

        let tint;

        if (shop === 0) {
            tint = 0x48_62_45;
        } else if (shop === 9) {
            tint = 0xa9_9c_92;
        } else {
            tint = shop === 8 ? 0x37_2b_23 : 0x78_77_77;
        }

        const u = (a + b) * 0.5;
        const span = b - a;
        const bottom = y + 0.469;
        const h = 3.791 - bottom;
        const center = bottom + 0.5 * h;
        const n = Math.max(1, Math.round(span / 7.381));

        for (let i = 0; i < n; i++) {
            buildShopInterior(
                builder,
                roomId,
                u + span * ((i + 0.5) / n - 0.5),
                center,
                z + 0.036,
                span / n - 0.021,
                h,
                0,
                0,
                1.832,
            );
        }

        const count = Math.ceil(span / 1.82);
        box(metal, tint, u, bottom, z + 0.078, span, 0.084, 0.138);
        box(metal, tint, u, 2.768 + y, z + 0.093, span, 0.084, 0.153);

        for (let i = 0; i <= count; i++) {
            const j = a + (span * i) / count;

            if (Math.abs(x - j) < w * 0.5) {
                continue;
            }

            box(metal, tint, j, center, z + 0.092, 0.092, h, 0.136);
        }

        const signWidth = Math.min(shop === 8 ? 4.818 : 7.41, span - 0.19);

        if (shop === 6) {
            box(matte, iron, x + 1.416, y + 1.597, z + 0.202, 1.269, 1.997, 0.113);
            sign(shop, x + 1.416, y + 1.839, z + 0.318, 1.227, 0.393);
            box(matte, 0xe5_e6_da, x + 1.416, y + 1.17, z + 0.328, 1.226, 0.819, 0.015);

            for (let j = 0; j < 3; j++) {
                for (let k = 0; k < 4; k++) {
                    builder.orb(
                        metal,
                        0x3e_60_89,
                        x + 0.964 + j * 0.421,
                        y + 0.874 + k * 0.19,
                        z + 0.347,
                        0.121,
                        0.067,
                        0.017,
                        8,
                    );
                }
            }
        } else {
            sign(shop, u, 4.318, 11.319, signWidth, 0.879, 0.137);

            if (span > 14) {
                buildCondenser(builder, u - span * 0.417, 3.366, z + 0.18);
            }
        }

        buildRecessedEntry(
            builder,
            x,
            y + 0.475,
            z + 0.157,
            w,
            2.314,
            shop === 8 ? 0x68_53_40 : 0xcc_ca_c4,
            w < 1.38 ? 1 : 2,
        );
    }

    for (const [x, z] of [
        [-16.271, 11.227],
        [-14.691, 11.121],
        [9.262, 11.539],
        [11.03, 11.421],
    ]) {
        builder.orb(matte, 0xdd_b1_53, x, builder.ground(x, z) + 0.011, z, 0.278, 0.219, 0.278, 10);
    }

    for (const x of [-159.678, -99.482, 68.476, 109.723]) {
        addAddressPlate(builder, street, '5/16', x, 4.307, 11.228);
    }
};

const chessClub = (builder, sign) => {
    const {box, metal, matte} = builder;

    // silhouettes and the vanishing lines of the board are printed on the lower panes
    const mural = builder.graphic('chess-board', 1904, 294, (ctx, w, h) => {
        const tint = ctx.createLinearGradient(0, 0, 0, h);
        tint.addColorStop(0, '#83a3a9');
        tint.addColorStop(0.33, '#cbdad6');
        tint.addColorStop(1, '#e5e9e9');
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, w, h);
        const square = i => (w / 17) * (1 - i * 0.11);
        const row = i => h * (0.336 + 1.932 / (i + 2.81));

        for (let i = 8; i >= 0; i--) {
            for (let j = 0; j < 90; j++) {
                ctx.fillStyle = (j + i) % 2 ? '#e7ece9' : '#243032';
                const x = (j - 45) * square(i);
                const u = (j - 45) * square(i + 1);
                ctx.beginPath();
                ctx.moveTo(w * 0.5 + x, row(i));
                ctx.lineTo(w * 0.5 + x + square(i) + 1, row(i));
                ctx.lineTo(w * 0.5 + u + square(i + 1) + 1, row(i + 1) - 1);
                ctx.lineTo(w * 0.5 + u, row(i + 1) - 1);
                ctx.closePath();
                ctx.fill();
            }
        }

        const fog = ctx.createLinearGradient(0, 0, 0, h);
        fog.addColorStop(0.36, '#c1d9e2');
        fog.addColorStop(1, 'rgba(155,191,191,0)');
        ctx.fillStyle = fog;
        ctx.fillRect(0, 0, w, h);

        for (let j = 0; j <= 2; j++) {
            const n = [14, 9, 6][j],
                size = [0.474, 0.814, 1.255][j];

            for (let i = 0; i < n; i++) {
                ctx.save();
                const x = ((i + 0.48 + 0.211 * Math.cos(i * 17 + j)) * w) / n;
                let labelOffset;

                if (j === 2) {
                    labelOffset = 231;
                } else {
                    labelOffset = j === 1 ? 184 : 158;
                }

                ctx.translate(x, labelOffset + 22 * Math.sin(16 * i));
                ctx.scale(size, size);
                ctx.globalAlpha = 0.483 + 0.22 * j;
                ctx.fillStyle = '#192e36';
                ctx.beginPath();
                ctx.ellipse(17, 0, 47, 10, 0, 0, PI * 2);
                ctx.fill();
                const piece = ctx.createLinearGradient(-24, 0, 21, 0);
                const light = (i + 3 * j) % 4 === 0;
                piece.addColorStop(0, light ? '#778388' : '#0a161c');
                piece.addColorStop(0.567, light ? '#e4eeee' : '#485d62');
                piece.addColorStop(1, light ? '#b4caca' : '#070a09');
                ctx.fillStyle = piece;
                ctx.beginPath();
                ctx.moveTo(-28, 0);
                ctx.quadraticCurveTo(-31, -11, -18, -17);
                ctx.quadraticCurveTo(-5, -41, -9, -64);
                ctx.lineTo(-14, -72);
                ctx.lineTo(14, -72);
                ctx.quadraticCurveTo(3, -41, 18, -16);
                ctx.quadraticCurveTo(29, -12, 28, 0);
                ctx.closePath();
                ctx.fill();
                ctx.fillRect(-21, -22, 42, 5);
                ctx.fillRect(-14, -62, 28, 5);
                ctx.beginPath();
                ctx.ellipse(0, -83, 14, i % 3 === 0 ? 21 : 15, 0, 0, PI * 2);
                ctx.fill();

                if (i % 4 === 0) {
                    ctx.fillRect(-2, -124, 4, 26);
                    ctx.fillRect(-9, -117, 18, 4);
                }

                if (i % 4 === 1) {
                    ctx.fillRect(-19, -91, 38, 21);

                    for (let t = -1; t <= 1; t++) {
                        ctx.fillRect(t * 15 - 4, -99, 8, 11);
                    }
                }

                ctx.restore();
            }
        }
    });

    const x = -36.313;
    const z = 10.314;
    const w = 38.522;
    const y = builder.ground(-28.237, z) + 0.469;

    for (let i = 0; i < 5; i++) {
        buildShopInterior(
            builder,
            6,
            x + ((i - 2) * w) / 5,
            2.127,
            z + 0.028,
            w / 5 - 0.004,
            3.376,
            0,
            0,
            1.65,
            0xe3_ed_eb,
        );
    }

    box(matte, 0x41_3c_3a, x, y - 0.389, z + 0.061, w, 0.757, 0.156);

    for (let j = 0; j < 4; j++) {
        builder.panel(
            mural,
            0xe3_ee_ed,
            x + ((j - 1.5) * w) / 4,
            y + 0.852,
            z + 0.087,
            w / 4,
            1.633,
        );
    }

    for (const yy of [y, y + 1.662, 3.789]) {
        box(metal, porcelain, x, yy, z + 0.142, w, 0.089, 0.092);
    }

    const xx = -28.237;

    for (let j = 0; j <= 26; j++) {
        const u = x + w * (j / 26 - 0.5);

        if (Math.abs(u - xx) < 1.17) {
            continue;
        }

        box(metal, porcelain, u, (y + 3.826) * 0.5, z + 0.142, 0.075, 3.884 - y, 0.101);
    }

    box(matte, porcelain, xx, y + 1.337, z + 0.179, 2.344, 2.661, 0.112);
    buildRecessedEntry(builder, xx, y, z + 0.237, 2.351, 2.488, porcelain);
    sign(5, xx, y + 2.831, z + 0.256, 2.465, 0.542);

    builder.panel(
        builder.letters('Д Е Б Ю Т'),
        0x22_38_72,
        xx - 0.214,
        y + 1.464,
        z + 0.341,
        1.623,
        0.349,
    );

    box(metal, 0x28_35_6b, xx - 0.827, y + 2.103, z + 0.318, 0.451, 0.599, 0.034);

    for (let i = 0; i < 5; i++) {
        box(metal, 0xad_ad_af, xx - 0.826, y + 2.153 - i * 0.033, z + 0.343, 0.317, 0.011, 0.036);
    }
};

const tallGlazing = (builder, l, r, z, y, tint, id, n = 6) => {
    const {box, metal} = builder;
    const w = r - l;
    const h = 3.847 - y;
    const x = (r + l) * 0.5;
    const count = Math.ceil(w / 8.31);

    for (let i = 0; i < count; i++) {
        buildShopInterior(
            builder,
            id,
            x + w * ((i + 0.5) / count - 0.5),
            y + h * 0.5,
            z + 0.092,
            w / count - 0.004,
            h,
            0,
            0,
            2.224,
            0xcc_cf_d0,
        );
    }

    for (const v of [y + 0.031, 3.823]) {
        box(metal, tint, x, v, z + 0.173, w, 0.105, 0.119);
    }

    for (let i = 0; i <= n; i++) {
        box(metal, tint, l + (w * i) / n, y + h * 0.5, z + 0.181, 0.071, h, 0.09);
    }
};

const summer = builder =>
    builder.graphic('salon', 692, 793, (ctx, w, h) => {
        ctx.fillStyle = '#aa7974';
        ctx.fillRect(0, 0, w, h);
        const palette = ['#d7c6ba', '#d59272', '#e58879', '#e6ceac', '#92a392', '#a65e5a'];
        ctx.shadowBlur = 7;
        ctx.shadowColor = 'rgba(25,11,7,.54)';
        ctx.shadowOffsetY = 3;

        for (let i = 14; i >= -1; i--) {
            for (let j = -1; j < 10; j++) {
                ctx.fillStyle =
                    palette[Math.floor(Math.abs(Math.cos(i * 134.19 + j * 0.7661) * 578.716)) % 6];

                ctx.beginPath();
                ctx.arc(87 * j + (i % 2 ? 0 : 44), 54 * i, 44, 0, PI * 2);
                ctx.fill();
            }
        }
    });

const beauty = (builder, sign) => {
    const z = 10.245;
    tallGlazing(builder, 42.007, 47.182, z, 0.167, 0x34_3b_3c, 5, 4);

    builder.pose(45.323, builder.ground(45.323, 10) + 0.47, 10.516, 0, () => {
        builder.panel(summer(builder), 0xf5_eb_df, 0, 1.401, 0, 2.487, 2.807);
        builder.box(builder.matte, 0x39_34_35, 0, 1.147, 0.048, 1.432, 2.312, 0.059);
        buildShopInterior(builder, 5, 0, 1.109, 0.112, 1.057, 2.214);
        buildRecessedEntry(builder, 0, 0.03, 0.175, 1.102, 2.208, 0x30_30_2d, 1);
        sign(10, 0, 2.316, 0.223, 1.521, 0.248, 0.084);
        builder.panel(builder.letters('TATTLERS'), 0xf2_e5_ce, 0, 1.968, 0.261, 0.763, 0.156);

        for (let i = -1; i <= 1; i++) {
            builder.orb(builder.metal, 0xcb_17_26, i * 0.246, 1.291, 0.256, 0.068, 0.084, 0.013, 8);
        }

        builder.panel(builder.letters('ВЫБИРАЮ'), 0xfe_f5_df, -2.253, 1.927, -0.039, 1.323, 0.206);
        builder.panel(builder.letters('СЕБЯ'), 0xfe_f1_db, -2.053, 1.692, -0.039, 0.935, 0.214);
    });
};

const cloth = builder => {
    const curtain = builder.graphic('library-sheers', 784, 570, (ctx, w, h) => {
        for (let i = 0; i < w; i++) {
            const x = (2 * PI * i) / w;

            const light =
                136 + 23 * Math.sin(x * 11) + 15 * Math.sin(x * 24 + 0.781) + 16 * Math.cos(x * 7);

            ctx.fillStyle = `rgb(${light * 0.884},${light},${light * 0.783})`;
            ctx.fillRect(i, 0, 1, h);
        }

        const fade = ctx.createLinearGradient(0, 0, 0, h);
        fade.addColorStop(0, 'rgba(25,42,37,.55)');
        fade.addColorStop(0.257, 'rgba(166,187,190,.34)');
        fade.addColorStop(0.524, 'rgba(222,224,207,.31)');
        fade.addColorStop(0.562, 'rgba(75,107,91,.38)');
        fade.addColorStop(1, 'rgba(12,21,32,.65)');
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 14; i++) {
            const x = i * 59;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.quadraticCurveTo(x - 4, 328, x + 29 * Math.sin(i), h);
            ctx.lineWidth = 22 + 6 * Math.cos(i);
            ctx.strokeStyle = 'rgba(243,248,251,.146)';
            ctx.stroke();
        }

        for (let y = 1; y < h; y += 6) {
            ctx.fillStyle = 'rgba(225,219,196,.11)';
            ctx.fillRect(0, y, w, 1.2);
        }
    });

    curtain.emissiveIntensity = 0;
    return curtain;
};

const bookFair = (builder, x, y, z) => {
    const books = builder.graphic('shelves-at-za', 496, 708, (ctx, w, h) => {
        const inks = [
            '#e1583d',
            '#287c79',
            '#22639f',
            '#ac7923',
            '#a33a4b',
            '#512b5a',
            '#519aa7',
            '#eed19b',
            '#d3c09d',
        ];

        const titles = ['СТИХИ', 'СКАЗКИ', 'ПРИРОДА', 'ПТИЦЫ', 'КОСМОС', 'СЕВЕР', 'МОРЕ', 'ЛЕС'];
        ctx.fillStyle = '#353833';
        ctx.fillRect(0, 0, w, h);
        ctx.font = '900 11px Georgia';
        ctx.textAlign = 'center';

        for (let j = 0; j < 5; j++) {
            const base = h - ((j + 0.083) * h) / 5;

            for (let i = 0; i < 6; i++) {
                const hue = (i + 3 * j + 2 * i * j) % inks.length,
                    u = 42 + 82.2 * i;

                ctx.fillStyle = inks[hue];
                ctx.fillRect(u - 38, base - 118, 75, 119);
                ctx.fillStyle = '#f9e9c2';
                ctx.fillText(titles[(i + j * 5) % titles.length], u, base - 97, 69);
                ctx.beginPath();
                ctx.arc(u + 7, base - 59, 17, 0, 2 * PI);
                ctx.fill();
                ctx.fillStyle = inks[(hue + 2) % inks.length];
                ctx.beginPath();
                ctx.moveTo(u - 37, base - 48);
                ctx.lineTo(u + 14, base - 71);
                ctx.lineTo(u + 38, base - 26);
                ctx.lineTo(u + 38, base);
                ctx.lineTo(u - 37, base);
                ctx.fill();
            }

            ctx.fillStyle = '#e7e4dc';
            ctx.fillRect(0, base - 9, w, 12);
            ctx.fillStyle = '#92664a';
            ctx.fillRect(0, base + 3, w, 6);
        }
    });

    builder.box(builder.metal, 0xb2_ad_9e, x, y + 1.04, z, 1.141, 1.611, 0.074);
    builder.panel(books, 0xd3_cb_bd, x, y + 1.044, z + 0.051, 1.099, 1.566);
};

const libraries = (builder, sign) => {
    const {box, matte, metal} = builder;

    const color = 0x6d_67_65,
        curtain = cloth(builder);

    for (const [a, b, z, x, w, i] of [
        [65.017, 94.161, 10.354, 76.838, 1.873, 11],
        [94.161, 118.732, 10.179, 108.374, 1.791, 12],
    ]) {
        const y = builder.ground(x, z) + 0.482;
        const l = a + 0.772;
        const r = b - 0.878;
        const n = Math.round((r - l) / 1.873);
        const dim = i === 12;
        tallGlazing(builder, l, r, z, y, color, 10, n);
        box(matte, 0x39_35_35, (l + r) * 0.5, y - 0.464, z + 0.082, r - l, 0.882, 0.216);
        box(metal, 0x71_6b_6a, (l + r) * 0.5, y + 2.624, z + 0.194, r - l, 0.071, 0.089);

        for (const mid of [a + 0.371, b - 0.427]) {
            builder.pose(mid, 0, z + 0.151, 0, () => {
                buildElevation(builder, {
                    w: 0.875,
                    base: -1.099,
                    h: 5.014,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: 0xdf_b4_8f,
                });

                box(matte, 0x60_4e_4a, 0, y + 0.024, 0.081, 0.896, 1.356, 0.137);
            });
        }

        const span = (r - l) / n;

        for (let k = 0; k < n; k++) {
            const u = l + span * (k + 0.5);

            if (Math.abs(x - u) < 1.307) {
                continue;
            }

            if (dim || k % 7 === 0 || k === 1 || k === 10) {
                const shade = dim ? 0xe0_eb_d9 : 0xcc_d0_c8;
                const height = 3.673 - y;
                const step = k % 3;

                builder.skin(curtain, shade, [
                    [
                        [u - span * 0.5, y + 0.098, z + 0.113, step / 3, 0],
                        [u + span * 0.5, y + 0.098, z + 0.113, (step + 1) / 3, 0],
                    ],
                    [
                        [u - span * 0.5, y + 0.098 + height, z + 0.113, step / 3, 1],
                        [u + span * 0.5, y + 0.098 + height, z + 0.113, (step + 1) / 3, 1],
                    ],
                ]);
            } else if (k === 2 || k === 4 || k === 8 || k === 12) {
                bookFair(builder, u, y, z + 0.124);
            }
        }

        box(metal, 0x5d_5c_57, x, y + 1.26, z + 0.288, w + 0.132, 2.574, 0.069);
        buildRecessedEntry(builder, x, y, z + 0.361, w, 2.556, 0x65_5f_59);

        for (const s of [-1, 1]) {
            const u = x + s * 0.41;
            box(metal, 0x58_53_50, u, y + 1.347, z + 0.431, 0.065, 0.66, 0.048);

            if (s > 0) {
                builder.orb(matte, 0xff_cb_43, u, y + 1.586, z + 0.484, 0.092, 0.092, 0.014, 10);
            }
        }

        sign(i, x, y + 2.933, z + 0.362, 2.391, 0.63);

        for (const [j, side] of dim
            ? [
                  [-1, -1],
                  [1, -1],
                  [1, 1],
                  [0, 1],
              ]
            : [
                  [-1, 1],
                  [1, 1],
                  [0, 1],
              ]) {
            const u = x + side * (2.477 + j * 0.511);

            box(
                matte,
                j === 0 ? 0xeb_e0_cb : 0xf0_f0_ef,
                u,
                y + 1.298,
                z + 0.239,
                0.456,
                0.627,
                0.034,
            );

            box(matte, dim ? 0x6b_78_96 : 0xab_30_27, u, y + 1.493, z + 0.261, 0.415, 0.098, 0.012);
            builder.level(101);

            for (let k = 0; k < 4; k++) {
                box(matte, 0x7d_77_73, u, y + 1.312 - 0.061 * k, z + 0.266, 0.351, 0.019, 0.016);
            }

            builder.level();
        }

        if (!dim) {
            builder.drum(
                matte,
                0x32_6c_46,
                x + 2.24,
                y - 0.134,
                z + 1.028,
                0.194,
                0.643,
                0.256,
                12,
            );

            builder.drum(metal, 0x21_2b_24, x + 2.24, y + 0.19, z + 1.028, 0.232, 0.023, 0.228, 12);
        }
    }
};

const furniture = builder => {
    const {box, metal, matte, level} = builder;
    const a = 129.783;
    const b = 161.675;
    const w = b - a;
    const z = 10.287;
    const x = (a + b) * 0.5;
    const y = builder.ground(139.016, z);
    tallGlazing(builder, a, b, z, y + 0.426, 0x2a_30_33, 24, 17);
    box(metal, 0x2e_29_29, x, y + 0.177, z + 0.139, w, 0.547, 0.128);
    box(metal, 0x31_32_33, x, 2.819, z + 0.164, w, 0.123, 0.114);
    buildRecessedEntry(builder, 139.016, y + 0.473, z + 0.235, 1.884, 2.76, 0x2b_31_34);
    box(matte, 0xc6_29_43, x, 4.114, z + 0.432, w, 1.317, 1.124);

    const title = builder.graphic(
        'kitchens',
        852,
        206,
        (ctx, width) => {
            ctx.font = 'italic 900 184px Georgia';
            ctx.fillStyle = '#fff';
            ctx.textAlign = 'center';
            ctx.fillText('Мария', width * 0.5, 149, width - 16);
        },
        true,
    );

    builder.panel(title, 0xff_ee_e6, x + 2.547, 4.116, 11.331, 4.407, 0.927);

    for (const u of [x - 7.973, x + 10.194]) {
        builder.panel(
            builder.letters('КУХНИ  и  ШКАФЫ'),
            0xff_ef_df,
            u,
            4.125,
            11.348,
            7.596,
            0.689,
        );
    }

    for (const u of [134.817, 141.781, 145.314, 153.039, 156.917]) {
        box(matte, 0xb6_26_37, u, y + 2.067, z + 0.132, 1.156, 1.613, 0.044);
        builder.panel(builder.letters('−10%'), 0xff_f1_de, u, y + 2.252, z + 0.161, 0.924, 0.401);

        for (let i = 0; i < 3; i++) {
            box(matte, 0xe4_c7_b3, u, y + 1.886 - i * 0.104, z + 0.157, 0.64, 0.029, 0.019);
        }
    }

    level(216);

    for (let j = 0; j < 9; j++) {
        const u = x + (j - 4) * 3.383;
        box(metal, iron, u, 5.044, 10.091, 0.051, 0.056, 3.486, 0, -0.179);
        box(metal, iron, u, 5.333, 11.911, 0.42, 0.13, 0.281, 0, -0.245);
        box(builder.lamp, 0xff_ee_d9, u, 5.278, 11.861, 0.356, 0.049, 0.218, 0, -0.245);
    }

    level();
};

export const buildGreatWallShoppingGallery = builder => {
    const sign = buildStoreStrips(builder, 'fifty', fascia);
    ledge(builder);

    for (const [x, w] of greatWallEntrances) {
        const z = greatWallShopfronts.find(([l, r]) => x >= l && x < r)[2];
        let landingType;

        if (x === -28.237) {
            landingType = 1;
        } else {
            landingType = x === 76.838 ? 2 : 0;
        }

        landing(builder, x, z, w, builder.ground(x, z), landingType);
    }

    plainShops(builder, sign);
    beauty(builder, sign);
    libraries(builder, sign);
    furniture(builder);
    chessClub(builder, sign);
    tesserae(builder);
};
