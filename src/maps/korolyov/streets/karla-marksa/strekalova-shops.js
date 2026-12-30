import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const brass = 0xe6_a4_23;
const red = 0xc6_38_34;
const dark = 0x34_3b_40;
const leaf = 0x29_70_41;
const white = 0xee_ea_e3;
const cement = 0x8b_88_81;
const gun = 0x53_50_52;
const tin = 0xbc_be_ba;
const navy = 0x18_58_99;

// вкладыши с разной глубиной под жёлтой металлочерепицей трёх павильонов
const hip = (builder, w, metalColor = brass) => {
    const {box, metal} = builder;
    const hue = metalColor;
    box(metal, hue, 0, 3.575, 0.298, w, 0.992, 0.605);

    for (let i = 0; i < 5; i++) {
        const z = 1.003 - i * 0.173;
        const width = w + 2 * z - 0.167;
        box(metal, hue, 0, 3.126 + 0.24 * i, z, width, 0.337, 0.151, 0, -0.588);

        box(
            metal,
            i === 0 ? 0x56_47_38 : 0xb9_75_1b,
            0,
            2.964 + 0.24 * i,
            z + 0.121,
            width + 0.037,
            0.061,
            0.084,
        );
    }

    builder.level(97);
    const n = Math.max(Math.floor(w / 0.177), 1);

    for (let i = 0; i < n; i++) {
        box(metal, hue, w * ((i + 0.5) / n - 0.5), 3.617, 0.725, 0.042, 1.376, 0.079, 0, -0.607);
    }

    builder.level();
};

const kebab = (builder, w, i, sign) => {
    const {metal, box} = builder;
    buildCladding(builder, 0, 0.104, w, -0.349, 2.983, tin, 1.409, 0.566);

    if (i === 2 || i === 3) {
        const dx = i === 2 ? 1.304 : 1.518,
            n = Math.floor(w / dx);

        const span = (w - 0.199) / n;

        buildShopBay(builder, 0, 0.174, w - 0.139, 0.801, 1.917, {
            n,
            frame: gun,
            transom: 1.663,
            id: 4,
            depth: 4.433,
            sill: 0.062,
        });

        for (let j = 0; j < n; j++) {
            const x = span * (j + 0.5 - n * 0.5);
            const tone = j % 2 ? 0xa2_a3_9b : 0xb3_b4_af;

            for (const s of [-1, 1]) {
                builder.skin(metal, s < 0 ? tone : 0xc2_bd_b2, [
                    [
                        [x - span * 0.5, s * 0.436 + 0.37, 0.248],
                        [x + span * 0.5, s * 0.436 + 0.37, 0.249],
                    ],
                    [
                        [x - 0.003, 0.371, 0.342],
                        [x + 0.003, 0.371, 0.342],
                    ],
                ]);
            }
        }

        box(metal, 0x53_54_57, 0, 0.897, 0.404, w + 0.08, 0.097, 0.588);
        box(metal, leaf, 0, 2.908, 0.583, w + 0.092, 0.135, 1.031);
        buildEntryLights(builder, 0, 2.802, 0.81, w, n);

        if (i === 2) {
            sign(0, 0, 3.737, 1.048, 4.428, 0.671);
        }

        if (i === 3) {
            sign(0, -0.309, 3.785, 1.074, 8.499, 0.792);
            sign(1, -0.401, 3.203, 1.19, 3.041, 0.394);
            buildShowcase(builder, 11, -2.16, 1.417, 0.297, 1.299, 0.702);
            buildShowcase(builder, 10, -3.609, 1.416, 0.294, 1.167, 0.706);

            builder.pose(3.193, 0.934, 0.265, 0, () => {
                builder.box(builder.metal, gun, 0, 0.089, 0, 0.769, 0.178, 0.204);

                builder.drum(
                    builder.matte,
                    0x93_49_2d,
                    0,
                    0.767,
                    0,
                    0.279,
                    1.209,
                    0.482,
                    13,
                    0,
                    0.343,
                );

                builder.box(builder.metal, tin, 0, 1.534, 0, 0.045, 0.588, 0.043);

                builder.box(
                    builder.lamp,
                    builder.light(0xef_7d_2a, 0.633),
                    0.554,
                    0.849,
                    -0.053,
                    0.091,
                    1.433,
                    0.061,
                );
            });
        }

        return;
    }

    if (i === 4) {
        buildShowcaseBay(builder, -2.854, 0.218, 4.848, 0.105, 4, 4, 1, white, 2.547);
        sign(2, -2.871, 3.471, 1.107, 3.79, 0.587);
        buildShutter(builder, 2.265, 0.137, 3.776, 0.158, 2.509, gun, true);
    } else if (i === 1) {
        buildShowcaseBay(builder, 0, 0.211, w - 0.189, 0.183, 4, 2, 1, gun, 2.724);
    } else if (w > 5.681) {
        buildAirConditioner(builder, -1.546, 2.427, 0.207);
    }
};

const produce = (builder, w) => {
    const {metal, box, matte} = builder;
    const n = Math.max(2, Math.round(w / 3.092));
    const dx = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * dx;

        if (i % 3 === 2) {
            buildShutter(builder, x, 0.141, dx - 0.178, 0.216, 2.584, 0x8b_84_5f, true);
            continue;
        }

        buildShowcaseBay(
            builder,
            x,
            0.214,
            dx - 0.179,
            0.109,
            3,
            3,
            i % 4 === 0 ? 0 : -1,
            0x71_66_4c,
            2.507,
        );

        if (i % 4 === 0) {
            continue;
        }

        for (let j = 0; j < 3; j++) {
            const x0 = x + (j - 1) * dx * 0.28;
            const h = 0.618 + j * 0.035;
            box(matte, 0x71_52_35, x0, h * 0.5, 0.717, dx * 0.262, h, 0.871);
            box(matte, 0xaf_86_51, x0, h + 0.051, 0.719, dx * 0.267, 0.155, 0.851);
            builder.level(75);

            for (let a = 0; a < 3; a++) {
                for (let d = 0; d < 3; d++) {
                    builder.orb(
                        matte,
                        [0xca_38_31, 0x83_a0_3b, 0xe6_8c_31, 0xbe_c7_69][(j + i) % 4],
                        x0 + (a - 1) * 0.201,
                        h + 0.177,
                        0.724 + (d - 1) * 0.207,
                        0.127,
                        0.106,
                        0.129,
                        6,
                    );
                }
            }

            builder.level();
        }
    }

    box(metal, gun, 0, 2.81, 0.845, w + 0.135, 0.14, 1.775, 0, 0.197);
    box(metal, 0x60_46_78, 0, 2.516, 1.713, w + 0.089, 0.304, 0.106);

    for (const s of [-1, 1]) {
        box(metal, gun, s * (w * 0.5 - 0.224), 1.239, 1.503, 0.062, 2.73, 0.064);
    }
};

export const buildStrekalovaKiosks = (builder, building) => {
    const sign = buildStoreStrips(builder, 'strBread', [
        ['ШАУРМА   ПЕКАРНЯ', '412d1d', 'f8efe2'],
        ['Вкусно и Сочно', '372b2d', 'f6f5f4', '', 'italic 700 78px Georgia'],
        ['ВЫПЕЧКА', '503024', 'f1d0a6'],
        ['ОПТИКА', '165597', 'ffffff'],
        ['ОЧКИ', '1663a7', 'ffffff', 'ЗА 30 МИНУТ'],
        ['ЛИНЗЫ', '1263a4', 'ffffff', 'РЕМОНТ ОЧКОВ'],
        ['АКСЕССУАРЫ', '1e6098', 'fffefe'],
        ['С  ГРЯДКИ', '165c30', 'f4efae'],
        ['КОЛБАСЫ', '852f37', 'fef3cd'],
        ['МОЛОКО', '37698c', 'f8f2e6'],
    ]);

    const {metal, box} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 4.173, 0xbe_b9_b1, (i, w) => {
        hip(builder, w);

        if (building.id === 2429) {
            return kebab(builder, w, i, sign);
        }

        if (building.id === 2427 && (i === 1 || i === 0 || i === 2)) {
            if (i === 0) {
                const x = -w * 0.5 + 3.719;
                buildShowcaseBay(builder, x, 0.211, 7.297, 0.113, 6, 6, 4, 0xe4_e0_db, 2.693);
                sign(3, x, 3.482, 1.019, 5.557, 0.754);

                for (let j = 0; j < 4; j++) {
                    sign((j % 3) + 4, x - 2.973 + j * 1.214, 0.508, 0.309, 1.127, 0.539);
                }

                for (let a = 0; a < 2; a++) {
                    const u = x + 6.745 + a * 6.189;

                    buildShowcaseBay(
                        builder,
                        u,
                        0.152,
                        5.836,
                        0.239,
                        a ? 17 : 15,
                        5,
                        3,
                        0x4f_45_3e,
                        2.587,
                    );

                    sign(6 + a * 2, u, 3.486, 1.055, 5.151, 0.619);
                }
            } else if (i === 1) {
                buildShowcaseBay(builder, 0, 0.214, w - 0.177, 0.153, 6, 4, -1, white, 2.496);
                sign(3, 0, 3.569, 0.996, 4.03, 0.717);
            } else {
                produce(builder, w);
                sign(7, -4.536, 3.597, 1.017, 6.943, 0.684);
            }
        } else if (building.id === 2428 && i === 0) {
            for (let j = 0; j < 4; j++) {
                const x = w * (j - 1.5) * 0.25;
                buildShowcaseBay(builder, x, 0.199, w * 0.246, 0.124, 17, 5, 2, tin, 2.487);
                sign([8, 7, 9, 8][j], x, 3.444, 1.011, 4.491, 0.712);
            }
        } else if (building.id === 2428 && i === 3) {
            produce(builder, w);
        } else if (w > 4.47) {
            buildCladding(builder, 0, 0.146, w, 0.109, 2.975, cement, 1.207, 0.886);
            box(metal, dark, 0.321, 1.234, 0.236, 1.082, 2.472, 0.119);

            if (w > 7) {
                buildAirConditioner(builder, -2.475, 2.152, 0.219);
            }
        }
    });
};

export const buildStrekalovaShopRow = (builder, building) => {
    const main = building.id === 2490,
        work = building.id === 2495;

    let high;

    if (main) {
        high = 8.142;
    } else if (work) {
        high = 5.617;
    } else {
        high = building.id === 2491 ? 6.469 : 6.948;
    }

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        high,
        main ? 0xad_b1_b5 : 0xbe_ba_ba,
        (i, w) => {
            let shade;

            if (main) {
                shade = 0xbc_bf_c5;
            } else {
                shade = work ? 0xe2_dd_d4 : 0xd9_df_e2;
            }

            buildCladding(builder, 0, 0.152, w, -0.431, high, shade, 2.164, 0.921, 0x90_92_92);

            if (main) {
                const road = i === 4 || i === 3 || i === 2;
                const n = Math.max(1, Math.floor(w / 6.681));
                const dx = w / n;
                builder.box(builder.metal, 0x85_88_89, 0, 3.958, 0.221, w, 0.117, 0.164);

                for (let k = 0; k < n; k++) {
                    const x = (k + 0.5 - n * 0.5) * dx;
                    buildOfficeLights(builder, x, 0.241, 4, 4.429, 1.129, 2.216);

                    if (road || k % 2) {
                        const front = road && k === 1;

                        if (front) {
                            buildShowcaseBay(builder, x, 0.199, 5.569, 0.118, 5, 5, 2, gun, 3.411);
                        } else {
                            buildOfficeLights(builder, x, 0.235, 5, 0.698, 1.064, 2.29);
                        }
                    } else {
                        buildCargoDoor(builder, x, 0.188, 4.827, 0.059, 3.513, gun);
                    }

                    if (road && k % 3 === 1) {
                        builder.box(builder.metal, gun, x, 3.751, 1.354, dx + 1.462, 0.155, 2.759);

                        for (const s of [-1, 1]) {
                            builder.box(
                                builder.metal,
                                gun,
                                x + s * dx * 0.484,
                                1.837,
                                2.511,
                                0.129,
                                3.805,
                                0.13,
                            );
                        }

                        buildEntryLights(builder, x, 3.632, 1.539, dx, 3);
                    }
                }

                if (i === 2) {
                    addAddressPlate(builder, 'Космонавта Стрекалова', '46', -4.91, 3.671, 0.239);
                }

                return;
            }

            const n = Math.max(1, Math.floor(w / 5.75));

            if (w < 5.49) {
                return;
            }

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                builder.box(
                    builder.metal,
                    work ? red : navy,
                    x,
                    high - 0.614,
                    0.246,
                    w / n,
                    0.898,
                    0.237,
                );

                if (!work) {
                    buildOfficeLights(builder, x, 0.232, 3, high - 2.894, 1.099, 1.594);
                }

                if (work || i === 2 || (building.id === 2491 && i === 5)) {
                    buildCargoDoor(
                        builder,
                        x,
                        0.177,
                        Math.min(w / n - 0.559, 4.186),
                        0.074,
                        work ? 4.128 : 3.293,
                        gun,
                    );
                } else {
                    buildOfficeLights(builder, x, 0.228, 3, 1.132, 1.008, 1.462);
                    lattice(builder, x, 1.882, 0.47, 3.123, 1.586, gun);
                }
            }
        },
    );

    buildRooftopEquipment(builder, building.w, building.l, high, main ? 8 : 1);
};
