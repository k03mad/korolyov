import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {buildGlobusForecourt} from './globus-forecourt.js';
import {GLOBUS_FRONT, globusEntrances, globusWalkEdges} from './globus-plan.js';

const {PI} = Math;
const zinc = 0x9c_a5_a6;
const iron = 0x52_57_5a;
const slate = 0x4c_51_53;
const green = 0x28_7a_5b;
const white = 0xe6_e5_df;
const fire = 0xe5_45_0d;
const orange = 0xfb_6a_13;
const amber = 0xf5_a0_17;
const top = 10.421;
const eaves = 7.989;

const disk = (builder, color, x, y, z, r, d = 0.103, casing = 0x53_55_53) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.drum(builder.metal, casing, 0, 0, 0, r, d, r, 44);
            builder.drum(builder.matte, color, 0, d * 0.5 + 0.011, 0, r, 0.028, r, 44);
        },
        1,
        PI * 0.5,
    );
};

// draw the meridians, letter strokes and backing separately
const roundel = (builder, x, y, z, scale = 1) => {
    const {box, metal, lamp, panel, light} = builder;

    const badge = builder.graphic(
        'hypermarket emblem',
        1160,
        808,
        (ctx, w, h) => {
            ctx.translate(w * 0.5, h * 0.5);
            ctx.save();
            ctx.lineWidth = 28;
            ctx.strokeStyle = '#fefff3';
            ctx.fillStyle = '#199749';
            ctx.beginPath();
            ctx.ellipse(0, 0, 458, 378, 0, 0, 2 * PI);
            ctx.fill();
            ctx.stroke();
            ctx.lineWidth = 10;

            for (const n of [159, 321]) {
                ctx.beginPath();
                ctx.ellipse(0, 0, n, 378, 0, 0, 2 * PI);
                ctx.stroke();
            }

            for (const s of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(-362, 221 * s);
                ctx.quadraticCurveTo(0, 276 * s, 362, 221 * s);
                ctx.stroke();
            }

            ctx.restore();
            ctx.transform(1, 0, -0.153, 1, 0, 0);
            ctx.textAlign = 'center';
            ctx.font = '1000 414px Impact, Arial Narrow, Arial';
            ctx.lineWidth = 59;
            ctx.lineJoin = 'round';
            ctx.fillStyle = '#eb482a';
            ctx.strokeStyle = '#fffef5';
            ctx.strokeText('ГЛОБУС', 0, 145, 1058);
            ctx.fillText('ГЛОБУС', 0, 145, 1058);
        },
        true,
    );

    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            disk(builder, 0xf5_f2_e7, 0, 0, 0.137, 3.682, 0.284, 0x23_61_4a);
            box(metal, 0x32_59_4e, 0, 0, 0.134, 9.451, 2.939, 0.384);
            box(lamp, light(0x1e_8c_43), 0, -0.08, 0.332, 9.389, 3.111, 0.036);
            panel(badge, light(0xfa_fe_fa, 1.228), 0, 0, 0.384, 10.889, 7.838);
        },
        scale,
    );
};

const face = (builder, w, theme, seed = 0, base = -0.884) => {
    const {box, metal, matte, level} = builder;
    const colors = [0xd4_d8_db, 0xd1_d4_d7, 0xcf_d4_d9, 0xc8_d1_d6, 0xc1_c5_ca];
    box(matte, 0x87_8a_8b, 0, top * 0.451, -0.414, w, top + 0.849, 0.724);
    const n = Math.max(1, Math.round(w / 8.142));

    for (let j = 0; j < n; j++) {
        const u = w * ((j + 0.5) / n - 0.5);
        const col = colors[(j * 27 + seed) % colors.length];
        box(metal, col, u, (base + eaves) * 0.5, -0.161, w / n + 0.002, eaves - base, 0.316);

        const band = Array.isArray(theme)
            ? theme[Math.min(theme.length - 1, Math.floor((j * theme.length) / n))]
            : theme;

        box(metal, band, u, (top + eaves) * 0.5, -0.077, w / n + 0.001, top - eaves, 0.252);
    }

    box(metal, 0x93_9f_a1, 0, top, -0.012, w + 0.069, 0.122, 0.292);
    box(metal, 0xaa_b4_b8, 0, 0.204, 0.082, w + 0.019, 0.233, 0.247);
    box(metal, 0xb0_b9_be, 0, eaves - 0.042, 0.023, w, 0.057, 0.091);
    level(261);

    for (let j = 1; j < n; j++) {
        const u = w * (j / n - 0.5);
        box(metal, 0x7d_8b_8b, u, 3.983, 0.008, 0.024, 8.063, 0.044);
        box(metal, 0x93_99_99, u + 0.054, 4.031, 0.051, 0.056, 8.192, 0.174);
        box(metal, 0x8e_55_2c, u, 9.211, 0.052, 0.033, 2.439, 0.042);
    }

    for (let i = 1; i < 13; i++) {
        const colored = i > 9;

        box(
            metal,
            colored ? 0xa6_4e_18 : 0x81_8b_90,
            0,
            (eaves * i) / 10,
            colored ? 0.051 : 0.008,
            w,
            0.019,
            0.023,
        );
    }

    level();
};

const exit = (builder, x, y = 0, z = 0.028, width = 2.21) => {
    const {metal, matte, box, lamp, light} = builder;

    builder.pose(x, y, z, 0, () => {
        box(matte, 0x52_62_65, 0, 1.403, 0.022, width + 0.367, 3.036, 0.218);
        box(metal, white, 0, 1.432, 0.131, width + 0.252, 2.939, 0.047);
        buildShopInterior(builder, 12, 0, 1.464, 0.158, width, 2.768, 0, 0, 2.114, 0x8e_ad_a4);

        for (const i of [-1, 0, 1]) {
            box(metal, green, width * i * 0.5, 1.469, 0.199, 0.097, 2.803, 0.127);
            box(metal, green, 0, [0.087, 1.187, 2.802][i + 1], 0.192, width, 0.073, 0.125);
        }

        box(metal, 0x6a_6e_69, 0, 3.462, 0.172, 0.51, 0.189, 0.422);
        box(lamp, light(0xff_f1_d8), 0, 3.377, 0.234, 0.475, 0.058, 0.294);
        box(builder.concrete, 0xa3_9e_92, 0, 0.082, 0.351, width + 0.314, 0.159, 0.721);
        builder.level(175);

        for (const s of [-1, 1]) {
            box(metal, zinc, 0.162 * s, 1.343, 0.297, 0.041, 0.508, 0.059);
        }

        builder.level();
    });
};

const discs = (builder, x) => {
    const kitchen = x > 0;
    disk(builder, 0xf6_a3_18, x - 6.646, 4.503, 0.146, 2.563, 0.246, 0xc0_77_1f);
    disk(builder, 0xf0_58_1d, x + (kitchen ? 6.079 : 1.654), 5.431, 0.161, 1.84, 0.249, 0x94_31_12);

    disk(
        builder,
        0x16_84_4c,
        x + (kitchen ? 0.282 : 6.977),
        3.515,
        0.163,
        1.443,
        0.249,
        0x17_65_42,
    );
};

const glassFront = (builder, from, to, z = 0) => {
    const {metal, box} = builder;
    const w = to - from;
    const center = (from + to) * 0.5;
    const n = 12;

    for (let i = 0; i < 2; i++) {
        const u = from + w * (i + 0.5) * 0.5;

        buildShopInterior(
            builder,
            i === 0 ? 0 : 11,
            u,
            4.082,
            z + 0.114,
            w * 0.5,
            7.838,
            0,
            0,
            3.669,
            0xb0_bc_c4,
        );
    }

    for (let i = 0; i <= n; i++) {
        box(metal, green, from + (w * i) / n, 4.076, z + 0.188, 0.108, 8.089, 0.181);
    }

    for (const y of [0.185, 1.78, 2.941, 4.087, 5.632, 7.178, 7.966]) {
        box(metal, green, center, y, z + 0.189, w, 0.082, 0.179);
    }

    for (const x of [from + w * 0.192, to - w * 0.164]) {
        exit(builder, x, 0.029, z + 0.219, 2.113);
    }

    buildChannelLetters(
        builder,
        'РЕСТОРАН',
        center,
        9.167,
        z + 0.149,
        14.908,
        1.584,
        0xf6_f5_ee,
        0x70_71_6e,
        0.169,
    );
};

// an arched roof with a lattice of steel rafters projects over the pavement at each entrance
const canopy = (builder, x, z, a, span) => {
    const {metal, matte, lamp, light, box, pose, rod, level} = builder;

    pose(x, 0.041, z, a, () => {
        const half = span * 0.5;
        const depth = 9.364;
        const rise = u => 11.646 - 1.228 * (u / half) ** 2;
        const n = 20;

        const chain = v =>
            Array.from({length: n + 1}, (_, i) => {
                const u = span * (i / n - 0.5);
                return [u, rise(u), v];
            });

        builder.skin(metal, 0xb5_b6_b1, [chain(depth), chain(-0.694)]);
        const lower = v => chain(v).map(([pointX, y, pointZ]) => [pointX, y - 0.163, pointZ]);
        builder.skin(metal, 0x86_88_84, [lower(-0.697), lower(depth)]);
        builder.skin(metal, 0x66_70_74, [lower(depth), chain(depth)]);
        box(metal, 0x68_73_72, 0, 10.311, depth - 0.452, span - 0.331, 0.168, 0.172);
        box(metal, 0xbb_5c_2c, 0, 10.074, depth - 1.487, span - 0.542, 0.317, 0.35);

        for (const s of [-1, 1]) {
            const innerX = s * 5.249;
            box(metal, fire, innerX, 5.119, 5.311, 0.789, 10.538, 0.921);
            box(metal, 0xfa_aa_1e, innerX + s * 0.156, 5.118, 5.797, 0.459, 10.443, 0.057);
            box(metal, 0x7a_78_74, innerX, 0.342, 5.31, 0.896, 0.737, 1.037);
            box(metal, slate, innerX, 10.232, 3.94, 0.253, 0.352, 10.464);
            box(metal, 0x6c_73_6d, half * s, 10.383, 4.22, 0.177, 0.239, 10.236);
        }

        roundel(builder, 0, 6.984, 5.513, 0.788);
        box(metal, zinc, 0, 3.646, 1.83, 10.268, 0.416, 3.804);
        box(metal, 0x76_30_27, 0, 3.377, 3.624, 10.448, 0.517, 0.514);
        box(lamp, light(0xff_ee_d3), 0, 3.126, 3.832, 9.81, 0.056, 0.158);
        buildShopInterior(builder, 17, 0, 1.585, 3.747, 9.721, 3.099, 0, 0, 3.288, 0xa9_d0_c3);
        buildShopInterior(builder, 17, 0, 4.22, 0.289, 13.507, 7.822, 0, 0, 5.233, 0x7c_a1_b7);

        for (const s of [-1, 1]) {
            box(metal, green, s * 5.127, 1.659, 1.781, 0.162, 3.361, 3.978);

            buildShopInterior(
                builder,
                12,
                s * 5.218,
                1.643,
                1.971,
                3.651,
                3.189,
                -s * PI * 0.5,
                0,
                1.942,
                0x95_c6_b2,
            );

            box(metal, 0x37_79_64, s * 6.825, 4.035, 0.388, 0.162, 8.127, 0.194);
        }

        for (let i = -4; i <= 4; i++) {
            box(metal, green, i * 1.222, 1.609, 3.808, 0.117, 3.261, 0.116);
        }

        for (const y of [0.188, 2.319, 3.054]) {
            box(metal, green, 0, y, 3.837, 10.064, 0.098, 0.142);
        }

        for (const y of [2.499, 4.568, 6.492]) {
            box(metal, green, 0, y, 0.38, 13.654, 0.092, 0.183);
        }

        for (const i of [-2, -1, 0, 1, 2]) {
            box(metal, green, i * 2.675, 4.094, 0.393, 0.11, 8.036, 0.188);
        }

        builder.line(
            lamp,
            light(0xdf_f9_ff),
            chain(depth).map(([pointX, y, pointZ]) => [pointX, y - 0.084, pointZ + 0.062]),
            0.096,
            0.089,
        );

        level(247);

        for (const v of [0.37, 4.111, 8.586]) {
            for (let j = 1; j <= n; j++) {
                const u = ((j - 1) * span) / n - half;
                const innerX = u + span / n;

                const base = 10.184;

                rod(
                    metal,
                    slate,
                    [u, rise(u) - 0.181, v],
                    [innerX, rise(innerX) - 0.181, v],
                    0.082,
                    0.141,
                );

                rod(
                    metal,
                    iron,
                    [u, j % 2 ? base : rise(u) - 0.164, v],
                    [innerX, j % 2 ? rise(innerX) - 0.164 : base, v],
                    0.081,
                    0.087,
                );
            }

            box(metal, slate, 0, 10.124, v, span, 0.114, 0.169);

            for (const innerX of [-3.35, 0, 3.35]) {
                box(lamp, light(0xff_f3_d9), innerX, 9.995, v, 0.712, 0.104, 0.43);
            }
        }

        for (let i = 1; i < n; i++) {
            box(
                metal,
                0x72_78_70,
                (span * i) / n - half,
                rise((span * i) / n - half) - 0.208,
                4.179,
                0.053,
                0.077,
                10.153,
            );
        }

        for (const s of [-1, 1]) {
            for (let k = 0; k < 2; k++) {
                box(matte, 0x6a_73_6f, s * (5.93 + k * 0.784), 0.269, 4.292, 0.124, 0.678, 0.124);
                box(metal, 0xda_e2_de, s * (5.93 + k * 0.784), 0.576, 4.292, 0.133, 0.123, 0.143);
            }

            for (const d of [1.672, 3.192]) {
                box(metal, 0x4b_71_61, s * 5.292, 1.467, d, 0.131, 3.346, 0.162);
            }
        }

        level();
    });
};

const mainFace = builder => {
    const front = (a, b, theme, seed = 0) =>
        builder.pose((a + b) * 0.5, 0, GLOBUS_FRONT, 0, () => face(builder, b - a, theme, seed));

    front(-98.978, -62.91, [fire, fire, fire, orange]);
    front(-62.91, -47.48, fire, 1);
    front(-47.48, 81.817, [fire, orange, amber, amber, amber, amber, orange, fire], 4);

    builder.pose(0, 0, GLOBUS_FRONT, 0, () => {
        glassFront(builder, -91.614, -62.972);
        discs(builder, -33.134);
        discs(builder, 69.094);
        exit(builder, -0.617, 0.13);
        exit(builder, 50.481, 0.166);

        buildChannelLetters(
            builder,
            'ПЕКАРНЯ',
            -33.694,
            9.194,
            0.153,
            12.432,
            1.363,
            0xff_ff_ff,
            0x73_75_76,
            0.152,
        );

        buildChannelLetters(
            builder,
            'МЯСНОЙ ЦЕХ',
            2.352,
            9.167,
            0.151,
            18.617,
            1.389,
            0xff_ff_ff,
            0x73_75_76,
            0.148,
        );

        buildChannelLetters(
            builder,
            'МЯСНОЙ ЦЕХ',
            43.777,
            9.167,
            0.151,
            16.414,
            1.389,
            0xff_ff_ff,
            0x73_75_76,
            0.148,
        );

        buildChannelLetters(
            builder,
            'КУЛИНАРИЯ',
            68.84,
            9.174,
            0.153,
            15.931,
            1.354,
            0xff_ff_ff,
            0x73_75_76,
            0.152,
        );

        roundel(builder, 23.353, 7.237, 0.236, 1.412);
        addAddressPlate(builder, 'Коммунальная улица', '1', -94.461, 3.98, 0.221);
    });

    for (const {x, z, a, w} of globusEntrances) {
        if (a) {
            builder.pose(x, 0, z, a, () => face(builder, w, fire, 2));
        }

        canopy(builder, x, z, a, w);
    }
};

const loading = (builder, span, offset) => {
    const {metal, box, matte, lamp, light} = builder;
    const n = Math.max(1, Math.floor(span / 5.345));
    const step = span / n;

    for (let i = 0; i < n; i++) {
        const u = offset + step * (i + 0.5);
        box(metal, 0x35_36_39, u, 2.104, 0.094, 4.511, 4.881, 0.19);
        box(metal, 0x83_8a_91, u, 2.164, 0.225, 3.743, 3.986, 0.126);

        for (const s of [-1, 1]) {
            box(matte, 0x34_34_32, u + s * 2.013, 2.122, 0.428, 0.431, 4.118, 0.728);
            box(metal, 0x1e_1f_1f, u + s * 1.453, 0.363, 0.377, 0.317, 0.838, 0.446);

            box(
                lamp,
                light(s < 0 ? 0xc5_31_2e : 0xe9_b2_4d, 0.77),
                u + s * 2.303,
                1.698,
                0.151,
                0.078,
                0.152,
                0.089,
            );
        }

        box(metal, 0x24_25_22, u, 4.391, 0.387, 4.39, 0.571, 0.773);
        box(lamp, light(0xff_f3_bd), u, 5.092, 0.31, 0.735, 0.119, 0.531);
        builder.level(199);

        for (let loopIndex = 1; loopIndex < 9; loopIndex++) {
            box(metal, 0x4e_50_53, u, loopIndex * 0.419 + 0.254, 0.306, 3.691, 0.033, 0.049);
        }

        for (const dx of [-0.792, 0, 0.792]) {
            box(builder.glass, 0x47_51_59, u + dx, 2.149, 0.322, 0.571, 0.237, 0.054);
        }

        builder.level();
    }
};

export const buildGlobusHypermarket = builder => {
    const {metal, box, pose, level} = builder;

    const regular = [
        [-98.94, GLOBUS_FRONT],
        [-98.94, -65.71],
        [59.37, -65.71],
        [64.015, -82.714],
        [93.652, -82.714],
        [93.652, 63.231],
        [81.767, GLOBUS_FRONT],
    ];

    // the roof stops at the glass. The two porticoes have their own shadows under a light steel canopy
    buildGlassRoof(builder, regular, top, 0.172, 0xaa_b1_b4, 0x81_89_87);

    for (const [i, [x, z]] of regular.entries()) {
        if (!i) {
            continue;
        }

        const [u, v] = regular[i - 1];
        const w = Math.hypot(u - x, v - z);

        pose(0.5 * (u + x), 0, 0.5 * (v + z), Math.atan2(v - z, u - x), () => {
            if (i === 6) {
                return;
            }

            const rear = i > 1 && i < 5;

            let band;

            if (i === 5) {
                band = [fire, orange, amber, amber, orange, fire];
            } else {
                band = rear ? 0x9c_a6_a8 : [amber, amber, orange, fire];
            }

            face(builder, w, band, i === 4 ? 3 : i % 5);

            if (i === 5) {
                exit(builder, -49.133, 0.148);
                exit(builder, 21.431, 0.161);

                buildChannelLetters(
                    builder,
                    'МЯСНОЙ ЦЕХ',
                    -0.629,
                    9.184,
                    0.142,
                    17.796,
                    1.361,
                    0xff_ff_ff,
                    0x6a_6b_69,
                    0.148,
                );

                roundel(builder, 13.418, 7.218, 0.183, 1.434);
            }

            if (i === 1) {
                exit(builder, 33.274);
                exit(builder, -46.682);
                const innerX = -60.545;
                box(metal, 0x53_61_52, innerX, 3.803, 0.385, 13.236, 0.284, 0.913);

                for (let j = 0; j < 4; j++) {
                    exit(builder, innerX + (j - 1.5) * 3.29, 0.073, 0.037, 2.986);
                }
            }

            if (i === 2) {
                loading(builder, 18.576, -51.528);
                loading(builder, 33.385, -18.484);
                loading(builder, 35.917, 26.497);
                exit(builder, -65.874);

                for (const innerX of [65.46, 73.68]) {
                    box(metal, 0x89_93_91, innerX, 2.947, 1.737, 4.921, 6.014, 3.487);
                }
            }

            if (i === 4) {
                loading(builder, 22.728, -12.297);
            }

            level(355);

            for (let j = 0; j < Math.ceil(w / 24); j++) {
                const innerU = ((j + 0.316) * w) / Math.ceil(w / 24) - w * 0.5;

                if (rear) {
                    box(metal, 0x67_75_77, innerU, 4.275, 0.21, 0.214, 9.121, 0.209);
                }
            }

            level();
        });
    }

    mainFace(builder);

    for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 8; i++) {
            const x = (i - 3.5) * 21.56,
                z = (j - 1.5) * 29.73;

            const large = (i + j) % 3 === 0;
            const w = large ? 4.6 : 2.367;
            const d = large ? 8.115 : 2.175;
            box(metal, 0xc0_c1_b6, x, top + 0.373, z, w, 0.764, d);
            box(metal, 0x65_69_69, x, top + 0.765, z, w + 0.14, 0.188, d + 0.116);

            if (large) {
                for (let k = -1; k <= 1; k++) {
                    builder.drum(
                        metal,
                        0x30_34_36,
                        x,
                        top + 1.092,
                        z + 2.446 * k,
                        1.216,
                        0.314,
                        1.046,
                        13,
                    );
                }
            }
        }
    }

    buildGlobusForecourt(builder, globusWalkEdges);
};
