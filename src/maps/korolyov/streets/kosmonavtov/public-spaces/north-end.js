import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildCurvedLabel,
    buildFascia,
    buildSteelRail,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildCladding,
    buildAirConditioner,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildPalletStack} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';
import {drawPath} from '../../../../../engine/canvas.js';

const {PI} = Math;
const silver = 0xcc_d0_cf;
const white = 0xf5_f2_ee;
const ink = 0x32_35_3b;
const iron = 0x51_53_54;
const sky = 0x23_59_a4;
const grey = 0x93_96_98;
const red = 0xb6_29_1f;
const berry = 0x98_23_55;
const wood = 0x91_49_29;
const roof = 0x55_40_36;

const signs = [
    ['ХЛЕБ', 'e4c487', '773227', 'КОРОЛЁВСКИЙ'],
    ['ГАСТРОНОМ', '265397', 'f3f5fa', '', 'bold 103px Georgia'],
    ['Натурадент', 'f7f5eb', '124f7c', 'СТОМАТОЛОГИЯ'],
    ['РЕМОНТ', 'eeefee', '174b83'],
    ['WB', 'f6f1ec', '94264f'],
    ['ПРОДУКТЫ 24', 'f0ede6', 'af1921'],
    ['НАПИТКИ', '402424', 'e52f26'],
    ['ОВОЩИ ФРУКТЫ', '302b26', '79c83a'],
    ['МЯСО', '402424', 'ef3726'],
    ['КАФЕ', '2d1f1b', 'e7382c'],
    ['ЦВЕТЫ', '433737', 'db4a33'],
    ['ПРЕССА', '5f6969', 'f0eeea'],
    ['ТАБАК', '262020', 'c22e26'],
    ['СЫР ДА МАСЛО', '38424b', 'fad584'],
    ['ПЕРВЫЙ МЯСНОЙ', '773631', 'f5ede5'],
    ['ПРОЕЗДНЫЕ', 'e8e7e6', '2b3f84'],
    ['ОВОЩИ', '536232', 'eee8ce'],
    ['МЯСО   ПТИЦА', '422a23', 'df3026'],
    ['АТЕЛЬЕ', '2b2522', 'da342d'],
];

const sign = p => buildStoreStrips(p, 'north-36', signs);

export const buildKosmonavtov36ABakery = builder => {
    const show = sign(builder);
    const {box, metal, matte} = builder;
    box(matte, 0xe9_a4_6e, 0, 1.591, 2.025, 16.199, 3.737, 10.451);
    box(matte, 0xe9_a4_6e, 2.806, 1.58, -5.074, 10.621, 3.73, 4.412);

    for (const [x, z, w, d] of [
        [0, 2.025, 16.231, 10.487],
        [2.811, -5.219, 10.587, 4.082],
    ]) {
        box(metal, 0x44_44_41, x, 3.512, z, w + 0.435, 0.146, d + 0.443);
        box(metal, 0x73_77_76, x, 3.596, z, w + 0.212, 0.102, d + 0.24);
    }

    buildCladding(builder, 0, 7.284, 16.201, 2.627, 3.483, 0xdd_d8_c9, 1.312, 0.79);

    for (const [x, w, n] of [
        [-4.482, 6.972, 4],
        [6.104, 3.428, 2],
    ]) {
        buildShopBay(builder, x, 7.303, w, 1.231, 1.454, {n, id: 4, sill: 0.028, frame: white});
    }

    box(matte, white, 1.444, 1.418, 8.094, 6.085, 3.024, 1.811);
    box(metal, iron, 1.444, 3.018, 8.415, 6.361, 0.137, 2.368);
    box(metal, silver, 1.444, 2.927, 8.415, 6.349, 0.133, 2.365);

    buildShopBay(builder, 1.46, 9.033, 5.882, 0.078, 2.66, {
        id: 4,
        n: 6,
        door: 2,
        leaves: 2,
        frame: white,
        sill: 0.902,
    });

    for (const s of [-1, 1]) {
        builder.pose(1.444 + s * 3.052, 0, 8.127, -s * PI * 0.5, () => {
            buildShopBay(builder, 0, 0.026, 1.623, 0.125, 2.594, {
                id: 4,
                n: 2,
                frame: white,
                sill: 0.877,
            });
        });
    }

    box(matte, 0xf6_d6_91, 1.451, 3.678, 9.193, 3.821, 1.151, 0.147);
    builder.orb(matte, 0xf4_d1_8c, 1.451, 4.162, 9.185, 1.235, 0.673, 0.084, 29);
    show(0, 1.442, 4.266, 9.31, 1.496, 0.66, 0.05);

    buildChannelLetters(
        builder,
        'ПОЛЮШКО',
        1.446,
        3.571,
        9.363,
        3.62,
        0.527,
        red,
        0x7f_20_1a,
        0.171,
        1.168,
        true,
        0.064,
    );

    buildEntryLights(builder, 1.418, 2.789, 9.281, 4.197, 3);

    for (const x of [-7.788, 7.795]) {
        builder.rod(metal, roof, [x, -0.087, 7.375], [x, 3.511, 7.375], 0.141, 0.135, 7);
        builder.rod(metal, roof, [x, 0.286, 7.379], [x, 0.111, 7.655], 0.145, 0.136, 7);
    }

    box(metal, iron, -3.681, 0.467, 9.325, 1.759, 0.912, 0.581);

    for (const y of [0.343, 0.887, 1.429]) {
        box(metal, iron, -3.681, y, 9.316, 1.8, 0.076, 0.658);
        buildShowcase(builder, 15, -3.676, y + 0.268, 9.619, 1.758, 0.493);
    }

    builder.pose(2.431, 0, -7.314, PI, () =>
        buildShopBay(builder, 0, 0, 1.971, 0.273, 2.471, {door: 0, id: 4, n: 2, frame: ink}),
    );

    addAddressPlate(builder, 'проспект Космонавтов', '36А', -2.981, 3.108, 7.351);
};

const roundHood = (builder, x, z, w, y) => {
    const arc = Array.from({length: 11}, (_, i) => [
        x + w * (i * 0.1 - 0.5),
        z + 1.516 * (1 - (i * 0.2 - 1) ** 2),
    ]);

    buildFascia(builder, arc, y, 0.974, white, 0.181);

    for (const h of [-0.491, 0.491]) {
        buildFascia(builder, arc, y + h, 0.045, silver, 0.157);
    }

    buildGlassRoof(
        builder,
        [...arc, [x + w * 0.5, z - 3.586], [x - w * 0.5, z - 3.586]],
        y + 0.433,
        0.211,
        silver,
        grey,
    );

    for (let i = 1; i < 40; i++) {
        const t = i * 0.025;

        builder.box(
            builder.metal,
            silver,
            x + w * (t - 0.5),
            y,
            z + 1.516 * (1 - (2 * t - 1) ** 2) + 0.061,
            0.026,
            0.925,
            0.029,
        );
    }

    return arc;
};

export const buildKosmonavtov36BGrocery = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xca_c6_b9, 0, 1.461, 0, 17.33, 3.871, 16.027);
    box(metal, sky, 0, 4.767, -0.067, 17.43, 3.201, 16.169);
    box(metal, 0xa1_2a_39, 0, 5.293, -0.064, 17.461, 0.365, 16.207);
    box(metal, 0xde_db_cf, -3.835, 7.711, -0.383, 9.646, 3.596, 15.419);
    box(metal, 0x5c_67_6e, -3.835, 9.466, -0.383, 9.934, 0.177, 15.659);

    const arc = Array.from({length: 16}, (_, i) => [
        6.031 + 1.922 * Math.cos(i * 0.105),
        6.354 + 1.833 * Math.sin(i * 0.105),
    ]);

    for (let i = 1; i < arc.length; i++) {
        const [z, y] = arc[i - 1],
            [v, t] = arc[i];

        box(
            metal,
            0x34_43_51,
            1.183,
            (y + t) * 0.5,
            (z + v) * 0.5,
            14.918,
            Math.hypot(y - t, z - v) + 0.014,
            0.107,
            0,
            Math.atan2(v - z, t - y),
        );
    }

    box(metal, 0x40_4c_57, 1.518, 7.936, -0.942, 14.333, 0.521, 14.246);
    box(metal, silver, 1.247, 6.302, 7.964, 14.763, 0.137, 0.199);
    box(metal, sky, -7.711, 6.336, 7.561, 1.956, 0.571, 0.936);

    for (const s of [-1, 1]) {
        builder.pose(s * 8.69, 0, 0, -s * PI * 0.5, () => {
            for (let i = 0; i < 13; i++) {
                box(metal, 0x34_6a_b0, 0, 3.305 + 0.241 * i, 0.057, 16.092, 0.027, 0.039);
            }

            buildAirConditioner(builder, -2.889, 3.512, 0.052);
        });
    }

    for (let i = 0; i < 13; i++) {
        box(metal, 0x38_64_a7, 0, 3.342 + 0.231 * i, 8.081, 17.383, 0.018, 0.033);
    }

    buildGlassRibbon(
        builder,
        [
            [-6.181, 8.132],
            [-5.246, 8.132],
        ],
        0.031,
        9.227,
        {n: 1, rows: 9, split: false, seed: 0.174},
    );

    buildCladding(builder, -4.886, 8.138, 0.719, 5.279, 7.91, sky, 0.691, 1.26);
    const show = sign(builder);
    box(matte, iron, -2.185, 2.141, 8.081, 5.849, 4.831, 0.339);

    buildShopBay(builder, -2.111, 8.278, 3.163, 0.923, 2.461, {
        id: 9,
        n: 3,
        door: 1,
        leaves: 1,
        sill: 0.181,
        frame: white,
    });

    buildShopBay(builder, 2.529, 8.274, 3.541, 0.923, 2.582, {
        id: 16,
        n: 4,
        door: 0,
        leaves: 2,
        sill: 0.529,
        frame: white,
    });

    buildShopBay(builder, 6.167, 8.22, 3.316, 0.895, 2.382, {
        id: 25,
        n: 3,
        door: 1,
        sill: 0.436,
        frame: white,
    });

    buildChannelLetters(
        builder,
        'ГАСТРОНОМ',
        4.276,
        5.041,
        8.249,
        7.957,
        0.647,
        white,
        iron,
        0.221,
    );

    const a = roundHood(builder, -1.876, 10.174, 7.742, 4.127);
    const b = roundHood(builder, 4.919, 10.116, 7.552, 3.796);

    buildCurvedLabel(
        builder,
        a.slice(4, 8).map(([x, z]) => [x, z + 0.146]),
        4.116,
        0.646,
        'WB',
        builder.light(berry),
    );

    buildCurvedLabel(
        builder,
        b.slice(2, 9).map(([x, z]) => [x, z + 0.157]),
        3.83,
        0.584,
        'РЕМОНТ',
        builder.light(0x15_49_97),
    );

    for (const x of [-2.235, 7.783]) {
        box(metal, white, x, 2.146, 10.653, 0.173, 4.332, 0.177);
    }

    builder.pose(-8.792, 0, 2.644, PI * 0.5, () => show(2, 0, 4.291, 0.113, 2.751, 1.316));
    addAddressPlate(builder, 'проспект Космонавтов', '36Б', -7.605, 3.282, 8.143);
    buildStoop(builder, 0.523, 8.124, 14.529, 0.919, 6, 0.158, 2.893, false);

    for (const x of [-5.788, 2.588, 7.653]) {
        buildSteelRail(builder, x, 11.021, x, 12.681, 0.921, 0.129, 0.954, 1.014, sky);
        buildSteelRail(builder, x, 8.967, x, 11.021, 0.916, 0.916, 0.954, 1.214, sky);
    }

    buildSteelRail(builder, 2.581, 11.026, 7.653, 11.026, 0.916, 0.916, 0.939, 1.432, sky);

    for (const x of [-4.841, 3.493]) {
        box(metal, sky, x, 0.477, 13.049, 0.463, 0.681, 0.476);
        box(metal, ink, x, 0.817, 13.049, 0.396, 0.014, 0.409);
    }

    buildEntryLights(builder, 1.05, 3.399, 10.426, 11.767, 5);
};

export const buildKosmonavtov36VMarket = builder => {
    const show = sign(builder);
    const {box, metal, matte} = builder;
    box(matte, 0x80_64_54, -0.035, 1.957, -2.163, 28.679, 4.496, 20.233);
    box(matte, 0x6a_54_45, -4.308, 1.91, 10.089, 20.021, 4.453, 4.373);
    box(metal, roof, 0.121, 4.477, -0.186, 29.757, 0.413, 25.486);
    box(metal, 0x6a_58_4d, 0.121, 4.695, -0.174, 29.612, 0.071, 25.336);
    box(metal, roof, -4.207, 4.062, 12.363, 20.459, 1.364, 0.247);
    box(metal, 0x59_4a_44, 10.177, 4.098, 8.041, 9.023, 1.322, 0.269);

    for (const [x, z, id, w, slot, door] of [
        [-12.107, 12.294, 14, 3.271, 6, 0],
        [-8.964, 12.301, 0, 2.669, 9, 1],
        [-4.292, 12.316, 18, 6.214, 17, 2],
        [0.928, 12.328, 3, 3.783, 7, -1],
        [4.168, 12.328, 4, 2.357, 8, 1],
        [8.822, 8.013, 3, 5.334, 6, -1],
        [12.875, 8.013, 16, 2.191, 5, 0],
    ]) {
        const food = id === 3;

        buildShopBay(builder, x, z, w, 0.263, 2.639, {
            id,
            n: Math.round(w / 1.119),
            door,
            frame: silver,
            sill: food ? 0.642 : 0.232,
        });

        show(slot, x, 3.081, z + 0.161, Math.min(w - 0.057, 5.412), 0.519);

        if (food) {
            box(metal, ink, x, 0.561, z + 0.307, w - 0.213, 1.124, 0.674);

            for (let j = 0; j < 3; j++) {
                buildShowcase(builder, 13, x, 0.392 + j * 0.353, z + 0.69, w - 0.235, 0.363);
                box(matte, wood, x, 0.259 + j * 0.35, z + 0.756, w - 0.17, 0.073, 0.117);
            }
        } else if (door >= 0) {
            buildStoop(builder, x, z + 0.152, w, 0.264, 2, 0.149, 0.397, false);
        }
    }

    for (const [x, z, w] of [
        [-4.406, 12.949, 20.601],
        [10.187, 10.381, 9.321],
    ]) {
        const d = z > 12 ? 1.513 : 5.454;
        box(metal, roof, x, 3.486, z, w, 0.156, d, 0, 0.033);

        for (let i = 0; i < Math.round(w * 3); i++) {
            box(
                metal,
                0x86_5a_41,
                x - w * 0.5 + i / 3,
                3.572,
                z,
                0.097,
                0.083,
                d + 0.118,
                0,
                0.033,
            );
        }

        buildEntryLights(builder, x, 3.309, z + 0.331, w - 0.416, 6);
    }

    for (const [x, z] of [
        [-12.744, 13.181],
        [4.713, 13.383],
        [13.783, 12.708],
    ]) {
        box(metal, roof, x, 1.714, z, 0.161, 3.515, 0.164);
    }

    for (let i = 0; i < 3; i++) {
        box(metal, wood, 9.289, 0.456 + i * 0.361, 10.716, 6.367, 0.277, 0.137);
    }

    for (const x of [6.231, 9.297, 12.131]) {
        box(metal, iron, x, 0.674, 10.716, 0.078, 1.276, 0.142);
    }

    addAddressPlate(builder, 'проспект Космонавтов', '36В', -10.841, 3.941, 12.521);
    // work was under way on the open end facing the bus shelter
    box(matte, 0x73_61_59, -18.439, 0.067, 0.928, 8.019, 0.469, 22.996);

    for (let i = 0; i < 7; i++) {
        const z = 11.833 - i * 3.614;
        box(metal, 0x92_4e_32, -22.159, 1.916, z, 0.116, 3.813, 0.117);
        box(metal, 0x9b_56_31, -18.409, 3.873, z, 7.931, 0.162, 0.137, 0, 0, 0.058);
    }

    box(metal, 0x9b_60_45, -18.434, 3.988, 0.913, 8.237, 0.113, 22.896, 0, 0, 0.058);
    box(metal, wood, -22.466, 3.647, 0.887, 0.111, 0.256, 22.838);

    for (const z of [-5.599, 5.193, 8.717]) {
        buildPalletStack(builder, -20.218, z, 0.087, 3);
    }

    for (let j = 0; j < 5; j++) {
        box(matte, 0xb7_b9_b1, -18.287, 0.617 + j * 0.144, 9.368, 1.273, 0.13, 4.136);
    }
};

export const buildKosmonavtovNewsstand = (builder, building) => {
    const {w} = building,
        d = building.l * 0.5,
        {id} = building;

    const tobacco = id === 5061;
    const fruit = id === 5066 || id === 5070;

    let hue;

    if (tobacco) {
        hue = 0xb4_6a_32;
    } else if (id === 5254) {
        hue = 0x48_46_45;
    } else if (id === 5067) {
        hue = roof;
    } else {
        hue = id === 5065 ? 0x64_86_5b : 0x85_85_88;
    }

    let content;

    if (tobacco) {
        content = 5;
    } else if (id === 5254) {
        content = 11;
    } else if (fruit) {
        content = 3;
    } else if (id === 5064) {
        content = 19;
    } else {
        content = id === 5067 ? 11 : 10;
    }

    const top = tobacco ? 2.846 : 3.119;
    builder.box(builder.matte, 0xbc_b9_ac, 0, 1.149, 0, w, 2.884, building.l);
    builder.box(builder.metal, hue, 0, top - 0.261, 0, w + 0.187, 0.542, building.l + 0.174);

    for (const s of [-1, 1]) {
        builder.box(builder.metal, hue, s * w * 0.5, 1.311, 0, 0.116, 2.68, building.l + 0.04);

        builder.box(
            builder.metal,
            hue,
            s * (w * 0.5 - 0.045),
            1.281,
            d + 0.051,
            0.165,
            2.549,
            0.122,
        );
    }

    builder.pose(0, 0, -d, PI, () => {
        buildCladding(builder, 0, 0.027, w, 0.164, top - 0.526, 0xc3_bd_b3, 0.676, 0.82);
        builder.box(builder.metal, hue, 0, 0.129, 0.054, w, 0.336, 0.093);
        builder.box(builder.metal, iron, -w * 0.261, 1.116, 0.061, 0.984, 2.185, 0.071);
        builder.box(builder.metal, grey, -w * 0.261, 1.124, 0.106, 0.888, 2.094, 0.038);
        builder.box(builder.metal, ink, -w * 0.261 + 0.342, 1.126, 0.15, 0.043, 0.245, 0.047);

        if (id % 2 === 0) {
            buildAirConditioner(builder, w * 0.251, 1.84, 0.12);
        }
    });

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            builder.box(builder.metal, hue, 0, 0.214, 0.051, building.l, 0.396, 0.083);

            buildCladding(
                builder,
                0,
                0.081,
                building.l - 0.139,
                0.392,
                top - 0.538,
                0xb7_b9_b8,
                0.764,
                0.931,
            );

            if (id !== 5063) {
                buildShopBay(builder, 0, 0.087, building.l - 0.413, 0.649, 1.637, {
                    id: content,
                    n: 2,
                    frame: hue,
                    sill: 0.075,
                });
            }
        });
    }

    buildShopBay(builder, 0, d + 0.079, w - 0.313, 0.061, top - 0.604, {
        id: content,
        n: Math.floor(w),
        door: 1,
        sill: tobacco ? 0.279 : 0.688,
        frame: hue,
    });

    if (tobacco) {
        const f = builder.letters('ТАБАК');
        builder.panel(f, 0xb1_14_16, 0.463, 1.451, d + 0.188, 1.478, 0.526);
        builder.box(builder.metal, 0xb7_b8_b7, -1.421, 1.116, d + 0.183, 1.067, 2.228, 0.1);

        for (let i = 0; i < 21; i++) {
            builder.box(
                builder.metal,
                0x98_98_9a,
                -1.42,
                0.155 + i * 0.094,
                d + 0.251,
                1.066,
                0.013,
                0.012,
            );
        }

        for (let i = 0; i < 7; i++) {
            builder.box(
                builder.metal,
                silver,
                0.157 + i * 0.248,
                1.236,
                d + 0.157,
                0.023,
                2.239,
                0.034,
            );
        }

        return;
    }

    if (fruit) {
        for (let j = 0; j < 3; j++) {
            buildShowcase(
                builder,
                13,
                0.622,
                0.377 + j * 0.482,
                d + 0.149,
                w - 0.441 - 1.534,
                0.456,
            );
        }
    }

    if (id === 5064 || id === 5067 || id === 5065) {
        let line;

        if (id === 5064) {
            line = 'СЫР ДА МАСЛО';
        } else {
            line = id === 5065 ? 'ПЕРВЫЙ МЯСНОЙ' : 'КАФЕ';
        }

        buildChannelLetters(
            builder,
            line,
            0,
            top - 0.279,
            d + 0.123,
            Math.min(w * 0.814, line.length * 0.317),
            0.298,
            white,
            iron,
            0.064,
        );
    }

    if (id === 5254) {
        for (const [x, innerWidth, k, c] of [
            [-2.128, 1.96, 'ВЫПЕЧКА', 0xff_d1_32],
            [0, 2.127, 'ШАУРМА', 0xe5_41_37],
            [2.198, 1.979, 'НАПИТКИ', 0xff_d1_32],
        ]) {
            buildChannelLetters(
                builder,
                k,
                x,
                top - 0.271,
                d + 0.15,
                innerWidth,
                0.299,
                c,
                ink,
                0.055,
            );
        }

        for (const s of [-1, 1]) {
            buildShowcase(builder, s < 0 ? 10 : 11, s * 1.912, 0.84, d + 0.225, 2.076, 0.842);

            builder.box(
                builder.metal,
                wood,
                s * w * 0.5,
                1.201,
                0,
                0.132,
                2.579,
                building.l + 0.017,
            );

            builder.level(115);

            for (let j = 0; j < 20; j++) {
                builder.box(
                    builder.metal,
                    0xb0_68_3d,
                    s * (w * 0.5 + 0.092),
                    1.201,
                    building.l * ((j + 0.5) / 20 - 0.5),
                    0.054,
                    2.577,
                    0.115,
                );
            }

            builder.level();
        }
    }

    if (id === 5062 || id === 5063 || id === 5253) {
        buildChannelLetters(
            builder,
            id === 5063 ? 'БИЛЕТЫ' : 'ПРЕССА',
            0,
            top - 0.247,
            d + 0.152,
            2.361,
            0.215,
            silver,
            iron,
            0.043,
        );
    }

    if (id === 5062 || id === 5063 || id === 5253) {
        for (const x of [-0.657, 0.476]) {
            builder.box(builder.metal, grey, x, 0.711, d + 0.169, 1.112, 1.423, 0.074);
        }
    }

    buildEntryLights(builder, 0, top - 0.566, d + 0.117, w - 0.643, 2);
};

export const buildKosmonavtov40A = (builder, building) => {
    builder.box(builder.matte, 0xd1_d7_d4, 0, 1.514, 0, building.w, 3.889, building.l);

    builder.box(
        builder.metal,
        0x37_65_a0,
        0,
        3.685,
        0,
        building.w + 0.397,
        1.015,
        building.l + 0.425,
    );

    builder.box(
        builder.metal,
        0x42_49_4e,
        0,
        4.178,
        0,
        building.w + 0.432,
        0.116,
        building.l + 0.454,
    );

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * building.l * 0.5, s > 0 ? 0 : PI, () => {
            builder.box(builder.concrete, grey, 0, 0.141, 0, building.w, 0.557, 0.131);

            for (const x of [-5.485, -2.074, 5.561]) {
                buildShopBay(builder, x, 0.053, 2.489, 1.207, 1.653, {
                    n: 3,
                    sill: 0.105,
                    id: 6,
                    frame: iron,
                });
            }

            if (s > 0) {
                buildShopBay(builder, 1.442, 0.047, 2.016, 0.378, 2.723, {
                    n: 2,
                    door: 0,
                    id: 24,
                    frame: ink,
                });

                buildStoop(builder, 1.441, 0.061, 2.714, 0.318);
                addAddressPlate(builder, 'проспект Космонавтов', '40А', 3.65, 2.813, 0.115);
            }
        });
    }
};

// painting on the low service building opposite the blue entrances of number 40
const floating = builder => {
    const mural = builder.graphic('astronaut-40', 1792, 532, (ctx, w, h) => {
        const navy = '#23374b';
        const offWhite = '#dfddd4';
        const blue = '#6da8cb';

        const fill = (shade, stroke, width = 4) => {
            ctx.fillStyle = shade;
            ctx.fill();

            if (stroke) {
                ctx.lineWidth = width;
                ctx.strokeStyle = stroke;
                ctx.stroke();
            }
        };

        const circle = (x, y, r, shade, edge, width) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            fill(shade, edge, width);
        };

        const draw = (path, shade, edge = navy, width = 5) =>
            drawPath(ctx, path, shade, edge, width);

        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        const grad = ctx.createLinearGradient(94, 149, 356, 511);
        grad.addColorStop(0, '#cf536c');
        grad.addColorStop(1, '#763c60');
        circle(202, 336, 198, grad, navy, 8);
        draw('M58 407 Q196 523 344 416 Q213 578 58 407', '#944f70', null);
        draw('M321 193 Q419 291 337 421', null, '#fac7bf', 7);
        circle(1324, 386, 87, '#d7986e', '#523021');

        for (let i = 0; i < 13; i++) {
            const a = i * 3.871,
                r = 31 + 4 * (i % 9);

            circle(
                1324 + r * Math.sin(a),
                386 + r * Math.cos(a),
                3 + (i % 9),
                i % 2 ? '#9b6145' : '#deb491',
                '#875740',
                2,
            );
        }

        circle(1761, 43, 188, '#618db1', navy, 7);

        draw(
            'M1606 101l39-17 19-28 37-3 16-42 26-9 12 49 34 31v71l-29-7-8 32-37 14-38-44-44 4z',
            '#618354',
            '#3c5a57',
        );

        draw(
            'M444 524 Q533 331 606 397 C693 469 628 282 773 328 S833 312 803 229',
            null,
            '#1b252c',
            9,
        );

        draw(
            'M777 197 Q804 163 842 190 L895 251 Q955 289 951 338 L916 321 L904 353 L874 303 Q799 336 718 301 L698 342 L673 326 Q663 351 654 366 L643 340 Q673 247 777 197',
            offWhite,
        );

        draw(
            'M664 304 Q731 198 772 217 Q821 246 859 221 Q916 251 935 300 Q866 257 856 270 Q801 302 746 267 Q710 269 679 324',
            blue,
            null,
        );

        draw('M695 307l-34-18M878 309l39-23M724 289l-18-22M872 288l22-21', null, navy, 5);
        circle(807, 197, 58, '#bed2d9', navy, 6);
        circle(807, 193, 51, blue);
        draw('M766 185 Q810 218 848 182 Q843 239 800 231 Q768 227 766 185', '#09223a', navy, 4);
        draw('M790 216 Q821 233 834 204', null, '#dadcd7', 3);
        let seed = 345;

        for (let i = 0; i < 3400; i++) {
            const x = w * ((seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647);
            const y = h * ((seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647);
            ctx.clearRect(x, y, 1, 1 + 2 * (i % 2));
        }
    });

    mural.alphaTest = 0.411;
    mural.emissive.set(0);
    return mural;
};

export const buildAstronautMuralBuilding = (builder, building) => {
    const {box, metal, matte} = builder;

    const {w} = building,
        {l} = building,
        d = l * 0.5;

    const steel = 0x9c_a6_a6,
        wall = 0xb3_ca_d1;

    box(matte, wall, 0, 2.397, 0, w, 5.749, l);
    box(builder.concrete, grey, 0, 0.142, 0, w + 0.089, 0.653, l + 0.104);
    box(metal, 0x59_66_6e, 0, 5.437, 0, w + 0.711, 0.194, l + 0.624);
    box(metal, steel, 0, 5.552, 0, w + 0.341, 0.077, l + 0.325);
    box(matte, wall, 0, 4.522, d + 0.066, w + 0.117, 0.211, 0.218);
    builder.panel(floating(builder), 0xff_ff_ff, 0.013, 2.438, d + 0.126, w - 0.37, 4.033);

    for (const x of [-7.664, -3.546, 0.571, 4.471, 7.649]) {
        box(matte, 0x94_a9_b0, x, 2.502, d + 0.044, 0.029, 4.246, 0.016);
    }

    for (const [x, y, a] of [
        [-5.139, 1.017, 0.95],
        [-4.948, 4.963, 2.036],
        [2.149, 1.307, 0.691],
        [6.073, 1.323, 0.706],
    ]) {
        box(metal, iron, x, y, d + 0.156, a, 0.437, 0.131);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                0x80_8a_89,
                x,
                y + (i - 2.5) * 0.068,
                d + 0.237,
                a - 0.033,
                0.047,
                0.051,
                0,
                0.314,
            );
        }
    }

    builder.panel(builder.letters('РП'), ink, -3.458, 3.535, d + 0.163, 0.475, 0.361);

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            box(matte, 0x80_96_9e, 0, 2.441, 0.012, l, 0.248, 0.085);

            for (const x of [-3.016, 0.711, 3.638]) {
                box(metal, 0x66_6d_6e, x, 1.721, 0.093, 2.017, 2.841, 0.114);

                for (let j = 0; j < 14; j++) {
                    box(metal, 0x46_4e_53, x, 0.571 + j * 0.086, 0.178, 1.736, 0.043, 0.039);
                }

                box(metal, 0xe3_aa_31, x, 2.319, 0.193, 0.35, 0.32, 0.032);
            }
        });
    }

    for (let i = 0; i < 5; i++) {
        const x = -16.482 + 1.269 * i;
        box(metal, 0x15_66_42, x, 0.687, 11.947, 1.147, 1.367, 1.133);
        box(metal, 0x10_45_21, x, 1.347, 11.94, 1.195, 0.089, 1.167);
    }

    box(metal, 0x26_60_43, -14.016, 1.215, 10.994, 6.865, 2.672, 0.13);
    box(metal, silver, -14.016, 2.661, 11.936, 7.178, 0.122, 2.186, 0, 0.168);

    for (const x of [-17.353, -10.711]) {
        box(metal, iron, x, 1.212, 12.925, 0.083, 2.641, 0.091);
    }
};
