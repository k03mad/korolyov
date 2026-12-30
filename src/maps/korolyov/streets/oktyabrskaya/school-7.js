import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCampusFlag, buildSchoolRoof} from '../../buildings/facades/campus.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xf5_f2_e7;
const cream = 0xe6_d7_ac;
const iron = 0x53_57_56;
const buff = 0xd0_b4_8d;
const lower = 0xed_e9_e5;
const entrance = -5.928;
const base = 4.063;
const dy = 3.391;
const cap = base + 4 * dy;

const school = [
    [-22.879, -10.258],
    [-8.688, -10.258],
    [-8.688, -1.519],
    [7.227, -1.499],
    [7.227, -9.957],
    [22.842, -9.957],
    [22.842, 10.295],
    [-22.879, 10.295],
];

const relief = (builder, x, h, r) => {
    const {metal, plaster} = builder;

    builder.pose(
        x,
        h,
        0.178,
        0,
        () => {
            builder.drum(plaster, 0xca_c1_a5, 0, 0, 0, r, 0.106, r, 22);
            builder.drum(plaster, chalk, 0, 0.068, 0, r * 0.903, 0.091, r * 0.91, 22);
            builder.drum(metal, 0xd1_c9_b8, 0, 0.124, 0, r * 0.703, 0.019, r * 0.706, 22);
            builder.level(212);

            for (let i = 0; i < 8; i++) {
                const a = i * PI * 0.25;

                builder.orb(
                    plaster,
                    chalk,
                    r * 0.414 * Math.cos(a),
                    0.145,
                    r * 0.414 * Math.sin(a),
                    r * 0.284,
                    0.07,
                    r * 0.116,
                    7,
                    a,
                );
            }

            builder.drum(plaster, chalk, 0, 0.168, 0, r * 0.211, 0.073, r * 0.207, 9);
            builder.level();
        },
        1,
        PI * 0.5,
    );
};

const panel = (y, d) =>
    Array.from({length: 25}, (_, j) => {
        const a = j / 24;
        const x = 2 * a - 1;
        const top = y + 1.836 * Math.sqrt(Math.max(0, 1 - Math.abs(x) ** 1.169));
        return [2.089 * x, top, d];
    });

const colonnade = builder => {
    const {metal, matte, plaster, box, rod} = builder;

    builder.pose(entrance, 0, 0.057, 0, () => {
        for (let j = 0; j < 4; j++) {
            box(
                builder.concrete,
                0xa3_a0_96,
                0,
                0.198 - j * 0.062,
                0.936 + 0.164 * j,
                10.162 - j * 0.081,
                0.617 - j * 0.181,
                2.141 + 0.338 * j,
            );
        }

        box(metal, 0x3e_32_30, 0, 1.779, 0.159, 1.857, 2.735, 0.231);

        for (const s of sides) {
            box(metal, 0x58_3d_32, 0.413 * s, 1.789, 0.296, 0.783, 2.571, 0.084);
            box(metal, 0xb7_a5_7f, s * 0.112, 1.533, 0.369, 0.052, 0.417, 0.047);
            box(metal, 0x1d_39_4d, s * 1.269, 1.889, 0.162, 0.543, 0.427, 0.098);

            builder.panel(
                builder.letters('ШКОЛА № 7'),
                0xed_e3_cb,
                s * 1.269,
                1.949,
                0.224,
                0.473,
                0.086,
            );

            for (let i = 0; i < 3; i++) {
                box(
                    metal,
                    0xdc_cd_a1,
                    s * 1.269,
                    1.862 - i * 0.054,
                    0.216,
                    0.381 - 0.063 * i,
                    0.016,
                    0.029,
                );
            }
        }

        for (const x of [-4.689, -1.623, 1.623, 4.689]) {
            builder.drum(plaster, chalk, x, 1.976, 1.899, 0.348, 3.546, 0.311, 14);
            builder.drum(plaster, 0xdd_d8_cf, x, 3.512, 1.899, 0.378, 0.181, 0.41, 14);
            box(plaster, chalk, x, 3.654, 1.899, 0.884, 0.164, 0.872);
            builder.level(144);

            for (let j = 0; j < 13; j++) {
                const a = (j * 2 * PI) / 13;

                builder.drum(
                    plaster,
                    0xe6_e1_d6,
                    x + 0.33 * Math.sin(a),
                    2.006,
                    1.899 + 0.33 * Math.cos(a),
                    0.039,
                    2.949,
                    0.028,
                    5,
                );
            }

            builder.level();
        }

        box(plaster, chalk, 0, 3.853, 1.263, 10.438, 0.397, 2.696);
        box(matte, 0xb8_b7_b0, 0, 4.031, 1.278, 10.573, 0.143, 2.821);
        box(metal, 0x85_84_84, 0, 4.097, 1.284, 10.634, 0.064, 2.873);
        box(builder.lamp, builder.light(0xff_ec_c8), 0, 3.632, 1.146, 1.244, 0.053, 0.364);

        for (const s of sides) {
            const x = s * 5.038;

            for (const z of [0.22, 2.287]) {
                box(plaster, chalk, x, 4.536, z, 0.529, 1.05, 0.509);
            }

            for (const y of [4.191, 4.982]) {
                box(plaster, chalk, x, y, 1.25, 0.354, 0.128, 2.402);
                box(plaster, chalk, 3.614 * s, y, 2.353, 2.897, 0.132, 0.344);
            }

            for (let j = 0; j < 7; j++) {
                const innerX = s * (2.327 + j * 0.382);
                builder.drum(plaster, chalk, innerX, 4.503, 2.353, 0.103, 0.461, 0.062, 8);
                builder.orb(plaster, chalk, innerX, 4.587, 2.353, 0.131, 0.153, 0.143, 8);
                builder.drum(plaster, chalk, innerX, 4.783, 2.353, 0.069, 0.357, 0.118, 8);
            }
        }

        box(plaster, chalk, 0, 4.561, 2.363, 4.268, 1.09, 0.427);
        box(plaster, 0xdd_dc_d5, 0, 5.057, 2.359, 4.688, 0.143, 0.608);
        box(builder.concrete, 0xd4_cc_c0, 0, 4.627, 2.586, 3.226, 0.549, 0.046);
        builder.panel(builder.letters('ШКОЛА  № 7'), 0xff_fa_eb, 0, 4.627, 2.628, 2.895, 0.316);

        for (const d of [2.211, 2.539]) {
            const top = panel(5.141, d);
            builder.skin(plaster, chalk, [top.map(([x, , z]) => [x, 5.071, z]), top], d > 2.3);
            builder.line(plaster, chalk, top, 0.133, 0.14);
        }

        builder.skin(metal, 0x95_95_94, [panel(5.195, 2.112), panel(5.195, 2.566)]);

        for (const s of sides) {
            const path = Array.from({length: 14}, (_, j) => [
                s * (2.023 - 0.618 * Math.sin((j * PI) / 18)),
                5.128 + (j / 13) * 0.923,
                2.554,
            ]);

            builder.line(plaster, cream, path, 0.081, 0.089, 6);
        }

        for (let i = 0; i < 5; i++) {
            const point = k => [
                0.603 * Math.sin((k * 2 * PI) / 5),
                5.893 + 0.603 * Math.cos((k * 2 * PI) / 5),
                2.62,
            ];

            rod(metal, 0xa5_2b_27, point(i), point(i + 2), 0.131, 0.084);
        }
    });
};

const front = builder => {
    const {box, metal} = builder;
    const w = 45.72;

    for (let j = 0; j < 4; j++) {
        const x = entrance + 11.431 * (j - 1);
        const open = 1.804;

        buildElevation(builder, {
            w: 8.702,
            x,
            z: 0.116,
            base,
            h: dy,
            n: 3,
            rows: 4,
            width: open,
            height: 2.271,
            kind: wallStyle.transom,
            tile: wallFinish.render,
            color: cream,
            seed: 0.571 + j * 0.216,
        });

        if (j !== 1) {
            buildElevation(builder, {
                w: 8.702,
                x,
                z: 0.156,
                base: 0.497,
                h: base - 0.49,
                n: 3,
                width: 1.524,
                height: 1.974,
                kind: wallStyle.transom,
                tile: wallFinish.whitewash,
                color: lower,
                seed: 0.23 + j * 0.113,
            });
        }

        for (let k = 0; k < 3; k++) {
            const u = x + (k - 1) * 2.901;

            if (j === 1 && k !== 1) {
                buildElevation(builder, {
                    w: 1.97,
                    x: u,
                    z: 0.174,
                    base: 0.571,
                    h: 3.119,
                    width: 1.27,
                    height: 1.936,
                    kind: wallStyle.transom,
                    tile: wallFinish.render,
                    color: chalk,
                });
            }

            for (const s of sides) {
                box(
                    builder.matte,
                    0x9f_89_6e,
                    u + s * (open * 0.5 + 0.018),
                    base + dy * 2,
                    0.15,
                    0.13,
                    dy * 4,
                    0.223,
                );

                box(
                    builder.plaster,
                    buff,
                    u + s * (open * 0.5 + 0.071),
                    base + dy * 2,
                    0.224,
                    0.092,
                    dy * 4,
                    0.164,
                );
            }

            for (let i = 0; i < 4; i++) {
                const y = base + i * dy;
                box(builder.plaster, 0xca_b9_92, u, y + 0.432, 0.17, open + 0.156, 0.158, 0.246);

                if (i > 0) {
                    box(builder.plaster, cream, u, y - 0.141, 0.126, open + 0.042, 0.719, 0.068);
                }
            }
        }

        if (j > 0) {
            relief(builder, x - 5.715, cap - 1.865, 0.73);
        }
    }

    for (const [h, c, d, e] of [
        [base - 0.14, chalk, 0.183, 0.529],
        [base + 0.026, 0xc3_bc_a9, 0.097, 0.545],
        [base + dy * 2, cream, 0.184, 0.396],
        [base + dy * 2 + 0.154, chalk, 0.117, 0.448],
    ]) {
        box(builder.plaster, c, 0, h, 0.156, w + 0.179, d, e);
    }

    colonnade(builder);

    for (const u of [-21.825, -11.648, 11.081, 21.431]) {
        buildRainPipe(builder, u, cap + 0.446, 0.394);
    }

    addAddressPlate(builder, 'Октябрьская', '23', 19.291, 3.216, 0.306);
    builder.level(136);

    for (const x of [-18.649, -13.521, 2.684, 8.514, 14.119, 19.666]) {
        for (let i = 0; i < 8; i++) {
            box(metal, 0x77_7b_79, x + (i - 3.5) * 0.177, 2.246, 0.217, 0.024, 1.792, 0.026);
        }
    }

    builder.level();
};

export const buildSchool7 = builder => {
    const {box} = builder;

    buildArcadeShell(builder, school, cap + 0.512, buff, (i, w) => {
        const main = i === 6;
        let n;

        if (main) {
            n = 0;
        } else if (i === 5 || i === 7) {
            n = 4;
        } else {
            n = i === 2 ? 3 : 2;
        }

        const wall = main || i === 5 || i === 7 ? buff : 0xcb_ac_83;
        box(builder.plaster, lower, 0, 2.111, 0.025, w, 3.931, 0.167);
        box(builder.concrete, 0x98_73_68, 0, -0.154, 0.089, w + 0.021, 1.457, 0.114);

        let selectedWidth;

        if (main) {
            selectedWidth = 0;
        } else {
            selectedWidth = i === 7 || i === 5 ? 1.267 : 1.593;
        }

        buildElevation(builder, {
            w,
            z: 0.066,
            base,
            h: dy,
            rows: 4,
            n: Math.max(n, 1),
            tile: wallFinish.silicate,
            kind: wallStyle.transom,
            color: wall,
            width: selectedWidth,
            height: main ? 0 : 2.043,
            seed: 0.155 + i * 0.222,
        });

        if (main) {
            front(builder);
        } else {
            buildElevation(builder, {
                w,
                z: 0.126,
                base: 0.558,
                h: base - 0.558,
                n,
                width: 1.279,
                height: 1.764,
                kind: wallStyle.transom,
                tile: wallFinish.whitewash,
                color: lower,
            });

            box(builder.plaster, lower, 0, base, 0.136, w + 0.04, 0.189, 0.232);
            box(builder.plaster, cream, 0, base + dy * 2, 0.149, w + 0.041, 0.184, 0.222);

            if (i === 2) {
                buildShopBay(builder, 0, 0.171, 3.776, 0.391, 2.895, {
                    id: 7,
                    n: 4,
                    door: 1,
                    leaves: 2,
                    frame: iron,
                });
            }
        }

        for (const [h, d, t] of [
            [cap + 0.026, 0.352, 0.176],
            [cap + 0.187, 0.578, 0.163],
            [cap + 0.437, 0.787, 0.198],
        ]) {
            box(builder.plaster, chalk, 0, h, d * 0.5 - 0.125, w + d * 0.617, t, d);
        }
    });

    buildHippedRoof(builder, 45.737, 11.733, cap + 0.628, {
        lift: 1.677,
        tint: 0x60_64_68,
        flues: 5,
    });

    for (const s of sides) {
        builder.pose(15.176 * s, 0, -5.616, 0, () => {
            buildHippedRoof(builder, s > 0 ? 15.396 : 14.055, 8.678, cap + 0.521, {
                hip: 2.232,
                lift: 1.133,
                tint: 0x68_69_67,
                flues: 1,
            });
        });
    }

    const x = 6.831;
    buildCampusFlag(builder, x, 17.114, builder.ground(x, 17.114), 12.852);

    builder.pose(-17.85, 0, -16.586, PI * 0.5 + 0.011, () => {
        box(builder.matte, 0xdf_d7_bf, 0, 2.686, 0, 13.247, 6.259, 9.893);

        for (const s of sides) {
            builder.pose(0, 0, s * 4.985, s > 0 ? 0 : PI, () => {
                buildShopBay(builder, 0, 0.021, 11.955, 1.207, 3.831, {
                    id: 7,
                    n: 8,
                    frame: 0x70_81_8a,
                    tint: 0x9e_ae_ae,
                });
            });
        }

        box(builder.metal, iron, 0, 5.901, 0, 13.576, 0.236, 10.188);
    });
};

export const buildSchool7Hall = builder => {
    const {box, matte, metal} = builder;
    const w = 44.171;
    const d = 25.719;
    const h = 10.486;
    box(builder.plaster, 0xbe_c5_ba, 0, h * 0.5 - 0.433, 0, w, h + 0.802, d);

    for (const s of sides) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.042,
                base: 0.517,
                h: 4.886,
                n: 12,
                rows: 2,
                width: 2.527,
                height: 3.146,
                tile: wallFinish.squares,
                kind: wallStyle.metalFrame,
                color: 0xdf_db_cb,
                seed: 0.962 + s * 0.23,
            });

            box(metal, 0x4c_76_95, 0, 5.472, 0.121, w, 0.497, 0.338);

            for (let i = 0; i < 7; i++) {
                box(matte, 0xbb_bd_bb, (i - 3) * 6.29, 5.268, 0.086, 0.371, 10.478, 0.347);
            }

            if (s > 0) {
                buildShopBay(builder, -18.553, 0.235, 5.066, 0.084, 3.724, {
                    n: 4,
                    id: 6,
                    door: 1,
                    leaves: 2,
                    frame: 0x60_80_9b,
                });
            }
        });

        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.042,
                base: 0.543,
                h: 9.94,
                n: 6,
                width: 2.981,
                height: 4.223,
                tile: wallFinish.squares,
                kind: wallStyle.metalFrame,
                color: 0xdd_d9_c6,
            });

            box(metal, 0x82_86_84, 0, 0.074, 0.036, d, 1.241, 0.106);

            for (let i = 0; i < 7; i++) {
                box(metal, 0x70_7c_73, (i - 3) * 3.664, 5.094, 0.088, 0.081, 9.878, 0.134);
            }
        });
    }

    buildSchoolRoof(builder, 0, 0, w, d, h, 4);
};
