import {buildPlayBorder} from '../../../../city/furniture/playground-edges.js';
import {buildSeesaw, buildStraightSlide} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';

import {playBounds, playEdges, playFrames} from './station-yard-plan.js';

const sides = [-1, 1];
const oak = 0xaa_70_38;
const white = 0xe6_e1_d3;
const iron = 0x50_51_50;
const blue = 0x78_a9_c7;
const orange = 0xd5_6c_2e;

const buildTowers = builder => {
    const {box, metal, matte, rod} = builder;
    const span = 3.399;

    for (const x of [0, span]) {
        box(matte, iron, x, 1.22, 0, 1.494, 0.102, 1.532);

        for (const s of sides) {
            for (const t of sides) {
                box(matte, oak, x + s * 0.667, 1.355, t * 0.665, 0.124, 2.822, 0.122);
                box(metal, iron, x + s * 0.667, 0.075, t * 0.665, 0.135, 0.263, 0.137);
            }

            const a = -s * 0.69;
            box(matte, white, x, 2.925, s * 0.391, 1.568, 0.083, 1.052, 0, -a);
            box(matte, orange, x, 2.968, s * 0.422, 1.353, 0.038, 0.855, 0, -a);
            box(metal, white, x, 2.163, s * 0.664, 1.272, 0.052, 0.061);

            if (x === span && s < 0) {
                continue;
            }

            box(matte, white, x, 1.716, s * 0.66, 1.247, 0.877, 0.052);
            box(matte, blue, x, 1.816, s * 0.694, 0.467, 0.417, 0.027);

            for (const j of sides) {
                box(
                    matte,
                    white,
                    x,
                    1.816,
                    s * 0.71,
                    j < 0 ? 0.435 : 0.041,
                    j < 0 ? 0.035 : 0.422,
                    0.016,
                );
            }
        }

        box(matte, blue, x, 0.526, 0.668, 1.231, 0.772, 0.049);
        box(matte, white, x, 0.519, 0.71, 0.415, 0.367, 0.043);
    }

    for (const s of sides) {
        box(matte, blue, span + s * 0.431, 1.68, -0.729, 0.082, 0.907, 0.364);
        box(matte, white, span + 0.666, 1.691, 0, 0.066, 0.813, 1.249);

        for (let j = 0; j < 7; j++) {
            box(
                metal,
                white,
                span * 0.5,
                1.262 + j * 0.137,
                s * 0.556,
                2.132,
                j === 6 ? 0.056 : 0.019,
                0.025,
            );
        }

        for (let i = 0; i < 15; i++) {
            box(metal, white, 0.723 + i * 0.139, 1.655, s * 0.553, 0.019, 0.864, 0.021);
        }

        rod(matte, oak, [-0.677, 1.19, 0.462 * s], [-2.376, 0.057, 0.462 * s], 0.105);
    }

    for (let i = 0; i < 10; i++) {
        box(
            matte,
            oak,
            0.732 + 0.213 * i,
            1.197 - 0.129 * Math.sin((i * Math.PI) / 9),
            0,
            0.193,
            0.087,
            1.037,
        );
    }

    box(matte, iron, -1.521, 0.639, 0, 2.031, 0.083, 0.891, 0, 0, 0.588);

    for (let i = 0; i < 5; i++) {
        box(matte, oak, -2.185 + 0.331 * i, 0.269 + 0.221 * i, 0, 0.077, 0.064, 0.829, 0, 0, 0.588);
    }

    builder.pose(span - 1.088, 0, 0, Math.PI * 0.5, () => buildStraightSlide(builder, blue));
};

const buildSpider = builder => {
    const {rod, metal, line, drum} = builder;

    for (let j = 0; j < 3; j++) {
        builder.pose(0, 0, 0, Math.PI * (0.5 + (j * 2) / 3), () => {
            drum(metal, iron, -0.553, 1.15, 0.312, 0.061, 2.547, 0.061, 9);
            rod(metal, white, [-0.553, 2.352, 0.312], [0.553, 2.352, 0.312], 0.063);

            for (const s of sides) {
                line(
                    metal,
                    white,
                    [
                        [s * 0.553, 2.35, 0.312],
                        [s * 0.413, 2.539, 1.13],
                        [s * 0.328, 2.58, 1.545],
                        [s * 0.287, 2.507, 1.821],
                        [s * 0.364, 2.331, 1.95],
                        [s * 0.646, 0.048, 2.246],
                    ],
                    0.052,
                    0.052,
                    7,
                );
            }

            rod(metal, iron, [-0.342, 2.569, 1.515], [0.342, 2.569, 1.515], 0.052);
            rod(metal, white, [0, 2.554, 1.515], [0, 0.452, 1.515], 0.035);
            rod(metal, white, [-0.695, 0.096, 2.241], [0.695, 0.096, 2.241], 0.052);
            drum(metal, iron, 0, 0.474, 1.515, 0.228, 0.076, 0.279, 16);
        });
    }
};

const buildCastle = builder => {
    const {box, matte} = builder;
    box(matte, 0xc3_ac_81, 0, 0.127, 0, 3.073, 0.164, 2.051);

    for (const s of sides) {
        box(matte, oak, s * 1.52, 0.185, 0, 0.129, 0.344, 2.07);
        box(matte, oak, 0, 0.185, s * 0.996, 2.939, 0.344, 0.122);
        box(matte, blue, s * 1.505, 0.622, 0, 0.063, 0.723, 1.955);
        box(matte, white, s * 1.498, 1.099, 0, 0.092, 0.271, 0.967);

        for (const t of sides) {
            const x = 1.083 * s,
                z = 0.953 * t;

            box(matte, white, x, 0.512, z, 0.841, 0.417, 0.067);
            box(matte, white, x, 1.298, z, 0.848, 0.306, 0.068);

            for (const k of sides) {
                box(matte, white, x + k * 0.311, 0.947, z, 0.209, 0.509, 0.071);
                box(matte, white, x + k * 0.339, 1.504, z, 0.17, 0.219, 0.083);
            }

            box(matte, white, x, 1.497, z, 0.157, 0.223, 0.089);
            box(matte, oak, x - 0.421 * s, 0.986, z, 0.081, 1.931, 0.084);
        }

        box(matte, blue, 0, 1.735, s * 0.958, 1.326, 0.347, 0.061);
    }
};

const buildBars = builder => {
    const {box, metal, matte, drum} = builder;

    for (const x of [-1.912, -0.533, 1.761]) {
        for (const s of sides) {
            box(matte, oak, x, 0.994, s * 0.811, 0.134, 2.172, 0.135);
            box(metal, iron, x, 2.105, s * 0.811, 0.166, 0.088, 0.166);

            if (x < -1) {
                box(metal, white, -0.074, 1.967, s * 0.813, 3.694, 0.056, 0.06);
            }
        }

        box(metal, white, x, 1.965, 0, 0.077, 0.066, 1.623);
    }

    for (let i = 0; i < 7; i++) {
        box(metal, white, -0.297 + i * 0.307, 1.958, 0, 0.052, 0.049, 1.62);
        box(metal, white, -1.913, 0.314 + 0.222 * i, 0, 0.043, 0.039, 1.633);
    }

    for (let i = 0; i < 5; i++) {
        const x = -1.372 + i * 0.693;
        drum(metal, iron, x, 0.214, 0.381 * Math.cos(i * 3), 0.038, 0.445, 0.038, 7);
        drum(matte, iron, x, 0.446, 0.381 * Math.cos(i * 3), 0.226, 0.07, 0.224, 12);
    }
};

const buildSeat = ({line, metal, box, matte}) => {
    const spring = Array.from({length: 42}, (_, i) => [
        0.12 * Math.cos(i * 0.763),
        0.015 + i * 0.012,
        0.121 * Math.sin(i * 0.763),
    ]);

    line(metal, iron, spring, 0.036, 0.034, 6);
    box(matte, iron, 0, 0.539, 0, 0.773, 0.087, 0.496);

    for (const s of sides) {
        box(matte, white, s * 0.338, 0.625, 0, 0.274, 0.07, 0.49, 0, 0, s * 0.581);
    }
};

const models = {
    towers: buildTowers,
    swings: buildWoodenSwings,
    spider: buildSpider,
    seesaw: buildSeesaw,
    castle: buildCastle,
    bars: buildBars,
    seat: buildSeat,
};

export const buildStationPlayground = builder => {
    mat(builder, ...playBounds, 0x76_5d_51, 0.038);
    mat(builder, -13.1, 2.1, 4.32, 7.23, 0x47_56_6d, 0.047);
    builder.level(236);

    for (const item of playFrames) {
        const [name, x, z] = item;
        builder.pose(x, builder.ground(x, z), z, item[6], () => models[name](builder));
    }

    buildPlayBorder(builder, playEdges);
    builder.level();
};
