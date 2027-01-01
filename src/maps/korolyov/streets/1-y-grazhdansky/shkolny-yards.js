import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildRailwayPlate} from '../../railway/bolshevo/school-quarter/yard-entrances.js';
import {buildOverheadLightWire} from '../kaliningradskaya/courtyard-lighting.js';

import {buildGardenStore} from './garden-houses.js';
import {buildShkolnayaMansard, buildBoardStore, buildPorch} from './shkolnaya-mansard.js';
import {buildTimberFence, buildMetalGate} from './shkolny-gates.js';
import {lanePosts} from './shkolny-plan.js';
import {
    boardStore,
    laneFences,
    lanePostsEast,
    laneSheds,
    timberHouse,
    woodPorch,
} from './shkolny-yards-plan.js';

const green = 0x31_61_50,
    iron = 0x5d_57_4c,
    rust = 0x77_4e_3d;

const buildServiceLine = builder => {
    const {box, metal, matte, ground, level} = builder;
    const top = ([x, z, h], gap) => [x, ground(x, z) + h, z + gap];

    for (const [i, [x, z, h]] of lanePostsEast.entries()) {
        const y = ground(x, z);
        const wood = i < 2;
        const w = i === 4 ? 0.106 : 0.213;

        box(
            wood ? matte : builder.concrete,
            wood ? 0x6e_56_41 : 0x9a_9c_96,
            x,
            y + h * 0.5 - 0.132,
            z,
            w,
            h + 0.264,
            w,
        );

        box(metal, iron, x, y + h - 0.081, z, w * 0.67, 0.102, 1.116);
        level(139);

        for (const gap of [-0.431, 0.431]) {
            box(metal, iron, x, y + h + 0.051, z + gap, 0.073, 0.245, 0.068);
        }

        if (i === 3) {
            for (let j = 0; j < 7; j++) {
                box(metal, iron, x + 0.128, y + 3.451 + j * 0.657, z, 0.263, 0.052, 0.054);
            }

            box(metal, iron, x + 0.245, y + 5.312, z, 0.035, 4.027, 0.034);
        }

        level();
    }

    const connect = (from, to, sag) => {
        for (const gap of [-0.431, 0.431]) {
            buildOverheadLightWire(builder, top(from, gap), top(to, gap), 1, sag);
        }
    };

    connect(lanePosts[0], lanePostsEast[0], 0.815);
    connect(lanePostsEast[0], lanePostsEast[1], 1.085);
    connect(lanePostsEast[1], lanePostsEast[2], 0.927);
    connect(lanePostsEast[2], lanePostsEast[5], 0.371);
    connect(lanePostsEast[5], lanePostsEast[6], 0.548);
    connect(lanePostsEast[5], lanePostsEast[4], 0.629);
    connect(lanePostsEast[4], lanePostsEast[3], 0.127);
    // общая линия с опорой перед зелёными воротами дома 3
    connect(lanePostsEast[3], [123.13, 49.54, 7.628], 0.838);
};

const buildWickets = builder => {
    const {pose, ground, box, metal, matte, level} = builder;
    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    const mail = (x, y, tint) => {
        box(metal, tint, x, y, 0.254, 0.266, 0.383, 0.119);
        box(metal, iron, x, y + 0.086, 0.329, 0.218, 0.048, 0.045);
        box(metal, iron, x, y + 0.191, 0.275, 0.293, 0.051, 0.172, 0, 0.197);
    };

    place(130.702, 25.521, -1.198, () => {
        buildMetalGate(builder, 1.144, 2.035, 0x68_46_39, iron, true);
        mail(-0.13, 1.213, 0x32_59_89);
    });

    place(133.48, 18.212, -1.212, () => {
        buildMetalGate(builder, 1.117, 1.987, green, rust, true);
        mail(0.773, 1.418, 0x87_77_61);
    });

    place(138.11, -0.217, -0.246, () => {
        level(139);

        for (let i = 0; i < 8; i++) {
            const h = 1.852 + 0.174 * Math.sin(((i + 0.5) * Math.PI) / 8);
            box(matte, 0x80_70_60, 0.147 * (i - 3.5), h * 0.473, 0.119, 0.133, h * 1.042, 0.059);
        }

        box(metal, iron, 0, 2.054, 0.058, 1.25, 0.042, 0.118);
        box(metal, 0x92_40_36, 0.432, 1.138, 0.197, 0.082, 0.147, 0.079);
        level();
    });

    place(148.27, -15.941, -1.254, () => {
        buildMetalGate(builder, 1.272, 2.888, green, iron, true);
        buildRailwayPlate(builder, -1.071, 2.437, 0.176, 'Школьная', '9');
        box(metal, rust, 0, 1.998, 0.469, 1.481, 0.079, 0.651, 0, 0.228);
        level(119);

        for (let i = 0; i < 10; i++) {
            box(metal, 0x91_7a_70, 0.149 * (i - 4.5), 2.041, 0.471, 0.065, 0.044, 0.651, 0, 0.228);
        }

        mail(-0.364, 1.266, iron);
        level();
    });

    place(143.457, -1.637, -1.254, () => {
        level(87);

        for (let i = 0; i < 4; i++) {
            box(matte, 0xdc_da_cb, -0.338 + i * 0.092, 1.393, 0.136, 0.054, 0.271, 0.016);
        }

        level();
    });

    place(66.576, -3.708, 0.033, () => buildMetalGate(builder, 4.189, 1.964, 0x7d_4c_42, iron));

    for (const [x, z, angle, tint] of [
        [50.464, -4.053, 0.015, 0x72_53_43],
        [73.816, -3.449, 0.037, 0x67_66_54],
        [85.374, -2.985, 0.042, 0x79_75_60],
        [110.842, -1.632, 0.07, 0x79_75_60],
    ]) {
        place(x, z, angle, () => buildMetalGate(builder, 1.145, 1.817, tint, iron, true));
    }
};

export const buildShkolnyYards = builder => {
    const {pose, ground} = builder;

    for (const [tint, high, points, isTimber] of laneFences) {
        if (isTimber) {
            buildTimberFence(builder, points, high);
        } else {
            buildConstructionFence(builder, points, {tint, high});
        }
    }

    const place = ([x, z, a, ...size], draw) =>
        pose(x, ground(x, z), z, a, () => draw(builder, ...size));

    for (const shed of laneSheds) {
        place(shed, buildGardenStore);
    }

    place(timberHouse, buildShkolnayaMansard);
    place(woodPorch, buildPorch);
    place(boardStore, buildBoardStore);
    buildServiceLine(builder);
    buildWickets(builder);
};
