import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

const {PI} = Math,
    sides = [-1, 1];

const zinc = 0x5e_66_6c;
const black = 0x30_2f_2f;
const aqua = 0x78_cc_e5;
const cornice = 0x8c_94_99;
const plinth = 0x63_6e_76;
const white = 0xe6_e1_d8;
const pine = 0x95_57_34;
const ash = 0x61_49_3b;
const mint = 0xb9_db_ac;
const powder = 0x6a_95_b1;
const frame = 0x8e_ac_bf;

// the blue protective wrap carries flat printed windows. Its seams run right over the glass
const coveredWing = (builder, x, z, w, d, h, rows, tint) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, 0, () => {
        box(matte, tint, 0, h * 0.5 - 0.164, 0, w, h + 0.322, d);

        for (let i = 0; i < 4; i++) {
            const width = i % 2 ? d : w;

            builder.pose(0, 0, 0, i * PI * 0.5, () => {
                const v = (i % 2 ? w : d) * 0.5;
                box(builder.concrete, plinth, 0, 0.097, v, width + 0.023, 1.376, 0.169);
                box(metal, zinc, 0, h - 0.136, v, width + 0.124, 0.211, 0.152);
                box(metal, cornice, 0, 0.776, v + 0.077, width + 0.081, 0.112, 0.129);
                const n = Math.floor(width / 3.711);

                for (let j = 0; j < n; j++) {
                    const u = width * ((j + 0.5) / n - 0.5);

                    for (let k = 0; k < rows; k++) {
                        const wide = j % 3 === 0;
                        const lo = 1.793 + k * 3.761;
                        const a = wide ? 2.283 : 1.591;
                        const rise = wide ? 2.119 : 2.398;
                        box(matte, 0xc0_cc_d0, u, lo + rise * 0.5, v + 0.033, a, rise, 0.018);

                        box(
                            matte,
                            0x41_57_66,
                            u,
                            lo + rise * 0.5,
                            v + 0.052,
                            a - 0.109,
                            rise - 0.123,
                            0.019,
                        );

                        builder.level(164);

                        if (j === 1 && k === 0 && i !== 1) {
                            for (const s of sides) {
                                builder.rod(
                                    matte,
                                    0xc4_d9_dd,
                                    [u - s * a * 0.48, lo + 0.064, v + 0.081],
                                    [u + s * a * 0.48, lo + rise - 0.064, v + 0.081],
                                    0.048,
                                );
                            }
                        } else {
                            for (let loopOffset = 1; loopOffset < (wide ? 4 : 3); loopOffset++) {
                                box(
                                    matte,
                                    white,
                                    u + a * (loopOffset / (wide ? 4 : 3) - 0.5),
                                    lo + rise * 0.5,
                                    v + 0.076,
                                    0.037,
                                    rise,
                                    0.014,
                                );
                            }

                            box(matte, white, u, lo + rise * 0.677, v + 0.076, a, 0.047, 0.015);
                            box(matte, white, u, lo + rise * 0.863, v + 0.075, a, 0.025, 0.014);
                        }

                        builder.level();
                    }
                }

                builder.level(184);

                for (let j = 0; j < Math.ceil(width / 2.483); j++) {
                    const u = width * 0.5 - j * 2.483;
                    box(matte, 0x5a_a5_c4, u, h * 0.5 + 0.293, v + 0.084, 0.023, h - 0.811, 0.022);
                }

                for (let j = 1; j < h / 2.153; j++) {
                    box(matte, 0x61_bb_d5, 0, j * 2.153, v + 0.086, width, 0.019, 0.016);
                }

                box(metal, zinc, -width * 0.5 + 0.221, h * 0.5, v + 0.136, 0.126, h, 0.138);
                builder.level();
            });
        }

        buildHippedRoof(builder, w, d, h, {
            hip: 1.524,
            lift: 0.889,
            tint: 0x79_6c_67,
            flues: 1,
            guards: false,
        });
    });
};

export const buildPapaninHouse = builder => {
    coveredWing(builder, -10.318, 0.023, 16.897, 33.053, 8.666, 2, aqua);
    coveredWing(builder, 8.4, 8.753, 20.799, 15.596, 5.183, 1, 0x89_d7_eb);
    // raised landing on the eastern return
    const {box, metal, matte} = builder;
    box(matte, 0x71_be_dc, -1.629, 4.382, -7.684, 2.978, 8.871, 6.143);

    for (const z of [-8.971, -6.732]) {
        for (const y of [2.623, 6.523]) {
            box(matte, 0x45_5b_67, -0.108, y, z, 0.092, 2.795, 1.677);
        }

        for (const s of [-1, 1]) {
            box(matte, 0xbc_c9_c8, -0.064, 4.583, z + s * 0.787, 0.127, 6.679, 0.047);
        }
    }

    box(metal, 0x59_5c_5e, -1.464, 8.842, -7.684, 3.665, 0.196, 6.426);
};

export const buildPapaninParkAnnex = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        4.435,
        0x9d_ca_d3,
        (k, w) => {
            box(metal, zinc, 0, 4.39, 0.111, w + 0.194, 0.224, 0.348);
            box(matte, 0x83_92_95, 0, 0.352, 0.019, w, 0.873, 0.12);
            const n = Math.floor(w / 4.129);

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);
                buildOfficeLights(builder, x, 0.102, 2, 1.464, 1.046, 1.877, 0xc8_d4_d1);
                box(metal, 0xa6_bb_b5, x, 2.845, 0.254, 2.06, 0.062, 0.074);
            }

            if (w > 12) {
                box(metal, zinc, w * 0.5 - 0.31, 2.246, 0.174, 0.144, 4.243, 0.141);
            }
        },
        0x81_7e_75,
    );
};

const deck = (builder, x, z, width, depth) => {
    const {box, metal, matte} = builder;
    box(matte, ash, x, 0.119, z, width, 0.51, depth);
    box(matte, pine, x, 0.348, z, width + 0.068, 0.063, depth + 0.106);

    for (const s of sides) {
        const u = x + s * (width * 0.5 - 0.095);
        box(metal, frame, u, 1.827, z + depth * 0.5 - 0.065, 0.175, 2.876, 0.175);
        box(metal, powder, u, 0.938, z, 0.123, 1.081, 0.127);

        for (const y of [0.483, 1.455]) {
            box(metal, powder, u, y, z, 0.086, 0.084, depth);
        }

        for (const t of sides) {
            builder.rod(
                matte,
                powder,
                [u, 0.474, z + t * depth * 0.5],
                [u, 1.449, z - t * depth * 0.5],
                0.083,
                0.062,
            );
        }
    }

    for (let i = 0; i < 2; i++) {
        box(
            matte,
            pine,
            x,
            0.179 - i * 0.139,
            z + depth * 0.5 + 0.216 + i * 0.34,
            width + 0.084,
            0.146,
            0.356,
        );

        box(
            matte,
            ash,
            x,
            0.103 - i * 0.139,
            z + depth * 0.5 + 0.36 + i * 0.34,
            width + 0.078,
            0.032,
            0.039,
        );
    }

    box(metal, zinc, x, 3.433, z, width + 0.839, 0.153, depth + 0.868, 0, 0.102);
    box(matte, frame, x, 3.208, z + depth * 0.5 + 0.35, width + 0.856, 0.234, 0.149);
    box(builder.lamp, builder.light(0xff_e6_bd), x, 3.298, z - 0.173, 0.574, 0.069, 0.336);
};

const summerTable = (builder, x, z) => {
    const {box, metal, matte} = builder;
    box(metal, black, x, 0.326, z, 0.111, 0.684, 0.111);
    box(metal, zinc, x, 0.041, z, 0.594, 0.056, 0.524);

    for (let i = 0; i < 6; i++) {
        box(matte, pine, x, 0.715, z + 0.112 * (i - 2.5), 0.838, 0.064, 0.109);
    }

    for (const s of sides) {
        const u = x + s * 0.722;

        for (const t of sides) {
            builder.rod(
                metal,
                zinc,
                [u - s * 0.253, 0, z + t * 0.185],
                [u + s * 0.233, 0.817, z + t * 0.185],
                0.042,
            );

            builder.rod(
                metal,
                zinc,
                [u + s * 0.205, 0, z + t * 0.185],
                [u - s * 0.164, 0.461, z + t * 0.185],
                0.044,
            );
        }

        for (let j = 0; j < 4; j++) {
            box(matte, ash, u, 0.434, z + 0.117 * (j - 1.5), 0.406, 0.056, 0.113);
        }

        for (const y of [0.693, 0.824]) {
            box(matte, pine, u + s * (y * 0.571 - 0.22), y, z, 0.056, 0.102, 0.456);
        }
    }
};

// mint boards above a blue skirt, deep glazed verandas, two separately covered porches
export const buildDachaCafe = builder => {
    const {box, metal, matte, skin, pose} = builder;
    box(matte, mint, -0.381, 1.863, -0.796, 8.077, 4.123, 10.736);

    pose(-0.381, 0, -0.796, PI * 0.5, () =>
        buildGabledRoof(builder, 11.771, 9.099, 3.978, 6.223, 0x45_49_54, zinc, false),
    );

    for (const s of sides) {
        pose(-0.381, 0, -0.796 + s * 5.367, s === 1 ? 0 : PI, () => {
            skin(matte, mint, [
                [
                    [-4.039, 3.88, 0.004],
                    [4.039, 3.88, 0.004],
                ],
                [
                    [-0.009, 6.221, 0.004],
                    [0.009, 6.221, 0.004],
                ],
            ]);

            box(matte, powder, 0, 0.514, 0.025, 8.125, 1.325, 0.124);
            box(metal, zinc, 0, 0.059, 0.089, 8.132, 0.455, 0.176);
            box(metal, frame, 0, 1.159, 0.094, 8.184, 0.079, 0.151);
            builder.level(151);

            for (let j = 0; j < 29; j++) {
                const y = 1.238 + j * 0.169;
                const w = Math.min(8.044, (6.189 - y) * 4.011);
                box(matte, 0x86_a7_80, 0, y, 0.025, w, 0.019, 0.027);
            }

            for (let j = 0; j <= 54; j++) {
                box(matte, 0x5e_7d_90, (j - 27) * 0.149, 0.711, 0.093, 0.027, 0.819, 0.031);
            }

            builder.level();
            buildOfficeLights(builder, 0, 0.086, 2, 4.611, 0.478, 0.899, zinc);

            for (const k of sides) {
                box(metal, powder, k * 3.992, 2.021, 0.116, 0.103, 4.124, 0.126);

                builder.line(
                    metal,
                    black,
                    [
                        [k * 4.367, 4.054, 0.227],
                        [k * 4.391, 3.687, 0.227],
                        [k * 4.093, 3.379, 0.227],
                        [k * 4.093, 0.165, 0.227],
                    ],
                    0.108,
                    0.104,
                    7,
                );
            }
        });
    }

    buildShowcaseBay(builder, -2.681, 4.733, 3.14, 0.344, 5, 3, 1, frame, 2.763);
    deck(builder, -2.702, 5.553, 3.249, 1.908);
    buildChannelLetters(builder, 'КАФЕ', 2.441, 4.452, 4.812, 1.405, 0.314, white, zinc, 0.061);
    buildChannelLetters(builder, 'Дача', 2.229, 3.911, 4.798, 2.083, 0.666, white, black, 0.072);

    for (const s of sides) {
        pose(-0.381, 0, -0.796, s < 0 ? PI * 0.5 : -PI * 0.5, () => {
            box(matte, mint, 0, 1.556, 5.056, 10.756, 3.615, 2.082);
            box(matte, powder, 0, 0.51, 6.118, 10.814, 1.328, 0.115);
            box(metal, zinc, 0, 0.031, 6.19, 10.815, 0.428, 0.071);
            box(metal, frame, 0, 1.105, 6.195, 10.855, 0.086, 0.097);
            buildShowcaseBay(builder, 0, 6.251, 10.354, 1.002, 6, 9, -1, frame, 2.146);

            for (const k of sides) {
                pose(k * 5.404, 0, 5.037, -k * PI * 0.5, () => {
                    box(matte, powder, 0, 0.516, 0, 2.101, 1.165, 0.133);
                    buildShowcaseBay(builder, 0, 0.084, 1.923, 1.066, 6, 2, -1, frame, 1.992);
                });
            }

            box(metal, zinc, 0, 3.413, 5.112, 11.51, 0.163, 3.041, 0, 0.133);
            box(matte, frame, 0, 3.142, 6.511, 11.558, 0.171, 0.179);

            for (const x of [-3.57, -0.522, 2.565]) {
                pose(x, 0, 7.636, 0, () => summerTable(builder, 0, 0));
            }
        });
    }

    pose(0, 0, -6.166, PI, () => {
        buildShowcaseBay(builder, 0.18, 0.142, 2.161, 0.32, 6, 2, 0, powder, 2.689);
        deck(builder, 0.218, 1.136, 3.296, 1.994);
    });

    for (let j = 0; j < 5; j++) {
        box(matte, pine, 1.717, 0.445, 4.958 + j * 0.104, 3.194, 0.062, 0.091);
    }

    for (const x of [0.237, 3.201]) {
        box(metal, black, x, 0.161, 5.157, 0.101, 0.598, 0.455);
    }

    for (let i = 0; i < 5; i++) {
        const x = 4.046 + i * 0.584;

        builder.line(
            metal,
            0xc2_b3_85,
            [
                [x, 0.015, 4.928],
                [x, 0.462, 5.031],
                [x, 0.563, 5.34],
                [x, 0.453, 5.629],
                [x, 0.014, 5.736],
            ],
            0.049,
            0.049,
            6,
        );
    }

    pose(4.967, 0.044, 5.98, -0.136, () => buildBicycle(builder, metal, black, false, true));
    builder.level(97);

    for (let i = 0; i < 25; i++) {
        const y = 0.665 + i * 0.099;
        const x = -1.173 + Math.cos(i * 0.857) * 0.097;

        builder.orb(
            matte,
            [0xca_29_57, 0xff_bb_33, 0xea_ef_df, 0xe6_7c_e2, 0x73_86_42][i % 5],
            x,
            y,
            6.517 + Math.sin(i * 0.697) * 0.083,
            0.093,
            0.089,
            0.095,
            6,
        );
    }

    builder.level();
};
