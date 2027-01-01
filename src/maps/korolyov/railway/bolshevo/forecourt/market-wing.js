import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShopShell,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {buildSquareLetters, buildSquareNumber} from './shop-fittings.js';

const grey = 0xb6_b9_b9;
const white = 0xf5_f1_e6;
const iron = 0x36_36_38;
const wine = 0xae_24_36;
const red = 0xc3_21_28;
const pink = 0xd1_2c_6e;
const spruce = 0x17_3b_2b;

const buildCornerEmblem = (builder, x, y, z, k = 1, inverted = false) => {
    const logo = builder.graphic(
        inverted ? 'square-wine-title' : 'square-wine-logo',
        128,
        128,
        ctx => {
            ctx.fillStyle = inverted ? '#fff9e9' : '#be2738';
            ctx.strokeStyle = '#fffbec';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(64, 64, 59, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = inverted ? '#be2738' : '#fff9e9';
            ctx.font = '900 96px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Б', 64, 99);
        },
        true,
    );

    builder.rod(
        builder.metal,
        wine,
        [x, y, z - 0.076],
        [x, y, z + 0.077],
        0.914 * k,
        0.914 * k,
        24,
    );

    builder.panel(logo, white, x, y, z + 0.083, 0.963 * k, 0.963 * k);
};

const buildWineLettering = (builder, x, k = 1) => {
    buildCornerEmblem(builder, x - 2.105 * k, 4.217, 0.397, k, true);

    buildSquareLetters(
        builder,
        'ристоль',
        white,
        x + 0.458 * k,
        4.113,
        0.444,
        4.342 * k,
        0.736 * k,
    );

    builder.panel(
        builder.letters('СЕТЬ МАГАЗИНОВ «У ДОМА»'),
        white,
        x + 0.624 * k,
        4.526,
        0.453,
        3.737 * k,
        0.173 * k,
    );
};

const buildCounter = (builder, base) => {
    const {metal, matte, level, box, rod, light, lamp} = builder;

    const left = -2.004,
        right = 2.989;

    const x = (left + right) * 0.5;
    const fabric = 0xc1_20_25;
    box(matte, spruce, x, 1.426, 0.292, right - left, 3.184, 0.18);
    box(matte, 0x39_61_35, x, base - 0.027, 1.211, 5.317, 0.128, 2.38);

    buildShopBay(builder, x, 0.42, 3.593, base + 0.048, 2.353, {
        id: 4,
        n: 4,
        door: 0,
        sill: 0.924,
        frame: grey,
        transom: 2.127,
    });

    box(metal, iron, 1.016, base + 0.992, 0.666, 2.681, 0.081, 0.725);
    box(metal, 0x92_75_57, 1.013, base + 0.906, 0.786, 2.677, 0.121, 0.378);
    box(metal, fabric, x, 2.514, 1.295, 3.829, 0.079, 1.965, 0, 0.183);
    box(metal, fabric, x, 2.166, 2.238, 3.838, 0.403, 0.073);
    box(metal, white, x, 2.365, 2.257, 3.848, 0.031, 0.083);
    buildSquareLetters(builder, 'БИСТРО', white, x, 2.163, 2.289, 1.857, 0.374);

    for (const s of [-1, 1]) {
        const u = x + s * 1.873;
        rod(metal, iron, [u, 1.992, 0.442], [u, 2.299, 2.238], 0.046);
    }

    for (const u of [-1.226, 0.366, 1.228, 2.067]) {
        builder.drum(metal, red, u, base + 0.482, 1.654, 0.282, 0.916, 0.287, 14);
        builder.drum(matte, iron, u, base + 0.958, 1.654, 0.322, 0.053, 0.322, 18);
        level(98);

        for (const y of [0.052, 0.338, 0.622, 0.902]) {
            builder.drum(metal, 0x99_1d_20, u, base + y, 1.654, 0.294, 0.037, 0.296, 14);
        }

        level();
    }

    level(162);

    for (const s of [-1, 1]) {
        const u = x + s * 2.445;
        box(matte, iron, u, 1.573, 0.378, 0.037, 2.974, 0.035);

        for (let i = 0; i < 15; i++) {
            box(
                lamp,
                light(0xff_df_aa, 0.874),
                u,
                base + 0.198 + i * 0.189,
                0.421,
                0.042,
                0.046,
                0.048,
            );
        }
    }

    for (let i = 0; i < 27; i++) {
        box(
            lamp,
            light(0xff_df_aa, 0.914),
            left + 0.086 + i * 0.183,
            2.989,
            0.417,
            0.043,
            0.046,
            0.049,
        );
    }

    level();
};

const buildShopRow = (builder, w, base) => {
    const {box, metal, matte, level, rod} = builder;

    buildCladdingSheets(
        builder,
        grey,
        0,
        0.195,
        w + 0.364,
        base - 0.277,
        3.818 - base,
        1.218,
        0.957,
    );

    for (const [a, b, tint] of [
        [-w * 0.5 - 0.421, -1.621, wine],
        [-1.621, 3.021, red],
        [3.021, w * 0.5 + 0.047, pink],
    ]) {
        buildCladdingSheets(
            builder,
            tint,
            (a + b) * 0.5,
            0.409,
            b - a,
            3.414,
            1.646,
            1.279,
            0.883,
            0x53_31_3b,
        );

        box(metal, tint, (a + b) * 0.5, 4.967, 0.152, b - a, 0.176, 0.431);
    }

    buildWineLettering(builder, -6.313);

    buildShopBay(builder, -6.655, 0.224, 1.183, base + 0.082, 2.432, {
        n: 1,
        id: 17,
        door: 0,
        frame: white,
        sill: 0.127,
    });

    box(matte, 0x87_80_72, -6.653, base - 0.043, 0.471, 1.513, 0.254, 0.881);

    for (const x of [-8.927, -4.491]) {
        buildShopBay(builder, x, 0.227, 2.656, base + 0.082, 2.432, {
            n: 3,
            id: 17,
            frame: white,
            sill: 0.781,
            transom: 2.411,
        });

        box(metal, white, x, base + 0.807, 0.297, 2.803, 0.045, 0.367);
    }

    for (const x of [-3.649, -3.015]) {
        box(metal, wine, x, base + 0.433, 0.603, 0.459, 0.601, 0.451);
        box(matte, iron, x, base + 0.738, 0.603, 0.414, 0.014, 0.409);
        rod(metal, wine, [x + 0.218, base + 0.154, 0.641], [x + 0.218, base + 1.153, 0.641], 0.033);
        buildCornerEmblem(builder, x, base + 1.063, 0.614, 0.438);
    }

    buildSquareNumber(builder, -10.459, 2.789, 0.219, '22');
    buildCounter(builder, base);

    buildChannelLetters(
        builder,
        'БИСТРО',
        0.599,
        4.378,
        0.44,
        2.931,
        0.484,
        white,
        0x85_18_25,
        0.066,
    );

    buildSquareLetters(
        builder,
        'ШАУРМА • ЭКСПРЕСС-ПЕКАРНЯ',
        white,
        0.618,
        3.924,
        0.449,
        2.852,
        0.211,
    );

    box(matte, 0x39_42_50, 7.764, base + 0.268, 0.221, 5.929, 0.682, 0.169);

    buildShopBay(builder, 6.859, 0.314, 7.375, base + 0.189, 2.901, {
        id: 2,
        n: 8,
        door: 1,
        leaves: 2,
        frame: white,
        transom: 2.238,
        sill: 0.332,
    });

    box(matte, 0x8c_86_7c, 5.144, base - 0.017, 0.611, 3.713, 0.409, 1.176);
    buildSquareLetters(builder, 'МАГНИТ', white, 7.992, 4.574, 0.457, 3.577, 0.581);
    buildSquareLetters(builder, 'КОСМЕТИК', white, 7.994, 3.937, 0.457, 4.024, 0.569);
    buildSquareNumber(builder, 10.785, 3.113, 0.212, '22');
    const crest = 0x90_18_4a;

    for (const s of [-1, 1]) {
        const u = 4.869 + s * 0.472;
        box(metal, white, u, 4.247 + s * 0.115, 0.487, 0.111, 0.808, 0.13);
        box(metal, white, 4.868, 4.247 + s * 0.461, 0.487, 0.915, 0.113, 0.131);
        box(matte, crest, u, 4.247 + s * 0.109, 0.451, 0.143, 0.879, 0.064);
    }

    buildSquareLetters(builder, 'М', white, 4.871, 4.234, 0.485, 1.312, 0.628);
    level(182);

    for (const s of [-1, 1]) {
        builder.pose(-10.51, 4.218, 0.959, Math.PI * 0.5 * s, () =>
            buildCornerEmblem(builder, 0, 0, 0.002, 1.082),
        );
    }

    box(metal, iron, -10.51, 4.226, 0.684, 0.091, 0.088, 0.657);
    level();
};

export const buildBolshevoMarketWing = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 12) {
                buildShopRow(builder, w, base);
            } else if (i === 0) {
                buildCladdingSheets(
                    builder,
                    grey,
                    0,
                    0.203,
                    w + 0.438,
                    base - 0.263,
                    3.737 - base,
                    1.201,
                    0.96,
                );

                buildCladdingSheets(
                    builder,
                    wine,
                    0,
                    0.394,
                    w + 0.843,
                    3.411,
                    1.646,
                    1.262,
                    0.87,
                    0x59_37_41,
                );

                buildWineLettering(builder, 0.164, 0.93);
            } else if (i === 2 || i === 7 || i === 10) {
                buildShutter(builder, -1.232, 0.119, 1.573, base + 0.095, 2.471, grey);
                buildRainPipe(builder, -w * 0.5 + 0.227, 3.67, 0.184, base + 0.089);
                buildCondenser(builder, 1.076, base + 2.882, 0.193);
            }
        },
        0x9a_91_82,
        0x53_57_59,
    );
};
