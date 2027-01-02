import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildSpiralSlide, buildStraightSlide} from '../../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {buildTableTennisTable} from '../../../parks/playgrounds/outdoor-fitness.js';

import {castle, bars, playRails, tables, slide} from './playground-plan.js';

const lime = 0x94_b2_59;
const teal = 0x18_75_68;
const iron = 0x30_40_4a;
const cherry = 0xc6_37_29;
const plum = 0x9d_47_6e;
const blue = 0x21_5e_a4;
const accents = 0xe6_ac_43;
const sides = [-1, 1];

const castleRail = (builder, w) => {
    const {box, metal} = builder;

    for (const s of sides) {
        box(metal, teal, s * w * 0.5, 0.405, 0, 0.052, 0.916, 0.062);
        box(metal, teal, 0, 0.471 + s * 0.291, 0, w, 0.032, 0.033);
    }

    for (let j = 0; j < 4; j++) {
        box(metal, j % 2 ? lime : 0x8c_b5_a1, 0, 0.237 + j * 0.131, 0, w, 0.019, 0.024);
    }
};

const turret = (builder, roof) => {
    const {box, metal, matte, drum, rod} = builder;
    box(matte, 0x68_56_41, 0, 1.236, 0, 1.419, 0.127, 1.43);

    for (const s of sides) {
        for (const t of sides) {
            box(metal, lime, s * 0.65, 1.659, t * 0.653, 0.098, 3.492, 0.097);
        }

        for (let i = 0; i < 6; i++) {
            box(matte, teal, (i - 2.5) * 0.242, 3.397, s * 0.702, 0.143, 0.212, 0.077);
        }

        box(matte, teal, 0, 3.232, s * 0.698, 1.502, 0.257, 0.081);
        box(matte, teal, s * 0.698, 3.232, 0, 0.081, 0.257, 1.501);
    }

    if (roof) {
        drum(matte, 0x47_8c_87, 0, 3.67, 0, 1.059, 0.699, 0.038, 4);
        rod(metal, iron, [0, 3.874, 0], [0, 4.633, 0], 0.042);
        box(matte, cherry, 0.162, 4.486, 0, 0.344, 0.238, 0.022);
    }
};

const gallery = (builder, w, paint) => {
    const {box, metal, matte, pose, drum} = builder;
    box(matte, 0x78_65_4e, 0, 1.238, 0, w, 0.117, 1.174);

    for (const s of sides) {
        box(matte, paint, 0, 1.634, s * 0.532, w, 0.766, 0.087);

        for (let j = 0; j < 9; j++) {
            box(matte, paint, w * (j - 4) * 0.109, 2.048, s * 0.532, 0.126, 0.159, 0.079);
        }

        for (let j = -1; j < 2; j++) {
            pose(
                j * w * 0.288,
                1.665,
                s * 0.594,
                0,
                () => drum(metal, j ? accents : teal, 0, 0, 0, 0.181, 0.036, 0.181, 6),
                1,
                Math.PI * 0.5,
            );
        }
    }
};

const buildCastle = builder => {
    const {pose, metal, rod} = builder;

    for (const s of sides) {
        for (const t of sides) {
            pose(s * 2.8, 0, t * 3.1, 0, () => turret(builder, true));
        }

        pose(s * 2.8, 0, 0, Math.PI * 0.5, () => gallery(builder, 4.912, plum));
        pose(0, 0, s * 3.1, 0, () => gallery(builder, 4.329, s < 0 ? teal : blue));

        pose(s * (2.8 + 1.088), 0, s * 3.1, -s * Math.PI * 0.5, () =>
            buildStraightSlide(builder, cherry),
        );

        rod(
            metal,
            teal,
            [-3.449, 1.449, 3.11 + s * 0.476],
            [-5.735, 0.02, 3.11 + s * 0.476],
            0.093,
        );
    }

    for (let j = 0; j < 8; j++) {
        rod(
            metal,
            lime,
            [-3.518 - 0.301 * j, 1.401 - j * 0.189, 2.642],
            [-3.518 - 0.301 * j, 1.401 - j * 0.189, 3.577],
            0.066,
        );
    }

    pose(0, 0, 0, 0, () => turret(builder, false));
    pose(0, 0, 1.557, Math.PI * 0.5, () => gallery(builder, 1.89, teal));
};

const buildSlides = builder => {
    const {box, matte, metal, pose, rod, drum} = builder;
    const wood = 0x7b_56_42;

    // ступени от низкого прямого ската к настилу винтовой горки
    box(matte, wood, 0, 1.227, -0.544, 1.583, 0.106, 0.612);
    box(matte, wood, 0, 1.921, 0.52, 1.583, 0.118, 0.623);

    for (let i = 0; i < 3; i++) {
        box(matte, wood, 0, 1.402 + 0.174 * i, -0.167 + 0.156 * i, 1.453, 0.118, 0.186);
    }

    for (const s of sides) {
        for (const t of sides) {
            box(metal, lime, s * 0.788, 1.575, t * 0.791, 0.117, 3.221, 0.117);
        }

        box(matte, teal, s * 0.789, 3.165, 0, 0.116, 0.186, 1.751);
        box(matte, teal, 0, 3.165, s * 0.791, 1.751, 0.186, 0.116);
        box(matte, cherry, s * 0.593, 1.723, -0.793, 0.327, 0.814, 0.084);
        box(metal, teal, -0.809, 0.722, -0.531 + s * 0.277, 0.074, 1.632, 0.076);
        box(matte, accents, 1.366, 2.252, 0.018 + s * 0.373, 1.147, 0.551, 0.067);
    }

    for (let i = 0; i < 5; i++) {
        box(metal, accents, -0.809, 0.211 + i * 0.237, -0.531, 0.085, 0.062, 0.585);
        box(matte, accents, 0, 2.071 + i * 0.191, 0.792, 1.498, 0.144, 0.092);
    }

    for (let i = 0; i < 3; i++) {
        rod(
            metal,
            teal,
            [-0.786, 1.501 + 0.266 * i, -0.779],
            [-0.786, 2.187 + 0.266 * i, 0.794],
            0.058,
        );
    }

    drum(matte, teal, 0, 3.498, 0, 1.319, 0.631, 0.036, 8);
    box(matte, wood, 1.347, 1.924, 0.014, 1.15, 0.132, 0.781);
    buildSpiralSlide(builder, blue);
    pose(-1.088, 0, 0.13, Math.PI * 0.5, () => buildStraightSlide(builder, cherry));
};

const buildBars = builder => {
    const {drum, metal, rod} = builder;

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 1.864;
        const h = 2.511 - 0.261 * i;

        for (const s of sides) {
            drum(metal, iron, x, h * 0.5, s * 0.963, 0.079, h + 0.316, 0.079, 10);

            if (i < 3) {
                rod(
                    metal,
                    cherry,
                    [x, h - 0.364, s * 0.963],
                    [x + 1.864, h - 0.364, s * 0.963],
                    0.053,
                );
            }

            for (const y of [h - 0.365, h - 0.112]) {
                drum(metal, accents, x, y, s * 0.963, 0.096, 0.086, 0.096, 8);
            }
        }

        for (let j = 0; j < (i === 3 ? 5 : 1); j++) {
            rod(
                metal,
                cherry,
                [x, h - 0.108 - j * 0.296, -0.963],
                [x, h - 0.108 - j * 0.296, 0.963],
                0.059,
            );
        }
    }
};

export const buildCastleYard = builder => {
    mat(builder, -27.722, -78.927, -12.131, -44.278, 0x5d_ae_a1, 0.048);
    mat(builder, -27.708, -77.536, -12.159, -61.012, 0x3c_8c_a5, 0.066);
    mat(builder, -21.441, -41.963, -15.936, -36.046, 0x61_9f_70, 0.059);

    for (const rail of playRails) {
        buildFenceSections(builder, rail, 2.46, castleRail);
    }

    for (const [[x, z, a], build] of [
        [castle, buildCastle],
        [slide, buildSlides],
        [bars, buildBars],
        ...tables.map(p => [p, buildTableTennisTable]),
    ]) {
        builder.pose(x, builder.ground(x, z) + 0.041, z, a, () => build(builder));
    }
};
