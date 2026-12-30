import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {
    buildHandrail,
    buildClinicSteps,
    buildClinicRamp,
    buildWardWall,
    buildWallVent,
} from '../../buildings/facades/hospital.js';

const {PI} = Math,
    half = PI * 0.5;

const marble = 0xe6_de_d4;
const cream = 0xef_e9_e2;
const white = 0xe6_e5_e3;
const dark = 0x4c_3a_36;
const bronze = 0x98_65_57;

const level = 0.917,
    step = 3.402;

const sky = n => level + step * n + 0.031;

const panelDoor = (builder, x, z, base, colour = dark, modern = false) => {
    const {box, metal, matte} = builder;
    box(builder.plaster, 0xca_c1_b2, x, base + 1.464, z, 2.035, 3.027, 0.339);
    box(matte, dark, x, base + 1.267, z + 0.208, 1.874, 2.529, 0.139);

    for (const s of [-1, 1]) {
        const u = x + s * 0.433;
        box(metal, colour, u, base + 1.236, z + 0.284, 0.833, 2.426, 0.085);
        box(metal, 0xdc_dc_ce, x + s * 0.134, base + 1.181, z + 0.367, 0.037, 0.39, 0.082);

        if (modern) {
            box(builder.glass, 0x66_71_78, u, base + 1.787, z + 0.337, 0.699, 0.973, 0.024);
        }
    }

    box(metal, 0x85_7a_70, x, base + 0.008, z + 0.256, 1.882, 0.021, 0.452);
};

const maternityPorch = builder => {
    const {box, metal} = builder;
    const sill = 0.879;
    const y = builder.ground(0.132, 1.717);
    const rise = sill - y;

    builder.pose(0.122, 0, -2.757, 0, () => {
        box(builder.concrete, 0x86_81_7b, 0, sill - 0.816, 1.484, 12.377, 1.626, 3.036);
        box(builder.granite, 0xb7_b8_b2, 0, sill - 0.056, 1.493, 12.411, 0.125, 3.042);
        box(builder.plaster, cream, 0, 2.301, 0.069, 11.771, 3.585, 0.286);
        panelDoor(builder, -3.262, 0.199, sill);
        panelDoor(builder, 3.348, 0.199, sill);

        for (const s of [-1, 1]) {
            const x = s * 4.156;
            box(metal, white, s * 1.065, 2.529, 0.253, 1.638, 2.322, 0.191);
            box(builder.glass, 0x72_81_7e, s * 1.065, 2.529, 0.358, 1.511, 2.194, 0.033);
            box(metal, white, s * 1.065, 3.216, 0.384, 1.511, 0.045, 0.089);
            box(metal, white, s * 1.065, 2.466, 0.388, 0.058, 2.108, 0.073);

            for (const u of [1.617, 5.641]) {
                box(builder.plaster, white, s * u, 2.478, 2.132, 0.596, 3.312, 0.741);
                box(builder.granite, 0xa7_a2_9b, s * u, 0.943, 2.132, 0.708, 0.125, 0.798);
            }

            buildClinicSteps(builder, x, 3.036, 2.56, y, rise, 5, 0.344, 0xb5_ab_a3);

            for (const k of [-1, 1]) {
                const u = x + 1.173 * k;

                buildHandrail(
                    builder,
                    [
                        [u, sill, 2.654],
                        [u, sill, 3.098],
                        [u, y + 0.037, 4.708],
                    ],
                    0.911,
                );
            }

            box(metal, 0xbe_b9_b1, s * 2.34, 2.962, 0.288, 0.741, 0.66, 0.085);

            for (let j = 0; j < 4; j++) {
                box(metal, 0x6a_70_74, s * 2.34, 3.118 - 0.088 * j, 0.342, 0.529, 0.022, 0.03);
            }

            box(metal, 0xe7_e1_d6, s * 3.826, 3.999, 1.598, 1.284, 0.076, 0.643);

            box(
                builder.lamp,
                builder.light(0xff_ee_d9),
                s * 3.826,
                3.94,
                1.598,
                1.124,
                0.079,
                0.477,
            );
        }

        buildHandrail(
            builder,
            [
                [-1.661, sill, 2.957],
                [1.661, sill, 2.957],
            ],
            0.997,
        );

        builder.pose(-6.144, 0, 1.297, half, () =>
            buildClinicRamp(builder, 0, 0, 1.523, y, rise, 9.184),
        );

        box(metal, 0xb6_b8_ba, 0, 4.312, 1.701, 12.856, 0.653, 3.535);
        box(metal, white, 0, 4.391, 3.464, 12.991, 0.843, 0.167);

        for (let i = -4; i <= 4; i++) {
            box(metal, 0xc6_c7_cb, 1.507 * i, 4.383, 3.551, 0.019, 0.788, 0.016);
        }

        box(metal, 0x93_97_99, 0, 4.797, 1.762, 13.153, 0.086, 3.687);

        const board = builder.graphic('роддом / Октябрьская', 1024, 144, (ctx, w, h) => {
            ctx.fillStyle = '#f7f6f7';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#148ba5';

            for (const [x, graphicY] of [
                [0, 0],
                [1, 0],
                [0, 1],
                [1, 1],
                [-1, 0.5],
                [0.5, -1],
            ]) {
                ctx.fillRect(59 + x * 19, 61 + graphicY * 18, 14, 14);
            }

            ctx.fillStyle = '#253946';
            ctx.font = 'bold 83px Arial';
            ctx.textBaseline = 'middle';
            ctx.fillText('РОДИЛЬНЫЙ  ДОМ', 132, 79, 681);
            ctx.fillStyle = '#667477';
            ctx.font = '23px Arial';
            ctx.fillText('МОСКОВСКАЯ', 858, 61, 133);
            ctx.fillText('ОБЛАСТЬ', 858, 87);
        });

        box(metal, 0xb1_a6_9b, 0, 7.757, 0.146, 7.248, 1.121, 0.248);
        builder.panel(board, 0xff_ff_ff, 0, 7.766, 0.284, 7.187, 1.047);
    });
};

const sidePorch = (builder, x, z, receiving) => {
    const {box, metal} = builder;
    const y = builder.ground(x, z + 3.625);
    const rise = 0.784;

    builder.pose(x, y, z, 0, () => {
        box(builder.concrete, 0xaf_ab_a3, 0, -0.045, 0.899, 15.92, 1.621, 1.967);
        box(builder.granite, 0xb8_b3_ac, 0, rise - 0.045, 0.927, 15.938, 0.096, 2.023);
        buildClinicSteps(builder, 0, 1.989, 3.21, 0, rise, 5, 0.332);

        for (const s of [-1, 1]) {
            for (const u of [2.361, 7.489]) {
                box(builder.plaster, white, u * s, 2.18, 1.507, 0.488, 3.118, 0.445);
                box(builder.granite, 0x8e_8a_82, u * s, 0.796, 1.507, 0.594, 0.149, 0.573);
            }

            buildHandrail(
                builder,
                [
                    [1.471 * s, rise, 1.637],
                    [1.471 * s, rise, 1.986],
                    [1.471 * s, 0.009, 3.633],
                ],
                0.896,
            );
        }

        box(metal, 0xbe_c1_bc, 0, 3.81, 1.246, 16.498, 0.231, 2.675);
        box(metal, 0x84_87_86, 0, 3.928, 1.251, 16.599, 0.125, 2.747);
        box(builder.plaster, marble, 0, 2.206, 0.064, 3.661, 3.291, 0.317);
        panelDoor(builder, 0, 0.183, rise, 0x59_42_3c);
        const word = receiving ? 'ПРИЁМНОЕ ОТДЕЛЕНИЕ' : 'ОТДЕЛЕНИЕ ПЕРЕЛИВАНИЯ КРОВИ';
        box(metal, 0xe4_e0_d5, 0, 3.373, 0.541, 3.218, 0.289, 0.083);
        builder.panel(builder.letters(word), 0x29_34_38, 0, 3.372, 0.587, 2.963, 0.226);
        box(builder.lamp, builder.light(0xff_e6_c6), 0, 3.662, 1.546, 0.918, 0.097, 0.526);

        if (receiving) {
            box(builder.plaster, 0xe9_e5_e1, 5.084, 2.16, 0.121, 5.435, 3.109, 0.278);

            for (let i = 0; i < 7; i++) {
                for (let j = 0; j < 3; j++) {
                    box(
                        builder.matte,
                        0x34_36_33,
                        3.132 + i * 0.636,
                        3.422 - 0.29 * j,
                        0.273,
                        0.163,
                        0.154,
                        0.019,
                    );
                }
            }
        } else {
            for (let j = 0; j < 2; j++) {
                box(
                    metal,
                    0x53_55_55,
                    (j - 0.5) * 0.622,
                    0.397,
                    2.808,
                    0.171,
                    0.057,
                    1.854,
                    0,
                    0.445,
                );
            }
        }

        buildHandrail(
            builder,
            [
                [-7.739, rise, 1.89],
                [-2.649, rise, 1.89],
            ],
            0.799,
        );
    });
};

const brickWall = (builder, x, z, a, w, n, rows, options = {}) => {
    const top = sky(rows);
    const h = top + 1.002;

    const stock = {
        base: level,
        h: step,
        cap: 1.034,
        width: 1.744,
        height: 1.942,
        tile: wallFinish.silicate,
        kind: wallStyle.transom,
        color: 0xdf_cc_b6,
        plinth: 0x78_73_6a,
    };

    builder.pose(x, 0, z, a, () => {
        buildWardWall(builder, w, n, rows, {
            ...stock,
            seed: x * 0.264 + z * 0.37,
            units: Math.floor(n / 7),
            ...options,
        });

        builder.box(builder.metal, 0x53_4b_47, 0, h, 0.157, w + 0.154, 0.167, 0.41);
        builder.box(builder.plaster, 0xc8_b6_a6, 0, h - 0.232, 0.092, w + 0.108, 0.152, 0.381);

        for (let i = 0; i < n; i += 3) {
            buildWallVent(builder, ((i + 0.5) / n - 0.5) * w, top + 0.392, 0.13, 0.611, 0.347);
        }

        if (n >= 4) {
            buildRainPipe(builder, -w * 0.5 + 0.214, h, 0.232);
        }

        builder.box(builder.matte, 0x9c_92_84, 0, level - 0.022, 0.076, w, 0.124, 0.198);
        builder.level(208);

        for (let i = 0; i < n; i++) {
            const u = ((i + 0.5 - n * 0.5) * w) / n;

            for (let j = 0; j < rows; j++) {
                builder.box(
                    builder.plaster,
                    0xc7_b7_a3,
                    u,
                    level + j * step + 2.831,
                    0.094,
                    (options.width || stock.width) + 0.167,
                    0.149,
                    0.061,
                );
            }
        }

        builder.level();
    });
};

export const buildMaternityHospital = builder => {
    brickWall(builder, 0.001, -15.937, PI, 98.019, 27, 4);
    brickWall(builder, -48.987, -9.873, half, 12.153, 3, 4);
    brickWall(builder, 48.989, -9.217, -half, 13.486, 4, 4);
    brickWall(builder, -42.323, -3.828, 0, 13.377, 4, 4);
    brickWall(builder, 6.671, -2.776, 0, 84.894, 24, 4);
    builder.box(builder.plaster, 0xc5_ac_91, -35.594, 7.288, -3.343, 0.261, 16.561, 1.359);

    builder.pose(0, 0, -9.295, 0, () =>
        buildSlateRoof(builder, 98.716, 13.926, 15.557, 1.933, bronze, 8),
    );

    for (const [x, z, r, w] of [
        [-26.811, 15.026, 17.716, 17.701],
        [26.867, 15.927, 18.188, 18.198],
    ]) {
        const l = z + 2.811;
        brickWall(builder, x, z, 0, w, 5, 3, {width: 2.022});

        for (const s of [-1, 1]) {
            brickWall(builder, x + s * r * 0.5, (z - 2.777) * 0.5, -s * half, l, 5, 3);
        }

        builder.pose(x, 0, (z - 2.777) * 0.5, half, () =>
            buildSlateRoof(builder, l + 0.921, w + 0.655, 12.155, 1.076, 0x6d_6c_6c, 1),
        );
    }

    sidePorch(builder, -27.174, 15.015, false);
    sidePorch(builder, 27.574, 15.919, true);
    maternityPorch(builder);
};
