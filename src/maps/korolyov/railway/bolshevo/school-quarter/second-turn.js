import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildGardenWalls,
    buildGardenStore,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildGable} from './grazhdanskaya.js';
import {secondTurn} from './second-turn-plan.js';
import {buildArchedGarage, buildSecondYard} from './second-turn-yard.js';

const {PI} = Math;

const ash = 0x77_77_79,
    brass = 0xf6_b7_6a,
    cherry = 0x83_3e_37,
    earth = 0x59_43_38,
    ivory = 0xe7_e4_d8,
    pine = 0x39_63_48,
    tile = 0xad_57_41;

const windows = (builder, positions, y, w = 1.332, h = 1.384, trim = ivory) => {
    for (const x of positions) {
        buildCountryWindow(builder, x, y, 0.048, w, h, trim);
    }
};

const windowsOnSide = (builder, x, z, a, positions, y) =>
    builder.pose(x, 0, z, a, () => windows(builder, positions, y));

const buildGardenFour = (builder, {height: h}) => {
    const {pose, box, metal} = builder;

    const roof = 0x7d_52_47,
        stone = 0xd6_c4_a4;

    // у дороги крыльцо выступает из-под поперечного ската
    pose(1.59, 0, 0, 0, () => {
        buildGardenWalls(builder, 13.811, 13.426, h, stone, wallFinish.stucco);

        buildHippedRoof(builder, 13.811, 13.426, h, {
            hip: 5.816,
            lift: 3.935,
            tint: roof,
            guards: false,
            flues: 1,
        });

        for (const s of [-1, 1]) {
            pose(0, 0, s * 6.712, s === 1 ? 0 : PI, () =>
                windows(builder, [-4.763, -1.717, 1.529, 4.647], 2.015, 1.437, 1.425, earth),
            );

            pose(6.901 * s, 0, 0, -s * PI * 0.5, () =>
                windows(
                    builder,
                    s === 1 ? [-4.488, -1.321, 1.415, 4.483] : [-4.674, -1.915],
                    2.047,
                ),
            );
        }
    });

    pose(-6.887, 0, 3.407, 0, () => {
        buildGardenWalls(builder, 3.232, 6.634, 3.716, 0xc8_98_6a, wallFinish.brick);

        pose(2.435, 0, 0, 0, () =>
            buildHippedRoof(builder, 8.086, 6.635, 3.747, {
                hip: 3.536,
                lift: 2.331,
                tint: roof,
                guards: false,
                flues: 0,
            }),
        );

        pose(-1.616, 0, 0, PI * 0.5, () => {
            buildCountryDoor(builder, -0.272, earth, roof);
            windows(builder, [-2.045, 1.721], 1.935, 1.012);
        });
    });

    for (const s of [-1, 1]) {
        pose(2.159, 0, s * 5.396, s > 0 ? 0 : PI, () => {
            box(builder.matte, stone, 0, 4.712, -0.988, 2.822, 1.931, 1.986);
            buildCountryWindow(builder, 0, 5.057, 0.029, 1.755, 1.077, earth, 3);
            buildGable(builder, 2.834, 5.646, 6.513, stone, wallFinish.stucco);

            pose(0, 0, -1.388, -PI * 0.5, () =>
                buildGabledRoof(builder, 3.182, 3.352, 5.507, 6.515, roof, earth, false),
            );
        });

        box(metal, 0x64_51_4a, 8.552, 1.938, s * 6.569, 0.112, 4.189, 0.109);
    }
};

const buildGrazhdanskaya26 = (builder, {height: h}) => {
    const {pose, box, drum, metal} = builder;
    const boards = 0x97_a5_8c;

    pose(-1.105, 0, -1.24, PI * 0.5, () => {
        buildGardenWalls(builder, 12.251, 6.95, h, boards, wallFinish.timber);
        buildGabledRoof(builder, 12.953, 7.608, h - 0.194, 6.416, ash, ivory, false);

        for (const s of [-1, 1]) {
            pose(s * 6.128, 0, 0, -s * PI * 0.5, () => {
                buildGable(builder, 6.947, h, 6.438, boards, wallFinish.timber);
                windows(builder, [0], 4.447, 1.262, 1.175);

                if (s < 0) {
                    buildCountryDoor(builder, -0.473, pine, ash);
                    windows(builder, [-2.316, 1.825], 1.895, 1.043);
                } else {
                    windows(builder, [-2.076], 1.887);
                }
            });
        }

        windowsOnSide(builder, 0, 3.473, 0, [-4.487, -1.515, 1.391, 4.532], 1.916);
    });

    pose(-2.436, 0, 6.067, 0, () => {
        buildGardenWalls(builder, 4.267, 2.476, 2.941, boards, wallFinish.timber);
        buildLeanRoof(builder, 4.267, 2.476, 2.936, 0.182, 0x8e_92_8c, pine);
        pose(0, 0, 1.244, 0, () => windows(builder, [-0.983, 1.031], 1.734, 1.258, 1.122));
    });

    pose(3.479, 0, -2.61, -PI * 0.5, () => {
        buildGardenWalls(builder, 5.554, 2.215, 2.858, 0xb4_bd_ab);
        buildLeanRoof(builder, 5.57, 2.29, 2.862, 0.203, ash, pine);
        pose(0, 0, 1.112, 0, () => windows(builder, [-1.661, 0, 1.661], 1.793, 1.112, 1.188));
    });

    // слуховое окно со светлой расстекловкой выходит на Гражданскую
    pose(1.746, 0, -0.179, -PI * 0.5, () => {
        box(builder.matte, pine, 0, 4.281, -0.862, 2.321, 1.702, 1.773);
        buildGable(builder, 2.336, 5.113, 5.895, pine, wallFinish.timber);
        buildCountryWindow(builder, 0, 4.457, 0.069, 1.598, 1.139, ivory, 3);
        box(builder.matte, ivory, 0, 4.471, 0.202, 1.619, 0.054, 0.044);

        pose(0, 0, -0.989, PI * 0.5, () =>
            buildGabledRoof(builder, 2.417, 2.765, 5.018, 5.913, ash, pine, false),
        );
    });

    windowsOnSide(builder, 2.363, 2.7, -PI * 0.5, [-1.118, 1.151], 1.964);

    for (const z of [-2.114, -0.827]) {
        drum(metal, 0xac_ae_aa, -0.556, 6.412, z, 0.135, 1.641, 0.141, 10);
        drum(metal, earth, -0.556, 7.246, z, 0.205, 0.083, 0.237, 10);
    }
};

const buildGrazhdanskaya28 = (builder, {height: h}) => {
    const {box, metal, pose} = builder;
    const light = 0xdc_bb_87;

    pose(4.267, 0, -2.241, 0, () => {
        buildGardenWalls(builder, 10.278, 9.789, h, light, wallFinish.whiteBrick);

        buildHippedRoof(builder, 10.278, 9.789, h, {
            hip: 4.586,
            lift: 3.076,
            tint: tile,
            guards: false,
            flues: 1,
        });

        pose(5.142, 0, 0, -PI * 0.5, () => {
            buildCountryDoor(builder, 0.307, earth, tile);
            windows(builder, [-2.812, 3.257], 1.998, 1.688, 1.437, earth);
            windows(builder, [-2.826, 0.168, 3.214], 4.816, 1.514, 1.302, earth);
        });

        for (const s of [-1, 1]) {
            pose(0, 0, 4.896 * s, s > 0 ? 0 : PI, () => {
                windows(builder, [-3.264, -0.36, 2.822], 1.936);
                windows(builder, [-3.264, -0.36, 2.822], 4.841);
            });
        }
    });

    pose(-5.146, 0, 0, PI * 0.5, () => {
        buildGardenWalls(builder, 14.269, 8.558, h + 0.246, 0xc7_85_58, wallFinish.brick);
        buildGabledRoof(builder, 14.957, 9.382, h + 0.038, 9.493, tile, 0x6d_46_35, false);

        for (const s of [-1, 1]) {
            pose(7.139 * s, 0, 0, -s * PI * 0.5, () => {
                buildGable(builder, 8.558, h + 0.225, 9.493, light, wallFinish.whiteBrick);
                windows(builder, [-2.661, 0, 2.661], 2.026);
                windows(builder, [-2.661, 0, 2.661], 4.921);
                windows(builder, [0], 7.311, 1.125, 1.035);
            });
        }

        windowsOnSide(builder, 0, 4.282, 0, [-5.641, -2.738, 1.205, 4.814], 2.058);
        windowsOnSide(builder, 0, 4.282, 0, [-5.641, -2.738, 1.205, 4.814], 4.936);
        windowsOnSide(builder, 4.922, -4.282, PI, [0], 2.035);
        windowsOnSide(builder, 4.922, -4.282, PI, [0], 4.916);

        for (const x of [-4.823, -2.782]) {
            box(metal, 0x56_4f_4b, x, 8.117, 2.043, 1.337, 0.148, 1.939, 0, 0.634);
            box(builder.glass, 0x70_81_84, x, 8.19, 2.124, 1.119, 0.09, 1.642, 0, 0.634);
        }
    });
};

const buildGrazhdanskaya27 = (builder, {height: h}) => {
    const {pose, box, metal} = builder;

    pose(-3.567, 0, 0, 0, () => {
        buildGardenWalls(builder, 10.647, 12.227, h, brass, wallFinish.whiteBrick);

        buildHippedRoof(builder, 10.647, 12.227, h, {
            hip: 4.497,
            lift: 3.127,
            tint: cherry,
            guards: false,
            flues: 0,
        });

        pose(-5.327, 0, 0, PI * 0.5, () => {
            buildCountryDoor(builder, -1.152, 0x75_48_36, cherry);
            windows(builder, [-4.058, 1.781, 4.456], 1.976);
            windows(builder, [-3.512, 0.368, 3.953], 4.204, 1.256, 1.113);
        });

        for (const s of [-1, 1]) {
            pose(0, 0, 6.115 * s, s > 0 ? 0 : PI, () => {
                windows(builder, [-3.649, -0.092, 3.651], 1.851);
                windows(builder, [-3.649, -0.092, 3.651], 4.193, 1.207, 1.147);
            });
        }

        windowsOnSide(builder, 5.332, -4.187, -PI * 0.5, [0], 1.977);
    });

    pose(5.352, 0, 2.028, 0, () => {
        buildGardenWalls(builder, 7.166, 8.142, h + 0.735, brass, wallFinish.whiteBrick);

        pose(-1.424, 0, 0, 0, () =>
            buildGabledRoof(builder, 10.778, 8.763, h + 0.618, 8.713, cherry, ivory, false),
        );

        pose(3.592, 0, 0, -PI * 0.5, () => {
            buildGable(builder, 8.132, h + 0.714, 8.735, brass, wallFinish.whiteBrick);

            for (const y of [2.023, 4.873]) {
                windows(builder, [1.933], y);
            }

            windows(builder, [0], 6.951, 1.133, 1.029);
        });

        for (const s of [-1, 1]) {
            pose(0, 0, s * 4.076, s > 0 ? 0 : PI, () => {
                windows(builder, [-1.956, 1.814], 1.926);
                windows(builder, [-1.956, 1.814], 4.725);
            });
        }

        box(metal, 0xcc_c6_af, -1.679, 7.197, -1.147, 0.537, 3.994, 0.782);
        box(metal, 0x54_4d_4d, -1.679, 9.211, -1.147, 0.717, 0.102, 0.893);
    });
};

const buildGrazhdanskaya27A = (builder, {w, l, height: h}) => {
    const {pose, box, metal} = builder;

    const honey = 0xff_c6_72,
        roof = 0x89_3e_3b;

    buildGardenWalls(builder, w, l, h, honey, wallFinish.whiteBrick);
    buildGabledRoof(builder, w + 0.856, l + 0.744, h - 0.183, h + 3.06, roof, ivory, false);

    for (const s of [-1, 1]) {
        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildGable(builder, l, h, h + 3.06, honey, wallFinish.whiteBrick);

            if (s < 0) {
                buildCountryDoor(builder, 0.348, earth, roof);
            }

            windows(builder, [-3.384, 3.412], 2.057, 1.747);
            windows(builder, [-3.371, 0.077, 3.431], 5.236, 1.556);
            box(metal, ivory, 0, h - 0.049, 0.039, l + 0.124, 0.135, 0.133);
        });

        pose(0, 0, l * 0.5 * s, s > 0 ? 0 : PI, () => {
            for (const y of [2.06, 5.245]) {
                windows(builder, [-4.447, -1.553, 1.617, 4.537], y, 1.428, 1.567, 0x66_46_38);
            }
        });
    }

    box(builder.brick, 0x9b_56_32, 2.923, 8.817, 0.792, 0.68, 2.954, 0.992);
    box(metal, earth, 2.923, 10.335, 0.792, 0.888, 0.14, 1.209);
};

const buildLaneGarage = (builder, {w, l, height: h}, isBrick) => {
    const tone = isBrick ? 0xa5_7a_5a : 0x84_85_82;
    const roof = isBrick ? 0x67_52_52 : 0x86_8c_92;
    buildGardenWalls(builder, l, w, h, tone, isBrick ? wallFinish.brick : wallFinish.stucco);
    buildLeanRoof(builder, l, w, h, -0.064, roof, earth);

    for (const x of [-1.359, 1.359]) {
        builder.box(
            builder.corrugated,
            isBrick ? 0x68_50_44 : 0x5c_70_69,
            x,
            1.201,
            w * 0.5 + 0.053,
            2.638,
            2.471,
            0.113,
        );

        builder.box(builder.metal, 0x38_3c_3b, x, 2.411, w * 0.5 + 0.134, 2.651, 0.105, 0.145);
    }
};

export const registerSecondTurn = (block, site, frame) => {
    block(5854, buildGardenFour, PI, 588);
    block(5855, buildGrazhdanskaya26, PI * 0.5, 522);
    block(5856, buildGrazhdanskaya28, 0, 618);

    block(
        5927,
        (builder, {w, l, height}) =>
            buildGardenStore(builder, w, l, height, 0x95_95_91, 0x8e_96_9c),
        PI,
        283,
    );

    block(5939, (builder, b) => buildLaneGarage(builder, b, false), -PI * 0.5, 344);
    block(5940, (builder, b) => buildLaneGarage(builder, b, true), -PI * 0.5, 362);
    block(6260, buildGrazhdanskaya27A, 0, 676);
    block(6341, buildGrazhdanskaya27, PI, 633);
    block(6362, buildArchedGarage, -PI * 0.5, 424);
    site(frame(...secondTurn), buildSecondYard, 461, 114);
};
