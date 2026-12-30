import {getMirrorSteel} from '../../../../engine/materials/mirror-steel.js';

import {
    cosmonautGardenCanopy,
    cosmonautGardenPanels,
    cosmonautGardenDeckSeats,
} from './garden-plan.js';

const ivory = 0xe7_e5_df;
const aluminium = 0xc6_c8_c7;
const grey = 0x5e_63_67;
const sides = [-1, 1];

export const buildMirrorPavilion = builder => {
    const {w, box, pose, metal, matte, level, lamp, ground} = builder;
    const mirror = getMirrorSteel(w);
    const w2 = 13.831;
    const d2 = 5.426;
    const h = 3.959;
    const slope = 0.125;
    const y = x => h + Math.abs(x) * slope;

    for (const s of sides) {
        const len = Math.hypot(slope * d2, d2);
        const tilt = -s * Math.atan(slope);
        const v = s * d2 * 0.5;
        box(mirror, ivory, 0, y(v), v, 2 * w2, 0.163, len + 0.029, 0, tilt);
        box(matte, 0xa8_ad_b0, 0, y(v) + 0.103, v, 2 * w2, 0.068, len, 0, tilt);
        box(mirror, 0xea_f0_f6, 0, y(d2) + 0.018, s * d2, 2 * w2 + 0.067, 0.229, 0.079);

        for (const k of sides) {
            box(mirror, ivory, k * w2, y(v) + 0.004, v, 0.064, 0.221, len + 0.044, 0, tilt);
        }

        level(266);

        for (let i = 0; i < 18; i++) {
            box(
                metal,
                0x84_87_86,
                -w2 + ((i + 0.5) * w2) / 9,
                y(v) - 0.078,
                v,
                0.019,
                0.022,
                len,
                0,
                tilt,
            );
        }

        for (let j = 1; j <= 4; j++) {
            const z = j * s * 1.133;
            box(metal, grey, 0, y(z) - 0.083, z, w2 * 2, 0.021, 0.017);
        }

        level();
    }

    for (const [x, z, a] of cosmonautGardenPanels) {
        pose(x, 0, z, a, () => {
            const base = ground(x, z),
                top = y(z);

            const height = top - base - 0.033;
            box(metal, grey, 0, base + height * 0.5, 0, 1.249, height, 0.341);

            for (const s of sides) {
                box(mirror, ivory, s * 0.627, base + height * 0.5, 0, 0.027, height, 0.366);

                for (const q of sides) {
                    box(
                        mirror,
                        ivory,
                        s * 0.315,
                        base + height * 0.5,
                        0.181 * q,
                        0.621,
                        height,
                        0.026,
                    );

                    level(154);

                    for (let i = 1; i <= 3; i++) {
                        box(metal, grey, 0, base + 1.062 * i, 0.192 * q, 1.28, 0.013, 0.012);
                    }

                    level();
                }
            }

            box(metal, 0x55_59_5a, 0, base - 0.043, 0, 1.304, 0.217, 0.437);
        });
    }

    for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 5.437;

        for (const s of sides) {
            box(metal, grey, x, y(2.224) - 0.112, s * 2.224, 2.184, 0.061, 0.14);
            box(lamp, ivory, x, y(2.224) - 0.152, s * 2.224, 2.063, 0.041, 0.09);
        }
    }

    for (const [x, z, a] of cosmonautGardenDeckSeats) {
        const u = x - cosmonautGardenCanopy[0],
            v = z - cosmonautGardenCanopy[1];

        pose(u, ground(u, v), v, a, () => {
            box(builder.granite, 0xb7_b5_b2, 0, 0.217, 0, 3.376, 0.721, 0.793);
            box(metal, grey, 0, 0.423, 0, 2.88, 0.134, 0.799);

            for (let j = -3; j <= 3; j++) {
                box(
                    matte,
                    j % 2 ? 0xa7_84_60 : 0xb7_8d_5a,
                    0,
                    0.538,
                    j * 0.111,
                    2.84,
                    0.086,
                    0.093,
                );
            }

            for (const s of sides) {
                box(matte, 0xe9_e9_df, s * 1.577, 0.238, 0, 0.289, 0.697, 0.838);
            }
        });
    }
};

// open battens cast stripes on the blue rubber and carry the swings below
export const buildGardenSwingCanopy = builder => {
    const {box, metal, lamp, rod, level} = builder;

    const mid = -6.379,
        top = 3.162;

    for (const s of sides) {
        const z = mid + s * 1.311;
        box(metal, ivory, 0, top, z, 19.147, 0.237, 0.166);
        box(metal, ivory, s * 9.504, top, mid, 0.13, 0.237, 2.596);

        for (const x of [1.894, 5.977, 8.851]) {
            const u = x * s;

            for (const q of sides) {
                const dz = q * 0.503;
                const base = [u, -0.28, mid + dz];
                rod(metal, ivory, base, [u - 0.636, top - 0.074, mid + dz * 2.361], 0.124, 0.126);
                rod(metal, ivory, base, [u + 0.636, top - 0.074, mid + dz * 2.361], 0.124, 0.126);
            }
        }
    }

    for (let j = -21; j <= 21; j++) {
        box(metal, ivory, j * 0.444, top - 0.021, mid, 0.103, 0.154, 2.647);
    }

    box(metal, aluminium, 0, top - 0.159, mid, 18.413, 0.156, 0.186);

    for (const x of [-4, 0, 4]) {
        for (const s of sides) {
            box(metal, grey, x + s * 0.825, 2.873, mid, 0.168, 0.184, 0.186);
            box(lamp, ivory, x, 3.033, mid + s, 1.317, 0.033, 0.066);
        }
    }

    level();
};
