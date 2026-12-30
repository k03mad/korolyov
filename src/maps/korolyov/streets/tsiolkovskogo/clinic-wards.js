import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {
    buildHandrail,
    buildClinicSteps,
    buildClinicRamp,
    buildWardWall,
    buildClinicDoor,
    buildWallVent,
} from '../../buildings/facades/hospital.js';

import {hospitalPediatricWings} from './hospital-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const pink = 0xd4_ad_98;
const trim = 0xe7_d6_bc;
const cream = 0xe2_d7_bd;
const red = 0xbc_87_75;
const bronze = 0x87_56_48;
const ground = 0.857;
const step = 3.866;
const crest = 13.512;
const roof = 0x73_56_53;

const old = {
    base: ground,
    h: step,
    cap: crest - ground - 3 * step,
    width: 1.846,
    height: 2.398,
    tile: wallFinish.painted,
    color: 0xe6_c9_ad,
    kind: wallStyle.classical,
    plinth: 0x93_80_6e,
};

const entablature = (builder, w, y, edge) => {
    const {box, metal} = builder;

    for (const [dy, h, d, c] of [
        [-0.719, 0.162, 0.187, 0xd3_98_83],
        [-0.561, 0.152, 0.246, 0xbc_8b_7b],
        [-0.351, 0.296, 0.229, bronze],
        [-0.144, 0.131, 0.388, pink],
        [-0.019, 0.15, 0.481, 0xe2_aa_8b],
    ]) {
        box(builder.plaster, c, 0, y + dy, d * 0.432, w + d * 0.617, h, d);
    }

    box(metal, 0x80_66_61, 0, y + 0.061, 0.298, w + 0.39, 0.066, 0.552);
    builder.level(208);
    const n = Math.max(Math.round(w / 0.636), 4);

    for (let i = 0; i < n; i++) {
        box(
            builder.plaster,
            edge,
            ((i + 0.5 - n * 0.5) * w) / n,
            y - 0.316,
            0.233,
            0.237,
            0.295,
            0.286,
        );
    }

    builder.level();
};

const porchEnd = builder => {
    const {box, metal, matte} = builder;
    const sill = 0.573;
    const columns = [-7.227, -3.551, 3.55, 7.223];
    const y = builder.ground(-26.715, -3.747);

    builder.pose(-21.457, 0, -3.747, half, () => {
        buildWardWall(builder, 18.783, 5, 3, {
            ...old,
            tile: wallFinish.render,
            color: pink,
            seed: 0.773,
        });

        box(builder.concrete, 0x9e_8a_7f, 0, y - 0.136, 1.874, 17.355, 1.613, 3.856);
        box(builder.granite, 0xb7_a6_9d, 0, sill - 0.067, 1.859, 17.478, 0.145, 3.857);

        for (const x of columns) {
            box(builder.plaster, trim, x, 0.736, 2.973, 1.618, 0.358, 1.485);
            builder.drum(builder.plaster, trim, x, 1.024, 2.968, 0.787, 0.357, 0.751, 18);
            builder.drum(builder.plaster, 0xe3_d3_b9, x, 6.39, 2.966, 0.717, 10.529, 0.562, 25);

            for (const [v, r, h, col] of [
                [1.207, 0.761, 0.131, cream],
                [10.939, 0.606, 0.144, pink],
                [11.163, 0.63, 0.104, trim],
                [11.342, 0.649, 0.178, red],
                [11.535, 0.645, 0.123, cream],
                [11.712, 0.671, 0.221, red],
                [11.88, 0.771, 0.133, trim],
            ]) {
                builder.drum(builder.plaster, col, x, v, 2.973, r, h, r + 0.018, 18);
            }

            box(builder.plaster, red, x, 12.068, 2.969, 1.632, 0.314, 1.594);
            builder.level(158);

            for (let j = 0; j < 20; j++) {
                const a = j * PI * 0.1;

                box(
                    builder.matte,
                    0xca_99_81,
                    x + 0.634 * Math.sin(a),
                    11.53,
                    2.973 + 0.634 * Math.cos(a),
                    0.089,
                    0.59,
                    0.071,
                    -a,
                );
            }

            builder.level();
        }

        const w = 17.313;
        box(builder.plaster, pink, 0, 12.856, 1.849, w, 1.451, 3.922);
        builder.pose(0, 0, 3.809, 0, () => entablature(builder, w, crest, pink));

        for (const s of [-1, 1]) {
            box(builder.plaster, 0xdc_b1_98, 8.398 * s, 6.592, 0.1, 0.521, 12.028, 0.418);

            builder.pose(s * w * 0.5, 0, 1.943, -s * half, () =>
                entablature(builder, 3.856, crest, pink),
            );

            builder.rod(
                builder.plaster,
                0xcd_92_7c,
                [s * 9.163, crest + 0.142, 3.673],
                [0, 16.757, 3.673],
                0.397,
                0.326,
            );

            builder.rod(
                metal,
                bronze,
                [s * 9.167, crest + 0.361, 3.764],
                [0, 16.969, 3.764],
                0.121,
                0.189,
            );

            builder.box(metal, 0x54_48_49, s * 2.636, 11.971, 1.616, 0.796, 0.102, 0.478);

            builder.box(
                builder.lamp,
                builder.light(0xff_e6_c6),
                s * 2.637,
                11.902,
                1.617,
                0.734,
                0.078,
                0.426,
            );
        }

        builder.skin(builder.plaster, pink, [
            [
                [-8.932, crest - 0.053, 3.627],
                [8.932, crest - 0.053, 3.627],
            ],
            [
                [-0.002, 16.851, 3.627],
                [0.002, 16.851, 3.627],
            ],
        ]);

        builder.pose(0, 0, 1.715, half, () =>
            buildGabledRoof(builder, 4.412, 18.665, crest + 0.226, 16.863, roof, bronze, false),
        );

        buildClinicSteps(builder, 0, 3.777, 4.326, y, sill - y, 5, 0.351, 0xb9_a9_99);

        for (const s of [-1, 1]) {
            buildHandrail(
                builder,
                [
                    [2.057 * s, sill, 2.744],
                    [2.057 * s, sill, 3.828],
                    [2.057 * s, y + 0.047, 5.575],
                ],
                0.942,
            );
        }

        builder.pose(-2.154, 0, 4.507, half, () =>
            buildClinicRamp(builder, 0, 0, 1.422, y, sill - y, 7.865),
        );

        box(builder.matte, 0xbf_a2_8e, 0, 2.781, 0.125, 4.406, 4.423, 0.411);
        box(builder.plaster, trim, 0, 2.824, 0.296, 4.179, 4.413, 0.315);
        box(matte, 0x44_36_30, 0, 1.778, 0.462, 2.168, 2.432, 0.158);

        for (const s of [-1, 1]) {
            box(metal, 0x64_47_3b, 0.507 * s, 1.754, 0.571, 0.988, 2.354, 0.134);
            box(metal, 0xbd_ac_81, 0.139 * s, 1.771, 0.696, 0.043, 0.461, 0.11);

            for (const innerY of [2.91, 3.609, 4.842]) {
                box(matte, 0xef_e3_d5, 0, innerY, 0.548, 4.367, 0.149, 0.297);
            }
        }

        box(metal, 0x41_52_8a, 0, 3.324, 0.554, 1.27, 0.438, 0.073);
        builder.panel(builder.letters('ВХОД'), 0xff_ff_ff, 0, 3.313, 0.61, 0.794, 0.239);
        box(metal, 0xee_ee_da, 1.647, 2.182, 0.471, 0.722, 0.496, 0.115);
        builder.level(115);

        builder.panel(
            builder.letters('ПОЛИКЛИНИКА'),
            0x22_43_63,
            1.631,
            2.234,
            0.535,
            0.675,
            0.111,
        );

        for (let i = 0; i < 3; i++) {
            box(metal, 0x60_5a_5b, 1.626, 2.131 - 0.049 * i, 0.532, 0.485, 0.024, 0.021);
        }

        builder.level();

        const base = [-1.937, 4.181, 0.423],
            tip = [-2.684, 5.127, 2.391];

        builder.rod(metal, 0x7d_7a_79, base, tip, 0.037, 0.037, 6);

        for (const [k, col] of [0xf8_f8_ee, 0x14_40_8b, 0xb9_25_2a].entries()) {
            const layer = [0, 0.344].map(offset =>
                Array.from({length: 10}, (_, i) => {
                    const t = i / 9;

                    return [
                        tip[0] - 0.021 - 0.438 * t + Math.sin(k * 1.57 + i * 0.231) * 0.032,
                        tip[1] - 0.345 * k - offset - 0.306 * t,
                        tip[2] - 0.254 + t * 1.501 + 0.113 * Math.sin(k * 0.534 + i * 1.136),
                    ];
                }),
            );

            builder.skin(builder.matte, col, layer);
            builder.skin(builder.matte, col, layer.toReversed());
        }

        for (const s of [-1, 1]) {
            buildRainPipe(builder, 9.151 * s, crest, 0.139);
        }
    });
};

export const buildTsiolkovskogoOldClinic = builder => {
    porchEnd(builder);

    for (const [x, z, a, w, n] of [
        [-0.121, -13.111, PI, 42.743, 12],
        [-13.918, 6.053, 0, 15.224, 4],
        [-6.334, 3.639, -half, 4.828, 1],
        [1.698, 1.256, 0, 16.103, 4],
        [9.804, 7.136, half, 11.919, 3],
        [15.622, 13.073, 0, 11.702, 3],
        [21.129, -0.006, -half - 0.027, 26.247, 7],
    ]) {
        builder.pose(x, 0, z, a, () => {
            buildWardWall(builder, w, n, 3, {...old, seed: x * 0.746, units: Math.floor(n / 5)});
            entablature(builder, w, crest, 0xd8_ad_96);

            if (n > 3) {
                buildRainPipe(builder, -w * 0.5 + 0.132, crest, 0.264);
            }
        });
    }

    builder.pose(-0.286, 0, -3.608, 0, () =>
        buildGabledRoof(builder, 43.716, 20.051, crest + 0.121, 16.863, roof, bronze),
    );

    builder.pose(15.611, 0, 4.368, half, () =>
        buildSlateRoof(builder, 18.569, 12.613, crest, 2.648, roof, 1),
    );

    builder.box(builder.matte, 0x82_64_55, 1.717, crest - 0.106, 3.419, 16.441, 0.225, 4.765);

    for (const x of [-14.728, -2.63, 9.217, 17.091]) {
        builder.box(builder.brick, 0xa3_82_6f, x, 16.211, -4.081, 1.517, 2.219, 0.752);
        builder.box(builder.metal, 0x47_47_4a, x, 17.38, -4.094, 1.645, 0.155, 0.893);
    }

    buildClinicDoor(builder, 5.113, 1.261, 0, '', {
        width: 4.109,
        depth: 1.982,
        roof: 3.817,
        paint: 0xc2_a1_8c,
        solid: true,
        door: 0x68_4a_39,
    });
};

const child = {base: 0.726, h: 3.36, cap: 1.081, width: 1.817, height: 1.873, plinth: 0xa5_69_62};

const childFrame = (builder, w, n, x, paint, seed) => {
    buildWardWall(builder, w, n, 3, {
        ...child,
        x,
        color: paint,
        seed,
        tile: wallFinish.painted,
        kind: wallStyle.transom,
    });

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.228);
        builder.box(builder.plaster, 0xe6_d7_bd, u, 6.217, 0.107, 0.415, 11.263, 0.267);

        for (const y of [1.124, 3.761, 7.121, 10.481]) {
            builder.box(builder.plaster, 0xea_dd_c9, u, y, 0.246, 0.581, 0.146, 0.119);
        }
    }

    builder.box(builder.plaster, 0xec_dc_bc, x, 11.627, 0.139, w, 0.282, 0.289);
};

export const buildTsiolkovskogoChildrenWard = builder => {
    const tan = 0xe5_cc_92;
    const salmon = 0xc5_80_74;

    builder.pose(0, 0, 2.174, 0, () => {
        for (const [x, w, n] of [
            [-13.697, 22.636, 6],
            [0.881, 6.52, 2],
            [14.738, 21.194, 6],
        ]) {
            childFrame(builder, w, n, x, n === 2 ? salmon : tan, 0.421 + x);
        }
    });

    for (const s of [-1, 1]) {
        const x = s > 0 ? 31.049 : -30.894;

        builder.pose(x, 0, 11.065, 0, () =>
            childFrame(builder, 11.895, 3, 0, salmon, 0.51 + s * 0.223),
        );

        builder.pose(s < 0 ? -25.018 : 25.298, 0, 6.616, half * s, () =>
            childFrame(builder, 8.961, 2, 0, tan, 0.687 + s * 0.381),
        );

        builder.pose(s * 36.82, 0, -0.013, -s * half, () =>
            childFrame(builder, 22.142, 6, 0, tan, 0.941 + s * 0.228),
        );

        builder.pose(s * 31.037, 0, -11.095, PI, () => {
            childFrame(builder, 11.891, 3, 0, salmon, 0.117 * s);
            buildRainPipe(builder, s * 5.639, 11.889, 0.289);
        });
    }

    builder.pose(0, 0, -11.095, PI, () => {
        for (const [x, w, n] of [
            [-17.334, 15.564, 5],
            [-7.212, 4.68, 1],
            [2.667, 15.078, 5],
            [12.654, 4.895, 1],
            [20.093, 9.984, 3],
        ]) {
            childFrame(builder, w, n, x, n === 1 ? salmon : tan, x * 0.328);
        }

        for (let i = -5; i <= 5; i++) {
            buildWallVent(builder, i * 4.537, 10.957, 0.079, 0.601, 0.354);
        }
    });

    for (const [l, b, r, f, h] of hospitalPediatricWings) {
        buildSchoolRoof(builder, (l + r) * 0.5, (b + f) * 0.5, r - l, f - b, h, 2);
    }

    buildClinicDoor(builder, 0.884, 2.206, 0, 'ДЕТСКИЙ КОРПУС', {
        rampAlong: -1,
        rise: 0.714,
        width: 6.413,
        depth: 3.065,
        roof: 4.178,
        paint: cream,
    });

    for (const x of [-12.72, 7.273]) {
        buildClinicDoor(builder, x, -11.119, PI, '', {
            rise: 0.463,
            n: 3,
            depth: 1.437,
            width: 3.233,
            posts: false,
            roof: 3.354,
            solid: true,
            door: 0x63_43_3f,
        });
    }
};
