import {buildStoop} from '../shopfronts/fixtures.js';

const burgundy = 0x82_2e_27;
const milk = 0xe6_e1_d7;
const charcoal = 0x29_2c_2b;

export const buildBrickPorches = (builder, b, doors, paint) => {
    const {box, metal, matte} = builder;

    for (const [index, [x, count, run]] of doors.entries()) {
        const y = builder.ground(x, b.l * 0.5 + run) + count * 0.157;
        const landing = run - 0.017 - (count - 1) * 0.326;
        const hasSideWalls = landing >= 1.2;
        buildStoop(builder, x, 0.012, 2.262, y, count, 0.157, landing, hasSideWalls && 'left');
        box(matte, milk, x, y + 1.195, 0.078, 2.626, 2.515, 0.232);
        box(metal, charcoal, x, y + 1.077, 0.205, 1.481, 2.312, 0.077);

        box(
            metal,
            paint ?? (index % 2 ? 0x2d_35_36 : 0x67_3a_2e),
            x,
            y + 1.076,
            0.267,
            1.416,
            2.148,
            0.063,
        );

        box(metal, 0xb7_ad_96, x - 0.244, y + 1.083, 0.362, 0.039, 0.384, 0.093);
        box(metal, burgundy, x, y + 2.271, 0.785, 2.936, 0.124, 1.718);
        box(metal, 0x98_52_4a, x, y + 2.346, 0.792, 2.995, 0.076, 1.771);
        box(metal, 0x49_49_45, x, y + 2.411, 1.614, 2.879, 0.13, 0.099);
        box(metal, milk, x, y + 2.626, 0.111, 1.512, 0.716, 0.058);
        box(metal, 0x3e_44_42, x, y + 2.635, 0.146, 1.399, 0.611, 0.032);

        box(
            builder.lamp,
            builder.light(0xff_ed_c4),
            x - 0.705,
            y + 2.193,
            0.663,
            0.262,
            0.074,
            0.114,
        );

        if (hasSideWalls) {
            for (const s of [-1, 1]) {
                box(matte, burgundy, x + s * 1.116, y - 0.148, 0.74, 0.196, 0.754, 1.489);

                builder.rod(
                    matte,
                    burgundy,
                    [x + s * 1.116, y + 0.097, 1.419],
                    [x + s * 1.116, y - 0.211, run + 0.078],
                    0.209,
                    0.394,
                );
            }
        }

        builder.level(127);
        box(metal, 0xb4_9b_58, x + 1.036, y + 0.694, 0.244, 0.326, 0.236, 0.07);
        box(metal, 0xc2_8b_41, x + 1.327, y + 0.117, 0.579, 0.081, 0.906, 0.084);
        box(metal, 0xc2_8b_41, x + 1.327, y + 0.537, 0.368, 0.087, 0.067, 0.51);
        box(metal, charcoal, x + 0.945, y + 1.853, 0.226, 0.275, 0.154, 0.052);
        builder.level();
    }
};
