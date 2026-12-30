import {
    buildPlinth,
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildGuletskayaEaves} from '../../buildings/facades/guletskaya-facades.js';

import {buildMainPostOffice} from './main-post-office.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xf2_ee_e3;
const blue = 0x51_67_7b;
const steel = 0xa7_a8_a2;
const coal = 0x42_3e_3e;
const wine = 0x85_45_38;

const coveredDoor = (builder, x, z, w, hood = wine, door = 0x60_4e_46) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, 0, () => {
        box(matte, 0x64_59_55, 0, 1.621, 0.082, w * 0.736, 2.546, 0.159);
        box(metal, door, 0, 1.489, 0.174, w * 0.651, 2.455, 0.1);
        box(metal, steel, -w * 0.22, 1.566, 0.268, 0.044, 0.318, 0.068);
        box(metal, steel, 0, 1.494, 0.226, 0.025, 2.354, 0.034);

        for (let j = 0; j < 3; j++) {
            box(
                builder.granite,
                0xbf_b8_ab,
                0,
                0.261 - 0.149 * j,
                0.427 + j * 0.156,
                w + 0.061 * j,
                0.182,
                0.871 + 0.329 * j,
            );
        }

        arch(builder, 0, 2.739, 1.611, w * 0.51, 1.483, {
            rise: 0.724,
            fill: 0,
            rim: coal,
            width: 0.046,
            top: hood,
            flashing: 0.077,
            steps: 13,
        });

        for (const s of sides) {
            box(metal, coal, w * 0.506 * s, 2.726, 0.831, 0.051, 0.056, 1.663);
            builder.rod(metal, coal, [0, 2.702, 1.61], [w * 0.32 * s, 3.298, 1.61], 0.035);
        }

        box(metal, coal, 0, 2.717, 1.612, w + 0.13, 0.066, 0.059);
        box(builder.lamp, builder.light(0xff_ed_c4), 0, 2.653, 0.611, 0.593, 0.073, 0.104);
    });
};

const institute = (builder, building) => {
    const {w} = building,
        d = building.l,
        top = 8.387;

    const {box, pose, metal, matte} = builder;

    const word = buildStoreStrips(builder, 'kalinina-14', [
        ['ИНЖИНИРИУМ', '244171', 'ffffff', 'МГТУ имени Н. Э. Баумана'],
        ['Моя Вселенная', '874672', 'ffffff'],
    ]);

    box(builder.concrete, 0xa4_99_82, 0, 3.514, 0, w - 0.231, 8.571, d - 0.237);

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, i * PI * 0.5, () => {
            const W = i % 2 ? d : w;
            const D = i % 2 ? w : d;

            pose(0, 0, D * 0.5, 0, () => {
                const n = i % 2 ? 4 : 11;
                buildPlinth(builder, W, 0.024, 0.793, -0.781, wine);

                buildElevation(builder, {
                    w: W,
                    n,
                    base: 0.78,
                    h: 3.58,
                    rows: 2,
                    color: 0xbc_ae_94,
                    kind: wallStyle.flat,
                    width: i % 2 ? 1.587 : 2.328,
                    height: 2.089,
                    tile: wallFinish.silicate,
                    seed: building.seed + i * 0.217,
                });

                buildElevation(builder, {
                    w: W,
                    z: 0.03,
                    base: 7.94,
                    h: 0.446,
                    color: 0xb5_ab_96,
                    width: 0,
                    tile: wallFinish.silicate,
                });

                box(metal, 0x82_69_5d, 0, 8.387, 0.07, W + 0.461, 0.16, 0.369);

                if (i % 2) {
                    return;
                }

                for (const s of sides) {
                    buildRainPipe(builder, s * (w * 0.5 - 0.246), top, 0.193);
                }

                for (const u of [-17.714, -7.334, 6.238]) {
                    buildCondenser(builder, u, 4.572, 0.043);
                }

                if (i) {
                    return;
                }

                box(matte, 0xab_9d_85, 2.012, 4.442, 0.151, 5.181, 7.271, 0.528);

                buildGlassRibbon(
                    builder,
                    [
                        [-0.064, 0.459],
                        [4.118, 0.459],
                    ],
                    3.823,
                    7.367,
                    {n: 5, rows: 2, seed: 0.731, unit: 4, tint: 0xb2_bd_ba},
                );

                buildShopBay(builder, 1.934, 0.456, 3.726, 0.409, 2.794, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    frame: pale,
                    transom: 2.028,
                    sill: 0,
                    id: 1,
                });

                box(metal, blue, 1.956, 3.252, 1.153, 4.696, 0.113, 2.253);

                for (let j = 0; j < 3; j++) {
                    box(
                        builder.concrete,
                        0xab_a9_a4,
                        1.944,
                        0.281 - 0.168 * j,
                        0.933 + j * 0.173,
                        4.149,
                        0.182,
                        1.158 + j * 0.369,
                    );
                }

                word(0, 2.035, 3.664, 0.486, 4.074, 0.574);
                coveredDoor(builder, 12.133, 0.063, 2.365, 0x89_54_46, 0x64_56_52);
                word(1, 12.153, 3.894, 0.146, 3.119, 0.533);
                addAddressPlate(builder, building.street, building.number, 18.973, 3.341, 0.208);
            });
        });
    }

    buildHippedRoof(builder, w, d, top + 0.018, {
        hip: 3.15,
        lift: 0.669,
        flues: 2,
        tint: 0x85_7a_70,
        guards: false,
    });
};

const angle = [
    [-33.05, -10.46],
    [-33.07, -4.7],
    [32.39, -4.25],
    [32.41, -10.01],
    [46.05, -9.95],
    [46.61, 10.46],
    [-46.54, 10.46],
    [-46.61, -10.02],
];

const oldHouse = (builder, building) => {
    const {box, metal, matte} = builder;
    const top = 16.463;
    const base = 0.687;
    const h = 3.092;

    const labels = buildStoreStrips(builder, 'oct-promenade', [
        ['ПРОФИ', '406376', 'ffffff'],
        ['Marmalade nails', '694856', 'ffe4cd'],
    ]);

    buildArcadeShell(builder, angle, top, 0xe2_dd_cf, (i, w, y) => {
        const front = i === 5;
        const back = i === 1;
        const aside = i === 4 || i === 6;
        let n;

        if (front) {
            n = 26;
        } else {
            n = aside ? 5 : Math.max(1, Math.round(w / 3.737));
        }

        const color = i === 6 ? 0xc1_b2_9d : 0xf2_ed_e2;
        buildPlinth(builder, w, 0.083, base, y - 0.72, 0x92_7c_6c);

        const panes = {
            w,
            n,
            h,
            width: w > 3 ? 1.421 : 0,
            height: 1.596,
            z: 0.081,
            kind: wallStyle.flat,
            tile: wallFinish.whiteBrick,
            seed: building.seed + i * 0.184,
        };

        buildElevation(builder, {...panes, base, rows: 2, color: 0xf0_f0_e9});
        buildElevation(builder, {...panes, base: base + h * 2, rows: 3, color});
        box(matte, 0xe9_e6_d9, 0, base + 2 * h, 0.14, w + 0.161, 0.194, 0.278);
        buildGuletskayaEaves(builder, w, top - 0.291, 0xe9_e7_db);

        if (aside) {
            if (i === 4) {
                addAddressPlate(builder, 'Калинина', '16/15', -w * 0.312, 3.902, 0.189);
            }

            if (i === 4) {
                for (let k = 0; k < 2; k++) {
                    box(
                        matte,
                        0xc2_83_55,
                        (0.53 - k * 0.87) * w * 0.447,
                        2.472,
                        0.125,
                        1.213,
                        1.717,
                        0.107,
                    );
                }
            }

            if (i === 6) {
                for (let j = 2; j < 5; j++) {
                    builder.pose(-0.047, base + h * j, 0.123, 0, () =>
                        buildLowRiseBalcony(builder, 2.876, h, 0, 0.69),
                    );
                }
            }
        }

        if (!front && !back) {
            return;
        }

        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.137), top, 0.204);
        }

        const ids = front ? [1, 5, 6, 9, 12, 16, 19, 20, 23] : [2, 6, 12, 15];

        for (const j of ids) {
            const x = w * ((j + 0.5) / n - 0.5);

            for (let k = 2; k < 5; k++) {
                builder.pose(x, base + h * k, 0.161, 0, () => {
                    const val = (j * 31 + k * 17) % 11;

                    let balconyType;

                    if (val === 0) {
                        balconyType = 1;
                    } else if (val < 4) {
                        balconyType = 0;
                    } else {
                        balconyType = val < 8 ? 3 : 2;
                    }

                    buildLowRiseBalcony(
                        builder,
                        2.74,
                        h,
                        balconyType,
                        0.029 + 0.087 * val,
                        j % 3 === 0,
                    );
                });
            }
        }

        if (back) {
            for (const u of [-26.792, -9.154, 8.486, 26.144]) {
                coveredDoor(builder, u, 0.107, 2.728, 0x8e_3f_36, 0x67_40_35);
            }

            return;
        }

        addAddressPlate(builder, 'Октябрьская', '15/16', 44.551, 3.773, 0.186);

        for (const [j, x] of [-32.857, 24.417].entries()) {
            buildShopBay(builder, x, 0.166, 2.582, 0.342, 2.589, {
                n: 2,
                id: 2,
                door: j,
                frame: pale,
                sill: 0,
                transom: 2.138,
            });

            for (let k = 0; k < 3; k++) {
                box(
                    builder.concrete,
                    0xbd_b6_a6,
                    x,
                    0.275 - 0.15 * k,
                    0.521 + 0.165 * k,
                    2.941,
                    0.174,
                    0.973 + 0.316 * k,
                );
            }

            box(metal, 0x8a_81_80, x, 3.047, 0.836, 3.495, 0.146, 1.752);
            labels(j, x, 3.498, 0.231, 3.154, 0.636);
        }

        for (const x of [-27.985, -15.278, 16.635, 33.928]) {
            buildCondenser(builder, x, 4.13, 0.207);
        }

        for (const x of [-40.647, -6.636, 11.213, 35.016]) {
            buildRainPipe(builder, x, top, 0.216);
        }
    });

    builder.pose(0, 0, 2.822, 0, () =>
        buildHippedRoof(builder, building.w, 15.269, top + 0.19, {
            hip: 6.173,
            lift: 1.934,
            flues: 6,
            guards: false,
            tint: 0x90_95_97,
            flue: 0xd9_d4_c3,
        }),
    );

    for (const x of [-39.746, 39.337]) {
        builder.pose(x, 0, -6.812, 0, () =>
            buildHippedRoof(builder, 13.368, 6.852, top + 0.185, {
                hip: 3.315,
                lift: 0.881,
                flues: 1,
                guards: false,
                tint: 0x90_95_97,
                flue: 0xd9_d4_c3,
            }),
        );
    }
};

const ochre = (builder, building) => {
    const {box, pose, metal} = builder;
    const h = 2.811;
    const base = 0.85;
    const {w} = building;
    const d = building.l;
    const high = base + 5 * h;

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, i * PI * 0.5, () => {
            const W = i % 2 ? d : w;
            const D = i % 2 ? w : d;

            pose(0, 0, D * 0.5, 0, () => {
                const n = i % 2 ? 2 : 20;
                buildPlinth(builder, W, 0, base, -0.724, 0x97_3b_34);

                buildElevation(builder, {
                    w: W,
                    n,
                    base,
                    h,
                    rows: 5,
                    tile: wallFinish.silicate,
                    color: 0xc2_a4_7e,
                    width: i % 2 ? 1.325 : 1.568,
                    height: 1.475,
                    seed: building.seed + i * 0.274,
                });

                buildElevation(builder, {
                    w: W,
                    base: high,
                    h: 0.631,
                    tile: wallFinish.silicate,
                    color: 0xab_a1_8a,
                    width: 0,
                });

                box(metal, 0xc4_bd_a9, 0, high + 0.334, 0.038, W + 0.323, 0.111, 0.118);
                box(metal, 0x97_49_30, 0, high + 0.208, 0.056, W + 0.152, 0.119, 0.127);

                if (i % 2) {
                    return;
                }

                for (let k = 0; k < n; k++) {
                    if (k % 5 !== 1 && k % 5 !== 3) {
                        continue;
                    }

                    const x = W * ((k + 0.5) / n - 0.5);

                    for (let r = 1; r < 5; r++) {
                        box(metal, 0xa3_6c_47, x, base + r * h + 0.773, 0.191, 2.431, 0.14, 0.42);
                        box(metal, coal, x, base + r * h + 0.936, 0.381, 2.411, 0.038, 0.049);
                        builder.level(152);

                        for (let j = -5; j <= 5; j++) {
                            box(
                                metal,
                                coal,
                                x + j * 0.214,
                                base + r * h + 0.859,
                                0.373,
                                0.027,
                                0.161,
                                0.031,
                            );
                        }

                        builder.level();
                    }
                }

                for (const s of sides) {
                    buildRainPipe(builder, s * w * 0.478, high, 0.158);
                }

                if (i === 2) {
                    for (const s of sides) {
                        const x = s * 15.128;
                        box(metal, wine, x, 1.196, 0.061, 1.874, 2.585, 0.182);
                        box(metal, coal, x, 2.523, 0.573, 2.64, 0.125, 1.173);

                        buildGlassRibbon(
                            builder,
                            [
                                [x - 0.786, 0.193],
                                [x + 0.786, 0.193],
                            ],
                            3.354,
                            14.249,
                            {
                                n: 2,
                                unit: 2,
                                rows: 4,
                                recess: 0.53,
                                lift: true,
                                tint: 0x99_78_61,
                                seed: 0.396,
                            },
                        );
                    }
                }
            });
        });
    }

    buildHippedRoof(builder, w, d, high + 0.647, {
        hip: 2.83,
        lift: 0.374,
        flues: 4,
        guards: false,
        tint: 0x70_59_52,
    });
};

export const registerPostOfficeBlock = block => {
    block(2422, buildMainPostOffice, 0, 1241);
    block(2394, institute, 0, 1026);
    block(2274, oldHouse, 0, 1179);
    block(2234, ochre, 0, 924);
};
