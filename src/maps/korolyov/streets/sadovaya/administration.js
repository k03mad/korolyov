import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';

const floor = 0.947,
    h = 3.294,
    top = 8.105,
    {PI} = Math;

const steel = 0x86_86_7d;
const white = 0xee_df_d0;
const brick = 0xf5_eb_d8;
const tin = 0x65_5f_59;
const iron = 0x44_38_32;

// old silicate brick. The infill of the end wall still carries its brick surround
const side = (builder, w, n, width, seed, door = false, bars = false) => {
    const step = w / n;

    const stock = {
        color: brick,
        tile: wallFinish.silicate,
        kind: wallStyle.transom,
        h,
        height: 1.824,
    };

    buildElevation(builder, {...stock, w, base: floor + h, n, width, seed});

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - 0.5 * n) * step;
        const front = door && i === Math.floor(n / 2);
        const dim = front ? 0 : width;

        buildElevation(builder, {
            ...stock,
            x,
            w: step,
            base: floor,
            width: dim,
            seed: seed + 0.2014 * i,
        });

        if (dim > 0 && bars) {
            buildWindowGuard(builder, x, floor + 0.791, dim, 1.824, 3);
        }

        if (dim && i % 3 === 0 && n > 1) {
            builder.box(builder.metal, 0x4c_48_45, x, 0.468, 0.052, 0.417, 0.212, 0.041);

            for (let j = 0; j < 4; j++) {
                builder.box(builder.metal, steel, x, 0.389 + j * 0.056, 0.086, 0.416, 0.024, 0.024);
            }
        }
    }

    buildElevation(builder, {...stock, w, base: floor + 2 * h, h: top - floor - 2 * h, width: 0});
    builder.box(builder.plaster, 0x6e_51_43, 0, 0.052, -0.066, w, 1.798, 0.179);
    builder.box(builder.matte, 0x94_75_60, 0, 0.926, 0.044, w, 0.047, 0.061);
    builder.box(builder.matte, 0x8b_66_4f, 0, top - 0.141, 0.053, w + 0.127, 0.163, 0.186);
    builder.box(builder.metal, tin, 0, top + 0.011, 0.08, w + 0.241, 0.128, 0.241);
    builder.level(166);
    builder.box(builder.metal, iron, 0, 4.173, 0.078, w + 0.012, 0.038, 0.039);

    for (let x = -w * 0.5 + 0.565; x < w * 0.5; x += 1.771) {
        builder.box(builder.metal, steel, x, 4.173, 0.068, 0.024, 0.149, 0.031);
    }

    builder.level();
};

const doorway = (builder, width = 1.521) => {
    const wide = width > 1.3;
    builder.box(builder.plaster, 0xe3_c7_a6, 0, 2.369, 0.082, width + 0.586, 3.027, 0.239);
    builder.box(builder.metal, iron, 0, floor + 1.201, 0.218, width + 0.113, 2.435, 0.096);

    const n = wide ? 2 : 1,
        span = width / n;

    for (let i = 0; i < n; i++) {
        const x = span * (i + 0.5 - n * 0.5);

        builder.box(
            builder.metal,
            wide ? 0x83_47_33 : 0x9e_78_58,
            x,
            floor + 1.194,
            0.277,
            span - 0.021,
            2.364,
            0.056,
        );

        if (wide) {
            builder.box(
                builder.glass,
                0x4c_4a_49,
                x,
                floor + 1.684,
                0.306,
                span - 0.195,
                0.989,
                0.023,
            );
        }

        builder.box(
            builder.metal,
            white,
            x + (i ? -0.34 : 0.34) * span,
            floor + 1.212,
            0.342,
            0.037,
            0.327,
            0.055,
        );

        builder.box(builder.metal, steel, x, floor + 0.081, 0.312, span - 0.076, 0.144, 0.019);
    }

    const cover = wide ? 4.324 : 2.436,
        d = wide ? 2.283 : 2.937;

    builder.box(builder.concrete, 0xcb_c4_ab, 0, 3.951, 0.5 * d, cover, 0.231, d);
    builder.box(builder.metal, tin, 0, 4.073, 0.5 * d, cover + 0.07, 0.064, d + 0.08);
    builder.box(builder.lamp, builder.light(0xff_dd_b4), 0, 3.805, 0.512, 0.491, 0.072, 0.149);

    if (!wide) {
        const text = builder.graphic('седьмой дом', 336, 174, (ctx, w, canvasHeight) => {
            ctx.fillStyle = '#ffcf47';
            ctx.fillRect(0, 0, w, canvasHeight);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#312319';
            ctx.font = 'bold 34px Arial';
            ctx.fillText('САДОВАЯ', w * 0.5, 63, 305);
            ctx.font = 'bold 57px Arial';
            ctx.fillText('7А', w * 0.5, 137);
        });

        builder.panel(text, 0xff_ff_ff, 1.028, 2.708, 0.106, 0.611, 0.347);
        return;
    }

    const sign = builder.graphic('служебный вход', 417, 129, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#dfd3bf';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.fillStyle = '#49372b';
        ctx.font = 'bold 39px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('АРЕНДА', w * 0.5, 58);
        ctx.font = '25px Arial';
        ctx.fillText('ОФИСНЫХ ПОМЕЩЕНИЙ', w * 0.5, 99);
    });

    builder.box(builder.matte, iron, 1.572, 2.757, 0.143, 0.976, 0.39, 0.188);
    builder.panel(sign, 0xff_ff_ff, 1.572, 2.757, 0.243, 0.929, 0.307);

    for (const s of [-1, 1]) {
        builder.drum(builder.metal, 0x81_73_61, 1.923 * s, 2.305, 1.957, 0.056, 3.13, 0.052, 9);

        for (const y of [1.731, 2.026]) {
            builder.rod(
                builder.metal,
                steel,
                [s * 1.436, y, 2.061],
                [s * 1.436, y - 0.996, 3.729],
                0.039,
                0.039,
                6,
            );
        }
    }

    builder.box(builder.concrete, 0x96_8a_78, 0, 0.281, 1.071, 4.211, 1.349, 2.168);

    for (let i = 0; i < 6; i++) {
        builder.box(
            builder.concrete,
            0xb7_aa_9c,
            0,
            floor - 0.197 - 0.165 * i,
            2.235 + 0.257 * i,
            2.971,
            0.194,
            0.309,
        );
    }
};

const boxedLodges = builder => {
    for (const y of [floor, floor + h]) {
        builder.box(builder.concrete, 0xc0_b3_9f, 0, y, 0.461, 2.826, 0.152, 1.087);
        builder.box(builder.matte, 0x5d_35_27, 0, y + 1.152, 0.064, 1.325, 2.275, 0.093);
        builder.box(builder.metal, iron, 0.483, y + 1.171, 0.124, 0.084, 0.173, 0.051);
        builder.level(133);

        for (const v of [0.319, 1.101]) {
            builder.box(builder.metal, steel, 0, y + v, 0.986, 2.781, 0.035, 0.038);
        }

        for (let i = 0; i <= 16; i++) {
            builder.box(
                builder.metal,
                steel,
                2.741 * (i / 16 - 0.5),
                y + 0.583,
                0.997,
                0.022,
                1.098,
                0.023,
            );
        }

        for (const s of [-1, 1]) {
            builder.box(builder.metal, steel, s * 1.357, y + 1.101, 0.496, 0.023, 0.039, 1.031);

            for (let j = 0; j < 6; j++) {
                builder.box(
                    builder.metal,
                    steel,
                    s * 1.357,
                    y + 0.574,
                    0.091 + 0.162 * j,
                    0.029,
                    1.063,
                    0.028,
                );
            }
        }

        builder.level();
    }
};

// the wheelchair ramp runs parallel to the office wing
const raisedWalk = builder => {
    const y = builder.ground(-18.274, -20.061) + 0.014;
    const xa = -18.269;
    const xb = -7.412;
    const v = -20.061;
    const dx = xb - xa;
    const rail = (a, b) => builder.rod(builder.metal, 0xb6_b8_b8, a, b, 0.043, 0.043, 7);

    const up = (x, z, upHeight, level = 0.986) =>
        rail([x, upHeight - 0.074, z], [x, upHeight + level, z]);

    builder.box(builder.concrete, 0xa0_92_82, -6.317, 0.273, -19.135, 2.267, 1.368, 3.167);

    for (let i = 0; i < 6; i++) {
        builder.box(
            builder.concrete,
            0xab_9d_8b,
            -7.605 - i * 0.278,
            floor - 0.197 - 0.165 * i,
            -18.593,
            0.287,
            0.182,
            1.148,
        );
    }

    builder.rod(builder.metal, steel, [xa, y - 0.047, v], [xb, floor - 0.05, v], 0.105, 1.175);

    for (const s of [-1, 1]) {
        const z = v + 0.555 * s;

        for (const raisedWalkHeight of [0.066, 0.674, 0.98]) {
            rail([xa, y + raisedWalkHeight, z], [xb, floor + raisedWalkHeight, z]);
        }

        for (let i = 0; i < 11; i++) {
            up(xa + dx * 0.1 * i, z, y + (floor - y) * 0.1 * i);
        }

        if (s === 1) {
            continue;
        }

        for (const raisedWalkHeight of [0.679, 0.98]) {
            rail([xb, floor + raisedWalkHeight, z], [-5.21, floor + raisedWalkHeight, z]);
            rail([-5.21, floor + raisedWalkHeight, z], [-5.21, floor + raisedWalkHeight, -17.514]);
        }

        up(-6.34, z, floor);

        for (let i = 0; i < 4; i++) {
            up(-5.21, z + i * 0.997, floor);
        }
    }

    for (const z of [-18.069, -19.136]) {
        rail([-7.423, 1.863, z], [-9.35, 0.869, z]);
    }

    builder.level(97);

    for (let i = 1; i < 76; i++) {
        const t = i / 76;

        builder.box(
            builder.metal,
            0x93_93_8f,
            xa + dx * t,
            y + (floor - y) * t + 0.009,
            v,
            0.029,
            0.026,
            1.093,
        );
    }

    for (const s of [-1, 1]) {
        builder.pose(
            xa,
            y + 0.864,
            v + s * 0.555,
            0,
            () => {
                builder.drum(builder.metal, iron, 0, 0, 0, 0.117, 0.058, 0.117, 12);
                builder.drum(builder.matte, 0xe4_be_38, 0, 0.031, 0, 0.089, 0.015, 0.089, 12);
            },
            1,
            0,
            PI * 0.5,
        );
    }

    builder.level();
};

const outline = builder => {
    builder.pose(-21.188, 0, -13.125, PI * 0.5, () => {
        const r = 0x96_64_46;

        for (const y of [2.91, 6.884]) {
            builder.box(builder.brick, r, 0, y, 0.09, 3.463, 0.193, 0.127);
        }

        for (const s of [-1, 1]) {
            builder.box(builder.brick, r, 1.671 * s, 4.897, 0.09, 0.16, 3.993, 0.145);
        }

        buildCondenser(builder, -1.895, 6.801, 0.094, -1, 0.785);
        const u = -1.636;
        builder.box(builder.metal, 0x77_52_3e, u, 3.111, 0.176, 0.066, 1.432, 0.061);

        for (const y of [2.431, 3.487]) {
            builder.box(builder.metal, 0x81_4f_36, u, y, 1.364, 0.069, 0.049, 2.526);
        }

        builder.rod(builder.metal, iron, [u, 3.482, 1.41], [u, 4.264, 0.174], 0.045);

        for (let i = 0; i < 5; i++) {
            builder.box(
                builder.metal,
                0x74_50_3d,
                u,
                2.952,
                0.564 + 0.386 * i,
                0.038,
                1.052,
                0.041,
            );
        }
    });

    const board = builder.graphic(
        'остатки надписи на старом указателе',
        384,
        426,
        (ctx, w, canvasHeight) => {
            ctx.fillStyle = '#346058';
            ctx.fillRect(0, 0, w, canvasHeight);
            ctx.fillStyle = '#92a297';
            ctx.font = 'bold 59px Georgia';
            ctx.textAlign = 'center';

            for (const [i, t] of ['ЦЕНТР', 'ЗАНЯТОСТИ', 'НАСЕЛЕНИЯ'].entries()) {
                ctx.fillText(t, w * 0.5, 113 + i * 118, 349);
            }

            for (let i = 0; i < 76; i++) {
                ctx.fillStyle = i % 2 ? '#476f5890' : '#38625791';

                ctx.fillRect(
                    184 + 200 * Math.sin(i * 1.5838),
                    220 + 218 * Math.cos(i * 2.813),
                    23 + (i % 11) * 4,
                    3 + (i % 7),
                );
            }
        },
    );

    builder.box(builder.metal, 0x85_86_76, -24.512, 1.313, -14.761, 0.073, 3.115, 0.082);
    builder.box(builder.metal, iron, -24.285, 3.174, -14.761, 1.638, 1.869, 0.076);

    for (const s of [-1, 1]) {
        builder.panel(
            board,
            0xff_ff_ff,
            -24.285,
            3.174,
            -14.761 + s * 0.044,
            1.59,
            1.823,
            s === 1 ? 0 : PI,
        );
    }
};

export const buildSadovaya7A = builder => {
    const wall = (x, z, a, w, n, width, seed, door = false, bars = false) => {
        builder.pose(x, 0, z, a, () => side(builder, w, n, width, seed, door, bars));
    };

    const left = PI * 0.5,
        right = -PI * 0.5;

    wall(-21.188, -13.125, left, 7.44, 1, 0, 0.614);
    wall(-21.59, 12.722, left, 7.331, 1, 0, 0.623);
    wall(-16.741, -16.848, PI, 8.941, 3, 1.409, 0.281, false, true);
    wall(-17.16, 16.379, 0, 9.033, 3, 1.502, 0.913);
    wall(-16.816, -9.396, 0, 8.78, 3, 0, 0.167);
    wall(-17.03, 9.046, PI, 9.31, 3, 0, 0.845);
    builder.pose(-14.627, 0, -9.376, 0, () => boxedLodges(builder));
    builder.pose(-14.627, 0, 9.053, PI, () => boxedLodges(builder));
    wall(-12.436, -0.173, left, 18.471, 7, 1.671, 0.612, true);
    builder.pose(-12.436, 0, -0.173, left, () => doorway(builder));
    wall(-12.248, -17.231, left, 0.828, 1, 0, 0.47);
    wall(-12.63, 17.009, left, 1.289, 1, 0, 0.631);
    wall(-5.904, -17.612, PI, 12.686, 5, 1.418, 0.062, true, true);
    builder.pose(-6.316, 0, -17.612, PI, () => doorway(builder, 1.141));
    wall(-6.204, 17.621, 0, 12.895, 5, 1.548, 0.391);
    wall(0.474, -12.448, right, 10.367, 4, 1.65, 0.431);
    wall(0.214, 12.843, right, 9.686, 4, 1.66, 0.794);
    wall(11.029, -7.323, PI, 21.343, 8, 1.681, 0.532);
    wall(10.937, 7.962, 0, 21.453, 8, 1.584, 0.734);
    wall(21.643, 0.315, right, 15.318, 5, 1.711, 0.311);

    for (const [x, z, a] of [
        [-20.689, -16.846, PI],
        [21.645, -6.737, right],
        [20.672, 7.966, 0],
        [-12.096, 17.624, 0],
        [-11.809, -17.649, PI],
    ]) {
        builder.pose(x, 0, z, a, () => buildRainPipe(builder, 0, top - 0.023));
    }

    for (const [x, z, w, d, a] of [
        [-6.121, 0, 35.226, 12.524, PI * 0.5],
        [10.732, 0.307, 21.766, 15.291, 0],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildHippedRoof(builder, w, d, top, {
                hip: 3.58,
                lift: 0.946,
                flues: 2,
                tint: 0x73_69_62,
                guards: false,
            }),
        );
    }

    for (const [x, z] of [
        [-16.784, -13.137],
        [-17.01, 12.647],
    ]) {
        builder.box(builder.concrete, 0x61_58_55, x, top, z, 9.403, 0.174, 7.552);
        builder.drum(builder.metal, tin, x, top + 0.496, z, 0.183, 1.371, 0.17);
        builder.drum(builder.metal, steel, x, top + 1.167, z, 0.245, 0.173, 0.256);
    }

    raisedWalk(builder);
    outline(builder);
};
