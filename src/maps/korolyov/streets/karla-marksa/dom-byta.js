import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const ivory = 0xef_e9_dc;
const chrome = 0x93_96_94;
const gun = 0x37_3f_45;
const zinc = 0xd6_d2_c1;
const apple = 0x4c_9e_69;
const leaf = 0x96_c0_84;
const honey = 0xdc_c9_99;
const light = 0xec_ef_e9;

const green = 0x1a_93_5e,
    red = 0xb6_25_2f,
    top = 17.617;

const half = Math.PI * 0.5;

// две пустые наружные фермы от старой рекламы и тонкое ограждение на кровле
const rails = (builder, w, n) => {
    const {box, metal, rod} = builder,
        dx = (w - 0.352) / n;

    for (const [y, h] of [
        [10.257, 0.766],
        [13.486, 0.813],
        [top, 0.668],
    ]) {
        const far = y < top;
        const z = far ? 0.817 : 0.051;
        const color = far ? 0x79_77_64 : gun;

        for (const a of [0, h]) {
            box(metal, color, 0, y + a, z, w - 0.271, 0.053, 0.058);
        }

        builder.level(199);

        for (let i = 0; i <= n; i++) {
            const x = (i - n * 0.5) * dx;
            box(metal, color, x, y + 0.5 * h, z, 0.047, h + 0.029, 0.057);

            if (!far) {
                continue;
            }

            box(metal, color, x, y + 0.044, 0.485, 0.053, 0.061, 0.661);

            if (i < n) {
                rod(
                    metal,
                    color,
                    [x, y + h * (i % 2), z],
                    [x + dx, y + h * (1 - (i % 2)), z],
                    0.052,
                    0.049,
                );
            }
        }

        builder.level();
    }
};

const offices = (builder, w, i, sign) => {
    const {box, metal} = builder;

    const front = i === 1,
        main = i === 2 || front,
        n = front || i === 3 ? 10 : 14,
        step = w / n;

    for (const [y, h, color] of [
        [3.581, 3.376, honey],
        [6.957, 3.563, honey],
        [10.52, 3.444, leaf],
        [13.964, 3.554, apple],
    ]) {
        let claddingColor;

        if (main) {
            claddingColor = color;
        } else {
            claddingColor = i === 3 ? zinc : ivory;
        }

        buildCladding(builder, 0, 0.125, w + 0.031, y, y + h, claddingColor, 1.012, 0.749, chrome);
    }

    buildCladding(builder, 0, 0.139, w + 0.042, 17.33, 17.699, ivory, 1.474, 0.631);

    for (const s of [-1, 1]) {
        buildCladding(
            builder,
            s * (w * 0.5 - 0.547),
            0.166,
            1.101,
            3.237,
            17.473,
            main ? honey : ivory,
            0.667,
            0.782,
        );
    }

    if (front) {
        buildCladding(
            builder,
            w * 0.5 - 3.418,
            0.149,
            6.884,
            -0.533,
            7.263,
            apple,
            1.041,
            0.787,
            0x29_65_41,
        );
    }

    if (i === 0) {
        buildCladding(builder, -w * 0.5 + 3.156, 0.184, 6.341, -0.546, 7.265, apple, 1.023, 0.791);
    }

    if (main) {
        const f = front ? -3.122 : 0;
        const width = front ? w - 7.369 : w - 1.837;
        const count = Math.floor(width / 5.341);
        buildCladding(builder, f, 0.189, width, 3.473, 6.966, 0xbc_be_ba, 1.241, 1.593);

        for (let j = 0; j < count; j++) {
            const x = ((j + 0.5 - count * 0.5) * width) / count + f;

            buildOfficeLights(
                builder,
                x,
                0.246,
                4,
                4.223,
                (width / count - 0.352) * 0.25,
                2.369,
                ivory,
            );
        }

        if (front) {
            for (const x of [11.314, 14.119]) {
                buildOfficeLights(builder, x, 0.236, 1, 4.557, 1.362, 1.761);
                sign(x < 12 ? 6 : 7, x, 6.4, 0.344, 1.471, 0.452);
            }
        }
    } else {
        for (let j = 0; j < n; j += 2) {
            buildOfficeLights(builder, (j + 1 - n * 0.5) * step, 0.229, 3, 4.027, 1.544, 2.186);
        }
    }

    for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n * 0.5) * step;

        for (const [y, m] of [
            [7.941, 0],
            [11.3, 1],
        ]) {
            const mult = i === 0 || (i === 2 && m === 0);

            buildOfficeLights(
                builder,
                x,
                0.188,
                mult ? 2 : 1,
                y,
                mult ? 1.122 : 1.588,
                1.893,
                0xd7_d8_d1,
            );
        }

        if (j % 2 === 0) {
            buildOfficeLights(
                builder,
                x + 0.5 * step,
                0.187,
                4,
                14.725,
                (step * 2 - (front ? 0.701 : 1.027)) / 4,
                2.056,
                light,
            );
        }

        if ((j + 2 * i) % 4 === 0 || (front && j === 3)) {
            buildAirConditioner(builder, x + 0.423, 7.347, 0.227);
        }

        if ((j + 3 * i) % 4 === 2 || (front && j === 4)) {
            buildAirConditioner(builder, x - 0.336, 10.778, 0.232);
        }

        if (i === 0) {
            buildAirConditioner(builder, x + 0.575, 13.783, 0.312);
        }
    }

    if (main) {
        rails(builder, w, n);
    }

    if (front) {
        for (const x of [-13.731, 13.571]) {
            sign(3, x, 10.334, 0.903, 4.702, 0.96);
        }
    }

    if (i === 2) {
        for (let j = 0; j < 7; j++) {
            sign(
                [5, 12, 4, 8, 7, 9, 10][j],
                (j - 3) * 6.019,
                j % 2 ? 13.703 : 10.367,
                0.907,
                5.648,
                0.83,
            );
        }

        box(metal, green, 0, 6.937, 0.357, w - 2.148, 0.571, 0.287);
    }

    box(metal, 0xb4_b8_b8, 0, 17.627, 0.155, w + 0.059, 0.169, 0.448);
};

const grayStrip = (builder, w, sign) => {
    const {box, metal} = builder;
    buildCladding(builder, -3.579, 0.185, w - 7.041, -0.536, 4.12, 0xca_c9_c3, 1.257, 1.064);

    buildCladding(
        builder,
        -0.613,
        0.334,
        w - 1.236,
        2.798,
        4.039,
        0xb8_b8_b3,
        3.014,
        1.46,
        0x8c_8a_83,
    );

    for (const [x, width, n, door, id] of [
        [-12.553, 6.799, 5, -1, 4],
        [-5.918, 5.952, 4, 0, 16],
        [0.159, 5.524, 4, -1, 17],
        [5.917, 5.398, 4, -1, 17],
        [10.077, 2.312, 2, -1, 3],
    ]) {
        buildShopBay(builder, x, 0.241, width, 0.124, 2.651, {
            n,
            door,
            id,
            frame: light,
            tint: 0xbb_c5_c6,
            transom: 2.33,
            leaves: 2,
        });
    }

    sign(2, -8.311, 2.213, 0.417, 1.335, 0.667);

    buildChannelLetters(
        builder,
        'БИСТРОВЫПЕЧКА',
        -12.414,
        3.462,
        0.407,
        6.692,
        0.573,
        light,
        0x75_75_79,
        0.114,
    );

    buildChannelLetters(
        builder,
        'КРАСНАЯ ИКРА',
        -5.302,
        3.422,
        0.412,
        5.615,
        0.555,
        0xff_cb_43,
        0x99_3c_25,
        0.117,
    );

    sign(0, 1.509, 3.412, 0.393, 6.417, 0.646);
    sign(1, 7.489, 3.432, 0.421, 3.499, 0.534);

    buildChannelLetters(
        builder,
        'АПТЕКИ',
        10.34,
        3.445,
        0.383,
        2.133,
        0.51,
        green,
        0x30_60_48,
        0.123,
    );

    for (const a of [0, half]) {
        box(
            builder.lamp,
            builder.light(0x56_de_60, 0.749),
            11.933,
            3.464,
            0.439,
            0.787,
            0.216,
            0.194,
            0,
            0,
            a,
        );
    }

    buildChannelLetters(
        builder,
        'ГОРЗДРАВ',
        13.986,
        3.432,
        0.382,
        3.05,
        0.528,
        green,
        0x28_58_43,
        0.121,
    );

    box(metal, light, -6.818, 2.689, 0.462, 3.956, 0.104, 0.489);
    buildEntryLights(builder, -6.872, 2.623, 0.659, 3.269, 3);
    buildShowcase(builder, 12, -14.53, 1.849, 0.375, 2.712, 1.487);
    buildShowcase(builder, 13, 9.992, 1.511, 0.367, 2.184, 2.016);
    addAddressPlate(builder, 'Карла Маркса', '1А', 15.396, 2.862, 0.413);
};

export const buildKarlaMarksa1A = (builder, building) => {
    const sign = buildStoreStrips(builder, 'dom-byta-marks', [
        ['МЯСНАЯ КУЛЬТУРА    МЯСНИЦКИЙ РЯД', 'b9b9b3', '9d1c28'],
        ['сыр да масло', 'b9b9b3', 'f29416'],
        ['АПТЕКИ  ГОРЗДРАВ', '369976', 'ffffff'],
        ['ФОТОЦЕНТР', 'b9b9b7', '242d38', 'ФОТО НА ДОКУМЕНТЫ'],
        ['ФОТО · ПОЛИГРАФИЯ', 'a72458', 'ffffff'],
        ['АТЕЛЬЕ', 'eae9d9', 'ad3334'],
        ['БАГЕТНАЯ', 'a62d34', 'ffffff', 'МАСТЕРСКАЯ'],
        ['ПОШИВ', 'af3332', 'fffff8', 'РЕМОНТ ОДЕЖДЫ'],
        ['ДАЧНАЯ МЕБЕЛЬ', '227095', 'fff5cb'],
        ['РЕМОНТ ТЕХНИКИ', 'f3cf53', '21242a'],
        ['БЫТОВЫЕ УСЛУГИ', 'eee9d9', '232b4e'],
        ['ТАБАК', '222835', 'f2f2f1'],
        ['ДОМ БЫТА', 'cb1c21', 'fcfaf8'],
    ]);

    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), top, ivory, (i, w) => {
        offices(builder, w, i, sign);

        if (i === 1) {
            return grayStrip(builder, w, sign);
        }

        if (i === 0) {
            const x = 1.521 - w * 0.5;
            box(metal, gun, x, 1.72, 0.314, 2.998, 3.647, 0.549);
            buildShowcaseBay(builder, x, 0.635, 1.974, 0.067, 21, 2, 0, gun, 2.64);
            sign(11, x, 3.226, 0.712, 2.955, 0.631);

            for (let j = 0; j < 5; j++) {
                buildShowcaseBay(
                    builder,
                    j * 6.428 - 10.317,
                    0.257,
                    5.951,
                    0.228,
                    j === 2 ? 9 : 5,
                    5,
                    j === 0 ? 2 : -1,
                    chrome,
                    2.622,
                );
            }

            buildCargoDoor(builder, 18.617, 0.164, 4.772, 0.034, 3.285, 0x8a_88_82);
            buildCondensers(builder, 10.428, 0.165, 3.113, 3);
        }

        if (i === 2) {
            buildCladding(builder, 0, 0.224, w, 0.17, 3.741, ivory);

            for (let j = 0; j < 8; j++) {
                const x = (j - 3.5) * 5.659;

                buildShowcaseBay(
                    builder,
                    x,
                    0.299,
                    5.415,
                    0.143,
                    [12, 6, 6, 7, 15, 4, 6, 2][j],
                    4,
                    j === 4 || j === 2 ? 1 : -1,
                    light,
                    2.74,
                );

                sign([5, 12, 5, 9, 4, 8, 7, 10][j], x, 3.214, 0.437, 4.316, 0.643);
            }
        }

        if (i === 3) {
            buildCladding(builder, 0, 0.118, w, -0.312, 3.762, zinc);

            for (const x of [-9.362, 8.113]) {
                buildCargoDoor(builder, x, 0.163, 4.28, 0.051, 3.41, 0x61_70_78);
            }

            buildOfficeLights(builder, 0, 0.214, 5, 0.874, 1.111, 1.827);
        }
    });

    buildRooftopEquipment(builder, building.w, building.l, top, 4);
    box(builder.matte, ivory, 3.171, top + 0.849, -3.01, 13.468, 1.94, 5.551);
    box(metal, chrome, 3.171, top + 1.835, -3.01, 13.644, 0.107, 5.826);

    // шлагбаум у табачного киоска
    builder.pose(-22.386, 0, 21.551, half, () => {
        box(metal, 0x31_50_84, -4.333, 0.876, 0, 0.687, 1.984, 0.565);

        for (let i = 0; i < 17; i++) {
            box(metal, i % 2 ? red : ivory, -4.122 + i * 0.43, 1.133, 0.044, 0.433, 0.117, 0.143);
        }

        box(metal, gun, 3.038, 0.534, 0.029, 0.087, 1.19, 0.137);
    });
};
