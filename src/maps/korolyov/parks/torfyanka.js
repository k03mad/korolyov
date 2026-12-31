import {buildTimberDeck} from '../../../city/furniture/boardwalk.js';
import {buildBicycle} from '../../../traffic/cyclists/bicycle.js';
import {createSiteFrame} from '../landmarks/site-frames.js';

import {court, jetty} from './torfyanka-plan.js';

// a cord strung between the two pipes sags slightly in the middle
const point = n => [4.292 * n, 2.218 + 0.159 * n * n, 0];

const buildCourt = builder => {
    const {box, metal, matte, level, ground, orb} = builder;
    const tape = 0xf6_e8_da;
    const cord = 0x44_40_36;

    for (const x of [-4.292, 4.292]) {
        box(metal, 0x7d_69_50, x, 1.103, 0, 0.099, 2.911, 0.109);
        box(matte, tape, x, 2.315, 0, 0.117, 0.161, 0.118);
    }

    for (let i = -5; i < 5; i++) {
        builder.rod(matte, cord, point(i / 5), point((i + 1) / 5), 0.012);
    }

    level(89);
    const y = ground(2.339, -4.121) + 0.111;
    orb(matte, 0xdd_b6_39, 2.339, y, -4.121, 0.111, 0.111, 0.111, 10);
    orb(matte, tape, 2.339, y, -4.121, 0.115, 0.071, 0.116, 10);
    level();
};

const buildJetty = builder => {
    const {box, matte} = builder;
    buildTimberDeck(builder, 0, 0.41, 1.673, 3.588, 0.236);

    for (const x of [-0.716, 0.716]) {
        for (const z of [-0.82, 1.975]) {
            box(matte, 0x62_4c_36, x, -0.145, z, 0.147, 0.812, 0.142);
        }
    }
};

const buildBeach = builder => {
    const {box, matte, level, pose, ground, metal, rod} = builder;
    const stripe = 0xff_f2_e0;
    level(127);

    for (const [x, z, a, col] of [
        [-31.2, 20.2, -0.311, 0x2d_a5_b4],
        [-29.8, 19.5, -0.621, 0xdb_63_42],
        [-13.9, 10.8, -1.056, 0xe5_94_28],
        [-12.7, 9.3, -1.227, 0x39_70_8c],
        [-3.6, 0.7, -0.482, 0x41_b1_aa],
        [2.5, -2.8, -0.81, 0xdd_71_67],
        [4.1, -3.6, -0.62, 0x76_92_d1],
        [9.9, -8.7, -0.899, 0xed_9b_39],
        [12.4, -9.6, -0.34, 0x7c_d8_c2],
        [14.5, -15.7, -0.235, 0xb7_4d_78],
    ]) {
        pose(x, ground(x, z) + 0.034, z, a, () => {
            box(matte, col, 0, 0, 0, 0.798, 0.035, 1.817);

            for (const h of [-0.762, -0.608, 0.608, 0.762]) {
                box(matte, stripe, 0, 0.021, h, 0.796, 0.009, 0.071);
            }
        });
    }

    level(78);

    for (const [x, z, a, col] of [
        [-25, 9.721, 0.485, 0xa6_32_2c],
        [-24.22, 9.341, 0.378, 0x1c_84_77],
        [9.176, -15.474, -1.012, 0x2a_40_5b],
    ]) {
        pose(
            x,
            ground(x, z) + 0.023,
            z,
            a,
            () => {
                buildBicycle(builder, metal, col, false, true);
                rod(metal, 0x39_3c_3e, [0, 0.228, 0.234], [-0.198, 0, 0.348], 0.014);
            },
            1,
            0,
            0.117,
        );
    }

    level();
};

export const buildTorfyanka = site => {
    site(createSiteFrame(...court), buildCourt, 262, 8);
    site(createSiteFrame(...jetty), buildJetty, 218, 4);
    site(createSiteFrame(-1720, 3694, 0), buildBeach, 179, 41);
};
