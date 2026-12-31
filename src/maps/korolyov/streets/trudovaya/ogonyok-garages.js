import * as T from 'three';

import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {clamp} from '../../../../core/planar.js';
import {createGeometryBuilder} from '../../../../engine/geometry/assembly.js';

const iron = 0x32_38_3a;
const slate = 0x4e_50_53;
const oxide = 0x71_3b_2b;
const red = 0xe0_5a_23;

const boom = (builder, y) => {
    const group = new T.Group();
    builder.g.add(group);
    group.position.set(-3.129, y + 1.013, 1.008);
    const {box, rod, finish} = createGeometryBuilder(group);
    box(builder.metal, oxide, 0, 0, 0, 0.393, 0.239, 0.11);

    for (const s of [-1, 1]) {
        box(builder.metal, red, 3.257, s * 0.079, 0, 6.52, 0.045, 0.066);
        box(builder.metal, red, s < 0 ? -0.189 : 6.492, 0, 0, 0.05, 0.227, 0.072);
        box(builder.metal, iron, s * 0.077, 0, 0.059, 0.046, 0.048, 0.043);
    }

    for (let i = 0; i < 8; i++) {
        const u = 0.581 + i * 0.786;
        box(builder.metal, red, u, 0, 0, 0.039, 0.151, 0.044);

        if (i === 2 || i === 5) {
            box(builder.matte, 0xe7_d2_ab, u + 0.156, 0, 0, 0.226, 0.206, 0.075);
        }
    }

    rod(builder.metal, 0xb2_41_1f, [0.171, -0.029, 0.02], [6.523, 0.177, 0], 0.016);
    finish();

    // a continuous two-way trigger handles a slow approach from either side
    return (_, car) => {
        const dx = car.x - builder.x,
            dz = car.z - builder.z;

        const u = dx * builder.c + dz * builder.s,
            v = dz * builder.c - dx * builder.s - 0.91;

        const approach = Math.min(
            13,
            Math.abs((car.vz || 0) * builder.c - (car.vx || 0) * builder.s) * 0.771,
        );

        const ahead = Math.max(0, Math.abs(v) - 4.976) / (4.435 + approach);
        const width = Math.max(0, Math.abs(u) - 4.958) / 5.873;
        const proximity = clamp(1 - Math.hypot(ahead, width), 0, 1);

        group.rotation.z = builder.w.motion
            ? 1.474 * proximity * proximity * (3 - 2 * proximity)
            : 1.474;
    };
};

export const buildOgonyokGarageGate = builder => {
    const y = builder.ground(-3.129, 0.707);
    const h = builder.ground(3.425, 0.707);

    buildRoadSignGroup(builder, [
        [3.897, 2.966, -0.036, 'tow'],
        [-5.431, 2.887, 0.027, 'tow'],
    ]);

    builder.box(builder.metal, oxide, -4.143, y + 1.231, 1.083, 1.117, 2.447, 0.101);
    builder.box(builder.matte, 0xe7_df_d0, -3.93, y + 1.615, 1.148, 0.359, 0.215, 0.021);
    builder.box(builder.metal, oxide, -3.69, y + 1.235, 0.108, 0.103, 2.454, 2.039);

    for (let i = 0; i < 12; i++) {
        builder.box(
            builder.metal,
            0x84_48_32,
            -3.631,
            y + 1.229,
            i * 0.169 - 0.831,
            0.036,
            2.425,
            0.053,
        );
    }

    builder.box(builder.metal, red, -3.129, y + 0.481, 0.707, 0.474, 1.168, 0.558);
    builder.box(builder.metal, iron, -3.129, y + 0.113, 0.707, 0.493, 0.264, 0.591);
    builder.box(builder.metal, red, -3.129, y + 1.057, 0.707, 0.502, 0.123, 0.615);
    builder.box(builder.metal, oxide, -3.31, y + 1.216, 0.685, 0.193, 0.342, 0.185);

    builder.drum(
        builder.lamp,
        builder.light(0xff_76_17, 1.234),
        -3.31,
        y + 1.449,
        0.685,
        0.087,
        0.144,
        0.069,
    );

    builder.box(builder.metal, red, 3.425, h + 0.497, 0.707, 0.146, 1.17, 0.155);
    builder.box(builder.metal, iron, 3.425, h + 1.061, 0.879, 0.213, 0.095, 0.451);
    builder.level(105);
    builder.box(builder.metal, 0xb5_3f_18, -3.129, y + 0.611, 0.997, 0.371, 0.594, 0.04);
    builder.box(builder.metal, red, -3.129, y + 0.611, 1.023, 0.351, 0.576, 0.018);

    for (const x of [-3.261, -2.997]) {
        for (const v of [0.843, 0.387]) {
            builder.box(builder.metal, iron, x, y + v, 1.041, 0.025, 0.024, 0.026);
        }
    }

    builder.box(builder.metal, iron, 3.425, h + 0.863, 0.796, 0.114, 0.161, 0.048);

    builder.box(
        builder.lamp,
        builder.light(0xfd_4e_19),
        3.425,
        h + 0.867,
        0.827,
        0.038,
        0.047,
        0.03,
    );

    const notice = builder.graphic('огонёк', 428, 164, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#ebe3d5';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.strokeStyle = '#733e34';
        ctx.lineWidth = 4;
        ctx.strokeRect(5, 5, w - 10, canvasHeight - 10);
        ctx.fillStyle = '#3a3331';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px Arial';
        ctx.fillText('ГСК «ОГОНЁК»', w * 0.5, 64);
        ctx.font = 'bold 31px Arial';
        ctx.fillText('ВЪЕЗД ПО ПРОПУСКАМ', w * 0.5, 123);
    });

    builder.box(builder.metal, iron, 4.542, h + 1.244, 0.786, 1.179, 0.478, 0.104);
    builder.panel(notice, 0xff_ff_ff, 4.542, h + 1.244, 0.844, 1.124, 0.432);
    builder.level();
    return boom(builder, y);
};

const lattice = (builder, x, w, h) => {
    builder.box(builder.matte, 0xdd_d2_bb, x, h + 1.848, 0.047, w + 0.175, 1.62, 0.138);

    for (const s of [-1, 1]) {
        builder.box(
            builder.glass,
            0x42_54_5b,
            x + w * 0.25 * s,
            h + 1.848,
            0.116,
            w * 0.5 - 0.045,
            1.498,
            0.045,
        );
    }

    builder.box(builder.matte, 0xb9_b5_b0, x, h + 1.036, 0.123, w + 0.278, 0.071, 0.292);
    const n = Math.floor(w / 0.154);

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            slate,
            x + w * (i / n - 0.5),
            h + 1.855,
            0.195,
            0.019,
            1.515,
            0.018,
        );
    }

    for (const s of [-1, 1]) {
        builder.box(builder.metal, slate, x, h + 1.833 + s * 0.465, 0.194, w + 0.085, 0.024, 0.021);
    }
};

export const buildTrudovaya4GarageOffice = (builder, building) => {
    const h = building.height;

    builder.pose(0, 0, 11.507, 0, () => {
        builder.box(builder.metal, slate, 0, h - 0.097, 0.059, 25.82, 0.234, 0.29);
        builder.box(builder.metal, 0x84_7f_73, 0, h - 0.015, 0.061, 25.865, 0.064, 0.369);

        for (const x of [-10.636, -1.803, 3.792, 7.36]) {
            lattice(builder, x, 1.239, -0.026);
        }

        const floor = builder.ground(-5.731, 11.627);

        builder.pose(-5.731, floor, -0.017, 0, () => {
            builder.box(builder.concrete, 0xa4_97_88, 0, 0.051, 0.337, 1.693, 0.211, 0.671);
            builder.box(builder.metal, iron, 0, 1.236, 0.058, 1.217, 2.303, 0.139);
            builder.box(builder.metal, 0x68_53_4d, 0, 1.23, 0.131, 1.134, 2.201, 0.049);
            builder.box(builder.metal, 0x8c_8a_83, 0.476, 1.174, 0.178, 0.068, 0.234, 0.077);
            builder.box(builder.metal, 0x75_79_84, 0, 2.772, 0.537, 2.038, 0.073, 1.137, 0, 0.084);

            for (const s of [-1, 1]) {
                builder.rod(
                    builder.metal,
                    slate,
                    [0.899 * s, 2.086, 0.042],
                    [0.899 * s, 2.702, 1.069],
                    0.038,
                );
            }

            builder.box(
                builder.lamp,
                builder.light(0xff_dd_b4),
                0,
                2.695,
                0.207,
                0.324,
                0.092,
                0.146,
            );

            builder.box(builder.matte, 0xb5_ab_92, 1.477, 1.695, 0.069, 1.127, 0.724, 0.139);

            for (let j = 0; j < 4; j++) {
                builder.box(
                    builder.matte,
                    j === 1 ? 0xe7_df_ab : 0xe9_e9_dc,
                    1.106 + 0.256 * j,
                    1.688 + 0.158 * Math.sin(j * 2.35),
                    0.145,
                    0.219,
                    0.306,
                    0.02,
                );
            }
        });

        for (let i = 0; i < 8; i++) {
            builder.box(
                builder.metal,
                i % 2 ? 0x91_8c_84 : 0x9a_92_89,
                11.054,
                1.86 + i * 0.151,
                0.091,
                2.361,
                0.138,
                0.152,
            );
        }
    });
};
