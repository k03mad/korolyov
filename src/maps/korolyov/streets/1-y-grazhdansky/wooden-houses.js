import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildCountryHouse,
    buildCountryWindow,
    buildCountryDoor,
} from '../../../../city/architecture/country-house.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {buildGardenWalls, buildLeanRoof} from './garden-houses.js';

const {PI} = Math;
const ivory = 0xe6_e1_d4;
const umber = 0x5a_42_37;
const steel = 0x82_87_86;
const roof = 0x5b_57_57;

// обшивка ёлочкой у старого дома идёт по простенкам, на чердаке доски сходятся к коньку
const buildDiagonalBoards = (builder, w, base, peak) => {
    const {box, matte, level, rod} = builder;
    const run = w * 0.5;
    const ridge = (peak - base) / run;
    level(138);

    for (const dir of [-1, 1]) {
        for (let x = 0.128; x < run - 0.15; x += 0.184) {
            const distance = (run - x) * 0.5;

            rod(
                matte,
                0x84_86_82,
                [dir * x, base + 0.048, 0.051],
                [dir * (x + distance), base + ridge * distance, 0.051],
                0.025,
                0.022,
            );
        }
    }

    const panels = [
        [-4.763, -3.364],
        [-2.36, -1.61],
        [-0.571, 0.255],
        [1.498, 2.351],
        [3.58, 4.758],
    ];

    for (const [x, u] of panels) {
        const offset = (u - x) * 0.5;

        for (let y = 0.51; y < base - 0.62; y += 0.146) {
            for (const s of [-1, 1]) {
                const length = Math.min(offset, base - 0.606 - y);

                rod(
                    matte,
                    0x8c_aa_a2,
                    [x + offset, y, 0.051],
                    [x + offset + length * s, y + length, 0.054],
                    0.027,
                    0.023,
                );
            }
        }
    }

    for (let i = 0; i < 56; i++) {
        const x = (i / 56 - 0.5) * w;
        box(matte, 0x91_a6_9f, x, base - 0.297, 0.06, 0.021, 0.473, 0.032);
    }

    level();
};

const buildChevronHouse = (builder, {w, l, height: h}) => {
    const {pose, box, matte, metal} = builder;
    const faded = 0xc6_d4_c8;
    const trim = 0xcc_a6_82;
    const zinc = 0x9b_85_83;
    const peak = h + 4.693;

    buildGardenWalls(builder, l, w, h, faded, wallFinish.siding);
    gabled(builder, 0, h, w * 0.5, l, w, peak - h, 0x9e_a3_9e, zinc, 0x68_54_4d, 0.33);

    pose(0, 0, w * 0.5, 0, () => {
        box(matte, faded, 0, (h + 0.383) * 0.5, 0.023, l, h - 0.389, 0.035);
        buildDiagonalBoards(builder, l, h, peak);

        for (const [x, width] of [
            [-2.861, 0.793],
            [-1.095, 0.852],
            [0.877, 1.016],
            [2.962, 1.04],
        ]) {
            const wooden = x > 0;

            buildCountryWindow(
                builder,
                x,
                1.926,
                0.039,
                width,
                1.638,
                wooden ? umber : ivory,
                wooden ? 1 : 2,
            );
        }

        for (const x of [-l * 0.481, -4.102, 0.098, l * 0.484]) {
            box(matte, x > 0 ? trim : ivory, x, h * 0.502, 0.109, 0.137, h, 0.146);
        }

        for (const x of [-2.594, 2.621]) {
            buildCountryWindow(builder, x, h + 1.062, 0.019, 0.719, 0.929, ivory);
            box(matte, ivory, x, h + 1.095, 0.146, 0.733, 0.049, 0.048);
        }

        buildCountryWindow(builder, 0, h + 1.413, 0.027, 1.74, 1.464, ivory, 3);
        box(matte, steel, 0, h + 0.514, 0.082, 8.981, 0.163, 0.077);
        box(metal, 0x7d_51_45, 0, h - 0.065, 0.292, l + 0.399, 0.107, 0.764, 0, 0.273);
        box(matte, trim, 0, h - 0.593, 0.066, l, 0.083, 0.051);
    });

    for (const dir of [-1, 1]) {
        pose(dir * l * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-3.942, -1.363, 1.202]) {
                buildCountryWindow(
                    builder,
                    x,
                    1.964,
                    0.035,
                    1.186,
                    1.495,
                    dir < 0 ? ivory : 0x8d_68_51,
                );
            }

            buildCountryDoor(builder, 3.892, 0x81_5e_42, zinc);
            box(metal, umber, w * 0.483, 1.857, 0.107, 0.138, 3.913, 0.126);
        });
    }

    pose(0, 0, -w * 0.5, PI, () => {
        for (const x of [-3.171, -0.256, 2.436]) {
            buildCountryWindow(builder, x, 1.929, 0.033, 1.23, 1.539);
        }

        buildCountryWindow(builder, 0, 5.032, 0.019, 1.294, 1.377);
    });

    box(builder.brick, 0xbb_85_73, 1.488, 6.578, -3.413, 0.583, 2.619, 0.711);
    box(metal, umber, 1.488, 7.901, -3.413, 0.697, 0.171, 0.8);
};

const buildRearHouse = (builder, {w, l, height: h}) => {
    const {box, skin, pose, matte, metal, rod} = builder;
    buildGardenWalls(builder, l, w, h, 0xd9_c5_b8);
    gabled(builder, 0, h, w * 0.5, l, w, 2.717, 0xe5_de_d7, roof, ivory, 0.338);

    pose(0, 0, w * 0.5, 0, () => {
        box(matte, 0xb8_7c_6a, -1.109, h * 0.5, 0.047, 3.29, h, 0.119);
        box(matte, 0xe8_e1_d7, 1.913, h * 0.5, 0.075, 3.016, h, 0.176);

        skin(matte, 0xb8_7c_6a, [
            [
                [-2.749, h - 0.016, 0.113],
                [0.535, h - 0.016, 0.113],
            ],
            [
                [-0.053, h + 2.621, 0.113],
                [0.035, h + 2.621, 0.113],
            ],
        ]);

        for (const x of [-3.574, 2.163]) {
            buildCountryWindow(builder, x, 1.946, 0.178, 1.622, 1.523, ivory, 3);
        }

        buildCountryDoor(builder, -1.028, 0x77_44_45);
        // верхнее окно повторяет уклон правого ската
        const glass = x => h + 2.314 - 0.593 * x;

        for (let i = 0; i < 3; i++) {
            const x = 0.829 + i * 0.825;
            const u = x + 0.81;

            skin(builder.glass, 0x46_54_68, [
                [
                    [x, 4.202, 0.196],
                    [u, 4.202, 0.196],
                ],
                [
                    [x, glass(x), 0.196],
                    [u, glass(u), 0.196],
                ],
            ]);
        }

        for (let i = 0; i <= 3; i++) {
            const x = 0.829 + i * 0.825;
            const top = glass(x);

            box(matte, ivory, x, (top + 4.187) * 0.5, 0.231, 0.084, top - 4.187, 0.088);
        }

        for (const y of [4.21, 5.703]) {
            box(matte, ivory, 2.071, y, 0.229, 2.589, 0.095, 0.138);
        }

        rod(matte, ivory, [0.789, glass(0.789), 0.254], [3.37, glass(3.37), 0.254], 0.105);
        box(metal, roof, l * 0.49, 2.881, 0.173, 0.129, 5.838, 0.14);
    });

    for (const s of [-1, 1]) {
        pose(l * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            for (const y of [1.894, 4.41]) {
                for (const x of [-3.773, 0.133, 3.992]) {
                    buildCountryWindow(builder, x, y, 0.03, 1.321, 1.521);
                }
            }
        });
    }

    pose(0, 0, -w * 0.5, PI, () => {
        for (const y of [1.886, 4.747]) {
            for (const x of [-2.112, 1.907]) {
                buildCountryWindow(builder, x, y, 0.023, 1.734, 1.382);
            }
        }
    });

    box(builder.brick, 0xcf_87_63, -1.524, h + 0.963, -3.225, 0.643, 3.134, 0.619);
};

export const buildGardenAnnex = (builder, w, l, h, isVeranda) => {
    const {box, matte, pose} = builder;

    if (isVeranda) {
        buildGardenWalls(builder, w, l, h, 0xbe_c5_ba, wallFinish.timber);
        pose(0, 0, 0, PI, () => buildLeanRoof(builder, w, l, h, 0.225, steel));

        pose(-w * 0.5, 0, 0, PI * 0.5, () => {
            box(matte, 0xb3_ad_a1, 0, 1.341, 0.069, 1.293, 2.659, 0.099);

            for (let i = 0; i < 6; i++) {
                box(matte, 0x8e_87_7e, -0.51 + 0.205 * i, 1.373, 0.137, 0.025, 2.493, 0.03);
            }

            for (const y of [0.435, 2.363]) {
                box(matte, 0xa5_9c_8b, 0, y, 0.163, 1.348, 0.137, 0.062);
            }
        });

        return;
    }

    buildGardenWalls(builder, w, l, h, 0xc3_bd_b3, wallFinish.silicate);
    gabled(builder, 0, h, l * 0.5, w, l, 2.536, 0xc8_c3_b9, 0x77_7e_84, ivory);

    for (const x of [-4.127, -0.536, 3.809]) {
        buildCountryWindow(builder, x, 2.451, l * 0.5 + 0.047, 1.506, 1.493);
    }

    pose(w * 0.5, 0, 0, -PI * 0.5, () => buildCountryDoor(builder, 1.728));
};

const buildWhiteBrickHouse = (builder, {w, l, height: h}) => {
    const {box, pose, metal, matte} = builder;
    const tone = 0xe6_d9_bb;
    buildGardenWalls(builder, w, l, h, tone, wallFinish.whiteBrick);
    gabled(builder, 0, h, l * 0.5, w, l, 3.911, 0x8e_84_77, 0x75_76_75, umber, 0.387);

    for (const dir of [-1, 1]) {
        pose(0, 0, l * 0.5 * dir, dir > 0 ? 0 : PI, () => {
            for (const x of [-5.654, -2.899, 1.538, 4.804]) {
                buildCountryWindow(builder, x, 4.342, 0.038, 1.389, 1.737, dir < 0 ? umber : ivory);

                if (x !== -2.899) {
                    buildCountryWindow(builder, x, 1.76, 0.034, 1.498, 1.419);
                }
            }

            buildCountryDoor(builder, -2.899, 0x83_51_36);
            buildCountryWindow(builder, 0.366, 7.236, 0.043, 1.533, 1.373, umber);
            box(matte, umber, 0, h + 0.179, 0.047, w, 0.233, 0.208);
            box(metal, 0x80_54_44, 0, h + 0.231, 0.217, w + 0.259, 0.104, 0.495, 0, 0.172);
        });

        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-5.007, -2.124, 3.277, 5.257]) {
                for (const y of [1.731, 4.366]) {
                    buildCountryWindow(builder, x, y, 0.034, 1.345, 1.525);
                }
            }
        });
    }

    box(metal, 0x9b_48_38, -5.796, h + 1.077, 0, 5.339, 0.13, l + 0.69, 0, 0, 0.468);
    box(builder.brick, 0xc5_72_53, -1.839, h + 2.644, 2.351, 0.771, 3.187, 0.974);
};

const buildTimberYard = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 0,
        front: [-5.447, -3.123, 0.429, 2.721],
        rear: [-5.109, -2.487, 0.622, 4.562],
        door: 5.143,
        side: 2,
        loft: 1,
        axis: true,
        rise: 3.119,
        color: 0xd9_cf_b8,
        tile: wallFinish.timber,
        roof: 0x93_93_90,
        trim: 0xc2_b5_9b,
        gable: 0xab_a8_a4,
    });

    builder.box(builder.brick, 0xb9_8d_67, -2.455, 5.625, -1.761, 0.534, 2.895, 0.643);
};

const buildLindenHouse = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 0,
        front: [-5.972, -3.344, 1.386, 3.865, 6.192],
        door: -1.153,
        rise: 3.548,
        side: 3,
        hip: 4.491,
        roof: 0x51_76_66,
        color: 0xf2_ee_e3,
        tile: wallFinish.render,
        trim: ivory,
    });
};

const buildBackCottage = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 0,
        front: [-4.126, 0.548, 4.009],
        door: -1.93,
        side: 3,
        loft: 1,
        rise: 2.331,
        hip: 2.561,
        tile: wallFinish.timber,
        roof: 0x86_78_69,
        color: 0xdc_bf_9e,
        trim: 0xb0_95_7f,
    });
};

export const registerWoodenHouses = block => {
    block(5912, buildChevronHouse, PI * 0.5, 578);
    block(5925, buildRearHouse, -PI * 0.5, 559);
    block(5913, buildWhiteBrickHouse, PI, 603);
    block(5818, buildTimberYard, 0, 523);
    block(5820, buildLindenHouse, 0, 512);
    block(5825, buildBackCottage, PI, 386);

    block(
        5835,
        (builder, b) =>
            buildCountryHouse(builder, b, {
                turn: 0,
                front: [-4.214, -1.076, 1.744],
                rear: [-3.277, -0.024, 2.971],
                door: 4.063,
                side: 3,
                axis: true,
                loft: 2,
                roof: 0x85_87_84,
                rise: 3.652,
                tile: wallFinish.siding,
                color: 0xf3_e7_d2,
                trim: 0xa7_a0_93,
            }),
        PI,
        449,
    );

    block(
        5836,
        (builder, b) =>
            buildCountryHouse(builder, b, {
                turn: 0,
                front: [-4.503, -1.016, 1.864, 4.389],
                door: -2.903,
                side: 3,
                hip: 3.486,
                roof: 0x91_9c_a5,
                rise: 3.48,
                tile: wallFinish.render,
                color: 0xe9_d9_c0,
                trim: 0xca_bd_a9,
            }),
        0,
        449,
    );
};
