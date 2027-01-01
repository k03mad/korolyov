import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildOfficeLights} from '../../../../../city/architecture/shopfronts/buildings.js';
import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';

import {canopyPosts, clinicDoors} from './grounds.js';

const iron = 0x44_39_37;
const steel = 0x70_5d_5d;
const ivory = 0xdf_e0_d7;
const blue = 0x53_8d_b8;
const ochre = 0xe7_be_66;
const {PI} = Math;

const buildRamp = ({box, metal, rod, concrete}) => {
    box(concrete, 0xa9_99_87, -0.168, -0.048, 0.784, 2.434, 0.487, 1.552);
    box(metal, 0x77_a5_c5, 0.413, 0.094, 1.757, 1.297, 0.071, 0.891, 0, 0.224);

    for (const s of [-1, 1]) {
        const x = 0.413 + s * 0.641;

        for (const z of [0.436, 1.395, 2.061]) {
            rod(metal, blue, [x, 0.036, z], [x, z > 1.5 ? 0.916 : 1.074, z], 0.04);
        }

        for (const y of [0.546, 0.911]) {
            rod(metal, blue, [x, y + 0.161, 0.429], [x, y + 0.161, 1.423], 0.044);
            rod(metal, blue, [x, y + 0.161, 1.423], [x, y, 2.064], 0.044);
        }
    }
};

const buildDoor = (builder, x, y, hasRamp) => {
    const {box, metal, concrete, rod} = builder;

    builder.pose(x, y, 0, 0, () => {
        const base = hasRamp ? 0.198 : 0.461;

        if (hasRamp) {
            buildRamp(builder);
        } else {
            for (let i = 0; i < 3; i++) {
                const end = 1.898 - i * 0.314;
                const top = ((i + 1) * base) / 3;

                box(
                    concrete,
                    0x9c_8c_7d,
                    0,
                    top * 0.5 - 0.129,
                    end * 0.5,
                    3.376 - i * 0.218,
                    top + 0.258,
                    end,
                );

                box(concrete, 0xcc_97_3a, 0, top - 0.038, end, 3.39 - i * 0.218, 0.071, 0.043);
            }

            for (const s of [-1, 1]) {
                buildElevation(builder, {
                    x: s * 1.123,
                    base,
                    h: 2.387,
                    w: 0.718,
                    z: 0.229,
                    width: 0,
                    color: 0xbb_b5_a8,
                    tile: wallFinish.slab,
                });
            }
        }

        const z = hasRamp ? 0.157 : 0.246;
        const tint = hasRamp ? 0x4c_3c_3a : 0x5c_5f_62;
        box(metal, iron, 0, base + 1.112, z, 1.656, 2.247, 0.151);
        box(metal, tint, 0, base + 1.101, z + 0.093, 1.531, 2.185, 0.044);
        box(metal, iron, 0.179, base + 1.092, z + 0.123, 0.015, 2.164, 0.036);
        rod(metal, ivory, [0.056, base + 0.871, z + 0.184], [0.056, base + 1.259, z + 0.184], 0.03);

        for (const h of [0.868, 1.245]) {
            box(metal, ivory, 0.056, base + h, z + 0.144, 0.031, 0.034, 0.117);
        }

        // стрелка ко второму входу и листки на двери без нечитаемых надписей
        if (hasRamp) {
            box(metal, ivory, -1.469, 1.722, 0.146, 0.414, 0.236, 0.062);
            box(metal, 0x95_30_27, -1.478, 1.723, 0.181, 0.252, 0.047, 0.015);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    0x95_30_27,
                    -1.389,
                    1.721 + s * 0.037,
                    0.181,
                    0.118,
                    0.043,
                    0.017,
                    0,
                    0,
                    -s * 0.665,
                );
            }

            box(metal, ivory, 0.452, 1.767, z + 0.128, 0.316, 0.172, 0.013);
            box(metal, ivory, 0.482, 1.513, z + 0.129, 0.216, 0.118, 0.013);
        }

        box(builder.lamp, builder.light(0xff_f4_d6), 0, 2.626, 0.547, 0.486, 0.106, 0.183);
    });
};

const buildPram = ({metal, matte, drum, rod, box, pose}, color) => {
    for (const s of [-1, 1]) {
        const x = s * 0.252;

        for (const k of [-1, 1]) {
            pose(x, 0.137, k * 0.343, -PI * 0.5, () => {
                pose(
                    0,
                    0,
                    0,
                    0,
                    () => {
                        drum(metal, 0x29_29_2b, 0, 0, 0, 0.135, 0.064, 0.135, 12);
                        drum(metal, 0x9d_9b_9a, 0, 0, 0, 0.072, 0.077, 0.072, 10);
                    },
                    1,
                    PI * 0.5,
                );
            });

            rod(metal, steel, [x, 0.138, k * 0.341], [x, 0.655, -k * 0.313], 0.032);
        }

        rod(metal, steel, [x, 0.496, 0.164], [x, 0.994, 0.574], 0.035);
        rod(metal, iron, [x, 0.74, -0.326], [x, 1.073, -0.121], 0.029);
    }

    rod(metal, iron, [-0.263, 0.994, 0.574], [0.263, 0.994, 0.574], 0.046);
    box(matte, color, 0, 0.661, 0, 0.562, 0.224, 0.861);
    box(matte, 0x40_3c_38, 0, 0.772, 0, 0.473, 0.015, 0.712);

    for (let i = 0; i < 5; i++) {
        const a = i * 0.367;

        box(
            matte,
            color,
            0,
            0.765 + 0.329 * Math.sin(a),
            -0.062 - 0.343 * Math.cos(a),
            0.578,
            0.137,
            0.042,
            0,
            a,
        );
    }
};

const buildShelter = (builder, ground) => {
    const {box, metal, rod, level} = builder;
    const top = 3.12;
    const w = 21.294;
    const x = 1.364;
    box(metal, 0x60_49_45, x, top, 1.138, w, 0.069, 2.477, 0, 0.137);
    box(metal, iron, x, top - 0.277, 2.028, w, 0.127, 0.127);
    box(metal, steel, x, top + 0.298, 0.199, w, 0.084, 0.269);
    level(86);

    for (let i = 0; i < 132; i++) {
        box(
            metal,
            0x76_5a_53,
            x - w / 2 + 0.065 + i * 0.161,
            top + 0.057,
            1.144,
            0.034,
            0.056,
            2.476,
            0,
            0.137,
        );
    }

    level(172);

    for (const u of canopyPosts) {
        const y = ground(u, 2.041);
        box(metal, 0x9b_7d_86, u, (y + 2.903) / 2, 2.039, 0.078, 2.943 - y, 0.079);
        rod(metal, iron, [u, top + 0.121, 0.069], [u, top - 0.185, 2.102], 0.087);
        rod(metal, steel, [u, top + 0.918, 0.12], [u, top + 0.052, 1.694], 0.045);
        rod(metal, steel, [u, top + 0.936, 0.12], [u, top + 0.172, 0.122], 0.041);
    }

    for (const [left, right] of [
        [-5.451, -1.993],
        [-1.126, 4.718],
        [5.803, 8.56],
    ]) {
        const z = 2.024;

        for (const u of [left, (left + right) * 0.5, right]) {
            const y = ground(u, z);
            box(metal, ivory, u, y + 0.41, z, 0.034, 0.882, 0.034);
        }

        rod(
            metal,
            blue,
            [left, ground(left, z) + 0.839, z],
            [right, ground(right, z) + 0.839, z],
            0.047,
        );
    }

    for (const u of [-10.023, -5.367]) {
        const y = ground(u, 1.864);
        box(metal, blue, u, y + 0.173, 1.864, 0.843, 0.365, 0.537);
        box(metal, 0x37_38_29, u, y + 0.361, 1.864, 0.765, 0.015, 0.439);

        for (const s of [-1, 1]) {
            box(
                metal,
                ivory,
                u + s * 0.116,
                y + 0.178,
                2.138,
                0.027,
                0.293,
                0.014,
                0,
                0,
                s * 0.377,
            );
        }
    }

    level(136);

    for (const [u, color, a] of [
        [-4.763, 0x8e_39_3c, -0.139],
        [-2.795, 0x59_73_65, 0.415],
        [0.175, 0x38_40_42, -0.238],
        [6.862, 0x87_77_56, 0.161],
    ]) {
        builder.pose(
            u,
            ground(u, 1.132),
            1.132,
            a,
            () => buildBicycle(builder, metal, color, false, true),
            0.884,
        );
    }

    for (const [u, color, a] of [
        [-3.795, 0x97_49_4b, 0.099],
        [1.592, 0x4f_63_64, -0.361],
        [3.277, 0x69_58_49, 0.214],
        [7.956, 0x46_46_4a, -0.063],
    ]) {
        builder.pose(u, ground(u, 1.105), 1.105, a, () => buildPram(builder, color));
    }

    level();
};

export const buildClinicFront = (builder, b, base, h) => {
    const {w, l} = b;
    const {box, metal} = builder;
    const d = l / 2;
    const ground = (x, z) => builder.ground(-x, -d - z);

    builder.pose(0, 0, -d, PI, () => {
        buildElevation(builder, {
            w,
            base,
            h: h + 0.213,
            z: 0.033,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: ochre,
        });

        box(metal, 0x8b_52_3e, 0, base + h + 0.031, 0.115, w, 0.098, 0.241);

        for (let i = 0; i < 24; i++) {
            const x = ((i - 11.5) * w) / 24;

            if (clinicDoors.some(u => Math.abs(u - x) < 0.735) || i === 17) {
                continue;
            }

            buildOfficeLights(builder, x, 0.12, 1, base + 0.325, 1.545, 2.021, ivory);
            box(metal, ivory, x, base + 1.874, 0.316, 1.543, 0.059, 0.065);
            box(metal, ivory, x, base + 1.098, 0.313, 0.075, 1.572, 0.062);
        }

        for (const [i, x] of clinicDoors.entries()) {
            buildDoor(builder, x, ground(x, 1.687), i === 1);
        }

        const y = ground(-15.483, 0.582);
        box(builder.concrete, 0x8e_44_42, -15.483, y + 0.124, 0.482, 4.362, 0.349, 0.966);
        box(metal, 0x5c_44_3e, -15.483, y + 0.491, 0.531, 4.422, 0.089, 1.149, 0, 0.328);
        buildShelter(builder, ground);
    });
};
