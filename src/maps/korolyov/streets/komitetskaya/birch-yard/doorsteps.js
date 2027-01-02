import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {entranceSteps, stepDepth} from './sections.js';

const red = 0x9a_39_31;
const orange = 0xcb_66_34;
const zinc = 0xad_b4_ba;
const yellow = 0xec_a9_25;

const rail = (y, z) => [-1.239, y, z];

const buildSteps = (builder, n) => {
    const {box, metal, matte, concrete, rod} = builder;
    const rise = 0.141 * n;
    const depth = stepDepth(n);

    for (let i = 0; i < n; i++) {
        const low = i * 0.141;
        const z = depth - i * 0.302;
        const d = i === n - 1 ? 1.18 : 0.306;
        box(concrete, red, 0, low - 0.021, z - d * 0.5, 2.38, 0.283, d);
        box(matte, 0x68_5e_56, 0, low + 0.137, z - d * 0.5, 2.373, 0.036, d - 0.042);
        box(metal, 0xb7_5b_38, 0, low + 0.138, z - 0.023, 2.374, 0.041, 0.046);
    }

    for (const s of [-1, 1]) {
        box(concrete, red, 1.249 * s, rise * 0.5, 0.61, 0.222, rise + 0.243, 1.265);

        for (let i = 1; i < n; i++) {
            const dz = 1.194 + 0.302 * (i - 0.5);
            const h = rise - 0.129 * i;
            box(concrete, red, s * 1.249, h * 0.5, dz, 0.222, h + 0.236, 0.314);
        }
    }

    const end = depth - 0.117;
    rod(metal, orange, rail(rise + 0.993, 0.097), rail(rise + 0.993, 1.055), 0.043);
    rod(metal, orange, rail(rise + 0.993, 1.055), rail(1.121, end + 0.182), 0.043);

    for (const z of [0.806, end]) {
        const last = z === end;
        const y = last ? 1.121 + ((rise - 0.128) * 0.182) / (end + 0.182 - 1.055) : rise + 0.993;
        rod(metal, orange, rail(last ? 0.146 : rise, z), rail(y, z), 0.041);
    }
};

const buildSupply = (builder, raised, first) => {
    const {line, metal, box} = builder;
    const height = first ? 0.228 : 1.425;
    const h = raised ? height : 0.698;

    const pipe = raised
        ? [
              [0.936, 0, 0.224],
              [0.936, h - 0.038, 0.224],
              [0.936, h, 0.186],
              [0.936, h, 0.011],
          ]
        : [
              [0.936, 0, 0.224],
              [0.936, h, 0.224],
              [0.992, h + 0.057, 0.224],
              [1.432, h + 0.057, 0.224],
              [1.497, h + 0.106, 0.224],
              [1.497, h + 0.173, 0.224],
              [1.432, h + 0.246, 0.224],
              [0.961, h + 0.246, 0.224],
              [0.917, h + 0.238, 0.013],
          ];

    line(metal, yellow, pipe, 0.059, 0.059, 8);
    box(metal, yellow, 0.936, 0.133, 0.224, 0.088, 0.084, 0.085);
    box(metal, 0xce_92_27, 0.951, raised ? 0.509 : 1.207, 0.083, 0.237, 0.268, 0.025);
};

export const buildDoorstep = (builder, x, y, index, raised) => {
    const {metal, matte, concrete, box, pose, level} = builder;
    const n = raised ? entranceSteps[index] : 0;
    const ledge = raised ? n * 0.141 + 0.014 : 0.057;
    const lintel = 2.238;
    const gray = raised ? 0x88_90_a1 : 0x84_82_84;

    pose(x, y, 0.017, 0, () => {
        if (raised) {
            buildSteps(builder, n);
        } else {
            box(concrete, 0x69_62_5d, 0, -0.055, 0.312, 1.493, 0.224, 0.593);
        }
    });

    pose(x, y + ledge, 0.01, 0, () => {
        buildElevation(builder, {
            w: 3.027,
            base: raised ? 0.685 : -0.064,
            z: 0.012,
            h: raised ? 1.627 : 2.727,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: raised ? 0x93_98_a9 : 0x92_97_a3,
        });

        box(matte, 0x47_42_42, 0, 1.062, 0.054, 1.248, 2.146, 0.075);
        box(metal, gray, 0, 1.037, 0.117, 1.186, 2.087, 0.077);
        box(metal, 0x53_56_58, -0.314, 1.029, 0.161, 0.018, 2.064, 0.017);
        box(concrete, 0x75_72_6a, 0, lintel, 0.678, 3.257, 0.158, 1.435);
        box(metal, raised ? 0x52_59_46 : 0x4b_46_43, 0, lintel + 0.088, 0.696, 3.308, 0.073, 1.497);

        if (raised) {
            box(matte, 0xe1_de_d5, 0, 2.625, 0.063, 1.182, 0.622, 0.108);

            for (const s of [-1, 1]) {
                box(builder.glass, 0x30_39_3d, s * 0.276, 2.625, 0.128, 0.504, 0.524, 0.029);
            }

            box(metal, red, 0, lintel + 0.051, 1.451, 3.352, 0.083, 0.056);
        } else {
            box(metal, zinc, 0, lintel - 0.103, 1.473, 3.425, 0.092, 0.153);
        }

        level(117);

        for (const s of [-1, 1]) {
            box(metal, zinc, 1.273 * s, lintel - 0.052, 1.328, 0.041, 0.041, 0.293);
        }

        buildSupply(builder, raised, index < 2);
        box(metal, 0x28_26_24, -0.447, 1.23, 0.172, 0.095, 0.173, 0.041);
        box(metal, zinc, -0.447, 1.275, 0.198, 0.064, 0.031, 0.013);
        box(metal, 0x62_58_4f, -0.243, 0.898, 0.201, 0.048, 0.207, 0.079);

        box(
            matte,
            0xd7_d5_c7,
            raised && index === 3 ? 0.883 : -0.949,
            1.774,
            0.094,
            0.237,
            0.132,
            0.026,
        );

        if (raised) {
            box(metal, 0x56_55_51, 0.908, 2.032, 0.128, 0.182, 0.194, 0.172);

            builder.orb(
                builder.lamp,
                builder.light(0xff_e8_c4),
                0.908,
                2.013,
                0.216,
                0.087,
                0.089,
                0.073,
                8,
            );
        }

        level();
    });
};
