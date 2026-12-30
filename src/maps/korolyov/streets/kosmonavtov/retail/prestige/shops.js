import {buildShopBay} from '../../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
} from '../../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../../city/architecture/shopfronts/store-strips.js';
import {buildStreetPoles} from '../../../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../../city/shops/showcase.js';

const {PI} = Math;
const sand = 0xca_b2_70;
const dark = 0x59_40_32;
const aluminium = 0xab_ab_aa;
const rust = 0xa6_38_26;
const iron = 0x54_53_53;
const white = 0xf5_f2_e7;

const shell = (builder, w, d, h, col = sand) => {
    builder.box(builder.concrete, iron, 0, -0.116, 0, w + 0.011, 0.536, d + 0.012);
    builder.box(builder.metal, col, 0, h * 0.5 - 0.087, 0, w, h + 0.162, d);
    builder.box(builder.metal, 0x80_69_56, 0, h + 0.029, 0, w + 0.11, 0.108, d + 0.12);
    builder.box(builder.metal, iron, w * 0.284, h + 0.298, -0.553, 1.227, 0.516, 0.837);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, 0, s * PI * 0.5, () => {
            buildCladding(builder, 0, w * 0.5 + 0.011, d, 0.169, h, col, 0.982, 0.988);
        });
    }

    buildAirConditioner(builder, -w * 0.22, h - 0.884, -d * 0.5 - 0.772);
};

const landing = (builder, x, z, w, n, door, id) => {
    buildShopBay(builder, x, z + 0.062, w, 0.22, 2.553, {n, door, id, frame: dark, sill: 0.549});
    const u = x + w * ((door + 0.5) / n - 0.5);
    buildStoop(builder, u, z + 0.034, 2.024, 0.244, 2, 0.143, 0.441, false);
    buildEntryLights(builder, u, 2.827, z + 0.266, 1.84, 2);
};

export const buildPrestigeBazaar = builder => {
    const show = buildStoreStrips(builder, 'east-of-mall', [
        ['ШАУРМА', '372821', 'fff5cc'],
        ['ПЛОВ', '47281e', 'ffdc6b'],
        ['ВОСТОЧНАЯ КУХНЯ', '402c20', 'ffe0bc'],
    ]);

    builder.pose(67.922, builder.ground(67.922, 30.639), 30.639, -0.017, () => {
        shell(builder, 7.486, 4.961, 3.546);
        landing(builder, -1.511, 2.511, 3.947, 4, 0, 3);
        landing(builder, 2.021, 2.511, 3.172, 3, 1, 7);

        buildChannelLetters(
            builder,
            'СУХОФРУКТЫ',
            -1.719,
            3.152,
            2.57,
            3.441,
            0.296,
            0x6b_b0_2f,
            dark,
            0.076,
        );

        buildChannelLetters(builder, 'ТАБАК', 1.967, 3.129, 2.57, 2.031, 0.361, rust, dark, 0.084);

        for (const s of [-1, 1]) {
            builder.orb(
                builder.matte,
                0x74_a1_45,
                1.97 + s * 1.319,
                3.124,
                2.602,
                0.166,
                0.146,
                0.039,
                8,
            );
        }

        buildShowcase(builder, 13, -1.253, 1.429, 2.665, 1.68, 1.259);
    });

    builder.pose(87.497, builder.ground(87.497, 30.347), 30.347, -0.016, () => {
        shell(builder, 23.994, 5.137, 3.674);
        landing(builder, -6.279, 2.597, 10.908, 10, 3, 23);
        landing(builder, 5.528, 2.597, 11.967, 11, 2, 18);

        buildChannelLetters(
            builder,
            'ВОСТОЧНАЯ',
            -9.443,
            3.19,
            2.686,
            4.258,
            0.372,
            rust,
            dark,
            0.092,
        );

        buildChannelLetters(builder, 'КУХНЯ', -5.743, 3.19, 2.686, 2.115, 0.361, rust, dark, 0.092);
        buildChannelLetters(builder, 'ПЛОВ', -2.835, 3.19, 2.686, 2.153, 0.412, rust, dark, 0.091);

        buildChannelLetters(
            builder,
            'ДОМАШНЕЕ',
            4.282,
            3.196,
            2.686,
            6.531,
            0.381,
            rust,
            dark,
            0.099,
            3.557,
        );

        for (const [x, i] of [
            [-10.127, 9],
            [-6.173, 11],
            [-3.889, 8],
            [-1.631, 11],
            [4.816, 13],
            [9.556, 9],
        ]) {
            buildShowcase(builder, i, x, 1.296, 2.768, 1.829, 1.019);

            if (x < 0) {
                show(i === 9 ? 1 : 0, x, 2.141, 2.771, 1.682, 0.467);
            }
        }

        builder.pose(-12.073, 0.028, 0, PI * 0.5, () => {
            buildShowcase(builder, 11, 0, 1.461, 0.064, 4.729, 2.435);
            show(2, 0, 2.982, 0.103, 4.673, 0.605);
        });
    });

    buildStreetPoles(
        builder,
        [
            [73.128, 36.57],
            [72.101, 36.583],
            [74.172, 36.582],
        ],
        0.717,
    );
};

export const buildPrestigeAsianCafe = builder => {
    shell(builder, 14.427, 4.919, 3.696);
    const d = 2.485;
    buildCladding(builder, 0, d, 14.433, 0.062, 3.683, sand, 1.114, 1.204);

    for (const s of [-1, 1]) {
        buildShopBay(builder, s * 2.661, d + 0.109, 5.097, 0.136, 2.668, {
            id: 17,
            n: 5,
            door: s < 0 ? 4 : 0,
            frame: dark,
            sill: 1.393,
            transom: 2.617,
        });

        buildStoop(builder, s * 0.719, d + 0.174, 1.356, 0.197, 1, 0.217, 0.472, false);
        builder.panel(builder.letters('ОТКРЫТО'), white, s * 0.739, 1.431, d + 0.216, 0.57, 0.181);
    }

    buildChannelLetters(
        builder,
        'АЗИАТСКИЕ ПРОДУКТЫ',
        0,
        3.269,
        d + 0.064,
        9.614,
        0.372,
        rust,
        iron,
        0.121,
        2.371,
    );

    buildEntryLights(builder, 0, 2.716, d + 0.258, 3.211, 3);
};

export const buildPrestigeOzonCorner = builder => {
    const show = buildStoreStrips(builder, 'ozon-corner', ['ozon']);
    shell(builder, 9.809, 5.687, 3.511);
    landing(builder, 0, 2.891, 8.864, 8, 2, 24);
    show(0, 0.068, 3.101, 3.099, 5.272, 0.763);

    for (const s of [-1, 1]) {
        builder.box(builder.metal, 0x21_84_dc, s * 4.599, 1.677, 2.916, 0.311, 3.527, 0.169);
    }
};

const flowerStand = builder => {
    const ad = builder.graphic('24-petals', 512, 288, (ctx, w, h) => {
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, '#8de1e0');
        gradient.addColorStop(0.638, '#f1e7eb');
        gradient.addColorStop(1, '#93b7d1');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        for (const [x, y, r] of [
            [49, 14, 115],
            [248, 259, 94],
            [113, 175, 112],
            [476, 306, 96],
        ]) {
            ctx.save();
            ctx.translate(x, y);

            for (let j = 0; j < 52; j++) {
                ctx.rotate(2.395);
                const d = r * (1 - j / 69);
                const petal = ctx.createLinearGradient(0, 0, 0, d);
                petal.addColorStop(0, '#422a69');
                petal.addColorStop(0.66, j % 3 ? '#7a90e4' : '#c27ccc');
                petal.addColorStop(1, '#f7d8f6');
                ctx.fillStyle = petal;
                ctx.beginPath();
                ctx.ellipse(0, d * 0.548, d * 0.184, d * 0.474, 0, 0, 2 * Math.PI);
                ctx.fill();
            }

            ctx.restore();
        }

        ctx.fillStyle = '#feffffd6';
        ctx.fillRect(260, 13, 249, 221);
        ctx.fillStyle = '#2c3041';

        for (const [i, t] of [
            'Авторские букеты',
            'Композиции из цветов',
            'Открытки',
            'Воздушные шары',
            'Свадебные букеты',
            'Цветы в корзинах',
        ].entries()) {
            ctx.font = 'bold 21px Arial';
            ctx.fillText(t, 269, 41 + i * 34, 228);
        }
    });

    builder.pose(8.998, 0, 0, -PI * 0.5, () => {
        builder.box(builder.metal, dark, 0, 1.688, 0.053, 4.421, 3.376, 0.134);

        for (let i = 0; i < 38; i++) {
            builder.box(
                builder.matte,
                i % 4 ? 0x76_51_3c : 0x91_6a_4f,
                -2.16 + 0.117 * i,
                1.689,
                0.133,
                0.071,
                3.338,
                0.047,
            );
        }

        buildChannelLetters(
            builder,
            'ЦВЕТЫ',
            -0.043,
            2.911,
            0.196,
            2.186,
            0.434,
            white,
            iron,
            0.096,
        );

        for (const x of [-1.732, 1.627]) {
            builder.orb(builder.metal, white, x, 2.941, 0.217, 0.364, 0.343, 0.075, 14);
        }

        builder.panel(builder.letters('24'), iron, 1.636, 2.966, 0.305, 0.419, 0.247);
        builder.panel(builder.letters('ЧАСА'), iron, 1.636, 2.781, 0.297, 0.357, 0.092);
        builder.panel(builder.letters('ЦВЕТЫ'), 0xa1_38_5a, -1.729, 2.922, 0.296, 0.546, 0.111);
        builder.box(builder.metal, aluminium, 0, 1.425, 0.186, 3.761, 2.149, 0.072);
        builder.panel(ad, white, 0, 1.423, 0.236, 3.685, 2.078);
    });

    builder.pose(6.406, 0, -2.266, PI, () => {
        builder.box(builder.matte, dark, 0, 1.566, 0.05, 4.973, 3.191, 0.096);

        for (let i = 0; i < 23; i++) {
            builder.box(
                builder.matte,
                0x81_62_4e,
                -2.409 + 0.217 * i,
                1.549,
                0.141,
                0.196,
                3.101,
                0.063,
            );
        }

        builder.panel(builder.letters('ЦВЕТЫ 24'), white, 0.045, 2.06, 0.192, 3.957, 0.438);
        builder.panel(builder.letters('БУКЕТЫ И ШАРЫ'), white, 0.064, 1.514, 0.193, 3.943, 0.447);
    });
};

export const buildPrestigeFlowerShop = builder => {
    flowerStand(builder);
    shell(builder, 17.941, 4.36, 3.291, 0x62_63_56);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, 0, s < 0 ? PI : 0, () => {
            for (let i = 0; i < 4; i++) {
                const x = -6.619 + 4.331 * i;

                if (i === 3) {
                    continue;
                }

                builder.box(builder.metal, 0xd1_d2_cc, x, 1.781, 2.19, 4.188, 2.267, 0.186);
                builder.box(builder.metal, iron, x, 2.911, 2.355, 4.355, 0.216, 0.397);
                builder.level(127);

                for (let j = 0; j < 20; j++) {
                    builder.box(
                        builder.metal,
                        aluminium,
                        x,
                        0.731 + j * 0.104,
                        2.295,
                        4.15,
                        0.016,
                        0.027,
                    );
                }

                builder.level(0);
            }
        });
    }

    builder.box(builder.metal, dark, 6.083, 1.661, 2.213, 5.717, 3.318, 0.366);

    for (let i = 0; i < 49; i++) {
        builder.box(
            builder.metal,
            0x84_6c_5f,
            3.297 + 0.116 * i,
            1.695,
            2.399,
            0.043,
            3.187,
            0.044,
        );
    }

    buildShopBay(builder, 6.114, 2.442, 5.323, 0.083, 2.443, {
        id: 10,
        n: 5,
        door: 2,
        frame: white,
        sill: 0.413,
    });

    buildShowcase(builder, 15, 4.603, 1.41, 2.58, 1.913, 1.562);
    buildChannelLetters(builder, 'ЦВЕТЫ', 5.987, 2.928, 2.511, 2.416, 0.397, white, iron, 0.072);

    for (const x of [3.931, 7.881, 8.579]) {
        builder.orb(builder.metal, white, x, 2.963, 2.547, 0.308, 0.304, 0.071, 11);
    }

    builder.panel(builder.letters('24'), iron, 7.881, 2.989, 2.623, 0.412, 0.267);
};
