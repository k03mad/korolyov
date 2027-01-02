import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';

import {buildBrickFace, buildBrickOffice} from './brickwork.js';
import {doorBay} from './migration-office-plan.js';

const sides = [-1, 1];
const iron = 0x2d_32_33;
const brick = 0xd0_b1_8e;
const zinc = 0x8c_89_81;

const buildPorch = builder => {
    const {box, metal, matte, concrete, level} = builder;
    const ground = builder.ground(doorBay, 9.102);
    const step = 0.197;

    for (let i = 0; i < 2; i++) {
        box(
            concrete,
            0x89_7d_6d,
            0,
            ground + step * (0.5 + i),
            1.139 - i * 0.16,
            3.519,
            step,
            2.169 - i * 0.326,
        );

        box(
            concrete,
            0xbb_ad_97,
            0,
            ground + step * (1 + i),
            2.207 - i * 0.32,
            3.549,
            0.037,
            0.081,
        );
    }

    box(matte, 0x48_44_41, 0, 1.517, 0.094, 1.922, 2.447, 0.122);
    box(metal, 0x32_3d_46, 0, 1.521, 0.178, 1.785, 2.364, 0.086);
    box(metal, zinc, 0.358, 1.481, 0.249, 0.044, 0.454, 0.095);
    box(metal, 0x14_29_32, 0, 1.505, 0.233, 0.021, 2.311, 0.038);
    box(metal, 0x18_35_59, 1.308, 1.898, 0.108, 0.438, 0.27, 0.112);
    box(metal, 0x91_8c_84, 1.308, 1.898, 0.166, 0.404, 0.241, 0.019);
    box(metal, 0x22_43_74, 1.308, 1.898, 0.182, 0.394, 0.231, 0.019);
    box(metal, iron, 0, 3.216, 1.091, 3.713, 0.161, 2.226, 0, 0.139);
    box(metal, 0x67_69_6a, 0, 3.318, 1.091, 3.822, 0.083, 2.309, 0, 0.139);

    for (const dir of sides) {
        const x = dir * 1.608;
        box(metal, iron, x, 1.673, 1.558, 0.117, 2.831, 0.117);
        box(metal, iron, x, 1.047, 0.823, 0.061, 0.064, 1.427);
        box(metal, iron, x, 0.663, 0.845, 0.074, 0.071, 1.428);
        level(122);

        for (let i = 0; i < 7; i++) {
            box(metal, iron, x, 0.929, 0.138 + i * 0.212, 0.051, 0.994, 0.031);
        }

        level();
    }

    level(153);

    for (let i = 0; i < 20; i++) {
        box(metal, 0x59_5b_5e, (i - 9.5) * 0.186, 3.358, 1.097, 0.044, 0.061, 2.328, 0, 0.139);
    }

    box(metal, 0xee_e7_d8, 0, 3.119, 0.671, 0.996, 0.112, 0.216);
    level();
};

// со стороны хозяйственного двора у торца поднимается наружная лестница
const buildRoofLadder = builder => {
    const {box, metal, level} = builder;

    for (const dir of sides) {
        const x = -4.716 + dir * 0.324;
        box(metal, 0x4e_34_31, x, 5.19, 0.446, 0.048, 6.771, 0.061);

        for (let j = 0; j < 3; j++) {
            box(metal, iron, x, 1.992 + j * 2.581, 0.238, 0.063, 0.071, 0.455);
        }
    }

    level(194);

    for (let i = 0; i < 21; i++) {
        box(metal, iron, -4.716, 1.977 + i * 0.321, 0.45, 0.674, 0.041, 0.039);
    }

    level();
};

export const buildMigrationOffice = (builder, b) => {
    const top = b.height - 0.484;
    const {box, metal, pose, level} = builder;

    buildBrickOffice(
        builder,
        {w: b.w, l: b.l, top, brick, skirt: 0x75_62_57},
        (span, dir, short) => {
            const front = dir === 1 && !short;
            const rear = dir === -1 && !short;

            buildBrickFace(builder, {
                w: span,
                base: 0.617,
                h: 3.214,
                top: short ? b.height : top,
                n: short ? 2 : 8,
                border: short ? 2.683 : 0,
                width: short ? 1.452 : 2.104,
                height: 1.689,
                lower: front ? 2.104 : 1.336,
                grille: 2,
                color: brick,
                door: short ? undefined : Number(front),
                seed: 0.641,
            });

            box(builder.matte, 0x76_50_4a, 0, 0.464, 0.104, span, 0.525, 0.045);
            box(metal, 0xbf_b5_a8, 0, 0.724, 0.129, span, 0.077, 0.071);

            if (front) {
                for (let i = 0; i < 6; i++) {
                    box(
                        builder.concrete,
                        0x99_93_8c,
                        2.014 + i * 1.784,
                        0.317,
                        0.123,
                        1.778,
                        0.716,
                        0.058,
                    );
                }

                pose(doorBay, 0, 0, 0, () => buildPorch(builder));
                buildCondenser(builder, 5.578, 4.114, 0.112);
            } else if (rear) {
                buildCondenser(builder, -3.747, 4.008, 0.111);
                box(metal, iron, -10.387, 1.524, 0.113, 2.377, 3.124, 0.163);
                box(metal, 0x5f_62_5e, -10.387, 1.256, 0.205, 2.268, 2.488, 0.066);
                box(metal, 0x58_41_3b, -10.399, 2.993, 0.607, 2.861, 0.113, 1.287, 0, 0.168);
                level(141);
                box(metal, 0xe5_e2_ce, -10.419, 2.724, 0.195, 0.808, 0.127, 0.234);
                level();
            } else if (dir === 1) {
                buildRoofLadder(builder);
                buildRainPipe(builder, -2.945, top, 0.172, 0.177);
            }
        },
    );
};
