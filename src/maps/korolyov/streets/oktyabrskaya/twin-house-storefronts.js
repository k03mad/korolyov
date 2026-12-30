import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {oktyabrskayaShopStairs} from './twin-houses-plan.js';

const sides = [-1, 1],
    {PI} = Math;

const steel = 0x9e_9a_95;
const white = 0xe6_e7_dc;
const red = 0xc5_25_29;
const wood = 0x75_46_3b;
const iron = 0x44_42_43;
const blue = 0x4c_69_8b;

const row = [
    ['кофейня', '2b2727', 'fffffe', '', '400 110px Arial'],
    ['', '384dab', 'ffffff', 'ПУНКТ ВЫДАЧИ'],
    ['ложка  ◡  ложка', 'd36620', 'fffff8', 'еда и выпечка'],
    ['АПТЕКА  ◉ ВИТА', 'd65928', 'ffffff', 'ЭКСПРЕСС'],
    ['Красное&Белое', '351c23', 'fffaf1', '', 'bold 94px Georgia'],
    ['ОРТОПЕДИЧЕСКАЯ МАСТЕРСКАЯ-САЛОН', 'dde4ea', '1677aa', '', 'bold 70px Arial'],
    ['TRUE » GAMERS', '41444e', 'edf1f0'],
    ['ЕРМОЛИНО', 'b72a40', 'fffff6'],
    ['lamoda', '171719', 'ffffff', '', 'bold 122px Arial'],
    ['ПАРИКМАХЕРСКАЯ', 'af272a', 'ffecd8'],
    ['Стриж', '3e2e24', 'fff3cb', '', '600 107px Arial'],
    ['9–21', 'bd3a25', 'fffffe'],
    ['OZON', 'cb3b8c', 'fff7fc'],
];

const awning = (builder, x, y, w, d, h, color) => {
    const n = 14;

    const curve = (z, k) =>
        Array.from({length: n + 1}, (_, i) => {
            const u = (i * 2) / n - 1;
            return [x + u * w * 0.5, y + h * (1 - u * u) + k, z];
        });

    const edge = curve(d, 0);
    builder.skin(builder.metal, color, [curve(0.186, 0), edge], true);
    builder.line(builder.metal, iron, edge, 0.067, 0.078, 6);
    builder.skin(builder.matte, color, [edge.map(([a, , v]) => [a, y - 0.083, v]), edge], true);
    builder.level(208);

    for (const s of sides) {
        const u = x + w * s * 0.499;
        builder.rod(builder.metal, iron, [u, y, 0.14], [u, y, d], 0.062);
        builder.rod(builder.metal, iron, [u, y - 0.841, 0.144], [u, y, d - 0.341], 0.043);
    }

    builder.level();
};

const shopPorch = (builder, sign, x, w, id) => {
    const {box, metal, matte} = builder;
    let colour;

    if (id === 4) {
        colour = red;
    } else {
        colour = id === 3 ? 0x9d_61_3e : steel;
    }

    const depth = 1.909;
    box(builder.concrete, steel, x, 0.512, 0.974, w, 0.82, depth);
    box(matte, 0x64_59_4e, x, 0.947, 0.951, w + 0.082, 0.071, depth + 0.135);
    const front = 3.684;

    for (let j = 0; j < 6; j++) {
        const y = 0.897 - 0.161 * j;
        box(builder.concrete, steel, x, y, 2.162 + 0.294 * j, w + 0.164, 0.183, 0.348);

        box(
            metal,
            id === 3 ? 0xcd_a0_3f : iron,
            x,
            y + 0.05,
            2.306 + 0.294 * j,
            w + 0.139,
            0.04,
            0.063,
        );
    }

    for (const s of sides) {
        const u = x + (w * 0.5 - 0.061) * s;
        box(metal, colour, u, 2.241, 1.916, 0.065, 2.686, 0.069);

        for (const z of [0.411, 1.291, 2.691, front]) {
            box(
                metal,
                colour,
                u,
                z < 2 ? 1.408 : 1.524 - (z - 1.752) * 0.517,
                z,
                0.061,
                0.936,
                0.057,
            );
        }

        for (const h of [0.46, 0.866]) {
            builder.line(
                metal,
                colour,
                [
                    [u, 0.983 + h, 0.248],
                    [u, 0.983 + h, 2.038],
                    [u, 0.114 + h, front + 0.066],
                ],
                0.05,
                0.05,
                6,
            );
        }

        if (id === 4 || id === 0) {
            const a = x + s * (w * 0.5 - 0.49);

            builder.rod(
                metal,
                0xb7_b5_b1,
                [a, 1.011, 2.044],
                [a, 0.184, front + 0.181],
                0.124,
                0.059,
            );
        }
    }

    let localId;

    if (id === 3) {
        localId = 2;
    } else if (id === 4) {
        localId = 17;
    } else {
        localId = id === 8 ? 24 : 11;
    }

    buildShopBay(builder, x, 0.247, 1.461, 0.984, 2.414, {
        n: 1,
        leaves: 1,
        sill: 0.023,
        door: 0,
        id: localId,
        frame: white,
        transom: 2.069,
    });

    box(metal, white, x, 1.329, 0.396, 1.379, 0.733, 0.063);
    box(metal, white, x, 1.817, 0.422, 1.413, 0.059, 0.059);
    box(metal, white, x - 0.646, 1.965, 0.558, 0.043, 0.481, 0.153);

    if (id === 3) {
        box(metal, wood, x, 3.647, 1.179, w + 0.206, 0.135, 2.048, 0, 0.108);
        sign(id, x, 3.634, 2.241, w + 0.263, 0.706);
        sign(11, x - 1.071, 2.345, 0.282, 0.515, 0.438);

        builder.pose(x + w * 0.581, 3.649, 1.721, -PI * 0.5, () => {
            for (const size of [0, 1]) {
                box(
                    builder.lamp,
                    builder.light(0x31_c9_48),
                    0,
                    0,
                    0.011,
                    size ? 0.283 : 0.865,
                    size ? 0.853 : 0.287,
                    0.146,
                );
            }
        });
    } else {
        let awningColor;

        if (id === 4) {
            awningColor = 0x75_30_3a;
        } else {
            awningColor = id === 7 ? 0x5b_47_44 : iron;
        }

        awning(builder, x, 3.521, w + 0.263, 2.123, id === 2 ? 0.416 : 0.37, awningColor);

        let signScale;

        if (id === 0) {
            signScale = 0.767;
        } else {
            signScale = id === 2 ? 0.801 : 0.583;
        }

        sign(id, x, 3.528, 2.181, w + 0.281, signScale);
    }

    if (id === 4) {
        builder.panel(
            builder.letters('18+'),
            builder.light(0xff_e6_d7),
            x + 0.997,
            2.103,
            0.297,
            0.459,
            0.228,
        );

        box(metal, red, x + 0.997, 2.101, 0.188, 0.528, 0.438, 0.144);
    }

    box(builder.lamp, builder.light(0xff_df_b9), x, 3.457, 1.186, 0.766, 0.064, 0.175);
};

const orthopaedics = (builder, sign) => {
    const x = 2.137;
    const {box, metal} = builder;
    awning(builder, x, 3.759, 3.776, 2.726, 1.522, 0x27_3b_5f);

    for (const s of sides) {
        const u = x + 1.469 * s;
        builder.drum(metal, blue, u, 1.959, 2.361, 0.193, 3.94, 0.188, 12);
        builder.drum(metal, 0x39_53_6f, u, 0.528, 2.361, 0.225, 1.131, 0.224, 10);

        builder.orb(
            builder.lamp,
            builder.light(0xff_d1_84),
            u - 0.244 * s,
            2.843,
            2.461,
            0.097,
            0.171,
            0.101,
            8,
        );

        box(
            metal,
            s > 0 ? 0x2a_55_98 : 0xe9_eb_ee,
            x + 4.021 * s,
            3.849,
            0.182,
            4.259,
            0.659,
            0.073,
        );
    }

    box(builder.matte, white, x, 4.251, 2.722, 2.047, 2.047, 0.138, 0, 0, 0.785);
    box(metal, white, x, 3.749, 2.787, 3.903, 1.025, 0.148);
    sign(5, x, 3.466, 2.934, 3.811, 0.326, 0.047);
    sign(6, x, 2.748, 0.324, 2.305, 0.329);

    buildShopBay(builder, x, 0.243, 1.683, 0.169, 2.328, {
        n: 1,
        door: 0,
        frame: iron,
        sill: 0.016,
        id: 6,
    });

    for (const s of sides) {
        box(metal, steel, x + 1.603 * s, 0.073, 1.561, 0.152, 0.212, 3.069);

        if (s === -1) {
            for (let k = 0; k < 2; k++) {
                buildCondenser(builder, x - 3.676, 1.537 + 0.909 * k, 0.353, 1, 0.811);
            }
        }
    }
};

export const buildOktyabrskayaStorefronts = (builder, w) => {
    const {box, metal} = builder;
    const sign = buildStoreStrips(builder, 'october-12', row);

    for (const [a, b, t, tile, base] of [
        [-w * 0.5, -13.471, 0xd1_99_7e, wallFinish.whiteBrick, 0x87_49_46],
        [-13.471, -10.416, 0xc9_79_54, wallFinish.whiteBrick, 0x87_55_4c],
        [-10.416, -3.955, 0xed_be_6c, wallFinish.whiteBrick, 0x73_37_30],
        [-3.955, 8.922, 0xd8_d1_c4, wallFinish.squares, 0x4d_4b_4c],
        [8.922, w * 0.5, 0xd4_a3_86, wallFinish.whiteBrick, 0x93_48_46],
    ]) {
        const u = (a + b) * 0.5;

        buildElevation(builder, {
            w: b - a,
            n: Math.ceil((b - a) / 2.827),
            x: u,
            z: 0.108,
            base: 0.922,
            h: 3.331,
            width: 0,
            tile,
            color: t,
            seed: 0.337 * u,
        });

        box(builder.concrete, base, u, -0.032, 0.085, b - a, 1.938, 0.207);
        box(builder.matte, wood, u, 0.955, 0.149, b - a, 0.138, 0.169);
    }

    for (const x of [
        -27.71, -24.396, -16.625, -4.731, -1.082, 6.642, 10.766, 17.844, 21.148, 24.361, 31.539,
    ]) {
        let selectedId;

        if (x < -17.811) {
            selectedId = 24;
        } else {
            selectedId = x > 19.561 ? 15 : 6;
        }

        buildShopBay(builder, x, 0.186, 1.477, 1.317, 1.958, {
            n: 2,
            id: selectedId,
            sill: 0.042,
            frame: white,
            transom: 1.341,
            tint: 0xb5_b7_b2,
        });

        box(metal, steel, x, 1.302, 0.226, 1.647, 0.092, 0.334);
    }

    for (const args of oktyabrskayaShopStairs) {
        shopPorch(builder, sign, ...args);
    }

    sign(1, -27.888, 3.811, 0.269, 3.051, 0.73);
    sign(12, -25.868, 3.81, 0.271, 0.822, 0.717);
    sign(9, 30.909, 3.712, 0.309, 3.763, 0.547);
    sign(10, 33.943, 3.712, 0.312, 2.336, 0.556);

    for (const [x, y, d] of [
        [-29.54, 2.444, -1],
        [-22.522, 2.337, -1],
        [-14.542, 3.222, 1],
        [-10.375, 1.764, 1],
        [3.673, 5.649, 1],
        [4.779, 5.632, 1],
        [25.329, 1.132, -1],
    ]) {
        buildCondenser(builder, x, y, 0.245, d);
    }

    orthopaedics(builder, sign);
    box(metal, wood, 0, 4.213, 0.239, w + 0.181, 0.124, 0.114);

    buildChannelLetters(
        builder,
        'OZON',
        -27.875,
        3.887,
        0.299,
        2.587,
        0.368,
        0xf5_f2_ee,
        0x30_38_71,
        0.05,
    );
};
