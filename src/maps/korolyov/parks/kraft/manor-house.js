import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

const {PI} = Math;
const milk = 0xe6_d7_cd;
const pumpkin = 0xd7_a0_69;
const slate = 0x5c_5b_52;
const paper = 0xf5_eb_d6;

const sash = (builder, x, z, w, n, height = 1.914, style = paper) => {
    const {box, metal, matte, glass, level} = builder;
    box(matte, 0x89_75_66, x, 2.284, z + 0.036, w + 0.306, height + 0.31, 0.135);
    box(glass, 0x46_53_4d, x, 2.294, z + 0.112, w, height, 0.062);

    for (const s of [-1, 1]) {
        box(matte, style, x, 2.293 + s * height * 0.5, z + 0.152, w + 0.193, 0.126, 0.118);
    }

    for (let i = 0; i <= n; i++) {
        box(
            metal,
            style,
            x + (i / n - 0.5) * w,
            2.291,
            z + 0.163,
            i === 0 || i === n ? 0.134 : 0.089,
            height,
            0.119,
        );
    }

    box(metal, style, x, 2.649, z + 0.158, w, 0.081, 0.099);
    level(217);
    box(metal, 0xb7_af_9c, x, 2.138 - height * 0.5, z + 0.177, w + 0.34, 0.115, 0.266);

    for (let j = 0; j < n; j++) {
        box(metal, 0x79_6f_63, x + (j / n - 0.5) * w + 0.125, 2.14, z + 0.249, 0.054, 0.024, 0.044);
    }

    level();
};

const wing = (builder, x, back, right, front, h, wall, count, withDoor = false) => {
    const {box, pose, matte, concrete, metal} = builder;
    const w = right - x;
    const d = front - back;

    pose((x + right) * 0.5, 0, (back + front) * 0.5, 0, () => {
        box(matte, wall, 0, h * 0.5, 0, w, h, d);
        box(concrete, 0xa6_9e_8f, 0, -0.153, 0, w + 0.079, 1.785, d + 0.08);

        for (let i = 0; i < 4; i++) {
            pose(0, 0, 0, i * PI * 0.5, () => {
                const a = i % 2 ? d : w,
                    b = (i % 2 ? w : d) * 0.5,
                    n = i % 2 ? Math.round(a / 4.031) : count;

                for (let j = 0; j < n; j++) {
                    const side = (j + 0.5) / n - 0.5,
                        u = side * a;

                    if (!i && withDoor && j === n - 2) {
                        box(matte, 0x67_49_3c, u, 1.859, b + 0.031, 2.277, 3.027, 0.179);
                        box(metal, 0xb9_99_76, u - 0.453, 1.822, b + 0.136, 0.821, 2.689, 0.108);
                        box(metal, slate, u, 3.504, b + 0.953, 3.57, 0.196, 2.254, 0, 0.167);

                        for (let k = 0; k < 4; k++) {
                            box(
                                concrete,
                                0x8c_81_73,
                                u,
                                0.342 - k * 0.139,
                                b + 0.63 + k * 0.493,
                                3.617,
                                0.421,
                                0.884,
                            );
                        }

                        for (const s of [-1, 1]) {
                            box(
                                metal,
                                0x69_5a_4c,
                                u + s * 1.599,
                                1.856,
                                b + 1.903,
                                0.138,
                                3.169,
                                0.151,
                            );
                        }
                    } else if (!i || i === 2 || j % 3 === 0) {
                        sash(builder, u, b, Math.min(2.346, (a / n) * 0.594), 3);
                    }
                }

                if (a > 8.367) {
                    buildRainPipe(builder, a * 0.5 - 0.21, h, b + 0.166);
                }

                box(matte, 0xd6_c6_ab, 0, h - 0.196, b + 0.023, a + 0.442, 0.26, 0.277);
            });
        }

        buildHippedRoof(builder, w, d, h, {
            hip: Math.min(d * 0.34, w * 0.24),
            lift: Math.min(2.316, d * 0.162),
            tint: slate,
            flues: 0,
            guards: false,
        });
    });
};

export const buildKraftManorHouse = builder => {
    const {box, metal, pose, matte, level, panel, letters} = builder;
    wing(builder, -49.025, -10.193, -32.903, 10.367, 4.212, pumpkin, 4);
    wing(builder, -32.902, -1.099, -25.112, 10.347, 4.106, 0xc7_81_52, 2);
    wing(builder, -25.112, -8.28, 30.463, 10.267, 4.515, milk, 12, true);
    wing(builder, 30.466, -1.453, 49.066, 10.32, 4.071, 0xd7_99_64, 4);

    // projecting glazed salon, its portico has been enclosed
    pose(-1.869, 0, 10.264, 0, () => {
        box(matte, 0xf5_e7_db, 0, 2.092, 1.29, 11.629, 4.87, 2.776);
        gabled(builder, 0, 4.518, 2.707, 11.719, 5.067, 2.392, milk, slate, 0xc8_b7_9e);
        sash(builder, 0, 2.698, 10.479, 10, 2.576);

        for (const s of [-1, 1]) {
            box(matte, paper, s * 5.434, 2.468, 2.817, 0.473, 4.161, 0.529);
            box(matte, 0xc0_ad_95, s * 5.434, 4.328, 2.821, 0.704, 0.362, 0.663);
            box(matte, 0xcd_be_aa, s * 5.434, 0.32, 2.817, 0.646, 0.876, 0.69);
            buildRainPipe(builder, s * 5.822, 4.629, 2.994);
        }

        level(225);

        for (let j = 0; j < 12; j++) {
            box(metal, 0x74_6e_62, -0.748 + 0.131 * j, 5.665, 2.771, 0.054, 0.68, 0.054);
        }

        level();
    });

    const x = -40.911;
    box(metal, 0x4d_48_3e, x, 1.831, -10.266, 2.003, 2.828, 0.279);
    box(metal, 0x6a_4b_41, x, 3.598, -11.116, 3.339, 0.103, 2.405, 0, -0.149);
    box(matte, 0x79_47_36, x + 2.493, 2.416, -10.272, 2.199, 0.862, 0.135);
    panel(letters('ВОСКРЕСНАЯ ШКОЛА'), paper, x + 2.493, 2.412, -10.367, 1.998, 0.287, PI);
};
