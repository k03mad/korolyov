import {
    buildGabledRoof,
    buildFramedGlazing,
    buildStationTravelSign,
    buildWallMountedAcUnit,
    buildGlazedEntryDoors,
    GABLE_STEEL_COLOR,
    GABLE_PANEL_COLOR,
    GABLE_SHADOW_COLOR,
    GABLE_CRIMSON_COLOR,
} from '../../../../city/architecture/gabled-facades.js';
import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';
import {createTicketWindowGraphic} from '../stations/concourses.js';

import {buildBolshevoProduceStalls} from './produce-stalls.js';
import {buildBolshevoStairOpening} from './stair-opening.js';

const {PI} = Math;
const silver = 0xb6_b8_af;
const lightBlue = 0x78_9b_ac;

// the low shelter has a closed back to the square and a canopy opening towards the tracks
export const buildBolshevoWaitingShelter = (builder, building) => {
    const {box, metal, matte, level, rod} = builder;
    const {w} = building;
    const cover = 0xb9_a9_89;
    const posts = 0x9a_9c_9a;
    const back = building.l * 0.5;
    const edge = -back + 0.29;
    box(metal, 0x82_86_88, 0, 2.214, back - 0.18, w, 4.827, 0.358);
    box(matte, 0xca_c5_b8, 0, 2.846, back - 0.377, w - 0.059, 3.396, 0.132);
    box(matte, 0xea_e1_c3, 0, 4.218, back - 0.418, w + 0.046, 0.786, 0.144);
    box(metal, 0x7d_71_5e, 0, 4.634, back - 0.237, w + 0.103, 0.068, 0.532);
    box(metal, 0x86_7c_6c, 0, 3.775, -0.281, w + 0.097, 0.118, building.l - 0.201);
    box(metal, cover, 0, 3.748, edge - 0.399, w + 0.144, 0.266, 0.154);

    for (const s of [-1, 1]) {
        box(metal, cover, s * (w * 0.5 + 0.016), 3.732, -0.269, 0.097, 0.255, building.l - 0.174);
    }

    for (const x of [-1, 0, 1]) {
        const u = x * (w * 0.5 - 0.323);
        box(metal, posts, u, 2.445, edge, 0.139, 2.634, 0.144);
        box(metal, posts, u, 3.638, -0.183, 0.134, 0.155, building.l - 0.391);
        box(metal, posts, u, 2.411, back - 0.446, 0.102, 2.616, 0.157);
        level(118);
        rod(metal, posts, [u, 3.109, edge], [u, 3.609, edge + 0.512], 0.07);
        box(metal, 0x62_61_58, u, 1.37, edge, 0.235, 0.247, 0.234);
        level();
    }

    level(174);

    for (let i = 1; i < 9; i++) {
        box(metal, 0x75_79_7b, w * (i / 9 - 0.5), 2.329, back + 0.007, 0.026, 4.54, 0.035);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, 0x9c_92_7e, 0, 1.818 + 0.521 * i, back - 0.443, w, 0.023, 0.019);
    }

    level();
};

const cashier = (builder, w, z, base) => {
    const {box, metal, matte, lamp, light, level} = builder;

    const poster = builder.graphic('bolshevo-schedule', 88, 156, (ctx, canvasWidth, h) => {
        ctx.fillStyle = '#eeedde';
        ctx.fillRect(0, 0, canvasWidth, h);
        ctx.fillStyle = '#526c90';
        ctx.fillRect(0, 0, canvasWidth, 18);

        for (let j = 0; j < 12; j++) {
            ctx.fillStyle = j % 3 ? '#445564' : '#a9614e';
            ctx.fillRect(8, 24 + j * 10, 74, 3);
        }
    });

    for (let i = -1; i <= 1; i++) {
        const u = i * w * 0.294;
        box(metal, GABLE_SHADOW_COLOR, u, base + 1.548, z, w * 0.253, 1.459, 0.137);

        if (!i) {
            builder.panel(poster, 0xff_ff_ff, u, base + 1.548, z + 0.087, w * 0.237, 1.368);
            continue;
        }

        builder.panel(
            createTicketWindowGraphic(builder),
            0xff_da_ae,
            u,
            base + 1.548,
            z + 0.083,
            w * 0.231,
            1.339,
        );

        box(metal, 0xa6_a5_9e, u, base + 1.027, z + 0.117, w * 0.256, 0.067, 0.311);
        box(matte, GABLE_SHADOW_COLOR, u, base + 1.092, z + 0.15, 0.319, 0.117, 0.148);
        box(lamp, light(0xff_ef_b4), u, base + 2.189, z + 0.11, w * 0.198, 0.069, 0.069);

        level(73);

        for (let j = -1; j < 2; j++) {
            box(metal, silver, u + j * 0.236, base + 1.669, z + 0.114, 0.021, 1.131, 0.019);
        }

        level();
    }
};

const sideTickets = builder => {
    const {box, matte, metal, lamp, light, rod, pose, concrete, level} = builder;

    const base = 0.462,
        eave = 3.588;

    const w = 12.442;
    const d = 6.874;
    box(concrete, 0xa1_9a_8a, 0, 0.137, 0, w, 0.617, d);
    box(matte, 0xc3_c4_b9, -1.856, 1.989, 0, w - 3.712, 3.349, d);
    buildGabledRoof(builder, w + 1.352, d + 1.279, eave, 4.582, 0x65_81_8c, 0x1e_6b_76, false);

    for (let i = 0; i < 9; i++) {
        box(metal, 0x8e_91_91, -6.14 + i * 1.065, 2.128, d * 0.5 + 0.016, 0.016, 2.917, 0.017);
    }

    box(matte, 0x81_85_84, -1.841, 0.557, d * 0.5 + 0.019, 8.666, 0.231, 0.059);
    buildWallMountedAcUnit(builder, 0.321, 2.583, d * 0.5 + 0.026);

    const scrawl = builder.graphic('bolshevo-marker', 392, 212, ctx => {
        ctx.strokeStyle = '#4b4d48';
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.lineWidth = 6;
        ctx.beginPath();

        for (let i = 0; i < 9; i++) {
            const x = 17 + i * 29,
                y = 153 - i * 3;

            ctx.moveTo(x, y);
            ctx.bezierCurveTo(x - 37, y - 66, x + 26, y - 80, x + 17, y + 14);
            ctx.quadraticCurveTo(x + 62, y - 148, x + 21, y + 8);
        }

        ctx.moveTo(218, 163);
        ctx.bezierCurveTo(353, 11, 308, 186, 241, 74);
        ctx.lineTo(316, 108);
        ctx.lineTo(285, 42);
        ctx.lineTo(354, 71);
        ctx.lineTo(314, 29);
        ctx.lineTo(376, 96);
        ctx.moveTo(242, 179);
        ctx.lineTo(367, 123);
        ctx.stroke();
    });

    scrawl.alphaTest = 0.376;
    level(103);
    builder.panel(scrawl, 0xb7_b9_b1, 1.491, 1.293, d * 0.5 + 0.055, 1.836, 1.138);
    level();

    pose(2.512, 0, 0, -PI * 0.5, () => {
        const r = 3.316;

        for (const s of [-1, 1]) {
            box(metal, silver, r * s, 2.014, 3.567, 0.134, 3.194, 0.153);
            rod(metal, GABLE_STEEL_COLOR, [r * s, 3.458, 3.563], [0, 4.306, 3.563], 0.106);
            box(metal, GABLE_PANEL_COLOR, s * r, 1.079, 1.895, 0.121, 1.278, 3.648);
            box(metal, GABLE_CRIMSON_COLOR, s * r, 1.732, 1.896, 0.076, 0.064, 3.752);
            rod(metal, GABLE_CRIMSON_COLOR, [r * s, 1.732, 3.761], [r * s, 1.217, 4.693], 0.063);
            box(metal, GABLE_PANEL_COLOR, r * s, 0.58, 4.584, 0.058, 1.233, 0.064);
        }

        box(metal, GABLE_STEEL_COLOR, 0, 3.491, 3.563, 6.712, 0.09, 0.093);
        box(lamp, light(0xff_ed_c5), 0, 3.243, 2.65, 2.544, 0.103, 0.233);

        for (let i = 0; i < 3; i++) {
            const top = base - i * 0.151;
            box(concrete, 0xab_a9_a4, 0, top - 0.176, 3.892 + i * 0.321, 6.819, 0.331, 0.369);
            box(matte, 0xfb_d0_52, 0, top - 0.055, 4.074 + i * 0.321, 6.789, 0.087, 0.033);
        }

        cashier(builder, 4.954, 0.003, base);

        buildStationTravelSign(
            builder,
            0,
            3.172,
            0.092,
            2.974,
            'Пригородные кассы',
            'Tickets',
            0.562,
        );

        level(174);

        for (const u of [1.731, 3.05]) {
            for (const z of [0.63, 2.834]) {
                box(metal, 0x27_60_4e, u, 1.565, z, 0.082, 2.258, 0.085);
            }

            box(metal, 0x27_60_4e, u, 1.252, 1.723, 0.063, 1.794, 2.134);

            builder.panel(
                getPavilionGlass(builder.w),
                lightBlue,
                u,
                2.347,
                1.726,
                2.143,
                0.584,
                PI * 0.5,
            );
        }

        box(metal, 0x20_5d_45, 2.397, 2.682, 1.702, 1.657, 0.137, 2.65);
        box(matte, 0xe5_e5_de, 2.403, 1.846, 2.891, 1.27, 1.188, 0.041);
        box(matte, 0x35_7a_aa, 2.403, 2.283, 2.924, 1.274, 0.208, 0.039);

        for (let i = 0; i < 8; i++) {
            box(matte, 0x6a_71_75, 2.415, 2.082 - 0.101 * i, 2.924, 1.083, 0.022, 0.027);
        }

        level();
    });
};

export const buildBolshevoSouthGate = (builder, building) => {
    if (building.id === 5870) {
        return sideTickets(builder);
    }

    const {box, metal, matte, lamp, light, rod, pose, level, concrete} = builder;
    const city = building.id === 5740;

    if (city) {
        buildBolshevoProduceStalls(builder);
    }

    const base = city ? 0.082 : 1.336;

    const {w} = building,
        d = building.l - 0.089,
        h = city ? 3.217 : 2.398,
        span = d - 0.36;

    const dir = city ? 1 : -1,
        y = base + h;

    pose(0, 0, 0, -dir * PI * 0.5, () => {
        const z = w * 0.5;
        const peak = y + (city ? 0.713 : 0.512);
        const roofD = d + (city ? 0.512 : 0.298);

        pose(0, 0, 0, PI * 0.5, () =>
            buildGabledRoof(
                builder,
                w + 1.167,
                roofD,
                y,
                peak,
                city ? 0x67_66_5e : 0x82_55_41,
                0x61_6d_71,
                false,
            ),
        );

        box(concrete, 0x86_83_79, 0, base - 0.182, 0, d, 0.461, w + 0.419);
        box(matte, 0x76_86_7e, 0, base + 1.14, -z + 0.082, d, h + 0.816, 0.171);
        box(matte, 0x35_4c_40, 0, base + 0.871, -z + 0.194, d - 0.187, 1.866, 0.104);

        for (const s of [-1, 1]) {
            pose(d * 0.5 * s, 0, 0, -PI * 0.5 * s, () => {
                box(matte, 0xb5_b7_ad, 0, base + 0.498, 0, w, 1.314, 0.193);
                box(metal, 0x93_98_8f, 0, base + 1.178, 0.036, w, 0.106, 0.236);

                buildFramedGlazing(
                    builder,
                    0,
                    0,
                    w,
                    base + 1.201,
                    y - 0.061,
                    10,
                    1,
                    GABLE_SHADOW_COLOR,
                );

                for (let i = 0; i <= 10; i++) {
                    box(
                        metal,
                        GABLE_PANEL_COLOR,
                        w * (i / 10 - 0.5),
                        base + 0.532,
                        0.137,
                        0.037,
                        1.253,
                        0.041,
                    );
                }

                for (const i of [1, 8, 9]) {
                    box(
                        metal,
                        GABLE_PANEL_COLOR,
                        w * (i / 10 - 0.45),
                        base + 1.739,
                        0.026,
                        w * 0.1,
                        1.17,
                        0.063,
                    );
                }
            });
        }

        for (let i = 0; i < 6; i++) {
            const v = z - 0.187 - (i * (w - 0.604)) / 5;
            box(metal, GABLE_STEEL_COLOR, 0, y - 0.089, v, d + 0.07, 0.103, 0.128);

            for (const s of [-1, 1]) {
                rod(
                    metal,
                    GABLE_STEEL_COLOR,
                    [s * d * 0.49, y - 0.086, v],
                    [0, peak - 0.174, v],
                    0.092,
                );
            }

            if (i % 2 === 0) {
                for (const s of [-1, 1]) {
                    box(
                        lamp,
                        light(0xac_ff_8f, 1.455),
                        s * d * 0.311,
                        y - 0.195,
                        v - 0.433,
                        0.157,
                        0.082,
                        1.15,
                    );
                }
            }
        }

        buildBolshevoStairOpening(
            builder,
            0,
            base + 0.067,
            z - 0.755,
            span,
            w - 1.482,
            builder.a - dir * PI * 0.5,
        );

        for (const s of [-1, 1]) {
            const x = s * (span * 0.5 - 0.14);
            box(metal, GABLE_SHADOW_COLOR, x, base + 0.452, z - 0.721, 0.061, 0.942, 0.084);

            rod(
                metal,
                0x65_69_64,
                [x, base + 0.932, z - 0.337],
                [x, base + 0.931, z - 0.984],
                0.048,
                0.047,
                7,
            );

            rod(
                metal,
                0x57_59_55,
                [x, base + 0.932, z - 0.983],
                [x, base - 0.177, z - 3.35],
                0.049,
                0.049,
                7,
            );

            rod(
                metal,
                0x44_4c_4a,
                [x, base + 0.677, z - 0.797],
                [x, base - 0.115, z - 2.484],
                0.04,
            );
        }

        level(143);

        for (const s of [-1, 1]) {
            box(matte, 0xda_c9_89, 0, base + 0.052, z - 0.512 + s * 0.109, span, 0.025, 0.056);
        }

        level();
    });
};

const platformBooth = builder => {
    const {box, matte, metal} = builder;
    box(matte, 0xb5_c0_ba, 0, 2.802, 0, 8.762, 3.547, 3.683);
    box(metal, GABLE_STEEL_COLOR, 0, 4.556, 0, 9.182, 0.117, 4.266);

    for (const s of [-1, 1]) {
        builder.pose(4.385 * s, 0, 0, -PI * 0.5 * s, () => cashier(builder, 3.461, 0, 1.302));
    }
};

export const buildBolshevoPlatformEntrance = (builder, building) => {
    if (building.id === 5816) {
        return platformBooth(builder, building);
    }

    const {box, metal, matte, lamp, light, rod, pose, concrete, level} = builder;
    const main = building.id === 118;
    const w = building.w - 0.221;
    const d = main ? 7.62 : building.l - 0.325;
    const base = 1.317;
    const y = main ? 4.433 : 4.268;
    const inset = main ? 1.812 : 1.157;
    const z = main ? -0.294 : 0;

    pose(0, 0, z, 0, () => {
        buildGabledRoof(
            builder,
            w + 0.592,
            d + 0.575,
            y,
            building.height - 0.139,
            main ? 0x9a_77_61 : 0x73_79_6b,
            0xc1_bf_b3,
            false,
        );

        box(concrete, 0x97_93_82, 0, 0.915, 0, w, 0.813, d);
        box(matte, 0xbb_bb_b1, 0, y - 0.163, 0, w - 2 * inset, 0.137, d);

        for (const s of [-1, 1]) {
            pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
                const len = w - 2 * inset;
                box(matte, 0xba_b9_ad, 0, base + 0.342, 0, len, 0.761, 0.142);

                buildFramedGlazing(
                    builder,
                    0,
                    0,
                    len,
                    base + 0.716,
                    y - 0.111,
                    Math.ceil(len / 1.741),
                    0,
                );

                box(matte, GABLE_CRIMSON_COLOR, 0, base + 0.537, 0.081, len, 0.055, 0.049);

                for (let i = -1; i <= 1; i++) {
                    box(
                        matte,
                        GABLE_PANEL_COLOR,
                        i * len * 0.353,
                        base + 1.052,
                        0.011,
                        1.957,
                        2.713,
                        0.149,
                    );
                }
            });

            pose(s * (w * 0.5 - inset), 0, 0, -s * PI * 0.5, () => {
                const open = d * 0.277;

                for (const i of [-1, 1]) {
                    buildGlazedEntryDoors(
                        builder,
                        i * open,
                        0.026,
                        d * 0.358,
                        base,
                        main ? 3 : 2,
                        2.136,
                    );

                    box(
                        metal,
                        GABLE_PANEL_COLOR,
                        i * (d * 0.5 - 0.233),
                        base + 1.498,
                        inset - 0.231,
                        0.148,
                        y - base,
                        0.181,
                    );

                    rod(
                        metal,
                        silver,
                        [0, building.height - 0.346, inset - 0.248],
                        [i * d * 0.5, y - 0.214, inset - 0.248],
                        0.089,
                    );

                    rod(
                        metal,
                        silver,
                        [i * d * 0.262, y - 0.226, inset - 0.248],
                        [0, building.height - 0.345, inset - 0.248],
                        0.071,
                    );
                }

                buildFramedGlazing(builder, 0, 0.13, d * 0.186, base + 0.431, y - 0.251, 2, 1);
                buildFramedGlazing(builder, 0, 0.014, d, base + 2.674, y - 0.082, 6, 0);
                box(metal, silver, 0, y - 0.191, inset - 0.245, d, 0.102, 0.127);
                box(lamp, light(0xfd_f6_dc), 0, y - 0.299, 0.415, 1.577, 0.091, 0.143);
            });
        }

        level(153);

        for (let i = -2; i <= 2; i++) {
            const u = i * (d / 5);
            box(metal, GABLE_PANEL_COLOR, 0, base + 0.578, u, 1.324, 1.21, 0.227);
            box(metal, GABLE_SHADOW_COLOR, 0, base + 1.24, u, 1.365, 0.174, 0.26);

            box(
                lamp,
                light(i % 2 ? 0xf3_56_35 : 0x63_ff_e1),
                -0.668,
                base + 1.102,
                u,
                0.059,
                0.089,
                0.091,
            );
        }

        level();
    });
};

// the fenced walk follows the widening deck from the covered subway stairs to the glass hall
export const buildBolshevoPlatformCorridor = (builder, station, section) => {
    const {box, rod, metal, level} = builder;
    const start = -station.length * 0.5 + 16.922;
    const end = start + 36.726;
    const n = 17;

    for (const s of [-1, 1]) {
        let previous;

        for (let i = 0; i <= n; i++) {
            const t = start + ((end - start) * i) / n;
            const margin = i < n - 4 ? 0.782 : 0.782 - (i - n + 4) * 0.141;
            const point = section(t, s * (0.5 * station.section(t) - margin));
            const {x, y, z} = point;
            box(metal, 0x82_8e_8e, x, y + 0.932, z, 0.115, 1.947, 0.101, point.a);

            if (previous) {
                const p = previous;

                const edge = h => [
                    [p.x, p.y + h, p.z],
                    [x, y + h, z],
                ];

                builder.skin(metal, 0xc0_c6_be, [edge(0.141), edge(1.472)]);
                level(192);

                for (const h of [0.151, 1.383, 1.816]) {
                    rod(metal, 0x8e_98_98, [p.x, p.y + h, p.z], [x, y + h, z], 0.054, 0.06);
                }

                level();
            }

            previous = point;
        }
    }
};
