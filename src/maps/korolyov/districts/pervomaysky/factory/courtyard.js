import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildStoop,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

export const courtyardDoors = [-13.372, 13.685];
export const slide = [128.395, -3315.863, 0.146];
export const bins = [175.071, -3306.425, 0.123];

const concrete = 0xa5_a0_96,
    steel = 0x4f_4d_50;

const portico = (builder, x, y, number) => {
    const {box, metal, matte} = builder;

    builder.pose(x, y, 0.108, 0, () => {
        box(matte, steel, 0, 2.911, 0.966, 3.519, 0.396, 2.253);
        box(metal, 0x35_34_34, 0, 3.117, 0.963, 3.679, 0.089, 2.354);

        for (const s of [-1, 1]) {
            box(matte, steel, 1.467 * s, 1.221, 1.018, 0.597, 3.246, 1.885);
            box(matte, concrete, 1.311 * s, 1.423, 1.026, 0.323, 2.974, 1.771);
        }

        box(metal, 0xd4_cf_c5, 0, 1.453, 0.211, 2.312, 2.765, 0.187);
        box(metal, 0x34_33_38, 0, 1.211, 0.326, 1.362, 2.329, 0.122);
        box(metal, 0x68_60_61, 0, 1.267, 0.421, 1.112, 2.021, 0.087);
        box(metal, 0xd1_c9_b9, 0.412, 1.126, 0.501, 0.061, 0.353, 0.051);
        buildEntryLights(builder, 0, 2.693, 1.294, 1.721, 1);
        buildStoop(builder, 0, 0.035, 2.552, 0.272, 2, 0.14, 1.943);

        if (number) {
            builder.panel(
                builder.letters(String(number)),
                0xf2_ee_e3,
                1.495,
                2.205,
                1.978,
                0.191,
                0.32,
            );

            if (number === 2) {
                addAddressPlate(builder, 'Советская', '37', 4.38, 2.591, 0.101);
            }
        }
    });
};

export const buildMillApartments = (builder, b) => {
    const {box, metal, matte, glass} = builder;

    tracedWalls(builder, b, b.height, 0xbc_b8_b4, (i, w, y) => {
        const n = i % 2 ? 19 : 5,
            step = w / n;

        buildElevation(builder, {
            x: 0,
            z: 0.074,
            w,
            n,
            h: 3.353,
            base: 2.245,
            rows: 3,
            width: 1.518,
            height: 1.774,
            tile: wallFinish.squares,
            kind: wallStyle.flat,
            color: 0xc9_c4_c0,
            seed: i * 1.231,
        });

        box(matte, concrete, 0, 0.679, 0.062, w + 0.034, 3.124, 0.185);

        for (const h of [2.27, 8.969, 12.348]) {
            box(matte, 0xe3_e0_da, 0, h, 0.111, w + 0.121, 0.129, 0.143);
        }

        for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n / 2) * step;

            if (
                (i === 1 && courtyardDoors.some(t => Math.abs(t - x) < 1.957)) ||
                (!i && j === n - 1)
            ) {
                continue;
            }

            box(metal, 0xd5_d2_c8, x, 1.015, 0.205, 1.384, 1.193, 0.134);
            box(glass, 0x39_46_4d, x, 1.017, 0.285, 1.211, 1.012, 0.048);
            box(metal, concrete, x - 0.142, 1.019, 0.311, 0.054, 1.016, 0.041);
        }

        if (i === 1) {
            courtyardDoors.forEach((x, j) => portico(builder, x, y, j + 1));
            const cloth = [0x3f_50_69, 0xf6_f0_ed, 0x57_74_84, 0x29_2c_3c, 0x94_8d_a8, 0x42_47_57];
            builder.rod(metal, steel, [-26.71, 5.396, 0.837], [-17.122, 5.396, 0.837], 0.017);

            for (const x of [-26.71, -17.122]) {
                box(metal, steel, x, 5.335, 0.471, 0.038, 0.042, 0.911);
            }

            cloth.forEach((hue, j) => {
                box(
                    matte,
                    hue,
                    -25.268 + j * 1.026,
                    4.981,
                    0.884,
                    0.513 + (j % 2) * 0.261,
                    0.859,
                    0.067,
                    0,
                    0.081 * j - 0.13,
                );
            });
        }

        if (!i) {
            portico(builder, step * 2, y, 0);
        }

        for (const s of [-1, 1]) {
            buildRainPipe(builder, (w / 2 - 0.407) * s, b.height, 0.234);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.146, {
        lift: 1.48,
        hip: 5.24,
        tint: 0x75_73_72,
        flues: 3,
    });
};

export const buildYardSlide = builder => {
    const {box, metal, rod} = builder;

    const red = 0xc6_43_31,
        yellow = 0xf5_bd_26;

    for (const s of [-1, 1]) {
        const z = 0.491 * s;
        rod(metal, red, [1.247, -0.139, z], [1.247, 1.451, z], 0.065);
        rod(metal, red, [1.832, -0.122, z], [1.247, 1.345, z], 0.048);
        rod(metal, yellow, [1.218, 1.376, z], [1.218, 2.011, z], 0.059);
        rod(metal, yellow, [0.672, 1.264, z], [0.672, 2.01, z], 0.059);
        rod(metal, yellow, [0.673, 2.01, z], [1.219, 2.012, z], 0.059);
        rod(metal, red, [-1.657, 0.266, z], [0.673, 1.458, z], 0.066);
    }

    for (let i = 0; i < 5; i++) {
        box(metal, red, 1.774 - i * 0.121, 0.247 + i * 0.257, 0, 0.171, 0.071, 0.948);
    }

    box(metal, yellow, 0.984, 1.299, 0, 0.694, 0.099, 1.021);
    box(metal, 0x94_a2_ad, -0.494, 0.679, 0, 2.666, 0.084, 0.977, 0, 0, 0.481);
    box(metal, 0x94_a2_ad, -1.876, 0.117, 0, 0.469, 0.089, 0.972);
};

export const buildYardBins = builder => {
    const {box, metal} = builder;
    const green = 0x42_75_5c;
    box(metal, green, 0, 1.107, 1.08, 6.651, 2.374, 0.101);
    box(metal, green, 0, 2.396, 0, 6.939, 0.133, 2.63, 0, 0.154);

    for (const x of [-3.23, 0, 3.23]) {
        box(metal, green, x, 1.152, -1.142, 0.11, 2.967, 0.117);
        box(metal, green, x, 0.715, 0, 0.092, 1.662, 2.326);
    }

    for (const x of [-2.368, -0.867, 0.867, 2.368]) {
        box(metal, 0x49_46_47, x, 0.557, -0.056, 1.31, 1.117, 1.183);
        box(metal, 0x23_3d_34, x, 1.168, -0.067, 1.443, 0.162, 1.281);
    }
};
