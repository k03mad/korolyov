import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildRailwayPlate, buildYardEntrance} from './yard-entrances.js';
import {logSteps} from './yard-plan.js';

const {PI} = Math;
const ivory = 0xe6_e1_d4;
const timber = 0x59_4a_40;
const shadow = 0x41_2f_29;
const grey = 0x97_96_88;
const zinc = 0x85_88_89;
const rose = 0x90_49_48;

const buildLogWall = (builder, width, h) => {
    const {box, matte, level} = builder;
    const tones = [0x67_56_4a, 0x64_53_46, 0x5b_4c_42, 0x5f_50_45, 0x53_46_3d];
    level(219);

    for (let i = 0; i < 36; i++) {
        const step = (h - 0.408) / 36;
        const y = 0.393 + (i + 0.5) * step;
        box(matte, tones[i % tones.length], 0, y, 0.042, width + 0.043, step - 0.019, 0.095);
        box(matte, 0x46_3c_36, 0, y - step * 0.398, 0.045, width, 0.027, 0.106);
    }

    for (const dir of [-1, 1]) {
        box(matte, shadow, dir * (width * 0.5 - 0.081), h * 0.518, 0.092, 0.189, h - 0.241, 0.15);
    }

    level();
};

const buildOldFrame = (builder, x, y, w, n = 2, blue = false) => {
    const {box, matte, level} = builder;
    const frame = blue ? 0x4e_68_73 : 0xba_b9_ad;
    buildCountryWindow(builder, x, y, 0.112, w, 1.658, frame, n);
    level(156);

    for (const u of [-1, 1]) {
        box(
            matte,
            frame,
            x + u * (w * 0.5 + 0.106),
            y - 0.07,
            0.259,
            0.085,
            1.961,
            0.043,
            0,
            0,
            0.017 * u,
        );
    }

    box(matte, grey, x, y - 0.409, 0.249, w, 0.034, 0.033);

    if (blue) {
        for (let i = -3; i <= 3; i++) {
            box(builder.metal, 0x56_4f_46, x + i * 0.144, y, 0.288, 0.024, 1.665, 0.026);
        }
    }

    level();
};

const buildPorchBalcony = (builder, x) => {
    const {box, metal, matte, rod, level, pose} = builder;

    pose(x, 0, 0, 0, () => {
        box(matte, rose, 0, 5.042, 0.717, 3.535, 2.526, 1.354);
        box(metal, 0x69_43_39, 0, 3.77, 0.702, 3.622, 0.149, 1.448);
        box(metal, 0x5e_55_50, 0, 6.434, 0.727, 3.868, 0.118, 1.604, 0, 0.137);
        buildCountryWindow(builder, 0, 5.383, 1.395, 2.973, 1.432, 0xc3_b9_ab, 4);

        for (const s of [-1, 1]) {
            rod(metal, shadow, [s * 1.243, 2.736, 0.058], [s * 1.243, 3.712, 1.247], 0.092);

            pose(s * 1.778, 0, 0.769, -s * PI * 0.5, () =>
                buildCountryWindow(builder, 0, 5.387, 0.005, 0.903, 1.435, 0xb7_b5_ab),
            );
        }

        level(143);

        for (let i = 0; i < 5; i++) {
            box(matte, 0x77_39_38, 0, 3.941 + i * 0.136, 1.407, 3.52, 0.033, 0.029);
        }

        level();
    });
};

// старые рамы на верхнем этаже сохранились над тремя новыми окнами у таблички
const buildStreetWall = (builder, w, h) => {
    const {box, metal, matte, level, rod} = builder;
    const west = -w * 0.5;
    buildLogWall(builder, w, h);

    const windows = [
        1.983, 4.717, 7.435, 9.782, 12.37, 16.193, 19.254, 22.096, 25.39, 28.42, 31.152, 33.892,
    ];

    for (const [i, d] of windows.entries()) {
        const x = west + d;
        const full = i < 2;

        if (i !== 4) {
            buildOldFrame(builder, x, 5.23, full ? 1.455 : 1.034, full ? 3 : 2);
        }

        if (i < 3 || i === 8) {
            buildCountryWindow(builder, x, 1.809, 0.116, 1.465, 1.511, ivory);
        } else {
            buildOldFrame(builder, x, 1.823, 1.06, 2, i === 3);
        }
    }

    buildPorchBalcony(builder, west + 12.37);
    buildRailwayPlate(builder, west + 3.356, 2.381, 0.197, 'Школьная', '4');

    for (const d of [8.662, 17.812, 26.247]) {
        const x = west + d;
        box(matte, 0x3f_35_30, x, h * 0.5, 0.162, 0.156, h, 0.125);
    }

    level(163);
    box(metal, 0x59_45_3e, west + 2.285, 4.05, 0.28, 1.034, 0.793, 0.221);
    box(matte, grey, west + 2.268, 3.631, 0.252, 1.091, 0.07, 0.146);
    const pipe = 0xc9_c5_b5;
    box(metal, pipe, west + 8.581, 1.893, 0.247, 0.114, 2.442, 0.109);
    box(metal, pipe, west + 7.019, 0.715, 0.284, 3.148, 0.101, 0.112);

    for (const d of [7.315, 7.672]) {
        rod(metal, pipe, [west + d, 0.715, 0.265], [west + d, 0.644, 0.574], 0.093);
        box(metal, pipe, west + d, 0.311, 0.588, 0.105, 0.704, 0.104);
    }

    level();
};

const buildRoofHuts = (builder, h) => {
    const {box, metal, matte, level} = builder;

    for (const [x, z, height, size] of [
        [-8.33, 0, 3.041, 1.707],
        [-6.301, 3.295, 1.787, 1.327],
        [8.938, -0.419, 2.766, 1.424],
    ]) {
        box(metal, zinc, x, h + height * 0.5, z, size, height, 1.679);

        for (const dir of [-1, 1]) {
            box(
                metal,
                0x53_57_59,
                x,
                h + height + 0.07,
                z + dir * 0.479,
                size + 0.264,
                0.127,
                1.04,
                0,
                dir * 0.309,
            );
        }

        level(183);

        for (const y of [0.24, 0.416]) {
            box(matte, shadow, x, h + height - y, z + 0.863, size * 0.574, 0.061, 0.055);
        }

        level();
    }
};

export const buildShkolnaya4 = (builder, {w, l, height: h}) => {
    const {pose, box} = builder;
    buildGardenWalls(builder, w, l, h, timber, wallFinish.timber);

    buildHippedRoof(builder, w, l, h, {
        lift: 1.963,
        hip: 5.935,
        tint: 0x9c_a3_a9,
        flues: 0,
        guards: false,
    });

    buildRoofHuts(builder, h);
    pose(0, 0, l * 0.5, 0, () => buildStreetWall(builder, w, h));

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildLogWall(builder, l, h);

            for (const x of [-3.262, 0.313, 3.563]) {
                buildOldFrame(builder, x, 5.204, 1.172);
                buildCountryWindow(builder, x, 1.816, 0.118, 1.228, 1.547);
            }

            box(builder.concrete, 0x89_85_7c, 0, 0.283, 0.113, l, 0.418, 0.143);
        });
    }

    pose(0, 0, -l * 0.5, PI, () => {
        buildLogWall(builder, w, h);

        for (const x of logSteps) {
            pose(x, 0, 0.097, 0, () =>
                buildYardEntrance(builder, 2.21, 0x70_55_43, 0x63_47_33, true),
            );

            buildOldFrame(builder, x, 4.628, 1.139);

            for (const offset of [-5.607, -2.636, 2.636, 5.607]) {
                buildOldFrame(builder, x + offset, 5.211, 1.225);
                buildCountryWindow(builder, x + offset, 1.811, 0.138, 1.27, 1.531);
            }
        }
    });
};
