import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildSchool1Gate, buildSchool1Playground} from './school-1-yard.js';

const sides = [-1, 1];
const lagoon = [0x08_76_81, 0x01_6c_78, 0x12_85_8e, 0x27_93_9c, 0x60_b1_bb, 0x4c_a6_b1];
const panel = [0xac_aa_b0, 0x96_96_9c, 0xc0_bf_c4, 0xca_c9_cb, 0xab_aa_b2, 0xb7_b6_bb];
const white = 0xe6_e5_dd;
const ice = 0x9c_a7_aa;
const iron = 0x27_33_37;
const grey = 0x73_78_7c;
const blue = 0x27_59_76;

const step = 3.625,
    top = 11.868;

// broad colour fields in the ceramic rainscreen break across a single grid of joints
const rainScreen = (builder, w, kind, id) => {
    const wet = kind === 0;
    const col = wet ? lagoon : panel;
    const n = Math.max(1, Math.round(w / 2.98));
    builder.box(builder.matte, wet ? 0x07_54_62 : 0x69_6b_72, 0, top * 0.5, 0.087, w, top, 0.157);

    for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5);

        for (let j = 0; j < 7; j++) {
            const y = 1.644 * (j + 0.5);

            const k =
                (i * 37 +
                    j * 23 +
                    id * 17 +
                    Math.floor(i * 0.333) +
                    Math.floor(i * 0.634 + j * 0.161)) %
                19;

            let index;

            if (wet) {
                if (k < 10) {
                    index = 2;
                } else if (k < 12) {
                    index = 1;
                } else if (k < 15) {
                    index = 0;
                } else {
                    index = k < 18 ? 4 : 5;
                }
            } else {
                index = k % 6;
            }

            const color = col[index];

            builder.box(builder.matte, color, u, y + 0.204, 0.151, w / n - 0.021, 1.635, 0.075);
        }
    }

    builder.box(builder.concrete, grey, 0, -0.17, 0.064, w + 0.071, 0.881, 0.302);
    builder.box(builder.metal, iron, 0, top, 0.086, w + 0.306, 0.138, 0.416);
    builder.level(182);

    for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5);

        for (const s of [-1, 0, 1]) {
            builder.box(
                builder.matte,
                wet ? 0x23_6b_75 : 0x8e_8f_91,
                u + (s * w) / (4 * n),
                top * 0.5,
                0.193,
                0.012,
                top - 0.176,
                0.018,
            );
        }
    }

    for (let j = 0; j < 7; j++) {
        builder.box(
            builder.matte,
            wet ? 0x1b_63_6b : 0x88_86_8a,
            0,
            1.012 + j * 1.644,
            0.193,
            w,
            0.015,
            0.018,
        );
    }

    builder.level();
};

const classroom = (builder, x, y, w, height, seed, frame = 0x3c_47_4e, tint = blue) => {
    const {box, metal} = builder;
    const n = Math.max(2, Math.round(w / 1.49));
    box(metal, 0x2a_35_3d, x, y, 0.207, w + 0.214, height + 0.17, 0.085);
    box(builder.glass, tint, x, y, 0.278, w, height, 0.062);
    box(metal, ice, x, y - height * 0.5 - 0.031, 0.292, w + 0.242, 0.057, 0.331);
    builder.level(298);

    for (let j = 1; j < n; j++) {
        const u = x + w * (j / n - 0.5);
        box(metal, frame, u, y, 0.335, 0.072, height, 0.071);

        if (height > 1.449 && (j + seed) % 3 === 1) {
            box(metal, frame, u - w / (2 * n), y + height * 0.182, 0.338, w / n, 0.063, 0.071);
            box(metal, ice, u - 0.044, y - 0.187, 0.374, 0.043, 0.31, 0.053);
        }
    }

    if (height > 1.449 && seed % 3 === 0) {
        box(
            metal,
            0x7d_96_9c,
            x + w * 0.167,
            y + height * 0.114,
            0.319,
            w * 0.228,
            height * 0.712,
            0.043,
        );
    }

    builder.level();
};

const firstDoor = builder => {
    const {box, metal} = builder;

    buildShopBay(builder, 1.423, 0.244, 5.587, 0.346, 2.966, {
        door: 1,
        leaves: 2,
        n: 4,
        id: 6,
        frame: ice,
        transom: 2.273,
        sill: 0.046,
    });

    for (const s of sides) {
        box(metal, white, 1.423 + s * 3.229, 2.162, 3.319, 0.304, 4.118, 0.333);
        box(metal, ice, 1.423 + s * 3.229, 0.537, 3.328, 0.353, 1.252, 0.413);

        box(
            builder.lamp,
            builder.light(0xff_ec_c9),
            1.423 + s * 2.458,
            3.877,
            1.963,
            0.409,
            0.057,
            0.259,
        );
    }

    box(metal, white, 1.423, 4.206, 2.123, 8.118, 0.662, 4.316);
    box(metal, ice, 1.423, 4.583, 2.132, 8.247, 0.111, 4.426);
    box(builder.concrete, grey, 1.423, -0.152, 2.101, 8.259, 0.991, 4.277);
    box(builder.concrete, ice, 1.423, 0.116, 4.394, 6.51, 0.173, 0.453);

    buildChannelLetters(
        builder,
        'ШКОЛА № 1',
        1.398,
        4.22,
        4.313,
        3.469,
        0.304,
        0x17_61_6e,
        0x32_68_72,
        0.039,
        1.881,
    );

    builder.pose(-6.109, 0.028, 2.321, -0.155, () => buildCampusFlag(builder, 0, 0, 0, 8.48));
};

// the glazed link over the service lane leaves daylight between the piers
const link = builder => {
    const {box, metal} = builder;

    const x = 36.929,
        z = 32.498;

    box(metal, white, x, 4.215, z, 19.213, 0.551, 7.131);
    box(builder.matte, 0xc1_bf_b5, x, 6.327, z, 19.173, 3.943, 6.754);
    box(metal, white, x, 8.638, z, 19.434, 0.526, 7.178);

    for (const s of sides) {
        const v = z + 3.478 * s;
        box(builder.glass, 0x5d_84_94, x, 6.394, v, 19.078, 3.893, 0.106);

        for (let j = 0; j < 10; j++) {
            box(metal, white, x + 2.059 * (j - 4.5), 6.39, v + s * 0.087, 0.087, 3.938, 0.051);
        }

        for (const u of [28.944, 34.234, 40.119, 45.216]) {
            box(builder.matte, white, u, 1.866, z + 2.712 * s, 0.834, 4.411, 1.165);

            for (const t of sides) {
                box(
                    metal,
                    ice,
                    u + 0.427 * t,
                    3.745,
                    z + 2.711 * s,
                    0.173,
                    0.455,
                    1.232,
                    0,
                    0,
                    -0.567 * t,
                );
            }
        }
    }
};

// a grey pair of gables flanks the turquoise entrance court
export const buildSchool1 = (builder, building) => {
    const {box, metal} = builder;

    tracedWalls(builder, building, top, 0x85_87_90, (i, w) => {
        const main = i === 16;
        const wing = i === 15 || i === 17;
        const end = i === 0 || i === 14;
        const gray = !main && !wing;
        const tracedWallsLink = i === 3 || i === 11;
        rainScreen(builder, w, gray ? 1 : 0, i);

        if (end) {
            const offset = i === 0 ? 0.97 : -1.22;

            for (const row of [0, 1, 2]) {
                for (const s of sides) {
                    classroom(
                        builder,
                        offset + s * 1.766,
                        2.164 + step * row,
                        2.947,
                        1.078,
                        row * 2 + s + 3,
                        grey,
                        0x47_63_77,
                    );
                }
            }
        } else if (main) {
            firstDoor(builder);

            for (let j = 0; j < 3; j++) {
                for (const [x, width] of [
                    [-12.562, 4.944],
                    [-6.248, 6.328],
                    [0.918, 6.894],
                    [8.938, 7.618],
                    [14.364, 2.097],
                ]) {
                    if (!j && Math.abs(x) < 4.542) {
                        continue;
                    }

                    classroom(
                        builder,
                        x,
                        2.076 + j * step,
                        width,
                        1.812,
                        j * 7 + Math.round(x + 19),
                    );
                }
            }
        } else if (w > 3.631) {
            const n = Math.max(1, Math.round(w / (tracedWallsLink ? 4.387 : 7.896))),
                span = w / n;

            for (let j = 0; j < 3; j++) {
                for (let k = 0; k < n; k++) {
                    if ((i === 8 || i === 9 || i === 7) && j < 1) {
                        continue;
                    }

                    if (tracedWallsLink && !j) {
                        continue;
                    }

                    if (i === 13 && k === 1 && j > 0) {
                        continue;
                    }

                    if ((i === 4 || i === 6) && j === 1 && k % 2) {
                        continue;
                    }

                    let rise;

                    if (tracedWallsLink) {
                        rise = 2.708;
                    } else {
                        rise = wing ? 1.933 : 1.829;
                    }

                    let classroomOffset;

                    if (tracedWallsLink) {
                        classroomOffset = 0.173;
                    } else {
                        classroomOffset = wing ? 0.931 : 1.493;
                    }

                    classroom(
                        builder,
                        span * (k + 0.5) - w * 0.5,
                        2.147 + step * j,
                        span - classroomOffset,
                        rise,
                        i + 2 * k + 3 * j,
                        iron,
                        gray ? 0x48_65_73 : 0x31_5e_6f,
                    );
                }
            }
        }

        if (i === 13 || i === 1) {
            for (const side of sides) {
                box(metal, grey, side * (w * 0.5 - 0.592), top * 0.5, 0.276, 0.082, top, 0.099);
            }
        }

        if (i === 11 || i === 3 || i === 8) {
            box(metal, grey, 0, 1.137, 0.246, 2.444, 2.627, 0.155);

            for (const u of [-0.157, 0.157]) {
                box(metal, white, u, 1.293, 0.344, 0.042, 0.361, 0.037);
            }

            box(metal, ice, 0, 2.734, 0.883, 3.389, 0.139, 1.577, 0, 0.127);
        }
    });

    for (const [x, z, w, d] of [
        [-22.137, 27.084, 3.413, 4.741],
        [21.491, 13.136, 3.527, 3.619],
        [1.09, -36.79, 4.097, 4.236],
    ]) {
        box(builder.matte, 0x85_8b_8c, x, top + 0.779, z, w, 1.658, d);
        box(metal, ice, x, top + 1.664, z, w + 0.285, 0.169, d + 0.295);

        for (const side of sides) {
            builder.drum(metal, ice, x + side * 2.772, top + 0.407, z, 0.409, 0.866, 0.438, 10);
            builder.drum(metal, grey, x + side * 2.772, top + 0.936, z, 0.522, 0.217, 0.527, 10);
        }
    }

    link(builder);
    buildSchool1Gate(builder);
    buildSchool1Playground(builder);
};

export const buildSchool1PrimaryWing = (builder, building) => {
    const {box, metal} = builder;

    tracedWalls(builder, building, 12.338, white, (i, w) => {
        const long = w > 15;
        const blank = w < 6.876;

        buildElevation(builder, {
            w,
            n: Math.ceil(w / 2.661),
            x: 0,
            z: 0.089,
            base: 0.262,
            h: 11.984,
            tile: wallFinish.squares,
            kind: 0,
            width: 0,
            color: i === 1 ? 0xc7_c8_c4 : 0xd9_d8_d1,
            seed: 0.59 * i,
        });

        if (!blank) {
            const n = Math.ceil(w / 7.8),
                unit = w / n;

            for (let j = 0; j < 3; j++) {
                for (let k = 0; k < n; k++) {
                    const x = (k + 0.5 - n * 0.5) * unit;

                    if (!j && (i === 1 || i === 2)) {
                        for (const s of sides) {
                            classroom(
                                builder,
                                x + s * unit * 0.237,
                                1.755,
                                1.024,
                                2.983,
                                k + j,
                                white,
                            );
                        }
                    } else if (i === 0 && j < 1) {
                        continue;
                    } else {
                        classroom(
                            builder,
                            x,
                            1.966 + j * 3.898,
                            unit * (long ? 0.87 : 0.642),
                            2.073,
                            j + 4 * k,
                            white,
                            0x4f_70_7f,
                        );
                    }
                }
            }
        }

        box(metal, ice, 0, 12.261, 0.113, w + 0.177, 0.162, 0.377);
    });

    for (const [u, v] of [
        [4.468, 9.279],
        [-1.668, -2.496],
        [-6.529, 9.292],
    ]) {
        box(builder.matte, 0x89_86_84, u, 12.889, v, 4.935, 1.292, 2.457);
        box(metal, iron, u, 13.593, v, 5.172, 0.191, 2.584);
    }
};
