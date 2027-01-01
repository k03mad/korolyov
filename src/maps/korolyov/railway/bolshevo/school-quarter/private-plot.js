import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';

const {PI} = Math;
const ivory = 0xe5_e2_d7;
const charcoal = 0x5b_57_53;
const zinc = 0x93_92_8d;
const wood = 0x63_45_34;
const cream = 0xcf_c7_b1;

export const buildDish = (builder, x, y, z) => {
    const {box, metal, level, drum, rod, pose} = builder;
    level(179);

    pose(x, y, z, 0, () => {
        box(metal, charcoal, 0, 0, 0.187, 0.069, 0.082, 0.358);

        pose(
            0,
            0.09,
            0.389,
            0.127,
            () => drum(metal, ivory, 0, 0, 0, 0.321, 0.079, 0.261, 16),
            1,
            1.173,
        );

        rod(metal, 0x84_87_86, [0, -0.212, 0.32], [0, -0.407, 0.633], 0.035);
        box(metal, ivory, 0, -0.405, 0.641, 0.065, 0.058, 0.095);
    });

    level();
};

// дом за голубой мастерской виден в просвете над красным забором
export const buildShkolnaya1 = builder => {
    const {pose, box, metal, level} = builder;
    buildGardenWalls(builder, 12.784, 6.528, 3.789, wood, wallFinish.timber);
    buildGabledRoof(builder, 13.633, 7.479, 3.707, 6.012, 0x92_90_8a, 0x72_59_47);

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * 3.264, dir > 0 ? 0 : PI, () => {
            for (const x of [-4.841, -1.839, 1.817, 4.91]) {
                if (dir > 0 && x < 0 && x > -3) {
                    buildCountryDoor(builder, x, 0x60_38_29, 0x89_46_37);
                } else if (dir > 0 || Math.abs(x) > 3) {
                    buildCountryWindow(builder, x, 1.857, 0.053, 1.131, 1.523, 0xac_c4_bf);
                }
            }
        });

        pose(dir * 6.392, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-1.469, 1.531]) {
                buildCountryWindow(builder, x, 1.926, 0.056, 1.172, 1.434, 0xd4_c7_b1);
            }

            buildCountryWindow(builder, 0, 4.397, 0.063, 1.262, 0.911, 0x95_b6_b5);
        });
    }

    pose(0.237, 0, -6.098, 0, () => {
        buildGardenWalls(builder, 4.386, 5.668, 3.322, 0x72_54_46, wallFinish.timber);
        pose(0, 0, 0, PI * 0.5, () => buildGabledRoof(builder, 6.324, 4.787, 3.295, 4.581, zinc));
        pose(0, 0, -2.834, PI, () => buildCountryWindow(builder, 0.213, 1.884, 0.05, 1.512, 1.411));
    });

    buildDish(builder, -5.411, 3.626, 3.677);
    level(151);

    for (let i = 0; i < 15; i++) {
        box(builder.matte, 0x51_34_29, 0, 0.612 + i * 0.209, 3.291, 12.933, 0.056, 0.075);
    }

    box(metal, 0x84_72_67, -4.213, 5.513, -1.194, 0.47, 2.573, 0.461);
    box(metal, charcoal, -4.213, 6.781, -1.194, 0.682, 0.129, 0.66);
    level();
};

export const buildShkolnaya3 = builder => {
    const {pose, box, metal, matte} = builder;
    const h = 8.657;

    pose(0.796, 0, -1.746, 0, () => {
        buildGardenWalls(builder, 10.992, 20.457, h, cream, wallFinish.stucco);

        pose(0, 0, 0, PI * 0.5, () =>
            buildGabledRoof(builder, 21.164, 11.721, 8.589, 11.178, 0x67_59_4c, 0x62_48_38),
        );

        for (const dir of [-1, 1]) {
            pose(dir * 5.496, 0, 0, -dir * PI * 0.5, () => {
                for (const y of [1.764, 4.547, 7.264]) {
                    for (const x of [-7.023, -3.891, 0.338, 4.831, 7.693]) {
                        if ((dir < 0 && x > 0 && x < 7) || (dir > 0 && x < -2)) {
                            continue;
                        }

                        buildCountryWindow(builder, x, y, 0.063, 1.274, 1.392);
                    }
                }

                if (dir > 0) {
                    buildDish(builder, 1.279, 4.056, 0.107);
                }

                box(metal, charcoal, 9.915, h * 0.491, 0.146, 0.138, h + 0.115, 0.146);
            });
        }

        pose(0, 0, -10.228, PI, () => {
            for (const y of [1.716, 4.654, 7.255]) {
                for (const x of [-2.895, 0.086, 3.126]) {
                    buildCountryWindow(builder, x, y, 0.058, 1.291, 1.387);
                }
            }
        });
    });

    pose(1.954, 0, 10.024, 0, () => {
        buildGardenWalls(builder, 6.749, 3.322, 8.471, 0xca_c1_ae, wallFinish.stucco);

        pose(0, 0, 0, PI * 0.5, () =>
            buildGabledRoof(builder, 4.547, 7.22, 8.446, 10.126, 0x65_53_43),
        );

        for (const dir of [-1, 1]) {
            pose(dir * 3.375, 0, 0, -dir * PI * 0.5, () => {
                for (const y of [1.727, 4.577, 7.193]) {
                    buildCountryWindow(builder, 0, y, 0.043, 1.322, 1.391);
                }
            });
        }

        pose(0, 0, 1.661, 0, () => {
            buildCountryDoor(builder, -1.649, 0x76_58_44, charcoal);
            box(matte, 0x51_4f_47, 1.111, 5.744, 0.047, 0.427, 0.624, 0.113);
            box(metal, 0xc2_b5_9b, 1.111, 5.744, 0.112, 0.361, 0.574, 0.064);

            for (let i = 0; i < 6; i++) {
                box(metal, charcoal, 1.113, 5.539 + i * 0.081, 0.168, 0.305, 0.042, 0.067);
            }
        });
    });

    pose(-5.914, 0, 2.541, 0, () => {
        buildGardenWalls(builder, 2.691, 6.603, 5.741, cream, wallFinish.stucco);
        box(metal, 0x6a_5a_51, 0, 6.249, 0, 3.32, 0.182, 7.186, 0, 0, 0.346);

        pose(-1.346, 0, 0, PI * 0.5, () => {
            for (const y of [1.804, 4.611]) {
                for (const x of [-1.625, 1.742]) {
                    buildCountryWindow(builder, x, y, 0.049, 1.451, 1.287);
                }
            }
        });
    });

    box(metal, charcoal, 4.311, 9.543, -4.658, 0.468, 2.886, 0.462);
    box(metal, zinc, 4.311, 11.061, -4.658, 0.57, 0.118, 0.576);
};

// левый скат и торец видны над ломаной мансардой со стороны Школьного переулка
export const buildGardenWing = (builder, {w: length, l: width, height: h}) => {
    const {box, metal, matte, pose, level, drum} = builder;
    const rise = 3.642;
    buildGardenWalls(builder, width, length, h, 0xbc_b6_a7, wallFinish.stucco);

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * length * 0.5, dir > 0 ? 0 : PI, () => {
            for (const y of [1.816, 4.516, 7.286]) {
                for (const x of [-2.856, 0, 2.856]) {
                    if (dir < 0 && x === 0 && y < 3) {
                        buildCountryDoor(builder, 0, wood, charcoal);
                    } else {
                        buildCountryWindow(builder, x, y, 0.031, 1.429, 1.641, ivory);
                    }
                }
            }

            pose(
                0,
                h + 1.246,
                0.077,
                0,
                () => {
                    drum(metal, charcoal, 0, 0, 0, 0.444, 0.118, 0.454, 16);
                    drum(matte, 0x3c_3c_38, 0, 0.069, 0, 0.371, 0.086, 0.371, 16);
                },
                1,
                PI * 0.5,
            );
        });

        pose(dir * width * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-4.806, -1.774, 1.558, 4.724]) {
                for (const y of [1.804, 4.578, 7.292]) {
                    buildCountryWindow(builder, x, y, 0.026, 1.283, 1.521);
                }
            }
        });
    }

    pose(0, 0, 0, -PI * 0.5, () => {
        const span = width + 1.065;
        buildGabledRoof(builder, length + 1.345, span, h, h + rise, 0x68_5e_59, charcoal);
        const pitch = Math.atan2(rise, span * 0.5);
        const y = h + rise * 0.5;
        box(metal, charcoal, -1.146, y + 0.188, span * 0.25, 1.263, 0.188, 1.877, 0, pitch);
        box(metal, 0xa7_ae_ac, -1.146, y + 0.286, span * 0.25, 1.151, 0.089, 1.708, 0, pitch);
        box(matte, 0x79_92_9e, -1.146, y + 0.357, span * 0.25, 1.031, 0.057, 1.565, 0, pitch);
        level(235);
        drum(metal, zinc, -2.628, y + 0.523, 1.97, 0.108, 2.381, 0.108, 12);
        drum(metal, charcoal, -2.628, y + 1.747, 1.97, 0.157, 0.088, 0.157, 12);

        for (let i = 0; i < 17; i++) {
            box(
                metal,
                charcoal,
                -5.551 + i * 0.691,
                h + 0.526,
                span * 0.5 - 0.487,
                0.084,
                0.162,
                0.126,
            );
        }

        level();
    });
};

export const buildBoardShed = (builder, {id, w, l, height: h}) => {
    const red = id === 5961;
    const tint = red ? 0x88_54_44 : 0x82_73_62;
    buildGardenWalls(builder, w, l, h, tint, wallFinish.timber);

    buildGabledRoof(
        builder,
        w + 0.541,
        l + 0.483,
        h,
        h + (red ? 1.378 : 0.744),
        red ? 0x6a_56_46 : zinc,
    );

    const {box, metal, matte} = builder;
    const z = l * 0.5;
    box(matte, wood, 0, 0.996, z + 0.054, 1.474, 2.193, 0.108);
    box(metal, charcoal, 0.308, 1.039, z + 0.145, 0.614, 0.086, 0.063);
    box(metal, charcoal, -0.027, 1.038, z + 0.147, 0.056, 2.136, 0.054);

    if (!red) {
        buildCountryWindow(builder, 1.993, 1.381, z + 0.052, 0.881, 0.771, 0xb7_b9_aa);
    }
};
