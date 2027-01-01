import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryHouse,
    buildCountryWindow,
} from '../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

import {buildGardenStore, buildGardenWalls, buildLeanRoof} from './garden-houses.js';
import {shkolnyCorner} from './shkolny-plan.js';
import {buildShkolnyYards} from './shkolny-yards.js';

const {PI} = Math;
const ivory = 0xea_e6_da;
const zinc = 0x94_99_9a;
const charcoal = 0x52_4a_44;
const oak = 0x8e_64_47;
const slate = 0x8c_94_94;
const brick = 0x96_55_41;

const buildWingWindows = (builder, w, l, positions, y = 1.856) => {
    for (const dir of [-1, 1]) {
        builder.pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const z of positions) {
                buildCountryWindow(builder, z * l, y, 0.044, 1.26, 1.473, ivory);
            }
        });
    }
};

const buildFront = (builder, z, positions, door, frame = ivory) => {
    builder.pose(0, 0, z, z > 0 ? 0 : PI, () => {
        for (const x of positions) {
            buildCountryWindow(builder, x, 1.822, 0.037, 1.247, 1.446, frame);
        }

        if (door !== undefined) {
            buildCountryDoor(builder, door, charcoal, zinc);
        }
    });
};

// старый дом в глубине участка 5/2, красная крыша выходит прямо к переулку
const buildShkolnaya5 = builder => {
    const {box, pose, metal, matte} = builder;
    buildGardenWalls(builder, 13.636, 8.004, 3.874, 0xcb_bc_9e);
    buildGabledRoof(builder, 14.438, 8.947, 3.842, 6.45, 0xa9_ad_aa, 0x6a_61_52);
    buildFront(builder, 4.002, [-5.151, -2.628, 0.138, 4.94], 2.373);
    buildFront(builder, -4.002, [-4.139, -2.113]);
    buildWingWindows(builder, 13.636, 8.004, [-0.24, 0.24]);
    box(metal, charcoal, 4.146, 6.13, -1.827, 0.284, 2.104, 0.316);

    pose(-5.399, 0, -7.233, 0, () => {
        buildGardenWalls(builder, 12.528, 6.463, 3.235, 0xa2_7e_60, wallFinish.silicate);
        buildGabledRoof(builder, 13.204, 7.035, 3.191, 5.234, brick, 0x66_42_35);
        buildWingWindows(builder, 12.528, 6.463, [-0.214, 0.214], 1.671);

        pose(0, 0, -3.232, PI, () => {
            for (const x of [-4.863, -2.85]) {
                buildCountryWindow(builder, x, 1.721, 0.045, 1.152, 1.387);
            }

            box(matte, charcoal, 2.343, 1.216, 0.066, 4.317, 2.501, 0.141);

            for (const s of [-1, 1]) {
                box(metal, 0x82_93_9a, 2.343 + s * 1.024, 1.172, 0.152, 2.014, 2.381, 0.095);
                box(metal, charcoal, 2.343 + s * 0.116, 1.163, 0.23, 0.073, 0.278, 0.063);
            }
        });
    });
};

const buildShkolny1 = builder => {
    const {box, pose, metal} = builder;
    buildGardenWalls(builder, 21.617, 7.157, 3.424, 0x93_85_6a, wallFinish.timber);
    buildGabledRoof(builder, 22.435, 7.978, 3.402, 5.741, slate, 0x69_63_54);

    buildFront(
        builder,
        3.579,
        [-9.075, -6.991, -2.189, 0.186, 2.611, 6.997, 9.183],
        -4.556,
        0xc0_c6_b1,
    );

    buildFront(builder, -3.579, [-8.143, -4.152, -0.713, 2.672]);
    buildWingWindows(builder, 21.617, 7.157, [-0.196, 0.196]);
    pose(10.809, 0, 0, -PI * 0.5, () => buildCountryWindow(builder, 0, 4.137, 0.079, 1.193, 0.861));

    for (const x of [-6.839, 5.031]) {
        box(metal, 0x80_6b_5a, x, 5.313, -0.996, 0.397, 2.481, 0.388);
        box(metal, charcoal, x, 6.571, -0.996, 0.561, 0.103, 0.515);
    }

    pose(-9.255, 0, -6.755, 0, () => {
        buildGardenWalls(builder, 7.054, 6.352, 3.195, 0x83_76_60, wallFinish.timber);

        pose(0, 0, 0, PI * 0.5, () =>
            buildGabledRoof(builder, 7.143, 7.879, 3.178, 4.985, slate, charcoal),
        );

        buildFront(builder, -3.176, [-1.714, 1.631]);
        buildWingWindows(builder, 7.054, 6.352, [0.079]);
    });
};

const buildShkolny5 = builder => {
    const {pose, box, metal} = builder;
    buildGardenWalls(builder, 14.316, 10.889, 3.985, 0xbd_9d_7b, wallFinish.silicate);

    buildHippedRoof(builder, 14.316, 10.889, 4.032, {
        lift: 3.194,
        hip: 2.79,
        tint: 0xaa_79_59,
        guards: false,
        flues: 1,
    });

    buildWingWindows(builder, 14.316, 10.889, [-0.337, 0, 0.337]);
    buildFront(builder, -5.444, [-5.314, -2.841, 0.065, 2.852, 5.316]);
    buildFront(builder, 5.444, [-2.046, 0.012, 5.412]);

    for (const [x, w, l] of [
        [-5.291, 3.734, 1.748],
        [2.819, 3.11, 2.065],
    ]) {
        pose(x, 0, 5.444 + l * 0.5, 0, () => {
            buildGardenWalls(builder, w, l, 2.873, 0xc1_b4_91);
            buildLeanRoof(builder, w, l, 2.867, 0.213, 0x8e_5b_46);

            if (x < 0) {
                buildFront(builder, l * 0.5, [-0.832, 0.832]);
            } else {
                pose(0, 0, l * 0.5, 0, () => buildCountryDoor(builder, 0, oak, brick));

                for (const dir of [-1, 1]) {
                    box(metal, zinc, dir * 1.421, 1.274, l * 0.5 + 0.068, 0.092, 2.967, 0.084);
                }
            }
        });
    }
};

const buildRearHouse = builder => {
    buildGardenWalls(builder, 12.943, 7.708, 3.257, 0x94_85_72, wallFinish.timber);
    buildGabledRoof(builder, 13.769, 8.629, 3.224, 5.554, zinc, charcoal);
    buildFront(builder, -3.854, [-4.814, -2.263, 0.635, 3.849]);
    buildFront(builder, 3.854, [1.926, 4.74]);
    buildWingWindows(builder, 12.943, 7.708, [-0.218, 0.218]);

    builder.pose(-2.768, 0, 8.255, 0, () => {
        buildGardenWalls(builder, 7.407, 8.802, 3.095, 0xab_a2_8c, wallFinish.silicate);

        builder.pose(0, 0, 0, PI * 0.5, () =>
            buildGabledRoof(builder, 9.473, 8.21, 3.078, 4.891, zinc),
        );

        buildFront(builder, 4.401, [-1.597], 1.291);
        buildWingWindows(builder, 7.407, 8.802, [-0.23, 0.23]);
    });
};

const buildShkolnaya9 = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 2,
        front: [-6.186, -3.789, -1.672, 1.652, 4.08, 6.272],
        side: 2,
        door: 0,
        backDoor: true,
        axis: true,
        color: 0x90_77_56,
        tile: wallFinish.timber,
        roof: 0x67_4a_42,
        trim: 0x74_55_40,
        frame: ivory,
        rise: 2.722,
        base: 0.472,
    });
};

const buildShkolny3 = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 1,
        front: [-1.534, 1.418],
        side: 3,
        door: 1.415,
        color: 0x9a_88_72,
        roof: 0x69_64_62,
        trim: 0x56_5f_56,
        frame: ivory,
        rise: 2.215,
        base: 0.457,
        tile: wallFinish.timber,
    });
};

const buildShkolny7 = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 3,
        front: [-2.867, -0.684, 2.434],
        side: 3,
        door: -0.664,
        color: 0xb6_ad_95,
        roof: 0x76_82_87,
        trim: 0x62_54_41,
        frame: 0xd9_d3_b8,
        rise: 2.247,
        hip: 2.514,
        base: 0.539,
    });
};

const buildLaneGarage = (builder, b) => {
    const red = b.id === 5955;
    const {w, l, height} = b;
    const tint = red ? 0xb5_97_70 : 0xa8_a9_a1;
    buildGardenWalls(builder, w, l, height, tint, wallFinish.silicate);
    buildLeanRoof(builder, w, l, height, 0.117, red ? 0x9b_5f_44 : 0x7f_89_8d, tint);

    builder.pose(0, 0, l * 0.5, 0, () => {
        for (const x of [-w * 0.225, w * 0.225]) {
            const {box, metal} = builder;
            box(metal, charcoal, x, 1.182, 0.063, w * 0.411, 2.387, 0.103);

            for (const dir of [-1, 1]) {
                box(
                    metal,
                    red ? 0x78_48_37 : 0x68_7d_81,
                    x + dir * w * 0.101,
                    1.146,
                    0.146,
                    w * 0.194,
                    2.295,
                    0.079,
                );

                box(metal, charcoal, x + dir * 0.081, 1.039, 0.213, 0.057, 0.237, 0.073);
            }
        }
    });
};

export const registerShkolnyYards = (block, site, frame) => {
    const lane = frame(...shkolnyCorner);
    const house = (x, z) => frame(...lane.at(x, z), lane.a);
    site(house(102.081, 18.873), buildShkolnaya5, 557, 14);
    site(house(114.099, -11.832), buildShkolny1, 588, 17);
    site(house(69.805, -31.313), buildShkolny5, 574, 12);
    site(house(53.659, -34.945), buildRearHouse, 481, 14);
    block(5906, buildShkolnaya9, PI, 492);
    block(5909, buildShkolny7, -PI * 0.5, 491);
    block(5910, buildShkolny3, PI * 0.5, 514);
    block(5953, buildLaneGarage, 0, 401);
    block(5955, buildLaneGarage, PI, 401);

    for (const id of [5951, 5952, 5954]) {
        block(
            id,
            (builder, b) =>
                buildGardenStore(
                    builder,
                    b.w,
                    b.l,
                    b.height,
                    id === 5952 ? 0x79_6d_58 : 0x98_8b_78,
                    id === 5951 ? 0x7d_65_54 : zinc,
                ),
            0,
            412,
        );
    }

    site(lane, buildShkolnyYards, 473, 151);
};
