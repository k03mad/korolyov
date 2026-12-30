import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
    buildEntrance,
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
} from '../../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildAirConditioner,
    buildEntryLights,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x9b_61_4e,
    sand = 0xcf_ac_92,
    stone = 0xaf_96_81;

const bone = 0xec_e7_da;
const roof = 0x36_40_58;
const lead = 0x5b_5e_63;
const iron = 0x32_3d_49;
const marble = 0xaf_a5_9b;

const both = [-1, 1],
    h = 2.847;

const top = 0.521 + h * 14;

// торцы смотрят на проспект, подъезды обоих соседних домов видны из одного двора
const slab = (builder, building, w, d) => {
    const {box, metal, matte} = builder;
    const tinted = building.id === 5221 || building.id === 5212;
    const plain = building.id === 5216 || building.id === 5211 || building.id === 108;
    let color;

    if (tinted) {
        color = 0xc2_97_81;
    } else {
        color = plain ? 0xc7_a4_8a : 0xc2_a2_8f;
    }

    let red;

    if (tinted) {
        red = 0xa4_62_59;
    } else {
        red = plain ? 0xb7_8a_76 : 0x9c_5e_50;
    }

    const sections = plain ? 5 : 4;
    const section = w / sections;
    box(matte, color, 0, top * 0.5 - 0.419, 0, w - 0.017, top + 0.806, d - 0.033);

    for (const s of both) {
        builder.pose(s * w * 0.5, 0, 0, -s * half, () => {
            const band = plain ? 0 : 4.196;

            buildElevation(builder, {
                w: d,
                z: 0.023,
                base: 0.521,
                h,
                rows: 14,
                n: 1,
                width: 0,
                tile: wallFinish.rib,
                kind: wallStyle.grout,
                color: plain ? color : sand,
                seed: building.seed,
            });

            if (band) {
                buildElevation(builder, {
                    w: band,
                    x: 0,
                    z: 0.058,
                    base: 0.521,
                    h,
                    rows: 14,
                    n: 1,
                    width: 1.034,
                    height: 1.321,
                    tile: wallFinish.rib,
                    kind: wallStyle.grout,
                    color: red,
                    seed: building.seed * 0.315,
                });
            }

            box(matte, 0x89_75_66, 0, 0.022, 0.021, d, 1.229, 0.136);

            for (const q of [-1, 1]) {
                box(matte, 0xa7_81_68, q * (d * 0.5 - 0.146), top * 0.5, 0.07, 0.217, top, 0.061);
            }

            addAddressPlate(
                builder,
                'Космонавтов',
                building.number,
                plain ? 0 : -d * 0.31,
                plain ? 7.584 : 4.171,
                0.134,
            );
        });

        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const entry = s === (building.id === 5211 || building.id === 5221 ? -1 : 1);
            box(matte, 0x89_75_66, 0, 0.035, 0.092, w, 1.202, 0.21);

            for (let j = 0; j < sections; j++) {
                const start = (j - sections * 0.5) * section;
                const large = entry && j === 0;
                const col = entry && plain && j % 2 ? stone : color;
                const shade = plain ? 0xba_a9_9a : red;
                const pitch = section / 7;

                const rows = (pos, n, kind, glaze = 0, width = 1.542) => {
                    const stack = start + (pos + n * 0.5) * pitch;
                    const seed = building.seed * 23 + j * 41 + s * 5 + pos;
                    const gap = n * pitch;
                    const stairs = kind === 2;
                    const first = glaze > 0 ? glaze : 14;
                    let tint;

                    if (kind === 1) {
                        tint = red;
                    } else {
                        tint = stairs ? shade : col;
                    }

                    const tile = plain ? wallFinish.rib : wallFinish.tile;

                    buildElevation(builder, {
                        w: gap,
                        x: stack,
                        z: 0.032,
                        base: 0.521,
                        h,
                        rows: first,
                        n: stairs ? 1 : n,
                        width,
                        height: stairs ? 1.193 : 1.512,
                        tile,
                        kind: stairs ? wallStyle.stairs : wallStyle.grout,
                        color: tint,
                        seed,
                    });

                    if (glaze > 0) {
                        const depth = plain ? 0.874 : 1.031;

                        buildBalconies(builder, {
                            x: stack,
                            z: 0.041,
                            base: 0.521 + glaze * h,
                            h,
                            w: gap - 0.081,
                            n: n * 2,
                            rows: 14 - glaze,
                            depth,
                            kind: wallStyle.loggia,
                            tile: wallFinish.rib,
                            color: plain ? 0xc2_b2_a1 : 0xb9_95_80,
                            seed,
                        });

                        for (const q of both) {
                            box(
                                matte,
                                shade,
                                stack + (gap * 0.5 - 0.073) * q,
                                (top + 0.521 + glaze * h) * 0.5,
                                depth * 0.5,
                                0.11,
                                (14 - glaze) * h + 0.077,
                                depth + 0.2,
                            );
                        }
                    } else if (!stairs) {
                        const count = plain ? 2 : 1;

                        for (let i = 0; i < count; i++) {
                            buildCondenser(
                                builder,
                                stack - gap * 0.5 + 0.52,
                                0.124 + h * (2 + ((j * 7 + pos * 9 + i * 3) % 11)),
                                0.099,
                                1,
                            );
                        }
                    }

                    if (stairs) {
                        buildEntrance(builder, stack, 0.065, 0.037, {
                            color: tint,
                            door: 0x57_59_5b,
                            index: 1 + j,
                        });

                        buildRainPipe(builder, stack + gap * 0.5 - 0.193, top, 0.146);
                    }
                };

                if (entry) {
                    rows(0, 2, 0, j % 2 ? 2 : 1);
                    rows(2, 1, 1);
                    rows(3, 1, 2, 0, large ? 1.223 : 1.049);
                    rows(4, 1, 1);
                    rows(5, 2, 0, j % 3 ? 2 : 1);
                } else {
                    rows(0, 1, 0, 0, 1.954);
                    rows(1, 1, 0, 0, 1.109);
                    rows(2, 1, 0);
                    rows(3, 1, 1, 1);
                    rows(4, 1, 0);
                    rows(5, 1, 0, 0, 1.152);
                    rows(6, 1, 0, 0, 1.922);
                }

                box(metal, 0x95_79_62, start + 0.057, top * 0.5, 0.084, 0.085, top, 0.071);
            }
        });
    }

    buildTowerRoof(builder, w, d, top, building.seed);
};

const hipRoof = (builder, outline, at, lift, tint = roof) => {
    const {box, metal, skin, rod} = builder;
    const surf = tint;
    const fan = (k, fanHeight) => outline.map(([x, z]) => [x * k, fanHeight, z * k]);
    const low = fan(1.043, at);
    const high = fan(0.682, at + lift);

    skin(metal, surf, [
        [...low, low[0]],
        [...high, high[0]],
    ]);

    buildGlassRoof(
        builder,
        high.map(([x, , z]) => [x, z]),
        at + lift + 0.043,
        0.092,
        tint,
        surf,
    );

    for (let i = 0; i < low.length; i++) {
        const [x, y, z] = low[i],
            [u, , v] = low[(i + 1) % low.length];

        rod(metal, lead, low[i], high[i], 0.105, 0.09);

        box(
            metal,
            tint,
            (x + u) * 0.5,
            y - 0.026,
            (v + z) * 0.5,
            Math.hypot(u - x, v - z) + 0.114,
            0.176,
            0.141,
            Math.atan2(v - z, u - x),
        );
    }
};

const blueDormer = (builder, z, y, w) => {
    const {box, metal, matte} = builder;

    const l = w * 0.5;
    const blueDormerTop = w * 0.381;

    const points = [
        [-l, y, z],
        [0, y + blueDormerTop, z],
        [l, y, z],
    ];

    builder.skin(matte, 0x2d_55_85, [
        [
            [-l, y, z],
            [0, y, z],
            [l, y, z],
        ],
        points,
    ]);

    builder.line(metal, iron, points, 0.174, 0.198);
    box(metal, iron, 0, y + blueDormerTop * 0.5, z + 0.021, 0.107, blueDormerTop, 0.129);

    for (const s of both) {
        const fg = [s * l, y, z];
        const back = [0, y + blueDormerTop, z - 2.95];

        builder.skin(metal, roof, [
            [fg, points[1]],
            [[s * l * 0.386, y + 0.49, z - 2.21], back],
        ]);
    }
};

// три павильона в торцах домов 31, 35 и 39 с разными скатами и входами
export const buildKosmonavtovRainbowShop = (builder, building) => {
    const {box, metal, matte} = builder;
    const loop = corners(building, builder.f);

    const sign = buildStoreStrips(builder, 'raduga31', [
        'smile',
        'capitalDrug',
        ['Столички', 'efede6', 'ab2449', '', 'italic bold 102px Georgia'],
    ]);

    buildArcadeShell(builder, loop, 3.682, brown, (i, w) => {
        if (i === 5 || i === 0 || i === 4) {
            if (i === 5) {
                return;
            }

            const left = i === 4;

            buildShowcaseBay(
                builder,
                0,
                0.063,
                w - 0.893,
                0.178,
                left ? 6 : 2,
                7,
                left ? 3 : 2,
                bone,
                2.77,
                2,
            );

            box(metal, 0xdd_df_e2, 0, 3.29, 0.571, w - 0.12, 0.534, 1.277);
            sign(left ? 0 : 1, 0, 3.315, 1.258, 4.627, 0.753);
            buildEntryLights(builder, 0, 2.989, 0.947, w * 0.7);
            buildStoop(builder, 0, 0, 4, 0.159, 1);
        } else {
            const k = w * 0.5 - 1.153;

            for (const s of both) {
                buildShowcaseBay(
                    builder,
                    s * (w * 0.25 + 0.153),
                    0.064,
                    k,
                    0.537,
                    i === 3 || (i === 2 && s < 0) ? 6 : 2,
                    3,
                    -1,
                    bone,
                    2.479,
                );
            }

            if (i === 2) {
                for (const [x, y] of [
                    [-0.433, 1.639],
                    [-0.424, 2.262],
                    [0.514, 2.069],
                ]) {
                    buildAirConditioner(builder, x, y, 0.177);
                }

                for (const q of both) {
                    box(metal, iron, q * 3.761, 4.751, -0.487, 0.068, 1.155, 0.076);
                }

                for (const y of [4.625, 5.036]) {
                    box(metal, iron, 0, y, -0.485, 10.965, 0.083, 0.086);
                }

                builder.level(320);

                for (let j = 0; j < 7; j++) {
                    box(
                        metal,
                        [
                            0xde_39_43, 0xff_88_2f, 0xf0_cd_31, 0x69_be_38, 0x3f_91_e1, 0x62_49_bb,
                            0xb4_38_c2,
                        ][j],
                        -5.069 + j * 0.77,
                        4.747,
                        -0.31,
                        0.691,
                        0.156,
                        0.114,
                    );
                }

                builder.level();

                buildChannelLetters(
                    builder,
                    'УЛЫБКА РАДУГИ',
                    -2.749,
                    5.206,
                    -0.313,
                    5.374,
                    0.565,
                    0xea_24_47,
                    0x6e_24_32,
                    0.109,
                );

                buildChannelLetters(
                    builder,
                    'АПТЕКА',
                    1.366,
                    5.201,
                    -0.311,
                    2.417,
                    0.486,
                    0x00_a3_61,
                    0x25_3d_35,
                    0.109,
                );

                sign(2, 4.088, 5.163, -0.213, 2.885, 0.661);
            }
        }
    });

    hipRoof(builder, loop, 3.696, 1.321);
    box(matte, brown, 0, 5.081, -0.88, 12.235, 1.402, 9.575);

    hipRoof(
        builder,
        [
            [6.611, 4.501],
            [-6.611, 4.501],
            [-6.611, -6.381],
            [6.611, -6.381],
        ],
        5.766,
        1.306,
    );

    blueDormer(builder, 4.086, 5.804, 3.989);

    for (const s of both) {
        builder.pose(0, 0, 0, s * half, () => blueDormer(builder, 6.697, 5.852, 3.683));
    }
};

export const buildKosmonavtovTwinKiosk = builder => {
    const loop = [
        [4.82, -6.928],
        [4.8, -1.215],
        [8.298, 2.135],
        [1.637, 9.24],
        [-1.481, 9.27],
        [-8.353, 2.64],
        [-4.04, -2.14],
        [-4.04, -6.923],
    ];

    buildArcadeShell(builder, loop, 3.803, marble, (i, w) => {
        if (i === 7) {
            return;
        }

        if (i === 3) {
            builder.box(builder.metal, 0x47_3d_47, 0, 1.742, 0.028, w + 0.12, 3.693, 0.242);
            buildShowcaseBay(builder, 0, 0.183, 2.304, 0.089, 6, 2, 0, bone, 2.944, 2);
        } else if (i === 2 || i === 4) {
            builder.box(builder.metal, 0xd4_d8_da, 0, 1.934, 0.095, w - 0.11, 3.817, 0.231);

            buildShowcaseBay(
                builder,
                (i === 4 ? 1 : -1) * w * 0.243,
                0.241,
                3.985,
                0.424,
                6,
                4,
                -1,
                bone,
                2.511,
            );

            buildCargoDoor(
                builder,
                (i === 4 ? -1 : 1) * w * 0.235,
                0.18,
                4.07,
                0.008,
                2.882,
                0xd1_d1_cd,
                false,
            );
        }

        builder.box(
            builder.metal,
            i === 3 ? 0x4f_47_50 : 0xc8_cb_cc,
            0,
            3.64,
            0.225,
            w + 0.153,
            0.886,
            0.746,
        );
    });

    hipRoof(builder, loop, 4.047, 0.756, lead);
    blueDormer(builder, 9.371, 4.116, 3.796);
};

const flowers = builder => {
    const loop = [
        [8.441, -8.156],
        [8.475, 5.513],
        [5.804, 8.209],
        [-5.999, 8.233],
        [-8.437, 5.848],
        [-8.361, -8.205],
    ];

    const {metal, box} = builder;
    const pink = 0xd7_29_72;

    buildArcadeShell(builder, loop, 3.884, 0xde_c9_9d, (i, w) => {
        if (i === 5) {
            return;
        }

        if (i === 2 || i === 4) {
            const front = i === 2;
            const breadth = w - (front ? 1.574 : 5.82);

            buildShowcaseBay(
                builder,
                front ? 0 : 2.331,
                0.069,
                breadth,
                0.277,
                15,
                front ? 9 : 7,
                -1,
                bone,
                2.78,
            );

            if (front) {
                buildChannelLetters(
                    builder,
                    'ЦВЕТЫ ПОДАРКИ',
                    -0.855,
                    3.419,
                    0.202,
                    7.939,
                    0.553,
                    pink,
                    0x81_2d_5b,
                    0.102,
                );

                buildShowcase(builder, 15, -2.873, 1.524, 0.299, 1.373, 1.806);
            }
        } else if (i === 3) {
            buildShowcaseBay(builder, 0, 0.097, 3.119, 0.09, 15, 3, 1, bone, 2.972);

            buildChannelLetters(
                builder,
                'ЦВЕТЫ',
                0,
                3.448,
                0.236,
                2.69,
                0.448,
                pink,
                0x81_2d_5b,
                0.097,
            );

            buildStoop(builder, 0, 0, 3.308, 0.115, 1);
            builder.level(103);

            for (const s of both) {
                for (let k = 0; k < 4; k++) {
                    const x = s * 1.287;
                    const v = 0.379 + 0.228 * k;
                    builder.drum(metal, 0x80_80_76, x, 0.227, v, 0.083, 0.423, 0.127, 9);

                    for (let j = 0; j < 3; j++) {
                        builder.orb(
                            builder.matte,
                            [0xfe_66_73, 0xf5_c0_3e, 0xff_e6_e3][j],
                            x + (j - 1) * 0.076,
                            0.495 + 0.071 * (j % 2),
                            v,
                            0.083,
                            0.119,
                            0.1,
                        );
                    }
                }
            }

            builder.level();
        } else if (i === 0) {
            buildShowcaseBay(builder, 0.262, 0.074, 2.283, 0.078, 15, 2, 0, bone, 2.616);
            box(metal, iron, 0, 2.94, 0.681, 2.953, 0.114, 1.473, -0.024);
        }
    });

    hipRoof(builder, loop, 3.897, 1.037);
    box(metal, roof, 0, 5.024, 0, 6.391, 0.893, 6.39);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * half, () => blueDormer(builder, 3.24, 5.072, 5.386));
    }
};

export const buildKosmonavtovSlab = (builder, building) => {
    if (building.id === 108) {
        builder.pose(-8.989, 0, -0.771, 0, () => slab(builder, building, 105.384, 12.643));
        builder.pose(53.393, 0, -0.073, -half, () => flowers(builder));
    } else {
        slab(builder, building, building.w, building.l);
    }
};

export const buildKosmonavtovServiceUnit = (builder, building) => {
    const {box} = builder;
    const depth = building.l;
    const span = building.w;
    const mid = span * 0.5;
    const red = building.id === 5207;
    const innerHeight = red ? 4.637 : 4.893;

    box(
        builder.matte,
        red ? 0xe2_d1_bd : 0xc6_b5_a0,
        0,
        innerHeight * 0.5 - 0.331,
        0,
        span,
        innerHeight + 0.662,
        depth,
    );

    box(builder.metal, lead, 0, innerHeight, 0, span + 0.481, 0.264, depth + 0.498);

    for (const s of both) {
        builder.pose(0, 0, s * depth * 0.5, s > 0 ? 0 : PI, () => {
            if (s > 0 === red) {
                buildOfficeLights(
                    builder,
                    0,
                    0.089,
                    Math.round((span - 8.17) / 2.381),
                    1.937,
                    2.381,
                    1.797,
                );

                for (const q of both) {
                    buildCargoDoor(
                        builder,
                        (mid - 2.073) * q,
                        0.027,
                        2.839,
                        0.038,
                        3.018,
                        red ? 0x81_50_42 : 0x59_70_7c,
                    );
                }
            }
        });

        builder.pose(s * mid, 0, 0, -s * half, () =>
            buildCargoDoor(builder, 0, 0.032, 3.642, 0.044, 3.29, 0x76_7d_80),
        );
    }

    buildRooftopEquipment(builder, span, depth, innerHeight, 2);
};
