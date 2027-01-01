import {
    buildGabledRoof,
    buildGabledPortico,
    buildFramedGlazing,
    buildStationTravelSign,
    buildWallMountedAcUnit,
    buildGlazedEntryDoors,
    GABLE_TRIM_COLOR,
    GABLE_STEEL_COLOR,
    GABLE_PANEL_COLOR,
    GABLE_SHADOW_COLOR,
    GABLE_CRIMSON_COLOR,
} from '../../../../city/architecture/gabled-facades.js';
import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';
import {buildDepartureBoard} from '../stations/concourses.js';

import {buildBolshevoStreetEntrance} from './forecourt/entrance.js';
import {buildBolshevoMarketKiosk} from './forecourt/market-kiosk.js';
import {
    buildBolshevoWaitingShelter,
    buildBolshevoSouthGate,
    buildBolshevoPlatformEntrance,
} from './platforms.js';
import {buildBolshevoStairOpening} from './stair-opening.js';
import {bolshevoShelters} from './station-hall-plan.js';

const {PI} = Math,
    silver = 0xc6_cb_cd,
    soot = 0x33_3a_3f;

const layover = (builder, w) => {
    const {w: world, box, metal, lamp, light, level, matte} = builder;
    const medium = getPavilionGlass(world);
    const charcoal = 0x31_3d_42;
    box(metal, charcoal, 0, 2.526, 0, w + 0.214, 0.147, 1.617);
    box(metal, 0x82_91_98, 0, 2.614, 0, w + 0.234, 0.035, 1.633);
    box(lamp, light(0xff_ed_ce, 0.931), 0, 2.446, 0.458, w - 0.37, 0.042, 0.153);

    for (const s of [-1, 1]) {
        box(metal, charcoal, s * w * 0.5, 1.208, 0.604, 0.095, 2.537, 0.124);
        box(metal, charcoal, s * w * 0.5, 2.311, 0, 0.135, 0.297, 1.35);

        if (s === 1) {
            builder.panel(
                medium,
                0xaa_bd_c4,
                s * w * 0.5,
                1.232,
                0.026,
                1.168,
                2.087,
                -s * PI * 0.5,
            );
        }

        box(metal, charcoal, s * (w * 0.5 - 0.573), 0.397, -0.217, 0.107, 0.812, 0.109);
    }

    builder.panel(medium, 0x9c_ad_be, 0, 1.283, -0.517, w, 2.337);

    for (let i = 0; i < 5; i++) {
        box(metal, charcoal, w * (i / 4 - 0.5), 1.196, -0.521, 0.084, 2.524, 0.141);
    }

    box(metal, charcoal, 0, 2.299, -0.498, w, 0.349, 0.165);
    box(metal, charcoal, -w * 0.5, 1.253, 0.034, 0.137, 2.122, 1.208);
    level(133);

    const timetable = builder.graphic('bolshevoBusMap', 192, 320, c => {
        c.fillStyle = '#ced0c9';
        c.fillRect(0, 0, 192, 320);
        c.fillStyle = '#263a4d';
        c.fillRect(0, 0, 192, 19);
        c.fillStyle = '#ad3937';
        c.fillRect(0, 19, 192, 7);

        for (let i = 0; i < 9; i++) {
            const u = 11 + (i % 3) * 58;
            const y = 39 + Math.floor(i / 3) * 91;
            c.fillStyle = '#275f80';
            c.fillRect(u, y, 46, 6);
            c.fillStyle = '#657777';

            for (let j = 0; j < 13; j++) {
                c.fillRect(u, y + 10 + j * 5, 10, 2);
                c.fillRect(u + 13, y + 10 + j * 5, 21 + ((j + i) % 7), 2);
            }
        }
    });

    for (const s of [-1, 1]) {
        builder.panel(
            timetable,
            0xff_ff_ff,
            -w * 0.5 + s * 0.079,
            1.256,
            0.034,
            1.097,
            1.978,
            -s * PI * 0.5,
        );
    }

    for (let i = 0; i < 4; i++) {
        box(metal, 0x86_4d_35, 0.259, 0.459, -0.348 + i * 0.106, w - 1.383, 0.053, 0.092);
        box(metal, 0x72_46_33, 0.259, 0.714 + i * 0.094, -0.409, w - 1.383, 0.075, 0.039);
    }

    for (const i of [1, 2, 3]) {
        box(metal, charcoal, w * (i / 4 - 0.5), 0.227, -0.224, 0.073, 0.501, 0.34);
    }

    for (const z of [-0.395, 0.398]) {
        box(matte, 0xe9_e9_da, w * 0.5 - 0.023, 1.264, z, 0.015, 0.71, 0.312);

        for (let i = 0; i < 7; i++) {
            box(metal, 0x67_75_7d, w * 0.5 - 0.04, 1.537 - i * 0.068, z, 0.008, 0.022, 0.21);
        }
    }

    level();
};

const gates = (builder, x, z, count, a = 0) => {
    const {box, metal, matte, lamp, light, level} = builder;

    builder.pose(x, 0, z, a, () => {
        level(146);

        for (let i = 0; i < count; i++) {
            const u = (i - (count - 1) * 0.5) * 0.937;
            box(metal, 0x86_8c_8d, u, 0.569, 0, 0.213, 1.126, 1.006);
            box(metal, 0xca_cc_cd, u, 1.098, 0, 0.243, 0.153, 0.969);
            box(matte, soot, u, 1.133, 0.423, 0.216, 0.145, 0.372, 0, 0.47);
            box(lamp, light(i % 3 ? 0x62_fa_a5 : 0xee_4e_3e), u, 1.084, 0.596, 0.116, 0.067, 0.027);

            if (i) {
                box(metal, GABLE_STEEL_COLOR, u - 0.381, 0.715, 0.073, 0.634, 0.048, 0.042);
                box(metal, silver, u - 0.381, 0.419, 0.068, 0.634, 0.048, 0.042);
            }
        }

        level();
    });
};

const roofLights = (builder, w, z, h) => {
    const {box, metal, matte, light, lamp, level} = builder;
    const spans = Math.round(w / 4.549);

    for (let i = 0; i < spans; i++) {
        const u = w * ((i + 0.5) / spans - 0.5);
        box(matte, 0xf2_f2_e7, u, h, z, 2.263, 0.132, 0.308);
        box(lamp, light(0xff_f9_dd, 0.64), u, h - 0.073, z, 2.141, 0.089, 0.224);
        level(153);

        for (const s of [-1, 1]) {
            box(metal, GABLE_SHADOW_COLOR, u + s * 0.687, h + 0.367, z, 0.023, 0.642, 0.026);
        }

        level();
    }
};

const buildPlatformWall = builder => {
    const {box, metal, matte, level} = builder;

    builder.pose(0, 0, -5.491, PI, () => {
        box(matte, 0xca_c9_c2, 0, 1.927, -0.091, 42.58, 4.522, 0.184);
        box(metal, 0x8d_95_97, 0, 1.052, 0.049, 42.557, 0.214, 0.119);

        for (const [x, w] of [
            [-17.219, 3.291],
            [-13.581, 2.073],
        ]) {
            box(matte, 0x42_58_62, x, 3.329, 0.024, w, 0.591, 0.033);
            buildFramedGlazing(builder, x, 0.052, w, 3.033, 3.624, 3, 0);
        }

        box(matte, 0x41_55_61, 12.432, 3.186, 0.032, 16.897, 1.557, 0.041);
        buildFramedGlazing(builder, 12.432, 0.074, 16.897, 2.407, 3.964, 11, 0);
        buildGlazedEntryDoors(builder, 17.872, 0.142, 4.544, 1.29, 5, 2.308);

        for (const x of [-14.134, -10.712, 6.177, 9.457]) {
            box(matte, 0xc9_c3_b5, x, 1.739, 0.895, 2.545, 0.126, 0.497);

            for (const s of [-1, 1]) {
                box(metal, 0x87_8a_86, x + s * 1.055, 1.446, 0.907, 0.107, 0.531, 0.398);
            }
        }

        level(146);

        for (const x of [-15.688, -11.143, 1.87, 3.977, 13.175]) {
            box(metal, 0xac_b1_ab, x, 2.652, 0.183, 0.079, 2.903, 0.087);
        }

        level();

        for (let i = 0; i < 5; i++) {
            const x = 22.073 + i * 1.531;
            box(metal, 0xcf_d1_cb, x, 1.682, 0.036, 1.548, 3.652, 0.096);
            box(metal, 0x8b_93_93, x - 0.735, 1.805, 0.081, 0.079, 3.836, 0.077);

            for (const y of [1.451, 2.884, 3.464]) {
                box(metal, 0xa0_aa_a8, x, y, 0.089, 1.546, 0.068, 0.072);
            }
        }
    });
};

// the street entrance and the stairs to the pedestrian tunnel share a much longer building
const northHall = builder => {
    const {box, metal, matte, level, pose, concrete, lamp, light, rod} = builder;
    const w = 42.563;
    const d = 11.028;
    const h = 4.172;
    const x = 2.143;

    buildGabledRoof(builder, w + 1.446, d + 1.726, h, 6.387, 0x8c_64_4c, 0x47_5f_59, true, {
        1: [x, 4.217, 0.843],
    });

    box(matte, 0xb7_b4_ab, 0, h - 0.107, 0, w, 0.29, d);
    box(concrete, 0xa4_a6_9e, 0, 0.032, 0, w, 0.172, d);
    buildPlatformWall(builder);
    box(matte, 0xb7_b9_b1, 21.164, 1.763, -2.889, 0.187, 4.807, 5.184);

    for (const s of [-1, 1]) {
        const center = x + s * 4.186,
            end = s * w * 0.5,
            z = 5.476;

        const width = Math.abs(end - center);
        const u = (end + center) * 0.5;

        buildFramedGlazing(
            builder,
            u,
            z,
            width,
            1.043,
            3.966,
            Math.ceil(width / 2.453),
            0,
            GABLE_TRIM_COLOR,
        );

        box(matte, 0xd1_d2_c8, u, 0.456, z, width, 1.264, 0.169);
        const a = 1.945 * s;
        const pos = (r, k) => [center + s * r, k, z + 0.126];

        builder.skin(matte, GABLE_PANEL_COLOR, [
            [pos(0, 0.962), pos(5.123, 0.962)],
            [pos(0, 2.177), pos(2.94, 2.177)],
        ]);

        box(matte, GABLE_TRIM_COLOR, center + s * 1.521, 2.158, z + 0.133, 3.113, 0.069, 0.079);
        rod(metal, GABLE_TRIM_COLOR, pos(2.94, 2.174), pos(5.123, 0.994), 0.067);

        for (const v of [-1.34, 2.86]) {
            box(metal, GABLE_STEEL_COLOR, center, 2.032, v, 0.143, 4.173, 0.151);
            rod(metal, GABLE_STEEL_COLOR, [center, 2.799, v], [center + a, 4.027, v], 0.103);
        }
    }

    buildGabledPortico(
        builder,
        x,
        0.667,
        7.362,
        10.313,
        3.799,
        6.561,
        0xa5_63_43,
        0x3f_58_4e,
        [-4.258, 4.278],
    );

    builder.skin(matte, GABLE_PANEL_COLOR, [
        [
            [x - 4.478, 3.985, 5.476],
            [x + 4.478, 3.985, 5.476],
        ],
        [
            [x - 0.01, 6.517, 5.476],
            [x + 0.01, 6.517, 5.476],
        ],
    ]);

    buildGlazedEntryDoors(builder, x, 5.511, 6.887, 0.449, 7, 2.345);
    box(matte, GABLE_PANEL_COLOR, x, 3.407, 5.496, 8.371, 1.237, 0.128);

    for (const s of [-1, 1]) {
        box(matte, GABLE_TRIM_COLOR, x + s * 3.822, 1.392, 5.496, 0.759, 2.813, 0.129);
    }

    for (const [u, title, sub] of [
        [-2.848, '← 1 Платформа', 'Поезда на Москву'],
        [-1.017, '↑ 2 Платформа', 'Поезда на Монино'],
        [0.976, '↑ Пригородные кассы', ''],
        [2.858, '↑ 3 Платформа', 'Поезда «Экспресс»'],
    ]) {
        buildStationTravelSign(builder, x + u, 3.264, 5.638, 1.779, title, sub, 0.694);
    }

    buildStationTravelSign(
        builder,
        -3.381,
        2.986,
        5.721,
        2.446,
        'Станция Болшево',
        'Bolshevo station',
        0.751,
    );

    for (let i = 0; i < 3; i++) {
        const y = 0.44 - i * 0.139;
        const v = 6.136 + 0.33 * i;
        box(concrete, 0x8c_85_78, x, (y - 0.114) * 0.5, v, 8.287, y + 0.114, 0.347);
        box(matte, 0xca_94_28, x, y - 0.052, v + 0.177, 8.291, 0.082, 0.024);
    }

    box(concrete, 0x94_8c_82, x, 0.161, 5.731, 8.282, 0.564, 0.543);

    for (const s of [-1, 1]) {
        box(metal, GABLE_STEEL_COLOR, x + s * 2.459, 4.147, 6.923, 0.088, 1.386, 0.105);
    }

    box(matte, soot, x, 4.568, 6.937, 4.586, 1.469, 0.16);
    const timer = buildDepartureBoard(builder, 1, x, 7.056, 4.572);
    gates(builder, x, 2.068, 9);
    gates(builder, -17.514, 2.948, 5, PI * 0.5);

    for (const z of [-3.312, 0.122, 3.884]) {
        roofLights(builder, w - 1, z, 3.648);
    }

    box(matte, GABLE_TRIM_COLOR, -13.738, 1.435, -1.757, 0.169, 3.51, 7.129);
    box(matte, 0x46_53_4c, -14.301, 1.322, -2.408, 0.162, 3.581, 5.779);

    pose(-21.232, 0, 0, PI * 0.5, () => {
        const z = 0.017;
        box(matte, GABLE_PANEL_COLOR, 2.634, 3.291, z, 5.746, 1.698, 0.173);

        for (const s of [-1, 1]) {
            box(matte, GABLE_PANEL_COLOR, 2.664 + s * 2.293, 1.179, z, 1.089, 2.714, 0.173);
        }

        box(matte, 0xcf_d4_cf, -2.873, 3.328, z, 5.384, 1.653, 0.173);
        box(matte, GABLE_CRIMSON_COLOR, 2.606, 0.72, z + 0.083, 5.794, 0.108, 0.073);
        box(metal, GABLE_PANEL_COLOR, -5.41, 2.011, z, 0.191, 4.234, 0.169);
        buildGlazedEntryDoors(builder, 2.738, z + 0.153, 3.536, 0.113, 4);

        for (const s of [-1, 1]) {
            const innerX = -2.793 + s * 2.154;
            box(metal, GABLE_STEEL_COLOR, innerX, 0.652, -1.186, 0.071, 0.889, 0.092);

            rod(
                metal,
                GABLE_SHADOW_COLOR,
                [innerX, 1.045, -0.113],
                [innerX, -0.338, -5.803],
                0.071,
            );

            box(
                lamp,
                light(0xa6_ff_83, 1.56),
                -2.772 + s * 1.462,
                3.114,
                -1.432,
                1.42,
                0.09,
                0.191,
            );
        }

        buildBolshevoStairOpening(
            builder,
            -2.736,
            0.138,
            -0.331,
            4.835,
            6.211,
            builder.a + PI * 0.5,
        );

        box(matte, 0x38_4f_39, -2.764, 2.029, -6.629, 5.344, 4.241, 0.14);
    });

    pose(21.22, 0, 0, -PI * 0.5, () => {
        box(matte, GABLE_PANEL_COLOR, -1.267, 3.271, 0.04, 8.417, 1.596, 0.148);
        box(matte, GABLE_PANEL_COLOR, -4.878, 1.184, 0.04, 1.192, 2.695, 0.148);
        box(matte, GABLE_PANEL_COLOR, 1.207, 1.184, 0.04, 3.47, 2.695, 0.148);
        buildGlazedEntryDoors(builder, -2.373, 0.144, 3.689, 0.122, 4);

        box(matte, 0x67_68_63, 4.204, 1.914, 0.051, 2.598, 4.39, 0.17);
        buildWallMountedAcUnit(builder, 0.368, 3.116, 0.165);
    });

    for (const [u, v, a, width] of bolshevoShelters) {
        pose(u, builder.ground(u, v), v, a, () => layover(builder, width));
    }

    level(164);

    const poster = builder.graphic('through-train', 224, 135, (ctx, canvasWidth, canvasHeight) => {
        ctx.fillStyle = '#f6f7f0';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = '#a63132';
        ctx.fillRect(0, 0, canvasWidth, 18);
        ctx.fillStyle = '#424643';

        for (let i = 0; i < 12; i++) {
            for (let j = 0; j < 4; j++) {
                ctx.fillRect(4 + j * 55, 22 + i * 9, 47 - (i % 4) * 3, 3);
            }
        }
    });

    box(metal, GABLE_TRIM_COLOR, -5.364, 1.657, 5.718, 3.026, 1.866, 0.135);
    builder.panel(poster, 0xff_ff_ff, -5.364, 1.657, 5.795, 2.957, 1.813);
    level();
    return timer;
};

const platformHall = builder => {
    const {box, metal, matte, level, concrete, pose, rod, light, lamp} = builder;
    const w = 33.859;
    const d = 15.401;
    const h = 5.471;

    const s = 1.293,
        z = 7.613;

    let updateBoard;

    pose(0, 0, -z, PI, () => {
        updateBoard = buildBolshevoStreetEntrance(builder);
    });

    buildGabledRoof(builder, w + 1.484, d + 1.651, h, 7.982, 0x96_6b_51, GABLE_TRIM_COLOR, true, {
        '1': [0, 6.967, 0.884],
        '-1': [0, 3.492, 0.884],
    });

    box(matte, 0xb5_b3_a7, 0, h - 0.176, 0, w, 0.192, d);
    box(concrete, 0xa0_a2_97, 0, -0.078, 0, w, 0.331, d);
    box(concrete, 0xb4_b0_a7, 0, 0.615, 2.211, w, 1.338, 10.718);

    for (const k of [-1, 1]) {
        pose(16.881 * k, 0, 0, -k * PI * 0.5, () => {
            box(matte, 0xdc_d8_c9, 0, 2.603, 0, d, 5.817, 0.164);
            box(concrete, 0x88_84_79, 0, 0.277, 0.037, d, 0.568, 0.244);

            for (let j = 0; j < 12; j++) {
                box(metal, 0x9c_a3_a2, (j - 5.5) * 1.273, 2.788, 0.097, 0.012, 5.191, 0.019);
            }

            for (const y of [2.763, 4.994]) {
                box(metal, 0xa8_aa_a6, 0, y, 0.098, d, 0.02, 0.025);
            }

            for (const x of k === -1 ? [-4.916, -3.797, -2.638, 2.971, 4.412] : [-5.421, 4.009]) {
                buildWallMountedAcUnit(builder, x, 3.829, 0.158);
            }

            for (const x of k === -1 ? [-2.814, 2.959] : [-2.766, 3.288]) {
                box(metal, GABLE_SHADOW_COLOR, x, 1.138, 0.118, 1.082, 2.346, 0.086);

                box(
                    matte,
                    k === -1 ? 0x62_66_64 : 0xa6_9b_7a,
                    x,
                    1.137,
                    0.134,
                    0.988,
                    2.271,
                    0.082,
                );

                box(metal, silver, x - 0.359, 1.114, 0.206, 0.114, 0.077, 0.068);
            }
        });
    }

    for (const k of [-1, 1]) {
        pose(0, 0, k * z, k > 0 ? 0 : PI, () => {
            const street = k < 0;
            const base = street ? 0.093 : s;
            const end = street ? 6.31 : 7.357;

            buildGabledPortico(
                builder,
                0,
                0.149,
                street ? 2.846 : 2.141,
                street ? 12.784 : 16.138,
                street ? 4.133 : 5.076,
                street ? 7.337 : 8.547,
            );

            for (const side of [-1, 1]) {
                const mid = (end + w * 0.5) * 0.5 * side,
                    span = w * 0.5 - end;

                const pane = side === 1 ? 2.962 : 3.076;
                box(matte, 0xd9_d8_cd, mid, base + 0.286, 0, span, 1.417, 0.159);
                const top = base + 2.411;
                box(matte, 0xdd_dc_cd, mid, (h + top) * 0.5, 0, span, h - top + 0.032, 0.163);

                let xs;

                if (street) {
                    xs = side === 1 ? [7.965, 13.162] : [-13.762, -8.986];
                } else {
                    xs = side === 1 ? [10.262] : [-14.279, -9.491];
                }

                let u = -span * 0.5 + mid;

                for (const v of xs) {
                    const len = v - pane * 0.5 - u;
                    box(matte, 0xd4_d3_ca, u + len * 0.5, base + 1.695, 0, len, 1.462, 0.151);
                    buildFramedGlazing(builder, v, 0.005, pane, base + 0.986, top, 3, 0);
                    box(metal, GABLE_TRIM_COLOR, v, base + 0.96, 0.052, pane + 0.112, 0.075, 0.187);
                    box(matte, 0x91_8c_73, v, base + 1.686, -0.815, pane + 0.376, 1.727, 0.084);
                    u = v + pane * 0.5;
                }

                const len = span * 0.5 + mid - u;
                box(matte, 0xd4_d3_ca, u + len * 0.5, base + 1.695, 0, len, 1.462, 0.151);
                box(matte, 0x92_92_90, mid, base + 0.003, 0.078, span, 0.217, 0.112);

                for (let i = 1; i < 8; i++) {
                    box(
                        metal,
                        0xad_b2_af,
                        mid + span * (i / 8 - 0.5),
                        (h + top) * 0.5,
                        0.087,
                        0.013,
                        h - top - 0.045,
                        0.027,
                    );
                }
            }

            if (!street) {
                for (let i = -1; i <= 1; i++) {
                    buildGlazedEntryDoors(builder, i * 3.514 - 0.818, 0.033, 3.384, s, 4);
                }

                box(matte, GABLE_TRIM_COLOR, -6.801, s + 1.192, 0, 1.247, 2.537, 0.165);
                box(matte, GABLE_PANEL_COLOR, 5.923, s + 1.192, 0, 2.868, 2.537, 0.165);

                buildFramedGlazing(builder, 0, 0, end * 2, 4.183, h + 0.003, 12, 0);

                for (const u of [8.764, 11.798, 15.926]) {
                    buildWallMountedAcUnit(builder, u, 4.435, 0.1);
                }

                box(matte, soot, 13.943, 2.457, 0.093, 1.165, 2.373, 0.18);
                box(matte, GABLE_PANEL_COLOR, 13.943, 2.461, 0.124, 0.976, 2.199, 0.186);

                for (const i of [-1, 1]) {
                    box(metal, 0x56_59_57, 13.943, 2.632 + i * 0.079, 0.219, 0.748, 0.064, 0.048);
                }

                gates(builder, -0.321, -3.326, 13);
            }

            const top = street ? 7.123 : 8.326;
            const peak = street ? 7.334 : 8.544;
            const half = street ? 3.925 : 7.303;

            builder.skin(matte, GABLE_PANEL_COLOR, [
                [
                    [-half, h - 0.031, 0],
                    [half, h - 0.031, 0],
                ],
                [
                    [-0.001, peak, 0],
                    [0.001, peak, 0],
                ],
            ]);

            for (const i of [-1, 1]) {
                const u = (street ? 3.115 : 4.396) * i;

                rod(
                    metal,
                    GABLE_STEEL_COLOR,
                    [u, base + 2.762, 0.124],
                    [u, top - 1.602, 0.124],
                    0.089,
                );

                rod(
                    metal,
                    GABLE_STEEL_COLOR,
                    [u, base + 2.874, 0.124],
                    [u, top - 1.555, street ? 2.545 : 1.824],
                    0.083,
                );

                box(metal, GABLE_STEEL_COLOR, u, (h + base) * 0.5, 0.068, 0.117, h - base, 0.102);
            }

            roofLights(builder, w - 2, -2.912, h - 0.637);
        });
    }

    level(103);

    for (let i = -3; i <= 3; i++) {
        box(metal, GABLE_SHADOW_COLOR, i * 1.952, 3.088, 4.962, 0.085, 3.899, 0.087);
        box(lamp, light(0xff_e6_c6), i * 1.952, 4.821, 4.931, 1.623, 0.075, 0.117);
    }

    level();
    return updateBoard;
};

export const buildBolshevoStationHall = (builder, building) => {
    if (building.id === 119) {
        return northHall(builder, building);
    }

    if (building.id === 114) {
        return platformHall(builder, building);
    }

    if (building.id === 5780) {
        return buildBolshevoWaitingShelter(builder, building);
    }

    if (building.id === 5781) {
        return builder.pose(0, 0, 0, PI, () => buildBolshevoMarketKiosk(builder, building));
    }

    if (building.id === 5740 || building.id === 5870 || building.id === 117) {
        return buildBolshevoSouthGate(builder, building);
    }

    return buildBolshevoPlatformEntrance(builder, building);
};
