import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    megapolisStall,
    megapolisEnclosure,
    megapolisSigns,
    megapolisTreeGrates,
    megapolisBins,
    megapolisAtm,
    megapolisPosterColumn,
    megapolisSignStands,
} from './megapolis-plan.js';

const {PI} = Math;
const zinc = 0x9c_a4_a7;
const iron = 0x35_36_39;
const white = 0xe6_e4_de;
const blue = 0x29_4e_82;
const pine = 0x15_56_38;

const close = 151,
    mid = 288;

// a single print sheet for newsstand windows, hanging signs and the two sides of the street billboards
const prints = builder => {
    const blocks = [
        ['МУНИЦИПАЛЬНАЯ ПРЕССА', '', '#203e84', '#fff2c7'],
        ['ЛОМБАРД', 'ОЦЕНКА  •  ПОКУПКА', '#105933', '#ffdc5a'],
        ['ОЧКИ', 'ПРОВЕРКА ЗРЕНИЯ', '#e8f7ff', '#265137'],
        ['КОФЕ', 'И СВЕЖАЯ ВЫПЕЧКА', '#623721', '#f5e1ba'],
        ['ДЖИНСЫ', 'НОВАЯ КОЛЛЕКЦИЯ', '#2a4275', '#eee8e2'],
        ['ЦВЕТЫ', 'БЕЗ ВЫХОДНЫХ', '#823d52', '#ffeacf'],
        ['СУМКИ • ОБУВЬ', 'РАСПРОДАЖА', '#f0b444', '#812515'],
        ['КАССА', 'ПРИЁМ КАРТ', '#e1eaea', '#10432e'],
    ];

    const paper = builder.graphic('У МЖК', 1536, 1536, ctx => {
        ctx.drawImage(builder.w.posters, 0, 0, 1024, 768);
        ctx.textAlign = 'center';

        for (let i = 0; i < 8; i++) {
            const [a, b, bg, fg] = blocks[i];
            ctx.fillStyle = bg;
            ctx.fillRect(1024, 192 * i, 512, 192);
            ctx.fillStyle = fg;
            ctx.font = '900 107px Arial';
            ctx.fillText(a, 1280, 192 * i + (b ? 104 : 132), 467);
            ctx.font = 'bold 39px Arial';
            ctx.fillText(b, 1280, 192 * i + 162, 438);
        }

        const names = [
            'ДОМ',
            'ЛИЗА',
            'Наука',
            'ВКУС',
            'КРАЙ',
            'АВТО',
            'ШАНС',
            'ГОРОД',
            'УЮТ',
            'ДЕНЬ',
            'ТВ',
            'СТАРТ',
        ];

        const palette = [
            '#d7c6ba',
            '#293642',
            '#e6d7ce',
            '#346684',
            '#f5c223',
            '#995664',
            '#bd261a',
            '#154a47',
        ];

        for (let j = 0; j < 4; j++) {
            for (let i = 0; i < 12; i++) {
                const x = 85 * i;
                const y = 768 + j * 192;
                const n = 5 * i + j * 13;
                ctx.fillStyle = palette[n % 8];
                ctx.fillRect(x, y, 85, 192);
                ctx.fillStyle = n % 8 === 0 || n % 8 === 4 || n % 8 === 2 ? '#333637' : '#e5e9f4';
                ctx.font = 'bold 22px Arial';
                ctx.fillText(names[n % 12], x + 42, y + 23, 77);
                const k = n % 8;
                const image = builder.w.posters;

                ctx.drawImage(
                    image,
                    ((k % 4) * image.width) / 4,
                    (Math.floor(k / 4) * image.height) / 2,
                    image.width / 4,
                    image.height / 2,
                    x + 4,
                    y + 29,
                    78,
                    112,
                );

                for (let l = 0; l < 5; l++) {
                    ctx.fillRect(x + 5, y + 148 + l * 6, 29 + (n % 7), 2);
                    ctx.fillRect(x + 42, y + 148 + l * 6, 36, 2);
                }

                ctx.fillStyle = '#414341';
                ctx.fillRect(x, y + 183, 85, 9);
                ctx.fillRect(x + 83, y, 2, 192);
            }
        }
    });

    return (k, x, y, z, w, h, a = 0, tilt = 0) => {
        const sheet = k < 0;
        const photo = k >= 8;

        let l;

        if (sheet) {
            l = 0;
        } else {
            l = photo ? 256 * (k % 4) : 1024;
        }

        let t;

        if (sheet) {
            t = 768;
        } else {
            t = photo ? 384 * Math.floor((k - 8) / 4) : k * 192;
        }

        let width;

        if (sheet) {
            width = 1020;
        } else {
            width = photo ? 256 : 512;
        }

        let height;

        if (sheet) {
            height = 768;
        } else {
            height = photo ? 384 : 192;
        }

        const point = (u, v) => [
            w * (u - 0.5),
            h * (v - 0.5),
            0,
            (l + 3 + u * (width - 6)) / 1536,
            1 - (t + 3 + (1 - v) * (height - 6)) / 1536,
        ];

        builder.pose(
            x,
            y,
            z,
            a,
            () => {
                builder.skin(paper, 0xff_ff_ff, [
                    [point(0, 0), point(1, 0)],
                    [point(0, 1), point(1, 1)],
                ]);
            },
            1,
            tilt,
        );
    };
};

const news = (builder, sign) => {
    const {box, metal, lamp, light} = builder;
    box(builder.corrugated, 0xd4_de_df, 0, 1.235, 0, 3.911, 2.533, 2.262);
    box(metal, 0x93_91_92, 0, 0.196, 0, 4, 0.524, 2.374);
    box(metal, iron, 0, 2.691, 0.084, 4.467, 0.213, 2.901, 0, 0.046);
    box(metal, blue, 0, 2.693, 1.471, 4.442, 0.476, 0.164);

    for (const s of [-1, 1]) {
        box(metal, blue, s * 2.166, 2.721, 0.08, 0.102, 0.473, 2.801, 0, 0.04);
        const u = s * 1.223;
        box(metal, 0x74_76_78, u, 1.464, 1.185, 1.422, 1.891, 0.148);
        sign(-1, u, 1.445, 1.278, 1.337, 1.736);
        box(metal, zinc, u, 2.02, 1.295, 1.369, 0.046, 0.039);
        box(metal, zinc, u, 0.552, 1.313, 1.45, 0.042, 0.08);
        box(metal, zinc, u, 1.466, 1.301, 0.034, 1.742, 0.074);
        box(metal, white, s * 1.951, 1.467, 1.274, 0.079, 2.031, 0.118);

        builder.pose(1.969 * s, 1.39, 0, -s * PI * 0.5, () => {
            if (s > 0) {
                sign(-1, 0, 0, 0.005, 2.026, 1.782);

                for (const x of [-1, 0, 1]) {
                    box(metal, zinc, x, 0, 0.037, 0.103, 1.834, 0.087);
                }
            } else {
                box(metal, white, 0, -0.091, 0.011, 1.106, 2.299, 0.133);
                box(metal, 0x63_64_63, 0.389, -0.116, 0.147, 0.05, 0.289, 0.069);
            }
        });
    }

    box(metal, 0x68_6f_75, 0, 1.443, 1.167, 0.927, 2.058, 0.136);
    buildShopInterior(builder, 15, 0, 1.642, 1.254, 0.816, 1.277, 0, 0, 1.483, 0x8c_81_73);
    box(metal, zinc, 0, 1.071, 1.407, 1.011, 0.092, 0.441);
    box(metal, blue, 0, 0.776, 1.291, 0.957, 0.443, 0.158);
    box(lamp, light(0xff_ef_d1), 0, 2.433, 1.334, 3.721, 0.054, 0.137);
    sign(0, 0, 2.669, 1.567, 4.231, 0.395);
    sign(7, 0, 0.767, 1.381, 0.84, 0.307);
    sign(10, 0, 1.456, -1.15, 1.228, 1.814, PI);
};

const stallFence = builder => {
    const {box, metal} = builder;
    const mild = 0x3c_72_54;
    box(metal, pine, 0, 0.24, 0, 5.364, 0.647, 3.239);
    box(metal, mild, 0, 2.271, 0, 5.561, 0.193, 3.526);

    for (const s of [-1, 1]) {
        box(metal, pine, s * 2.611, 0.501, 0, 0.171, 0.592, 3.387);

        for (let j = -1; j <= 1; j++) {
            box(metal, pine, 2.655 * j, 1.4, s * 1.608, 0.098, 2.082, 0.139);
            box(metal, pine, 1.187 * j, 0.52, s * 1.579, 1.526, 0.874, 0.118);
        }

        for (let i = 0; i < 9; i++) {
            box(metal, mild, 0, 0.977 + 0.159 * i, s * 1.611, 5.348, 0.056, 0.046);
            box(metal, mild, s * 2.617, 0.841 + 0.177 * i, 0, 0.047, 0.061, 3.32);
        }
    }

    for (const x of [-1.569, -0.52, 0.62, 1.684]) {
        box(builder.matte, 0x66_52_38, x, 0.815, 0.412, 0.944, 0.672, 1.416);
        box(builder.matte, 0x85_67_44, x, 1.19, 0.412, 1.003, 0.094, 1.469);

        for (let i = -1; i <= 1; i++) {
            builder.orb(
                builder.matte,
                i ? 0xbc_3c_20 : 0x9a_af_43,
                x + 0.278 * i,
                1.246,
                0.795,
                0.216,
                0.12,
                0.233,
                6,
            );
        }
    }
};

const cylinder = (builder, sign) => {
    const {metal, drum} = builder;
    drum(metal, iron, 0, 0.24, 0, 0.749, 0.507, 0.728, 12);
    drum(metal, 0x7d_81_7c, 0, 1.369, 0, 0.633, 2.23, 0.633, 12);
    drum(metal, iron, 0, 2.517, 0, 0.767, 0.14, 0.739, 16);
    drum(metal, 0x49_48_48, 0, 2.672, 0, 0.78, 0.198, 0.136, 16);

    for (let i = 0; i < 4; i++) {
        const a = PI * 0.5 * i;

        builder.pose(-0.62 * Math.sin(a), 1.389, 0.62 * Math.cos(a), a, () => {
            builder.box(metal, 0x8b_8f_91, 0, 0, 0, 1.042, 2.01, 0.209);
            sign([8, 10, 15, 13][i], 0, 0, 0.123, 0.941, 1.879);
        });
    }
};

const aFrame = (builder, sign, i) => {
    const {metal, box} = builder;

    for (const s of [-1, 1]) {
        builder.pose(
            0,
            0.676,
            0.141 * s,
            s < 0 ? PI : 0,
            () => {
                box(metal, iron, 0, 0.086, 0.01, 0.689, 1.018, 0.059);

                for (const side of [-1, 1]) {
                    box(metal, zinc, 0.352 * side, 0, 0.017, 0.041, 1.381, 0.043);
                }

                sign(i + 2, 0, 0.363, 0.061, 0.639, 0.378);
                sign(i + 8, 0, -0.124, 0.061, 0.638, 0.518);
            },
            1,
            -0.221,
        );
    }
};

const grate = builder => {
    const {metal, box, matte} = builder;
    const green = 0x25_31_2e;
    box(matte, 0x57_47_38, 0, -0.021, 0, 2.768, 0.187, 2.72);

    for (let j = 0; j < 4; j++) {
        builder.pose(0, 0, 0, j * PI * 0.5, () => {
            box(metal, green, 0, 0.118, 1.337, 2.762, 0.117, 0.072);
            box(metal, green, 0, 0.588, 1.337, 2.761, 0.072, 0.062);

            for (let i = -3; i <= 3; i++) {
                const u = i * 0.369;
                box(metal, green, u, 0.338, 1.335, 0.032, 0.477, 0.043, 0, 0, 0.52);
                box(metal, green, u, 0.338, 1.335, 0.032, 0.477, 0.042, 0, 0, -0.52);
            }

            box(metal, green, 1.319, 0.369, 1.319, 0.084, 0.631, 0.082);
            builder.orb(metal, green, 1.319, 0.719, 1.319, 0.083, 0.073, 0.078, 6);
        });
    }
};

const grey = 0x89_8c_8b;

const roadsideCase = (builder, sign) => {
    const {box, metal} = builder;
    box(metal, 0x74_77_77, 0, 1.157, 0, 1.586, 2.554, 1.062);
    box(metal, grey, 0, 2.484, 0, 1.654, 0.209, 1.119);
    box(metal, iron, 0, 0.231, 0, 1.627, 0.264, 1.116);
    box(metal, pine, 0, 1.371, 0.544, 1.392, 1.937, 0.077);
    sign(1, 0, 1.426, 0.592, 1.313, 0.737);
    sign(11, 0, 1.301, -0.548, 1.385, 1.766, PI);
    box(metal, white, 0, 2.073, 0.601, 0.846, 0.067, 0.043);

    for (const tilt of [-0.542, 0.542]) {
        box(metal, white, 0.375, 2.067 + tilt * 0.108, 0.61, 0.296, 0.073, 0.043, 0, 0, tilt);
    }
};

export const buildMegapolisMarketFixtures = builder => {
    const {box, metal, matte, level} = builder,
        sign = prints(builder);

    const put = ([x, z, a], fn) => builder.pose(x, builder.ground(x, z), z, a, fn);
    buildRoadSignGroup(builder, megapolisSigns);
    level(mid);
    put(megapolisStall, () => news(builder, sign));
    put(megapolisEnclosure, () => stallFence(builder));
    put(megapolisAtm, () => roadsideCase(builder, sign));
    put(megapolisPosterColumn, () => cylinder(builder, sign));

    for (const [x, z] of megapolisBins) {
        const y = builder.ground(x, z);
        builder.drum(metal, grey, x, y + 0.466, z, 0.216, 0.672, 0.286, 8);
        builder.drum(matte, 0x1d_1b_1a, x, y + 0.811, z, 0.263, 0.026, 0.267, 8);
        box(metal, iron, x, y + 0.168, z, 0.179, 0.394, 0.153);
    }

    level(close);

    for (const [i, t] of megapolisSignStands.entries()) {
        put(t, () => aFrame(builder, sign, i));
    }

    for (const [x, z] of megapolisTreeGrates) {
        put([x, z, -0.19], () => grate(builder));
    }

    level();
};
