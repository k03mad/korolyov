import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {createFieldLines, mat} from '../../../../city/furniture/sports-ground.js';

import {centreGates, centreParking, centreEntryX, greenFence} from './learning-centre-plan.js';

const {PI} = Math;
const iron = 0x38_4a_46;
const zinc = 0x93_9b_9e;
const white = 0xf0_f1_ec;
const paint = 0xe7_e5_d8;

const wirePanel = (builder, w) => {
    const {box, metal, rod} = builder;

    for (const y of [0.109, 1.027, 1.949]) {
        box(metal, greenFence, 0, y, 0, w, 0.064, 0.06);
    }

    for (const s of [-1, 1]) {
        box(metal, greenFence, s * w * 0.5, 1.024, 0, 0.063, 1.899, 0.072);
        rod(metal, greenFence, [-s * w * 0.49, 0.153, 0.017], [s * w * 0.49, 1.931, 0.017], 0.039);
    }

    const n = Math.ceil(w / 0.099);
    builder.level(124);

    for (let i = 1; i < n; i++) {
        box(metal, iron, (i / n - 0.5) * w, 1.019, 0, 0.012, 1.853, 0.012);
    }

    for (let i = 1; i < 10; i++) {
        box(metal, iron, 0, 0.112 + i * 0.18, 0, w, 0.012, 0.014);
    }

    builder.level();
};

const drivewaySign = (builder, isExit) => {
    const {box, metal} = builder;

    const sign = builder.graphic(
        isExit ? 'centre-no-entry' : 'centre-one-way',
        256,
        256,
        ctx => {
            ctx.fillStyle = '#f6f7f5';

            if (isExit) {
                const disc = r => {
                    ctx.beginPath();
                    ctx.arc(128, 128, r, 0, PI * 2);
                    ctx.fill();
                };

                disc(127);
                ctx.fillStyle = '#d21d26';
                disc(120);
                ctx.fillStyle = '#f6f7f5';
                ctx.fillRect(41, 104, 174, 48);
            } else {
                ctx.fillRect(1, 1, 254, 254);
                ctx.fillStyle = '#154e8a';
                ctx.fillRect(7, 7, 242, 242);
                ctx.fillStyle = '#f6f7f5';
                ctx.beginPath();

                for (const p of [
                    [128, 29],
                    [195, 137],
                    [151, 137],
                    [151, 248],
                    [105, 248],
                    [105, 137],
                    [61, 137],
                ]) {
                    ctx.lineTo(...p);
                }

                ctx.closePath();
                ctx.fill();
            }
        },
        true,
    );

    box(metal, zinc, 0, 2.489, 0, 0.059, 1.092, 0.06);
    builder.panel(sign, white, 0, 2.756, 0.073, 0.723, 0.723);
};

const buildGates = builder => {
    const {box, metal, pose, ground} = builder;

    for (const [x, z, w, a] of centreGates) {
        const isExit = x > 0;

        pose(x, ground(x, z), z, a, () => {
            wirePanel(builder, w);

            for (const u of [-0.5, 0, 0.5]) {
                box(metal, greenFence, u * w, 1.023, -0.01, 0.061, 1.936, 0.071);
            }

            for (const s of [-1, 1]) {
                box(metal, greenFence, s * w * 0.5, 1.189, 0.028, 0.113, 2.443, 0.111);
            }

            pose(w * 0.5 + 0.15, 0, 0.058, 0, () => drivewaySign(builder, isExit));
            box(metal, greenFence, w * 0.5 + 0.15, 1.171, 0.058, 0.096, 2.386, 0.098);
            box(metal, iron, -w * 0.5, 2.436, 0.033, 0.162, 0.055, 0.157);
            builder.drum(metal, 0xef_8b_17, -w * 0.5, 2.521, 0.033, 0.064, 0.138, 0.047);
        });
    }

    pose(centreEntryX, ground(centreEntryX, 21.214), 21.214, 0, () => {
        for (const s of [-1, 1]) {
            box(metal, greenFence, s * 0.894, 1.077, 0, 0.095, 2.212, 0.096);
        }

        box(metal, greenFence, 0, 2.156, 0, 1.884, 0.097, 0.097);
        pose(-0.894, 0, -0.872, PI * 0.5, () => wirePanel(builder, 1.744));
        box(metal, iron, 0.822, 1.318, 0.086, 0.173, 0.249, 0.067);
    });
};

const buildMarkings = builder => {
    const {line} = createFieldLines(builder, 0.038);

    for (const [x, z, a, count, step] of centreParking) {
        const dx = Math.sin(a) * 2.527,
            dz = Math.cos(a) * 2.527;

        for (let i = 0; i <= count; i++) {
            const mid = x + step * (i - count * 0.5);
            line(mid + dx, z - dz, mid - dx, z + dz, 0.073, paint);
            line(mid - dx - 0.246, z + dz, mid - dx + 0.246, z + dz, 0.125, paint);
        }
    }

    for (let i = 0; i < 14; i++) {
        const z = 13.834 + i * 0.527;
        line(centreEntryX - 0.956, z, centreEntryX + 0.956, z, 0.411, i % 2 ? paint : 0xe9_c3_58);
    }

    line(12.459, 18.066, 15.611, 18.066, 0.136, paint);

    for (const s of [-1, 1]) {
        line(14.773, 18.066 + s * 0.454, 15.611, 18.066, 0.139, paint);
    }
};

export const buildCentreCourt = builder => {
    mat(builder, 27.29, -13.649, 47.868, -2.688, 0x33_45_44, 0.043);
    buildGates(builder);
    builder.level(215);
    buildMarkings(builder);
    builder.level();
};

const buildSteelDoors = builder => {
    const {box, metal} = builder;

    for (const x of [-2.676, -0.103, 2.513]) {
        box(metal, iron, x, 1.301, 0.072, 1.872, 2.439, 0.088);

        for (const s of [-1, 1]) {
            box(
                metal,
                s === 1 ? 0x78_48_3a : 0x80_49_3b,
                x + s * 0.451,
                1.296,
                0.116,
                0.886,
                2.382,
                0.078,
            );

            for (let i = 0; i < 5; i++) {
                box(metal, iron, x + s * 0.444, 0.286 + i * 0.067, 0.163, 0.603, 0.028, 0.023);
            }

            for (const y of [0.457, 2.112]) {
                box(metal, zinc, x + s * 0.92, y, 0.139, 0.04, 0.143, 0.041);
            }
        }

        box(metal, iron, x, 1.173, 0.175, 0.273, 0.096, 0.064);
    }
};

export const buildCentreSubstation = (builder, b) => {
    const {box, pose, metal, matte} = builder;
    const {w, l} = b;
    box(matte, 0x8c_ae_ad, 0, 1.284, 0, w, 3.713, l);
    box(metal, 0xad_bd_b9, 0, 3.169, 0, w + 0.328, 0.223, l + 0.337);
    box(metal, 0x56_5f_60, 0, 3.314, 0, w + 0.469, 0.079, l + 0.485);

    for (const [x, z, yaw, width] of [
        [0, l * 0.5, 0, w],
        [0, -l * 0.5, PI, w],
        [w * 0.5, 0, -PI * 0.5, l],
        [-w * 0.5, 0, PI * 0.5, l],
    ]) {
        pose(x, 0, z, yaw, () => {
            buildElevation(builder, {
                w: width,
                z: 0.017,
                h: 3.161,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xa5_cd_c7,
                seed: 3.071,
            });

            box(matte, 0x6a_78_73, 0, 0.02, 0.031, width, 0.327, 0.043);
        });
    }

    builder.level(241);
    pose(0, 0, -l * 0.5, PI, () => buildSteelDoors(builder));

    pose(w * 0.5, 0, 0, -PI * 0.5, () => {
        box(metal, 0x7d_5d_51, 1.096, 2.064, 0.081, 1.914, 0.922, 0.101);
        box(metal, 0x70_43_38, 2.254, 1.082, 0.153, 1.102, 1.266, 0.214);

        for (const x of [1.759, 2.883]) {
            box(metal, iron, x, 2.576, 0.051, 0.041, 1.419, 0.048);
        }

        for (const y of [2.876, 2.953]) {
            box(metal, iron, 2.567, y, 0.05, 1.703, 0.035, 0.038);
        }
    });

    builder.level();
};
