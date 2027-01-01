import {Color} from 'three';

import {
    buildCondenser,
    addAddressPlate,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGlassRibbon,
    getCumulativeLengths,
    buildGlassRoof,
} from '../../../../city/architecture/curtain-wall.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    crescentStairFrame,
    crescentForecourtEdge,
    crescentCourtyardEdge,
    getCrescentSide,
    labSteps,
    columnOffsets,
    porticoDepth,
} from './crescent-plan.js';

const {PI} = Math;
const h = 2.963;
const base = 0.691;
const podium = base + 2 * h;
const crown = base + 17 * h;
const roof = 54.177;
const overhang = base + 15 * h - 0.527;
const pale = new Color(0xf1_f9_ff).multiplyScalar(1.181);
const smoke = 0xe4_e1_d9;
const ash = 0xb2_a5_9a;
const mustard = 0xda_b8_5e;
const grey = 0x9c_a4_a7;
const plate = {tile: wallFinish.painted, width: 0, color: pale};

const between = (builder, [x, z], [u, v], fn) => {
    const w = Math.hypot(u - x, v - z);
    builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => fn(w));
};

const band = (builder, points, y, top, mat, col) => {
    const arc = getCumulativeLengths(points);

    const strip = stripHeight =>
        points.map(([x, z], i) => [x, stripHeight, z, arc[i], stripHeight]);

    builder.skin(mat, col, [strip(y), strip(top)]);
};

const blank = (builder, w, from, to, color = pale, z = 0) => {
    buildElevation(builder, {...plate, w: w + 0.012, z, base: from, h: to - from, color});
};

// two landings per storey, alternating diagonal bands in the middle stairwell
const stair = (builder, w, center) => {
    const {box, metal, panel, matte} = builder;
    blank(builder, w, podium, roof);
    box(builder.plaster, 0xc0_ad_9e, 0, 3.027, -0.058, w, 7.218, 0.133);

    const n = center ? 6 : 4,
        rows = center ? 26 : 30;

    const side = center ? 1.291 : 1.238;

    const point = (x, y) => {
        panel(matte, 0x77_6a_5c, x, y + 0.015, 0.026, 0.594, 0.752);
        panel(builder.glass, 0x22_29_33, x, y, 0.048, 0.502, 0.664);
        builder.level(211);
        box(metal, 0xb4_b3_a5, x, y - 0.346, 0.058, 0.559, 0.034, 0.128);
        builder.level();
    };

    for (let i = 0; i < rows; i++) {
        const run = (i + 9) % 11;

        for (let j = 0; j < n; j++) {
            if (center && run > 1 && run < 10 && Math.abs(j - run + 3.311) < 1.575) {
                continue;
            }

            if (center && run <= 1 && j === 0) {
                continue;
            }

            point(side * (j - (n - 1) * 0.5), podium + h * (i * 0.5 + 0.249));
        }
    }

    for (let j = 0; j < (center ? 5 : 2); j++) {
        const x = center ? (j - 2) * 1.522 : (j - 0.5) * 3.154;
        point(x, roof - 2.067);

        if (center) {
            for (let k = 0; k < 2; k++) {
                point(x, overhang + 1.173 + k * 3.007);
            }
        }
    }

    if (center) {
        for (let i = 0; i < 4; i++) {
            const len = i === 3 ? 15.453 : 13.578;
            const y = overhang - 0.259 + i * 3.201;
            box(matte, mustard, 0, y, 1.377, len, 1.365, 0.762);
            box(metal, 0xd4_c3_94, 0, y + 0.668, 1.393, len + 0.112, 0.071, 0.879);

            if (i < 3) {
                box(builder.plaster, pale, 0, y + 1.548, 0.604, len, 1.949, 0.422);
            }

            for (let j = -2; j <= 2; j++) {
                if (i > 2) {
                    continue;
                }

                const x = j * 1.482;
                panel(matte, 0x7d_77_72, x, y + 1.647, 0.836, 0.671, 0.913);
                panel(builder.glass, 0x19_1d_21, x, y + 1.594, 0.869, 0.543, 0.804);
            }
        }
    }
};

const services = (builder, w, side) => {
    const {metal, box, matte, light, level} = builder;
    const n = 6;
    box(builder.plaster, 0xb1_9d_94, 0, 2.944, -0.074, w, 7.353, 0.128);

    const shop = (x, y, z, k, a, b) => {
        buildShopInterior(builder, k, x, y, z, a, b, 0, 0, 2.933, 0x91_93_98);

        for (const s of [-1, 0, 1]) {
            box(metal, 0xd4_d3_ca, x + s * a * 0.497, y, z + 0.055, 0.079, b, 0.077);
        }

        for (const v of [-0.5, 0.269, 0.5]) {
            box(metal, 0xda_d7_ca, x, y + b * v, z + 0.055, a, 0.077, 0.081);
        }
    };

    for (let i = 0; i < n; i++) {
        const x = ((i - 2.5) * w) / n;
        shop(x, 4.981, 0.027, side > 0 ? 4 : 9, w / n - 0.268, 1.837);

        if (i === 2 || i === 3) {
            continue;
        }

        shop(x, 1.77, 0.028, [5, 12, 8, 7, 24, 7][i], w / n - 0.579, 1.929);
    }

    box(matte, 0x91_85_7c, 0, 0.014, 0.078, w, 0.98, 0.171);
    box(matte, 0xca_c0_b9, 0, podium - 0.124, 0.073, w + 0.012, 0.489, 0.333);

    const stone = 0xb3_7e_5b;
    const coping = 0xc6_b4_ae;
    box(builder.concrete, coping, 0, 3.126, 0.373, 4.147, 0.247, 1.078);

    for (let i = 0; i < 16; i++) {
        const a = (i - 8) * 0.45;
        const b = a + 0.45;
        const z = porticoDepth((a + b) * 0.5);
        box(builder.plaster, coping, a + 0.225, 6.253, z * 0.5, 0.451, 0.693, z);

        between(builder, [a, porticoDepth(a)], [b, porticoDepth(b)], span => {
            box(builder.plaster, coping, 0, 6.253, -0.085, span + 0.017, 0.707, 0.252);
            box(metal, grey, 0, 6.593, 0.032, span + 0.032, 0.087, 0.128);
        });
    }

    for (const x of columnOffsets) {
        builder.drum(
            builder.concrete,
            stone,
            x,
            2.743,
            porticoDepth(x) - 0.323,
            0.208,
            6.407,
            0.208,
            12,
        );
    }

    for (const s of [-1, 1]) {
        shop(s * 0.986, 1.682, 0.154, 7, 1.912, 2.226);

        box(metal, stone, s * 1.873, 3.758, 0.875, 0.051, 1.057, 0.061);
        box(metal, stone, 0, 3.744 + s * 0.462, 0.865, 3.766, 0.047, 0.054);
        box(metal, stone, s * 1.131, 3.739, 0.884, 0.028, 0.575, 0.043);
        box(metal, stone, 0, 3.744 + s * 0.266, 0.88, 2.278, 0.026, 0.047);
    }

    box(builder.lamp, light(0xfc_df_bc, 0.772), 0, 5.891, 0.728, 1.269, 0.047, 0.232);
    level(224);

    const entrance = (x, caption, width) => {
        shop(x, 1.617, 0.163, 7, 1.856, 2.447);

        for (const dx of [-0.111, 0.111]) {
            box(metal, grey, x + dx, 1.482, 0.315, 0.041, 0.49, 0.105);
        }

        builder.panel(builder.letters(caption), smoke, x, 3.291, 0.247, width, 0.326);

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                ash,
                x,
                0.083 - i * 0.124,
                0.682 + 0.293 * i,
                2.553,
                0.628,
                1.108,
            );
        }

        for (const s of [-1, 1]) {
            const a = x + s * 1.193;

            builder.line(
                metal,
                grey,
                [
                    [a, 0.096, 1.844],
                    [a, 1.011, 1.844],
                    [a, 1.343, 1.173],
                    [a, 1.343, 0.155],
                ],
                0.048,
            );
        }
    };

    if (side < 0) {
        entrance(-4.626, 'proyavlenie', 2.399);
        builder.panel(builder.letters('САЛОН КРАСОТЫ'), smoke, -4.626, 3.009, 0.204, 2.277, 0.147);

        for (let i = 0; i < 18; i++) {
            const color = [0x92_17_41, 0xe2_c4_d8, 0xbb_1a_4b, 0x68_17_3e][i % 4];

            builder.drum(
                builder.matte,
                color,
                -6.018 + 0.164 * i,
                2.825 + Math.sin(4 * i) * 0.041,
                0.236,
                0.123,
                0.156,
                0.152,
                6,
            );
        }

        for (const [x, title] of [
            [-2.612, 'СТУДИЯ'],
            [-1.056, 'ЗАГАРА'],
            [1.056, 'СТУДИЯ'],
            [2.616, 'КРАСОТЫ'],
        ]) {
            builder.pose(x, 6.247, porticoDepth(x) + 0.085, -Math.asin(x / 4.321), () => {
                builder.panel(
                    builder.letters(title),
                    smoke,
                    0,
                    0,
                    0.022,
                    Math.abs(x) > 2 ? 1.856 : 1.474,
                    0.466,
                );
            });
        }
    } else {
        builder.panel(builder.letters('Ваш'), 0x23_83_9c, -5.941, 3.619, 0.241, 0.579, 0.236);
        builder.orb(metal, 0x24_79_8c, -6.758, 3.33, 0.165, 0.433, 0.411, 0.106, 6);

        for (const s of [-1, 1]) {
            builder.orb(metal, smoke, -6.758 + s * 0.106, 3.324, 0.251, 0.13, 0.237, 0.081, 9);
        }

        entrance(-4.611, 'СТОМАТОЛОГ', 3.367);
        box(metal, 0x1d_56_b0, 5.816, 3.282, 0.132, 6.269, 0.581, 0.128);
        entrance(4.024, 'Магазин учебных технологий', 2.504);
        builder.panel(builder.letters('МИР ПРОСВЕЩЕНИЯ'), smoke, 7.114, 3.286, 0.239, 3.365, 0.316);
    }

    for (const s of [-1, 1]) {
        box(metal, 0xa1_95_88, s * (w * 0.5 - 0.259), 2.779, 0.16, 0.098, 6.359, 0.149);
    }

    level();
};

const flats = (builder, w, s, seed) => {
    const {box, metal} = builder;
    const steps = 7;

    buildElevation(builder, {
        ...plate,
        w,
        base: podium,
        h,
        rows: 13,
        n: steps,
        width: 1.281,
        height: 1.69,
        seed,
        color: smoke,
    });

    const depth = 2.11;

    box(
        builder.plaster,
        0xd1_cd_c9,
        0,
        overhang + 0.137,
        depth * 0.5,
        w + 0.037,
        0.327,
        depth + 0.019,
    );

    box(metal, 0xb7_b2_aa, 0, overhang + 0.096, depth, w + 0.121, 0.209, 0.132);
    blank(builder, w, overhang + 0.208, crown + 1.118, pale, depth - 0.198);

    buildGlassRibbon(
        builder,
        [
            [-w * 0.5, depth],
            [w * 0.5, depth],
        ],
        overhang + 0.248,
        crown + 0.511,
        {n: 24, rows: 2, unit: 6, recess: 0.742, home: true, tint: 0xf9_f6_ec, seed: seed + 0.127},
    );

    blank(builder, w, crown + 0.483, roof, pale, depth);

    for (const i of [-1, 1]) {
        builder.pose(i * w * 0.5, 0, depth * 0.5, -i * PI * 0.5, () =>
            blank(builder, depth, overhang, roof),
        );
    }

    for (const k of [-1, 0, 1]) {
        builder.panel(
            builder.glass,
            0x44_46_45,
            k * w * 0.341,
            roof - 1.742,
            depth + 0.026,
            0.572,
            0.564,
        );
    }

    for (const [j, l] of s < 0
        ? [
              [0, 5],
              [2, 8],
              [6, 10],
              [4, 12],
              [2, 14],
              [1, 8],
          ]
        : [
              [1, 3],
              [2, 8],
              [5, 11],
              [1, 12],
              [3, 12],
              [6, 4],
              [4, 14],
          ]) {
        buildCondenser(
            builder,
            ((j - 3.34) * w) / steps,
            base + l * h + 0.304,
            0.016,
            l % 2 ? -1 : 1,
            0.749,
        );
    }

    services(builder, w, s);
};

const buildLabEntrance = (builder, points) => {
    const {box, metal, panel, concrete, level} = builder;

    for (let i = labSteps.start; i < labSteps.end; i++) {
        between(builder, points[i], points[i + 1], w => {
            for (let j = 0; j < 3; j++) {
                const stepHeight = 0.459 - j * 0.132;
                const z = labSteps.depth - (2 - j) * 0.321;
                box(concrete, ash, 0, stepHeight - 0.465, z * 0.5, w + 0.184 * z, 0.93, z);
            }

            const color = [
                0xb2_45_46, 0xd7_79_35, 0xdb_c1_34, 0x38_98_41, 0x29_89_b4, 0x36_4d_8f, 0x81_42_9b,
            ][(i - 5) % 7];

            box(metal, color, 0, 5.082, 0.191, w + 0.063, 1.438, 0.24);
            builder.panel(builder.glass, 0x86_91_93, 0, 5.084, 0.336, w - 0.084, 1.32);
            const door = i >= 8 && i <= 11;
            const y = door ? 1.794 : 2.141;
            const panelHeight = door ? 2.667 : 1.955;
            box(metal, smoke, 0, y, 0.257, w + 0.066, panelHeight, 0.209);

            buildShopInterior(
                builder,
                7,
                0,
                y,
                0.371,
                w - 0.097,
                panelHeight - 0.292,
                0,
                0,
                2.481,
                0x88_96_9e,
            );

            box(metal, smoke, 0, 2.719, 0.389, w, 0.083, 0.115);

            if (door) {
                box(metal, grey, i % 2 ? -0.293 : 0.293, 1.514, 0.451, 0.039, 0.381, 0.155);
            }
        });
    }

    level(225);

    between(builder, points[5], points[8], () => {
        box(metal, 0x24_3d_78, 0, 2.862, 0.623, 1.479, 0.499, 0.155);
        panel(builder.letters('OZON'), smoke, 0, 2.866, 0.717, 1.393, 0.432);
    });

    between(builder, points[7], points[12], () => {
        panel(builder.letters('ИМУНКОМ'), 0x1b_7f_c6, 0.201, 4.162, 0.515, 2.379, 0.422);
        panel(builder.letters('АНАЛИЗЫ'), smoke, 0.261, 3.737, 0.49, 2.213, 0.356);

        for (const s of [-1, 1]) {
            box(
                metal,
                s < 0 ? 0x14_48_a7 : 0x17_97_d9,
                -1.452 + s * 0.141,
                3.976,
                0.461 + 0.041 * s,
                0.367,
                0.627,
                0.134,
                0,
                0,
                -s * 0.459,
            );
        }
    });

    level();
};

const north = builder => {
    const {box, metal, matte} = builder;
    const fore = crescentForecourtEdge.toReversed();

    builder.pose(0, 0, -0.958, PI, () => {
        stair(builder, 9.574, true);
        box(matte, 0x91_78_6c, 0, 5.017, 0.017, 9.581, 3.116, 0.122);
        box(builder.plaster, 0xc5_b6_ab, 0, 1.756, 0.316, 9.632, 3.544, 0.683);

        for (let i = -1; i <= 1; i++) {
            buildShopInterior(
                builder,
                9,
                i * 3.054,
                5.027,
                0.136,
                2.813,
                1.946,
                0,
                0,
                1.615,
                0x5c_63_66,
            );
        }

        box(metal, grey, 0, podium - 0.196, 0.254, 9.838, 0.438, 0.743);
        box(metal, 0x80_6f_66, 0, 0.206, 0.664, 9.632, 0.694, 0.091);
        box(metal, 0x1d_36_70, -1.654, 3.115, 0.781, 6.212, 0.593, 0.131);

        builder.panel(
            builder.letters('АНАЛИЗЫ • УЗИ • ТЕРАПИЯ'),
            smoke,
            -2.729,
            3.111,
            0.861,
            3.92,
            0.367,
        );

        builder.panel(builder.letters('МЕДИЦИНСКИЙ'), smoke, 0.329, 3.253, 0.868, 1.913, 0.199);
        builder.panel(builder.letters('ЦЕНТР ИМУНКОМ'), smoke, 0.329, 2.993, 0.868, 1.868, 0.219);
        box(metal, smoke, 0.319, 1.609, 0.753, 1.983, 2.417, 0.137);

        for (const s of [-1, 1]) {
            buildShopInterior(
                builder,
                7,
                0.319 + s * 0.473,
                1.666,
                0.839,
                0.823,
                2.134,
                0,
                0,
                2.306,
                0x6b_77_7e,
            );

            box(metal, grey, 0.319 + s * 0.169, 1.613, 0.879, 0.053, 0.48, 0.089);
        }

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                ash,
                0.319,
                0.107 - i * 0.128,
                1.334 + i * 0.286,
                2.573,
                0.64,
                1.151,
            );
        }

        for (const s of [-1, 1]) {
            const x = 2.86 * s;

            buildShopInterior(
                builder,
                s > 0 ? 12 : 5,
                x,
                1.896,
                0.691,
                2.913,
                1.89,
                0,
                0,
                2.255,
                0x8c_88_85,
            );

            for (let j = -2; j <= 2; j++) {
                box(metal, grey, x + j * 0.73, 1.93, 0.738, 0.071, 1.955, 0.118);
            }

            box(metal, grey, x, 2.371, 0.778, 2.936, 0.058, 0.079);
            box(metal, 0xe2_dd_d1, x, 0.96, 0.696, 3.109, 0.117, 0.273);
        }
    });

    for (const s of [-1, 1]) {
        const {pier, round: points, face} = getCrescentSide(s, 18);

        const line = (left, right, fn) =>
            s < 0 ? between(builder, left, right, fn) : between(builder, right, left, fn);

        const end = face.at(-1);
        const at = points.at(-1);
        const seed = 0.5 + 0.327 * s;

        const wall = (a, b) =>
            line(a, b, w => {
                blank(builder, w, -0.421, roof, 0xf5_f2_ee);
                box(metal, grey, 0, roof - 0.084, 0.019, w + 0.089, 0.174, 0.179);
            });

        wall(pier[0], pier[1]);
        line(pier[1], pier[2], w => flats(builder, w, s, seed));
        wall(pier[2], pier[3]);

        line(pier[3], pier[4], w => {
            stair(builder, w, false);

            for (let i = -1; i <= 1; i++) {
                const x = i * 2.373;

                buildShopInterior(
                    builder,
                    i === 1 ? 13 : 9,
                    x,
                    4.986,
                    0.04,
                    2.102,
                    1.638,
                    0,
                    0,
                    2.331,
                    0x66_64_62,
                );

                box(metal, 0xd4_d7_d4, x, 4.991, 0.088, 0.068, 1.752, 0.056);
                box(metal, 0xd4_d7_d4, x, 4.191, 0.086, 2.212, 0.091, 0.092);
                box(metal, grey, x, 1.516, 0.064, 0.686, 0.685, 0.072);
                builder.panel(builder.glass, 0x3f_45_4a, x, 1.501, 0.112, 0.573, 0.552);
            }

            box(builder.matte, 0x97_84_77, 0, 0.182, 0.053, w, 1.252, 0.163);

            if (s < 0) {
                box(metal, smoke, 0, 3.139, 0.147, 3.247, 0.568, 0.113);

                builder.panel(
                    builder.letters('WILDBERRIES'),
                    0xb4_21_92,
                    0,
                    3.146,
                    0.216,
                    3.042,
                    0.422,
                );

                buildShopInterior(
                    builder,
                    24,
                    0,
                    1.532,
                    0.183,
                    1.872,
                    2.436,
                    0,
                    0,
                    2.227,
                    0x7d_8c_9a,
                );

                box(metal, smoke, 0, 1.522, 0.229, 0.082, 2.466, 0.094);

                for (let j = 0; j < 3; j++) {
                    box(
                        builder.concrete,
                        ash,
                        0,
                        0.056 - 0.133 * j,
                        0.714 + 0.353 * j,
                        2.527,
                        0.632,
                        1.324,
                    );
                }

                addAddressPlate(builder, 'ул. 50-летия ВЛКСМ', '4Г', 3.36, 3.009, 0.118);
            }
        });

        wall(pier[4], points[0]);
        wall(at, end);

        if (s > 0) {
            points.reverse();
        }

        band(builder, points, -0.51, podium, builder.plaster, 0xc6_b4_aa);
        band(builder, points, crown, roof, builder.plaster, 0xfc_f9_f6);

        buildGlassRibbon(builder, points, podium, crown, {
            n: 17,
            rows: 15,
            unit: 5,
            recess: 0.645,
            home: true,
            tint: 0xe4_dd_cf,
            seed,
        });

        const cut = dy => points.map(([x, z]) => [x + (x - 35.953 * s) * dy, z + (z + 1.052) * dy]);

        for (const y of [0.68, podium - 0.937, podium + 0.043, crown + 0.079, roof]) {
            const q = cut(0.041);

            builder.line(
                metal,
                y === roof ? grey : 0xc6_b6_ad,
                q.map(([x, z]) => [x, y, z]),
                0.187,
                0.183,
            );
        }

        const low = cut(0.002);

        for (let i = 2; i < points.length - 2; i += 4) {
            if (s < 0 && i >= labSteps.start && i < labSteps.end) {
                continue;
            }

            between(builder, low[i], low[i + 1], w => {
                box(matte, 0xb6_b8_bf, 0, 3.02, 0.067, w, 0.899, 0.182);
                builder.panel(builder.glass, 0x4c_52_53, 0, 3.021, 0.17, w - 0.164, 0.691);
            });
        }

        if (s < 0) {
            buildLabEntrance(builder, points);
        }

        for (const i of [1, 6, 9, 13, 16]) {
            between(builder, points[i], points[i + 1], () =>
                buildCondenser(
                    builder,
                    0,
                    base + (0.297 + [2, 4, 8, 10, 14][i % 5]) * h,
                    0.034,
                    s,
                    0.727,
                ),
            );
        }

        wall(end, crescentCourtyardEdge.at(s > 0 ? -1 : 0));
    }

    builder.line(
        metal,
        0x97_83_78,
        fore.map(([x, z]) => [x, 3.49, z]),
        0.157,
        0.284,
    );
};

const rear = builder => {
    const {box, metal, matte} = builder;

    for (let i = 0; i < crescentCourtyardEdge.length - 1; i++) {
        between(builder, crescentCourtyardEdge[i], crescentCourtyardEdge[i + 1], w => {
            const seed = 0.08127 + 0.1543 * i;
            const lobby = i === 5 || i === 10;
            const wide = lobby || i === 4 || i === 11;
            const stairs = i === 7 || i === 8;
            let n;

            if (lobby) {
                n = 3;
            } else {
                n = stairs ? 2 : 1;
            }

            let width;

            if (wide) {
                width = 4.612;
            } else if (stairs) {
                width = 1.443;
            } else {
                width = w > 2.669 ? Math.min(3.133, w - 0.879) : 0;
            }

            const z = wide ? -0.023 : 0;
            const shade = stairs ? pale : 0xef_f8_ff;

            buildElevation(builder, {
                ...plate,
                kind: wallStyle.modern,
                w: w + 0.012,
                base: lobby ? base + h : base,
                h,
                rows: lobby ? 16 : 17,
                n,
                z,
                width,
                height: 1.621,
                color: shade,
                seed,
            });

            blank(builder, w, crown, roof, shade, z);
            box(builder.concrete, 0x93_84_79, 0, 0.029, z - 0.05, w + 0.027, 1.486, 0.126);
            box(matte, 0xb8_a7_9a, 0, base + 0.061, z + 0.053, w + 0.07, 0.187, 0.18);

            for (const y of [podium - 0.181, crown + 0.107]) {
                box(matte, 0xcc_c6_be, 0, y, z + 0.051, w + 0.068, 0.246, 0.21);
            }

            if (w > 3.173) {
                for (let j = -1; j <= 1; j++) {
                    if (stairs || w < 5.095) {
                        continue;
                    }

                    builder.panel(
                        builder.glass,
                        0x54_55_56,
                        w * 0.232 * j,
                        roof - 1.367,
                        z + 0.037,
                        0.523,
                        0.623,
                    );
                }
            }

            if (wide) {
                const face = i < 7 ? -1 : 1;

                for (let l = 0; l <= 3; l++) {
                    if (!lobby && l > 1) {
                        continue;
                    }

                    const x = lobby ? ((1 - (l % 3)) * face * w) / n - 1.134 : face * 0.89;

                    buildCondenser(
                        builder,
                        x,
                        base + h * (3 + ((l * 5 + i) % 13)) + 0.269,
                        0.016,
                        l % 2 ? 1 : -1,
                        0.793,
                    );
                }

                if (lobby) {
                    box(builder.plaster, 0xb5_ab_a4, 0, 1.697, -0.058, w + 0.012, 4.081, 0.061);

                    for (const s of [-1, 1]) {
                        const u = (w / n) * s;

                        buildShopInterior(
                            builder,
                            s > 0 ? 22 : 14,
                            u,
                            1.981,
                            0.021,
                            3.117,
                            1.816,
                            0,
                            0,
                            2.177,
                            0x72_76_74,
                        );

                        for (const x of [-1.485, -0.774, 0, 0.774, 1.485]) {
                            box(metal, grey, u + x, 1.981, 0.088, 0.074, 1.823, 0.141);
                        }

                        box(builder.concrete, 0xc5_c1_b6, u, 1.064, 0.026, 3.247, 0.111, 0.256);
                    }

                    buildEntrance(builder, 0, 0, 0.135, {
                        color: 0xb8_ab_a1,
                        door: 0x43_2d_24,
                        index: i === 5 ? 1 : 2,
                        posts: false,
                    });

                    addAddressPlate(builder, 'ул. 50-летия ВЛКСМ', '4Г', 3.071, 2.029, 0.208);
                } else {
                    box(metal, 0xa6_9b_8e, face * w * 0.462, 12.473, 0.177, 0.09, 25.351, 0.068);
                    box(metal, 0xaa_a4_93, face * w * 0.471, 38.484, 0.167, 0.089, 26.716, 0.072);
                }
            }
        });
    }
};

// the sweep of the south wall and the small returns beside the rotundas are the footprint
export const buildVlksm4G = builder => {
    builder.pose(0, 0, crescentStairFrame.z, crescentStairFrame.a, () => {
        north(builder);
        rear(builder);

        buildGlassRoof(
            builder,
            [...crescentForecourtEdge, ...crescentCourtyardEdge.toReversed()],
            roof + 0.007,
            0.178,
            grey,
            0x74_76_77,
        );

        const {metal, box, level} = builder;
        box(builder.plaster, 0xc6_c0_b9, 0, roof + 0.197, 4.726, 13.217, 1.897, 8.125);
        box(metal, grey, 0, roof + 1.197, 4.726, 13.467, 0.131, 8.385);

        for (const s of [-1, 1]) {
            box(builder.plaster, 0xe3_db_ce, s * 26.339, roof + 0.152, 6.41, 7.011, 1.993, 6.273);
            box(metal, grey, s * 26.339, roof + 1.113, 6.41, 7.165, 0.201, 6.418);
        }

        level(379);

        for (let j = -5; j <= 5; j++) {
            const x = 6.126 * j;
            box(builder.plaster, 0xb6_b1_a3, x, roof + 0.536, 11.021, 1.721, 1.168, 1.134);
            box(metal, 0x82_84_81, x, roof + 1.175, 11.021, 1.898, 0.218, 1.241);
            builder.drum(metal, grey, x, roof + 0.474, 1.797, 0.283, 1.791, 0.241, 7);
            builder.drum(metal, 0x63_64_62, x, roof + 1.427, 1.797, 0.347, 0.203, 0.36, 7);
        }

        level();
    });
};
