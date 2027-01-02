import {buildBarrierArm} from '../../../../../city/infrastructure/parking-barrier.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {
    divider,
    forecourtSigns,
    forEachSection,
    gateLeaves,
    gatePivots,
    parkingBooth,
    parkingFence,
    parkingKerb,
    underpassRails,
    visitDivider,
    walkScreen,
} from './viaduct-parking-plan.js';

const zinc = 0x9b_9d_9b;
const steel = 0x70_77_79;
const chalk = 0xe6_e1_d1;
const blue = 0x18_47_90;
const iron = 0x39_40_41;
const red = 0xb3_23_18;
const orange = 0xe4_4c_1a;

const buildParkingBooth = builder => {
    const {box, metal, matte, drum, rod, level, pose, ground} = builder;
    const [x, z] = parkingBooth;
    const stone = builder.concrete || matte;

    pose(x, ground(x, z), z, 0, () => {
        box(stone, 0x71_72_70, 0, 0.225, 0, 5.118, 0.788, 2.717);
        box(metal, blue, 0, 1.793, 0, 5.028, 2.406, 2.654);
        box(metal, 0x20_51_8d, 0, 3.126, 0, 5.147, 0.563, 1.926);

        for (const s of [-1, 1]) {
            const slope = s * 0.481;
            box(metal, 0x2d_56_74, 0, 3.187, 0.822 * s, 5.624, 0.13, 1.897, 0, slope);
            box(metal, steel, 2.518 * s, 1.717, 0, 0.074, 2.271, 2.702);
            box(metal, blue, 2.567 * s, 1.75, 0, 0.055, 2.289, 2.49);
            level(173);

            for (let i = 0; i < 24; i++) {
                box(
                    metal,
                    0x45_71_90,
                    -2.671 + i * 0.232,
                    3.255,
                    0.839 * s,
                    0.046,
                    0.069,
                    1.874,
                    0,
                    slope,
                );
            }

            for (let i = 0; i < 31; i++) {
                box(metal, 0x28_56_98, -2.42 + i * 0.161, 1.769, s * 1.334, 0.048, 2.266, 0.027);
            }

            level();
        }

        box(metal, steel, 0, 3.641, 0, 5.686, 0.105, 0.147);

        const window = (w, u, h = 1.94) => {
            box(metal, chalk, u, h, 0, w, 1.408, 0.059);
            box(metal, 0x30_40_50, u, h, 0.041, w - 0.125, 1.282, 0.026);
            box(metal, chalk, u - 0.071, h, 0.069, 0.047, 1.292, 0.036);
            box(metal, zinc, u, h - 0.728, 0.067, w + 0.126, 0.062, 0.157);
            box(metal, 0x46_50_58, u, h + 0.489, 0.061, w - 0.134, 0.018, 0.017);
        };

        pose(0, 0, 1.377, 0, () => {
            window(2.962, 0.584);
            box(metal, zinc, -1.784, 1.615, 0, 1.082, 2.151, 0.081);
            box(metal, 0x3b_53_64, -1.784, 2.019, 0.051, 0.966, 1.182, 0.035);

            for (let i = 0; i < 4; i++) {
                box(stone, steel, -1.783, 0.474 - i * 0.148, 0.175 + i * 0.236, 1.243, 0.146, 0.41);
            }

            box(metal, 0x40_5c_68, -0.188, 2.669, 0.418, 4.545, 0.078, 0.94, 0, 0.173);

            for (const q of [-2.197, 1.867]) {
                rod(metal, iron, [q, 0.008, 0.804], [q, 2.625, 0.804], 0.051);
            }
        });

        pose(2.628, 0, 0, -Math.PI / 2, () => {
            window(1.165, -0.514);
            level(106);
            box(metal, 0x15_36_71, 0.68, 1.785, 0.028, 1.028, 0.523, 0.056);

            for (const [label, h] of [
                ['Платная автостоянка', 1.887],
                ['КРУГЛОСУТОЧНО', 1.676],
            ]) {
                builder.panel(builder.letters(label), chalk, 0.68, h, 0.061, 0.935, 0.096);
            }

            level();
            box(metal, red, -0.023, 0.392, 0.464, 0.963, 0.669, 0.553);
            box(metal, 0xdf_32_1a, -0.023, 0.754, 0.464, 1.029, 0.124, 0.658, 0, 0.083);

            for (const side of [-1, 1]) {
                box(metal, iron, 0.435 * side, 0.211, 0.469, 0.056, 0.454, 0.047);
                drum(metal, red, 0.556 * side, 0.321, 0.468, 0.075, 0.319, 0.081, 8);
            }
        });

        level(124);

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 7; j++) {
                box(
                    stone,
                    (j + i) % 2 ? 0x88_89_80 : 0x9a_9c_92,
                    2.583,
                    0.116 + 0.214 * i,
                    -1.134 + 0.378 * j,
                    0.058,
                    0.194,
                    0.349,
                );
            }
        }

        level();
    });
};

const buildGates = builder => {
    const {box, metal, ground} = builder;

    const arms = gatePivots.map(([x, z, side]) => {
        const y = ground(x, z);
        box(metal, steel, x, y + 0.013, z, 0.45, 0.12, 0.459);
        box(metal, 0xc0_48_2a, x, y + 0.581, z, 0.334, 1.133, 0.325);
        box(metal, iron, x, y + 1.138, z, 0.345, 0.051, 0.334);
        box(metal, 0x8c_33_21, x + 0.173, y + 0.495, z, 0.025, 0.31, 0.169);
        box(metal, iron, x - side * 0.166, y + 1.049, z, 0.086, 0.234, 0.231);
        return buildBarrierArm(builder, x, z, side * Math.PI * 0.5, 3.771, 0.186);
    });

    return (time, car) => {
        for (const arm of arms) {
            arm(time, car);
        }
    };
};

const buildParkingFence = builder => {
    const {box, metal, rod, level, ground, light, drum} = builder;

    const section = (x, z, u, v, upper, lower, interval, spacing, style) => {
        const dx = u - x,
            dz = v - z,
            len = Math.hypot(dx, dz),
            n = Math.ceil(len / interval);

        const point = (t, h) => {
            const a = x + t * dx,
                b = z + t * dz;

            return [a, ground(a, b) + h, b];
        };

        const bars = style === 'lot' ? [0.219, 1.396, upper] : [lower, upper];

        for (const h of bars) {
            rod(metal, zinc, point(0, h), point(1, h), 0.052);
        }

        for (let i = 0; i < n; i++) {
            const t = i / n;
            rod(metal, steel, point(t, -0.074), point(t, upper + 0.044), 0.064);

            if (style === 'lot' && i % 2 === 0) {
                const [a, y, b] = point(t, upper + 0.135);
                drum(metal, steel, a, y - 0.092, b, 0.092, 0.081, 0.075, 8);

                builder.orb(
                    builder.lamp,
                    light(0xff_e5_a7, 0.63),
                    a,
                    y + 0.012,
                    b,
                    0.146,
                    0.149,
                    0.146,
                    8,
                );
            }
        }

        rod(metal, steel, point(1, -0.074), point(1, upper + 0.044), 0.064);
        level(style === 'mesh' ? 87 : 146);

        if (style === 'mesh') {
            for (let h = 0.34; h < upper; h += 0.226) {
                rod(metal, 0x3e_65_58, point(0, h), point(1, h), 0.019);
            }
        }

        const steps = Math.ceil(len / spacing);

        for (let i = 1; i < steps; i++) {
            const t = i / steps;

            if (style === 'mesh') {
                rod(metal, 0x3b_5d_55, point(t, lower), point(t, upper), 0.019);
            } else {
                rod(metal, zinc, point(t, lower), point(t, style === 'lot' ? 1.396 : upper), 0.026);
            }
        }

        level();
    };

    forEachSection(parkingFence, (...p) => section(...p, 1.926, 0.221, 3.639, 0.169, 'lot'));
    forEachSection(walkScreen, (...p) => section(...p, 2.526, 0.127, 2.564, 0.138, 'mesh'));

    for (const line of underpassRails) {
        section(...line, 0.756, 0.089, 2.879, 0.454, 'walk');
    }

    // откидные секции ворот и полосатый борт у одностороннего спуска
    for (const [x, z, i] of gateLeaves) {
        const y = ground(x, z);
        box(metal, zinc, x, y + 0.134, z + i * 1.358, 0.048, 0.253, 2.716);
        box(metal, zinc, x, y + 1.783, z + i * 1.358, 0.056, 0.043, 2.716);

        for (let j = 0; j <= 16; j++) {
            box(metal, zinc, x, y + 1.021, z + i * j * 0.169, 0.028, 1.552, 0.032);
        }
    }

    let count = 0;

    forEachSection(parkingKerb, (x, z, u, v) => {
        const n = Math.ceil(Math.hypot(u - x, v - z) / 1.16);
        let last = [x, ground(x, z) + 0.024, z];

        for (let i = 1; i <= n; i++) {
            const a = x + ((u - x) * i) / n,
                b = z + ((v - z) * i) / n;

            const next = [a, ground(a, b) + 0.024, b];

            rod(
                builder.concrete || builder.matte,
                count++ % 2 ? 0x59_57_53 : 0xcf_cd_c6,
                last,
                next,
                0.164,
            );

            last = next;
        }
    });
};

const buildLaneDivider = builder => {
    const {ground, drum, rod, matte, level} = builder;

    const stripe = (x, z, u, v) => {
        const n = Math.ceil(Math.hypot(u - x, v - z) / 2.072);

        for (let i = 0; i < n; i++) {
            const a = x + ((u - x) * i) / n,
                b = z + ((v - z) * i) / n;

            const dx = (u - x) / n,
                dz = (v - z) / n;

            const h = ground(a, b),
                k = ground(a + dx, b + dz),
                len = Math.hypot(dx, dz);

            builder.box(
                matte,
                0xca_c5_b0,
                a + dx * 0.5,
                (h + k) * 0.5 + 0.013,
                b + dz * 0.5,
                len + 0.007,
                0.018,
                0.112,
                Math.atan2(dz, dx),
                0,
                Math.atan2(k - h, len),
            );
        }
    };

    forEachSection(divider, stripe);
    stripe(31.769, 11.418, divider[0][0], divider[0][1]);
    stripe(31.769, 11.418, divider[3][0], divider[3][1]);

    forEachSection(
        [
            [27.86, 23.721],
            [26.175, 35.937],
            [25.436, 49.612],
            [24.843, 57.245],
        ],
        stripe,
    );

    visitDivider((x, z, faded, lean) => {
        const tint = faded ? 0xdc_95_74 : orange;
        const y = ground(x, z) - 0.009;
        drum(matte, tint, x, y + 0.021, z, 0.116, 0.046, 0.128, 9);
        const point = h => [x + (lean ? h * 0.284 : 0), y + h, z];
        rod(matte, tint, point(0.012), point(0.752), 0.079, 0.079, 7);
        level(146);

        for (const h of [0.427, 0.54, 0.651]) {
            rod(matte, chalk, point(h), point(h + 0.056), 0.082, 0.082, 7);
        }

        level();
    });
};

export const buildViaductParking = builder => {
    buildParkingBooth(builder);
    buildParkingFence(builder);
    buildLaneDivider(builder);
    buildRoadSignGroup(builder, forecourtSigns, 239);
    return buildGates(builder);
};
