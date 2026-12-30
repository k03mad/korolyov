import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {buildClinicDoor, buildWardWall, buildWallVent} from '../../buildings/facades/hospital.js';

import {hospitalCareWings} from './hospital-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const grey = 0x8e_95_9a;
const umber = 0x64_58_4d;
const putty = 0xc4_b9_aa;
const cream = 0xe6_e1_d6;
const iron = 0x38_40_43;
const asphalt = 0x5d_5e_5c;
const blue = 0x3f_50_61;

const pairedPipes = (builder, w, y, step = 5.94) => {
    const n = Math.max(Math.floor(w / step), 1);

    for (const z of [0.154, 0.213]) {
        builder.box(builder.metal, 0x53_54_4e, 0, y + 0.794 * z, z, w + 0.15, 0.048, 0.077);
    }

    builder.level(172);

    for (let i = 0; i < n; i++) {
        builder.box(
            builder.metal,
            0x44_44_40,
            w * ((i + 0.5) / n - 0.5),
            y + 0.136,
            0.183,
            0.054,
            0.268,
            0.136,
        );
    }

    builder.level();
};

const wardEnds = (builder, x, z, a, w, n, rows, options) => {
    builder.pose(x, 0, z, a, () => {
        buildWardWall(builder, w, n, rows, {...options, seed: x * 0.46 + z * 0.67});
        const y = options.base + rows * options.h + options.cap;
        builder.box(builder.metal, 0x65_66_67, 0, y, 0.034, w + 0.164, 0.107, 0.319);

        if (n >= 4) {
            buildRainPipe(builder, -w * 0.5 + 0.169, y, 0.137);
        }

        if (n >= 6) {
            buildRainPipe(builder, w * 0.5 - 0.169, y, 0.137);
        }
    });
};

export const buildInfectiousDiseasesWard = builder => {
    const {box, metal} = builder;

    const options = {
        width: 1.482,
        height: 1.868,
        base: 0.813,
        h: 3.376,
        cap: 0.794,
        tile: wallFinish.silicate,
        color: 0xd5_d4_ce,
        kind: wallStyle.transom,
        units: 4,
        plinth: 0x88_82_79,
    };

    const top = 11.735;
    wardEnds(builder, -0.016, -6.588, PI, 61.582, 18, 3, options);
    wardEnds(builder, 0.171, 6.451, -0.00366, 61.376, 18, 3, options);

    for (const s of [-1, 1]) {
        wardEnds(
            builder,
            s < 0 ? -30.586 : 30.741,
            -0.052,
            -s * half + (s < 0 ? -0.033 : 0),
            13.182,
            3,
            3,
            {...options, units: 1, width: 1.483},
        );

        builder.pose(0, 0, s > 0 ? 6.511 : -6.61, s > 0 ? 0 : PI, () => {
            pairedPipes(builder, 61.534, 3.985);

            for (let i = 0; i < 8; i++) {
                buildWallVent(builder, (i - 3.5) * 7.648, 11.316, 0.133, 0.716, 0.312);
            }
        });
    }

    buildSchoolRoof(builder, 0.051, -0.041, 61.483, 13.153, top, 9);

    for (const [x, z] of [
        [-8.072, 6.493],
        [16.965, 6.439],
    ]) {
        const small = x < 0;

        buildClinicDoor(builder, x, z, 0, '', {
            width: 6.144,
            rise: 0.687,
            depth: 3.084,
            posts: true,
            solid: true,
            paint: grey,
            door: 0x93_96_98,
            roof: 3.876,
            rampAlong: 1,
        });

        builder.pose(x, builder.ground(x, z), z, 0, () => {
            for (const s of [-1, 1]) {
                box(metal, 0x59_5c_5c, s * 2.995, 3.799, 1.597, 0.095, 0.417, 3.294);
            }

            box(metal, 0x69_75_7c, 0, 3.857, 3.262, 6.769, 0.149, 0.209);

            for (let j = 0; j < 8; j++) {
                box(metal, 0x83_85_85, 0, 3.484, 0.224 + j * 0.392, 6.233, 0.053, 0.042);
            }

            if (!small) {
                box(builder.concrete, 0xca_c5_bb, -2.841, 1.501, 1.294, 0.529, 4.257, 2.973);
                box(builder.concrete, 0xca_c5_bb, 2.851, 1.983, 1.376, 0.539, 3.042, 2.851);
                box(metal, 0x8e_89_84, 0, 3.069, 2.731, 6.08, 0.923, 0.127);
            }
        });
    }

    for (const x of [-21.249, 13.239]) {
        buildClinicDoor(builder, x, -6.586, PI, '', {
            width: 3.575,
            depth: 1.596,
            n: 3,
            roof: 3.26,
            rise: 0.51,
            posts: false,
            solid: true,
            door: blue,
        });
    }
};

const frameCanopy = builder => {
    const {rod, metal, line} = builder;

    const middle = 2.287,
        r = 5.94;

    for (const s of [-1, 1]) {
        const x = middle + r * s;
        rod(metal, 0x58_3f_35, [x, 3.632, 7.828], [x, 3.632, 13.746], 0.174, 0.227);

        for (const z of [8.013, 11.071, 13.671]) {
            rod(metal, 0x69_4e_46, [x, -0.179, z], [x, 4.281, z], 0.146, 0.174);
            rod(metal, 0x60_44_3c, [x, 2.841, z], [x - s * 1.181, 4.521, z], 0.075, 0.082);
        }
    }

    const pt = (j, z, h = 0) => [middle + r * Math.sin(j), 4.025 + 1.482 * Math.cos(j) + h, z];

    for (const z of [7.851, 10.951, 13.715]) {
        const pts = Array.from({length: 15}, (_, j) => pt(PI * (j / 14 - 0.5), z));
        line(metal, 0x66_4a_41, pts, 0.095, 0.102, 5);

        line(
            metal,
            0x66_4a_41,
            pts.map(([x, y, pointZ]) => [x, y - 0.241, pointZ]),
            0.042,
            0.042,
        );

        for (const [i, t] of pts.entries()) {
            if (i % 2 === 0) {
                rod(metal, 0x53_3f_37, [t[0], t[1] - 0.254, z], t, 0.031);
            }
        }
    }

    for (let i = 0; i <= 12; i++) {
        const a = PI * (i / 12 - 0.5);
        rod(metal, 0x57_3e_34, pt(a, 7.824), pt(a, 13.718), 0.061, 0.074);
    }
};

export const buildHospitalYellowWing = builder => {
    const {box, metal} = builder;
    const warm = 0xf5_cd_89;
    const w = 24.34;
    const d = 13.557;

    const f = {
        base: 0.24,
        h: 3.248,
        cap: 0.487,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.flat,
        color: warm,
        width: 1.468,
        height: 1.778,
        plinth: 0x8b_81_73,
        units: 0,
    };

    wardEnds(builder, 0, -6.789, PI, w, 8, 1, f);
    wardEnds(builder, 0, 6.799, 0, w, 7, 1, f);

    for (const s of [-1, 1]) {
        wardEnds(builder, 12.163 * s, 0, -s * half, d, 4, 1, f);
        const z = s < 0 ? 3.446 : -0.899;

        buildClinicDoor(builder, s * 12.169, z, -s * half, '', {
            width: 3.612,
            n: 2,
            rise: 0.267,
            roof: 3.096,
            posts: false,
            depth: 1.421,
            paint: 0x5b_45_3e,
            solid: true,
            door: 0x4d_35_30,
        });
    }

    for (let i = 0; i < 5; i++) {
        buildCondenser(builder, -7.082 + i * 3.481, 2.264, 6.842);
    }

    buildSchoolRoof(builder, 0, 0, w, d, 3.975, 3);

    for (const x of [-8.641, -1.352, 6.872]) {
        box(metal, iron, x, 4.157, 5.972, 2.015, 0.398, 0.867);
    }

    box(builder.plaster, 0xe5_da_c4, -8.985, 3.394, 6.885, 6.122, 1.068, 0.183);
    box(metal, 0x23_3d_6a, -8.985, 3.394, 6.98, 5.972, 0.942, 0.031);

    builder.panel(
        builder.letters('КОРОЛЁВСКОЕ ОТДЕЛЕНИЕ'),
        0xff_ff_ff,
        -8.906,
        3.511,
        7.004,
        5.129,
        0.319,
    );

    builder.panel(builder.letters('БЮРО СМЭ'), 0xff_ff_ff, -8.967, 3.152, 7.004, 2.996, 0.261);
    frameCanopy(builder);
};

const shutter = (builder, w, h, tint) => {
    const {box, metal} = builder;
    box(builder.matte, iron, 0, h * 0.484, 0.12, w + 0.227, h + 0.144, 0.255);
    box(metal, tint, 0, h * 0.472, 0.267, w, h, 0.101);
    box(metal, iron, 0, h * 0.487, 0.326, 0.047, h - 0.027, 0.039);
    builder.level(116);

    for (let i = 1; i < 13; i++) {
        box(metal, grey, (i / 13 - 0.5) * w, h * 0.489, 0.327, 0.023, h - 0.197, 0.039);
    }

    for (const s of [-1, 1]) {
        box(metal, iron, s * 0.128, h * 0.39, 0.368, 0.043, 0.218, 0.088);
    }

    builder.level();
};

export const buildHospitalServiceWard = builder => {
    const stock = {
        base: 0.877,
        h: 3.127,
        cap: 0.704,
        width: 1.913,
        height: 1.716,
        tile: wallFinish.silicate,
        color: 0xdf_c9_ad,
        kind: wallStyle.transom,
        units: 1,
        plinth: 0x8f_8a_7b,
    };

    for (const [x, z, a, w, n] of [
        [0, -28.928, PI, 42.446, 13],
        [-10.348, -19.739, 0, 21.861, 6],
        [18.511, -19.732, 0, 5.422, 1],
        [-21.108, -24.347, half, 9.293, 2],
        [21.166, -24.351, -half, 9.333, 2],
        [0.392, 0.296, half, 40.198, 12],
        [15.931, 0.329, -half, 40.223, 11],
        [8.216, 28.873, 0, 22.944, 7],
        [-3.119, 24.534, half, 8.666, 2],
        [19.621, 24.609, -half, 8.859, 2],
        [-1.331, 20.367, PI, 3.853, 1],
        [17.768, 20.338, PI, 3.808, 1],
    ]) {
        wardEnds(builder, x, z, a, w, n, 3, {...stock, units: Math.floor(n / 5)});
    }

    for (const [x, z, u, v, h] of hospitalCareWings) {
        buildSchoolRoof(builder, (x + u) * 0.5, (z + v) * 0.5, u - x, v - z, h, 3);
    }

    buildClinicDoor(builder, 12.426, 28.852, 0, '', {
        rise: 0.568,
        width: 4.858,
        posts: false,
        roof: 3.419,
        depth: 1.996,
    });

    buildClinicDoor(builder, 0.344, 3.345, half, '', {
        width: 5.182,
        rise: 0.618,
        depth: 1.821,
        paint: grey,
        solid: true,
        door: blue,
    });

    for (const x of [-7.664, -11.636]) {
        builder.pose(x, 0, -19.669, 0, () => shutter(builder, 3.062, 3.375, 0x70_79_75));
    }

    builder.pose(16.023, -0.026, -1.123, -half, () => {
        pairedPipes(builder, 36.662, 7.291);

        for (let i = 0; i < 4; i++) {
            buildWallVent(builder, i * 8.373 - 11.697, 2.769, 0.177);
        }
    });

    // the ventilators above the loading side are visible from the boulevard
    for (const x of [-16.141, -13.619, 7.849]) {
        builder.drum(builder.metal, asphalt, x, 11.714, -25.265, 0.332, 1.897, 0.289, 12);
        builder.drum(builder.metal, grey, x, 12.736, -25.265, 0.457, 0.372, 0.057, 12);
    }
};

export const buildHospitalLaboratory = builder => {
    const stock = {
        base: 0.992,
        h: 3.815,
        cap: 0.838,
        width: 2.144,
        height: 2.019,
        tile: wallFinish.concrete,
        color: 0xd6_ce_bc,
        kind: wallStyle.transom,
        units: 1,
        plinth: 0x89_88_7c,
    };

    for (const [x, z, a, w, n] of [
        [-7.879, -11.551, PI, 6.227, 2],
        [8.254, -11.492, PI, 5.417, 1],
        [0.416, -15.332, PI, 10.492, 3],
        [-4.786, -13.425, half, 3.896, 1],
        [5.647, -13.456, -half, 3.948, 1],
        [-10.887, 1.883, half, 26.922, 8],
        [10.906, 1.936, -half, 26.927, 8],
        [0, 15.332, 0, 21.827, 6],
    ]) {
        wardEnds(builder, x, z, a, w, n, 2, {...stock, units: n > 2 ? 1 : 0});
    }

    buildSchoolRoof(builder, 0, 1.882, 21.863, 27.018, 9.46, 2);
    buildSchoolRoof(builder, 0.34, -13.428, 10.567, 3.92, 9.46, 0);

    buildClinicDoor(builder, 0.811, 15.331, 0, '', {
        width: 6.495,
        depth: 2.063,
        rise: 0.651,
        roof: 3.723,
        paint: putty,
    });

    for (const z of [-1.093, 3.079, 7.133]) {
        builder.pose(10.937, 0, z, -half, () => shutter(builder, 3.249, 3.698, 0x7d_77_70));
    }

    builder.pose(0.398, 0, -15.399, PI, () =>
        buildWallVent(builder, 0, 2.118, 0.156, 9.804, 1.804),
    );

    for (let i = 0; i < 4; i++) {
        builder.drum(
            builder.metal,
            grey,
            -4.846,
            10.154,
            -6.337 + i * 4.426,
            0.491,
            1.624,
            0.467,
            12,
        );

        builder.drum(
            builder.metal,
            iron,
            -4.846,
            10.979,
            -6.337 + i * 4.426,
            0.678,
            0.29,
            0.489,
            12,
        );
    }
};

export const buildHospitalUtilityBuildings = (builder, building) => {
    const {box, metal} = builder;
    const {id, w, l: d, height: h} = building;

    let tint;

    if (id === 2930) {
        tint = 0xb7_b6_ac;
    } else if (id === 2903) {
        tint = 0xc2_aa_82;
    } else {
        tint = id === 2453 ? 0xb9_8a_71 : 0xe9_d5_a5;
    }

    const gate = id === 2169;

    for (const [x, z, a, span, i] of [
        [0, d * 0.5, 0, w, 0],
        [w * 0.5, 0, -half, d, 1],
        [0, -d * 0.5, PI, w, 2],
        [-w * 0.5, 0, half, d, 3],
    ]) {
        builder.pose(x, 0, z, a, () => {
            box(builder.concrete, asphalt, 0, -0.198, -0.058, span, 0.938, 0.208);

            buildElevation(builder, {
                w: span,
                x: 0,
                base: 0.233,
                h: h - 0.266,
                n: 2,
                rows: 1,
                width: 0,
                z: 0.048,
                kind: wallStyle.flat,
                tile: gate ? wallFinish.render : wallFinish.whiteBrick,
                color: tint,
            });

            if (gate) {
                if (i === 1) {
                    return;
                }

                const pane = span - 0.627;

                buildShopBay(
                    builder,
                    0,
                    0.099,
                    pane,
                    i === 0 ? 0.146 : 0.784,
                    h - (i === 0 ? 0.362 : 1.061),
                    {
                        n: i === 3 ? 2 : 4,
                        door: i === 0 ? 0 : -1,
                        id: 5,
                        frame: cream,
                        transom: i === 0 ? 1.927 : 1.31,
                        sill: 0.047,
                    },
                );
            } else if (!i) {
                const n = Math.max(1, Math.floor(span / 3.162));

                for (let loopIndex = 0; loopIndex < n; loopIndex++) {
                    builder.pose(span * ((loopIndex + 0.5) / n - 0.5), 0, 0, 0, () =>
                        shutter(
                            builder,
                            Math.min(span / n - 0.43, 3.375),
                            h - 0.327,
                            id === 2453 ? 0x53_62_4d : 0x68_6b_6d,
                        ),
                    );
                }
            } else if (i === 2) {
                for (const s of [-1, 1]) {
                    buildWallVent(builder, s * span * 0.259, h - 0.757, 0.153, 1.484, 0.714);
                }
            } else {
                const count = Math.floor(span / 3.636);

                for (let j = 0; j < count; j++) {
                    buildWallVent(
                        builder,
                        span * ((j + 0.5) / count - 0.5),
                        h - 0.743,
                        0.169,
                        0.828,
                        0.442,
                    );
                }
            }

            box(metal, umber, 0, h - 0.176, 0.089, span + 0.217, 0.159, 0.178);
        });
    }

    if (gate) {
        const tile = metal;

        for (const s of [-1, 1]) {
            box(
                tile,
                0x96_3c_32,
                0,
                h + 0.269,
                s * d * 0.312,
                w + 0.692,
                0.166,
                d * 0.748,
                0,
                s * 0.376,
            );
        }

        box(metal, 0x51_4b_43, 0, h - 0.126, 0, w + 0.474, 0.239, d + 0.49);
        box(metal, 0x2d_49_60, -w * 0.5 - 0.176, 2.361, 0, 0.124, 0.331, 1.382);

        builder.panel(
            builder.letters('КПП'),
            0xff_ff_ff,
            -w * 0.5 - 0.247,
            2.356,
            0,
            1.161,
            0.282,
            half,
        );
    } else {
        buildSchoolRoof(builder, 0, 0, w + 0.317, d + 0.354, h, id === 2930 ? 2 : 0);
    }
};
