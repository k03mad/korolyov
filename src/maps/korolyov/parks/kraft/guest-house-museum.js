import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

const {PI} = Math;
const half = PI * 0.5;
const forest = 0x15_51_38;
const pine = 0x23_59_40;
const deep = 0x20_45_3a;
const lead = 0x49_49_45;
const oak = 0x21_59_3e;
const ivory = 0xff_f4_db;
const white = 0xfa_f9_e9;
const iron = 0x45_49_47;
const wine = 0x80_39_37;
const sides = [-1, 1];

const frameWindow = (builder, x, y, z, w = 1.145, h = 1.747) => {
    const {box, metal, matte, light, lamp, glass, w: scene, level} = builder;
    const warm = scene.time && Math.sin(x * 5) > 0.139;
    box(matte, 0x1b_2d_26, x, y, z - 0.093, w + 0.383, h + 0.342, 0.17);
    box(warm ? lamp : glass, warm ? light(0xff_bf_6a, 0.469) : 0x41_51_59, x, y, z, w, h, 0.067);

    for (const s of sides) {
        box(matte, ivory, x + s * (w * 0.5 + 0.068), y, z + 0.035, 0.162, h + 0.316, 0.164);
    }

    box(matte, ivory, x, y + h * 0.5 + 0.118, z + 0.057, w + 0.404, 0.341, 0.227);
    box(matte, white, x, y - h * 0.5 - 0.064, z + 0.075, w + 0.419, 0.137, 0.239);
    box(matte, white, x, y - 0.248, z + 0.056, 0.069, h - 0.497, 0.074);
    box(matte, white, x, y + h * 0.5 - 0.489, z + 0.056, w, 0.079, 0.084);
    level(227);
    box(matte, white, x, y + h * 0.5 + 0.311, z + 0.076, w + 0.532, 0.091, 0.272);
    box(matte, 0xdd_d0_b3, x, y + h * 0.5 + 0.039, z + 0.142, w + 0.372, 0.049, 0.097);
    box(matte, ivory, x, y + h * 0.5 - 0.229, z + 0.063, 0.047, 0.439, 0.089);

    for (const s of sides) {
        box(matte, white, x + s * w * 0.462, y, z + 0.046, 0.086, h, 0.11);
    }

    box(metal, 0x99_88_74, x - 0.086, y - 0.133, z + 0.127, 0.029, 0.145, 0.045);
    level();
};

// half-round siding is meshed into one strip per wall
const logs = (builder, w, h, tone) => {
    const {skin, matte, level, box} = builder;

    const count = Math.floor((h - 0.591) / 0.294),
        pitch = (h - 0.591) / count;

    box(matte, tone, 0, h * 0.5 + 0.283, -0.059, w + 0.016, h - 0.524, 0.109);
    level(382);
    const rows = [];

    for (let i = 0; i < count; i++) {
        for (let j = 0; j < 4; j++) {
            const a = PI * (j * 0.25 - 0.5),
                y = 0.592 + pitch * (i + 0.5 + Math.sin(a) * 0.5),
                z = 0.013 + 0.131 * Math.cos(a);

            rows.push([
                [-w * 0.5, y, z],
                [w * 0.5, y, z],
            ]);
        }
    }

    rows.push([
        [-w * 0.5, h, 0.013],
        [w * 0.5, h, 0.013],
    ]);

    skin(matte, tone, rows, false, v => 0.71 + v[2] * 2.041);
    level();
};

const hearth = (builder, x, z, h) => {
    const {box, brick, metal} = builder;
    box(brick, 0xc2_83_61, x, h - 0.915, z, 0.612, 1.947, 0.616);
    box(metal, 0x6a_42_39, x, h - 0.193, z, 0.744, 0.166, 0.741);

    for (const s of sides) {
        box(metal, wine, x + s * 0.191, h + 0.114, z, 0.473, 0.071, 0.887, 0, 0, -s * 0.302);
    }
};

const carvedDoor = (builder, x, z) => {
    const {pose, box, matte, metal, level} = builder;

    pose(x, 0, z, 0, () => {
        box(matte, 0x13_38_28, 0, 1.917, 0, 1.964, 2.656, 0.232);

        for (const s of sides) {
            box(matte, oak, s * 0.452, 1.839, 0.115, 0.843, 2.368, 0.102);

            for (let j = 0; j < 3; j++) {
                const y = 0.973 + 0.616 * j;
                box(matte, 0x32_80_63, 0.458 * s, y, 0.191, 0.723, 0.508, 0.095);
                box(matte, 0x18_57_3c, 0.458 * s, y, 0.247, 0.626, 0.391, 0.059);
            }

            box(matte, 0x23_63_45, s * 0.912, 2.117, 0.111, 0.132, 2.877, 0.147);
            box(metal, 0xae_91_5b, 0.134 * s, 1.798, 0.32, 0.052, 0.222, 0.037);
        }

        level(172);

        for (let i = 0; i < 5; i++) {
            box(builder.glass, 0x53_66_66, (i - 2) * 0.314, 3.151, 0.116, 0.266, 0.216, 0.1);
        }

        level();
    });
};

const carvedPorch = builder => {
    const {box, rod, matte, metal, level, drum} = builder;
    box(matte, 0x85_52_48, 0, 0.305, 0.971, 4.522, 0.76, 2.113);

    for (let i = 0; i < 4; i++) {
        box(matte, 0xa1_66_50, 0, 0.467 - i * 0.17, 2.155 + i * 0.314, 3.939, 0.277, 0.364);
    }

    for (const s of sides) {
        box(matte, 0x2a_69_49, s * 1.93, 2.232, 1.931, 0.247, 3.169, 0.264);

        for (const y of [0.697, 2.723, 3.765]) {
            box(matte, 0x33_73_50, s * 1.93, y, 1.943, 0.395, 0.126, 0.388);
        }

        rod(matte, pine, [s * 1.88, 2.728, 1.931], [s * 0.793, 3.753, 1.931], 0.113);
        rod(matte, pine, [s * 1.892, 3.779, 1.931], [s * 0.792, 2.774, 1.931], 0.126);

        for (let j = 0; j < 5; j++) {
            box(matte, pine, s * 1.942, 1.228, j * 0.314 + 0.281, 0.058, 1.083, 0.062);
        }

        box(matte, oak, s * 1.93, 1.774, 0.943, 0.111, 0.094, 1.769);
    }

    box(matte, forest, 0, 3.894, 1.049, 4.406, 0.331, 2.291);
    box(metal, wine, 0, 4.162, 1.108, 4.965, 0.084, 2.542, 0, 0.174);
    drum(metal, wine, 0, 5.864, 1.043, 1.574, 3.34, 0.276, 4, PI * 0.25);
    box(metal, 0x60_32_31, 0, 7.946, 1.052, 0.106, 1.203, 0.107);
    gabled(builder, 0, 3.975, 2.237, 1.766, 1.271, 1.831, pine, wine, oak, 0.063);
    level(185);

    for (let i = 1; i <= 8; i++) {
        box(matte, oak, 0, 4.064 + i * 0.181, 2.263, 1.608 - 0.164 * i, 0.029, 0.033);
    }

    level();
};

const cottage = (builder, w, d, h, small = false) => {
    const {box, pose, granite, metal, matte, level} = builder;
    box(granite, 0xb5_b3_ab, 0, 0.068, 0, w + 0.341, 1.193, d + 0.379);

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, i * half, () => {
            const length = i % 2 ? d : w;

            pose(0, 0, i % 2 ? w * 0.5 : d * 0.5, 0, () => {
                logs(builder, length, h, small ? 0x47_60_4c : forest);

                for (const s of sides) {
                    box(
                        matte,
                        small ? pine : ivory,
                        s * (length * 0.5 - 0.139),
                        h * 0.5 + 0.309,
                        0.173,
                        0.145,
                        h - 0.509,
                        0.187,
                    );

                    box(metal, lead, s * (length * 0.5 - 0.763), 0.291, 0.209, 0.536, 0.154, 0.067);
                }

                if (i % 2) {
                    for (const x of [-d * 0.235, d * 0.235]) {
                        frameWindow(builder, x, 2.296, 0.175, 1.132, 1.614);
                    }
                } else if (small) {
                    for (const s of sides) {
                        frameWindow(builder, s * 3.202, 2.191, 0.191, 1.026, 1.441);
                    }
                } else {
                    for (const s of sides) {
                        for (let j = 0; j < 3; j++) {
                            frameWindow(builder, s * (4.022 + j * 3.304), 2.316, 0.171);
                        }

                        box(matte, ivory, s * 6.186, 2.379, 0.171, 0.143, 3.638, 0.117);

                        for (const y of [1.223, 3.435]) {
                            box(matte, ivory, s * 6.186, y, 0.181, 0.212, 0.088, 0.158);
                        }
                    }
                }

                box(matte, deep, 0, h - 0.19, 0.041, length + 0.351, 0.227, 0.385);
                box(matte, pine, 0, h - 0.042, 0.044, length + 0.517, 0.12, 0.527);
                level(213);

                for (let j = 0; j < 3; j++) {
                    box(
                        matte,
                        0x39_80_59,
                        0,
                        h - 0.332 + j * 0.114,
                        0.267,
                        length + 0.31,
                        0.033,
                        0.059,
                    );
                }

                level();
            });
        });
    }

    buildHippedRoof(builder, w, d, h, {
        hip: small ? 3.656 : 4.216,
        lift: small ? 1.483 : 1.074,
        tint: small ? 0x8c_62_55 : wine,
        guards: false,
        flues: 0,
    });

    if (small) {
        return;
    }

    const upper = h + 0.696;
    box(matte, deep, 0, upper + 0.355, 0, w - 6.64, 1.038, d - 6.256);

    buildHippedRoof(builder, w - 6.62, d - 6.213, upper + 0.92, {
        hip: 3.173,
        lift: 1.089,
        tint: wine,
        guards: false,
        flues: 0,
    });

    for (const s of sides) {
        for (let j = 0; j < 4; j++) {
            box(
                matte,
                0x17_3b_29,
                0,
                upper + 0.147 + j * 0.152,
                s * (d * 0.5 - 3.082),
                w - 7.947,
                0.067,
                0.123,
            );
        }

        hearth(builder, s * 6.659, -1.13, upper + 2.335);
    }
};

const glassHouse = builder => {
    const {box, pose, matte, metal, level} = builder;
    box(builder.granite, 0xba_b5_a5, 0, 0.038, 0, 22.429, 0.906, 6.807);
    box(matte, 0x51_72_64, 0, 1.992, 0, 22.162, 3.283, 6.604);

    for (const s of sides) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            buildShopBay(builder, 0, 3.379, 21.777, 0.538, 2.644, {
                n: 16,
                id: 1,
                door: s > 0 ? 7 : -1,
                transom: 1.971,
                frame: 0x9f_af_a1,
                doorFrame: 0x99_a7_9b,
                tint: 0xd9_e1_d7,
                depth: 2.245,
            });

            for (let j = 0; j <= 4; j++) {
                box(matte, 0x77_97_7e, (j - 2) * 5.437, 2.012, 3.518, 0.155, 3.166, 0.216);
            }

            box(matte, 0x7d_99_8a, 0, 3.367, 3.473, 22.424, 0.315, 0.281);
            box(metal, 0x98_9a_91, 0, 4.124, 1.759, 22.818, 0.113, 3.913, 0, 0.283);
            level(186);

            for (let x = -10.957; x < 11.2; x += 0.586) {
                box(metal, 0x64_6e_6a, x, 4.185, 1.759, 0.044, 0.036, 3.921, 0, 0.283);
            }

            level();

            builder.pose(11.053, 0, 0, -half, () => {
                builder.skin(matte, 0x66_75_69, [
                    [
                        [-3.566, 3.473, 0.177],
                        [3.566, 3.473, 0.177],
                    ],
                    [
                        [0, 4.659, 0.177],
                        [0, 4.659, 0.177],
                    ],
                ]);
            });
        });
    }
};

export const buildKraftGuestHouseMuseum = builder => {
    const {box, matte, metal, pose, level, letters, panel, ground} = builder;

    pose(5.091, 0, 0, 0, () => {
        cottage(builder, 24.753, 12.549, 4.165);

        pose(0, 0, 6.314, 0, () => {
            carvedDoor(builder, 0, 0.038);
            carvedPorch(builder);
            box(metal, 0x36_2c_26, -5.359, 2.927, 0.186, 1.322, 0.837, 0.134);
            box(matte, 0xe7_d0_a6, -5.359, 2.937, 0.268, 1.261, 0.761, 0.063);
            panel(letters('В ЭТОМ ДОМЕ'), iron, -5.357, 3.061, 0.308, 0.999, 0.122);
            panel(letters('ЖИЛ И РАБОТАЛ'), iron, -5.357, 2.933, 0.308, 1.144, 0.125);
            panel(letters('В. И. ЛЕНИН'), iron, -5.357, 2.73, 0.308, 1.053, 0.212);
        });

        pose(0, 0, -6.32, PI, () => {
            carvedDoor(builder, 0, 0.058);
            box(metal, wine, 0, 3.559, 0.746, 3.963, 0.132, 1.872, 0, 0.196);

            for (let i = 0; i < 4; i++) {
                box(matte, 0x93_57_42, 0, 0.468 - i * 0.176, 1.319 + 0.361 * i, 3.87, 0.295, 0.418);
            }

            for (const s of sides) {
                box(matte, pine, s * 1.76, 1.908, 1.37, 0.153, 3.622, 0.148);
            }
        });
    });

    pose(-12.669, 0, 1.686, PI, () => {
        cottage(builder, 9.615, 8.729, 3.913, true);
        carvedDoor(builder, 0, 4.462);
        box(metal, wine, 0, 3.47, 5.119, 3.296, 0.131, 1.83, 0, 0.134);

        for (let i = 0; i < 4; i++) {
            box(matte, 0x70_41_38, 0, 0.433 - i * 0.163, 4.735 + i * 0.34, 3.181, 0.344, 0.43);
        }
    });

    pose(-0.611, ground(-0.611, -13.761), -13.761, PI, () => glassHouse(builder));
    level(217);

    pose(-6.535, ground(-6.535, 12.047), 12.047, 0.057, () => {
        for (const s of sides) {
            box(metal, iron, s * 1.247, 1.093, 0, 0.086, 2.587, 0.092);
        }

        box(matte, 0x22_3e_36, 0, 1.67, 0.031, 2.922, 1.452, 0.113);
        panel(letters('МУЗЕИ НАУКОГРАДА'), 0xf8_e3_bd, 0, 2.052, 0.106, 2.282, 0.168);
        panel(letters('КОРОЛЁВ'), ivory, 0, 1.707, 0.112, 2.391, 0.385);
        panel(letters('УСАДЬБА  КОСТИНО'), 0xf6_c7_59, 0, 1.29, 0.108, 2.384, 0.222);
    });

    level();
};
