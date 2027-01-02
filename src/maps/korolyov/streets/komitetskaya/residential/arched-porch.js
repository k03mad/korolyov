import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {basement, chalk, roofEdge} from './glazed-balconies.js';
import {buildNotice} from './yellow-porch.js';

export const buildIvy = (builder, x, z, height) => {
    const {orb, matte, level, rod} = builder;
    level(178);

    for (let j = 0; j < 3; j++) {
        const u = x + (j - 1) * 0.432;
        const top = height * (1 - 0.089 * j);

        rod(matte, 0x52_52_2b, [x, 0.063, z], [u, top, z - 0.11], 0.057);

        for (let i = 0; i < 9; i++) {
            const f = (i + 1) / 9;
            const tint = [0x37_61_35, 0x4c_6c_35, 0x33_55_2c, 0x4b_5b_2a][(j + 3 * i) % 4];

            orb(
                matte,
                tint,
                u + Math.sin(j * 1.22 + i) * 0.185,
                top * f,
                z + Math.cos(i + j) * 0.141,
                0.388,
                top * 0.095,
                0.302,
                6,
            );
        }
    }

    level();
};

// выгнутая подшивка навеса и светлые боковины спуска к тротуару
export const buildArchedPorch = (builder, west) => {
    const {pose, box, matte, metal, concrete, rod, level} = builder;
    box(matte, basement, 0, 1.534, 0.759, 4.632, 3.913, 1.722);
    box(concrete, 0xa0_7b_68, 0, 0.096, 2.351, 4.652, 0.589, 1.534);
    box(metal, 0x51_30_27, 0.537, 1.537, 1.651, 1.653, 2.316, 0.124);
    box(metal, 0x2d_3a_3e, 0.623, 1.628, 1.724, 0.306, 1.893, 0.049);
    box(metal, 0xcc_bd_9d, 0.195, 1.516, 1.773, 0.043, 0.648, 0.135);
    box(metal, 0x4a_3d_39, 0.087, 2.978, 1.698, 0.526, 0.116, 0.275);
    box(matte, 0xed_e1_c3, 0.087, 2.941, 1.761, 0.408, 0.078, 0.264);
    buildNotice(builder, -1.073, 2.267, 1.691);

    for (let i = 0; i < 2; i++) {
        box(
            concrete,
            0xa9_8a_76,
            0.431,
            0.021 - 0.059 * i,
            3.291 + 0.347 * i,
            3.516,
            0.496 - i * 0.122,
            0.364,
        );
    }

    box(concrete, 0xa9_92_88, -1.721, 0.119, 3.509, 0.842, 0.121, 0.976, 0, 0.345);

    for (const side of [-1, 1]) {
        const u = side * 2.235;
        box(matte, chalk, u, 1.869, 1.411, 0.227, 4.523, 3.055);
        box(matte, chalk, u, 0.385, 3.491, 0.226, 1.446, 1.128);
        box(matte, chalk, u, 1.399, 3.164, 0.225, 0.212, 1.039, 0, 0.831);
        box(matte, basement, u * 0.862, 1.499, 2.089, 0.421, 3.601, 1.231);

        pose(u * 0.862, 0, 2.716, 0, () =>
            buildElevation(builder, {
                w: 0.433,
                h: 3.039,
                width: 0,
                color: 0xbb_6d_58,
                tile: wallFinish.clinker,
                base: 0.231,
            }),
        );
    }

    for (let i = 0; i < 11; i++) {
        const x = (i - 5) * 0.417;
        const h = 3.818 - 0.071 * x * x;
        box(matte, 0xef_dc_b6, x, (h + 3.213) * 0.5, 1.603, 0.438, h - 3.213, 3.302);
        box(metal, roofEdge, x, h, 1.588, 0.457, 0.137, 3.421, 0, 0, -0.142 * x);
        box(matte, basement, x, 3.235, 3.246 - 0.042 * x * x, 0.443, 0.298, 0.44);
    }

    level(183);

    for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.271;
        box(matte, 0xe2_c4_ac, x, 3.231, 3.478 - 0.042 * x * x, 0.019, 0.293, 0.057);
    }

    rod(metal, 0x8e_8a_78, [-2.204, 1.733, 3.047], [-2.204, 1.159, 3.995], 0.062);
    level();
    buildIvy(builder, 2.18, 2.923, west ? 4.978 : 3.802);
};
