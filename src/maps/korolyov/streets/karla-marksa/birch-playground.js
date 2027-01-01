import {
    buildRoundabout,
    buildSpiralSlide,
    buildStraightSlide,
} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

import {
    bars,
    castle,
    gymBounds,
    ladder,
    playBounds,
    playEdges,
    rocker,
    sandpit,
    swings,
    wheel,
} from './brick-flats-plan.js';

const sides = [-1, 1];
const {PI} = Math;
const iron = 0x29_32_36;
const wood = 0xaf_72_3e;
const cream = 0xde_b4_6c;
const green = 0x29_88_59;
const blue = 0x2d_62_ac;
const yellow = 0xea_b6_33;
const red = 0xcd_39_2f;
const steel = 0xba_b8_b0;

const buildCastle = builder => {
    const {box, metal, matte, rod, pose} = builder;

    for (const z of [-2.661, -0.796, 0.796, 2.661]) {
        const middle = Math.abs(z) < 1;
        const h = middle ? 1.992 : 1.274;
        box(matte, wood, 0, h - 0.069, z, 1.235, 0.133, 1.172);

        for (const s of sides) {
            for (const t of sides) {
                box(
                    matte,
                    wood,
                    s * 0.557,
                    (h + 1.246) * 0.5,
                    z + t * 0.531,
                    0.104,
                    h + 1.527,
                    0.104,
                );

                box(metal, green, s * 0.557, 0.086, z + t * 0.531, 0.123, 0.33, 0.127);
            }

            box(matte, green, s * 0.349, h + 1.571, z, 0.905, 0.074, 1.463, 0, 0, -s * 0.628);

            if (s === 1 || z !== 0.796) {
                box(matte, middle ? green : cream, s * 0.571, h + 0.429, z, 0.07, 0.698, 1.056);
                box(metal, green, s * 0.571, h + 0.817, z, 0.085, 0.081, 1.039);

                if (!middle) {
                    for (let k = -2; k <= 2; k++) {
                        box(matte, wood, s * 0.609, h + 0.439, z + k * 0.196, 0.013, 0.686, 0.028);
                    }
                }
            }
        }

        box(matte, red, 0, h + 1.639, z - 0.531, 0.223, 0.207, 0.055);
    }

    for (const sign of sides) {
        for (let i = 0; i < 5; i++) {
            const z = sign * (1.364 + i * 0.179);
            const y = 1.992 - i * 0.161;
            box(matte, cream, 0, y - 0.06, z, 1.134, 0.115, 0.201);
        }

        for (const s of sides) {
            rod(
                metal,
                green,
                [s * 0.552, 2.818, sign * 1.299],
                [s * 0.552, 2.113, sign * 2.186],
                0.072,
            );
        }
    }

    box(matte, wood, 0, 1.924, 0, 1.126, 0.133, 0.611);
    box(matte, red, -0.999, 1.926, 0.804, 1.021, 0.133, 0.916);

    for (const s of sides) {
        box(matte, red, -1.061, 2.228, 0.814 + s * 0.437, 0.989, 0.523, 0.056);
    }

    pose(0, 0, 0.796, PI, () => buildSpiralSlide(builder, red));
    pose(0, 0, -2.661, PI * 0.5, () => buildStraightSlide(builder, blue));

    for (let i = 0; i < 6; i++) {
        box(matte, wood, 0, 1.083 - 0.176 * i, 3.346 + i * 0.261, 1.041, 0.093, 0.267);
    }

    for (const s of sides) {
        rod(metal, cream, [s * 0.531, 2.026, 3.172], [s * 0.531, 0.859, 4.729], 0.104);
    }
};

const buildNestSwing = ({box, metal, rod, drum, line}) => {
    for (const s of sides) {
        for (const t of sides) {
            rod(metal, iron, [s * 1.724, -0.183, t * 0.846], [s * 1.601, 2.568, 0], 0.089);
            rod(metal, iron, [s * 0.762, 2.572, 0], [s * 0.56, 0.524, t * 0.372], 0.029);
        }

        box(metal, iron, s * 1.594, 2.557, 0, 0.112, 0.189, 0.119);
    }

    rod(metal, red, [-1.664, 2.517, 0], [0, 2.588, 0], 0.103);
    rod(metal, red, [0, 2.588, 0], [1.664, 2.517, 0], 0.103);
    drum(metal, iron, 0, 0.483, 0, 0.637, 0.04, 0.637, 18);
    const loop = [];

    for (let i = 0; i <= 22; i++) {
        const angle = (i * PI) / 11;
        loop.push([0.647 * Math.sin(angle), 0.526, 0.647 * Math.cos(angle)]);
    }

    line(metal, blue, loop, 0.083, 0.086, 7);
};

const buildSandpit = ({box, matte, metal}) => {
    box(matte, 0xca_ae_77, 0, 0.041, 0, 2.296, 0.213, 1.994);

    for (const s of sides) {
        box(matte, blue, s * 1.144, 0.137, 0, 0.091, 0.337, 2.075);
        box(matte, red, 0, 0.132, s * 0.991, 2.287, 0.352, 0.097);
        box(metal, yellow, s * 1.136, 0.953, 0, 0.069, 2.156, 0.067);
        box(matte, blue, s * 0.606, 1.877, 0, 1.334, 0.063, 1.511, 0, 0, -s * 0.3);
    }
};

const buildBars = ({box, metal, matte, rod, drum}) => {
    const collar = 0x75_9e_37;

    for (const s of sides) {
        for (const x of [-1.638, -0.377, 1.596]) {
            drum(metal, iron, x, 1.196, s * 0.776, 0.072, 2.857, 0.072, 9);

            for (const h of [1.315, 2.352]) {
                drum(metal, collar, x, h, s * 0.776, 0.089, 0.092, 0.089, 9);
            }
        }

        box(metal, steel, -0.023, 2.337, s * 0.776, 3.257, 0.058, 0.054);
        box(metal, steel, 0.626, 1.316, s * 0.776, 1.968, 0.05, 0.053);
    }

    for (let i = 0; i < 8; i++) {
        box(metal, steel, -0.372, 0.437 + i * 0.247, 0, 0.048, 0.045, 1.587);
        box(metal, steel, -0.241 + i * 0.25, 2.34, 0, 0.048, 0.055, 1.536);
    }

    box(matte, wood, 1.498, 0.711, 2.255, 0.577, 0.069, 2.356, 0, 0.308);

    for (const s of sides) {
        const z = 2.255 + s * 0.997;
        const h = 0.68 - s * 0.318;
        drum(metal, iron, 1.498, h * 0.5 - 0.073, z, 0.077, h + 0.237, 0.077, 8);
        rod(metal, steel, [1.382, h + 0.227, z], [1.613, h + 0.227, z], 0.05);
    }
};

const buildLadder = ({box, metal}) => {
    for (const s of sides) {
        for (const t of sides) {
            box(metal, blue, s * 0.849, 0.982, t * 0.496, 0.075, 2.356, 0.075);
        }

        box(metal, steel, s * 0.851, 2.069, 0, 0.049, 0.044, 1.011);
    }

    for (let i = 0; i < 7; i++) {
        box(metal, blue, 0, 0.367 + i * 0.28, 0.485, 1.719, 0.041, 0.046);
    }

    box(metal, blue, 0, 2.056, -0.518, 1.786, 0.056, 0.055);
};

const buildRocker = ({line, metal, matte, box}) => {
    const points = Array.from({length: 44}, (_, i) => [
        0.096 * Math.cos(i * 0.716),
        i * 0.011,
        0.096 * Math.sin(i * 0.716),
    ]);

    line(metal, iron, points, 0.039, 0.037, 6);
    box(matte, blue, 0, 0.508, 0, 1.024, 0.118, 0.41);
    box(matte, blue, 0.383, 0.721, 0, 0.286, 0.397, 0.318, 0, 0, 0.231);
    box(matte, blue, -0.477, 0.641, 0, 0.101, 0.312, 0.411, 0, 0, 0.356);
    box(metal, steel, 0.227, 0.768, 0, 0.065, 0.067, 0.584);
};

const buildBorder = ({pose, box, metal, ground, rod}) => {
    playEdges((x, z, u, v) => {
        const length = Math.hypot(u - x, v - z);
        const n = Math.max(1, Math.round(length / 2.278));

        const dx = (u - x) / n,
            dz = (v - z) / n,
            w = length / n;

        for (let i = 0; i < n; i++) {
            const cx = x + (i + 0.5) * dx,
                cz = z + (i + 0.5) * dz;

            const y = ground(cx, cz);

            const roll = Math.atan(
                (ground(cx + dx * 0.5, cz + dz * 0.5) - ground(cx - dx * 0.5, cz - dz * 0.5)) / w,
            );

            pose(
                cx,
                y,
                cz,
                Math.atan2(dz, dx),
                () => {
                    for (const s of sides) {
                        box(metal, yellow, s * (w * 0.5 - 0.015), 0.257, 0, 0.041, 0.767, 0.038);
                        box(metal, yellow, 0, 0.381 + s * 0.252, 0, w, 0.033, 0.033);

                        rod(
                            metal,
                            yellow,
                            [s * w * 0.184, 0.127, 0],
                            [s * w * 0.366, 0.633, 0],
                            0.033,
                        );
                    }

                    box(metal, yellow, 0, 0.381, 0, 0.029, 0.505, 0.031);
                },
                1,
                0,
                roll,
            );
        }
    });
};

export const buildBirchPlayground = builder => {
    const {level, pose, ground} = builder;
    const at = ([x, z], draw) => pose(x, ground(x, z), z, 0, () => draw(builder));
    level(353);
    mat(builder, ...playBounds, 0x3c_50_55, 0.041);
    mat(builder, playBounds[0], playBounds[1], playBounds[2], -7.017, 0x7d_3d_39, 0.058);
    mat(builder, ...gymBounds, 0x3e_42_47, 0.041);
    at(castle, buildCastle);
    at(swings, buildNestSwing);
    at(bars, buildBars);
    level(235);
    buildBorder(builder);
    at(wheel, b => buildRoundabout(b, steel, red));
    at(sandpit, buildSandpit);
    at(ladder, buildLadder);
    at(rocker, buildRocker);
    level();
};
