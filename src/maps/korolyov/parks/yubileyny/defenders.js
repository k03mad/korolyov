import {buildMemorialFlame} from '../../landmarks/memorials/eternal-flame.js';
import {buildStoneCarving, buildStoneRelief} from '../../landmarks/memorials/stone-carvings.js';

import {flameOffset} from './pionerskaya-layout.js';
import {buildPortrait} from './portrait.js';

const red = 0x9c_5e_51;
const rose = 0xb7_83_71;
const cut = 0x9e_70_61;

const soldier = builder => {
    const {granite} = builder;

    buildStoneCarving(
        builder,
        granite,
        cut,
        [
            [0, 0.412, 0.397, 0],
            [0.151, 0.531, 0.491, -0.015],
            [0.549, 0.586, 0.513, -0.017],
            [0.863, 0.558, 0.453, -0.019],
            [1.113, 0.417, 0.414, -0.058],
            [1.276, 0.296, 0.384, -0.049],
            [1.291, 0.075, 0.126, -0.057],
        ],
        12,
        0.428,
    );

    builder.pose(
        -0.096,
        1.128,
        0.221,
        0.053,
        () => buildPortrait(builder, granite, rose, 0x81_5b_4b, 0xbe_92_81, true),
        2.389,
        0.074,
    );

    // rough folds project from the base of the portrait
    buildStoneRelief(
        builder,
        granite,
        rose,
        [
            [-0.569, 0.161],
            [-0.123, 0.203],
            [0.037, 0.376],
            [-0.024, 0.541],
            [-0.386, 0.655],
            [-0.589, 0.581],
        ],
        0.139,
        0.513,
        0.034,
    );

    buildStoneRelief(
        builder,
        granite,
        0xb1_7e_66,
        [
            [-0.042, 0.413],
            [0.153, 0.819],
            [0.324, 0.921],
            [0.526, 0.809],
            [0.594, 0.298],
            [0.396, 0.246],
        ],
        0.175,
        0.565,
        0.046,
    );

    buildStoneRelief(
        builder,
        granite,
        0x94_67_52,
        [
            [0.207, 0.182],
            [0.476, 0.318],
            [0.573, 0.674],
            [0.594, 0.141],
        ],
        0.143,
        0.586,
        0.012,
    );
};

const flowerBowl = (builder, x) => {
    const {drum, granite, rod, orb, matte} = builder;
    const pot = 0x77_51_4c;
    drum(granite, pot, x, 0.253, 1.213, 0.295, 0.168, 0.213, 14);
    drum(granite, 0x57_36_32, x, 0.479, 1.213, 0.205, 0.367, 0.454, 16);
    drum(granite, pot, x, 0.677, 1.213, 0.451, 0.084, 0.464, 16);
    drum(matte, 0x3f_30_27, x, 0.717, 1.213, 0.409, 0.046, 0.414, 15);
    builder.level(126);

    for (let i = 0; i < 17; i++) {
        const a = i * 2.381;
        const r = 0.117 + (i % 6) * 0.051;

        const p = [
            x + r * Math.cos(a),
            1.08 - r * 0.691 + 0.043 * Math.sin(i),
            1.213 + r * Math.sin(a),
        ];

        rod(matte, 0x4c_71_3a, [x, 0.687, 1.213], p, 0.041, 0.013, 5);
        orb(matte, 0x56_71_38, p[0], p[1] - 0.061, p[2], 0.109, 0.088, 0.099, 6);
        orb(matte, i % 4 ? 0xbb_38_46 : 0xf2_da_d9, ...p, 0.063, 0.071, 0.061, 6);
    }

    builder.level();
};

const loop = (i, r, h) => [
    Math.sin((i * Math.PI) / 5) * r,
    h,
    flameOffset - Math.cos((i * Math.PI) / 5) * r,
];

const edge = i => loop(i, i % 2 ? 0.516 : 1.161, i % 2 ? 0.236 : 0.252);

const star = builder => {
    const {granite, box, metal, matte, skin} = builder;
    box(granite, 0x30_2a_2b, 0, -0.021, flameOffset, 3.682, 0.239, 3.011);
    box(granite, 0x8c_4c_40, 0, 0.142, flameOffset, 2.932, 0.108, 2.613);
    const brass = 0xc5_8b_46;

    for (let i = 0; i < 10; i++) {
        const a = edge(i);
        const b = edge(i + 1);

        skin(metal, i % 2 ? brass : 0x98_60_3a, [
            [a, b],
            [loop(i, 0.142, 0.372), loop(i + 1, 0.142, 0.372)],
        ]);

        skin(metal, 0x71_50_31, [
            [
                [a[0], 0.193, a[2]],
                [b[0], 0.193, b[2]],
            ],
            [a, b],
        ]);
    }

    builder.drum(metal, 0x45_2a_17, 0, 0.359, flameOffset, 0.174, 0.039, 0.173, 20);

    builder.drum(
        builder.lamp,
        builder.light(0xff_98_2f, 1.53),
        0,
        0.387,
        flameOffset,
        0.125,
        0.021,
        0.129,
        20,
    );

    buildMemorialFlame(builder, flameOffset, 0.391);
    builder.level(98);

    for (let i = 0; i < 9; i++) {
        const x = -0.715 + 0.097 * Math.sin(i * 1.961);
        const z = flameOffset + 1.442 + 0.104 * Math.cos(i);

        const end = [
            x + 0.205 + 0.246 * Math.cos(i * 0.439),
            0.115,
            z + 0.114 + 0.235 * Math.sin(i * 0.566),
        ];

        builder.rod(matte, 0x3b_65_33, [x, 0.129, z], end, 0.009, 0.005, 5);
        builder.orb(matte, 0xb0_1a_27, ...end, 0.045, 0.045, 0.042, 6);
    }

    builder.level();
};

export const buildDefenders = builder => {
    const {box, granite, panel} = builder;
    box(granite, 0x71_43_38, 0, -0.098, 0.431, 4.782, 0.407, 3.364);
    box(granite, red, 0, 0.135, 0.431, 4.678, 0.073, 3.251);
    box(granite, red, 0, 1.397, 0, 0.876, 2.503, 0.894);
    builder.pose(0, 2.65, 0, 0, () => soldier(builder));

    for (const s of [-1, 1]) {
        flowerBowl(builder, s * 1.449);
    }

    star(builder);

    builder.level(163);
    panel(builder.letters('ЗАЩИТНИКАМ'), 0xe7_bd_90, 0, 1.764, 0.452, 0.743, 0.081);
    panel(builder.letters('ОТЕЧЕСТВА'), 0xe7_bd_90, 0, 1.655, 0.452, 0.634, 0.082);
    builder.level();
};
