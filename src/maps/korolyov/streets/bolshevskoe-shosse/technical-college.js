import {
    buildCondenser,
    buildRainPipe,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';

import {technicalCollegeCampus} from './technical-college-plan.js';

const {PI} = Math;
const tin = 0x5d_60_61;
const steel = 0xb3_b6_b5;
const blue = 0x20_45_84;
const ice = 0x5a_b6_cf;
const cream = 0xed_f2_fb;
const white = 0xec_eb_e6;
const brick = wallFinish.silicate;

// white-painted transoms and continuous dark metal sills on the classroom wings
const classrooms = (builder, width, n, seed, across = false, door = false) => {
    const {box, metal, matte} = builder;

    const base = 0.533,
        step = 3.588,
        top = 15.416;

    const span = width / n;
    const window = across ? 0 : Math.min(2.071, span - 0.647);
    box(builder.plaster, ice, 0, -0.076, -0.086, width, 1.235, 0.189);

    buildElevation(builder, {
        w: width,
        n,
        base: base + step,
        h: step,
        width: window,
        height: 1.877,
        rows: 3,
        tile: brick,
        color: cream,
        kind: wallStyle.transom,
        seed,
    });

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * span;
        const skip = door && Math.abs(x + 28.61) < 1.821;

        buildElevation(builder, {
            w: span,
            x,
            base,
            h: step,
            width: skip ? 0 : window,
            height: 1.944,
            tile: brick,
            color: cream,
            kind: wallStyle.transom,
            seed: seed + 0.04374 * i,
        });
    }

    buildElevation(builder, {
        w: width,
        base: base + step * 4,
        h: top - base - step * 4,
        tile: brick,
        width: 0,
        color: cream,
    });

    box(matte, tin, 0, top - 0.109, 0.049, width + 0.02, 0.091, 0.143);

    if (across) {
        return;
    }

    builder.level(186);

    for (let j = 0; j < 4; j++) {
        const y = base + (j + 0.239) * step;

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - n * 0.5) * span;

            if (!j && door && Math.abs(x + 28.61) < 1.821) {
                continue;
            }

            if (i % 5 === 3) {
                const edge = x + 0.5 * span;
                box(metal, 0x44_44_45, edge, y + 1.714, 0.041, 0.272, 0.325, 0.061);
                box(metal, tin, edge, y + 0.303, 0.04, 0.47, 0.303, 0.076);
            }

            if ((i + j) % 3 !== 2) {
                box(metal, 0x71_53_42, x, y, 0.048, window + 0.211, 0.064, 0.139);
            }
        }
    }

    builder.level();

    for (const s of [-1, 1]) {
        buildRainPipe(builder, s * (width * 0.5 - 0.231), top - 0.187);
    }
};

// the same school has more restrained side doors facing the courtyards
const serviceDoor = (builder, x, y, accessible = true) => {
    const {box, metal, matte} = builder;
    box(matte, 0x45_43_42, x, y + 1.192, 0.076, 1.817, 2.384, 0.186);
    box(metal, 0xca_cb_c6, x, y + 1.124, 0.167, 1.569, 2.207, 0.056);
    box(metal, 0x68_68_65, x + 0.263, y + 1.129, 0.204, 0.014, 2.112, 0.034);
    box(metal, steel, x + 0.176, y + 1.071, 0.254, 0.052, 0.283, 0.074);
    box(matte, 0xc0_c0_bc, x, y + 2.55, 0.976, 2.586, 0.297, 2.011);
    box(metal, blue, x, y + 2.711, 0.986, 2.657, 0.049, 2.079);
    box(builder.lamp, builder.light(0xff_df_ad), x + 0.528, y + 2.38, 0.43, 0.341, 0.096, 0.137);

    if (accessible) {
        for (let i = 0; i < 4; i++) {
            box(
                builder.concrete,
                0xa3_99_8c,
                x,
                y - 0.424 - i * 0.151,
                0.816 + 0.312 * i,
                2.377,
                0.871,
                1.646,
            );
        }
    } else {
        box(builder.concrete, 0xaf_a2_92, x, y - 0.526, 0.817, 2.477, 1.024, 1.611);
        const length = 4.161;
        const a = x - length - 1.189;

        builder.rod(
            builder.concrete,
            0xb7_b0_a7,
            [a, 0.065, 0.793],
            [x - 1.191, y - 0.104, 0.793],
            0.226,
            1.451,
        );

        for (const z of [0.12, 1.471]) {
            builder.rod(metal, steel, [a, 1.113, z], [x - 1.174, y + 0.901, z], 0.05);

            for (let j = 0; j < 4; j++) {
                box(metal, steel, a + (length * j) / 3, 0.614 + 0.179 * j, z, 0.037, 0.963, 0.041);
            }
        }

        box(metal, steel, x, y + 0.901, 1.47, 2.47, 0.05, 0.05);
        box(metal, steel, x + 1.183, y + 0.452, 1.47, 0.056, 0.941, 0.051);
    }
};

const teachingBlock = (builder, w, d, seed, east = false) => {
    buildTowerRoof(builder, w, d, 15.416, seed, false);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            classrooms(builder, w, east ? 24 : 19, seed + 0.438 * s, false, east && s < 0);

            if (!east && s === 1) {
                buildCondenser(builder, 17.716, 9.135);
                buildCondenser(builder, -12.646, 5.714);
            }

            if (east && s < 0) {
                serviceDoor(builder, -28.617, 0.694, false);
            }
        });

        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            classrooms(builder, d, east ? 4 : 7, seed - 0.249 * s, east || s < 0);

            if (east && s > 0) {
                buildRainPipe(builder, -d * 0.5 + 0.413, 15.335);

                for (let i = 0; i < 4; i++) {
                    builder.box(
                        builder.metal,
                        0x5d_60_62,
                        -5.492,
                        2.52 + i * 3.59,
                        0.015,
                        0.342,
                        0.482,
                        0.068,
                    );
                }
            }
        });
    }
};

export const buildTechnicalCollegeEastWing = (builder, building) => {
    teachingBlock(builder, building.w, building.l, 0.593, true);
};

const hallWindow = (builder, x, y, w, h, n, seed, t = 0.78) => {
    const {box, metal} = builder;
    box(metal, 0x59_4f_4b, x, y + h * 0.5, 0.011, w + 0.223, h + 0.192, 0.044);

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, 0.051],
            [x + w * 0.5, 0.051],
        ],
        y,
        y + h,
        {n, rows: 1, tint: white, seed, unit: n, split: h > 4},
    );

    box(metal, white, x, y + h * t, 0.074, w, 0.083, 0.045);
    box(metal, steel, x, y - 0.027, 0.087, w + 0.214, 0.081, 0.218);
    box(metal, 0xd1_cc_bf, x, y + h + 0.053, 0.049, w + 0.239, 0.075, 0.123);
};

// a continuous row of tall two-light windows above the main entrance
const hallFace = (builder, w, main) => {
    const {box, metal, matte} = builder;
    const span = w / 8;
    const lime = {w, width: 0, tile: brick, color: cream};
    buildElevation(builder, {...lime, h: 11.281, base: 0.015});
    box(builder.plaster, ice, 0, -0.261, -0.089, w, 1.413, 0.196);
    box(metal, 0x51_54_59, 0, 11.271, 0.103, w + 0.133, 0.106, 0.227);

    for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * span;

        if (main && !i) {
            continue;
        }

        const wide = !main || i < 7;
        const frame = wide ? 5.136 : 3.983;
        hallWindow(builder, x, 5.186, frame, 4.708, 6, 0.03731 * i + (main ? 0.422 : 0.075), 0.348);

        box(
            builder.plaster,
            main ? 0x84_5d_7a : 0x93_81_80,
            x,
            10.578,
            0.021,
            span - 0.145,
            1.236,
            0.079,
        );

        if (i > 1 || !main) {
            let size;

            if (i < 6) {
                size = 5.068;
            } else {
                size = i === 6 ? 3.932 : 0;
            }

            if (size) {
                hallWindow(builder, x, 2.128, size, 1.916, i < 6 ? 6 : 5, 0.12941 * i + 0.118);
            }

            box(builder.plaster, 0xe2_d7_bd, x, 4.54, 0.063, span - 0.124, 0.879, 0.17);
        }

        const pier = x + 0.5 * span;
        box(matte, 0xd7_c9_ac, pier, 5.719, 0.013, 0.412, 11.381, 0.456);
        box(metal, tin, pier, 11.439, 0.056, 0.504, 0.067, 0.453);

        if (i === 6) {
            buildRainPipe(builder, pier + 0.304, 11.231);
        }
    }

    if (main) {
        box(metal, 0x4d_3e_35, -21.167, 8.119, 0.174, 6.127, 6.411, 0.362);
        builder.level(331);

        for (let j = 0; j < 39; j++) {
            box(metal, 0xab_9c_86, -21.139, 5.109 + 0.16 * j, 0.363, 6.186, 0.097, 0.187, 0, 0.281);
        }

        builder.level();
    }
};

const passage = (builder, w, d, outer = false) => {
    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                base: 0.496,
                h: 3.897,
                tile: brick,
                width: 0,
                color: cream,
            });

            builder.box(builder.plaster, ice, 0, -0.095, -0.014, w, 1.231, 0.087);
            const n = outer ? 2 : 3;

            for (let k = 0; k < n; k++) {
                if (!outer && k === 1 && s > 0) {
                    continue;
                }

                const u = ((k + 0.5 - 0.5 * n) * (w - 0.955)) / n;

                hallWindow(
                    builder,
                    u,
                    1.323,
                    (w - 0.955) / n - 0.71,
                    2.633,
                    outer ? 8 : 4,
                    0.346 + k * 0.154,
                );
            }

            builder.box(builder.metal, tin, 0, 4.312, 0.122, w, 0.17, 0.286);

            if (!outer && s > 0) {
                serviceDoor(builder, -0.234, 0.811);
            }
        });
    }

    builder.box(builder.matte, 0x6a_65_61, 0, 4.335, 0, w, 0.194, d + 0.28);
};

// blue cladding wraps round the new stairs. The ramp falls away to the right
const lobby = builder => {
    const {metal, box, matte, rod, line} = builder;
    const u = -15.134;
    const step = 1.679;
    box(matte, 0x26_39_57, -18.151, 2.403, 0.064, 12.047, 5.092, 0.423);

    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 7; j++) {
            const y = 0.576 + j * 0.675;

            let boxColor;

            if (j < 2) {
                boxColor = 0xa9_a6_a4;
            } else {
                boxColor = j === 5 ? 0x2a_55_96 : 0x29_51_8e;
            }

            box(metal, boxColor, -23.536 + 1.069 * i, y, 0.314, 1.055, 0.659, 0.076);
        }
    }

    box(metal, 0x29_4e_92, -12.373, 2.714, 0.328, 0.429, 4.14, 0.167);
    box(metal, 0x29_3d_67, -21.007, 2.464, 0.096, 6.213, 4.81, 0.366);
    box(metal, 0xb0_aa_a6, -21.103, 0.308, 0.338, 6.184, 0.559, 0.065);
    box(metal, white, u, 3.257, 0.359, 5.109, 3.274, 0.079);

    for (let j = 0; j < 6; j++) {
        const x = u + (j - 2.5) * 0.819;
        const moving = j === 0 || j === 1 || j === 4 || j === 5;
        box(metal, 0xc0_be_b9, x, 2.965, 0.412, 0.811, 2.476, 0.057);
        box(metal, white, x, 2.963, 0.449, 0.774, 2.411, 0.038);
        box(builder.glass, 0x59_71_6c, x, 3.314, 0.48, 0.673, 1.479, 0.026);

        if (moving) {
            box(metal, steel, x, 1.779, 0.486, 0.771, 0.079, 0.049);
            const a = x + (j % 2 ? -0.295 : 0.295);
            box(metal, steel, a, 2.716, 0.519, 0.031, 0.41, 0.054);
        }
    }

    box(metal, 0x13_22_39, u, 4.522, 0.449, 1.308, 0.569, 0.056);
    box(metal, 0xaa_a9_9f, u, 4.818, 0.481, 1.38, 0.018, 0.036);
    box(metal, 0xb6_b8_bb, -17.859, 4.827, 1.03, 12.827, 0.473, 2.472);
    box(metal, 0x64_66_6a, -17.859, 5.081, 1.069, 12.909, 0.086, 2.511);
    box(matte, 0x39_38_37, -14.827, step - 0.919, 1.177, 5.576, 1.859, 2.047);
    box(builder.concrete, 0x92_89_82, -14.827, step - 0.035, 1.227, 5.599, 0.109, 2.091);

    for (let j = 0; j < 9; j++) {
        const x = -15.142,
            y = step - 0.1534 * j,
            z = 2.271 + 0.292 * j;

        box(builder.concrete, 0x52_4c_48, x, y - 0.534, z, 4.982, 1.04, 0.314);
        box(builder.concrete, 0x97_8e_87, x, y - 0.032, z + 0.01, 5.036, 0.068, 0.333);

        if (j === 0 || j === 4 || j === 8) {
            box(metal, 0xc1_bc_b0, x, y, z + 0.092, 4.981, 0.008, 0.036);
        }
    }

    const last = -0.314;

    rod(
        builder.concrete,
        0x9d_97_90,
        [-12.078, step - 0.095, 1.254],
        [last, 0.061, 1.254],
        0.237,
        1.65,
    );

    for (const z of [0.448, 2.049]) {
        for (const dy of [-0.411, 0]) {
            rod(
                metal,
                steel,
                [-12.078, step + 0.912 + dy, z],
                [last + 0.24, 1.029 + dy, z],
                0.05,
                0.05,
                6,
            );
        }

        for (let i = 0; i < 10; i++) {
            const t = i / 9;

            box(
                metal,
                steel,
                -12.078 + 11.764 * t,
                step + 0.387 - t * (step - 0.125),
                z,
                0.051,
                1.027,
                0.058,
            );
        }

        rod(metal, blue, [-12.078, step - 0.131, z], [last, -0.023, z], 0.351, 0.121);
    }

    builder.level(215);

    for (const s of [-1, 1]) {
        for (const dx of [0, 0.084]) {
            const x = -15.142 + s * (2.271 + dx);
            const y = step + 0.951;

            line(
                metal,
                steel,
                [
                    [x, y, 0.631],
                    [x, y, 2.217],
                    [x, y - 1.383, 4.926],
                    [x, y - 1.383, 5.048],
                ],
                0.053,
                0.052,
                7,
            );

            rod(metal, steel, [x, y - 0.431, 2.251], [x, y - 1.812, 4.945], 0.031);
        }

        for (let i = 0; i < 5; i++) {
            const z = 1.07 + i * 0.951;

            box(
                metal,
                steel,
                -15.142 + s * 2.319,
                step + 0.449 - 0.506 * Math.max(0, z - 2.23),
                z,
                0.066,
                1.001,
                0.076,
            );
        }
    }

    for (const x of [-23.221, -18.633, -15.214, -12.362]) {
        box(metal, tin, x, 4.576, 1.786, 0.16, 0.031, 0.153);
        box(builder.lamp, builder.light(0xff_ed_cc), x, 4.552, 1.786, 0.103, 0.024, 0.111);
    }

    builder.panel(builder.letters('МЦК   •   ТЕХНИКУМ'), white, u, 4.61, 0.491, 1.085, 0.121);
    builder.panel(builder.letters('имени С. П. Королёва'), white, u, 4.468, 0.492, 0.997, 0.102);
    builder.panel(builder.letters('СП № 2'), white, u, 4.333, 0.49, 0.468, 0.096);
    builder.level();
};

const gym = (builder, w, d) => {
    const {box, metal, matte} = builder;
    box(matte, 0x55_55_59, 0, 11.081, 0, w, 0.297, d);

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            hallFace(builder, d, s > 0);

            if (s > 0) {
                lobby(builder);
            }
        });

        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                width: 0,
                h: 11.042,
                base: 0.24,
                tile: brick,
                color: cream,
            });

            box(builder.plaster, ice, 0, -0.254, -0.077, w, 1.389, 0.179);

            if (s > 0) {
                for (const x of [3.318, 5.927]) {
                    hallWindow(builder, x, 1.468, 1.531, 1.834, 2, 0.503 * x);
                }

                box(metal, 0x66_59_54, 4.321, 5.569, 0.041, 0.219, 0.81, 0.062);
            } else {
                box(metal, tin, -0.384, 2.044, 0.021, 3.532, 3.89, 0.114);

                for (let i = 0; i < 2; i++) {
                    box(metal, 0x5f_78_7f, -1.261 + i * 1.754, 2.045, 0.076, 1.721, 3.853, 0.052);
                }

                buildRainPipe(builder, 6.932, 11.051);
            }

            box(metal, tin, 0, 11.289, 0.046, w + 0.353, 0.135, 0.223);
        });
    }
};

export const buildTechnicalCollege = builder => {
    for (const [k, [x, z, u, v]] of technicalCollegeCampus.entries()) {
        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, k === 3 ? -PI * 0.5 : 0, () => {
            const w = u - x;
            const d = v - z;

            if (!k) {
                teachingBlock(builder, w, d, 0.328);
            }

            if (k === 1) {
                gym(builder, w, d);
            }

            if (k === 2) {
                passage(builder, w, d);
            }

            if (k === 3) {
                passage(builder, d, w, true);
            }
        });
    }

    builder.level(229);

    for (let i = 0; i < 8; i++) {
        const x = 47.751;
        const z = 25.665 + i * 2.351;
        const y = builder.ground(x, z);
        builder.drum(builder.matte, 0x44_44_44, x, y + 0.099, z, 0.416, 0.312, 0.519, 8);
        builder.drum(builder.concrete, 0xd4_d3_d0, x, y + 0.353, z, 0.518, 0.207, 0.44, 8);
        builder.drum(builder.matte, 0x47_3d_35, x, y + 0.447, z, 0.329, 0.046, 0.33, 9);
    }

    for (const [z, d] of [
        [-5.937, 37.042],
        [30.535, 25.162],
    ]) {
        const steps = Math.ceil(d / 2.471);
        const span = d / steps;

        for (let j = 0; j < steps; j++) {
            const x = 54.314;
            const v = z + (j + 0.5 - steps * 0.5) * span;

            const a = builder.ground(x, v - span * 0.5),
                b = builder.ground(x, v + span * 0.5);

            builder.box(
                builder.concrete,
                0xd1_cd_c4,
                x,
                (a + b) * 0.5 + 0.018,
                v,
                0.155,
                0.243,
                span - 0.016,
                0,
                Math.atan((a - b) / span),
            );
        }
    }

    builder.level();
};
