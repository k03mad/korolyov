import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    deliveryBarrier,
    loadingFrame,
    stallPlanters,
    yardBox,
    yardFences,
    yardGate,
    yardPoles,
    yardShed,
} from './market-yard-plan.js';

const iron = 0x43_47_4b;
const tin = 0x9b_a2_a8;
const chalk = 0xe6_e3_d8;
const wine = 0x84_39_35;

const buildRaisedBarrier = builder => {
    const {metal, box} = builder;
    box(builder.concrete, tin, 0, 0.049, 0, 0.543, 0.18, 0.583);
    box(metal, 0xde_55_16, 0, 0.582, 0, 0.344, 1.128, 0.358);
    box(metal, iron, 0, 1.164, 0, 0.357, 0.082, 0.372);
    box(metal, chalk, -0.072, 2.994, 0.139, 0.081, 3.994, 0.107);
    box(metal, tin, -0.236, 1.041, 0.15, 0.218, 0.245, 0.254);

    for (let i = 0; i < 6; i++) {
        box(metal, 0xd4_39_2f, -0.072, 1.61 + i * 0.623, 0.139, 0.089, 0.307, 0.113);
    }
};

const buildLoadingScreen = builder => {
    const {metal, box, rod, level} = builder;

    for (const x of [-1.34, 1.34]) {
        box(metal, wine, x, 2.134, 0, 0.112, 4.349, 0.123);

        for (const y of [1.764, 2.792, 3.814]) {
            box(metal, chalk, x, y, 0, 0.128, 0.357, 0.13);
        }
    }

    box(metal, wine, 0, 4.247, 0, 2.727, 0.111, 0.121);
    box(metal, wine, 0, 1.027, 0, 2.775, 0.189, 0.138);
    box(metal, 0x68_6c_6c, 0.103, 2.195, -0.033, 1.629, 2.147, 0.116);
    box(metal, 0xb1_b4_b1, 0, 4.297, -0.392, 2.851, 0.068, 0.996, 0, -0.064);
    level(172);

    for (const x of [-1.223, -0.544, 0.137, 0.817]) {
        for (const j of [0, 1]) {
            const p = x + j * 0.132;

            rod(
                metal,
                j ? iron : chalk,
                [p - 0.058, 0.975, 0.083],
                [p + 0.052, 1.089, 0.083],
                0.112,
                0.043,
            );
        }
    }

    for (let i = 0; i < 4; i++) {
        box(metal, 0x79_58_4a, 0.821, 0.123 + i * 0.227, 1.108 - 0.257 * i, 0.894, 0.093, 0.337);
    }

    for (const x of [0.418, 1.236]) {
        rod(metal, iron, [x, 0.02, 1.251], [x, 0.921, 0.103], 0.086);
    }

    level();
};

const buildPlantTub = builder => {
    const {box, matte} = builder;

    for (let i = 0; i < 5; i++) {
        const u = 0.838 + 0.057 * i;
        box(matte, i % 2 ? 0x77_5c_41 : 0x89_6e_4d, 0, 0.082 + i * 0.122, 0, u, 0.111, u - 0.12);
    }

    box(matte, 0x43_38_30, 0, 0.631, 0, 0.917, 0.031, 0.798);

    for (let i = 0; i < 5; i++) {
        builder.orb(
            matte,
            i % 2 ? 0x5a_74_37 : 0x5d_81_31,
            0,
            0.756 + i * 0.291,
            0,
            0.438 - i * 0.076,
            0.325,
            0.384 - i * 0.067,
            8,
            i,
        );
    }
};

const buildYardGate = builder => {
    const {box, metal} = builder;
    const rust = 0x79_53_40;

    for (const s of [-1, 1]) {
        for (const x of [0.868, 4.138]) {
            box(metal, rust, s * x, 1.077, 0, 0.099, 2.166, 0.112);
        }

        for (const y of [0.167, 1.028, 1.994]) {
            box(metal, rust, 2.503 * s, y, 0, 3.301, 0.062, 0.074);
        }

        for (let i = 1; i < 17; i++) {
            box(metal, rust, s * (0.868 + 0.1924 * i), 1.122, 0, 0.023, 1.933, 0.029);
        }
    }
};

const buildToolShed = (builder, wide, deep, high, wall, roof) => {
    const {metal, box} = builder;
    box(builder.corrugated, wall, 0, high * 0.5 - 0.234, 0, wide, high + 0.467, deep);
    box(metal, roof, 0, high, 0, wide + 0.274, 0.148, deep + 0.328, 0, 0.017);
    buildShutter(builder, 0, deep * 0.5 + 0.053, wide * 0.672, 0.107, high - 0.363, tin);

    for (const x of [-1, 1]) {
        box(metal, iron, x * wide * 0.495, high * 0.493, deep * 0.5, 0.102, high, 0.096);
    }
};

export const buildMarketYard = builder => {
    const {pose, ground, level} = builder;
    const place = ([x, z, a = 0], draw) => pose(x, ground(x, z), z, a, () => draw(builder));

    for (const [tint, high, points] of yardFences) {
        buildConstructionFence(builder, points, {tint, high});
    }

    buildConstructionFence(
        builder,
        [
            [19.693, -38.996],
            [21.025, -39.037],
        ],
        {tint: 0x70_5d_4a, high: 1.886},
    );

    place(yardShed, b => buildToolShed(b, 6.167, 5.856, 3.216, 0xb8_ae_97, 0xc0_af_8c));
    place(yardBox, b => buildToolShed(b, 4.977, 3.994, 2.879, 0x7f_84_84, 0x73_7a_81));
    place(yardGate, buildYardGate);
    place(loadingFrame, buildLoadingScreen);
    place(deliveryBarrier, buildRaisedBarrier);
    level(249);

    for (const pos of stallPlanters) {
        place(pos, buildPlantTub);
    }

    level();

    for (const [i, p] of yardPoles.entries()) {
        buildCourtyardLightMast(builder, i, p);
    }

    buildOverheadLightWire(builder, 0, 1, 2, 0.981, yardPoles);
};
