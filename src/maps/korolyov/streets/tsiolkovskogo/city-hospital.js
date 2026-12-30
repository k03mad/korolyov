import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {parkedResponse} from '../../../../traffic/emergency/responders.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {
    buildClinicName,
    buildHandrail,
    buildClinicRamp,
    buildClinicSteps,
    buildWardWall,
    buildWallVent,
} from '../../buildings/facades/hospital.js';

import {
    hospitalWardWings,
    HOSPITAL_LOBBY_X,
    hospitalServiceVans,
    hospitalFrontFence,
} from './hospital-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x55_38_36;
const steel = 0x7d_83_88;
const cream = 0xe7_dc_b6;
const beige = 0xd7_b5_89;
const slate = 0x6a_6b_69;
const dark = 0x4c_49_45;
const dy = 3.506;
const base = 0.961;
const cap = 1.647;
const top = base + 7 * dy + cap;

const mainPorch = builder => {
    const {box, metal, matte, line, level} = builder;
    const sill = 0.669;
    const y = builder.ground(HOSPITAL_LOBBY_X, 39.76);
    const lift = sill - y;
    const front = 32.392;

    builder.pose(HOSPITAL_LOBBY_X, 0, front, 0, () => {
        const grey = 0x95_9b_9e;
        const width = 15.46;
        const depth = 5.789;
        const ledge = 5.694;
        box(builder.concrete, grey, 0, sill - 0.87, 1.694, 17.832, 1.739, 3.519);
        box(builder.granite, 0xb7_b6_b0, 0, sill - 0.089, 1.747, 17.96, 0.204, 3.59);

        for (const s of [-1, 1]) {
            const u = s * 5.442;

            buildShopBay(builder, u, 0.167, 4.918, sill, 3.772, {
                id: 5,
                n: 4,
                tint: 0xad_bb_c3,
                frame: dark,
                sill: 0.029,
                transom: 2.799,
            });

            buildShopBay(builder, s * 1.478, 0.194, 2.77, sill, 3.755, {
                id: 5,
                n: 3,
                tint: 0xc2_cb_cc,
                frame: dark,
                sill: 0.044,
                door: s > 0 ? 0 : 1,
                leaves: 2,
                transom: 2.465,
            });

            box(metal, 0x89_73_6c, s * 3.017, 2.522, 0.371, 0.507, 4.178, 0.372);
            box(metal, brown, s * 7.722, 2.753, 0.318, 0.747, 5.586, 0.871);

            for (const z of [1.507, 3.146, 4.88]) {
                const x = s * 7.55;
                box(builder.granite, 0x66_5d_59, x, 0.193, z, 0.653, 2.132, 0.648);
                box(metal, brown, x, 2.891, z, 0.33, 3.725, 0.36);
                box(metal, 0xba_b4_ac, x, 1.24, z, 0.692, 0.124, 0.691);
            }

            const capline = [
                [s * 7.618, 4.714, depth],
                [s * 7.618, 5.161, depth - 0.131],
                [s * 7.618, 5.492, depth - 0.469],
                [s * 7.618, 5.556, depth - 1.071],
                [s * 7.618, 5.56, 0],
            ];

            line(metal, brown, capline, 0.469, 0.404, 7);
            level(161);

            for (let j = 0; j < 4; j++) {
                box(metal, 0xdd_d8_c9, 3.017 * s, 2.358 - 0.081 * j, 0.569, 0.326, 0.047, 0.021);
            }

            level();
        }

        const shade = metal;
        box(shade, steel, 0, ledge - 0.057, depth * 0.5, width + 0.349, 0.194, depth + 0.196);
        box(metal, 0x3e_41_40, 0, 4.507, depth * 0.493, width + 0.046, 0.181, depth - 0.038);
        box(metal, grey, 0, 5.042, depth, width, 1.276, 0.456);

        for (const s of [-1, 1]) {
            box(metal, brown, s * 7.761, 5.034, depth * 0.5, 0.221, 1.226, depth + 0.088);
        }

        for (const h of [4.526, 5.598]) {
            box(metal, 0xbd_c1_c1, 0, h, depth + 0.237, width + 0.056, 0.065, 0.044);
        }

        buildClinicName(
            builder,
            'ГБУЗ МО КОРОЛЁВСКАЯ ГОРОДСКАЯ БОЛЬНИЦА',
            0,
            5.003,
            depth + 0.284,
            width - 0.514,
            1.158,
            true,
        );

        for (let i = -4; i <= 4; i++) {
            for (let j = 0; j < 3; j++) {
                box(
                    builder.lamp,
                    builder.light(0xff_ef_d8, 0.836),
                    i * 1.656,
                    4.39,
                    1.423 + j * 1.666,
                    0.165,
                    0.044,
                    0.171,
                );
            }
        }

        level(128);

        for (let i = -16; i <= 16; i++) {
            box(metal, 0x5b_5b_59, 0.45 * i, 4.409, 2.876, 0.018, 0.019, 5.422);
        }

        for (let j = 1; j <= 6; j++) {
            box(metal, 0x58_53_52, 0, 4.408, j * 0.842, width, 0.022, 0.025);
        }

        level();
        buildClinicSteps(builder, 0.881, 3.544, 12.407, y, lift, 5, 0.424, 0xb5_b0_a9);

        for (const u of [-5.142, 6.884]) {
            buildHandrail(
                builder,
                [
                    [u, sill, 1.236],
                    [u, sill, 3.521],
                    [u, y + 0.028, 5.618],
                ],
                0.911,
            );
        }

        buildClinicRamp(builder, -6.216, 3.526, 1.709, y, lift, 7.435);

        for (const x of [-7.93, 7.71]) {
            builder.drum(matte, 0x35_39_34, x, y + 0.409, 6.187, 0.268, 0.811, 0.27, 12);
            builder.drum(metal, 0x58_5b_59, x, y + 0.798, 6.187, 0.296, 0.071, 0.296, 12);
            builder.drum(matte, 0x20_22_21, x, y + 0.84, 6.187, 0.208, 0.045, 0.194, 12);
            const curve = [];

            for (let j = 0; j < 9; j++) {
                curve.push([
                    x + 0.292 * Math.cos((j * PI) / 8),
                    y + 0.861 + 0.282 * Math.sin((j * PI) / 8),
                    6.188,
                ]);
            }

            line(metal, 0x26_27_24, curve, 0.05, 0.043, 5);
        }
    });
};

const tiled = (builder, x, w, n, seed) => {
    const {box, metal} = builder;
    const dx = w / n;

    const stock = {
        w,
        n,
        x,
        base: 0.668,
        rows: 2,
        h: 3.631,
        cap: 1.757,
        seed,
        width: Math.min(4.282, dx - 0.71),
        tile: wallFinish.squares,
        color: cream,
        kind: wallStyle.transom,
        height: 2.157,
        plinth: 0x84_84_89,
    };

    buildWardWall(builder, w, n, 2, stock);

    for (let i = 0; i < n; i++) {
        const u = x + (i + 0.5 - n * 0.5) * dx;
        buildWallVent(builder, u, 8.483, 0.098, 0.403, 0.279);

        if (i > 0) {
            box(metal, 0xca_c0_a8, u - dx * 0.5, 4.913, 0.085, 0.048, 9.23, 0.078);
        }
    }

    box(metal, 0xbe_b9_a3, x, 4.183, 0.084, w, 0.063, 0.078);
    box(metal, 0x9b_94_7e, x, 9.613, 0.09, w + 0.064, 0.151, 0.149);
};

const wingWall = (builder, x, z, a, w, n, seed) => {
    builder.pose(x, 0, z, a, () => {
        const options = {
            base,
            h: dy,
            cap,
            seed,
            color: 0xe1_bb_97,
            tile: wallFinish.silicate,
            kind: wallStyle.transom,
            width: 2.097,
            height: 1.786,
            plinth: 0x9d_81_6b,
            units: Math.floor(n / 10),
        };

        buildWardWall(builder, w, n, 7, options);

        for (let i = 1; i < n; i += 5) {
            const u = w * ((i + 0.514) / n - 0.5);
            buildWallVent(builder, u, top - 1.171, 0.137, 0.727, 0.421);
        }

        if (n >= 8) {
            for (const u of [-w * 0.5 + 0.227, w * 0.5 - 0.272]) {
                buildRainPipe(builder, u, top, 0.157);
            }

            for (const u of [-w * 0.5 + 1.317, w * 0.5 - 1.286]) {
                builder.box(builder.metal, 0x64_65_65, u, top + 1.42, 0.13, 0.076, 2.897, 0.081);
                builder.box(builder.metal, 0xd4_d7_cf, u, top + 2.588, 0.14, 0.133, 1.243, 0.125);
            }
        }
    });
};

const veranda = (builder, x, z, a, span) => {
    const {box, metal} = builder;

    builder.pose(x, 0, z, a, () => {
        const count = Math.floor(span / 0.157);

        for (let j = 1; j < 7; j++) {
            const y = base + j * dy + 0.013;
            const enclosed = j === 2 || j === 5;
            box(builder.concrete, 0xa4_99_82, 0, y, 0.477, span, 0.177, 1.007);

            if (enclosed) {
                buildElevation(builder, {
                    w: span,
                    n: 3,
                    z: 0.941,
                    base: y + 0.018,
                    h: dy,
                    rows: 1,
                    width: span / 3 - 0.058,
                    height: 1.793,
                    color: 0xba_b8_a9,
                    tile: wallFinish.siding,
                    kind: wallStyle.veranda,
                    seed: j * 0.447,
                });

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        0xaf_ae_aa,
                        s * (span * 0.5 - 0.011),
                        y + dy * 0.5,
                        0.478,
                        0.094,
                        dy,
                        0.94,
                    );
                }
            } else {
                box(metal, slate, 0, y + 0.942, 1.003, span, 0.068, 0.069);
                builder.level(164);

                for (let i = 0; i < count; i++) {
                    box(
                        metal,
                        0x62_5e_56,
                        span * ((i + 0.5) / count - 0.5),
                        y + 0.478,
                        1.004,
                        0.029,
                        0.938,
                        0.041,
                    );
                }

                builder.level();
            }
        }
    });
};

const mainBlock = builder => {
    const {box, metal, matte} = builder;
    wingWall(builder, -29.326, -23.45, PI, 111.581, 32, 0.16);
    wingWall(builder, -29.342, -7.625, 0, 111.535, 32, 0.332);
    wingWall(builder, -85.099, -15.527, half, 15.845, 4, 0.254);
    wingWall(builder, 26.424, -7.174, half, 0.933, 1, 0.688);
    wingWall(builder, 55.729, -32.431, PI, 58.676, 17, 0.719);
    wingWall(builder, 61.301, -15.193, 0, 47.481, 14, 0.637);
    wingWall(builder, 85.061, -23.789, -half, 17.326, 4, 0.592);
    veranda(builder, -81.391, -23.483, PI, 6.189);
    veranda(builder, 81.644, -32.469, PI, 6.216);
    veranda(builder, 81.664, -15.158, 0, 6.002);

    for (const [x, z, a, w, n] of [
        [37.57, -10.983, -half, 8.493, 2],
        [31.993, -6.746, 0, 11.132, 2],
        [26.416, -27.925, half, 8.945, 2],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildWardWall(builder, w, n, 7, {
                base,
                h: dy,
                cap,
                seed: 0.161,
                color: beige,
                tile: wallFinish.silicate,
                width: 1.413,
            }),
        );
    }

    // the stepped roof has a raised lift housing, stacks and antenna stays
    for (const [x0, z0, x1, z1, y, count] of hospitalWardWings) {
        buildSchoolRoof(builder, (x0 + x1) * 0.5, (z0 + z1) * 0.5, x1 - x0, z1 - z0, y, count);
    }

    for (const [u, z] of [
        [-67.718, -15.133],
        [-13.317, -15.337],
        [31.853, -20.777],
        [64.894, -24.619],
    ]) {
        box(matte, 0x7b_79_76, u, top + 0.717, z, 6.184, 1.827, 4.407);
        box(metal, 0x5a_5b_59, u, top + 1.638, z, 6.421, 0.172, 4.643);
        box(metal, 0x5a_5b_59, u, top + 0.387, z + 2.251, 2.764, 0.876, 0.16);

        for (const s of [-1, 1]) {
            builder.drum(
                metal,
                0x9f_a1_9d,
                u + s * 3.969,
                top + 0.939,
                z - 0.792,
                0.197,
                2.227,
                0.211,
                11,
            );

            builder.drum(
                metal,
                slate,
                u + s * 3.969,
                top + 2.049,
                z - 0.789,
                0.286,
                0.147,
                0.219,
                11,
            );
        }
    }

    const u = -54.087,
        z = -16.199;

    box(metal, 0x9f_9e_99, u, top + 3.249, z, 0.098, 6.549, 0.09);

    for (const s of [-1, 1]) {
        builder.line(
            metal,
            slate,
            [
                [u + 3.848 * s, top - 0.144, z + 3.521],
                [u, top + 5.712, z],
                [u + 2.992 * s, top - 0.139, z - 3.307],
            ],
            0.02,
        );
    }
};

const atriumWings = builder => {
    const front = 32.392,
        left = -83.658,
        right = 29.017;

    const gap = 8.418;

    builder.pose(0, 0, front, 0, () => {
        const l = HOSPITAL_LOBBY_X - gap,
            r = HOSPITAL_LOBBY_X + gap;

        tiled(builder, (l + left) * 0.5, l - left, 15, 0.218);
        tiled(builder, (r + right) * 0.5, right - r, 4, 0.508);

        buildWardWall(builder, gap * 2, 3, 1, {
            x: HOSPITAL_LOBBY_X,
            base: 4.387,
            h: 3.574,
            cap: 1.726,
            baseWall: false,
            width: 4.547,
            height: 2.208,
            tile: wallFinish.squares,
            color: cream,
            seed: 0.641,
        });

        for (const s of [-1, 1]) {
            const u = HOSPITAL_LOBBY_X + s * 7.987;
            builder.box(builder.plaster, cream, u, 2.658, 0.014, 0.966, 6.884, 0.269);
            builder.box(builder.metal, 0xb6_b1_a1, u, 2.817, 0.108, 0.041, 6.309, 0.149);
        }

        for (let i = -1; i <= 1; i++) {
            buildWallVent(builder, HOSPITAL_LOBBY_X + i * 5.597, 8.483, 0.098, 0.403, 0.279);
        }

        builder.box(
            builder.concrete,
            0xa7_a6_95,
            HOSPITAL_LOBBY_X,
            0.011,
            -0.081,
            17.091,
            1.482,
            0.24,
        );
    });

    for (const [x, z, a, w, n] of [
        [left, 22.764, half, 19.293, 4],
        [right, 23.651, -half, 17.547, 4],
        [-27.319, 14.831, PI, 112.675, 22],
    ]) {
        builder.pose(x, 0, z, a, () => tiled(builder, 0, w, n, 0.278 + z * 0.013));
    }

    builder.pose(-80, 0, 13.133, PI, () => tiled(builder, 0, 7.364, 2, 0.341));
    builder.box(builder.plaster, cream, -80, 4.527, 13.982, 7.324, 9.987, 1.698);

    for (const [i, [x0, z0, x1, z1]] of hospitalWardWings.entries()) {
        if (i < 4) {
            continue;
        }

        for (const s of [-1, 1]) {
            builder.pose(s < 0 ? x0 : x1, 0, (z0 + z1) * 0.5, -s * half, () => {
                const span = z1 - z0;

                buildWardWall(builder, span, 6, 2, {
                    base: 0.761,
                    h: 3.637,
                    cap: 1.646,
                    width: 2.011,
                    color: i === 6 ? cream : beige,
                    seed: i * 0.216 + s * 0.317,
                });
            });
        }
    }

    for (const x of [-47.362, -1.391]) {
        for (let i = 0; i < 4; i++) {
            const u = x + 6.301 * (i - 1.5);
            const z = 4.222 + 2.189 * Math.sin(i + u);
            builder.drum(builder.matte, 0x48_39_2a, u, 2.052, z, 0.123, 6.193, 0.094, 8);

            for (let j = 0; j < 3; j++) {
                const color = j === 2 ? 0x59_74_4b : 0x48_5f_36;

                builder.orb(
                    builder.matte,
                    color,
                    u + Math.cos(i + j) * 0.832,
                    4.728 + j * 0.967,
                    z + 0.438 * Math.sin(j),
                    1.552,
                    1.728,
                    1.241,
                    7,
                );
            }
        }
    }

    mainPorch(builder);
};

const emergencyPorch = builder => {
    const {box, metal, matte} = builder;

    const x = 85.091,
        z = -23.816;

    const y = builder.ground(92.831, z);

    builder.pose(x, y, z, -half, () => {
        const tint = 0x9c_a5_ac;
        const k = 0x5c_63_5f;
        const canopy = 6.063;
        box(metal, 0x82_86_87, 0, canopy - 0.387, 6.841, 12.436, 0.759, 13.809);
        box(metal, 0x69_6e_73, 0, canopy - 0.466, 6.828, 12.531, 0.191, 13.953);
        box(metal, steel, 0, canopy, 6.794, 12.636, 0.161, 14.006);

        for (const s of [-1, 1]) {
            const u = s * 5.967;
            box(metal, tint, u, canopy - 0.316, 6.787, 0.718, 0.757, 13.938);
            box(metal, 0x55_5c_60, u, canopy - 0.733, 6.824, 0.443, 0.089, 13.96);

            builder.rod(
                builder.plaster,
                0xc3_c7_c6,
                [u * 0.913, -0.211, 11.316],
                [u, canopy - 0.561, 13.144],
                0.588,
                0.63,
            );

            builder.rod(
                matte,
                0x9a_a1_a7,
                [u * 0.945, 0.198, 11.242],
                [u * 0.979, canopy - 0.661, 12.648],
                0.678,
                0.337,
            );

            box(builder.concrete, slate, u * 0.915, 0.073, 11.266, 0.867, 0.512, 0.856);
            box(metal, 0x55_55_52, u * 0.75, canopy - 0.829, 6.331, 0.539, 0.199, 1.611);

            box(
                builder.lamp,
                builder.light(0xff_ef_d7),
                u * 0.75,
                canopy - 0.917,
                6.331,
                0.488,
                0.073,
                1.47,
            );

            box(metal, k, u, 2.673, 0.618, 0.188, 5.672, 0.276);
        }

        const innerCream = 0xc4_bd_a9;
        // a gently raised drop-off lane under the canopy, level with the door
        const platform = 0.687;
        box(builder.concrete, 0xab_9b_82, 0, 2.035, 0.162, 10.874, 5.579, 0.418);
        box(builder.concrete, 0xae_a6_9b, 0, 0.119, 0.738, 8.773, 1.126, 1.453);
        box(builder.granite, 0xb7_b5_b1, 0, platform, 0.78, 8.782, 0.044, 1.467);

        for (const s of [-1, 1]) {
            const u = 1.258 * s;
            box(matte, 0x4c_49_45, u, 2.303, 0.501, 2.287, 3.257, 0.287);
            box(metal, 0x81_86_82, u, 2.255, 0.657, 2.141, 3.134, 0.096);
            box(metal, 0x24_2a_26, u - s * 0.829, 2.314, 0.723, 0.049, 0.491, 0.126);
            box(metal, 0xde_db_c8, u, 2.857, 0.723, 0.531, 0.308, 0.038);
        }

        box(metal, 0x62_7f_94, 0, 4.437, 1.094, 10.836, 0.986, 2.19);
        buildClinicName(builder, 'ПРИЁМНОЕ ОТДЕЛЕНИЕ', 0, 4.401, 2.216, 8.379, 0.934);
        const outer = 5.268;

        for (const [a, b, innerY, u] of [
            [-8.461, -7.172, 0.019, 0.561],
            [-7.172, -5.69, 0.561, 0.729],
            [-5.69, -3.817, 0.729, 0.831],
            [-3.817, 5.51, 0.831, 0.831],
            [5.51, 7.927, 0.831, 0.691],
            [7.927, 9.149, 0.691, 0.024],
        ]) {
            const l = b - a;

            box(
                builder.concrete,
                innerCream,
                (a + b) * 0.5,
                (innerY + u) * 0.5 - 0.438,
                outer,
                l + 0.025,
                0.917,
                0.123,
                0,
                0,
                Math.atan2(u - innerY, l),
            );

            builder.rod(
                metal,
                0xe7_de_c6,
                [a, innerY + 0.038, outer],
                [b, u + 0.038, outer],
                0.165,
                0.077,
            );
        }

        builder.level(175);

        for (let i = 0; i < 26; i++) {
            box(metal, 0x6a_70_74, 0, canopy - 0.823, 0.826 + i * 0.492, 11.768, 0.081, 0.037);
        }

        builder.level();
    });
};

const medicalBadge = builder =>
    builder.graphic(
        'bowl of hygieia',
        192,
        192,
        ctx => {
            ctx.fillStyle = '#deddd5';
            ctx.beginPath();
            ctx.arc(96, 96, 94, 0, 2 * PI);
            ctx.fill();
            ctx.strokeStyle = '#a39c90';
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.shadowColor = '#302824';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetY = 3;
            ctx.strokeStyle = '#f8fbf2';
            ctx.fillStyle = '#f8fbf2';
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(48, 76);
            ctx.quadraticCurveTo(90, 148, 135, 76);
            ctx.fill();
            ctx.fillRect(88, 103, 7, 59);
            ctx.beginPath();
            ctx.moveTo(64, 163);
            ctx.lineTo(120, 163);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(111, 148);
            ctx.bezierCurveTo(82, 138, 52, 139, 92, 122);
            ctx.bezierCurveTo(148, 100, 170, 47, 146, 34);
            ctx.bezierCurveTo(125, 20, 110, 37, 110, 48);
            ctx.stroke();
            ctx.save();
            ctx.translate(104, 51);
            ctx.rotate(-0.671);
            ctx.beginPath();
            ctx.ellipse(0, 0, 15, 7, 0, 0, 2 * PI);
            ctx.fill();
            ctx.restore();
            ctx.fillStyle = '#96856d';
            ctx.beginPath();
            ctx.arc(101, 51, 2.426, 0, PI * 2);
            ctx.fill();
        },
        true,
    );

const hospitalApproach = builder => {
    const {metal, box} = builder;
    const sign = medicalBadge(builder);
    builder.level(166);

    for (const [x, z, u, v] of [
        ...hospitalFrontFence,
        [162.408, 63.021, 201.811, 63.54],
        [207.627, 63.637, 264.217, 64.389],
    ]) {
        const l = Math.hypot(u - x, v - z);
        const n = Math.max(Math.round(l / 2.712), 1);

        for (let i = 1; i < n; i += 3) {
            const t = (i + 0.5) / n;

            const a = x + t * (u - x),
                b = z + t * (v - z),
                y = builder.ground(a, b) + 1.101;

            for (const s of [-1, 1]) {
                builder.panel(
                    sign,
                    builder.light(0xff_ff_ff, 0.736),
                    a,
                    y,
                    b + s * 0.063,
                    0.503,
                    0.503,
                    s < 0 ? PI : 0,
                );
            }
        }
    }

    builder.level();

    for (const [x, z, r] of [
        [102.728, 62.518, 4.35],
        [204.733, 63.571, 2.908],
        [105.13, -134.347, 4.431],
    ]) {
        const frame = x < 160 ? 0x3c_46_47 : 0x40_52_50;

        for (const s of [-1, 1]) {
            const u = x + s * r,
                y = builder.ground(u, z);

            box(builder.concrete, 0xa3_9e_92, u, y + 0.149, z, 0.488, 0.451, 0.497);
            box(metal, frame, u, y + 1.328, z, 0.268, 2.489, 0.278);
            box(metal, 0x4c_49_46, u, y + 2.493, z, 0.391, 0.121, 0.4);
            box(builder.lamp, builder.light(0xff_df_b1), u, y + 2.647, z, 0.261, 0.271, 0.259);
            builder.drum(metal, 0x58_4d_49, u, y + 2.856, z, 0.292, 0.172, 0.037, 4, PI * 0.25);
        }
    }

    for (const [x, z, a] of hospitalServiceVans) {
        builder.level(287);
        builder.pose(x, builder.ground(x, z) - 0.009, z, a, () => parkedResponse(builder));
        builder.level();
    }
};

export const buildTsiolkovskogo24Hospital = builder => {
    mainBlock(builder);
    atriumWings(builder);
    emergencyPorch(builder);
    hospitalApproach(builder);
};
