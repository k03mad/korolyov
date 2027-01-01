import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildLandingWindow,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {drawOzonLetters} from '../../../../city/shops/chain-signs.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildMarksaPorch} from './brick-porch.js';
import {yardSteps} from './clinic/yard-plan.js';

const {PI} = Math,
    h = 2.803,
    ledge = 14.739;

const biscuit = 0xca_bd_a6;
const pipe = 0xe7_b2_4b;
const red = 0xbe_25_27;
const boxRed = 0xc3_25_23;
const walnut = 0x5b_39_30;
const white = 0xe6_e1_d6;
const grey = 0x4d_51_52;
const blue = 0x1f_55_9c;
const gas = 3.291;

const utility = (builder, w, centres) => {
    const {rod, metal, line} = builder;

    rod(
        metal,
        pipe,
        [-w * 0.5 - 0.219, gas, 0.221],
        [w * 0.5 + 0.219, gas, 0.221],
        0.083,
        0.081,
        8,
    );

    for (const x of centres) {
        const u = x + 0.34;

        line(
            metal,
            pipe,
            [
                [x, gas, 0.221],
                [x, 0.342, 0.221],
                [u, 0.283, 0.221],
                [u, 0.981, 0.221],
                [u, 0.981, 0.041],
            ],
            0.051,
            0.051,
            7,
        );

        line(
            metal,
            pipe,
            [
                [x, 2.053, 0.221],
                [x - 0.448, 2.053, 0.221],
                [x - 0.448, 2.053, 0.044],
            ],
            0.048,
            0.048,
            7,
        );
    }
};

const buildCornerDoor = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xe3_c6_b1, 30.204, 1.26, 0.163, 9.082, 3.911, 0.214);
    box(matte, 0xaa_38_41, 30.211, -0.448, 0.294, 9.043, 0.97, 0.113);
    box(metal, 0x67_1f_23, 27.068, 0.644, 0.311, 1.412, 2.377, 0.119);
    box(matte, 0x38_2a_29, 27.068, 0.659, 0.389, 0.038, 2.338, 0.047);

    for (const x of [26.539, 26.843, 27.293, 27.601]) {
        box(matte, 0xee_e9_e4, x, 1.073, 0.398, 0.234, 0.309, 0.032);
    }

    box(builder.concrete, 0xa2_95_83, 27.031, -0.581, 0.953, 2.892, 0.293, 1.576);
    box(builder.concrete, 0xbb_ac_9a, 27.031, -0.426, 0.831, 2.892, 0.174, 1.233);

    for (const z of [0.301, 1.543]) {
        builder.rod(metal, walnut, [25.752, -0.551, z], [25.752, 0.509, z], 0.038);
    }

    builder.rod(metal, walnut, [25.752, 0.509, 0.302], [25.752, 0.509, 1.547], 0.042);
    box(metal, 0x96_3c_37, 27.109, 2.293, 0.863, 3.073, 0.107, 1.514, 0, 0.204);

    for (const x of [25.64, 28.55]) {
        builder.rod(metal, 0x46_27_28, [x, 1.545, 0.31], [x, 2.165, 1.538], 0.058);
    }

    for (const x of [29.687, 33.007]) {
        buildOfficeLights(builder, x, 0.33, x < 30 ? 1 : 2, 0.511, 1.064, 1.592);
        lattice(builder, x, 1.296, 0.626, x < 30 ? 1.214 : 2.324, 1.659, 0x4c_49_46);
    }

    buildAirConditioner(builder, 30.931, 2.614, 0.276);
};

// отдельный спуск под пристройкой
const buildAnnex = builder => {
    const {metal, box} = builder;

    for (const x of [17.638, 25.32]) {
        box(metal, boxRed, x, 0.407, 1.321, 0.127, 2.142, 2.469);
    }

    box(metal, boxRed, 21.466, 0.467, 2.506, 7.743, 2.052, 0.137);
    builder.level(143);

    for (let j = 0; j < 41; j++) {
        box(metal, 0x97_1f_18, 17.711 + j * 0.186, 0.479, 2.597, 0.036, 2.012, 0.027);
    }

    builder.level();
    box(metal, 0x55_2f_28, 21.456, 1.653, 1.344, 7.985, 0.174, 2.771, 0, 0.125);

    // на длинной стенке дверь в подвал, надписи обращены к улице Стрекалова
    box(metal, 0x52_32_30, 19.92, 0.449, 2.612, 2.489, 2.173, 0.12);
    box(metal, 0x93_33_23, 19.937, 0.393, 2.682, 1.899, 2.081, 0.04);
    box(metal, 0x5d_39_37, 19.911, 1.592, 2.604, 2.716, 0.216, 0.735, 0, 0.129);

    for (const x of [18.643, 21.204]) {
        box(builder.concrete, 0x72_43_3e, x, -0.242, 2.868, 0.181, 0.816, 0.741);
        box(metal, 0x48_42_3c, x, 0.203, 2.859, 0.207, 0.097, 0.795);
    }

    box(metal, 0x60_31_2b, 19.713, 0.472, 2.714, 0.028, 2.067, 0.029);
    box(metal, grey, 19.887, 0.457, 2.775, 0.041, 0.295, 0.118);
    buildEntryLights(builder, 19.933, 1.512, 2.813, 1.577, 1);

    builder.pose(25.351, 0, 1.313, -PI * 0.5, () => {
        box(metal, 0x49_32_30, 0, -0.454, 0.088, 2.533, 0.72, 0.161);

        for (let i = 0; i < 6; i++) {
            box(metal, 0x9c_29_1b, (i - 2.5) * 0.428, 0.72, 0.08, 0.037, 1.56, 0.045);
        }

        box(metal, 0x36_32_2c, 0, 1.703, 0.084, 2.586, 0.547, 0.103);
        box(metal, 0x27_72_54, -1.107, 1.705, 0.164, 0.337, 0.539, 0.032);

        for (const side of [-1, 1]) {
            box(
                metal,
                white,
                -1.107 + side * 0.077,
                1.682,
                0.191,
                0.059,
                0.396,
                0.034,
                0,
                0,
                side * 0.159,
            );
        }

        box(metal, white, -1.107, 1.902, 0.191, 0.329, 0.063, 0.034);
        box(metal, 0x33_45_57, -1.107, 1.703, 0.213, 0.088, 0.074, 0.022);

        buildChannelLetters(
            builder,
            'АВТОШКОЛА',
            -0.235,
            1.713,
            0.145,
            1.342,
            0.257,
            red,
            white,
            0.049,
        );

        const letters = builder.graphic(
            'marksa-3-ozon',
            760,
            184,
            (ctx, w, height) => {
                ctx.scale(w / 380, height / 92);
                ctx.translate(-105, 1);
                drawOzonLetters(ctx, '#493161');
            },
            true,
        );

        builder.panel(letters, 0x31_25_79, 0.181, 1.092, 0.163, 2.273, 0.563);
        builder.panel(letters, 0x61_34_89, 0.165, 1.127, 0.195, 2.267, 0.589);
        builder.panel(letters, builder.light(0xff_ff_ff), 0.173, 1.132, 0.221, 2.163, 0.552);
        box(metal, 0x4a_37_29, 0.862, 1.7, 0.157, 0.882, 0.471, 0.061);

        buildChannelLetters(
            builder,
            'СПЕЦОДЕЖДА',
            0.862,
            1.711,
            0.197,
            0.856,
            0.149,
            0xff_e0_34,
            0x3d_2b_22,
            0.042,
        );
    });
};

const blueFlowers = (builder, w, x, z) => {
    const art = builder.graphic('optic-blue-flowers', 608, 363, (ctx, W, H) => {
        ctx.fillStyle = '#82cce4';
        ctx.fillRect(0, 0, W, H);
        let seed = 3411;
        const rnd = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647;

        for (let i = 0; i < 310; i++) {
            const u = rnd() * W;
            const v = H - rnd() * (54 + 140 * ((u / W - 0.5) ** 2 * 4) + 19 * Math.sin(u * 0.031));
            const r = 9 * rnd() + 1.43;

            ctx.fillStyle = ['#08448e', '#1673bd', '#1277b1', '#bfe6ed', '#305faa', '#539db3'][
                Math.floor(rnd() * 6)
            ];

            for (let j = 0; j < 5; j++) {
                const a = j * PI * 0.4;
                ctx.beginPath();

                ctx.ellipse(
                    u + Math.cos(a) * r,
                    v + Math.sin(a) * r,
                    r * 0.83,
                    r * 0.51,
                    a,
                    0,
                    PI * 2,
                );

                ctx.fill();
            }

            ctx.fillStyle = '#f6dc94';
            ctx.fillRect(u - 1.6, v - 1.6, 3.2, 3.2);
        }
    });

    builder.panel(art, 0xff_ff_ff, x, 1.112, z, w, 3.264);
    builder.box(builder.metal, blue, x, 2.904, z + 0.019, w + 0.053, 0.679, 0.092);

    buildChannelLetters(
        builder,
        'ОПТИКА',
        x,
        2.946,
        z + 0.124,
        w * 0.907,
        0.504,
        white,
        grey,
        0.116,
    );
};

const optics = builder => {
    const {box, metal} = builder;
    blueFlowers(builder, 5.894, -31.815, 0.329);
    buildShowcaseBay(builder, -31.618, 0.389, 1.972, -0.204, 6, 2, 0, white, 2.566);
    buildStoop(builder, -31.707, 0.325, 2.338, -0.191, 2, 0.142, 0.965);

    for (let i = -5; i <= 5; i++) {
        const a = i * 0.19;

        box(
            metal,
            grey,
            -31.625 + 1.251 * Math.sin(a),
            1.291 + 1.251 * Math.cos(a),
            1.011,
            0.257,
            0.043,
            1.392,
            0,
            0,
            -a,
        );
    }

    for (const x of [-32.607, -30.625]) {
        builder.rod(metal, grey, [x, 1.635, 0.453], [x, 2.033, 1.568], 0.056);
    }

    addAddressPlate(builder, 'Карла Маркса', '1', -27.881, 2.63, 0.179);
};

const endGable = (builder, third) => {
    const {metal, box} = builder;

    if (!third) {
        blueFlowers(builder, 4.413, 4.795, 0.256);
        addAddressPlate(builder, 'Карла Маркса', '1', 5.377, 2.247, 0.369);
        return;
    }

    const tone = 0xe7_b7_3a;

    buildElevation(builder, {
        x: -0.079,
        z: 0.091,
        base: 2.912,
        h: 2.962,
        w: 7.639,
        width: 0,
        tile: wallFinish.whitewash,
        color: 0xdf_d8_c7,
    });

    buildElevation(builder, {
        x: 4.447,
        z: 0.092,
        base: 0.668,
        h: 1.482,
        w: 5.054,
        width: 0,
        tile: wallFinish.whitewash,
        color: 0xe4_e3_d8,
    });

    builder.line(
        metal,
        pipe,
        [
            [-3.717, 2.412, 0.179],
            [-3.717, 5.628, 0.179],
            [3.833, 5.628, 0.179],
            [3.833, gas, 0.179],
            [7.144, gas, 0.179],
        ],
        0.054,
        0.054,
        8,
    );

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            const x = (j - 0.5) * 1.852 - 0.489;
            box(metal, tone, x, 0.517 + i * 1.367, 0.716, 1.822, 1.371, 1.363);
        }
    }

    builder.pose(-0.473, 0, 1.46, 0, () => {
        buildShowcaseBay(builder, 0, 0.076, 1.313, -0.594, 25, 1, 0, walnut, 2.183);
        box(builder.matte, 0xa1_5f_38, 0, 2.473, 0.108, 3.714, 0.234, 0.154);
        box(builder.matte, 0xa1_5f_38, 0, 2.655, 0.107, 2.871, 0.198, 0.151);
        box(builder.matte, 0xa1_5f_38, 0, 2.838, 0.108, 1.691, 0.221, 0.154);

        buildChannelLetters(
            builder,
            'ВЕТ',
            -0.865,
            2.489,
            0.199,
            0.625,
            0.267,
            0x31_53_a7,
            0x29_3e_81,
            0.054,
        );

        buildChannelLetters(
            builder,
            'КЛИНИКА',
            0.309,
            2.489,
            0.199,
            1.612,
            0.267,
            0x63_b5_ed,
            0x28_56_91,
            0.054,
        );

        for (const s of [-1, 1]) {
            builder.pose(s * 1.861, 0.958, -0.751, -s * PI * 0.5, () =>
                lattice(builder, 0, 0, 0.014, 1.421, 2.701, walnut, true),
            );

            lattice(builder, s * 1.262, 0.921, 0.079, 1.093, 2.757, walnut, true);
            box(builder.concrete, 0x9b_5c_59, s * 1.286, -0.472, -0.651, 1.164, 0.513, 1.682);
            box(metal, 0xe0_e4_e6, s * 0.962, 2.823, -0.587, 2.264, 0.142, 1.967, 0, 0, -s * 0.327);
        }
    });

    for (const x of [-4.668, -4.203]) {
        box(metal, grey, x, 7.663, 0.364, 0.048, 14.231, 0.04);
    }

    builder.level(135);

    for (let j = 0; j < 38; j++) {
        box(metal, grey, -4.439, 1.091 + j * 0.362, 0.376, 0.544, 0.036, 0.057);
    }

    builder.level();
};

export const buildKarlaMarksaApartments = (builder, building) => {
    const third = building.id === 2409;

    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), ledge, 0xad_a1_8f, (i, w) => {
        const yard = i === (third ? 1 : 3);

        const n = i % 2 ? 25 : 5,
            simple = i % 2 === 0;

        buildElevation(builder, {
            w,
            n,
            base: 0.668,
            rows: 5,
            h,
            width: simple ? 0 : 1.524,
            height: 1.59,
            z: 0.03,
            seed: building.seed + i * 0.33,
            tile: wallFinish.silicate,
            color: biscuit,
        });

        box(builder.matte, 0x80_36_35, 0, -0.183, 0.067, w + 0.011, 1.779, 0.157);

        if (i === 0) {
            endGable(builder, third);
        }

        if (!simple) {
            const offset = third ? 1 : -1;

            for (const k of [-10.981, -8.002, -5.013, -2, 2, 5, 8, 11]) {
                const x = (k * w) / n;

                if (yard && Math.abs(k) > 10.6 && k * offset > 0) {
                    continue;
                }

                const base = 3.458;

                buildBalconies(builder, {
                    x,
                    z: 0.093,
                    w: 2.998,
                    base,
                    h,
                    rows: 4,
                    depth: 0.934,
                    seed: i * 0.42 + building.seed + k * 0.112,
                    color: [0xba_a8_90, 0xb7_ae_9f, 0x8c_82_75, 0xb9_77_51, 0x90_81_76][
                        Math.abs(Math.round(k)) % 5
                    ],
                });
            }

            for (const x of [-w * 0.475, -w * 0.169, w * 0.174, w * 0.469]) {
                buildRainPipe(builder, x, ledge, 0.192);
            }

            if (yard) {
                for (const [x, count, end] of yardSteps(building.id)) {
                    const height = builder.ground(offset * x, offset * (building.l * 0.5 + end));

                    builder.pose(0, 0, 0.12, 0, () => {
                        buildMarksaPorch(builder, x, height, {
                            size: [count, end],
                            isFlat: false,
                            color: 0x72_2c_2a,
                        });

                        builder.level(245);

                        for (let k = 1; k < 5; k++) {
                            buildLandingWindow(builder, x, 0.668 + k * h + 1.289, white);
                        }

                        builder.level();
                    });
                }

                utility(builder, w, [-21.667, -5.823, 10.664, third ? 28.784 : 27.936]);

                if (third) {
                    buildCornerDoor(builder);
                    buildAnnex(builder);
                } else {
                    optics(builder);
                }
            } else {
                utility(builder, w, [-24.673, 9.797]);

                if (!third) {
                    const x = 30.582;
                    const y = builder.ground(x, 7.764);

                    buildElevation(builder, {
                        x,
                        w: 2.316,
                        h: 2.995,
                        base: 0.668,
                        z: 0.071,
                        width: 0,
                        tile: wallFinish.silicate,
                        color: biscuit,
                    });

                    box(builder.concrete, 0x8c_88_84, x, y - 0.037, 0.457, 1.621, 0.338, 0.906);
                    box(metal, 0x47_38_35, x, y + 1.299, 0.165, 1.389, 2.38, 0.086);
                    box(metal, grey, x - 0.49, y + 1.201, 0.242, 0.058, 0.272, 0.079);
                    box(metal, 0x34_59_54, x, y + 2.688, 0.174, 1.348, 0.383, 0.082);
                    box(metal, 0x63_46_39, x, y + 2.498, 0.742, 2.138, 0.068, 1.419, 0, 0.178);

                    for (const u of [x - 0.918, x + 0.918]) {
                        builder.rod(
                            metal,
                            grey,
                            [u, y + 1.812, 0.147],
                            [u, y + 2.387, 1.264],
                            0.041,
                        );
                    }
                }

                for (let j = 0; j < 7; j++) {
                    buildAirConditioner(builder, (j - 3) * 7.689, 4.017 + (j % 3) * h, 0.193);
                }

                if (third) {
                    for (let k = 9; k <= 12; k++) {
                        lattice(builder, (-w * k) / n, 2.202, 0.147, 1.541, 1.64, white, true);
                    }

                    addAddressPlate(builder, 'Карла Маркса', '3', -w * 0.5 + 0.618, 2.574, 0.193);
                }
            }
        }
    });

    buildGabledRoof(
        builder,
        building.w + 0.727,
        building.l + 0.714,
        ledge,
        15.945,
        0x6a_59_4e,
        0x77_6a_5d,
    );

    for (let j = 0; j < 7; j++) {
        const x = (j - 3) * 10.981;
        box(builder.matte, 0xb2_a5_8e, x, 15.819, -0.751, 1.027, 1.485, 0.948);
        box(metal, grey, x, 16.627, -0.751, 1.129, 0.151, 1.089);
    }
};
