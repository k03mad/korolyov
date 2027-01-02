import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {
    buildGardenStore,
    buildGardenWalls,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';

import {buildBendGates} from './bend-gates.js';
import {bendPosts, bendSheds} from './school-bend-plan.js';

const {PI} = Math;

const dark = 0x4a_39_31,
    iron = 0x5c_51_48,
    scarlet = 0x9f_43_38,
    zinc = 0x99_9f_a3;

export const buildGreenhouse = (builder, w, l, h) => {
    const {skin, rod, box, metal, matte, level} = builder;

    const edge = w * 0.5,
        end = l * 0.5,
        shade = 0x9e_ae_a3;

    const arch = (i, z) => [
        edge * Math.cos((PI * i) / 12),
        0.432 + (h - 0.432) * Math.sin((PI * i) / 12),
        z,
    ];

    box(matte, shade, 0, 0.123, 0, w, 0.636, l);
    const shell = [];

    for (let i = 0; i <= 12; i++) {
        shell.push([arch(i, -end), arch(i, end)]);
    }

    skin(matte, shade, shell);

    for (const s of [-1, 1]) {
        const z = s * end;

        skin(
            matte,
            0xaa_b8_b2,
            shell.map((_, i) => [[arch(i, z)[0], 0.428, z], arch(i, z)]),
            s > 0,
        );

        box(metal, zinc, 0, 1.093, z, 1.12, 2.106, 0.102);
        box(matte, 0x82_96_8e, 0, 1.081, z, 1.019, 1.996, 0.128);
        box(metal, zinc, 0, 1.327, z, 1.105, 0.075, 0.159);
    }

    level(142);

    for (let i = 0; i <= 9; i++) {
        const z = (i * l) / 9 - end;

        for (let j = 0; j < 12; j++) {
            rod(metal, 0xd4_d7_cd, arch(j, z), arch(j + 1, z), 0.045);
        }
    }

    level();
};

const buildBoardShed = (builder, w, l, h) => {
    const {box, pose, level, matte} = builder;
    buildGardenWalls(builder, w, l, h, 0x56_3e_34, wallFinish.timber);
    buildLeanRoof(builder, w, l, h, -0.073, 0x66_5c_4b, dark);

    pose(0, 0, -l * 0.5, PI, () => {
        for (const x of [-1.243, 1.284]) {
            box(matte, dark, x, 1.033, 0.079, 2.449, 2.084, 0.082);

            for (const y of [0.338, 1.659]) {
                box(matte, 0x6a_52_46, x, y, 0.129, 2.54, 0.157, 0.088);
            }
        }

        level(161);

        for (let i = 0; i < 18; i++) {
            box(matte, 0x58_43_36, -2.36 + i * 0.279, 0.995, 0.116, 0.038, 1.963, 0.046);
        }

        for (let i = 0; i < 10; i++) {
            box(
                matte,
                i % 3 ? 0x52_4a_39 : 0x62_63_35,
                Math.sin(i * 3.513) * 1.796,
                h + 0.098,
                -0.401 - i * 0.313,
                1.859,
                0.053,
                0.355,
                0,
                0.075,
            );

            box(
                matte,
                i % 3 ? 0x95_81_6f : 0x69_60_52,
                -3.847,
                1.281 + i * 0.097,
                -0.742,
                2.033,
                0.083,
                0.237,
                i * 0.074,
            );
        }

        for (const x of [-4.367, -3.811]) {
            box(matte, 0x87_7b_70, x, 1.483, -0.621, 0.13, 2.783, 0.109, 0, -0.331, 0.21);
        }

        level();
    });
};

const buildBendSheds = builder => {
    const {pose, box, ground, metal, matte, level} = builder;

    for (const [i, [cx, cz, r, w, l, h]] of bendSheds.entries()) {
        pose(cx, ground(cx, cz), cz, r, () => {
            switch (i) {
                case 0: {
                    buildBoardShed(builder, w, l, h);
                    break;
                }

                case 1: {
                    box(matte, 0x78_77_6c, 0, h * 0.433, 0, w, h + 0.266, l);
                    buildLeanRoof(builder, w, l, h, -0.163, zinc, iron);
                    box(matte, dark, 0, h - 0.071, -l * 0.5, w + 0.08, 0.153, 0.143);
                    level(155);

                    for (const x of [-3.155, -0.998, 1.031, 3.148]) {
                        box(metal, iron, x, h * 0.43, -l * 0.5, 0.049, h, 0.096);
                    }

                    box(metal, iron, 0, 0.322, -l * 0.5, w, 0.027, 0.059);
                    level();
                    break;
                }

                case 3: {
                    box(metal, 0x94_45_37, 0, h * 0.444, 0, w, h + 0.245, l);
                    buildLeanRoof(builder, w, l, h, 0.078, scarlet, scarlet);

                    pose(0, 0, l * 0.5, 0, () =>
                        buildMetalGate(builder, w - 0.407, h - 0.111, scarlet, 0x86_3c_31),
                    );

                    break;
                }

                case 6: {
                    buildGreenhouse(builder, w, l, h);
                    break;
                }

                case 10: {
                    buildGardenWalls(builder, w, l, h, 0xa7_34_31);
                    buildLeanRoof(builder, w, l, h, 0.155, 0x7d_81_7e);

                    for (const x of [-1.856, 1.852]) {
                        buildCountryWindow(
                            builder,
                            x,
                            1.847,
                            l * 0.5 + 0.059,
                            2.13,
                            1.226,
                            0xee_e7_d9,
                            3,
                        );
                    }

                    box(matte, 0x28_71_5c, 0, 1.333, l * 0.5 + 0.035, 1.243, 2.676, 0.098);
                    break;
                }

                default: {
                    buildGardenStore(
                        builder,
                        w,
                        l,
                        h,
                        i === 5 ? 0xc2_b7_a5 : 0x7a_66_59,
                        i === 5 ? 0xb7_bd_be : 0x77_7a_76,
                    );
                }
            }
        });
    }
};

export const buildBendYard = builder => {
    const {pose, ground, box, metal, concrete, drum, level} = builder;
    buildBendGates(builder);
    buildBendSheds(builder);

    for (const [i, [x, z]] of bendPosts.entries()) {
        pose(x, ground(x, z), z, 0, () => {
            if (i === 1) {
                drum(concrete, 0xa9_a3_97, 0, 3.797, 0, 0.109, 8.628, 0.148, 12);
            } else {
                drum(builder.matte, 0x65_4b_3a, 0, 3.846, 0, 0.093, 8.569, 0.112, 10);
                box(concrete, 0xb0_aa_a2, -0.067, 0.863, 0.12, 0.231, 2.13, 0.221);
            }

            for (const y of [6.541, 7.281, 7.734]) {
                box(metal, iron, 0, y, 0, 0.347, 0.082, 0.241);
            }

            if (i === 0) {
                box(metal, 0xe3_a2_36, 0, 1.892, 0.134, 0.21, 0.342, 0.071);

                for (const y of [2.245, 4.939]) {
                    box(metal, zinc, 0, y, 0, 0.234, 0.053, 0.232);
                }
            }
        });
    }

    for (const [u, v] of [
        [0, 1],
        [1, 2],
        [1, 3],
    ]) {
        const [x, z] = bendPosts[u],
            [a, b] = bendPosts[v];

        for (const h of [6.541, 7.734]) {
            buildOverheadLightWire(
                builder,
                [x, ground(x, z) + h, z],
                [a, ground(a, b) + h, b],
                1,
                0.784,
            );
        }
    }

    level(169);

    for (const [x, z, r] of [
        [458.853, -21.54, 0.329],
        [460.299, -20.127, 0.551],
        [459.282, -37.145, 0.333],
    ]) {
        const y = ground(x, z);
        drum(metal, 0x68_60_58, x, y + 0.017, z, r, 0.038, r, 16);
        drum(metal, 0x83_69_5b, x, y + 0.038, z, r * 0.808, 0.019, r * 0.808, 16);

        for (let i = 0; i < 6; i++) {
            box(metal, iron, x, y + 0.051, z, r * 1.471, 0.011, 0.014, (PI * i) / 6);
        }
    }

    level();
};
