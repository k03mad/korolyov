import {
    buildPairedSwings,
    buildSeesaw,
    buildTwinSlides,
    buildStraightSlide,
} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {
    buildTableTennisTable,
    buildGymnasticRingStation,
} from '../../parks/playgrounds/outdoor-fitness.js';
import {buildClimbingFrame} from '../../parks/playgrounds/playground-equipment.js';

import {buildChessboard, buildColouredMat} from './running-track.js';
import {yardEquipment} from './schoolyard-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const red = 0xd0_21_37;
const blue = 0x29_5e_a7;
const green = 0x1d_81_5a;
const yellow = 0xf6_c6_2c;
const lime = 0xb3_b2_54;

const buildCanopy = ({box, metal, matte}) => {
    const steel = 0x38_72_95;
    const wood = 0x9d_59_32;
    box(matte, 0x7b_58_3f, 0, 0.108, 0, 6.311, 0.194, 4.087);
    box(matte, wood, 0, 1.121, 1.987, 6.306, 1.905, 0.111);
    box(matte, wood, 0, 0.379, 1.596, 6.174, 0.115, 0.54);

    for (const s of sides) {
        box(matte, wood, s * 3.095, 1.121, 0, 0.107, 1.905, 4.011);

        for (const z of [-1.996, 1.996]) {
            box(metal, steel, s * 3.104, 1.178, z, 0.095, 2.489 - z * 0.131, 0.096);
            box(metal, steel, s * 1.038, 1.178, z, 0.084, 2.489 - z * 0.131, 0.088);
        }
    }

    const zinc = 0x53_7e_85;
    box(metal, zinc, 0, 2.409, 0, 6.615, 0.094, 4.531, 0, 0.127);

    for (let i = -16; i <= 16; i++) {
        box(metal, 0x6a_92_9e, i * 0.201, 2.461, 0, 0.053, 0.063, 4.562, 0, 0.127);
    }
};

const buildRopeFrame = ({rod, metal, matte}) => {
    const rope = 0xa8_48_5a;
    const metalGrey = 0x90_90_85;

    for (const s of sides) {
        const end = s * 2.087;

        for (const t of sides) {
            const top = [end, 2.702, t * 1.192];
            rod(metal, metalGrey, [end, -0.101, t * 1.192], top, 0.091);

            for (const sign of sides) {
                rod(
                    matte,
                    rope,
                    [s * (2.637 + 0.396 * sign), 0.04, t * (1.753 - 0.511 * sign)],
                    top,
                    0.028,
                );
            }
        }

        rod(metal, metalGrey, [end, 2.702, -1.192], [end, 2.702, 1.192], 0.054);

        const point = (i, j) => {
            const x = i * 0.298;
            const y = 1 - (x / 2.087) ** 2;
            return [x, 0.315 + j * 0.397 + y * (0.337 - 0.148 * j), s * 1.192];
        };

        for (let i = -7; i <= 7; i++) {
            rod(matte, rope, point(i, 0), point(i, 6), 0.024);

            if (i === 7) {
                continue;
            }

            for (let j = 0; j <= 6; j++) {
                rod(matte, rope, point(i, j), point(i + 1, j), j === 6 ? 0.036 : 0.024);
            }

            if (s > 0) {
                rod(matte, rope, point(i, 0), [i * 0.298, point(i, 0)[1], -s * 1.192], 0.029);
            }
        }
    }
};

const buildPullUps = ({rod, metal}) => {
    for (const s of sides) {
        for (let i = 0; i < 4; i++) {
            const x = -2.133 + 1.422 * i;
            const y = 2.387 - i * 0.249;
            const z = s * 0.841;
            rod(metal, 0x37_42_49, [x, -0.187, z], [x, i ? y + 0.351 : y + 0.115, z], 0.112);

            if (i === 3) {
                continue;
            }

            rod(metal, red, [x, y, z], [x + 1.422, y, z], 0.055);
        }
    }
};

const buildArches = ({rod, metal, line}) => {
    for (let i = 0; i <= 4; i++) {
        const x = (i - 2) * 1.193;
        const y = 1.733 - 0.196 * Math.abs(i - 2);

        for (const s of sides) {
            const z = s * 0.628;
            rod(metal, lime, [x, -0.123, z], [x, y, z], 0.103);

            if (i === 4) {
                continue;
            }

            rod(metal, blue, [x, 1.198, z], [x + 1.193, 1.198, z], 0.048);

            if (s < 0) {
                continue;
            }

            for (let j = 0; j < 4; j++) {
                const u = x + j * 0.298;
                rod(metal, j % 2 ? green : yellow, [u, 1.198, -z], [u, 1.198, z], 0.051);
            }
        }

        const points = Array.from({length: 15}, (_, j) => {
            const a = (j * PI) / 14;
            return [x, y + 0.567 * Math.sin(a), 0.628 * Math.cos(a)];
        });

        line(metal, red, points, 0.112, 0.129);
    }
};

const buildJuniorBars = builder => {
    const {box, metal, line, rod, matte} = builder;

    for (const x of [-1.269, 0.021, 1.36]) {
        for (const s of sides) {
            box(metal, lime, x, 1.013, s * 0.774, 0.108, 2.318, 0.109);
        }

        rod(metal, blue, [x, 2.1, -0.774], [x, 2.1, 0.774], 0.073);
    }

    for (const s of sides) {
        const z = s * 0.774;
        rod(metal, green, [-1.269, 2.1, z], [1.36, 2.1, z], 0.089);

        for (let j = 0; j < 6; j++) {
            const y = 0.365 + j * 0.287;
            rod(metal, blue, [0.021, y, z], [1.36, y, z], 0.046);
        }
    }

    box(matte, yellow, -0.624, 0.981, 0.788, 1.175, 1.633, 0.102);

    for (let i = 0; i < 6; i++) {
        for (const s of sides) {
            builder.orb(
                matte,
                i % 2 ? blue : red,
                -0.624 + s * 0.32 + 0.062 * Math.cos(i),
                0.318 + i * 0.267,
                0.852,
                0.083,
                0.051,
                0.056,
                6,
            );
        }
    }

    for (let i = 0; i < 8; i++) {
        const x = i * 0.334 - 1.11;
        rod(metal, blue, [x, 2.1, -0.774], [x, 2.1, 0.774], 0.055);
    }

    const spiral = Array.from({length: 58}, (_, i) => {
        const a = (i / 57) * PI * 7;
        return [-1.726 + 0.432 * Math.cos(a), 0.119 + (1.971 * i) / 57, 0.432 * Math.sin(a)];
    });

    line(metal, green, spiral, 0.049, 0.049, 6);
    rod(metal, green, spiral.at(-1), [-1.269, 2.1, 0], 0.061);
    rod(metal, green, spiral[0], [-1.299, -0.118, 0], 0.052);
};

const buildSmallSlide = builder => {
    const {box, metal, matte, drum, rod} = builder;
    box(matte, 0x7b_4a_33, 0, 1.228, -0.694, 1.352, 0.126, 1.363);

    for (const s of sides) {
        for (const t of sides) {
            box(metal, lime, s * 0.581, 1.272, -0.694 + t * 0.566, 0.1, 2.783, 0.101);
        }

        rod(metal, red, [s * 0.599, 0.112, -2.588], [s * 0.599, 1.352, -1.321], 0.131);
        rod(metal, green, [s * 0.599, 0.788, -2.588], [s * 0.599, 2.028, -1.321], 0.086);
        box(matte, green, s * 0.599, 1.659, -0.694, 0.088, 0.621, 1.147);
    }

    for (let i = 0; i < 6; i++) {
        box(matte, yellow, 0, 0.148 + i * 0.198, -2.537 + i * 0.219, 1.215, 0.103, 0.257);
    }

    drum(matte, red, 0, 2.941, -0.694, 1.107, 0.688, 0.073, 8);
    drum(matte, yellow, 0, 2.612, -0.694, 1.152, 0.107, 1.147, 8);
    drum(metal, yellow, 0, 3.349, -0.694, 0.075, 0.237, 0.092, 8);
    builder.pose(1.088, 0, -0.694, -PI * 0.5, () => buildStraightSlide(builder, red));
};

const equipment = {
    net: buildRopeFrame,
    table: buildTableTennisTable,
    bars: buildGymnasticRingStation,
    rings: buildGymnasticRingStation,
    climber: builder => buildClimbingFrame(builder, 2),
    pullups: buildPullUps,
    arches: buildArches,
    juniorBars: buildJuniorBars,
    seesaw: buildSeesaw,
    shelter: buildCanopy,
    swings: builder => buildPairedSwings(builder, false),
    slide: buildSmallSlide,
    twin: builder =>
        buildTwinSlides(builder, {
            roof: 0x42_ba_ae,
            trim: 0x99_c4_49,
            left: red,
            right: 0x7d_4c_9f,
            hasWeatherGame: false,
        }),
};

export const buildPlayEquipment = (builder, type, x, z, a, height = 0.053) => {
    const scale = type === 'climber' ? 0.68 : 1;
    builder.pose(x, builder.ground(x, z) + height, z, a, () => equipment[type](builder), scale);
};

export const buildPlayground = builder => {
    const sky = 0x69_90_c3;
    const beige = 0xe7_db_bf;
    const pink = 0xd8_a8_a4;
    const emerald = 0x56_91_71;
    buildColouredMat(builder, 55.142, 55.419, 77.061, 68.631, [sky, beige, emerald], 1.731);
    mat(builder, 77.061, 55.419, 89.927, 67.712, emerald, 0.054);
    buildColouredMat(builder, 89.927, 55.419, 126.411, 67.712, [sky, pink], 2.362);
    buildChessboard(builder, 74.241, 65.585);
    buildChessboard(builder, 107.021, 60.334);
    buildColouredMat(builder, 94.132, -0.733, 123.441, 21.381, [pink, beige, emerald], 1.148);
    builder.level(235);

    for (const [type, x, z, a] of yardEquipment) {
        buildPlayEquipment(builder, type, x, z, a);
    }

    builder.level();
};
