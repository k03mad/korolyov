import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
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

const pearl = 0xe5_e6_e1;
const slate = 0x32_32_34;
const walnut = 0x50_3b_31;
const alum = 0xc6_ca_cf;
const navy = 0x1e_58_9f;
const orange = 0xf1_3e_21;
const coal = 0x3c_39_38;
const gray = 0x81_88_84;
const white = 0xf9_f6_ec;

const {PI} = Math,
    half = PI * 0.5;

// гранёный скат и круглый переплёт над общим входом на Стрекалова
const roundLight = (builder, z) => {
    const {drum, rod, box, metal} = builder;
    const y = 5.618;

    builder.pose(0, y, z, 0, () => {
        builder.pose(
            0,
            0,
            0,
            0,
            () => {
                drum(metal, 0xd3_cf_c6, 0, 0, 0, 1.391, 0.248, 1.391, 32);
                drum(builder.glass, 0x40_52_5e, 0, 0.142, 0, 1.275, 0.077, 1.275, 32);
            },
            1,
            half,
        );

        for (let i = -2; i <= 2; i++) {
            const x = i * 0.456;
            const h = Math.sqrt(1.63 - x * x);
            box(metal, white, x, 0, 0.211, 0.059, h * 2, 0.056);
        }

        box(metal, white, 0, 0, 0.213, 2.567, 0.064, 0.057);

        for (const s of [-1, 1]) {
            rod(metal, pearl, [s * 0.197, 1.31, 0], [s * 1.467, 1.005, 0], 0.089, 0.227);
        }
    });
};

const vita = (builder, w, sign) => {
    const {metal, box} = builder;
    const d = 1.583;

    for (const s of [-1, 1]) {
        const x = s * 5.96;
        box(metal, pearl, x, 4.631, 0.254, 8.336, 6.476, 0.591);
        buildCladding(builder, x, 0.562, 8.32, -0.33, 3.664, orange, 3.194, 1.114, 0xb2_24_16);
        buildCladding(builder, x, 0.554, 8.321, 3.657, 7.858, 0xe6_e1_d5, 6.811, 1.147, 0x91_8b_84);
        box(metal, pearl, x, 7.535, 1.004, 8.384, 0.858, 1.184);

        for (const edge of [2.019, 9.747]) {
            box(metal, pearl, s * edge, 5.547, 1.082, 0.521, 3.812, 1.094);
        }

        for (let i = 0; i < 5; i++) {
            const u = x + (i - 2) * 1.327;

            for (const y of [4.857, 6.029]) {
                box(metal, gray, u, y, 0.609, 0.706, 0.713, 0.152);
                box(builder.glass, 0x45_63_72, u, y, 0.711, 0.603, 0.609, 0.069);
                builder.level(118);

                for (let k = 0; k < 4; k++) {
                    box(
                        builder.matte,
                        [0xca_4e_4f, 0xde_c3_46, 0x55_a3_7d, 0x61_88_bb][(k + i) % 4],
                        u + (k % 2 ? 1 : -1) * 0.112,
                        y + (k < 2 ? 0.112 : -0.112),
                        0.776,
                        0.199,
                        0.195,
                        0.034,
                    );
                }

                builder.level();
            }
        }

        buildOfficeLights(builder, x, 0.708, 6, 1.027, 0.861, 1.934, white);

        for (const h of [2.994, 3.565]) {
            box(metal, 0xe7_48_2d, x, h, 0.964, 7.656, 0.052, 0.089);
        }

        if (s === 1) {
            buildChannelLetters(
                builder,
                'ЕРМОЛИНО',
                5.998,
                3.409,
                1.081,
                5.472,
                0.515,
                0xe2_1d_16,
                0xa7_32_1b,
                0.145,
            );
        } else {
            sign(0, x, 3.459, 1.123, 5.521, 0.654);
            sign(1, x, 5.436, 0.811, 4.027, 0.601);

            for (const a of [0, half]) {
                box(
                    builder.lamp,
                    builder.light(0x43_f5_55, 0.873),
                    -9.948,
                    3.748,
                    1.277,
                    1.258,
                    0.351,
                    0.373,
                    0,
                    0,
                    a,
                );
            }
        }

        // раскрывающиеся наружу створки на верхней ступени
        buildShowcaseBay(
            builder,
            s * 0.919,
            0.354,
            1.113,
            0.548,
            s === 1 ? 17 : 2,
            1,
            0,
            walnut,
            2.385,
        );

        buildEntryLights(builder, s * 0.939, 3.006, 0.991, 1.413, 1);
    }

    buildCladding(builder, 0, 0.22, 4.152, -0.357, 3.812, orange, 2.109, 1.362);
    box(metal, 0xde_da_cc, 0, 7.503, 0.924, 3.88, 0.791, 1.363);
    roundLight(builder, 0.522);

    for (let j = 0; j < 4; j++) {
        const r = 3.675 - j * 0.369;

        builder.drum(
            builder.granite,
            j % 2 ? 0xa4_62_47 : 0xac_6c_55,
            0,
            0.46 - j * 0.163,
            0.49,
            2.567 + j * 0.269,
            0.17,
            2.567 + j * 0.269,
            24,
            0,
            0.608,
        );

        box(builder.matte, 0x94_49_38, 0, 0.361 - j * 0.156, 0.238, r, 0.159, 0.776);
    }

    box(metal, 0xdf_da_d2, 0, 3.095, d - 0.571, 3.783, 0.197, 1.932);

    for (let i = 0; i < 12; i++) {
        box(metal, 0x5d_66_5f, (i - 5.5) * 1.561, 7.633, d + 0.043, 0.209, 0.204, 0.069);
    }

    const roof = 0x75_79_7c;

    for (const s of [-1, 1]) {
        builder.rod(metal, roof, [0, 8.474, 1.561], [s * w * 0.5, 7.821, 1.561], 0.116, 0.143);

        if (s === 1) {
            for (const z of [1.579, 0.102]) {
                builder.skin(builder.matte, 0xdf_da_ce, [
                    [
                        [-w * 0.5, 7.832, z],
                        [w * 0.5, 7.832, z],
                    ],
                    [
                        [-0.052, 8.495, z],
                        [0.052, 8.495, z],
                    ],
                ]);
            }
        }
    }
};

export const buildStrekalovaLab = (builder, building) => {
    const sign = buildStoreStrips(builder, 'str34', [
        ['АПТЕКА ВИТА', 'd64129', 'f4f2ee'],
        ['KDL   АНАЛИЗЫ', 'ebede8', '962c51'],
        'kdlOffice',
    ]);

    buildArcadeShell(builder, corners(building, builder.f), 7.832, pearl, (i, w) => {
        if (i === 1) {
            return vita(builder, w, sign);
        }

        for (const [a, end, tint] of [
            [-0.431, 3.467, orange],
            [3.467, 7.857, pearl],
        ]) {
            buildCladding(
                builder,
                0,
                0.129,
                w,
                a,
                end,
                tint,
                3.912,
                1.02,
                i === 2 ? 0xbb_ad_a5 : 0xbc_be_b7,
            );
        }

        if (i === 2) {
            buildOfficeLights(builder, 0.459, 0.229, 4, 4.388, 1.114, 1.641);
            buildShowcaseBay(builder, 2.792, 0.164, 2.52, 0.146, 2, 2, 0, white, 2.488);
            sign(2, 2.813, 3.027, 0.362, 3.237, 0.578);
            addAddressPlate(builder, 'Космонавта Стрекалова', '34', 5.953, 3.286, 0.29);
        }

        if (i === 3) {
            buildCargoDoor(builder, 2, 0.198, 3.551);
            buildOfficeLights(builder, -4.773, 0.201, 4, 1.084, 1.158, 1.512);

            for (let j = 0; j < 3; j++) {
                buildOfficeLights(builder, (j - 1) * 6.269, 0.204, 4, 4.714, 1.169, 1.827);
            }

            buildCondensers(builder, -8.178, 0.157, 3.665, 4);
        }

        if (i === 0) {
            buildAirConditioner(builder, -2.14, 3.779, 0.192);
        }
    });
};

const letterFlag = (builder, x, z, t) => {
    const {box, metal} = builder;
    box(metal, gray, x, 5.644, z, 0.051, 1.639, 0.052);

    for (let j = 0; j < 3; j++) {
        let color;

        if (t === 0) {
            color = [0xef_f4_f4, 0x1b_5b_af, 0xe0_2c_28][j];
        } else if (t === 1) {
            color = 0xc0_28_27;
        } else {
            color = j === 1 ? 0x65_a0_37 : 0xc6_22_24;
        }

        const y = 6.294 - j * 0.211;

        builder.skin(builder.matte, color, [
            [
                [x, y, z],
                [x + 0.352, y + 0.018, z + 0.211],
                [x + 0.804, y - 0.173, z + 0.129],
                [x + 1.062, y - 0.356, z + 0.307],
            ],
            [
                [x, y + 0.224, z],
                [x + 0.352, y + 0.24, z + 0.211],
                [x + 0.804, y + 0.051, z + 0.129],
                [x + 1.062, y - 0.132, z + 0.307],
            ],
        ]);
    }
};

const repairArch = (builder, sign) => {
    builder.pose(-8.183, 0, -10.984, half, () => {
        for (const s of [-1, 1]) {
            builder.box(builder.metal, navy, s * 3.47, 2.347, 0, 0.197, 5.137, 0.25);
        }

        sign(2, 0.021, 4.81, 0.121, 7.301, 1.102, 0.213);

        for (let i = 0; i < 3; i++) {
            letterFlag(builder, -2.574 + i * 2.114, -0.148, i);
        }

        builder.box(builder.metal, navy, 5.806, 3.971, 0, 4.521, 2.381, 0.279);
        builder.box(builder.metal, 0x75_92_ba, 5.816, 1.323, 0, 4.518, 2.895, 0.198);

        for (let j = 0; j < 12; j++) {
            builder.box(builder.metal, navy, 3.593 + j * 0.394, 1.365, 0.126, 0.041, 2.792, 0.036);
        }
    });
};

export const buildStrekalovaBakery = (builder, building) => {
    const sign = buildStoreStrips(builder, 'str40', [
        ['ПЕКАРНЯ   Кондитерская', '24252b', 'efe9df', '', 'italic 700 89px Georgia'],
        ['КОРОЛЁВСКОЕ', 'f1f0e2', 'd8352b', 'ШВЕЙНОЕ ПРОИЗВОДСТВО'],
        ['Автотехцентр     АВ', '2264ac', 'ffffff'],
    ]);

    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 6.87, alum, (i, w) => {
        for (const [y, h, tone] of [
            [-0.553, 4.429, 0xc0_c6_c8],
            [3.876, 1.891, navy],
            [5.767, 1.113, alum],
        ]) {
            buildCladding(builder, 0, 0.139, w, y, y + h, tone, 1.031, 0.714);
        }

        if (i === 3) {
            for (const s of [-1, 1]) {
                buildOfficeLights(builder, s * 4.426, 0.217, 3, 4.101, 1.038, 1.629, pearl);

                buildShopBay(builder, s * 4.224, 0.232, 3.219, 0.815, 1.698, {
                    n: 3,
                    id: 4,
                    frame: 0x38_3c_45,
                    sill: 0.124,
                    transom: 0,
                });

                buildOfficeLights(builder, s * 2.014, 0.264, 2, 7.224, 0.939, 1.203);
                const rise = 2.965;

                if (s === 1) {
                    for (const z of [0.138, 0.161]) {
                        builder.skin(builder.matte, alum, [
                            [
                                [-w * 0.5, 6.852, z],
                                [w * 0.5, 6.852, z],
                            ],
                            [
                                [-0.017, 6.852 + rise, z],
                                [0.017, 6.852 + rise, z],
                            ],
                        ]);
                    }
                }

                for (const z of [1, 2, 3, 4, 5, 6]) {
                    box(
                        metal,
                        0x93_96_98,
                        s * z,
                        6.862 + (7 - z) * 0.203,
                        0.179,
                        0.018,
                        (7 - z) * 0.395,
                        0.024,
                    );
                }
            }

            buildShowcaseBay(builder, 0, 0.248, 2.941, 0.108, 4, 3, 1, coal, 2.749);
            box(metal, coal, 0, 2.867, 0.744, 3.189, 0.109, 1.198);
            sign(0, 0, 3.474, 0.369, 6.699, 0.812);
            sign(1, 0, 4.789, 0.365, 5.627, 1.352);

            for (const s of [-1, 1]) {
                const x = s * 1.826;
                builder.rod(metal, coal, [x, 3.278, 0.532], [x, 3.278, 1.397], 0.063);

                builder.pose(x, 2.686, 1.249, half, () => {
                    builder.pose(
                        0,
                        0,
                        0,
                        0,
                        () => builder.drum(metal, pearl, 0, 0, 0, 0.536, 0.079, 0.536, 24),
                        1,
                        half,
                    );

                    for (const k of [-1, 1]) {
                        builder.panel(
                            builder.letters('ХЛЕБ'),
                            coal,
                            0,
                            0,
                            0.051 * k,
                            0.773,
                            0.173,
                            k < 0 ? PI : 0,
                        );
                    }
                });

                box(metal, 0x6a_62_75, s * 5.339, 0.252, 0.625, 1.082, 0.639, 0.648);

                for (let k = 0; k < 3; k++) {
                    builder.orb(
                        builder.matte,
                        0xaa_49_79,
                        s * 5.339 + (k - 1) * 0.304,
                        0.655,
                        0.625,
                        0.234,
                        0.183,
                        0.309,
                    );
                }
            }

            addAddressPlate(builder, 'Космонавта Стрекалова', '40', -6.232, 3.611, 0.257);
        }

        if (i === 4 || i === 1) {
            if (w > 12.11) {
                for (let j = 0; j < 3; j++) {
                    buildOfficeLights(builder, (j - 1) * 4.522, 0.217, 3, 4.017, 1.023, 1.618);
                }
            }

            buildAirConditioner(builder, -0.464, 3.223, 0.235);
        }
    });

    buildGabledRoof(builder, 16.477, 14.921, 6.856, 9.886, 0x28_42_77, 0x26_4f_8e);
    repairArch(builder, sign);
};

const apronRoof = (builder, w) => {
    const tint = 0x51_41_38;
    builder.box(builder.metal, tint, 0, 3.486, 0.577, w + 0.28, 1.367, 0.184, 0, 0.413);
    builder.level(157);

    for (let i = 0; i < 33; i++) {
        builder.box(
            builder.metal,
            0x4f_42_3b,
            w * ((i + 0.5) / 33 - 0.5),
            3.523,
            0.738,
            0.035,
            1.358,
            0.028,
            0,
            0.412,
        );
    }

    builder.level();
    builder.box(builder.metal, 0x50_44_3e, 0, 2.833, 0.843, w + 0.276, 0.133, 0.178);
};

export const buildStrekalovaRetailOutlet = (builder, building) => {
    const tools = building.id === 2493;

    const sign = buildStoreStrips(builder, 'str38', [
        ['ИНСТРУМЕНТ', 'efeeea', '295979', 'ЭЛЕКТРО  ·  КРЕПЁЖ  ·  КРАСКИ'],
        ['МАСТЕРСКАЯ', '653d39', 'efe3dd'],
    ]);

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        4.013,
        tools ? 0xcd_87_67 : 0x98_51_39,
        (i, w) => {
            buildElevation(builder, {
                w,
                z: 0.033,
                h: 3.573,
                n: 1,
                base: -0.328,
                width: 0,
                color: tools ? 0xd2_85_64 : 0x9d_54_39,
                tile: tools ? wallFinish.render : wallFinish.brick,
            });

            apronRoof(builder, w);

            if (i === 1 || (!tools && i === 0)) {
                const x = -w * 0.236;
                buildOfficeLights(builder, 0.118, 0.165, 3, 0.532, 1.031, 2.212, pearl);

                if (!tools) {
                    lattice(builder, 0.118, 1.589, 0.397, 3.348, 2.344, slate);
                }

                if (tools) {
                    sign(0, -0.045, 1.542, 0.451, 2.572, 1.327);
                }

                buildShowcaseBay(
                    builder,
                    x,
                    0.182,
                    1.302,
                    0.069,
                    tools ? 14 : 10,
                    1,
                    0,
                    walnut,
                    2.391,
                );

                builder.box(builder.metal, walnut, x, 2.564, 0.558, 2.018, 0.154, 1.021);

                if (!tools) {
                    sign(1, x, 2.758, 0.967, 2.653, 0.371);
                }

                for (const f of [x - 1.153, x + 1.153]) {
                    builder.box(builder.metal, gray, f, 1.247, 0.904, 0.071, 2.73, 0.073);
                }
            } else if (w > 9.651) {
                for (let j = 0; j < (w > 13.83 ? 3 : 2); j++) {
                    const x = j * 4.973 + 0.672 - w * 0.35;
                    buildOfficeLights(builder, x, 0.123, 2, 1.219, 1.042, 1.446);
                    lattice(builder, x, 1.936, 0.361, 2.243, 1.491, 0x39_3e_42);
                }
            }
        },
    );
};
