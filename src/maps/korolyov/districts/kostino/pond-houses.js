import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {gabled, roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const offWhite = 0xf7_f7_ef;
const lead = 0x5b_60_65;
const cream = 0xf0_e9_df;
const rose = 0x79_33_34;
const iron = 0x43_48_47;
const sides = [-1, 1];

const walks = (builder, w, d, top, fn) => {
    const {box, pose, concrete, matte} = builder;
    box(matte, 0xca_c9_bf, 0, top * 0.5, 0, w - 0.16, top - 0.026, d - 0.16);
    box(concrete, 0xa3_9c_94, 0, -0.074, 0, w + 0.082, 1.688, d + 0.091);

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, i * half, () => {
            const depth = i % 2 ? w * 0.5 : d * 0.5;
            pose(0, 0, depth, 0, () => fn(i, i % 2 ? d : w));
        });
    }
};

const casing = (builder, x, h, w, v, tint = offWhite) => {
    const {box, metal} = builder;

    for (const s of sides) {
        box(metal, tint, x + s * w * 0.5, h, 0.09, 0.133, v + 0.19, 0.144);
    }

    for (const s of sides) {
        box(metal, tint, x, h + v * 0.5 * s, 0.098, w + 0.243, 0.141, 0.174);
    }
};

const vicarage = (builder, building) => {
    const {box, metal, matte, level, glass, pose} = builder;

    walks(builder, building.w, building.l, 7.36, (i, w) => {
        box(matte, 0xb5_c0_ca, 0, 2.073, -0.02, w + 0.048, 3.407, 0.137);
        box(matte, 0xb0_be_c9, 0, 5.578, -0.03, w + 0.079, 3.477, 0.178);
        box(metal, 0xf5_f2_ea, 0, 3.737, 0.113, w + 0.283, 0.149, 0.408);
        const n = i % 2 ? 4 : 8;

        for (let j = 0; j < n; j++) {
            const x = (w * (j + 0.5)) / n - w * 0.5;
            box(glass, 0x59_67_73, x, 5.524, 0.093, 1.334, 1.816, 0.056);
            casing(builder, x, 5.569, 1.382, 1.968);
            box(metal, offWhite, x, 5.253, 0.137, 0.052, 1.448, 0.042);
            box(metal, offWhite, x, 6.021, 0.137, 1.346, 0.058, 0.044);

            if ((i % 2 && j === 1) || (!i && j === 3)) {
                continue;
            }

            box(glass, 0x39_45_50, x, 1.944, 0.086, 1.174, 1.326, 0.051);
            casing(builder, x, 1.944, 1.185, 1.326, 0xd4_d8_da);
            box(metal, 0xca_cd_d1, x, 1.943, 0.117, 0.048, 1.33, 0.056);
        }

        level(208);

        for (let u = -w * 0.5 + 0.047; u < w * 0.5; u += 0.136) {
            box(matte, 0x96_a6_b0, u, 5.583, 0.058, 0.011, 3.414, 0.021);
        }

        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.172), 7.375, 0.146);
        }

        level();
    });

    buildHippedRoof(builder, building.w, building.l, 7.283, {
        hip: 2.315,
        lift: 3.376,
        tint: 0x78_75_75,
        guards: false,
        flues: 1,
    });

    for (const s of sides) {
        pose(s * 11.168, 7.183, 0, -s * half, () => {
            builder.skin(matte, 0xb9_c2_ca, [
                [
                    [-4.774, 0, 0],
                    [4.774, 0, 0],
                ],
                [
                    [-1.433, 2.173, 0],
                    [1.433, 2.173, 0],
                ],
            ]);
        });
    }

    const x = -1.52;
    box(metal, 0x4d_46_43, x, 1.519, 5.137, 1.559, 2.399, 0.131);
    box(metal, lead, x, 3.271, 5.864, 2.318, 0.116, 1.881, 0, 0.135);

    for (let j = 0; j < 3; j++) {
        box(
            builder.granite,
            0xb9_af_9d,
            x,
            0.113 - 0.072 * j,
            5.436 + j * 0.464,
            2.483,
            0.626 - 0.131 * j,
            0.631,
        );
    }
};

const laundry = (builder, building) => {
    const {box, pose, metal, porcelain, panel, letters, rod} = builder;

    walks(builder, building.l, building.w, 7.37, (i, w) => {
        box(porcelain, cream, 0, 2.214, -0.036, w, 3.488, 0.144);
        box(porcelain, offWhite, 0, 4.117, -0.016, w + 0.336, 0.258, 0.361);
        box(porcelain, 0xe3_de_d3, 0, 4.301, -0.013, w + 0.24, 0.078, 0.304);

        buildElevation(builder, {
            w,
            n: 6,
            base: 4.191,
            h: 3.067,
            height: 1.524,
            width: 1.179,
            z: 0.014,
            color: cream,
            seed: building.seed + i * 0.131,
        });

        box(porcelain, offWhite, 0, 7.28, -0.028, w + 0.325, 0.214, 0.296);

        for (let j = 0; j < 6; j++) {
            if ((i === 1 && j <= 1) || (i === 0 && j === 4)) {
                continue;
            }

            const x = ((j - 2.5) * w) / 6;

            roundLight(builder, x, 0.053, 0.972, 2.188, 1.327, {
                rise: i === 1 && j < 3 ? 0.033 : 0.626,
                frame: 0x69_43_36,
                bar: 0.08,
                rails: 2,
                jamb: 0.106,
            });
        }

        if (i === 0 || i === 1) {
            const x = i === 0 ? -3.667 : 4.304;
            const y = i === 0 ? 6.908 : 3.709;
            const width = i === 0 ? 8.286 : 7.626;
            box(metal, rose, x, y, 0.164, width, 0.564, 0.113);

            panel(
                letters('Парикмахерская «У Фонтана»'),
                0xff_ed_db,
                x,
                y,
                0.228,
                width - 0.366,
                0.421,
            );

            if (i === 1) {
                box(metal, 0x5d_48_3b, -5.911, 1.785, 0.086, 2.593, 2.627, 0.27);
                box(metal, 0x30_34_31, -6.451, 1.864, 0.231, 1.035, 2.115, 0.091);
                box(metal, 0x68_59_52, -5.927, 3.844, 1.12, 4.075, 0.179, 2.374, 0, 0.057);

                for (const s of sides) {
                    box(metal, iron, -5.927 + s * 1.737, 2.061, 2.174, 0.099, 3.646, 0.097);
                }

                for (let j = 0; j < 4; j++) {
                    box(
                        builder.granite,
                        0xc5_c1_bd,
                        -5.915,
                        0.228 - j * 0.087,
                        0.884 + j * 0.571,
                        4.126,
                        0.396,
                        0.798,
                    );
                }

                addAddressPlate(builder, 'ул. Ильича', '7', 7.756, 3.029, 0.11);
            }
        }

        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.197), 7.324, 0.102);
        }
    });

    box(metal, iron, 4.197, 5.697, -8.792, 1.271, 2.609, 0.204);

    for (const s of sides) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            gabled(
                builder,
                0,
                7.289,
                building.w * 0.5,
                building.l,
                building.w * 0.501,
                3.235,
                cream,
                0x8e_8d_8a,
                lead,
                0.327,
            );

            box(metal, 0x6a_65_61, 0, 8.701, building.w * 0.5 + 0.081, 3.733, 1.633, 0.155);

            for (let j = 0; j < 6; j++) {
                box(
                    builder.glass,
                    0x61_5c_4c,
                    (j - 2.5) * 0.581,
                    8.67,
                    building.w * 0.5 + 0.172,
                    0.483,
                    1.341,
                    0.069,
                );
            }
        });
    }

    builder.drum(metal, iron, -4.132, 9.789, 0.648, 0.228, 4.461, 0.181, 10);
    builder.drum(metal, lead, -4.132, 12.068, 0.648, 0.381, 0.267, 0, 10);

    pose(4.321, 0, building.w * 0.5 + 0.199, 0, () => {
        box(metal, 0x5e_44_35, 0, 5.208, 0, 1.126, 2.277, 0.081);
        box(metal, iron, 0.475, 4.058, 0.703, 2.597, 0.146, 1.584);

        for (let j = 0; j < 21; j++) {
            box(
                metal,
                0x74_53_48,
                0.073 - j * 0.193,
                3.954 - j * 0.193,
                1.379,
                0.236,
                0.077,
                0.897,
            );
        }

        for (const z of [0.927, 1.833]) {
            rod(metal, iron, [0.091, 3.887, z], [-4.048, -0.139, z], 0.086);
            rod(metal, iron, [0.091, 4.83, z], [-4.046, 0.809, z], 0.074);

            for (let j = 0; j < 11; j++) {
                box(metal, iron, 0.072 - j * 0.387, 4.347 - j * 0.387, z, 0.04, 0.983, 0.048);
            }
        }
    });
};

const limeHouse = (builder, building) => {
    const {box, metal, matte} = builder;

    walks(builder, building.w, building.l, 10.81, (i, w) => {
        box(matte, 0xb5_cb_a0, 0, 0.568, -0.024, w, 0.653, 0.139);

        buildElevation(builder, {
            w,
            n: i % 2 ? 5 : 6,
            base: 0.602,
            h: 3.343,
            rows: 3,
            z: 0.063,
            color: 0xbb_d8_a5,
            width: 1.411,
            height: 1.859,
            seed: 0.382 + i * 0.111,
        });

        for (const h of [3.936, 7.293, 10.64]) {
            box(matte, 0xa0_bc_95, 0, h, 0.067, w + 0.126, 0.159, 0.219);
        }

        box(metal, 0xec_e7_dd, 0, 10.801, 0.094, w + 0.234, 0.174, 0.26);

        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.312), 10.684, 0.156);
        }
    });

    buildHippedRoof(builder, building.w, building.l, 10.782, {
        hip: 5.27,
        lift: 2.312,
        tint: 0x6e_75_6a,
        flues: 1,
    });

    box(matte, 0x55_6c_54, 0, 1.728, building.l * 0.5 + 0.156, 2.429, 2.806, 0.211);
    box(metal, iron, 0, 1.637, building.l * 0.5 + 0.296, 1.516, 2.589, 0.095);

    gabled(
        builder,
        0,
        3.134,
        building.l * 0.5 + 1.709,
        2.688,
        1.694,
        0.646,
        0xa6_c3_95,
        0x33_57_41,
    );

    for (const s of sides) {
        box(metal, 0x44_49_42, s * 1.271, 1.605, building.l * 0.5 + 1.585, 0.115, 3.416, 0.11);
    }
};

const club = (builder, building) => {
    const {box, matte, metal} = builder;

    const loop = [
        [-27.72, -10.578],
        [-6.345, -10.707],
        [-6.48, -13.305],
        [-2.949, -13.123],
        [-2.56, -11.05],
        [7.49, -12.06],
        [12.197, -11.081],
        [16.931, -8.698],
        [27.09, -9.619],
        [27.432, -3.625],
        [25.277, -3.028],
        [27.72, 0.666],
        [27.465, 4.505],
        [25.201, 8.325],
        [21.506, 10.768],
        [8.587, 11.135],
        [8.343, 8.446],
        [0.005, 8.398],
        [0.148, 13.305],
        [-27.565, 13.305],
    ];

    const wall = 0x79_9a_98;

    buildArcadeShell(builder, loop, 8.208, wall, (i, w) => {
        box(matte, 0x71_77_77, 0, 0.612, 0.059, w, 1.344, 0.296);

        if (w > 2.95) {
            buildElevation(builder, {
                w,
                z: 0.042,
                base: 4.212,
                h: 3.197,
                n: Math.max(1, Math.round(w / 3.411)),
                height: 1.683,
                width: 1.637,
                seed: building.seed + i * 0.17,
                color: wall,
            });

            const n = Math.max(2, Math.round(w / 1.472));
            const door = i === 2 || i === 8 || i === 18;

            buildShopBay(builder, 0, 0.117, w - 0.391, door ? 0.209 : 1.321, door ? 3.274 : 2.158, {
                n,
                id: i % 3,
                transom: door ? 2.54 : 1.284,
                door: door ? 0 : -1,
                depth: 2.009,
                frame: 0xc2_ce_c9,
            });
        }

        box(metal, 0x83_a5_9c, 0, 3.821, 0.063, w + 0.096, 0.422, 0.346);
        box(metal, 0x79_97_90, 0, 7.921, 0.173, w + 0.623, 0.953, 0.791);
        box(metal, 0x52_74_6e, 0, 8.406, 0.173, w + 0.652, 0.083, 0.848);

        if (i === 0) {
            buildChannelLetters(
                builder,
                'БИЛЬЯРДНЫЙ КЛУБ',
                0,
                3.943,
                0.348,
                13.693,
                0.488,
                0xf7_eb_d8,
                iron,
                0.101,
                1.543,
                false,
            );

            for (let j = -2; j <= 2; j++) {
                box(builder.glass, 0x44_55_56, j * 3.745, 0.682, 0.223, 2.422, 0.643, 0.096);
            }
        }

        if (i === 2) {
            box(metal, 0x42_65_63, 0, 3.843, 1.073, 3.651, 0.348, 2.138);

            for (const s of sides) {
                box(metal, lead, s * 1.611, 1.914, 1.968, 0.104, 3.892, 0.117);
            }

            buildChannelLetters(
                builder,
                'ГЛАВНЫЙ',
                0,
                4.068,
                2.201,
                2.718,
                0.41,
                0xe5_e6_cf,
                iron,
                0.071,
                1.291,
            );
        }

        if (i === 19) {
            buildChannelLetters(
                builder,
                'СТОЛОВАЯ',
                0,
                3.952,
                0.298,
                5.251,
                0.47,
                0xff_fc_f8,
                iron,
                0.117,
            );
        }
    });
};

export const registerKostinoPondHouses = block => {
    block(2879, vicarage, PI, 774);
    block(2876, laundry, half, 798);
    block(2877, limeHouse, 0, 809);
    block(2881, club, 0, 984);
};
