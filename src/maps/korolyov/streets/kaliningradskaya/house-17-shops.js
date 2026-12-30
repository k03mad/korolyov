import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    BLOCK17_ONE_STREET_SIDE,
    block17OneCentralAxes,
    BLOCK17_ONE_BLIND_WALL,
    block17OneStall,
} from './house-17-1-plan.js';
import {buildHouse17Hatch} from './house-17-entrances.js';

const {PI} = Math;
const steel = 0x5c_50_44;
const trim = 0x45_49_47;
const cream = 0xff_fd_f4;
const green = 0x22_b8_58;
const brick = 0x92_44_37;

const panels = [
    ['Столички', 'f7ede5', 'b72034', '', 'italic bold 102px Georgia'],
    ['АПТЕКА', '27813d', 'fffdee', 'ЕЖЕДНЕВНО  ·  8 – 22'],
    [
        'КЛИНИКА СЕМЕЙНОЙ МЕДИЦИНЫ',
        'f0ece9',
        '9a2330',
        'стоматология   •   диагностика   •   специалисты',
        'bold 92px Arial',
    ],
    ['ТЕПЛОСЕТЬ', '467f91', 'f6f7fa', 'АБОНЕНТСКИЙ ОТДЕЛ'],
    ['НАШ ДОМ', '5ea346', '162c29'],
    ['ГОРОДСКИЕ ЦВЕТЫ', '142225', '76bb48', 'доставка цветов'],
    ['ПОДОЛОГИЯ', 'f1ebda', '6c4829'],
    ['OZON', '201fbf', 'f2faff', '', '900 103px Arial'],
    ['wb', 'be249e', 'ffffff', '', 'bold 118px Arial'],
    ['100 ВОЛЬТ', 'f6d63e', '20242d', 'РЕМОНТ ЭЛЕКТРОТРАНСПОРТА'],
    ['Лиса', 'ede9dc', '6f402b', 'студия красоты', 'italic bold 105px Georgia'],
    ['ОКНА И ДВЕРИ', 'eeeadb', '5b3325', 'УСТАНОВКА  ·  СЕРВИС'],
    ['ПУНКТ ВЫДАЧИ', '3a268a', 'f6f6f7'],
    ['ОВОЩИ  И  ФРУКТЫ', '543623', 'efe3c1', 'ежедневно с 8 до 22'],
];

// the doors are set between an angled bay and the front of the projecting stairs
const tenant = (builder, show, x, i) => {
    const {box, metal, matte} = builder;
    const side = i % 2 === 0 ? -1 : 1;
    const pickUp = i === 3;
    let paint;

    if (i === 0) {
        paint = 0xc0_c2_99;
    } else if (i === 2) {
        paint = 0xc2_da_ae;
    } else {
        paint = pickUp ? 0xff_e6_a3 : 0x9d_c6_ca;
    }

    const skin = pickUp ? 0xe4_dd_9e : 0xc2_e7_e5;
    let steps;

    if (i === 0) {
        steps = 5;
    } else {
        steps = i === 2 ? 4 : 3;
    }

    const y = steps * 0.138;
    const z = 2.569;

    builder.pose(x, 0, 0, 0, () => {
        box(matte, paint, 0, 1.841, -0.107, 2.733, 4.217, 0.226);
        box(matte, skin, 0, -0.045, -0.091, 2.716, 2.126, 0.196);
        box(matte, paint, -side * 1.336, 1.939, 1.244, 0.087, 3.994, 2.621);
        box(matte, skin, -side * 1.337, 0.422, 1.243, 0.092, 1.178, 2.631);
        const col = i === 3 ? 0x60_38_29 : steel;
        const width = i === 2 ? 1.646 : 1.591;
        box(matte, col, 0, y + 1.178, 0.026, width + 0.109, 2.345, 0.139);

        buildShopInterior(
            builder,
            [2, 8, 28, 24][i],
            0,
            y + 1.151,
            0.103,
            width,
            2.259,
            0,
            0,
            0.91,
            0xf5_f2_e7,
        );

        buildRecessedEntry(builder, 0, y, 0.145, width, 2.209, cream, 2);
        box(builder.concrete, 0xba_af_a0, 0, y - 0.583, z * 0.485, 2.641, 1.156, z + 0.11);
        const v = z - 0.39;

        for (let n = 0; n < steps; n++) {
            const d = z + (n + 0.5) * 0.331,
                h = y - (n + 1) * 0.138;

            box(
                builder.concrete,
                i === 0 ? 0x74_74_6b : 0xaf_aa_9e,
                0,
                h - 0.409,
                d,
                2.641,
                0.791,
                0.331,
            );

            box(metal, 0xb7_b6_ac, 0, h - 0.01, d + 0.166, 2.651, 0.034, 0.064);
        }

        let tall;

        if (i === 0) {
            tall = 3.798;
        } else {
            tall = i === 1 ? 3.75 : 3.88;
        }

        box(metal, 0x68_4d_3f, 0.059, tall, 0.5 * (z + 0.543), 2.936, 0.174, z + 0.64);

        box(
            builder.corrugated,
            col,
            0.057,
            tall + 0.094,
            0.5 * (z + 0.532),
            2.983,
            0.094,
            z + 0.773,
        );

        let boxColor;

        if (i === 3) {
            boxColor = 0xa4_35_23;
        } else {
            boxColor = i === 2 ? 0x85_42_35 : 0x77_49_38;
        }

        box(metal, boxColor, side * 1.203, (tall + y) * 0.5, v + 0.306, 0.098, tall - y, 0.107);

        box(
            builder.lamp,
            builder.light(0xff_ed_ce, 0.729),
            0,
            tall - 0.114,
            0.937,
            0.438,
            0.064,
            0.272,
        );

        const lamp = (s, lampIndex) =>
            builder.pose(s, 0, lampIndex, 0, () => {
                box(metal, col, 0, 2.721, 0.081, 0.078, 0.592, 0.174);
                builder.drum(metal, trim, 0, 2.88, 0.261, 0.146, 0.119, 0.022, 6);

                builder.drum(
                    builder.lamp,
                    builder.light(0xff_db_9c, 0.86),
                    0,
                    2.716,
                    0.261,
                    0.064,
                    0.259,
                    0.126,
                    6,
                );

                builder.drum(metal, trim, 0, 2.57, 0.261, 0.087, 0.081, 0.064, 6);
            });

        if (pickUp || i === 0) {
            lamp(side * 0.952, 0.103);
        }

        if (i === 2 || pickUp) {
            // one red metal leaf is usually propped open
            box(metal, brick, 0.513, y + 1.105, 0.287, 0.574, 2.219, 0.065);

            builder.pose(-0.777, y, 0.225, -1.318, () => {
                box(metal, brick, 0.505, 1.106, 0, 1.028, 2.212, 0.063);
                box(matte, 0xb6_91_7c, 0.506, 1.1, 0.048, 0.946, 2.131, 0.031);
                box(metal, 0x42_3e_38, 0.881, 1.017, 0.092, 0.057, 0.237, 0.073);
            });

            box(matte, 0x3c_39_34, 0, y + 0.021, 1.817, 1.254, 0.043, 0.694);
        }

        if (i === 0 || pickUp) {
            const offset = side * 0.838;
            const length = steps * 0.331 + 0.73;
            const m = Math.atan(y / length);

            box(
                i === 0 ? metal : builder.concrete,
                i === 0 ? 0x52_36_32 : 0xb9_ab_97,
                offset,
                y * 0.5,
                z - 0.065 + length * 0.5,
                0.828,
                0.104,
                length / Math.cos(m),
                0,
                m,
            );

            if (!pickUp) {
                for (const s of [-1, 1]) {
                    const u = offset + s * 0.411;

                    for (const h of [0.516, 0.906]) {
                        builder.rod(
                            metal,
                            0xc0_c2_ba,
                            [u, h + y, z - 0.154],
                            [u, h, z - 0.112 + length],
                            0.052,
                            0.051,
                            7,
                        );
                    }

                    for (const a of [0, 0.5, 1]) {
                        box(
                            metal,
                            steel,
                            u,
                            y * (1 - a) + 0.43,
                            z - 0.132 + a * length,
                            0.041,
                            0.978,
                            0.044,
                        );
                    }
                }
            }
        }

        if (i === 0) {
            box(metal, 0x89_78_6a, -0.015, 3.774, 3.486, 3.868, 0.081, 0.692);
            const mat = builder.light(0x24_c0_4e);

            for (const [w, h] of [
                [0.779, 0.261],
                [0.261, 0.779],
            ]) {
                box(builder.lamp, mat, -1.555, 4.028, 3.919, w, h, 0.107);
            }

            buildChannelLetters(
                builder,
                'АПТЕКА',
                -0.329,
                3.919,
                3.868,
                1.658,
                0.371,
                green,
                0xde_c9_9d,
                0.084,
                0.524,
            );

            show(0, 1.196, 3.937, 3.956, 1.422, 0.394);
            show(1, 0, 3.363, 0.247, 1.191, 0.238);
        } else if (i === 1) {
            show(5, 0.058, 3.781, 3.264, 3.721, 0.621);
            show(3, 0.004, 3.041, 0.123, 1.578, 0.376);
        } else if (i === 2) {
            buildChannelLetters(
                builder,
                'АККУМУЛЯТОРЫ',
                0,
                3.951,
                3.171,
                3.907,
                0.379,
                0xd7_2b_4d,
                0x52_29_2b,
                0.145,
                0.931,
            );

            show(4, -0.01, 3.271, 0.112, 1.786, 0.391);
        } else {
            show(7, -0.384, 3.642, 3.286, 2.159, 0.641);
            show(8, 0.99, 3.645, 3.29, 0.697, 0.623);
            show(12, 0, 3.091, 0.164, 1.284, 0.229);
        }

        builder.level(154);

        if (i > 0) {
            show([0, 5, 9, 8][i], 1.046, 1.851, 0.146, 0.503, 0.362);
            show(i === 3 ? 7 : 2, 1.046, 2.254, 0.143, 0.503, 0.361);
        }

        for (const s of [-1, 1]) {
            box(matte, 0x45_2a_27, s * 0.91, 1.491, 0.042, 0.044, 2.262, 0.048);
        }

        builder.drum(metal, 0x3d_55_41, -side * 1.56, 0.489, z + 0.723, 0.161, 0.508, 0.228, 10);
        builder.level();
    });
};

const vegetables = (builder, show) => {
    const {box, matte, metal} = builder;
    const [x, z, w, d] = block17OneStall;
    const g = builder.ground(x, z);

    builder.pose(x, g, z, -PI * 0.5, () => {
        const r = w * 0.5;
        const h = 2.886;
        box(matte, 0xd3_c5_8b, 0, 1.137, -0.258, d, 3.633, w - 0.514);
        box(matte, 0x65_5e_48, 0, 2.673, r - 0.415, d - 0.212, 0.342, 0.409);

        for (const s of [-1, 1]) {
            box(matte, 0xb9_9f_79, (d - 0.106) * 0.5 * s, 1.331, -0.008, 0.122, 2.972, w + 0.029);

            for (let j = 0; j < 12; j++) {
                box(metal, 0xaa_91_6b, (d + 0.024) * 0.5 * s, 0.17 + 0.233 * j, 0, 0.03, 0.025, w);
            }
        }

        const n = 7,
            span = (d - 0.397) / n;

        buildShopInterior(
            builder,
            3,
            -span * 1.5,
            h * 0.5,
            r - 0.088,
            span * 4,
            2.431,
            0,
            0,
            1.977,
            0xff_e6_c8,
        );

        buildShopInterior(
            builder,
            17,
            span * 2.503,
            h * 0.5,
            r - 0.088,
            span * 2,
            2.431,
            0,
            0,
            1.718,
            0xff_ef_da,
        );

        for (let j = 0; j < n; j++) {
            const u = (j - 3) * span;

            if (j === 4) {
                buildShopInterior(
                    builder,
                    3,
                    u,
                    h * 0.5,
                    r - 0.253,
                    span,
                    2.464,
                    0,
                    0,
                    1.434,
                    0xd1_c5_92,
                );

                buildRecessedEntry(builder, u, 0.121, r - 0.102, span - 0.161, 2.421, cream);
            }

            for (const s of [-1, 1]) {
                box(metal, 0xd3_d9_d3, u + span * 0.49 * s, 1.512, r - 0.046, 0.042, 2.787, 0.063);
            }

            if (j !== 4) {
                box(metal, 0xde_db_c8, u, 1.657, r - 0.016, 0.057, 2.397, 0.092);
                box(builder.corrugated, 0xc5_c1_a7, u, 0.271, r - 0.014, span, 0.573, 0.118);
                box(metal, 0xdf_d7_b6, u, 2.521, r - 0.014, span, 0.091, 0.131);
            }
        }

        box(matte, 0x6e_62_45, 0, 2.881, 0, d + 0.373, 0.321, w + 0.409);
        box(builder.corrugated, 0x81_71_41, 0, 3.577, 0, d + 0.041, 1.213, w);

        for (const s of [-1, 1]) {
            box(
                builder.corrugated,
                0x7b_6b_42,
                0,
                3.413,
                s * (r - 0.031),
                d + 0.514,
                1.272,
                0.1,
                0,
                -s * 0.302,
            );

            box(metal, 0x68_51_26, 0, 2.821, s * (r + 0.166), d + 0.611, 0.166, 0.216);
        }

        box(metal, 0x84_74_48, 0, 4.016, 0, d + 0.236, 0.145, w + 0.192);
        box(metal, 0x82_75_46, -d * 0.314, 3.828, r + 0.041, d * 0.366, 1.473, 0.197);
        show(13, -d * 0.311, 3.436, r + 0.202, d * 0.342, 0.538);
        builder.level(151);
        const fruit = [0xdb_8b_1f, 0x9c_27_21, 0x7e_a4_45, 0xa7_4d_31, 0xc6_ad_32];

        for (let j = 0; j < 6; j++) {
            const u = -d * 0.477 + 0.757 * j;
            box(matte, 0x93_62_37, u, 0.429, r + 0.238, 0.718, 0.634, 0.548);
            box(matte, 0xb9_9a_64, u, 0.812, r + 0.202, 0.734, 0.198, 0.529, 0, 0.31);

            for (let i = 0; i < 8; i++) {
                const a = Math.sin(j * 73 + i * 173);

                builder.orb(
                    matte,
                    fruit[j % 5],
                    u - 0.253 + (i % 4) * 0.162 + a * 0.02,
                    0.955 - (i % 2) * 0.041,
                    r + 0.106 + 0.183 * Math.floor(i / 4),
                    0.086 + 0.024 * a,
                    0.088,
                    0.09,
                    5,
                );
            }

            box(matte, 0xea_e3_c9, u - 0.104, 0.913, r + 0.396, 0.139, 0.108, 0.021, 0, 0.373);

            for (let k = 0; k < 4; k++) {
                box(
                    matte,
                    0x62_40_23,
                    u - 0.147 + k * 0.031,
                    0.921,
                    r + 0.403,
                    0.017,
                    0.041,
                    0.016,
                    0,
                    0.362,
                );
            }

            for (const s of [-1, 1]) {
                box(matte, 0xcc_92_61, u + s * 0.259, 0.766, r + 0.329, 0.053, 0.391, 0.085);
            }
        }

        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * 2.192;

            box(
                builder.lamp,
                builder.light(0xff_e0_9d, 0.794),
                u,
                2.645,
                r - 0.071,
                1.956,
                0.093,
                0.069,
            );
        }

        builder.level();
    });
};

export const buildKaliningradskaya17Shops = builder => {
    const show = buildStoreStrips(builder, 'seventeen', panels);

    builder.pose(BLOCK17_ONE_STREET_SIDE, 0, 0, -PI * 0.5, () => {
        for (const [i, x] of block17OneCentralAxes.entries()) {
            tenant(builder, show, x - 4.431, i * 2);
            tenant(builder, show, x + 4.431, i * 2 + 1);
        }

        show(2, 9.247, 3.621, 1.612, 9.526, 0.677);
        builder.box(builder.matte, 0x73_9c_94, 9.279, 3.525, 0.817, 9.426, 0.531, 1.526);
        builder.box(builder.corrugated, 0x63_64_59, 9.282, 3.954, 0.847, 9.618, 0.097, 1.672);

        for (const s of [-1, 1]) {
            builder.box(
                builder.metal,
                0xf5_eb_d7,
                9.27 + s * 4.418,
                1.928,
                1.483,
                0.075,
                4.138,
                0.102,
            );
        }

        show(11, 35.467, 2.231, 0.151, 1.011, 0.587);
        show(6, 35.467, 2.879, 0.151, 1.011, 0.527);
    });

    builder.pose(BLOCK17_ONE_BLIND_WALL, 0, 0, -PI * 0.5, () => {
        show(10, -19.09, 3.756, 1.027, 3.062, 0.484);
        show(9, -21.619, 3.671, 1.029, 1.852, 0.36);
        buildHouse17Hatch(builder, -34.823, 0.132, 0, 4.369, 2.182, 0.68, 2.196);
    });

    vegetables(builder, show);
};
