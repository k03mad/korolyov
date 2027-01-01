import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildResidentialSign} from '../../../../city/infrastructure/residential-sign.js';
import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';

import {
    binShelter,
    westCourtOrigin,
    yardEntry,
    westSigns,
    serviceGate,
} from './west-courts-plan.js';

const iron = 0x44_48_46;
const zinc = 0x97_9c_9c;
const sides = [-1, 1];

const buildWestSubstation = (builder, {w, l}) => {
    const {box, metal, matte, pose, level} = builder;
    const rose = 0xd4_8e_77;
    const band = 0xa9_68_58;
    box(matte, band, 0, 1.379, 0, w, 4.217, l);
    box(metal, zinc, 0, 3.588, 0, w + 0.369, 0.294, l + 0.428, 0, -0.037);
    box(metal, 0x55_59_5a, 0, 3.749, 0, w + 0.434, 0.096, l + 0.472, 0, -0.037);

    for (const [x, z, a, width] of [
        [0, l / 2, 0, w],
        [0, -l / 2, Math.PI, w],
        [w / 2, 0, -Math.PI / 2, l],
        [-w / 2, 0, Math.PI / 2, l],
    ]) {
        pose(x, 0, z, a, () => {
            buildElevation(builder, {
                w: width,
                z: 0.018,
                h: 3.532,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: rose,
                seed: 1.635,
            });

            box(matte, 0x8c_66_56, 0, 0.038, 0.035, width, 0.405, 0.07);
            box(matte, band, 0, 2.657, 0.079, width + 0.164, 0.117, 0.166);
            box(matte, rose, 0, 3.379, 0.082, width + 0.223, 0.154, 0.212);
        });
    }

    level(186);

    pose(0, 0, l / 2, 0, () => {
        for (const [x, width] of [
            [-1.071, 1.151],
            [1.843, 2.107],
        ]) {
            box(metal, iron, x, 1.342, 0.084, width + 0.105, 2.32, 0.115);
            box(metal, 0x96_a2_a8, x, 1.344, 0.16, width, 2.267, 0.071);

            if (x > 0) {
                box(metal, iron, x, 1.344, 0.205, 0.03, 2.267, 0.03);
            }

            box(metal, iron, x + width / 2 - 0.155, 1.28, 0.23, 0.135, 0.042, 0.065);

            for (let j = 0; j < 5; j++) {
                box(metal, 0x52_59_5d, x, 0.372 + j * 0.072, 0.205, width * 0.63, 0.032, 0.043);
            }

            // жёлтый предупреждающий треугольник на створке
            for (let i = 0; i < 7; i++) {
                box(
                    metal,
                    0xe5_b5_41,
                    x - 0.167,
                    1.742 - i * 0.039,
                    0.209,
                    0.04 * (i + 1),
                    0.041,
                    0.018,
                );
            }
        }

        box(metal, 0x75_4e_3d, -0.355, 3.432, 0.434, 0.091, 1.818, 0.092, 0, 0.372);

        for (const y of [2.713, 3.573]) {
            box(metal, band, -0.351, y, 0.192, 0.079, 0.062, 0.541);
        }
    });

    level();
};

const buildBinShelter = builder => {
    const {box, metal, matte, level} = builder;
    const {w, l} = binShelter;
    const green = 0x35_68_59;
    const dark = 0x2a_4b_41;
    const h = 1.784;
    box(matte, 0x83_83_78, 0, 0.02, 0, w + 0.211, 0.24, l + 0.231);
    box(metal, zinc, 0, 2.641, 0, w + 0.329, 0.087, l + 0.451, 0, 0.073);

    for (const s of sides) {
        box(metal, green, (w / 2) * s, 0.998, 0, 0.093, h, l);
        box(metal, green, 0, 0.998, (l / 2) * s, w, h, 0.058);

        for (let i = 0; i < 4; i++) {
            const x = (i / 3 - 0.5) * w;
            box(metal, dark, x, 1.363 - s * 0.062, (s * l) / 2, 0.081, 2.617 - s * 0.131, 0.098);

            if (i < 3) {
                box(metal, 0x79_92_88, x + w / 6, 1.104, (s * l) / 2, 0.936, 0.052, 0.055);
            }
        }
    }

    level(218);

    for (let i = 0; i < 3; i++) {
        const x = ((i - 1) * w) / 3;
        const tint = [0x35_4b_4b, 0x54_62_54, 0x58_94_42][i];
        box(matte, tint, x, 1.117, 0, 1.372, 1.807, 1.327);
        box(matte, tint, x, 2.055, 0, 1.437, 0.124, 1.446);

        for (const s of sides) {
            box(metal, zinc, x + s * 0.717, 1.238, l / 2 + 0.053, 0.084, 0.147, 0.065);
        }
    }

    for (let i = 0; i <= 31; i++) {
        box(
            metal,
            0xbb_bf_b9,
            (i / 31 - 0.5) * (w + 0.281),
            2.701,
            0,
            0.053,
            0.051,
            l + 0.467,
            0,
            0.073,
        );
    }

    level();
};

const buildServiceGate = ({box, metal, matte, level}) => {
    const span = 4.096;

    for (let j = 0; j < 4; j++) {
        const x = (j - 1.5) * span;
        const tint = [0x92_9e_9f, 0x71_81_8a, 0x85_93_9a, 0x98_a7_ab][j];
        const h = 1.989 + j * 0.114;
        box(metal, tint, x, h / 2, 0, span, h + 0.119, 0.093);
        level(154);

        for (let i = 0; i < 21; i++) {
            box(metal, tint, x + span * ((i + 0.5) / 21 - 0.5), h / 2, 0.069, 0.047, h, 0.063);
        }

        level();
    }

    for (const i of [-2, -1, 0, 1, 2]) {
        const x = i * span;
        box(matte, 0x89_60_48, x, 1.124, 0, 0.358, 2.624, 0.351);
        box(matte, 0x8e_82_74, x, 2.457, 0, 0.47, 0.132, 0.467);
    }
};

export const registerWestCourts = (block, site, frame) => {
    block(15_198, buildWestSubstation, 0, 497);
    const f = frame(...westCourtOrigin);
    const {x, z, a} = binShelter;
    site(frame(...f.at(x, z), f.a + a), buildBinShelter, 313, 5);
    site(frame(...f.at(...serviceGate), f.a), buildServiceGate, 361, 10);
    site(frame(...f.at(...yardEntry), f.a), builder => buildResidentialSign(builder, true), 243, 2);
    const [u, v] = westSigns[0];
    const plates = westSigns.map(([px, pz, angle, type]) => [px - u, pz - v, angle, type]);
    site(frame(...f.at(u, v), f.a), builder => buildRoadSignGroup(builder, plates), 283, 15);
};
