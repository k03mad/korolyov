import {buildPlayBorder} from '../../../../city/furniture/playground-edges.js';
import {
    buildRoundabout,
    buildSpiralSlide,
    buildStraightSlide,
} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

import {playBounds, playEdges, whaleTower, swing, roundabout} from './yard-plan.js';

const blue = 0x13_71_cb;
const red = 0xc9_36_23;
const cream = 0xc0_a6_6d;
const green = 0x21_6b_4a;
const charcoal = 0x47_41_39;
const iron = 0x71_76_7c;
const sides = [-1, 1];

const buildWhale = ({matte, orb, line}) => {
    orb(matte, blue, 0, 4.163, 0, 0.735, 0.431, 0.592, 16);
    orb(matte, blue, 0.452, 4.17, 0, 0.398, 0.326, 0.465);

    for (const s of sides) {
        orb(matte, 0xca_dc_e9, 0.588, 4.245, s * 0.429, 0.084, 0.085, 0.039);
        orb(matte, 0x24_3d_60, 0.611, 4.236, s * 0.45, 0.045, 0.047, 0.024);
        orb(matte, blue, -0.083, 4.092, s * 0.555, 0.223, 0.079, 0.181);
        orb(matte, blue, -0.784, 4.408, s * 0.155, 0.161, 0.071, 0.244, 10, -s * 0.544);
    }

    line(
        matte,
        blue,
        [
            [-0.309, 4.036, 0],
            [-0.625, 4.164, 0],
            [-0.728, 4.409, 0],
        ],
        0.251,
        0.225,
        9,
    );

    line(
        matte,
        blue,
        [
            [0.17, 4.389, 0],
            [0.148, 4.697, 0],
            [0.078, 4.791, 0],
            [-0.011, 4.823, 0],
        ],
        0.085,
        0.086,
        8,
    );

    orb(matte, blue, -0.028, 4.811, 0, 0.094, 0.047, 0.084);
};

const buildWaveSlide = ({skin, line, matte}) => {
    const rows = [];

    for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        const z = 0.679 + t * 3.22;
        const y = 1.998 - 1.812 * t + Math.sin(6 * Math.PI * t) * 0.051;

        rows.push(
            [-1, -0.84, -0.65, 0, 0.65, 0.84, 1].map(x => [x * 0.441, y + 0.192 * x ** 6, z, x, t]),
        );
    }

    skin(matte, blue, rows);

    skin(
        matte,
        blue,
        rows.map(row => row.toReversed()),
    );

    for (const i of [0, 6]) {
        line(
            matte,
            blue,
            rows.map(row => row[i].slice(0, 3)),
            0.067,
            0.072,
            6,
        );
    }
};

const buildWhaleTower = builder => {
    const {box, metal, matte, pose, rod, orb} = builder;
    box(metal, charcoal, 0, 1.941, 0, 1.442, 0.132, 1.468);
    box(metal, charcoal, 0, 1.216, -1.682, 1.444, 0.133, 1.442);
    box(matte, cream, 0, 3.669, 0, 1.748, 0.125, 1.765);
    buildWhale(builder);

    for (const s of sides) {
        for (const t of sides) {
            rod(
                metal,
                green,
                [s * 0.669, -0.117, t * 0.68],
                [s * 0.669, 3.798, t * 0.68],
                0.112,
                0.112,
                8,
            );

            rod(
                metal,
                green,
                [s * 0.669, -0.117, -1.682 + t * 0.652],
                [s * 0.669, 2.426, -1.682 + t * 0.652],
                0.11,
                0.11,
                8,
            );
        }

        box(matte, blue, s * 0.524, 2.428, 0.72, 0.264, 1.004, 0.14);
        box(matte, blue, s * 0.524, 1.766, -2.36, 0.264, 1.053, 0.147);
    }

    box(matte, blue, 0, 2.993, 0.72, 1.271, 0.224, 0.167);
    box(matte, blue, 0, 2.316, -2.36, 1.273, 0.232, 0.147);
    box(matte, red, 0.678, 2.517, 0, 0.114, 1.053, 1.252);
    orb(metal, 0x8c_97_b0, 0.748, 2.518, 0, 0.234, 0.398, 0.394, 14);
    box(matte, red, -0.672, 1.748, -1.682, 0.115, 0.863, 1.255);
    orb(matte, cream, -0.749, 1.69, -1.678, 0.132, 0.105, 0.281, 9);

    for (let i = 0; i < 4; i++) {
        box(metal, charcoal, 0, 1.282 + i * 0.186, -1.023 + 0.177 * i, 1.293, 0.129, 0.201);
    }

    for (let i = 0; i < 8; i++) {
        box(metal, charcoal, 0.825 + i * 0.284, 1.162 - 0.151 * i, -1.685, 0.308, 0.087, 0.882);
    }

    for (const s of sides) {
        const z = -1.685 + s * 0.471;

        for (let i = 0; i <= 10; i++) {
            const x = 0.742 + i * 0.22,
                y = 1.231 - i * 0.117;

            rod(metal, red, [x, y - 0.056, z], [x, y + 0.794, z], 0.029);
        }

        for (const y of [0, 0.806]) {
            rod(metal, red, [0.715, 1.235 + y, z], [2.98, 0.037 + y, z], 0.049, 0.049, 7);
        }
    }

    pose(0, 0, 0, 2.298, () => buildSpiralSlide(builder, cream));
    pose(-1.088, 0, -1.682, Math.PI * 0.5, () => buildStraightSlide(builder, blue));
    buildWaveSlide(builder);
};

const buildNestSwing = ({rod, metal, matte, line, drum}) => {
    for (const s of sides) {
        for (const t of sides) {
            rod(
                metal,
                t > 0 ? red : green,
                [s * 1.584, -0.062, t * 0.968],
                [s * 1.584, 2.284, 0],
                0.089,
                0.089,
                8,
            );

            rod(metal, iron, [s * 0.928, 2.26, 0], [s * 0.458, 0.469, t * 0.431], 0.023);
        }
    }

    const points = [];

    for (let i = 0; i <= 14; i++) {
        const angle = (i * Math.PI) / 14;
        points.push([Math.cos(angle) * 1.589, 2.284 + 0.179 * Math.sin(angle), 0]);
    }

    line(metal, green, points, 0.113, 0.113, 9);
    drum(matte, 0x33_45_4c, 0, 0.423, 0, 0.603, 0.094, 0.639, 16);
    drum(matte, 0x42_65_78, 0, 0.475, 0, 0.524, 0.034, 0.527, 16);
};

export const buildKalininaPlayground = builder => {
    mat(builder, ...playBounds, 0x69_49_45, 0.037);

    const place = ([x, z], draw) =>
        builder.pose(x, builder.ground(x, z), z, 0, () => draw(builder));

    builder.level(268);
    place(whaleTower, buildWhaleTower);
    place(swing, buildNestSwing);
    place(roundabout, p => buildRoundabout(p, red, 0x50_84_a4));
    buildPlayBorder(builder, playEdges, false);
    builder.level();
};
