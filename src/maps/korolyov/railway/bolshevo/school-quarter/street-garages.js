import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    twoGarages,
    yellowWorkshop,
    plotFences,
    streetPosts,
    laneShed,
    pipeRack,
    lumber,
} from './street-plan.js';

const {PI} = Math;
const iron = 0x5b_57_54;
const zinc = 0x88_87_81;
const dark = 0x37_37_33;
const white = 0xd6_d2_c4;

const buildGate = (builder, w, h, tone, braces) => {
    const {box, metal, matte, level, rod} = builder;
    box(metal, iron, 0, h * 0.5, 0.044, w, h, 0.125);

    for (const dir of [-1, 1]) {
        box(matte, tone, dir * w * 0.248, h * 0.5, 0.125, w * 0.479, h - 0.084, 0.093);
        level(146);

        if (braces) {
            rod(
                metal,
                0xb5_b3_9f,
                [dir * (w * 0.5 - 0.126), h - 0.118, 0.188],
                [dir * 0.081, 0.237, 0.188],
                0.032,
            );
        }

        for (const y of [0.353, h - 0.322]) {
            box(metal, zinc, dir * (w * 0.5 - 0.049), y, 0.203, 0.057, 0.193, 0.047);
        }

        level();
    }

    box(metal, iron, -0.099, h * 0.513, 0.19, 0.17, 0.067, 0.057);
};

const buildPair = builder => {
    const {ground, box, pose, metal, matte, level} = builder;

    for (const [i, [x, z, a, w, l, h]] of twoGarages.entries()) {
        const tone = i === 0 ? 0xb6_b8_b7 : white;

        pose(x, ground(x, z), z, a, () => {
            box(matte, tone, 0, h * 0.5 - 0.133, 0, w, h + 0.266, l);

            pose(0, 0, l * 0.5, 0, () => {
                buildGate(builder, w - 0.514, h - 0.099, tone, i !== 0);

                if (i === 0) {
                    box(metal, zinc, 0.168, 1.057, 0.204, 1.17, 2.025, 0.065);
                    box(metal, 0xb2_b4_b1, 0.171, 1.043, 0.244, 1.099, 1.944, 0.058);
                    box(metal, iron, 0.532, 1.059, 0.294, 0.052, 0.213, 0.046);
                    box(metal, 0xd1_bb_59, -1.082, 1.743, 0.197, 0.169, 0.125, 0.033);
                } else {
                    box(metal, 0xba_b9_ad, -w * 0.5 + 0.072, 1.735, 0.227, 0.308, 0.503, 0.218);
                    box(matte, iron, -w * 0.5 + 0.068, 1.802, 0.352, 0.185, 0.086, 0.051);
                }
            });

            if (i === 0) {
                box(metal, tone, 0, h + 0.269, -0.135, w + 0.172, 0.652, l - 0.302);
                box(metal, zinc, 0, h + 0.299, l * 0.5 - 0.059, w + 0.226, 0.097, 0.797, 0, 0.939);
                level(155);

                for (let j = 0; j < 20; j++) {
                    const u = (j / 19 - 0.5) * w;
                    box(metal, tone, u, h + 0.335, l * 0.5 - 0.037, 0.078, 0.107, 0.809, 0, 0.936);
                }

                level();
            } else {
                pose(0, 0, 0, PI * 0.5, () =>
                    buildGabledRoof(
                        builder,
                        l + 0.557,
                        w + 0.487,
                        h - 0.042,
                        h + 0.884,
                        0x85_44_31,
                        0x78_3c_31,
                    ),
                );

                builder.skin(matte, tone, [
                    [
                        [-w * 0.5, h - 0.036, l * 0.5],
                        [w * 0.5, h - 0.036, l * 0.5],
                    ],
                    [
                        [-0.014, h + 0.845, l * 0.5],
                        [0.014, h + 0.845, l * 0.5],
                    ],
                ]);
            }
        });
    }

    const [x, z, a, w, l, h] = yellowWorkshop;

    pose(x, ground(x, z), z, a, () => {
        buildGardenWalls(builder, w, l, h, 0xd7_b2_6a, wallFinish.silicate);
        box(metal, 0x67_45_35, 0, h + 0.073, 0, w + 0.697, 0.157, l + 0.59, 0, 0.057);
        pose(0, 0, l * 0.5, 0, () => buildGate(builder, 4.611, 2.452, 0x71_52_49, false));
    });
};

const buildLane = builder => {
    const {box, metal, matte, pose, level, ground} = builder;
    const place = ([x, z, a, w, l, h], draw) => pose(x, ground(x, z), z, a, () => draw(w, l, h));

    place(laneShed, (w, l, h) => {
        box(builder.concrete, 0xa2_91_79, 0, h * 0.5 - 0.101, 0, w, h + 0.202, l);
        box(metal, 0x55_42_36, 0, h + 0.053, 0, w + 0.568, 0.181, l + 0.625, 0, 0.048);

        pose(0, 0, l * 0.5, 0, () => {
            box(matte, 0x84_6c_57, 0, 1.016, 0.031, 3.051, 2.079, 0.062);
            box(matte, 0xab_a2_85, 0, 1.02, 0.067, 2.944, 1.981, 0.035);
            level(104);

            for (const side of [-1, 1]) {
                box(metal, iron, side * 1.417, 0.976, 0.108, 0.053, 1.929, 0.055);
                box(metal, iron, side * 0.084, 0.962, 0.09, 0.092, 0.057, 0.063);
            }

            box(metal, iron, 0, 1.009, 0.111, 0.025, 1.998, 0.036);
            level();
        });
    });

    place(pipeRack, (w, l, h) => {
        for (const z of [-l * 0.433, l * 0.433]) {
            for (const x of [-w * 0.398, 0, w * 0.398]) {
                box(metal, zinc, x, h * 0.5 - 0.065, z, 0.092, h + 0.13, 0.088);
            }

            for (const y of [0.548, 1.197, 1.928, h - 0.033]) {
                box(metal, 0x48_70_85, 0, y, z, w * 0.859, 0.073, 0.098);
            }
        }

        level(135);

        for (const y of [0.721, 1.368, 2.117]) {
            for (let i = 0; i < 4; i++) {
                builder.rod(
                    metal,
                    i % 2 ? iron : zinc,
                    [-w * 0.493, y, (i - 1.5) * 0.298],
                    [w * 0.488, y, (i - 1.5) * 0.298],
                    0.129,
                );
            }
        }

        level();
    });

    place(lumber, (w, l, h) => {
        box(matte, 0xa0_76_51, 0, h * 0.5, 0, w - 0.159, h - 0.288, l - 0.133);
        level(139);

        for (let i = 0; i < 10; i++) {
            box(
                matte,
                i % 3 ? 0xc3_95_61 : 0xaa_85_5f,
                0.046 * Math.sin(i),
                0.113 + i * 0.151,
                0,
                w - 0.083,
                0.121,
                l - 0.008 * i,
            );
        }

        level();
    });
};

const buildYardPosts = builder => {
    const {box, metal, matte, level, ground} = builder;

    for (const [i, [x, z, h]] of streetPosts.entries()) {
        const y = ground(x, z);

        box(
            i === 1 ? builder.concrete : matte,
            i === 1 ? 0xaa_a7_99 : 0x73_5d_45,
            x,
            y + h * 0.5 - 0.139,
            z,
            0.239,
            h + 0.278,
            0.239,
        );

        box(metal, iron, x, y + h - 0.117, z, 0.09, 0.103, 1.064);
        level(165);

        if (i === 2) {
            box(metal, zinc, x, y + 1.931, z + 0.261, 0.406, 0.627, 0.231);
            box(metal, dark, x, y + 2.057, z + 0.392, 0.241, 0.138, 0.067);
        } else {
            builder.rod(metal, zinc, [x, y + h - 1.583, z], [x, y + h - 0.851, z + 1.005], 0.092);
            box(metal, zinc, x, y + h - 0.836, z + 1.276, 0.247, 0.098, 0.795);
            box(matte, white, x, y + h - 0.912, z + 1.306, 0.201, 0.07, 0.627);
        }

        level();

        if (i === 0) {
            continue;
        }

        const [u, v, height] = streetPosts[i - 1];

        for (const dir of [-1, 1]) {
            buildOverheadLightWire(
                builder,
                [x, y + h, z + dir * 0.453],
                [u, ground(u, v) + height, v + dir * 0.453],
                1,
                i === 1 ? 1.241 : 0.759,
            );
        }
    }
};

export const buildStreetGarages = builder => {
    const {pose, box, ground, level, metal, matte} = builder;
    buildPair(builder);
    buildLane(builder);

    for (const [tint, high, edge] of plotFences) {
        buildConstructionFence(builder, edge, {tint, high});
    }

    buildYardPosts(builder);

    // калитка в откатных воротах дома 3
    pose(53.016, ground(53.016, -28.171), -28.171, -0.074, () => {
        box(metal, 0x32_50_36, 0, 1.226, 0.152, 5.221, 2.456, 0.072);
        box(metal, 0x24_3b_2c, -1.007, 1.086, 0.218, 1.128, 2.123, 0.072);
        box(metal, 0x29_4e_32, -1.007, 1.062, 0.267, 1.057, 2.071, 0.047);
        box(metal, iron, -1.39, 1.084, 0.319, 0.163, 0.039, 0.067);
        box(metal, dark, -2.131, 1.342, 0.243, 0.405, 0.038, 0.041);
        box(metal, 0x63_73_62, -1.116, 1.517, 0.3, 0.211, 0.077, 0.042);
    });

    level(102);

    pose(-8.963, ground(-8.963, -29.507), -29.507, 0.879, () => {
        for (const [i, tone] of [
            white,
            0x44_83_97,
            0xb0_a0_50,
            0xbe_b9_9e,
            0x6a_82_92,
            white,
            0xb3_9f_54,
        ].entries()) {
            box(
                matte,
                tone,
                -1.264 + i * 0.38,
                1.584 + 0.279 * Math.sin(i * 2.477),
                0.131,
                0.159,
                0.244,
                0.021,
            );
        }
    });

    level();
};
