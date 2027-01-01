import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {
    buildGardenWalls,
    buildGardenMansard,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {terraceColumns} from './balcony-lane-plan.js';

const {PI} = Math;
const ivory = 0xed_ea_e2;
const plaster = 0xe6_e3_da;
const timber = 0x5d_43_35;
const zinc = 0xb3_b9_be;
const iron = 0x3e_36_34;
const wood = 0x58_4d_46;

// два окна в щипце видны с Школьной над крышей гаража
export const buildShkolnaya15A = (builder, {height: h}) => {
    const {box, pose, metal, matte, level} = builder;
    const peak = h + 3.967;

    pose(1.925, 0, -3.236, 0, () => {
        buildGardenWalls(builder, 22.49, 9.093, h, 0x93_77_61, wallFinish.timber);

        pose(-3.759, 0, 0, -PI * 0.5, () => {
            buildGardenMansard(
                builder,
                9.776,
                14.971,
                h - 0.099,
                h + 2.356,
                peak - 0.053,
                timber,
                zinc,
                iron,
                wallFinish.timber,
            );
        });

        pose(-11.245, 0, 0, PI * 0.5, () => {
            for (const x of [-1.813, 1.816]) {
                buildCountryWindow(builder, x, h + 1.559, 0.046, 1.056, 1.307, ivory);
                buildCountryWindow(builder, x, 1.877, 0.06, 1.328, 1.406);
            }
        });

        pose(9.492, 0, 0, -PI * 0.5, () =>
            buildLeanRoof(builder, 9.217, 3.546, h - 0.061, 0.391, zinc, 0x9b_6d_42),
        );

        pose(11.245, 0, 0, -PI * 0.5, () => {
            for (const x of [-1.814, 1.781]) {
                buildCountryWindow(builder, x, 1.877, 0.06, 1.328, 1.406);
            }
        });

        for (const [x, s] of [
            [-5.475, 1],
            [9.004, -1],
        ]) {
            box(metal, 0x7d_82_86, x, 1.822, s * 4.89, 0.114, 3.713, 0.117);
        }
    });

    pose(0, 0, 1.311, 0, () => {
        buildCountryDoor(builder, 2.064, iron, zinc);

        for (const x of [-1.328, 5.483, 8.764, 11.507]) {
            buildCountryWindow(builder, x, 1.867, 0.061, 1.489, 1.45);
        }
    });

    pose(-8.257, 0, 7.172, 0, () => {
        buildGardenWalls(builder, 9.826, 8.389, h - 0.286, 0x88_6a_52, wallFinish.timber);

        buildGardenMansard(
            builder,
            10.447,
            8.389,
            h - 0.414,
            h + 1.397,
            h + 2.714,
            timber,
            zinc,
            iron,
            wallFinish.timber,
        );

        for (const x of [-2.167, 1.969]) {
            buildCountryWindow(builder, x, 1.728, 4.259, 1.313, 1.336);
        }
    });

    pose(-6.332, 0, 2.145, 0, () => {
        buildGardenWalls(builder, 5.976, 1.667, h - 0.276, timber, wallFinish.timber);
        box(metal, zinc, 0, h - 0.245, 0, 6.219, 0.113, 2.168, 0, 0.135);
    });

    pose(5.651, 0, -9.574, PI, () => {
        buildGardenWalls(builder, 8.027, 3.585, h, 0x9b_6d_42, wallFinish.timber);
    });

    pose(5.651, 0, -4.751, 0, () => {
        buildGardenMansard(
            builder,
            8.616,
            13.232,
            h - 0.12,
            h + 2.368,
            peak,
            timber,
            zinc,
            iron,
            wallFinish.timber,
        );

        box(matte, timber, 0, h - 0.106, 6.311, 8.593, 0.215, 0.673);

        pose(0, 0, 6.616, 0, () => {
            for (const x of [-1.572, 1.566]) {
                buildCountryWindow(builder, x, h + 1.668, 0.047, 1.042, 1.259, ivory);
            }

            level(192);

            for (let i = -8; i <= 8; i++) {
                const size = 3.884 - 0.325 * Math.abs(i);
                box(matte, 0x47_37_31, 0.435 * i, h + size * 0.5, 0.014, 0.032, size, 0.033);
            }

            level();
        });
    });

    level(236);
    box(metal, iron, -9.204, peak + 0.97, -3.236, 0.058, 3.947, 0.058);
    box(metal, iron, -9.204, peak + 2.873, -3.236, 1.752, 0.044, 0.046);

    for (let i = -3; i <= 3; i++) {
        box(metal, iron, -9.204 + 0.262 * i, peak + 2.88, -3.236, 0.032, 0.031, 1.123 - i * 0.09);
    }

    level();
};

const buildPlankRail = ({box, matte, level}, w, h, open) => {
    const base = open ? h * 0.589 : h;
    const pitch = 0.146;
    box(matte, wood, 0, base * 0.5, 0, w, base, 0.101);
    level(188);

    for (let y = 0.085; y < base; y += pitch) {
        box(matte, iron, 0, y, 0.054, w, 0.021, 0.022);
    }

    if (open) {
        const count = Math.ceil(w / 1.716);

        for (let i = 0; i <= count; i++) {
            box(
                matte,
                iron,
                (w - 0.085) * (i / count - 0.5),
                (base + h) * 0.5,
                -0.029,
                0.073,
                h - base,
                0.072,
            );
        }
    }

    level();

    if (open) {
        for (let i = 0; i < 4; i++) {
            box(matte, wood, 0, base + (i + 0.546) * (h - base) * 0.25, 0.017, w, 0.111, 0.092);
        }
    }

    box(matte, iron, 0, h + 0.011, 0, w + 0.047, 0.054, 0.142);
};

const buildRoofAccess = builder => {
    const {box, metal, pose, matte} = builder;

    pose(2.567, 0, -1.681, 0, () => {
        buildGardenWalls(builder, 3.041, 4.336, 2.562, 0xac_79_53, wallFinish.siding);
        box(metal, iron, 0, 2.594, 0, 3.435, 0.122, 4.746, 0, 0.025);
        box(matte, ivory, 0, 1.139, 2.197, 1.16, 2.288, 0.081);
        box(builder.glass, 0x4a_57_59, 0, 1.197, 2.249, 0.931, 1.939, 0.06);
    });

    for (const [x, z, h] of [
        [4.164, -6.269, 2.11],
        [0.527, -4.334, 2.438],
        [-0.655, 2.845, 1.562],
    ]) {
        box(metal, iron, x, h * 0.5, z, 0.34, h, 0.343);
        box(metal, wood, x, h, z, 0.439, 0.103, 0.461);
    }
};

const buildTerrace = (builder, w, l, h) => {
    const {box, concrete, metal, pose, level} = builder;
    const back = -l * 0.5;
    const front = 8.649;
    const side = -6.93;
    const mid = (front + back) * 0.5;
    const deck = 3.243;
    const length = front - back;

    for (const [x, z] of terraceColumns) {
        box(concrete, plaster, x, h * 0.5 - 0.098, z, 0.282, h + 0.182, 0.289);
    }

    for (const y of [deck, h]) {
        box(
            concrete,
            plaster,
            side * 0.5 - w * 0.25,
            y - 0.154,
            mid,
            w * -0.5 - side,
            0.343,
            length,
        );

        box(
            concrete,
            plaster,
            -w * 0.25 + 0.599,
            y - 0.162,
            front * 0.5 + l * 0.25,
            1.198 + w * 0.5,
            0.337,
            front - l * 0.5,
        );

        box(concrete, plaster, side, y - 0.145, mid, 0.357, 0.414, length + 0.184);
        box(concrete, plaster, (side + 1.194) * 0.5, y - 0.145, front, 1.194 - side, 0.414, 0.249);

        for (const z of [-7.633, -3.741, 0.074, 3.918, 7.662]) {
            box(
                concrete,
                plaster,
                side * 0.5 - w * 0.25,
                y - 0.231,
                z,
                -side - w * 0.5,
                0.412,
                0.218,
            );
        }
    }

    for (const [y, height, open] of [
        [deck - 0.472, 1.639, true],
        [h, 0.679, true],
    ]) {
        pose(side - 0.171, y, mid + 0.078, PI * 0.5, () =>
            buildPlankRail(builder, length + 0.192, height, open),
        );

        pose((side + 1.013) * 0.5, y, front + 0.132, 0, () =>
            buildPlankRail(builder, 1.355 - side, height, open),
        );

        for (const [x, z, angle, span] of [
            [1.184, front * 0.5 + l * 0.25 + 0.068, -PI * 0.5, front + 0.141 - l * 0.5],
            [side * 0.5 - w * 0.25 - 0.092, back, PI, -side + 0.184 - w * 0.5],
        ]) {
            pose(x, y, z, angle, () => buildPlankRail(builder, span, height, open));
        }
    }

    level(183);

    for (const z of [-5.77, 1.04]) {
        box(metal, iron, side - 0.256, 2.946, z, 0.614, 0.094, 0.088);
        box(metal, iron, side - 0.553, 3.197, z, 0.053, 0.545, 0.056);
    }

    level();
};

// торец со стороны синих ворот, узкие окна над гаражом и выход на низкую террасу
const buildGarageFace = builder => {
    const {box, metal, matte, level} = builder;
    box(matte, iron, -4.894, 1.305, 0.047, 4.118, 2.707, 0.082);

    for (let i = 0; i < 8; i++) {
        box(
            metal,
            i % 2 ? 0x75_48_34 : 0x79_4c_35,
            -4.894,
            0.163 + 0.326 * i,
            0.104,
            3.892,
            0.313,
            0.061,
        );
    }

    box(builder.glass, 0x33_3b_3d, -4.894, 1.998, 0.146, 3.788, 0.511, 0.048);

    for (const x of [-5.922, -4.743, -3.641]) {
        box(metal, timber, x, 1.998, 0.182, 0.069, 0.551, 0.046);
    }

    buildCountryWindow(builder, -1.384, 1.878, 0.052, 0.44, 1.196, ivory, 1);
    level(166);

    for (let j = 0; j < 4; j++) {
        box(metal, iron, -1.609 + j * 0.147, 1.86, 0.211, 0.024, 1.291, 0.035);
    }

    box(metal, iron, -2.14, 2.682, 0.095, 0.315, 0.157, 0.165, 0, 0.512);
    level();
    buildCountryWindow(builder, -4.896, 4.779, 0.045, 1.502, 1.619);
    buildCountryWindow(builder, -0.269, 5.193, 0.045, 1.698, 0.428, ivory, 1);
    buildCountryWindow(builder, 3.034, 5.211, 0.045, 1.035, 0.446, ivory, 1);
    box(matte, ivory, 4.326, 4.432, 0.032, 1.104, 2.248, 0.082);
    box(builder.glass, 0x4d_60_69, 4.326, 4.5, 0.098, 0.941, 1.993, 0.067);
};

export const buildShkolnaya15B = (builder, {w: l, l: w, height: h}) => {
    const {box, metal, matte, pose, concrete, drum, level} = builder;
    buildGardenWalls(builder, w, l, h, plaster, wallFinish.stucco);
    box(concrete, plaster, 0, h - 0.149, 0, w + 0.179, 0.318, l + 0.191);
    box(matte, 0x7d_8b_70, 0, h + 0.016, 0, w - 0.076, 0.041, l - 0.086);
    buildTerrace(builder, w, l, h);
    pose(0, h, 0, 0, () => buildRoofAccess(builder));

    for (const side of [-1, 1]) {
        pose(0, 0, side * l * 0.5, side === 1 ? 0 : PI, () => {
            const front = side === 1;
            const span = front ? w * 0.5 - 1.159 : w;
            pose((w - span) * 0.5, h, 0.069, 0, () => buildPlankRail(builder, span, 1.278, false));

            for (const x of front ? [-2.338, 2.883] : [-3.211, 0.027, 3.147]) {
                buildCountryWindow(builder, x, 1.809, 0.037, 1.367, 1.428);
                buildCountryWindow(builder, x, 4.829, 0.044, 1.537, 1.532);
            }

            drum(metal, iron, 1.727, 3.851, 0.243, 0.138, 7.827, 0.138, 9);
            drum(metal, ivory, 1.493, 3.212, 0.233, 0.109, 6.455, 0.109, 9);

            for (const y of [0.688, 3.274, 5.697, 7.453]) {
                box(metal, timber, 1.723, y, 0.229, 0.193, 0.055, 0.207);
            }
        });
    }

    pose(w * 0.5, 0, 0, -PI * 0.5, () => {
        buildGarageFace(builder);
        pose(0, h, 0.046, 0, () => buildPlankRail(builder, l, 1.277, false));
        box(matte, ivory, 0.737, h + 0.836, 0.121, 2.061, 0.554, 0.061);
        box(builder.glass, 0x4d_5d_5d, 0.736, h + 0.833, 0.161, 1.932, 0.415, 0.066);
    });

    pose(-w * 0.5, 0, 0, PI * 0.5, () => {
        for (const x of [-5.413, -1.238, 1.842, 5.552]) {
            buildCountryWindow(builder, x, 4.812, 0.04, 1.649, 1.716);
        }

        for (const x of [-5.282, -0.135, 6.302]) {
            buildCountryWindow(builder, x, 1.788, 0.041, 1.74, 1.708);
        }

        buildStoop(builder, 3.588, 0.013, 1.718, 0.446, 3, 0.147, 0.727);
        box(matte, ivory, 3.588, 1.54, 0.06, 1.553, 2.206, 0.114);
        box(builder.glass, 0x44_53_55, 3.588, 1.533, 0.134, 1.401, 1.992, 0.043);
        box(matte, ivory, 3.471, 1.533, 0.185, 0.092, 2.061, 0.057);
        box(matte, ivory, 3.54, 2.112, 0.185, 1.443, 0.086, 0.057);
        level(154);

        for (let i = 0; i < 6; i++) {
            box(matte, timber, 1.688, 0.306 + 0.192 * i, 0.227, 1.126, 0.165, 0.38);
        }

        level();
    });
};

export const buildLowerTerrace = (builder, w, l, h) => {
    const {box, matte, concrete, pose} = builder;
    box(concrete, plaster, 0, h - 0.173, 0, w + 0.098, 0.345, l + 0.135);
    box(matte, 0x7b_74_69, 0, h + 0.013, 0, w, 0.036, l);
    box(matte, plaster, 0.274, h * 0.5 - 0.124, -0.84, w - 0.552, h + 0.261, l - 1.717);

    for (const side of [-1, 1]) {
        pose(0, h, side * l * 0.5, side === 1 ? 0 : PI, () =>
            buildPlankRail(builder, w, 1.413, false),
        );

        pose(w * 0.5 * side, h, 0, -PI * 0.5 * side, () =>
            buildPlankRail(builder, l, 1.413, false),
        );
    }

    for (const x of [-w * 0.5 + 0.237, 0.189, w * 0.5 - 0.211]) {
        box(concrete, plaster, x, h * 0.5 - 0.097, l * 0.5 - 0.208, 0.377, h + 0.215, 0.384);
    }

    for (const x of [-1.593, 1.975]) {
        buildCountryWindow(builder, x, 1.919, l * 0.5 - 1.697, 1.834, 1.688);
    }
};
