import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ellipse, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5b_46_38;
const cream = 0xe6_d6_ba;
const stone = 0xaf_96_82;
const white = 0xe7_e6_dd;
const maroon = 0x82_33_3a;

const bronze = 0x70_58_45,
    ink = 0x30_36_38;

// радиус козырька больше выступа крыльца. Буквы следуют дуге
const bowedEntrance = builder => {
    const {box, metal} = builder;
    const rim = ellipse(0, -6.568, 12.531, 10.05, 0.741, PI - 0.741, 24);

    for (const [lo, hi] of [
        [3.378, 4.274],
        [7.395, 9.186],
    ]) {
        const skin = lo > 4 ? 0xbd_ab_8d : 0xc2_ac_7a;

        for (let i = 1; i < rim.length; i++) {
            const [x, z] = rim[i - 1],
                [u, v] = rim[i];

            const a = Math.atan2(v - z, u - x);
            const w = Math.hypot(u - x, v - z);

            box(
                builder.matte,
                skin,
                (x + u) * 0.5,
                (lo + hi) * 0.5,
                (z + v) * 0.5,
                w + 0.032,
                hi - lo,
                0.149,
                a,
            );

            for (const h of [lo, hi]) {
                box(metal, bronze, (x + u) * 0.5, h, (z + v) * 0.5, w + 0.04, 0.063, 0.199, a);
            }

            builder.level(174);
            box(metal, 0x94_84_68, u, (lo + hi) * 0.5, v, 0.032, hi - lo, 0.185, a);

            if (lo > 4) {
                for (const y of [lo + 0.609, lo + 1.191]) {
                    box(
                        metal,
                        0x9a_8b_76,
                        (x + u) * 0.5,
                        y,
                        (z + v) * 0.5,
                        w + 0.021,
                        0.021,
                        0.162,
                        a,
                    );
                }
            }

            builder.level();
        }

        if (lo < 4) {
            buildGlassRoof(builder, rim, hi, 0.123, stone, 0x89_85_7a);
        }
    }

    for (const [i, t] of ['ЦЕНТР', 'РЕАБИЛИТАЦИИ', 'АРТМЕД'].entries()) {
        const s = [-6.137, 0, 6.574][i];
        const theta = Math.acos(s / 12.531);
        const v = -6.568 + 10.05 * Math.sin(theta);

        builder.pose(
            s,
            3.8,
            v + 0.186,
            Math.atan((-s * 0.803) / (12.531 * Math.sin(theta))),
            () => {
                buildChannelLetters(
                    builder,
                    t,
                    0,
                    0,
                    0.131,
                    [3.341, 7.596, 3.633][i],
                    0.519,
                    0x95_23_6c,
                    0x4c_26_3b,
                );
            },
        );
    }

    for (const s of [-1, 1]) {
        builder.drum(metal, 0x90_69_54, s * 5.306, 4.047, 2.284, 0.253, 8.031, 0.235, 12);
        box(metal, 0x9b_77_58, s * 4.277, 1.976, 1.414, 0.367, 3.724, 2.695);
        box(metal, bronze, s * 4.288, 3.698, 1.393, 0.49, 0.185, 2.796);
        box(metal, bronze, s * 4.324, 7.646, 1.217, 0.219, 0.189, 2.676);
    }

    buildShopBay(builder, 0, 0.284, 8.522, 0.227, 3.022, {
        n: 8,
        door: 3,
        leaves: 2,
        frame: brown,
        id: 2,
        sill: 0.463,
    });

    buildStoop(builder, 0, 0.293, 9.931, 0.263, 3, 0.143, 1.676);
    buildEntryLights(builder, 0, 3.213, 1.994, 10.643, 5);
};

export const buildFrunze4Podmoskovie = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 8.564, cream, (k, w) => {
        if (k === 0) {
            buildCladding(builder, 0, 0.067, w, -0.619, 8.664, cream, 0.816, 0.447, 0xa7_96_77);

            for (const [i, x] of [
                -22.715, -17.671, -12.638, -7.588, -2.61, 2.472, 7.523, 12.546, 17.549, 22.591,
            ].entries()) {
                buildOfficeLights(builder, x, 0.15, 3, 4.706, 1.498, 2.204, brown);

                if (i < 5 || i > 7) {
                    buildOfficeLights(builder, x, 0.149, 3, 0.862 - i * 0.056, 1.498, 2.311, brown);

                    box(
                        builder.matte,
                        0xb3_a2_82,
                        x,
                        0.065 - i * 0.039,
                        0.124,
                        4.697,
                        1.142,
                        0.232,
                    );
                }

                if (i < 4) {
                    box(builder.matte, 0xbd_ab_8c, x + 2.519, 2.076, 0.277, 0.341, 4.421, 0.424);
                }
            }

            box(metal, 0xb7_a3_88, 0, 3.317, 0.222, w, 0.153, 0.391);

            for (const x of [-3.661, -7.536, 2.328, 19.914]) {
                box(builder.matte, 0xba_a3_83, x, 3.834, 0.324, 0.598, 8.539, 0.657);
                box(metal, 0x94_7f_68, x, 7.42, 0.337, 0.643, 0.124, 0.736);
            }

            buildChannelLetters(
                builder,
                'ГОСТИНИЦА',
                -15.026,
                7.936,
                0.241,
                13.114,
                1.393,
                0xdf_61_41,
                0x79_3f_2c,
                0.182,
            );

            builder.pose(9.747, 0, 0.091, 0, () => bowedEntrance(builder));
            addAddressPlate(builder, 'Фрунзе', '4', 24.615, 3.443, 0.298);
        } else {
            const n = k === 2 ? 14 : 3;

            buildElevation(builder, {
                w,
                n,
                rows: 2,
                z: 0.068,
                base: 0.133,
                h: 3.949,
                width: 2.398,
                height: 2.117,
                color: k === 2 ? 0xce_bc_9d : cream,
                tile: wallFinish.tile,
                kind: wallStyle.modern,
                seed: building.seed + k * 0.091,
            });

            box(metal, 0xab_9c_89, 0, 3.987, 0.126, w, 0.142, 0.227);

            if (k === 2) {
                for (let i = 0; i < 5; i++) {
                    buildAirConditioner(builder, -22 + i * 10.177, 3.778, 0.227);
                }

                for (const x of [-18.006, 9.267]) {
                    buildShutter(builder, x, 0.211, 1.862, 0.147, 2.421, bronze);
                }
            }
        }

        box(metal, bronze, 0, 8.62, 0.16, w + 0.179, 0.178, 0.523);
        buildRainPipe(builder, w * 0.5 - 0.266, 8.636, 0.21);
    });

    buildRooftopEquipment(builder, building.w, building.l, 8.578, 3);
};

const redHip = (builder, w, d, lo, hi) => {
    const {box, metal} = builder;
    const hip = 1.374;

    for (const [x, z, span, turn] of [
        [0, d * 0.5, w, 0],
        [0, -d * 0.5, w, PI],
        [-w * 0.5, 0, d, half],
        [w * 0.5, 0, d, -half],
    ]) {
        builder.pose(x, 0, z, turn, () => {
            const a = span * 0.5 + 0.573;
            const tile = 0x96_3c_41;

            builder.skin(metal, tile, [
                [
                    [-a, lo, 0.584],
                    [a, lo, 0.584],
                ],
                [
                    [-a + hip, hi, 0.584 - hip],
                    [a - hip, hi, 0.584 - hip],
                ],
            ]);

            box(metal, 0x69_38_34, 0, lo, 0.401, 2 * a, 0.162, 0.491);
            builder.level(311);

            for (let i = 1; i < 10; i++) {
                const s = i / 10;

                box(
                    metal,
                    0x81_33_38,
                    0,
                    lo + s * (hi - lo),
                    0.586 - hip * s,
                    2 * (a - hip * s),
                    0.052,
                    0.114,
                );
            }

            builder.level();
        });
    }

    box(metal, 0x53_52_50, 0, hi, 0, w - 1.534, 0.149, d - 1.534);
};

const greySign = 0x62_5e_51;

export const buildFrunze17Asia = (builder, building) => {
    const {metal, box} = builder;

    const sign = buildStoreStrips(builder, 'asia-frunze', [
        ['Ч А Й Х А Н А', '34342c', 'ecc35b'],
        ['РЕМОНТ', '25325d', 'ffffff', 'КОМПЬЮТЕРЫ И ТЕЛЕФОНЫ'],
        ['Студия маникюра', '372e31', 'f3e8d9'],
        ['ПАРИКМАХЕРСКАЯ', '6b342f', 'efdcc0'],
        ['АЗИЯ', '163c35', 'ffd47a'],
    ]);

    buildArcadeShell(builder, corners(building, builder.f), 6.842, cream, (k, w) => {
        buildElevation(builder, {
            z: 0.088,
            w,
            width: 0,
            h: 7.414,
            base: -0.578,
            tile: wallFinish.squares,
            color: 0xdf_ce_a8,
        });

        box(metal, 0xa5_88_77, 0, 0.138, 0.134, w, 0.916, 0.204);

        if (k === 2) {
            buildOfficeLights(builder, -0.589, 0.272, 22, 4.089, 0.935, 1.952, white);
            box(metal, maroon, -0.57, 3.261, 0.783, 21.368, 0.768, 1.632, 0, 0.238);

            for (let i = 0; i < 6; i++) {
                box(
                    metal,
                    0x68_33_39,
                    -0.57,
                    3.139 + i * 0.061,
                    1.501 - i * 0.256,
                    21.418,
                    0.043,
                    0.115,
                );
            }

            for (const [x, span, id, door] of [
                [-6.635, 8.342, 3, 6],
                [1.329, 6.284, 5, 3],
                [7.538, 4.12, 17, 1],
            ]) {
                const y = 0.302 + 0.019 * x;

                buildShowcaseBay(
                    builder,
                    x,
                    0.274,
                    span,
                    y,
                    id,
                    Math.round(span),
                    door,
                    x > 0 ? white : ink,
                    2.667,
                );
            }

            sign(0, -7.587, 3.011, 1.601, 5.646, 0.544);

            buildChannelLetters(
                builder,
                'АЗИЯ',
                -2.606,
                3.03,
                1.649,
                3.788,
                0.844,
                0x33_90_5e,
                0x65_62_42,
                0.102,
            );

            for (const [i, x] of [-10.004, -8.818, -7.611, -6.427, -5.199].entries()) {
                buildShowcase(builder, [11, 9, 8, 13, 12][i], x, 0.548, 0.423, 1.102, 0.658);
            }

            sign(1, 13.246, 5.08, 0.242, 3.661, 0.562);
            sign(2, 13.246, 5.89, 0.243, 4.264, 0.575);
            sign(3, 5.617, 2.919, 1.646, 6.299, 0.448);

            buildChannelLetters(
                builder,
                'ЛОМБАРД',
                13.141,
                3.299,
                0.243,
                4.281,
                0.686,
                0xe3_e0_cc,
                0x5d_49_38,
            );

            buildChannelLetters(
                builder,
                'ПАМЯТНИКИ',
                -13.274,
                3.167,
                0.251,
                4.194,
                0.473,
                white,
                greySign,
            );

            for (const x of [-11.715, -5.211, 3.724]) {
                buildAirConditioner(builder, x, 5.624, 0.449);
            }

            buildStoop(builder, 2.71, 0.328, 14.22, 0.433, 3, 0.155, 0.827, false);
            box(metal, stone, 11.38, 0.331, 1.261, 3.476, 0.151, 1.126, 0, 0, -0.071);
            buildEntryLights(builder, -0.102, 2.833, 1.061, 17.112, 6);
            addAddressPlate(builder, 'Фрунзе', '17', 14.705, 2.37, 0.238);
        } else if (!k) {
            buildElevation(builder, {
                w,
                n: 9,
                rows: 2,
                z: 0.157,
                h: 3.178,
                base: 0.161,
                width: 1.689,
                height: 1.692,
                color: 0xd9_d3_be,
                tile: wallFinish.silicate,
            });

            for (const x of [-7.389, 4.037]) {
                buildShutter(builder, x, 0.261, 1.636, 0.18, 2.451);
            }
        } else if (k === 3) {
            buildOfficeLights(builder, 0, 0.146, 4, 4.339, 1.155, 1.618, white);
            buildShowcaseBay(builder, 2.163, 0.169, 3.841, 0.452, 3, 3, 0, white, 2.559);
            box(metal, 0x56_57_4c, -2.619, 3.277, 1.085, 3.941, 0.191, 2.166);

            for (let j = 0; j < 13; j++) {
                const y = 0.127 + j * 0.259;
                box(metal, 0x5c_5b_51, -4.032 + j * 0.247, y, 1.349, 0.318, 0.074, 1.163);
            }

            builder.rod(metal, 0x52_57_4e, [-4.076, 1.018, 1.868], [-1.064, 4.176, 1.868], 0.062);
        } else {
            sign(4, 0.325, 3.759, 0.253, 4.173, 0.812);
        }
    });

    redHip(builder, building.w, building.l, 6.52, 8.436);
};

export const buildFrunze19Corvette = (builder, building) => {
    const {metal, box} = builder;

    const sign = buildStoreStrips(builder, 'corvette-centre', [
        ['ВЕТЕРИНАРНАЯ КЛИНИКА', 'ecd339', '2f803e'],
        ['ЖИЛКОМПЛЕКС', '4a5766', 'f0ece9'],
    ]);

    buildArcadeShell(builder, corners(building, builder.f), 6.886, 0xaf_90_7e, (k, w) => {
        buildCladding(builder, 0, 0.085, w, -0.314, 6.897, 0xab_8b_78, 1.347, 1.263, 0x8c_72_65);
        buildOfficeLights(builder, 0, 0.177, Math.round(w / 2.09), 4.189, 1.719, 1.437, 0xe5_df_da);

        if (k === 3) {
            buildShowcaseBay(builder, -3.829, 0.213, 11.521, 0.335, 29, 9, 2, white, 2.676);
            buildShowcaseBay(builder, 6.245, 0.203, 7.719, 0.137, 2, 6, 3, white, 2.598);
            sign(0, -4.437, 3.374, 0.352, 7.11, 0.667);
            sign(1, 5.489, 3.188, 0.372, 5.239, 0.652);
            buildStoop(builder, -5.891, 0.219, 3.244, 0.319, 3, 0.13, 0.765);
            addAddressPlate(builder, 'Фрунзе', '19', 9.688, 3.455, 0.245);
        } else if (k === 0) {
            buildShutter(builder, 1.563, 0.213, 1.499, 0.011, 2.667);
        }

        box(metal, 0x93_68_59, 0, 6.835, 0.18, w + 0.537, 0.438, 0.554);
    });
};
