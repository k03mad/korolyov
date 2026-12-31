import {createBronzeCastingTools} from '../../../../city/architecture/bronze-sculpture.js';
import {buildStoneCarving, buildStoneRelief} from '../../landmarks/memorials/stone-carvings.js';

import {buildPortrait} from './portrait.js';

const dark = 0x32_38_3d;
const bronze = 0x5c_63_66;
const shine = 0x84_87_86;

const jacket = (builder, m) => {
    const {rod, box, orb} = builder;
    box(m, dark, 0, 0.032, 0, 0.345, 0.079, 0.311);
    box(m, bronze, 0, 0.102, 0, 0.309, 0.114, 0.254);
    box(m, dark, 0, 0.167, 0, 0.323, 0.037, 0.281);

    buildStoneCarving(
        builder,
        m,
        bronze,
        [
            [0.179, 0.133, 0.092, 0],
            [0.257, 0.137, 0.109, 0],
            [0.284, 0.205, 0.168, 0.004],
            [0.389, 0.333, 0.205, 0.006],
            [0.495, 0.418, 0.21, -0.007],
            [0.558, 0.405, 0.196, -0.009],
            [0.626, 0.337, 0.177, -0.017],
            [0.704, 0.146, 0.114, 0],
            [0.738, 0.104, 0.108, 0],
        ],
        24,
        0.871,
    );

    buildStoneCarving(builder, m, bronze, [
        [0.681, 0.104, 0.109, 0.002],
        [0.781, 0.101, 0.097, 0.007],
        [0.873, 0.121, 0.121, 0.022],
    ]);

    buildStoneRelief(
        builder,
        m,
        dark,
        [
            [-0.039, 0.589],
            [0, 0.655],
            [0.037, 0.589],
            [0.014, 0.566],
            [0.044, 0.446],
            [0, 0.376],
            [-0.031, 0.446],
            [-0.015, 0.566],
        ],
        0.124,
        0.202,
        0.005,
    );

    for (const s of [-1, 1]) {
        buildStoneRelief(
            builder,
            m,
            shine,
            [
                [0.114, 0.695],
                [0.005, 0.643],
                [0.058, 0.571],
                [0.131, 0.633],
            ].map(([x, y]) => [x * s, y]),
            0.095,
            0.148,
            0.004,
        );

        const lapel = [
            [0, 0.316],
            [0.211, 0.573],
            [0.142, 0.594],
            [0.174, 0.629],
            [0.122, 0.681],
            [0.039, 0.489],
        ];

        buildStoneRelief(
            builder,
            m,
            bronze,
            lapel.map(([x, y]) => [x * s, y]),
            0.115,
            0.205,
            0.006,
        );

        rod(m, dark, [0, 0.318, 0.212], [s * 0.205, 0.57, 0.212], 0.006, 0.002, 5);
        rod(m, shine, [0.317 * s, 0.573, 0.117], [0.397 * s, 0.462, 0.071], 0.021, 0.009, 6);

        for (let j = 0; j < (s > 0 ? 2 : 1); j++) {
            const x = s * (0.209 + j * 0.038);
            box(m, dark, x, 0.525, 0.189, 0.031, 0.034, 0.019);
            orb(m, shine, x, 0.498, 0.194, 0.019, 0.021, 0.011, 7);
        }
    }

    box(m, shine, 0.218, 0.44, 0.173, 0.098, 0.012, 0.014, -0.056);

    builder.pose(
        0,
        0.964,
        0.041,
        -0.055,
        () => buildPortrait(builder, m, bronze, dark, shine),
        1.04,
        -0.027,
    );
};

export const buildTikhonravov = builder => {
    const {granite, box, metal, panel, level} = builder;
    const graniteTint = 0x5b_40_40;
    box(granite, 0x44_33_35, 0, -0.083, 0, 1.086, 0.452, 1.013);
    box(granite, graniteTint, 0, 1.187, 0, 0.724, 2.116, 0.693);
    box(granite, 0x65_46_46, 0, 2.26, 0, 0.731, 0.127, 0.698);
    box(granite, 0x4b_33_35, 0, 2.159, 0, 0.735, 0.084, 0.698);
    const casting = createBronzeCastingTools(builder);
    builder.pose(0, 2.324, 0, 0, () => jacket(builder, casting.metal));
    level(121);

    const inscription = builder.graphic('tikhonravov-bust', 640, 896, ctx => {
        ctx.fillStyle = '#ffdc9d';
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('ТИХОНРАВОВ', 320, 100, 535);
        ctx.fillText('Михаил', 320, 162);
        ctx.fillText('Клавдиевич', 320, 224);
        ctx.font = 'bold 34px Georgia, serif';

        [
            'Герой',
            'Социалистического Труда,',
            'лауреат Ленинской премии,',
            'заслуженный деятель',
            'науки и техники РСФСР,',
            'доктор технических наук,',
            'профессор,',
            'соратник С. П. Королёва',
        ].forEach((line, i) => ctx.fillText(line, 320, 369 + i * 54, 564));
    });

    panel(inscription, 0xff_ed_c9, 0, 1.451, 0.35, 0.581, 0.883);

    for (const s of [-1, 1]) {
        box(metal, dark, s * 1.72, 0.046, -1.521, 0.12, 0.28, 0.093);

        box(
            builder.lamp,
            builder.light(0xff_ef_d7, 0.91),
            s * 1.72,
            0.181,
            -1.497,
            0.089,
            0.02,
            0.062,
        );
    }

    level();
};

export const buildSpaceStone = builder => {
    const {panel, granite} = builder;

    buildStoneRelief(
        builder,
        granite,
        0x4a_50_58,
        [
            [-0.322, -0.084],
            [0.322, -0.084],
            [0.303, 0.378],
            [0.254, 0.488],
            [0.133, 0.562],
            [0, 0.581],
            [-0.125, 0.562],
            [-0.242, 0.496],
            [-0.296, 0.373],
        ],
        -0.139,
        0.126,
        0.027,
    );

    builder.level(72);

    const text = builder.graphic('space-foundation-stone', 512, 448, ctx => {
        ctx.fillStyle = '#eee6d4';
        ctx.textAlign = 'center';
        ctx.font = 'bold 28px Georgia,serif';
        ctx.beginPath();
        ctx.ellipse(255, 87, 68, 31, -0.48, 0, Math.PI * 2);
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#eee6d4';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(262, 81, 18, 0, 2 * Math.PI);
        ctx.fill();

        [
            'Здесь будет установлен',
            'монумент пионерам космоса',
            'и создателям ракетного',
            'щита Родины',
        ].forEach((t, i) => ctx.fillText(t, 256, 207 + i * 43, 458));
    });

    panel(text, 0xf2_ee_e4, 0, 0.267, 0.155, 0.551, 0.465);
    builder.level();
};
